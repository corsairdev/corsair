# @corsair-dev/threecx

Manage 3CX extensions, departments, and PBX calls.

## Install

```bash
pnpm add @corsair-dev/threecx
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calls.create` | `threecx.api.calls.create` | `destructive` | Start an outbound call from a specific device. The call can incur PSTN charges. |
| `devices.get` | `threecx.api.devices.get` | `read` | Read one device registered to a directory number. |
| `devices.list` | `threecx.api.devices.list` | `read` | List the devices registered to a directory number. |
| `extensions.get` | `threecx.api.extensions.get` | `read` | Read devices and participants on a monitored directory number. |
| `extensions.list` | `threecx.api.extensions.list` | `read` | List directory numbers monitored by the application. |
| `groups.create` | `threecx.api.groups.create` | `destructive` | Create a department for PBX users and call routing. |
| `groups.delete` | `threecx.api.groups.delete` | `destructive` | Remove a department from the PBX. |
| `groups.deleteCompany` | `threecx.api.groups.deleteCompany` | `destructive` | Delete a company department and its configuration. |
| `groups.get` | `threecx.api.groups.get` | `read` | Retrieve one department, including members when requested. |
| `groups.list` | `threecx.api.groups.list` | `read` | List departments, optionally filtered by their exact name. |
| `groups.listMembers` | `threecx.api.groups.listMembers` | `read` | List department members with OData paging. |
| `groups.update` | `threecx.api.groups.update` | `destructive` | Update department settings, which can change call routing and membership. |
| `hotelRooms.assign` | `threecx.api.hotelRooms.assign` | `destructive` | Check in a guest and reset the room extension. This clears voicemail, recordings, call history, passwords, and settings. |
| `hotelRooms.clear` | `threecx.api.hotelRooms.clear` | `destructive` | Check out a guest and reset the room extension. This clears voicemail, recordings, call history, passwords, and settings. |
| `parkings.create` | `threecx.api.parkings.create` | `write` | Create a shared parking extension. |
| `parkings.delete` | `threecx.api.parkings.delete` | `destructive` | Delete a shared parking extension. |
| `parkings.get` | `threecx.api.parkings.get` | `read` | Retrieve a shared parking extension by its record ID. |
| `parkings.list` | `threecx.api.parkings.list` | `read` | List shared parking extensions with OData paging. |
| `participants.answer` | `threecx.api.participants.answer` | `destructive` | Answer a ringing call on a device with direct control. |
| `participants.attachData` | `threecx.api.participants.attachData` | `destructive` | Attach public data to this participant connection. Other PBX components can see it. |
| `participants.attachPartyData` | `threecx.api.participants.attachPartyData` | `destructive` | Attach public data to the remote party connection. Other PBX components can see it. |
| `participants.divert` | `threecx.api.participants.divert` | `destructive` | Replace a ringing participant with the specified destination. |
| `participants.drop` | `threecx.api.participants.drop` | `destructive` | End this participant’s call. |
| `participants.get` | `threecx.api.participants.get` | `read` | Read the current state of a call participant. |
| `participants.list` | `threecx.api.participants.list` | `read` | List participants in calls on a directory number. |
| `participants.route` | `threecx.api.participants.route` | `destructive` | Ring an alternative destination while keeping the participant on the call. |
| `participants.transfer` | `threecx.api.participants.transfer` | `destructive` | Transfer a connected call and hold the other party until the transfer completes. |
| `queues.list` | `threecx.api.queues.list` | `read` | List configured call queues with OData paging. |
| `ringGroups.list` | `threecx.api.ringGroups.list` | `read` | List configured ring groups with OData paging. |
| `system.getVersion` | `threecx.api.system.getVersion` | `read` | Read the PBX version from the X-3CX-Version response header. |
| `users.create` | `threecx.api.users.create` | `destructive` | Create a PBX extension and set its user information. |
| `users.delete` | `threecx.api.users.delete` | `destructive` | Delete one PBX user by record ID. |
| `users.deleteMany` | `threecx.api.users.deleteMany` | `destructive` | Delete several PBX users. Check the returned value array for per-user errors. |
| `users.get` | `threecx.api.users.get` | `read` | Retrieve a user by its PBX record ID. |
| `users.list` | `threecx.api.users.list` | `read` | List PBX users with OData paging or find users by their exact email. |
| `users.update` | `threecx.api.users.update` | `destructive` | Update PBX user details, including department roles and sign-in settings when supplied. |
| `websiteLinks.create` | `threecx.api.websiteLinks.create` | `destructive` | Create a live chat link, which can make live chat accessible on a website. |
| `websiteLinks.list` | `threecx.api.websiteLinks.list` | `read` | List website links with OData paging or find a link by its exact name. |
| `websiteLinks.validate` | `threecx.api.websiteLinks.validate` | `write` | Validate a proposed website link. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/threecx

## License

Apache-2.0
