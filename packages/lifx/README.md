# LIFX for Corsair

Inspect LIFX lights and scenes, validate colors, and control lighting, effects and clean mode.

```sh
pnpm add corsair @corsair-dev/lifx
```

Create a personal access token in [LIFX Cloud settings](https://cloud.lifx.com/settings). Store it with set_api_key. It grants remote control of your lights. The key option applies only to the default client without an explicit account.

Call lights.list to find lights and capabilities. Use a stable selector like `id:d3b2f2d97452` and verify the target before changing anything. [Selectors](https://api.developer.lifx.com/reference/selectors) can address groups, scenes or every light with `all`. Separate up to 25 selectors with commas. Append zones or relay ranges such as `all|1-4`. A LIFX Switch relay may power other equipment. Devices without zones or relays ignore the suffix. For scenes.activate supply the UUID returned by scenes.list.

Durations and periods use seconds. Brightness and infrared use 0 to 1. Effects can turn lights on and may continue until stopped. Only enable clean mode on supported devices. All physical changes require an explicit target. Check each result for offline or timed-out lights. Where supported, fast mode can return `{ accepted: true }` before devices respond. Confirm the state before retrying.

## Examples

**Inspect connected devices**

```ts
await corsair.lifx.api.lights.list({})
```

**Turn one verified light blue**

```ts
await corsair.lifx.api.lights.setState({"selector": "id:d3b2f2d97452", "power": "on", "color": "blue saturation:0.5", "brightness": 0.5, "duration": 5})
```

