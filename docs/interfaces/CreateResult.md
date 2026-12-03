[**tw-screens**](../README.md)

***

[tw-screens](../README.md) / CreateResult

# Interface: CreateResult\<Screens\>

Defined in: [managers/create.ts:21](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/managers/create.ts#L21)

Defines the return type of the `create` function, providing hooks for working
with screen breakpoints.

## Type Parameters

### Screens

`Screens` *extends* [`ScreensConfig`](../type-aliases/ScreensConfig.md)

A configuration of breakpoints.

## Properties

### useBreakpointManager

> **useBreakpointManager**: () => [`BreakpointManager`](../classes/BreakpointManager.md)\<`Screens`\>

Defined in: [managers/create.ts:79](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/managers/create.ts#L79)

Provides access to the `BreakpointManager` instance managing the specified breakpoints.

#### Returns

[`BreakpointManager`](../classes/BreakpointManager.md)\<`Screens`\>

The singleton instance of `BreakpointManager`.

***

### useScreen

> **useScreen**: (`breakpointName`, `options?`) => `boolean`

Defined in: [managers/create.ts:28](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/managers/create.ts#L28)

Determines if a specified breakpoint is currently matched.

#### Parameters

##### breakpointName

`Screens` *extends* readonly `string`[] ? `Screens`\[`number`\] : `Extract`\<keyof `Screens`, `string`\>

The name of the breakpoint to check.

##### options?

[`UseScreenOptions`](UseScreenOptions.md)

Options to modify the matching behavior.

#### Returns

`boolean`

`true` if the breakpoint is matched; `false` otherwise.

***

### useScreenEffect

> **useScreenEffect**: (`breakpointName`, `effect`, `deps?`) => `void`

Defined in: [managers/create.ts:52](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/managers/create.ts#L52)

Runs an effect when a specified breakpoint is matched or not.

#### Parameters

##### breakpointName

`Screens` *extends* readonly `string`[] ? `Screens`\[`number`\] : `Extract`\<keyof `Screens`, `string`\>

The name of the breakpoint to observe.

##### effect

(`match`) => `void`

A function to run when the match status changes.

##### deps?

[`DependencyList`](../type-aliases/DependencyList.md)

Optional dependencies to control when the effect should re-run.

#### Returns

`void`

***

### useScreenReverse

> **useScreenReverse**: (`breakpointName`) => `boolean`

Defined in: [managers/create.ts:40](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/managers/create.ts#L40)

Determines if a specified breakpoint is currently not matched.

#### Parameters

##### breakpointName

`Screens` *extends* readonly `string`[] ? `Screens`\[`number`\] : `Extract`\<keyof `Screens`, `string`\>

The name of the breakpoint to check.

#### Returns

`boolean`

`true` if the breakpoint is not matched; `false` otherwise.

***

### useScreenValue

> **useScreenValue**: \<`T`, `U`\>(`breakpointName`, `valid`, `invalid`) => `T` \| `U`

Defined in: [managers/create.ts:67](https://github.com/saoudi-h/tw-screens/blob/4c6cee1727df2deceda6db08c7766021928ee77c/src/managers/create.ts#L67)

Returns a specified value based on whether the breakpoint is matched or not.

#### Type Parameters

##### T

`T`

##### U

`U`

#### Parameters

##### breakpointName

`Screens` *extends* readonly `string`[] ? `Screens`\[`number`\] : `Extract`\<keyof `Screens`, `string`\>

The name of the breakpoint to check.

##### valid

`T`

The value returned if the breakpoint is matched.

##### invalid

`U`

The value returned if the breakpoint is not matched.

#### Returns

`T` \| `U`

Either `valid` or `invalid` based on the match state.
