-> Distribution

- Components ship through the shadcn registry only (public/r, built by pnpm registry:build).
- packages/*/package.json are private: true, so npm publish refuses them. Do not publish to npm.

-> Steps to create new component

- Created new component Package
- Add the component in registry.json
- Add it to lib/component-dates.ts, lib/changelog.ts and tests/components.a11y.test.tsx
- Run pnpm registry:build
- Run pnpm check, pnpm test and pnpm registry:install-test <name>
- Deploy if everything works fine

  "registries": {
  "@aceternity": "https://ui.aceternity.com/registry/{name}.json",
  "@satoriui": "https://satoriui.site/r/{name}.json"
  }

npx shadcn@latest add @satoriui/kinetic-grid
npx shadcn@latest add http://localhost:3000/r/kinetic-grid.json

-> Github login in wsl or linx
gh auth login
