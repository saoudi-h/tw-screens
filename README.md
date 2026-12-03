**tw-screens** • [**Docs**](./docs/README.md)

---

# tw-screens

**`tw-screens`** is a lightweight TypeScript library that turns Tailwind-style breakpoints into typed React hooks. It is meant for the cases where CSS responsive utilities are not enough: conditional rendering and logic changes at a breakpoint.

- **Size**: ~4.5 kB ESM (~1.8 kB gzipped)
- **Type-safe**: Full TypeScript support for optimal DX
- **Coverage**: 90%+ test coverage
- **Compatibility**: Tailwind CSS breakpoint API
- **Performance**: Optimized BreakpointManager for minimal overhead
- **Zero Dependencies**: Minimal footprint

---

## Features

- **Dynamic Breakpoints**: Customizable breakpoints on the fly.
- **Tailwind-style screens**: `min`, `max` and `raw` values with the same shape as Tailwind breakpoints.
- **Responsive Hooks**: Includes `useScreen`, `useScreenReverse`, `useScreenValue`, and `useScreenEffect`.
- **Optimized Performance**: Efficient management via BreakpointManager without requiring a provider.
- **Lightweight**: ~4.5 kB ESM (~1.8 kB gzipped) keeps your bundle small.
- **SSR Compatible**: Works seamlessly with server-side rendering.

---

## Installation

Install `tw-screens` via npm, yarn or pnpm:

```sh
npm install tw-screens
```

or

```sh
yarn add tw-screens
```

or

```sh
pnpm add tw-screens
```

---

## Getting Started

`tw-screens` is flexible for defining breakpoints and using them in your components.

### Step-by-Step Example: Tailwind CSS Breakpoints

Easily integrate `tw-screens` with your Tailwind CSS configuration.

1. **Define Screens Configuration**

Define screens similar to Tailwind CSS using `min`, `max`, or `raw`.

```typescript
// screens.ts
export const screens = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
    custom: { min: '600px', max: '900px' },
    wide: { raw: '(min-width: 1600px)' },
} as const
```

2. **Create Hooks Using `tw-screens`**

Use the `create` function to generate hooks for managing breakpoints.

```typescript
// hooks.ts
import { create } from 'tw-screens'
import { screens } from './screens'

export const { useScreen, useScreenReverse, useScreenValue, useScreenEffect } = create(screens)
```

3. **Keep visual breakpoints in CSS (Tailwind v4)**

Tailwind v4 holds screens in CSS, not in `tailwind.config.js`. Use native responsive utilities for visual changes and keep your JavaScript breakpoint names for logic-only decisions.

```css
/* app.css */
@import "tailwindcss";

@theme {
    --breakpoint-sm: 40rem;
    --breakpoint-md: 48rem;
    --breakpoint-lg: 64rem;
    --breakpoint-xl: 80rem;
    --breakpoint-2xl: 96rem;
}
```

The JS `screens` object above is intentionally independent: duplicating the values is cheap, and it prevents visual and logical breakpoints from being silently coupled.

4. **Use Hooks in Components**

Use the generated hooks in your components.

```typescript
// ExampleComponent.tsx
import React from "react";
import { useScreen } from "./hooks";

const ExampleComponent = () => {
  const isDesktop = useScreen("md");

  return <div>{isDesktop ? "Desktop View" : "Mobile View"}</div>;
};

export default ExampleComponent;
```

### Raw CSS Breakpoints for Flexibility

Define custom breakpoints directly using CSS media queries.

```typescript
import { useBreakpoint } from 'tw-screens';

function CustomRawBreakpointComponent() {
  const isWideScreen = useBreakpoint({ raw: "screen and (min-width: 1400px)" });

  return <div>{isWideScreen ? "Wide Screen View" : "Regular View"}</div>;
}
```

### Typed hooks or ad-hoc breakpoints

1. **Typed hooks with `create()`**: define your logical screens once at module level and get typed hook names. Calling `create()` without arguments uses the default Tailwind-compatible screens:

    ```typescript
    import { create } from 'tw-screens'

    export const { useScreen, useScreenReverse, useScreenValue, useScreenEffect } = create()
    ```

2. **Ad-hoc breakpoints with `useBreakpoint`**: use for one-off decisions without a shared configuration:

    ```typescript
    import { useBreakpoint } from 'tw-screens';

    const ExampleComponent = () => {
      const isMediumScreen = useBreakpoint("850px");
      return <div>{isMediumScreen ? "Medium Screen" : "Other Screen"}</div>;
    };
    ```

Both APIs are exported from the package root; there is no `tw-screens/hooks` subpath.

---

## API Documentation

- **`create(screens: ScreensConfig)`**
    - Generates hooks like `useScreen`, `useScreenReverse`, and others for custom breakpoints.

- **`useBreakpoint(breakpoint: ScreenValue, options?: UseBreakpointOptions): boolean`**
    - **breakpoint**: A string or object (`{ min: '640px', max: '1024px' }`).

- **`useBreakpointReverse(breakpoint: ScreenValue): boolean`**
    - Provides the opposite of `useBreakpoint`.

All hooks are based on `useSyncExternalStore`. The server snapshot is `false`: on SSR the first client render matches the server, then updates when a media query is evaluated. Style-first differences should stay in CSS to avoid visible flashes.

Requires React 18 or later. Development requires Node 22.22.2+ or 24.15+ (Node 23 is not supported by the toolchain).

For more details, check the [documentation](./docs/README.md).

---

## Tailwind v4 & Best Practices

Tailwind v4 moved screens from `tailwind.config.js` to CSS `@theme`. This package is deliberately **not** a replacement for responsive utilities:

1. **CSS first**: prefer native utilities such as `hidden md:block` for anything visual. CSS is faster, does not re-render React trees and avoids SSR flashes.
2. **Hooks only for logic**: mount or unmount a heavy component, swap a data source or run breakpoint-dependent logic. CSS cannot express those cases.
3. **Separate concerns**: define visual breakpoints in CSS `@theme` and logical breakpoints with `create()` or `useBreakpoint()`. Duplicating a few values is preferable to coupling the two layers.

---

## Problem Solved

`tw-screens` gives React a typed, provider-free signal when a breakpoint must change what the application renders or does.

- **Type safety**: breakpoint names are inferred from your configuration.
- **Narrow scope**: conditional rendering and logic, not visual styling.
- **Performance**: typed hooks share one `BreakpointManager` per configuration; every distinct media query is observed once and reference-counted across all hooks, with its listener released when the last consumer unmounts.
- **SSR aware**: explicit `false` server snapshot with client-side update. Every breakpoint read outside a browser yields `false`; the client value is applied after hydration.
- **No runtime dependencies** beyond the React peer.

---

## Contributing

We welcome contributions to improve `tw-screens`. Feel free to open issues, suggest features, or contribute code!

---

## Other projects

Related open-source projects by [Hakim Saoudi](https://github.com/saoudi-h):

- [Postdot](https://postdot.app/?utm_source=github&utm_medium=readme&utm_campaign=tw-screens): self-hosted social publishing for you and your agents
- [Solar Icons](https://solar-icons.dev/?utm_source=github&utm_medium=readme&utm_campaign=tw-screens): an icon catalogue in six styles, with packages for major frameworks
- [RateLock](https://ratelock-docs.vercel.app/?utm_source=github&utm_medium=readme&utm_campaign=tw-screens): rate limiting for Node.js, Bun and other runtimes
- [Autonomos](https://github.com/saoudi-h/autonomos): a protocol that gives AI coding agents structured project context
- [Tala Tools](https://github.com/saoudi-h/tala-tools): shared lint, format, TypeScript and build configurations

## License

`tw-screens` is MIT licensed.

---

For full documentation, please check our [documentation](./docs/README.md) folder.
