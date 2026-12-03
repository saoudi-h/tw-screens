[**tw-screens**](../README.md)

***

[tw-screens](../README.md) / useBreakpoint

# Function: useBreakpoint()

> **useBreakpoint**(`breakpoint`, `options?`): `boolean`

Defined in: [hooks/useBreakpoint.ts:33](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/hooks/useBreakpoint.ts#L33)

React hook that checks if the current window size matches a specified breakpoint.

## Parameters

### breakpoint

[`ScreenValue`](../type-aliases/ScreenValue.md)

The breakpoint to match, which can be a string or an object defining screen size.

### options?

[`UseBreakpointOptions`](../interfaces/UseBreakpointOptions.md)

Optional settings to reverse the matching logic.

## Returns

`boolean`

`true` if the breakpoint is matched, `false` otherwise. Reverses the value if `reverse` is enabled.
On the server, and in the snapshot used during hydration, the hook returns `false`.

## Example

```typescript
const isMediumScreen = useBreakpoint("768px");
const isSmallScreen = useBreakpoint({ max: "480px" });
const isMobile = useBreakpoint("680px", { reverse: true });
const isXS = useBreakpointReverse("480px");
const isLandscape = useBreakpointReverse({ raw: "(orientation: landscape)" });
```
