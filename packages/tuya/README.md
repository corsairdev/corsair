# @corsair-dev/tuya

Discover and control Tuya Smart and Smart Life devices through Tuya Cloud.

## Install

```bash
pnpm add @corsair-dev/tuya
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `automations.create` | `tuya.api.automations.create` | `destructive` | Create an app automation that can control devices unattended. Requires Smart Home Scene Linkage (legacy). |
| `automations.delete` | `tuya.api.automations.delete` | `destructive` | Delete an app automation. Requires Smart Home Scene Linkage (legacy). |
| `automations.get` | `tuya.api.automations.get` | `read` | Read an app automation and its triggers. Requires Smart Home Scene Linkage (legacy). |
| `automations.list` | `tuya.api.automations.list` | `read` | List app automations in a home. Requires Smart Home Scene Linkage (legacy). |
| `automations.setEnabled` | `tuya.api.automations.setEnabled` | `destructive` | Enable or disable an app automation. Requires Smart Home Scene Linkage (legacy). |
| `automations.update` | `tuya.api.automations.update` | `destructive` | Replace an app automation and its triggers. Requires Smart Home Scene Linkage (legacy). |
| `categories.functions` | `tuya.api.categories.functions` | `read` | Get standard commands defined for a category. |
| `categories.list` | `tuya.api.categories.list` | `read` | List Tuya device category codes and names. |
| `categories.status` | `tuya.api.categories.status` | `read` | Get possible status codes and values for a category. |
| `devices.batchGet` | `tuya.api.devices.batchGet` | `read` | Get details for up to 20 devices. |
| `devices.batchStatus` | `tuya.api.devices.batchStatus` | `read` | Read standard status values for up to 20 devices. |
| `devices.desiredProperties` | `tuya.api.devices.desiredProperties` | `read` | Read desired properties queued for the device. Tuya can return null for an empty queue. |
| `devices.firmware` | `tuya.api.devices.firmware` | `read` | Check firmware versions and available updates. |
| `devices.firmwareProgress` | `tuya.api.devices.firmwareProgress` | `read` | Read firmware update progress on a channel. |
| `devices.functions` | `tuya.api.devices.functions` | `read` | List standard commands supported by one device. |
| `devices.get` | `tuya.api.devices.get` | `read` | Get a device, its product, space and online state. `name` is the name from the Tuya app. |
| `devices.inSpaces` | `tuya.api.devices.inSpaces` | `read` | List every device in up to five project spaces, optionally including their child spaces. With page_size or last_id, return one page of up to 20. |
| `devices.list` | `tuya.api.devices.list` | `read` | List every project device. `name` is the name from the Tuya app. With page_size or last_id, return one page of up to 20. |
| `devices.logs` | `tuya.api.devices.logs` | `read` | Read device events. Types include online (1), offline (2), commands (5) and reports (7). Use query_type 1 for the free edition or 2 for paid. |
| `devices.model` | `tuya.api.devices.model` | `read` | Read device-specific properties, access modes, actions and events. |
| `devices.properties` | `tuya.api.devices.properties` | `read` | Read the latest reported property values, optionally filtered by code. |
| `devices.rename` | `tuya.api.devices.rename` | `write` | Change the device name. |
| `devices.reportLogs` | `tuya.api.devices.reportLogs` | `read` | Read historical values for property codes. Pass last_row_key for the next page. An empty list means nothing was reported in the period. |
| `devices.revealLocalKey` | `tuya.api.devices.revealLocalKey` | `destructive` | Reveal one device’s local key if available. It can grant control on the local network. Keep it private. |
| `devices.revealNetworkAndLocation` | `tuya.api.devices.revealNetworkAndLocation` | `destructive` | Reveal one device’s IP address, hardware UUID and precise location if available. Excludes the local key. |
| `devices.runAction` | `tuya.api.devices.runAction` | `destructive` | Run an action from devices.model on a physical device. Refuses an action the device does not have. Switches, lights and gates mostly use devices.sendCommands. |
| `devices.sendCommands` | `tuya.api.devices.sendCommands` | `destructive` | Control a physical device using codes from devices.specification. Confirm the target and action first. Read devices.status afterward. |
| `devices.setDesiredProperties` | `tuya.api.devices.setDesiredProperties` | `destructive` | Queue property changes for when a device reconnects. Duration is in seconds. |
| `devices.setProperties` | `tuya.api.devices.setProperties` | `destructive` | Change writable properties on an online device. Confirm the target and action first. Check devices.properties afterward. |
| `devices.signal` | `tuya.api.devices.signal` | `read` | Get Wi-Fi or Zigbee signal strength. A timestamp alone means there is no recent measurement. |
| `devices.specification` | `tuya.api.devices.specification` | `read` | Look up supported standard commands, value types, ranges and status codes. |
| `devices.state` | `tuya.api.devices.state` | `read` | Check whether a device is frozen (1) or unfrozen (0). |
| `devices.status` | `tuya.api.devices.status` | `read` | Read current standard status values. |
| `devices.subDevices` | `tuya.api.devices.subDevices` | `read` | List Zigbee devices paired with a gateway. |
| `groups.addDevices` | `tuya.api.groups.addDevices` | `destructive` | Add devices to a group and include them in future group commands. |
| `groups.create` | `tuya.api.groups.create` | `write` | Create a group of compatible devices and return its membership task. |
| `groups.delete` | `tuya.api.groups.delete` | `destructive` | Delete a group and return its removal task. |
| `groups.devices` | `tuya.api.groups.devices` | `read` | Page through the devices belonging to a group. |
| `groups.forDevice` | `tuya.api.groups.forDevice` | `read` | Find all groups containing this device. |
| `groups.get` | `tuya.api.groups.get` | `read` | Get a device group by ID. |
| `groups.list` | `tuya.api.groups.list` | `read` | List device groups in a project space. |
| `groups.properties` | `tuya.api.groups.properties` | `read` | List property codes and constraints for group control. |
| `groups.removeDevices` | `tuya.api.groups.removeDevices` | `destructive` | Remove selected devices from a group. |
| `groups.setProperties` | `tuya.api.groups.setProperties` | `destructive` | Send property changes to every device in a group. Confirm the members and intended changes first. |
| `groups.status` | `tuya.api.groups.status` | `read` | Read current property values for a group. |
| `groups.task` | `tuya.api.groups.task` | `read` | Check which devices succeeded or failed in a group membership task. |
| `groups.update` | `tuya.api.groups.update` | `write` | Rename a device group or change its product. |
| `homes.create` | `tuya.api.homes.create` | `write` | Create a home and optional rooms for a linked app user. |
| `homes.delete` | `tuya.api.homes.delete` | `destructive` | Delete a home. Confirm the home and the effect on all linked devices and members. |
| `homes.devices` | `tuya.api.homes.devices` | `read` | List devices in a home with their latest reported status. |
| `homes.get` | `tuya.api.homes.get` | `read` | Get a home by its ID. |
| `homes.linkedDevices` | `tuya.api.homes.linkedDevices` | `read` | Discover devices linked through app accounts. Use uid for homes.list and owner_id for the home. Pass last_row_key to continue. |
| `homes.list` | `tuya.api.homes.list` | `read` | List homes of a linked Tuya Smart or Smart Life app user. |
| `homes.members` | `tuya.api.homes.members` | `read` | List home members and their roles. |
| `homes.revealLocation` | `tuya.api.homes.revealLocation` | `destructive` | Reveal the place name and precise location of one home if available. Keep the result private. |
| `homes.update` | `tuya.api.homes.update` | `write` | Update a home name and optionally its location. |
| `homes.userDevices` | `tuya.api.homes.userDevices` | `read` | List an app user’s own or shared devices. |
| `rooms.addDevices` | `tuya.api.rooms.addDevices` | `write` | Assign devices to a room. |
| `rooms.create` | `tuya.api.rooms.create` | `write` | Create a room and return its ID. |
| `rooms.delete` | `tuya.api.rooms.delete` | `destructive` | Delete a room from a home. |
| `rooms.devices` | `tuya.api.rooms.devices` | `read` | List devices and their current status in one room. |
| `rooms.list` | `tuya.api.rooms.list` | `read` | List rooms and their IDs in a home. |
| `rooms.removeDevices` | `tuya.api.rooms.removeDevices` | `destructive` | Remove devices from a room. |
| `rooms.rename` | `tuya.api.rooms.rename` | `write` | Rename a room. |
| `rooms.replaceDevices` | `tuya.api.rooms.replaceDevices` | `destructive` | Replace the device list for a room. |
| `rules.create` | `tuya.api.rules.create` | `destructive` | Create a cloud scene or automation. Automations need conditions and can control physical devices unattended. |
| `rules.delete` | `tuya.api.rules.delete` | `destructive` | Delete specified cloud rules in a space. |
| `rules.get` | `tuya.api.rules.get` | `read` | Read a cloud rule, including its actions and conditions. |
| `rules.list` | `tuya.api.rules.list` | `read` | List cloud tap-to-run scenes or automations in a project space. |
| `rules.setEnabled` | `tuya.api.rules.setEnabled` | `destructive` | Enable or disable cloud automation rules in a space. |
| `rules.trigger` | `tuya.api.rules.trigger` | `destructive` | Run a cloud tap-to-run scene after confirming its actions. |
| `rules.update` | `tuya.api.rules.update` | `destructive` | Update a cloud rule and its actions, conditions or active hours. |
| `scenes.backgrounds` | `tuya.api.scenes.backgrounds` | `read` | List default background images for app scenes. Requires Smart Home Scene Linkage (legacy). |
| `scenes.create` | `tuya.api.scenes.create` | `destructive` | Create a tap-to-run app scene. Requires Smart Home Scene Linkage (legacy). |
| `scenes.delete` | `tuya.api.scenes.delete` | `destructive` | Delete a tap-to-run app scene. Requires Smart Home Scene Linkage (legacy). |
| `scenes.list` | `tuya.api.scenes.list` | `read` | List tap-to-run scenes in a Smart Life or Tuya Smart home. Requires Smart Home Scene Linkage (legacy). |
| `scenes.trigger` | `tuya.api.scenes.trigger` | `destructive` | Run an app scene after confirming its actions. Requires Smart Home Scene Linkage (legacy). |
| `scenes.update` | `tuya.api.scenes.update` | `destructive` | Replace the name, background and actions of an app scene. Requires Smart Home Scene Linkage (legacy). |
| `spaces.create` | `tuya.api.spaces.create` | `write` | Create a project space or child space. |
| `spaces.delete` | `tuya.api.spaces.delete` | `destructive` | Delete a project space. |
| `spaces.get` | `tuya.api.spaces.get` | `read` | Read a space, its parent and root. |
| `spaces.isChild` | `tuya.api.spaces.isChild` | `read` | Check the parent and child relationship between two spaces. |
| `spaces.list` | `tuya.api.spaces.list` | `read` | List project space IDs. Omit space_id for top-level spaces and use last_row_key for pagination. |
| `spaces.resources` | `tuya.api.spaces.resources` | `read` | List resource IDs and types in a project space. |
| `spaces.update` | `tuya.api.spaces.update` | `write` | Update a project space name or description. |
| `timers.create` | `tuya.api.timers.create` | `destructive` | Schedule device commands with explicit time zone, days and times. Requires Smart Home Scene Linkage (legacy). |
| `timers.delete` | `tuya.api.timers.delete` | `destructive` | Delete a scheduled device command group. Requires Smart Home Scene Linkage (legacy). |
| `timers.list` | `tuya.api.timers.list` | `read` | List scheduled commands for a device. Requires Smart Home Scene Linkage (legacy). |
| `timers.setEnabled` | `tuya.api.timers.setEnabled` | `destructive` | Enable or disable a scheduled device command group. Requires Smart Home Scene Linkage (legacy). |
| `timers.update` | `tuya.api.timers.update` | `destructive` | Replace a scheduled device command group. Requires Smart Home Scene Linkage (legacy). |

## Auth

Create a Smart Home cloud project at [Tuya](https://platform.tuya.com/cloud/). Authorize IoT Core, Authorization Token Management and Smart Home Basic Service. In **Devices → Link App Account**, scan the QR code with Tuya Smart or Smart Life.

Each account needs the project's Access Secret (`api_key`), Access ID (`client_id`) and data center (`region`). For a single SDK account, use `tuya({ key, clientId, region })`. Choose `us` for Western America, `us-east` for Eastern America, `eu` for Central Europe, `eu-west` for Western Europe, `cn` for China, `in` for India or `sg` for Singapore.

Start with `devices.list` and read `devices.specification` before issuing commands. Inventory reads exclude local keys, network identifiers and precise locations. The separate `devices.revealLocalKey`, `devices.revealNetworkAndLocation` and `homes.revealLocation` operations require destructive access. Keep their results private.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tuya

## License

Apache-2.0
