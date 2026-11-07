import ts from "typescript";

export type PropDoc = {
  name: string;
  /** The type as written, with local aliases spelled out ("sm" | "md" rather than ButtonSize). */
  type: string;
  required: boolean;
  /** Default from the component's destructuring, else the JSDoc @default tag. */
  defaultValue?: string;
  description: string;
};

export type PropsDoc = {
  props: PropDoc[];
  /** Types the props extend, e.g. `<button>` for ComponentProps<"button">. */
  inherits: { label: string; omitted: string[] }[];
};

/**
 * Reads a component's props from its source with the TypeScript parser, so
 * the props table on each docs page is always the props in the file: no
 * second copy to keep in step. Server only.
 */
export function getPropsDoc(source: string, identifier: string): PropsDoc | null {
  const file = ts.createSourceFile("component.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const locals = collectLocalTypes(file);
  const found = findComponent(file, identifier);
  if (!found?.type) return null;
  const { param } = found;

  const defaults = new Map<string, string>();
  if (param && ts.isObjectBindingPattern(param.name)) {
    for (const el of param.name.elements) {
      if (!el.initializer) continue;
      const key = (el.propertyName ?? el.name).getText(file);
      defaults.set(key, el.initializer.getText(file).replace(/\s*\n\s*/g, " "));
    }
  }

  const props: PropDoc[] = [];
  const inherits: PropsDoc["inherits"] = [];
  const seen = new Set<string>();

  const visit = (node: ts.TypeNode | ts.InterfaceDeclaration, depth = 0) => {
    if (depth > 4) return;
    if (ts.isInterfaceDeclaration(node)) {
      for (const clause of node.heritageClauses ?? []) {
        for (const t of clause.types) visitHeritage(t.getText(file), t, depth);
      }
      addMembers(node.members);
      return;
    }
    if (ts.isTypeLiteralNode(node)) return addMembers(node.members);
    if (ts.isIntersectionTypeNode(node)) return node.types.forEach((t) => visit(t, depth + 1));
    if (ts.isParenthesizedTypeNode(node)) return visit(node.type, depth + 1);
    if (ts.isTypeReferenceNode(node)) return visitHeritage(node.getText(file), node, depth);
  };

  const visitHeritage = (text: string, node: ts.Node, depth: number) => {
    const cvaName = text.match(/^VariantProps<\s*typeof\s+(\w+)\s*>$/)?.[1];
    if (cvaName) return addVariants(cvaName);
    const name = text.match(/^[A-Za-z_$][\w$]*/)?.[0] ?? "";
    const local = locals.get(name);
    if (local && !text.includes("<")) {
      visit(ts.isInterfaceDeclaration(local) ? local : local.type, depth + 1);
      return;
    }
    const inherited = describeInherited(text);
    if (inherited) inherits.push(inherited);
    void node;
  };

  // VariantProps<typeof x>: each key of x's cva `variants` is a prop.
  const addVariants = (cvaName: string) => {
    const config = findCvaConfig(file, cvaName);
    if (!config) return;
    const variants = objectProp(config, "variants");
    const defaultsObj = objectProp(config, "defaultVariants");
    if (!variants) return;
    for (const v of variants.properties) {
      if (!ts.isPropertyAssignment(v) || !ts.isObjectLiteralExpression(v.initializer)) continue;
      const name = v.name.getText(file);
      if (seen.has(name)) continue;
      seen.add(name);
      const options = v.initializer.properties
        .filter(ts.isPropertyAssignment)
        .map((o) => JSON.stringify(o.name.getText(file).replace(/^["']|["']$/g, "")));
      const fallback = defaultsObj?.properties
        .filter(ts.isPropertyAssignment)
        .find((d) => d.name.getText(file) === name)?.initializer.getText(file);
      const { description, tags } = readJsDoc(v, file);
      props.push({
        name,
        type: options.join(" | "),
        required: false,
        defaultValue: defaults.get(name) ?? fallback ?? tags.get("default"),
        description,
      });
    }
  };

  const addMembers = (members: ts.NodeArray<ts.TypeElement>) => {
    for (const m of members) {
      if (!ts.isPropertySignature(m) || !m.name) continue;
      const name = m.name.getText(file).replace(/^["']|["']$/g, "");
      if (seen.has(name)) continue;
      seen.add(name);
      const { description, tags } = readJsDoc(m, file);
      if (tags.has("deprecated") || tags.has("internal")) continue;
      props.push({
        name,
        type: m.type ? spellType(m.type, file, locals) : "unknown",
        required: !m.questionToken,
        defaultValue: defaults.get(name) ?? tags.get("default"),
        description,
      });
    }
  };

  const type = found.type;
  if (ts.isTypeReferenceNode(type)) {
    const local = locals.get(type.typeName.getText(file));
    if (local) visit(ts.isInterfaceDeclaration(local) ? local : local.type);
    else visit(type);
  } else {
    visit(type);
  }

  return { props, inherits };
}

function findCvaConfig(file: ts.SourceFile, name: string): ts.ObjectLiteralExpression | undefined {
  for (const stmt of file.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== name) continue;
      const init = decl.initializer;
      if (init && ts.isCallExpression(init) && init.arguments[1] && ts.isObjectLiteralExpression(init.arguments[1])) {
        return init.arguments[1];
      }
    }
  }
  return undefined;
}

function objectProp(obj: ts.ObjectLiteralExpression, key: string): ts.ObjectLiteralExpression | undefined {
  const p = obj.properties.find(
    (x): x is ts.PropertyAssignment => ts.isPropertyAssignment(x) && x.name.getText() === key,
  );
  return p && ts.isObjectLiteralExpression(p.initializer) ? p.initializer : undefined;
}

type LocalType = ts.InterfaceDeclaration | ts.TypeAliasDeclaration;

function collectLocalTypes(file: ts.SourceFile): Map<string, LocalType> {
  const map = new Map<string, LocalType>();
  for (const stmt of file.statements) {
    if (ts.isInterfaceDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt)) map.set(stmt.name.text, stmt);
  }
  return map;
}

/**
 * The exported component's props parameter and props type, however it is
 * declared: a function, an arrow with an annotated parameter, a
 * `React.FC<Props>` variable, or `forwardRef<Ref, Props>(…)`.
 */
function findComponent(
  file: ts.SourceFile,
  identifier: string,
): { param?: ts.ParameterDeclaration; type?: ts.TypeNode } | undefined {
  for (const stmt of file.statements) {
    if (ts.isFunctionDeclaration(stmt) && stmt.name?.text === identifier) {
      const param = stmt.parameters[0];
      return { param, type: param?.type };
    }
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || decl.name.text !== identifier || !decl.initializer) continue;
      // const X: React.FC<Props> = …
      let type: ts.TypeNode | undefined =
        decl.type && ts.isTypeReferenceNode(decl.type) ? decl.type.typeArguments?.[0] : undefined;
      let init: ts.Expression = decl.initializer;
      // forwardRef<Ref, Props>(…) and memo(…): the component is the first argument.
      while (ts.isCallExpression(init) && init.arguments[0]) {
        if (!type && init.typeArguments?.length === 2) type = init.typeArguments[1];
        init = init.arguments[0];
      }
      const param =
        ts.isArrowFunction(init) || ts.isFunctionExpression(init) ? init.parameters[0] : undefined;
      return { param, type: param?.type ?? type };
    }
  }
  return undefined;
}

/** Spells out a local alias of a union ("xs" | "sm") instead of showing its name. */
function spellType(node: ts.TypeNode, file: ts.SourceFile, locals: Map<string, LocalType>): string {
  if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
    const local = locals.get(node.typeName.getText(file));
    if (local && ts.isTypeAliasDeclaration(local) && ts.isUnionTypeNode(local.type)) {
      return local.type.types.map((t) => t.getText(file)).join(" | ");
    }
  }
  if (ts.isArrayTypeNode(node)) {
    const inner = spellType(node.elementType, file, locals);
    return inner.includes("|") ? `(${inner})[]` : `${inner}[]`;
  }
  return node.getText(file).replace(/\s+/g, " ");
}

function readJsDoc(node: ts.Node, file: ts.SourceFile) {
  const tags = new Map<string, string>();
  let description = "";
  const docs = (node as ts.Node & { jsDoc?: ts.JSDoc[] }).jsDoc ?? [];
  for (const doc of docs) {
    const text = ts.getTextOfJSDocComment(doc.comment);
    if (text) description = text.replace(/\s+/g, " ").trim();
    for (const tag of doc.tags ?? []) {
      const value = ts.getTextOfJSDocComment(tag.comment) ?? "";
      tags.set(tag.tagName.text, value.replace(/\s+/g, " ").trim());
    }
  }
  void file;
  return { description, tags };
}

/** `ComponentProps<"button">` → `<button>`; Omit<…> keeps the omitted keys. */
function describeInherited(text: string): PropsDoc["inherits"][number] | null {
  const flat = text.replace(/\s+/g, " ");
  const omit = flat.match(/^Omit<\s*(.+),\s*((?:"[^"]+"\s*\|?\s*)+)>$/);
  const base = omit ? omit[1] : flat;
  const omitted = omit ? [...omit[2].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : [];
  const el = base.match(/(?:ComponentProps|ComponentPropsWithoutRef|HTMLAttributes|ButtonHTMLAttributes)\w*<\s*"(\w+)"\s*>/);
  if (el) return { label: `<${el[1]}>`, omitted };
  const motion = base.match(/typeof (motion\.\w+)/);
  if (motion) return { label: motion[1], omitted };
  const html = base.match(/React\.(\w+)HTMLAttributes<HTML(\w+)Element>/) ?? base.match(/(\w*)HTMLAttributes<HTML(\w+)Element>/);
  if (html) return { label: `<${html[2].toLowerCase()}>`, omitted };
  // A polymorphic component (an `as` prop) takes any element's props.
  if (/HTMLAttributes<HTMLElement>/.test(base)) return { label: "HTML element", omitted };
  return null;
}
