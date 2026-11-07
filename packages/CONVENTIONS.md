# Component conventions

Every component in `packages/` follows these rules, so someone who has used one
can guess the props of the next. `tests/component-conventions.test.tsx` checks
the ones a machine can check.

## Content

The content goes in `children`: a button's label, a badge's text, the text to
reveal. A component splits its content into letters only when it must, and
then types `children` as `string`.

Data that is not content keeps a plain name (`words` on Typewriter Loop,
`text` on Keyboard, which types it rather than showing it).

## Colour

- **Text components** take the colour of the surrounding text (`currentColor`).
  Change it with a `text-*` class. They have no colour prop.
- **Components that draw** take `color`: any CSS colour, including a theme
  variable such as `var(--primary)`. A second colour is `<part>Color`
  (`accentColor`, `pixelColor`, `backgroundColor`).
- Shades of one colour are mixed with `color-mix()`, not picked from a palette,
  so any colour works.
- A component that sits on the page follows the text colour rather than
  switching between light and dark modes. Backgrounds are transparent and set
  with `className`.
- Named looks built from shadcn theme tokens are a `variant`, as on Flip Clock.

## Timing

All times are in seconds:

- `delay`: before it starts.
- `duration`: one run of the animation, or of one piece of it.
- `stagger`: between one letter, word or line and the next.

Continuous effects (the shaders) take `speed`, a rate where higher is faster.
Callbacks are `onAnimationStart` and `onAnimationComplete`. Scroll-triggered
components take `inView` and `once`. A component that can be hidden and played
again takes `trigger`.

## Size

`size` is a step from `"xs" | "sm" | "md" | "lg" | "xl"`, with `"md"` the
default. A component offers only the steps it needs. Corner radius is `radius`.
Layout components never default to a screen height: they fill the box
`className` gives them. Text components take their size from the surrounding
text.

## Element props

Props extend the root element's props (`ComponentProps<"div">` and so on), and
everything not used by the component is spread onto the root, `ref` included.
`className` and `style` are merged, never replaced. Class props for inner parts
end in `ClassName`.

## Motion

Every animated component takes `reducedMotion?: "user" | "always" | "never"`,
defaulting to `"user"`, and has a calm version: fades stay, movement, blur and
loops stop.

## Exports

One default export per file, named after the file (`fluid-shader.tsx` exports
`FluidShader`). Types may be exported by name.

Every prop has a JSDoc comment. It becomes the description in the docs props
table and in the editor of anyone who installs the component.
