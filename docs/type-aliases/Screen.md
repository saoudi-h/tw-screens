[**tw-screens**](../README.md)

***

[tw-screens](../README.md) / Screen

# Type Alias: Screen

> **Screen** = \{ `raw`: `string`; \} \| \{ `min`: `string`; \} \| \{ `max`: `string`; \} \| \{ `max`: `string`; `min`: `string`; \}

Defined in: [utils/types.ts:18](https://github.com/saoudi-h/tw-screens/blob/622ccf27cd11f576189098d33f9bfa6e481d7e34/src/utils/types.ts#L18)

Defines the structure of a screen configuration object used in responsive design.

Screens can specify a `raw` CSS media query string, minimum or maximum widths, or
both min and max width values. Example configurations include:
- `{ raw: "(orientation: portrait)" }`
- `{ min: "768px" }`
- `{ max: "1024px" }`
- `{ min: "768px", max: "1024px" }`
