# @corsair-dev/seam

Work with the smart locks, access systems, thermostats, noise sensors, cameras and pools connected to Seam: give someone access for a stay, make door codes, lock and unlock doors, set temperatures and read what happened.

## Install

```bash
pnpm add @corsair-dev/seam
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessCodes.create` | `seam.api.accessCodes.create` | `destructive` | Set a door code on a lock. This decides who can get in. Without ends_at it works until you delete it. Seam sets it a little later: call actionAttempts.get, or read the code until is_issued is true and pending_mutations is empty. With is_offline_access_code Seam cannot change or delete the code afterwards, max_time_rounding can move its times by up to a day, and you cannot choose the code. |
| `accessCodes.createMultiple` | `seam.api.accessCodes.createMultiple` | `destructive` | Set one door code on several locks. This decides who can get in. Without ends_at it works until you delete it. |
| `accessCodes.delete` | `seam.api.accessCodes.delete` | `destructive` | Delete a door code. Seam asks the locks to remove it, which can take over an hour or fail, for example when a lock is offline. Until then it may still open the door. Seam cannot delete an offline code. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `accessCodes.get` | `seam.api.accessCodes.get` | `read` | Get one door code. |
| `accessCodes.list` | `seam.api.accessCodes.list` | `read` | List the door codes on smart locks, with the codes themselves. |
| `accessCodes.pullBackup` | `seam.api.accessCodes.pullBackup` | `destructive` | Take a backup code from the pool of a lock, for when the main code does not work. The backup code opens the door at once. |
| `accessCodes.suggest` | `seam.api.accessCodes.suggest` | `read` | Get a code that fits a device. It is not set on the device: pass it to accessCodes.create. |
| `accessCodes.update` | `seam.api.accessCodes.update` | `destructive` | Change a door code, its name or when it works. type ongoing takes the end away, so it never expires. Seam cannot change an offline code. This decides who can get in. The old code or end stays on the lock until the change is done. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `accessCodes.updateMultiple` | `seam.api.accessCodes.updateMultiple` | `destructive` | Change the name or times of all door codes with one common_code_key. This decides who can get in. The reply only says that Seam took it: the old times stay on each lock until pending_mutations of accessCodes.get is empty. |
| `accessGrants.addMethods` | `seam.api.accessGrants.addMethods` | `destructive` | Add another door code, card, mobile key or QR code to an access grant. This decides who can get in. |
| `accessGrants.create` | `seam.api.accessGrants.create` | `destructive` | Give a person access to devices, entrances or spaces for a period, with a door code, key card, mobile key or QR code. This decides who can get in. Without ends_at it lasts until you delete it. Seam makes the code or key a little later: read it with accessMethods.list. |
| `accessGrants.delete` | `seam.api.accessGrants.delete` | `destructive` | Delete an access grant. Seam asks the locks to remove it, which can take over an hour or fail, for example when a lock is offline. Until then its codes, cards and keys may still open the doors. A door code can stay on a lock after its access method is gone: accessCodes.list shows it, and the event accessMethod.deleted names it. |
| `accessGrants.get` | `seam.api.accessGrants.get` | `read` | Get one access grant with its access methods. The link of a mobile key is left out: read it with accessMethods.get. |
| `accessGrants.getRelated` | `seam.api.accessGrants.getRelated` | `read` | Get access grants together with their devices, entrances, people and access methods. |
| `accessGrants.list` | `seam.api.accessGrants.list` | `read` | List access grants: who may enter which doors, and when. |
| `accessGrants.update` | `seam.api.accessGrants.update` | `destructive` | Change the name or times of an access grant. This decides who can get in. Its codes, keys and cards do not work until Seam has set them again, and a card has to be encoded again. ends_at null takes the end away, so the access never expires. To change the doors, create a new grant and delete the old one. |
| `accessGroups.delete` | `seam.api.accessGroups.delete` | `destructive` | Delete an access group. Its users lose the access it gave. |
| `accessGroups.get` | `seam.api.accessGroups.get` | `read` | Get one access group. |
| `accessGroups.list` | `seam.api.accessGroups.list` | `read` | List the access groups of access systems. |
| `accessGroups.listEntrances` | `seam.api.accessGroups.listEntrances` | `read` | List the entrances an access group opens. |
| `accessGroups.listUsers` | `seam.api.accessGroups.listUsers` | `read` | List the users in an access group. |
| `accessMethods.assignCard` | `seam.api.accessMethods.assignCard` | `destructive` | Give an access method a card that is encoded already, by its number. This decides who can get in. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `accessMethods.delete` | `seam.api.accessMethods.delete` | `destructive` | Delete one access method. The rest of the grant stays. Seam asks the locks to remove it, which can take over an hour or fail, for example when a lock is offline. Until then it may still open the doors. A door code can stay on a lock after its access method is gone: accessCodes.list shows it, and the event accessMethod.deleted names it. Seam plans to replace this call. |
| `accessMethods.encodeCard` | `seam.api.accessMethods.encodeCard` | `destructive` | Write an access method on the card that lies on an encoder. This decides who can get in. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `accessMethods.get` | `seam.api.accessMethods.get` | `read` | Get one access method, with its door code or the link of its mobile key once it is issued. Anyone with that link can use the key. |
| `accessMethods.getQrCode` | `seam.api.accessMethods.getQrCode` | `destructive` | Get the QR code of an access method as an SVG image. Anyone who has it can open the doors of the grant. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `accessMethods.getRelated` | `seam.api.accessMethods.getRelated` | `read` | Get access methods together with their grants, devices and entrances. |
| `accessMethods.list` | `seam.api.accessMethods.list` | `read` | List the door codes, cards and mobile keys of access grants. The link of a mobile key is left out: read it with accessMethods.get. |
| `accessMethods.unlock` | `seam.api.accessMethods.unlock` | `destructive` | Unlock an entrance with the cloud key of an access method. This opens a real door. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `actionAttempts.get` | `seam.api.actionAttempts.get` | `read` | Get how an action went. status is pending until it is success or error, and error says why it failed. |
| `actionAttempts.list` | `seam.api.actionAttempts.list` | `read` | List action attempts by their ids or by device. |
| `cameras.getClip` | `seam.api.cameras.getClip` | `read` | Get the video clip of a camera event. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `cameras.getImage` | `seam.api.cameras.getImage` | `read` | Get a picture for a camera event. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `clientSessions.create` | `seam.api.clientSessions.create` | `destructive` | Create a client session for an app. The token in the reply gives an app access to the accounts and people of the session. |
| `clientSessions.delete` | `seam.api.clientSessions.delete` | `destructive` | Delete a client session. Its token stops working. |
| `clientSessions.get` | `seam.api.clientSessions.get` | `read` | Get one client session, without its token. |
| `clientSessions.getOrCreate` | `seam.api.clientSessions.getOrCreate` | `destructive` | Get the client session of a user, or create one. The token in the reply gives an app access to the accounts and people of the session. |
| `clientSessions.grantAccess` | `seam.api.clientSessions.grantAccess` | `destructive` | Give a client session more accounts, connect webviews or people. |
| `clientSessions.list` | `seam.api.clientSessions.list` | `read` | List client sessions, without their tokens. |
| `clientSessions.revoke` | `seam.api.clientSessions.revoke` | `destructive` | Revoke a client session. Its token stops working. |
| `connectedAccounts.delete` | `seam.api.connectedAccounts.delete` | `destructive` | Delete a connected account with its devices, events and door codes in Seam. Nothing is deleted at the maker, so codes that are on a lock can keep working. |
| `connectedAccounts.get` | `seam.api.connectedAccounts.get` | `read` | Get one connected account by its id or email address. |
| `connectedAccounts.list` | `seam.api.connectedAccounts.list` | `read` | List connected accounts, the sign-ins at makers of devices. |
| `connectedAccounts.sync` | `seam.api.connectedAccounts.sync` | `write` | Ask Seam to read an account at the maker again. |
| `connectedAccounts.update` | `seam.api.connectedAccounts.update` | `destructive` | Change a connected account: its name, metadata, customer, or whether new devices are managed, which Seam bills for. custom_metadata replaces all of it, and customer_key moves everything in the account to that customer. |
| `connectWebviews.create` | `seam.api.connectWebviews.create` | `write` | Make a page where someone signs in to their device account to connect it. Send them the url. Use a new one for each sign-in. Seam manages and bills for the devices it finds, unless automatically_manage_new_devices is false. |
| `connectWebviews.delete` | `seam.api.connectWebviews.delete` | `destructive` | Delete a connect webview. Its page stops working. |
| `connectWebviews.get` | `seam.api.connectWebviews.get` | `read` | Get one connect webview, with whether the sign-in worked. |
| `connectWebviews.list` | `seam.api.connectWebviews.list` | `read` | List connect webviews, without their addresses. |
| `connectWebviews.reconnect` | `seam.api.connectWebviews.reconnect` | `write` | Make a page where someone signs in again to an account that lost its connection. |
| `credentials.assign` | `seam.api.credentials.assign` | `destructive` | Give a credential to an access system user. This decides who can get in. |
| `credentials.create` | `seam.api.credentials.create` | `destructive` | Create a code, card or mobile key in an access system. This decides who can get in. Without ends_at it has no end. Seam recommends accessGrants.create for new access. |
| `credentials.delete` | `seam.api.credentials.delete` | `destructive` | Delete a credential from an access system. Seam does not say when the doors stop taking it. |
| `credentials.get` | `seam.api.credentials.get` | `read` | Get one credential. |
| `credentials.list` | `seam.api.credentials.list` | `read` | List the codes, cards and mobile keys in access systems. |
| `credentials.listEntrances` | `seam.api.credentials.listEntrances` | `read` | List the entrances a credential opens. |
| `credentials.unassign` | `seam.api.credentials.unassign` | `destructive` | Take a credential away from an access system user. |
| `credentials.update` | `seam.api.credentials.update` | `destructive` | Change the code or end of a credential. This decides who can get in. |
| `dailyPrograms.create` | `seam.api.dailyPrograms.create` | `write` | Create a daily program for a thermostat. It is not used until the weekly program has it. |
| `dailyPrograms.delete` | `seam.api.dailyPrograms.delete` | `destructive` | Delete a daily program of a thermostat. |
| `dailyPrograms.update` | `seam.api.dailyPrograms.update` | `destructive` | Change a daily program. Its periods are replaced by the ones you send. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `devices.get` | `seam.api.devices.get` | `read` | Get one device by its id or name. |
| `devices.list` | `seam.api.devices.list` | `read` | List devices of every kind, with their state and what they can do. |
| `devices.listProviders` | `seam.api.devices.listProviders` | `read` | List the makers Seam can connect. |
| `devices.setManaged` | `seam.api.devices.setManaged` | `destructive` | Stop managing a device, or switch its pool of backup codes. When you stop, its door codes stay on the lock and keep working, and Seam no longer removes them at their end: delete them first. Seam cannot control a device it does not manage, and does not bill for it. |
| `devices.update` | `seam.api.devices.update` | `write` | Change the name or custom metadata of a device. Metadata keys you leave out are kept. |
| `encoders.encode` | `seam.api.encoders.encode` | `destructive` | Write a credential on the card that lies on an encoder. This decides who can get in. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `encoders.get` | `seam.api.encoders.get` | `read` | Get one encoder. |
| `encoders.list` | `seam.api.encoders.list` | `read` | List card encoders, the devices that write key cards. |
| `encoders.scan` | `seam.api.encoders.scan` | `write` | Read the card that lies on an encoder. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `encoders.scanToAssign` | `seam.api.encoders.scanToAssign` | `destructive` | Read the card that lies on an encoder and give it to an access system user. This decides who can get in. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `entrances.get` | `seam.api.entrances.get` | `read` | Get one entrance. |
| `entrances.grantAccess` | `seam.api.entrances.grantAccess` | `destructive` | Give an access system user access to an entrance. This decides who can get in. |
| `entrances.list` | `seam.api.entrances.list` | `read` | List the entrances of access systems. |
| `entrances.listCredentials` | `seam.api.entrances.listCredentials` | `read` | List the credentials that open an entrance. |
| `entrances.unlock` | `seam.api.entrances.unlock` | `destructive` | Unlock an entrance now with a cloud key credential. This opens a real door. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `events.get` | `seam.api.events.get` | `read` | Get one event. |
| `events.list` | `seam.api.events.list` | `read` | List what happened to devices, codes and people. Give since or between: Seam keeps events for 90 days. |
| `instantKeys.delete` | `seam.api.instantKeys.delete` | `destructive` | Delete an instant key. |
| `instantKeys.get` | `seam.api.instantKeys.get` | `read` | Get one instant key with its link. Anyone with the link can use the key. |
| `instantKeys.list` | `seam.api.instantKeys.list` | `read` | List instant keys, without their links. |
| `locks.list` | `seam.api.locks.list` | `read` | List smart locks, with whether they are locked and their battery. |
| `locks.lock` | `seam.api.locks.lock` | `destructive` | Lock a door now. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `locks.setAutoLock` | `seam.api.locks.setAutoLock` | `destructive` | Switch on or off that a door locks by itself after some seconds. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `locks.unlock` | `seam.api.locks.unlock` | `destructive` | Unlock a door now. This opens a real door, unless the workspace is a sandbox. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `noiseSensors.list` | `seam.api.noiseSensors.list` | `read` | List noise sensors, with their noise level. |
| `noiseThresholds.create` | `seam.api.noiseThresholds.create` | `write` | Add a noise threshold to a sensor. Seam sends an event when it is passed. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `noiseThresholds.delete` | `seam.api.noiseThresholds.delete` | `destructive` | Delete a noise threshold. Its alerts stop. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `noiseThresholds.get` | `seam.api.noiseThresholds.get` | `read` | Get one noise threshold. |
| `noiseThresholds.list` | `seam.api.noiseThresholds.list` | `read` | List the noise thresholds of a sensor. |
| `noiseThresholds.update` | `seam.api.noiseThresholds.update` | `write` | Change a noise threshold. Thresholds that Minut manages with a noise preset stay as they are. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `phones.deactivate` | `seam.api.phones.deactivate` | `destructive` | Deactivate a phone, for example a lost one. Seam says to do this when a phone is lost. |
| `phones.get` | `seam.api.phones.get` | `read` | Get one phone. |
| `phones.list` | `seam.api.phones.list` | `read` | List the phones with mobile keys. |
| `pools.heat` | `seam.api.pools.heat` | `destructive` | Heat a pool or spa to a temperature. It can take hours and uses energy. Give the temperature in celsius or fahrenheit. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `pools.list` | `seam.api.pools.list` | `read` | List pools, spas and their controllers, with the water temperature. |
| `pools.turnOff` | `seam.api.pools.turnOff` | `destructive` | Turn the heating of a pool or spa off. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `poolSchedules.create` | `seam.api.poolSchedules.create` | `destructive` | Schedule the heating of a pool or spa for a period. This acts on a real device. |
| `poolSchedules.delete` | `seam.api.poolSchedules.delete` | `destructive` | Delete a pool schedule. |
| `poolSchedules.get` | `seam.api.poolSchedules.get` | `read` | Get one pool schedule. |
| `poolSchedules.list` | `seam.api.poolSchedules.list` | `read` | List the heating schedules of pools and spas. |
| `poolSchedules.update` | `seam.api.poolSchedules.update` | `destructive` | Change a pool schedule. This acts on a real device. |
| `sandbox.adjustThermostat` | `seam.api.sandbox.adjustThermostat` | `write` | Act as if someone changed the mode of a thermostat by hand. For sandbox workspaces only. |
| `sandbox.connectDevice` | `seam.api.sandbox.connectDevice` | `write` | Act as if a device came online. For sandbox workspaces only. |
| `sandbox.createCodeOutsideSeam` | `seam.api.sandbox.createCodeOutsideSeam` | `write` | Act as if someone set a door code outside Seam. For sandbox workspaces only. |
| `sandbox.createPhone` | `seam.api.sandbox.createPhone` | `write` | Create a virtual phone for a person. For sandbox workspaces only. |
| `sandbox.disconnectAccount` | `seam.api.sandbox.disconnectAccount` | `write` | Act as if a connected account lost its connection. For sandbox workspaces only. |
| `sandbox.disconnectDevice` | `seam.api.sandbox.disconnectDevice` | `write` | Act as if a device went offline. For sandbox workspaces only. |
| `sandbox.enterCode` | `seam.api.sandbox.enterCode` | `write` | Act as if someone typed a code on an August lock. For sandbox workspaces only. |
| `sandbox.lockByKeypad` | `seam.api.sandbox.lockByKeypad` | `write` | Act as if someone locked an August lock with its keypad. For sandbox workspaces only. |
| `sandbox.reachTemperature` | `seam.api.sandbox.reachTemperature` | `write` | Act as if a thermostat reached a temperature. For sandbox workspaces only. |
| `sandbox.removeDevice` | `seam.api.sandbox.removeDevice` | `write` | Act as if a device was removed at its maker. For sandbox workspaces only. |
| `sandbox.triggerNoise` | `seam.api.sandbox.triggerNoise` | `write` | Act as if a noise threshold was passed. For sandbox workspaces only. |
| `spaces.addAccount` | `seam.api.spaces.addAccount` | `destructive` | Add a connected account to a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.addDevices` | `seam.api.spaces.addDevices` | `destructive` | Add devices to a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.addEntrances` | `seam.api.spaces.addEntrances` | `destructive` | Add entrances to a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.create` | `seam.api.spaces.create` | `write` | Add a space, with the devices and entrances in it. |
| `spaces.delete` | `seam.api.spaces.delete` | `destructive` | Delete a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.get` | `seam.api.spaces.get` | `read` | Get one space by its id or key. |
| `spaces.getRelated` | `seam.api.spaces.getRelated` | `read` | Get spaces together with their devices, entrances and accounts. |
| `spaces.list` | `seam.api.spaces.list` | `read` | List spaces, groups of devices and entrances such as a room or an apartment. |
| `spaces.removeAccount` | `seam.api.spaces.removeAccount` | `destructive` | Take a connected account out of a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.removeDevices` | `seam.api.spaces.removeDevices` | `destructive` | Take devices out of a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.removeEntrances` | `seam.api.spaces.removeEntrances` | `destructive` | Take entrances out of a space. An access grant can cover a whole space, so this can decide who gets in. |
| `spaces.update` | `seam.api.spaces.update` | `destructive` | Change a space. device_ids and acs_entrance_ids replace the whole list. An access grant can cover a whole space, so this can decide who gets in. |
| `systems.get` | `seam.api.systems.get` | `read` | Get one access system. |
| `systems.list` | `seam.api.systems.list` | `read` | List access systems, such as Brivo or Salto. |
| `systems.listCredentialManagers` | `seam.api.systems.listCredentialManagers` | `read` | List the systems that can make mobile keys for an access system. |
| `systemUsers.addToGroup` | `seam.api.systemUsers.addToGroup` | `destructive` | Add an access system user to an access group. This decides who can get in. |
| `systemUsers.create` | `seam.api.systemUsers.create` | `destructive` | Add a user to an access system. With acs_access_group_ids they get the access of those groups. Without ends_at in access_schedule the access has no end. This decides who can get in. |
| `systemUsers.delete` | `seam.api.systemUsers.delete` | `destructive` | Delete a user from an access system with their credentials. They lose their access. |
| `systemUsers.get` | `seam.api.systemUsers.get` | `read` | Get one access system user. |
| `systemUsers.list` | `seam.api.systemUsers.list` | `read` | List the users of access systems. |
| `systemUsers.listEntrances` | `seam.api.systemUsers.listEntrances` | `read` | List the entrances an access system user can open. |
| `systemUsers.removeFromGroup` | `seam.api.systemUsers.removeFromGroup` | `destructive` | Take an access system user out of an access group. |
| `systemUsers.revokeAll` | `seam.api.systemUsers.revokeAll` | `destructive` | Take the access to every entrance away from an access system user. Give acs_user_id, or acs_system_id with user_identity_id. |
| `systemUsers.suspend` | `seam.api.systemUsers.suspend` | `destructive` | Suspend an access system user. They cannot enter until you unsuspend them. Give acs_user_id, or acs_system_id with user_identity_id. |
| `systemUsers.unsuspend` | `seam.api.systemUsers.unsuspend` | `destructive` | Let a suspended access system user enter again. Give acs_user_id, or acs_system_id with user_identity_id. |
| `systemUsers.update` | `seam.api.systemUsers.update` | `destructive` | Change an access system user, or the times they may enter. access_schedule null, or one without ends_at, leaves no end. This decides who can get in. |
| `thermostats.activatePreset` | `seam.api.thermostats.activatePreset` | `destructive` | Switch a thermostat to one of its climate presets. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.activateWeeklyProgram` | `seam.api.thermostats.activateWeeklyProgram` | `destructive` | Switch the weekly program of a thermostat on. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.cool` | `seam.api.thermostats.cool` | `destructive` | Set a thermostat to cool to a temperature. Give the temperature in celsius or fahrenheit. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.createPreset` | `seam.api.thermostats.createPreset` | `write` | Add a climate preset to a thermostat. It is not used until you activate or schedule it. |
| `thermostats.deletePreset` | `seam.api.thermostats.deletePreset` | `destructive` | Delete a climate preset. |
| `thermostats.heat` | `seam.api.thermostats.heat` | `destructive` | Set a thermostat to heat to a temperature. Give the temperature in celsius or fahrenheit. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.heatCool` | `seam.api.thermostats.heatCool` | `destructive` | Set a thermostat to keep the temperature between two values. Give the temperature in celsius or fahrenheit. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.list` | `seam.api.thermostats.list` | `read` | List thermostats, with their temperature, mode, presets and schedules. |
| `thermostats.setAlertRange` | `seam.api.thermostats.setAlertRange` | `write` | Set the temperatures outside which Seam sends an event about a thermostat. Give both limits, because one you leave out may be removed: null means no limit. |
| `thermostats.setFallbackPreset` | `seam.api.thermostats.setFallbackPreset` | `destructive` | Choose the climate preset a thermostat goes back to when no schedule runs. |
| `thermostats.setFanMode` | `seam.api.thermostats.setFanMode` | `destructive` | Set the fan of a thermostat. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.setMode` | `seam.api.thermostats.setMode` | `destructive` | Set a thermostat to off, heat, cool, heat_cool or eco, with the temperatures the mode needs. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.setWeeklyProgram` | `seam.api.thermostats.setWeeklyProgram` | `destructive` | Say which daily program a thermostat follows on each day of the week. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.turnOff` | `seam.api.thermostats.turnOff` | `destructive` | Turn a thermostat off. This acts on a real device. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `thermostats.updatePreset` | `seam.api.thermostats.updatePreset` | `destructive` | Change a climate preset. Schedules that use it follow the new values. |
| `thermostatSchedules.create` | `seam.api.thermostatSchedules.create` | `destructive` | Schedule a climate preset on a thermostat for a period, such as a stay. This acts on a real device. |
| `thermostatSchedules.delete` | `seam.api.thermostatSchedules.delete` | `destructive` | Delete a thermostat schedule. |
| `thermostatSchedules.get` | `seam.api.thermostatSchedules.get` | `read` | Get one thermostat schedule. |
| `thermostatSchedules.list` | `seam.api.thermostatSchedules.list` | `read` | List the schedules of a thermostat. |
| `thermostatSchedules.update` | `seam.api.thermostatSchedules.update` | `destructive` | Change a thermostat schedule. This acts on a real device. |
| `unmanagedAccessCodes.delete` | `seam.api.unmanagedAccessCodes.delete` | `destructive` | Delete a door code that was set outside Seam. Seam asks the locks to remove it, which can take over an hour or fail, for example when a lock is offline. Until then it may still open the door. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `unmanagedAccessCodes.get` | `seam.api.unmanagedAccessCodes.get` | `read` | Get one door code that was set outside Seam. |
| `unmanagedAccessCodes.list` | `seam.api.unmanagedAccessCodes.list` | `read` | List door codes that someone set outside Seam. |
| `unmanagedAccessCodes.takeOver` | `seam.api.unmanagedAccessCodes.takeOver` | `destructive` | Let Seam manage a door code that was set outside it. The reply only says that Seam took it: read accessCodes.get to see that it worked. |
| `unmanagedAccessCodes.update` | `seam.api.unmanagedAccessCodes.update` | `destructive` | Change whether Seam manages a door code that was set outside it. |
| `unmanagedAccessGrants.get` | `seam.api.unmanagedAccessGrants.get` | `read` | Get one of the access grants that were made outside Seam. |
| `unmanagedAccessGrants.list` | `seam.api.unmanagedAccessGrants.list` | `read` | List access grants that were made outside Seam. |
| `unmanagedAccessGrants.update` | `seam.api.unmanagedAccessGrants.update` | `destructive` | Let Seam manage one of the access grants that were made outside it. |
| `unmanagedAccessMethods.get` | `seam.api.unmanagedAccessMethods.get` | `read` | Get one of the access methods that were made outside Seam. |
| `unmanagedAccessMethods.list` | `seam.api.unmanagedAccessMethods.list` | `read` | List access methods that were made outside Seam. |
| `unmanagedDevices.get` | `seam.api.unmanagedDevices.get` | `read` | Get one device that Seam does not control. |
| `unmanagedDevices.list` | `seam.api.unmanagedDevices.list` | `read` | List devices that Seam knows but does not control. |
| `unmanagedDevices.update` | `seam.api.unmanagedDevices.update` | `destructive` | Let Seam manage a device, or change its custom metadata. Seam bills for a managed device. |
| `unmanagedUserIdentities.get` | `seam.api.unmanagedUserIdentities.get` | `read` | Get one of the user identities that were made outside Seam. |
| `unmanagedUserIdentities.list` | `seam.api.unmanagedUserIdentities.list` | `read` | List user identities that were made outside Seam. |
| `unmanagedUserIdentities.update` | `seam.api.unmanagedUserIdentities.update` | `destructive` | Let Seam manage one of the user identities that were made outside it. |
| `userIdentities.addSystemUser` | `seam.api.userIdentities.addSystemUser` | `destructive` | Link an access system user to a person. This decides who can get in. |
| `userIdentities.create` | `seam.api.userIdentities.create` | `write` | Add a person. It gives no access by itself: use accessGrants.create, or systemUsers.create for an access system. |
| `userIdentities.delete` | `seam.api.userIdentities.delete` | `destructive` | Delete a person with their credentials, access system users and client sessions. |
| `userIdentities.generateInstantKey` | `seam.api.userIdentities.generateInstantKey` | `destructive` | Make an instant key for a person: a link that puts a mobile key on a phone. Anyone with the link can use it. |
| `userIdentities.get` | `seam.api.userIdentities.get` | `read` | Get one user identity by its id or key. |
| `userIdentities.grantDevice` | `seam.api.userIdentities.grantDevice` | `destructive` | Give a person access to a device. This decides who can get in. |
| `userIdentities.list` | `seam.api.userIdentities.list` | `read` | List user identities, the people who get access. |
| `userIdentities.listDevices` | `seam.api.userIdentities.listDevices` | `read` | List the devices a person can use. |
| `userIdentities.listEntrances` | `seam.api.userIdentities.listEntrances` | `read` | List the entrances a person can use. |
| `userIdentities.listSystems` | `seam.api.userIdentities.listSystems` | `read` | List the access systems a person is in. |
| `userIdentities.listSystemUsers` | `seam.api.userIdentities.listSystemUsers` | `read` | List the access system users of a person. |
| `userIdentities.merge` | `seam.api.userIdentities.merge` | `destructive` | Merge people into one. The one that stays gets all access of the others: their access grants, access system users and client sessions. The merged ones are deleted, and their ids lead to the one that stays. Give ids, or keys. |
| `userIdentities.removeSystemUser` | `seam.api.userIdentities.removeSystemUser` | `destructive` | Take an access system user away from a person. |
| `userIdentities.revokeDevice` | `seam.api.userIdentities.revokeDevice` | `destructive` | Take the access to a device away from a person. |
| `userIdentities.update` | `seam.api.userIdentities.update` | `write` | Change the name, email address, phone number or key of a person. |
| `webhooks.create` | `seam.api.webhooks.create` | `destructive` | Send events to an address. Some events carry door codes, such as access_code.issued and lock.unlocked. The signing secret is returned only here. |
| `webhooks.delete` | `seam.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `seam.api.webhooks.get` | `read` | Get one webhook. Of its address only the host is shown, and its signing secret is left out. |
| `webhooks.list` | `seam.api.webhooks.list` | `read` | List webhooks. Of an address only the host is shown, and signing secrets are left out. |
| `webhooks.update` | `seam.api.webhooks.update` | `destructive` | Replace the event types a webhook gets. |
| `workspace.get` | `seam.api.workspace.get` | `read` | Get the workspace of this API key. |
| `workspace.list` | `seam.api.workspace.list` | `read` | List the workspaces this API key can see. |
| `workspace.resetSandbox` | `seam.api.workspace.resetSandbox` | `destructive` | Reset the sandbox workspace of this key. Its devices and data start again. It does not work on a production workspace. The reply is an action attempt: call actionAttempts.get until its status is success or error. |
| `workspace.update` | `seam.api.workspace.update` | `destructive` | Change the workspace: its name, look, owner organization, or whether it is suspended or its publishable key can sign apps in (is_publishable_key_auth_enabled). A suspended workspace can stop everything in it. |

## Auth

In Seam Console, choose the workspace, open Developer tools > API keys and choose Create API key. A key belongs to one workspace: a key of a sandbox workspace controls virtual devices only, a key of a production workspace controls real ones.

## Webhooks

Handles 71 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/seam

## License

Apache-2.0
