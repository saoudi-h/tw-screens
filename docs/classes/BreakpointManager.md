[**tw-screens**](../README.md)

***

[tw-screens](../README.md) / BreakpointManager

# Class: BreakpointManager\<Screens\>

Defined in: [managers/BreakpointManager.ts:13](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L13)

Manages media query breakpoints and their states. Allows multiple instances
and provides a singleton for handling unique screen configurations.

## Type Parameters

### Screens

`Screens` *extends* [`ScreensConfig`](../type-aliases/ScreensConfig.md)

A configuration object or array defining breakpoints.

## Properties

### instances

> `static` **instances**: `Map`\<`string`, `BreakpointManager`\<`any`\>\>

Defined in: [managers/BreakpointManager.ts:16](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L16)

Map of instances for each unique screen configuration

## Methods

### cleanup()

> **cleanup**(): `void`

Defined in: [managers/BreakpointManager.ts:94](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L94)

Cleans up all event listeners and clears subscriptions, used primarily when resetting instances.

#### Returns

`void`

***

### getAllBreakpointStates()

> **getAllBreakpointStates**(): `Readonly`\<`Record`\<`string`, `boolean`\>\>

Defined in: [managers/BreakpointManager.ts:67](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L67)

Retrieves the state of all breakpoints.

#### Returns

`Readonly`\<`Record`\<`string`, `boolean`\>\>

An object with breakpoint names as keys and their match state as values.

***

### getBreakpointState()

> **getBreakpointState**(`name`): `boolean`

Defined in: [managers/BreakpointManager.ts:56](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L56)

Retrieves the current state (matched or not) for a specific breakpoint.

#### Parameters

##### name

`string`

The name of the breakpoint.

#### Returns

`boolean`

`true` if the breakpoint is currently matched, `false` otherwise.

#### Throws

Will throw an error if the breakpoint name is not defined.

***

### subscribe()

> **subscribe**(`name`, `callback`): () => `void`

Defined in: [managers/BreakpointManager.ts:78](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L78)

Subscribes to changes for a specific breakpoint, triggering the callback when it changes.

#### Parameters

##### name

`string`

The name of the breakpoint.

##### callback

[`Callback`](../type-aliases/Callback.md)

Function to call when the match state changes.

#### Returns

A function to unsubscribe from changes.

() => `void`

#### Throws

Will throw an error if the breakpoint name is not defined.

***

### getInstance()

> `static` **getInstance**\<`Screens`\>(`screens`): `BreakpointManager`\<`Screens`\>

Defined in: [managers/BreakpointManager.ts:40](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L40)

Retrieves or creates a singleton instance of `BreakpointManager` for the given configuration.

#### Type Parameters

##### Screens

`Screens` *extends* [`ScreensConfig`](../type-aliases/ScreensConfig.md)

#### Parameters

##### screens

`Screens`

Configuration for breakpoints.

#### Returns

`BreakpointManager`\<`Screens`\>

The singleton `BreakpointManager` instance.

***

### reset()

> `static` **reset**(): `void`

Defined in: [managers/BreakpointManager.ts:143](https://github.com/saoudi-h/tw-screens/blob/5d30350498fe49cfa8cabd87f03a81a0bb08b011/src/managers/BreakpointManager.ts#L143)

Resets all BreakpointManager instances by clearing subscriptions and cleaning up listeners.

#### Returns

`void`
