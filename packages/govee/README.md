# Govee for Corsair

List Govee lights and appliances, inspect state and scenes, and control supported capabilities.

```sh
pnpm add corsair @corsair-dev/govee
```

In Govee Home, open Settings and [apply for an API key](https://developer.govee.com/reference/apply-you-govee-api-key). Reuse your current key if possible. Issuing a new one invalidates earlier keys for that account. Store it with set_api_key. The key option is only for a default client without an explicit account.

Start with devices.list to find the sku, device and capabilities. For static scenes use the listed options. For dynamic and DIY scenes call scenes.listDynamic or scenes.listDiy. Copy the matching type, instance and value into devices.control. Supported values depend on the model. For example, powerSwitch takes 1 or 0 and colorRgb takes a packed RGB integer. Omit requestId to generate a unique identifier.

Every control can affect physical equipment, including an entire group. Check the target and confirm the result with devices.getState. Respect the [per-account and per-device limits](https://developer.govee.com/reference/control-you-devices). Govee documents 30 device lists per minute per account and 30 state queries per minute per device. This plugin uses the HTTP API. It does not subscribe to MQTT.

## Examples

**Find devices and capabilities**

```ts
await corsair.govee.api.devices.list({})
```

**Turn off a confirmed target**

```ts
await corsair.govee.api.devices.control({"sku": "H605C", "device": "64:09:C5:32:37:36:2D:13", "capability": {"type": "devices.capabilities.on_off", "instance": "powerSwitch", "value": 0}, "requestId": "uuid"})
```

