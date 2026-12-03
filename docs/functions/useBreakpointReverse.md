[**tw-screens**](../README.md)

***

[tw-screens](../README.md) / useBreakpointReverse

# Function: useBreakpointReverse()

> **useBreakpointReverse**(`breakpoint`): `boolean`

Defined in: [hooks/useBreakpointReverse.ts:19](https://github.com/saoudi-h/tw-screens/blob/622ccf27cd11f576189098d33f9bfa6e481d7e34/src/hooks/useBreakpointReverse.ts#L19)

`useBreakpointReverse` is a React hook that checks if the current window size
does *not* match a specified breakpoint. Internally, it uses the `useBreakpoint`
hook with the `reverse` option enabled.

## Parameters

### breakpoint

[`ScreenValue`](../type-aliases/ScreenValue.md)

The breakpoint to match, provided as a screen size value.

## Returns

`boolean`

`true` if the breakpoint is not matched, `false` otherwise.

## Example

```typescript
const isMobile = useBreakpointReverse("680px");
const isDesktop = useBreakpointReverse({ max: "480px" });
const isMobile = useBreakpointReverse({ min: "480px" });
```
