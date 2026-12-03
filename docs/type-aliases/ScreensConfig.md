[**tw-screens**](../README.md)

***

[tw-screens](../README.md) / ScreensConfig

# Type Alias: ScreensConfig

> **ScreensConfig** = `string`[] \| readonly `string`[] \| [`KeyValuePair`](KeyValuePair.md)\<`string`, `string` \| [`Screen`](Screen.md) \| [`Screen`](Screen.md)[]\>

Defined in: [utils/types.ts:30](https://github.com/saoudi-h/tw-screens/blob/622ccf27cd11f576189098d33f9bfa6e481d7e34/src/utils/types.ts#L30)

Configures a set of screens for responsive breakpoints.
- Can be an array or readonly array of screen strings.
- Can also use key-value pairs where keys are labels (e.g., `sm`, `md`) and values
  specify either a string, `Screen` object, or nested array of screens.
