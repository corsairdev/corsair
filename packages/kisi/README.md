# @corsair-dev/kisi

Run door access with Kisi: unlock and lock down doors, give people and groups access, send access links, manage cards, schedules, readers and controllers, and read who came in.

## Install

```bash
pnpm add @corsair-dev/kisi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `kisi.api.account.get` | `read` | Get the person this API key belongs to. |
| `cameras.addLock` | `kisi.api.cameras.addLock` | `write` | Link a camera to a door, so that events of the door show its pictures. |
| `cameras.create` | `kisi.api.cameras.create` | `write` | Create a camera. |
| `cameras.delete` | `kisi.api.cameras.delete` | `destructive` | Delete a camera. |
| `cameras.get` | `kisi.api.cameras.get` | `read` | Get one camera. |
| `cameras.list` | `kisi.api.cameras.list` | `read` | List cameras. |
| `cameras.listLocks` | `kisi.api.cameras.listLocks` | `read` | List which camera watches which door. |
| `cameras.removeLock` | `kisi.api.cameras.removeLock` | `destructive` | Remove the link between a camera and a door. The id is the one from cameras.listLocks. |
| `cameras.update` | `kisi.api.cameras.update` | `write` | Change a camera. Only what you send changes. |
| `cardAssignments.activate` | `kisi.api.cardAssignments.activate` | `destructive` | Activate the card of an assignment. It opens the doors of its owner. |
| `cardAssignments.create` | `kisi.api.cardAssignments.create` | `destructive` | Give a card to a person or guest. This decides who can get in. |
| `cardAssignments.deactivate` | `kisi.api.cardAssignments.deactivate` | `destructive` | Deactivate the card of an assignment. It stops opening doors. |
| `cardAssignments.delete` | `kisi.api.cardAssignments.delete` | `destructive` | End a card assignment. The card stops opening doors. |
| `cardAssignments.get` | `kisi.api.cardAssignments.get` | `read` | Get one card assignment. Its PIN code is left out. |
| `cardAssignments.list` | `kisi.api.cardAssignments.list` | `read` | List which card belongs to whom. PIN codes are left out. |
| `cardAssignments.update` | `kisi.api.cardAssignments.update` | `destructive` | Set or clear the PIN code that goes with a card. |
| `cards.activate` | `kisi.api.cards.activate` | `destructive` | Activate an assigned card. It opens the doors of its owner. |
| `cards.create` | `kisi.api.cards.create` | `destructive` | Add a card. type decides which fields it needs: token for a Kisi card, uid for third_party_hf, data_block_value for Mifare Classic, card_number and mostly facility_code for the others. |
| `cards.deactivate` | `kisi.api.cards.deactivate` | `destructive` | Deactivate a card. It stops opening doors. |
| `cards.delete` | `kisi.api.cards.delete` | `destructive` | Delete a card. It stops opening doors. |
| `cards.get` | `kisi.api.cards.get` | `read` | Get one card. PIN codes and the codes on the cards, card numbers included, are left out. |
| `cards.list` | `kisi.api.cards.list` | `read` | List cards. PIN codes and the codes on the cards, card numbers included, are left out. |
| `cards.unassign` | `kisi.api.cards.unassign` | `destructive` | Take a card away from its owner. It stops opening doors. |
| `controllers.assign` | `kisi.api.controllers.assign` | `destructive` | Add a controller to a place by the token printed on it. |
| `controllers.get` | `kisi.api.controllers.get` | `read` | Get one controller. Its token is left out. |
| `controllers.list` | `kisi.api.controllers.list` | `read` | List controllers, the boxes the doors are wired to, with their state. Their tokens are left out. |
| `controllers.listInputs` | `kisi.api.controllers.listInputs` | `read` | List the inputs of a controller. |
| `controllers.listRelays` | `kisi.api.controllers.listRelays` | `read` | List the relays of a controller. |
| `controllers.listWiegands` | `kisi.api.controllers.listWiegands` | `read` | List the Wiegand ports of a controller. |
| `controllers.reboot` | `kisi.api.controllers.reboot` | `destructive` | Restart a controller. Its doors do not answer while it restarts. |
| `controllers.unassign` | `kisi.api.controllers.unassign` | `destructive` | Remove a controller from its place. Its doors stop working through Kisi. |
| `controllers.update` | `kisi.api.controllers.update` | `destructive` | Change a controller, or make it the one that runs the alarm zones. |
| `elevators.create` | `kisi.api.elevators.create` | `write` | Create an elevator. |
| `elevators.delete` | `kisi.api.elevators.delete` | `destructive` | Delete an elevator. |
| `elevators.get` | `kisi.api.elevators.get` | `read` | Get one elevator. |
| `elevators.list` | `kisi.api.elevators.list` | `read` | List elevators. |
| `elevators.update` | `kisi.api.elevators.update` | `write` | Change an elevator. Only what you send changes. |
| `elevatorStops.cancelLockdown` | `kisi.api.elevatorStops.cancelLockdown` | `destructive` | End the lockdown of an elevator stop. |
| `elevatorStops.create` | `kisi.api.elevatorStops.create` | `write` | Create an elevator stop. |
| `elevatorStops.delete` | `kisi.api.elevatorStops.delete` | `destructive` | Delete an elevator stop. Nobody can reach it through Kisi any more. |
| `elevatorStops.get` | `kisi.api.elevatorStops.get` | `read` | Get one elevator stop. |
| `elevatorStops.list` | `kisi.api.elevatorStops.list` | `read` | List the elevator stops of a place. |
| `elevatorStops.lockDown` | `kisi.api.elevatorStops.lockDown` | `destructive` | Lock down an elevator stop. Kisi blocks it for everyone until the lockdown is cancelled. |
| `elevatorStops.update` | `kisi.api.elevatorStops.update` | `destructive` | Change an elevator stop: its floor, elevator or time limits. This decides who can get in. |
| `events.getPage` | `kisi.api.events.getPage` | `read` | Read a page of an event set. New sets can still be filling: read again when its state says so. An event about a card comes without the name and message, because a card code can be in them. |
| `events.listTypes` | `kisi.api.events.listTypes` | `read` | List the types of events. |
| `events.search` | `kisi.api.events.search` | `read` | Look up events such as unlocks, by time, door, person, type or result. It makes a set that lasts about 24 hours: read it with events.getPage and its id. Kisi allows one of these a second. |
| `floors.create` | `kisi.api.floors.create` | `write` | Create a floor. |
| `floors.get` | `kisi.api.floors.get` | `read` | Get one floor. |
| `floors.list` | `kisi.api.floors.list` | `read` | List the floors of a place. |
| `floors.update` | `kisi.api.floors.update` | `write` | Change a floor. Only what you send changes. |
| `groupLinks.create` | `kisi.api.groupLinks.create` | `destructive` | Create an access link for a person without an account. Kisi sends it to the email or phone number you give, and one of them is needed. It works from valid_from, or at once without it, and with valid_until null it never expires. The secret and the QR code are not in the reply. This decides who can get in. |
| `groupLinks.delete` | `kisi.api.groupLinks.delete` | `destructive` | Delete an access link. It stops opening doors. |
| `groupLinks.list` | `kisi.api.groupLinks.list` | `read` | List access links, without the secret in them. |
| `groups.addElevatorStop` | `kisi.api.groups.addElevatorStop` | `destructive` | Give everyone in an access group an elevator stop. This decides who can get in. |
| `groups.addLock` | `kisi.api.groups.addLock` | `destructive` | Give everyone in an access group a door. This decides who can get in. |
| `groups.addTerminal` | `kisi.api.groups.addTerminal` | `destructive` | Give everyone in an access group a terminal. This decides who can get in. |
| `groups.addZone` | `kisi.api.groups.addZone` | `destructive` | Give everyone in an access group an alarm zone. This decides who can get in. |
| `groups.create` | `kisi.api.groups.create` | `write` | Create an access group. It opens no door until you add one. |
| `groups.delete` | `kisi.api.groups.delete` | `destructive` | Delete an access group. Its people lose the access it gave them. |
| `groups.get` | `kisi.api.groups.get` | `read` | Get one access group. |
| `groups.getElevatorStop` | `kisi.api.groups.getElevatorStop` | `read` | Get one link between an access group and an elevator stop. |
| `groups.getLock` | `kisi.api.groups.getLock` | `read` | Get one link between an access group and a door. |
| `groups.getTerminal` | `kisi.api.groups.getTerminal` | `read` | Get one link between an access group and a terminal. |
| `groups.getZone` | `kisi.api.groups.getZone` | `read` | Get one link between an access group and an alarm zone. |
| `groups.list` | `kisi.api.groups.list` | `read` | List access groups. |
| `groups.listElevatorStops` | `kisi.api.groups.listElevatorStops` | `read` | List the elevator stops an access group opens. |
| `groups.listLocks` | `kisi.api.groups.listLocks` | `read` | List the doors an access group opens. |
| `groups.listTerminals` | `kisi.api.groups.listTerminals` | `read` | List the terminals an access group opens. |
| `groups.listZones` | `kisi.api.groups.listZones` | `read` | List the alarm zones of an access group. |
| `groups.removeElevatorStop` | `kisi.api.groups.removeElevatorStop` | `destructive` | Take an elevator stop away from an access group. The id is the one from groups.listElevatorStops, not of the elevator stop. |
| `groups.removeLock` | `kisi.api.groups.removeLock` | `destructive` | Take a door away from an access group. The id is the one from groups.listLocks, not of the door. |
| `groups.removeTerminal` | `kisi.api.groups.removeTerminal` | `destructive` | Take a terminal away from an access group. The id is the one from groups.listTerminals, not of the terminal. |
| `groups.removeZone` | `kisi.api.groups.removeZone` | `destructive` | Take an alarm zone away from an access group. The id is the one from groups.listZones, not of the alarm zone. |
| `groups.setRestrictions` | `kisi.api.groups.setRestrictions` | `destructive` | Change the limits of an access group: app access, certain times, place, device or tap. This decides who can get in. |
| `groups.update` | `kisi.api.groups.update` | `write` | Change the name or description of an access group. Only what you send changes. For its limits use groups.setRestrictions. |
| `guests.create` | `kisi.api.guests.create` | `write` | Add a guest. They get no access until a role or card is assigned. |
| `guests.delete` | `kisi.api.guests.delete` | `destructive` | Delete a guest. They lose all access. |
| `guests.get` | `kisi.api.guests.get` | `read` | Get one guest. |
| `guests.list` | `kisi.api.guests.list` | `read` | List guests, people without an account. |
| `inputConnections.create` | `kisi.api.inputConnections.create` | `destructive` | Say what an input of a controller is wired to. It changes how a real door or alarm reacts. |
| `inputConnections.delete` | `kisi.api.inputConnections.delete` | `destructive` | Delete an input connection. It changes how a real door or alarm reacts. |
| `inputConnections.get` | `kisi.api.inputConnections.get` | `read` | Get one input connection. |
| `inputConnections.list` | `kisi.api.inputConnections.list` | `read` | List what the inputs of a controller are wired to, such as door sensors and exit buttons. |
| `inputConnections.update` | `kisi.api.inputConnections.update` | `destructive` | Change an input connection. It changes how a real door or alarm reacts. |
| `integrations.create` | `kisi.api.integrations.create` | `destructive` | Connect another system, by type: import people from it, or send events to an address with event_webhook. The type decides which fields it needs. |
| `integrations.delete` | `kisi.api.integrations.delete` | `destructive` | Delete an integration. It stops at once. |
| `integrations.get` | `kisi.api.integrations.get` | `read` | Get one integration. Only the host of its address is shown, and keys are left out. |
| `integrations.list` | `kisi.api.integrations.list` | `read` | List integrations. |
| `integrations.update` | `kisi.api.integrations.update` | `destructive` | Change an integration. Only what you send changes. |
| `invites.create` | `kisi.api.invites.create` | `destructive` | Invite a person or guest to a place, group or team, with a role. Kisi emails or texts them unless notify is false. A guest gets a link that opens doors unless access_key.link_enabled is false. A role in a place opens every door there and has no end. In a group, valid_until null means that the access never expires. This decides who can get in. |
| `locks.cancelLockdown` | `kisi.api.locks.cancelLockdown` | `destructive` | End the lockdown of a door. People can open it again, and it can stand open at once if an unlock schedule runs at this moment. |
| `locks.create` | `kisi.api.locks.create` | `write` | Add a door to a place. People with a role in the whole place or organization can open it at once, others when a group gets it. |
| `locks.delete` | `kisi.api.locks.delete` | `destructive` | Delete a door. Nobody can open it through Kisi any more. |
| `locks.get` | `kisi.api.locks.get` | `read` | Get one door with its state. |
| `locks.list` | `kisi.api.locks.list` | `read` | List doors, with their state. |
| `locks.lockDown` | `kisi.api.locks.lockDown` | `destructive` | Lock down a door. Kisi says that nobody can enter or exit until the lockdown is cancelled, so people inside may not get out. |
| `locks.markFirstArrived` | `kisi.api.locks.markFirstArrived` | `destructive` | Act as if the first person arrived. A scheduled unlock that waits for them starts, which opens the door. |
| `locks.markLastLeft` | `kisi.api.locks.markLastLeft` | `destructive` | Act as if the last person left. It ends a scheduled unlock, so the door locks. |
| `locks.setRestrictions` | `kisi.api.locks.setRestrictions` | `destructive` | Change where and how a door can be opened from the app: near the door, near a reader or at certain times. This decides who can get in. |
| `locks.unlock` | `kisi.api.locks.unlock` | `destructive` | Unlock a door now. This opens a real door. It locks again after the time set on the door. |
| `locks.update` | `kisi.api.locks.update` | `write` | Change the name, description, floor or order of a door. Only what you send changes. For its limits use locks.setRestrictions. |
| `logins.delete` | `kisi.api.logins.delete` | `destructive` | Sign a device out or end an API key. Ending the key of this connection cuts it off. |
| `logins.list` | `kisi.api.logins.list` | `read` | List where people are signed in, and API keys, without their secrets. |
| `members.delete` | `kisi.api.members.delete` | `destructive` | Delete a member. They lose all access. |
| `members.get` | `kisi.api.members.get` | `read` | Get one member, the older form of a person. |
| `members.list` | `kisi.api.members.list` | `read` | List members, the older form of people. Use users for new work. |
| `organization.get` | `kisi.api.organization.get` | `read` | Get the organization. |
| `organization.getDashboard` | `kisi.api.organization.getDashboard` | `read` | Get the figures on the dashboard of the organization. |
| `organization.getSettings` | `kisi.api.organization.getSettings` | `read` | Get the settings of the organization. |
| `organization.getSubscription` | `kisi.api.organization.getSubscription` | `read` | Get the plan of the organization with its limits and use. |
| `organization.update` | `kisi.api.organization.update` | `destructive` | Change the settings of the organization, single sign-on and user provisioning included. A wrong value can lock people out of Kisi. |
| `places.cancelLockdown` | `kisi.api.places.cancelLockdown` | `destructive` | End the lockdown of a place. People can open its doors again, and a door with an unlock schedule at this moment can stand open at once. |
| `places.create` | `kisi.api.places.create` | `write` | Create a place. |
| `places.delete` | `kisi.api.places.delete` | `destructive` | Delete a place with its doors and groups. People lose their access there. |
| `places.get` | `kisi.api.places.get` | `read` | Get one place. |
| `places.list` | `kisi.api.places.list` | `read` | List places, the sites and buildings. |
| `places.listPresences` | `kisi.api.places.listPresences` | `read` | List who was in a place on a day, with their first and last unlock. |
| `places.lockDown` | `kisi.api.places.lockDown` | `destructive` | Lock down a whole place. Kisi says that nobody can enter or exit any door until the lockdown is cancelled, so people inside may not get out. |
| `places.setTimeZone` | `kisi.api.places.setTimeZone` | `destructive` | Change the time zone of a place. Schedules of its doors can start and end at other hours. |
| `places.update` | `kisi.api.places.update` | `write` | Change a place. Only what you send changes. |
| `readers.assign` | `kisi.api.readers.assign` | `destructive` | Add a reader to a place by the token printed on it. |
| `readers.get` | `kisi.api.readers.get` | `read` | Get one reader. Its token is left out. |
| `readers.list` | `kisi.api.readers.list` | `read` | List readers with their state. Their tokens are left out. |
| `readers.reboot` | `kisi.api.readers.reboot` | `destructive` | Restart a reader. It does not answer while it restarts. |
| `readers.resetTamper` | `kisi.api.readers.resetTamper` | `destructive` | Clear the tamper alarm of a reader. Check the reader first. |
| `readers.unassign` | `kisi.api.readers.unassign` | `destructive` | Remove a reader from its place. It stops opening its door. |
| `readers.update` | `kisi.api.readers.update` | `destructive` | Change a reader: the door it opens, the kinds of cards and phones it takes, and its alarm. This decides who can get in. |
| `relayConnections.create` | `kisi.api.relayConnections.create` | `destructive` | Say what a relay of a controller switches. It changes how a real door or alarm reacts. |
| `relayConnections.delete` | `kisi.api.relayConnections.delete` | `destructive` | Delete a relay connection. The door or siren on it stops working through Kisi. |
| `relayConnections.get` | `kisi.api.relayConnections.get` | `read` | Get one relay connection. |
| `relayConnections.list` | `kisi.api.relayConnections.list` | `read` | List what the relays of a controller switch, such as doors and sirens. |
| `relayConnections.update` | `kisi.api.relayConnections.update` | `destructive` | Change a relay connection. It changes how a real door or alarm reacts. |
| `reports.create` | `kisi.api.reports.create` | `write` | Create a report for a period. Kisi has no list of reporters: take reporter_id from a report of the same kind. |
| `reports.delete` | `kisi.api.reports.delete` | `destructive` | Delete a report. |
| `reports.get` | `kisi.api.reports.get` | `read` | Get one report. |
| `reports.getDownloadUrl` | `kisi.api.reports.getDownloadUrl` | `read` | Get a link that downloads a finished report. Anyone who has the link can open it. |
| `reports.list` | `kisi.api.reports.list` | `read` | List reports. |
| `roleAssignments.create` | `kisi.api.roleAssignments.create` | `destructive` | Give a person, team or guest a role in the organization, a place or an access group. A role in the organization or a place reaches all its doors and has no end: use a group for access that ends. In a group, valid_until null means that it never expires. Kisi can email the person: notify says so. This decides who can get in. |
| `roleAssignments.delete` | `kisi.api.roleAssignments.delete` | `destructive` | Take a role away. The access that came with it ends. |
| `roleAssignments.get` | `kisi.api.roleAssignments.get` | `read` | Get one role assignment. |
| `roleAssignments.list` | `kisi.api.roleAssignments.list` | `read` | List who has which role in the organization, a place or an access group. |
| `roleAssignments.update` | `kisi.api.roleAssignments.update` | `destructive` | Change the role in an assignment. Its dates cannot be changed: to change when it ends, delete it and create a new one. This decides who can get in. |
| `roles.get` | `kisi.api.roles.get` | `read` | Get one role. |
| `roles.list` | `kisi.api.roles.list` | `read` | List roles with their permissions. |
| `scheduledReports.create` | `kisi.api.scheduledReports.create` | `destructive` | Email a report to people again and again. Kisi has no list of reporters: take reporter_id from a report of the same kind. |
| `scheduledReports.delete` | `kisi.api.scheduledReports.delete` | `destructive` | Delete a scheduled report. |
| `scheduledReports.get` | `kisi.api.scheduledReports.get` | `read` | Get one scheduled report. |
| `scheduledReports.list` | `kisi.api.scheduledReports.list` | `read` | List scheduled reports. |
| `scheduledReports.update` | `kisi.api.scheduledReports.update` | `destructive` | Change a scheduled report: when it is sent and to whom. |
| `schedules.create` | `kisi.api.schedules.create` | `destructive` | Create a schedule for a door, access group or elevator stop. consequence unlock keeps a door open to anyone in that time, first_to_arrive waits for the first person, and allow limits when people get in: it needs time_restriction_enabled too, set with groups.setRestrictions or locks.setRestrictions. override true makes an exception instead: in that time unlock keeps the door locked and allow lets nobody in. type decides the fields: weekdays with times for recurring_event, dates for single_all_day_event, moments for single_event, a region for holiday_calendar. A recurring schedule has no end date: it runs until it is disabled or deleted. |
| `schedules.delete` | `kisi.api.schedules.delete` | `destructive` | Delete a schedule. Doors and access follow the remaining rules at once. |
| `schedules.get` | `kisi.api.schedules.get` | `read` | Get one schedule. |
| `schedules.getSummary` | `kisi.api.schedules.getSummary` | `read` | Get when a door, access group or elevator stop is under a schedule around a moment. |
| `schedules.list` | `kisi.api.schedules.list` | `read` | List schedules of doors, access groups and elevator stops. |
| `schedules.listHolidayRegions` | `kisi.api.schedules.listHolidayRegions` | `read` | List the regions of holiday calendars. |
| `schedules.listHolidays` | `kisi.api.schedules.listHolidays` | `read` | List the holidays of a region in a year. |
| `schedules.update` | `kisi.api.schedules.update` | `destructive` | Change a schedule. It can open or close doors at once. To change its times give its type too, the one schedules.get shows. override true makes an exception: in that time unlock keeps the door locked and allow lets nobody in. |
| `teamMembers.create` | `kisi.api.teamMembers.create` | `destructive` | Add a person or guest to a team. They get the access of the team. |
| `teamMembers.delete` | `kisi.api.teamMembers.delete` | `destructive` | Take someone out of a team. They lose the access they had through it. |
| `teamMembers.get` | `kisi.api.teamMembers.get` | `read` | Get one team membership. |
| `teamMembers.list` | `kisi.api.teamMembers.list` | `read` | List who is in which team. |
| `teams.create` | `kisi.api.teams.create` | `write` | Create a team. |
| `teams.delete` | `kisi.api.teams.delete` | `destructive` | Delete a team. Its people lose the access they had through it. |
| `teams.get` | `kisi.api.teams.get` | `read` | Get one team. |
| `teams.list` | `kisi.api.teams.list` | `read` | List teams. |
| `teams.update` | `kisi.api.teams.update` | `write` | Change a team. Only what you send changes. |
| `terminals.create` | `kisi.api.terminals.create` | `write` | Create a terminal. |
| `terminals.delete` | `kisi.api.terminals.delete` | `destructive` | Delete a terminal. |
| `terminals.get` | `kisi.api.terminals.get` | `read` | Get one terminal. |
| `terminals.list` | `kisi.api.terminals.list` | `read` | List terminals, such as gates or machines of other makers. |
| `terminals.trigger` | `kisi.api.terminals.trigger` | `destructive` | Trigger a terminal, for example to open a gate. It acts on a real device. |
| `terminals.update` | `kisi.api.terminals.update` | `write` | Change a terminal. Send every value, because Kisi does not say what happens to those left out. |
| `users.create` | `kisi.api.users.create` | `destructive` | Add a person to the organization. Kisi emails them unless send_emails is false. |
| `users.delete` | `kisi.api.users.delete` | `destructive` | Delete a person. They lose all access. |
| `users.get` | `kisi.api.users.get` | `read` | Get one person. |
| `users.list` | `kisi.api.users.list` | `read` | List people. |
| `users.setAccess` | `kisi.api.users.setAccess` | `destructive` | Block or allow the access of a person, or their sign-in with a password. This decides who can get in. |
| `users.update` | `kisi.api.users.update` | `write` | Change the name, picture, notes or metadata of a person. Only what you send changes. For their access use users.setAccess. |
| `wiegandConnections.create` | `kisi.api.wiegandConnections.create` | `destructive` | Connect an older reader or controller to a Wiegand port. It changes how a real door or alarm reacts. |
| `wiegandConnections.delete` | `kisi.api.wiegandConnections.delete` | `destructive` | Delete a Wiegand connection. The reader on it stops working through Kisi. |
| `wiegandConnections.get` | `kisi.api.wiegandConnections.get` | `read` | Get one Wiegand connection. Its master PIN and card codes are left out. |
| `wiegandConnections.list` | `kisi.api.wiegandConnections.list` | `read` | List older readers and controllers on the Wiegand ports. Their master PIN and card codes are left out. |
| `wiegandConnections.update` | `kisi.api.wiegandConnections.update` | `destructive` | Change a Wiegand connection. It changes how a real door or alarm reacts. |
| `wirelessLocks.list` | `kisi.api.wirelessLocks.list` | `read` | List wireless locks with their battery and state. |

## Auth

In Kisi, open My Account > API and choose Add API Key. Use the account of an organization owner: a key stops working when its owner loses their admin rights, or after six months without use.

## Webhooks

Handles 31 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kisi

## License

Apache-2.0
