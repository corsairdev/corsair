# @corsair-dev/phoneburner

Manage PhoneBurner contacts, dial sessions, call results, Do Not Call numbers and team members.

## Install

```bash
pnpm add @corsair-dev/phoneburner
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.list` | `phoneburner.api.activities.list` | `read` | List what happened across the contacts of the member between two dates. |
| `calls.get` | `phoneburner.api.calls.get` | `read` | Read one call of a dial session. |
| `calls.getTranscript` | `phoneburner.api.calls.getTranscript` | `read` | Read what was said on a recorded call, with its summary. |
| `changes.list` | `phoneburner.api.changes.list` | `read` | List the changes this member made to contacts. |
| `contactEmails.add` | `phoneburner.api.contactEmails.add` | `write` | Add an email address to a contact. PhoneBurner refuses one the contact already has. PhoneBurner does not say which opt-in status a new address gets. contacts.get shows double_opt_status for the primary address only, so check any other one in PhoneBurner. |
| `contactEmails.delete` | `phoneburner.api.contactEmails.delete` | `destructive` | Delete an email address of a contact. If it was the primary one, the contact has no primary email. |
| `contactEmails.get` | `phoneburner.api.contactEmails.get` | `read` | Read one email address of a contact. |
| `contactEmails.list` | `phoneburner.api.contactEmails.list` | `read` | List every email address of a contact. |
| `contactEmails.replaceAll` | `phoneburner.api.contactEmails.replaceAll` | `destructive` | Replace every email address of a contact with this list. Mark exactly one as primary. Addresses that are not in it are deleted. PhoneBurner does not say which opt-in status a new address gets. contacts.get shows double_opt_status for the primary address only, so check any other one in PhoneBurner. |
| `contactEmails.update` | `phoneburner.api.contactEmails.update` | `write` | Change an email address of a contact. With is_primary false on the primary one, the contact has none. PhoneBurner does not say which opt-in status a new address gets. contacts.get shows double_opt_status for the primary address only, so check any other one in PhoneBurner. |
| `contactFields.clear` | `phoneburner.api.contactFields.clear` | `destructive` | Remove the value of a custom field from a contact. |
| `contactFields.list` | `phoneburner.api.contactFields.list` | `read` | List the custom field values of a contact. |
| `contactFields.set` | `phoneburner.api.contactFields.set` | `write` | Set a custom field of a contact. It replaces the value that is there. |
| `contactPhones.add` | `phoneburner.api.contactPhones.add` | `write` | Add a phone number to a contact. |
| `contactPhones.delete` | `phoneburner.api.contactPhones.delete` | `destructive` | Delete a phone number of a contact. If it was the primary one, the oldest that is left takes its place. |
| `contactPhones.get` | `phoneburner.api.contactPhones.get` | `read` | Read one phone number of a contact. |
| `contactPhones.list` | `phoneburner.api.contactPhones.list` | `read` | List every phone number of a contact. |
| `contactPhones.replaceAll` | `phoneburner.api.contactPhones.replaceAll` | `destructive` | Replace every phone number of a contact with this list. Mark exactly one as primary. Numbers that are not in it, or are written another way, are deleted with their labels. |
| `contactPhones.update` | `phoneburner.api.contactPhones.update` | `write` | Change a phone number of a contact. To make another number the primary one, use contactPhones.replaceAll. |
| `contacts.create` | `phoneburner.api.contacts.create` | `write` | Add a contact. If its duplicate checks find one with the same phone, email, lead ID or external ID, nothing changes: PhoneBurner refuses with 409, and the error gives the IDs of those contacts. allow_duplicates turns the checks on phone and email off. Campaigns that use a tag you add can then email or text the contact. |
| `contacts.deletePermanently` | `phoneburner.api.contacts.deletePermanently` | `destructive` | Delete a contact for good. It cannot be restored. |
| `contacts.find` | `phoneburner.api.contacts.find` | `read` | Find contacts of the team by phone number or by email address. |
| `contacts.findByLeadId` | `phoneburner.api.contacts.findByLeadId` | `read` | Read every contact with this lead ID, trashed ones too. PhoneBurner answers 404 when there is none. |
| `contacts.get` | `phoneburner.api.contacts.get` | `read` | Read one contact with its phones, emails, notes and custom fields. |
| `contacts.list` | `phoneburner.api.contacts.list` | `read` | List the active contacts of the member. At most 10 of these can run at once. |
| `contacts.listActivities` | `phoneburner.api.contacts.listActivities` | `read` | List what happened with a contact, such as calls and emails, over the last days. |
| `contacts.listChanges` | `phoneburner.api.contacts.listChanges` | `read` | List the changes made to a contact, newest first. |
| `contacts.restore` | `phoneburner.api.contacts.restore` | `write` | Take a contact out of the trash. |
| `contacts.transfer` | `phoneburner.api.contacts.transfer` | `destructive` | Give a contact to another member, with its calendar events and tasks. You may no longer be able to see it. |
| `contacts.trash` | `phoneburner.api.contacts.trash` | `destructive` | Move a contact to the trash. contacts.restore brings it back. |
| `contacts.trashMany` | `phoneburner.api.contacts.trashMany` | `destructive` | Move several contacts to the trash. PhoneBurner stops at the first one it cannot find, and the ones before it stay in the trash. |
| `contacts.update` | `phoneburner.api.contacts.update` | `write` | Change a contact. Fields you leave out stay, except first_name and ad_code, which you always send. Campaigns that use a tag you add can then email or text the contact. |
| `contacts.upsert` | `phoneburner.api.contacts.upsert` | `destructive` | Add a contact, or overwrite the matching one with the fields you send. A match has the same phone, email, lead ID or external ID. The opt-in status you send replaces the one it has, so read the contact first. Campaigns that use a tag you add can then email or text the contact. |
| `contactTags.add` | `phoneburner.api.contactTags.add` | `write` | Tag a contact. A tag that does not exist yet is created. Campaigns that use the tag can then email or text the contact. |
| `contactTags.list` | `phoneburner.api.contactTags.list` | `read` | List the tags of a contact. |
| `contactTags.remove` | `phoneburner.api.contactTags.remove` | `write` | Take a tag off a contact. The tag itself stays. |
| `content.list` | `phoneburner.api.content.list` | `read` | List saved content, such as call scripts and email or text templates. |
| `customFields.changeType` | `phoneburner.api.customFields.changeType` | `destructive` | Change the type of a custom field. Changing it to a date rewrites the values on every contact. |
| `customFields.create` | `phoneburner.api.customFields.create` | `write` | Create a custom field. The options of a dropdown can only be added in the PhoneBurner app. |
| `customFields.delete` | `phoneburner.api.customFields.delete` | `destructive` | Delete a custom field with its values on every contact, also on contacts of other members if the field is shared. |
| `customFields.get` | `phoneburner.api.customFields.get` | `read` | Read one custom field. |
| `customFields.list` | `phoneburner.api.customFields.list` | `read` | List the custom fields with the options of dropdowns. |
| `customFields.update` | `phoneburner.api.customFields.update` | `write` | Rename or move a custom field. |
| `dialer.getSettings` | `phoneburner.api.dialer.getSettings` | `read` | Read the dialer settings with the values each one allows. |
| `dialer.updateSettings` | `phoneburner.api.dialer.updateSettings` | `destructive` | Change how the dialer works for the member, such as ringing time and how long voicemail data is kept. If one setting is refused, none is saved. |
| `dialSessions.get` | `phoneburner.api.dialSessions.get` | `read` | Read one dial session with its calls. The user_id of a call is the contact. |
| `dialSessions.getUsage` | `phoneburner.api.dialSessions.getUsage` | `read` | Read how much the member and the team dialed between two dates. Times are in seconds. |
| `dialSessions.launch` | `phoneburner.api.dialSessions.launch` | `destructive` | Prepare a power dialer session and get the link that opens it. redirect_url signs the member in, works once and for 15 minutes: give it only to them. New contacts in the list are added and matching ones are overwritten. With preview_mode 0 the dialer calls people by itself once the link is open. A result the member picks can send an email or leave a voicemail. Only the first 500 of contacts are dialed, the rest are still added, and one that cannot be added is left out without an error. Tags on a contact can start campaigns that email or text it. A launch that nobody opened yet is replaced. |
| `dialSessions.list` | `phoneburner.api.dialSessions.list` | `read` | List the dial sessions of the member, without their calls. |
| `dispositions.getButton` | `phoneburner.api.dispositions.getButton` | `read` | Read one disposition button and what it does, such as sending an email. |
| `dispositions.getSet` | `phoneburner.api.dispositions.getSet` | `read` | Read one set of disposition buttons. |
| `dispositions.list` | `phoneburner.api.dispositions.list` | `read` | List the call results and the sets of buttons for them. |
| `doNotCall.add` | `phoneburner.api.doNotCall.add` | `write` | Put a number on your Do Not Call list, so the dialer skips it. |
| `doNotCall.addMany` | `phoneburner.api.doNotCall.addMany` | `write` | Put up to 500 numbers on your Do Not Call list. The reply says what happened to each. |
| `doNotCall.check` | `phoneburner.api.doNotCall.check` | `read` | Check whether a number is on your Do Not Call list or on the list PhoneBurner keeps for everyone. |
| `doNotCall.checkMany` | `phoneburner.api.doNotCall.checkMany` | `read` | Check up to 500 numbers. false also comes back for a number that is too short to check. |
| `doNotCall.list` | `phoneburner.api.doNotCall.list` | `read` | List the numbers on your Do Not Call list. |
| `doNotCall.remove` | `phoneburner.api.doNotCall.remove` | `destructive` | Take a number off your Do Not Call list, so the dialer can call it again. It also comes off the contacts of the owner of the list that have this number. Someone who asked not to be called may be called. PhoneBurner refuses with 409 if the person opted out themselves. still_blocked true means that it still must not be called. |
| `folders.create` | `phoneburner.api.folders.create` | `write` | Create a folder. With an unknown parent_id it lands at the top level. |
| `folders.delete` | `phoneburner.api.folders.delete` | `destructive` | Delete a folder. If contacts are in it, name another folder for them. |
| `folders.get` | `phoneburner.api.folders.get` | `read` | Read one folder. |
| `folders.list` | `phoneburner.api.folders.list` | `read` | List the folders of contacts, shared ones too. |
| `folders.update` | `phoneburner.api.folders.update` | `write` | Rename or move a folder. |
| `groups.create` | `phoneburner.api.groups.create` | `write` | Create a group of team members. |
| `groups.delete` | `phoneburner.api.groups.delete` | `destructive` | Delete a group. Its members stay on the team. |
| `groups.get` | `phoneburner.api.groups.get` | `read` | Read one group and who is in it. |
| `groups.list` | `phoneburner.api.groups.list` | `read` | List the groups of members you made. |
| `groups.rename` | `phoneburner.api.groups.rename` | `write` | Rename a group. |
| `groups.setMembers` | `phoneburner.api.groups.setMembers` | `destructive` | Replace who is in a group. People you leave out are taken out of it. |
| `members.create` | `phoneburner.api.members.create` | `destructive` | Give a free seat of the team to a new member. PhoneBurner emails them a welcome message to set their password. |
| `members.delete` | `phoneburner.api.members.delete` | `destructive` | Delete a member of the team and cancel their subscription. |
| `members.get` | `phoneburner.api.members.get` | `read` | Read one member. A token for the member is left out. |
| `members.getCurrent` | `phoneburner.api.members.getCurrent` | `read` | Read the member this connection acts as. |
| `members.getTimezone` | `phoneburner.api.members.getTimezone` | `read` | Read the time zone of a member. |
| `members.list` | `phoneburner.api.members.list` | `read` | List the members this connection can manage. Most members see only themselves here: team.list shows the team. Tokens for the members are left out. |
| `members.listSeats` | `phoneburner.api.members.listSeats` | `read` | List the seat levels of the team and how many are free. Only the main admin of a team can. |
| `members.setTimezone` | `phoneburner.api.members.setTimezone` | `write` | Set the time zone of a member. |
| `members.update` | `phoneburner.api.members.update` | `destructive` | Change the name, sign-in name, email or phone of a member. |
| `notes.delete` | `phoneburner.api.notes.delete` | `destructive` | Delete a note for good. |
| `notes.get` | `phoneburner.api.notes.get` | `read` | Read one note. |
| `notes.list` | `phoneburner.api.notes.list` | `read` | List the notes of a contact with who wrote them. |
| `notes.listForCall` | `phoneburner.api.notes.listForCall` | `read` | List the notes taken on one call. |
| `notes.update` | `phoneburner.api.notes.update` | `write` | Change the text of a note, or pin it. Only its author or their team admin can. |
| `numbers.getPrice` | `phoneburner.api.numbers.getPrice` | `read` | Read what adding a phone number would cost today. |
| `numbers.search` | `phoneburner.api.numbers.search` | `read` | Search phone numbers you could add, by area code or by city and state. Buying one is only possible in the PhoneBurner app. |
| `tags.create` | `phoneburner.api.tags.create` | `write` | Create a tag, or get the one with that name. |
| `tags.delete` | `phoneburner.api.tags.delete` | `destructive` | Delete one of your own tags. It comes off every contact and out of every campaign and task that uses it. |
| `tags.list` | `phoneburner.api.tags.list` | `read` | List the tags. |
| `tags.rename` | `phoneburner.api.tags.rename` | `write` | Rename one of your own tags. |
| `team.get` | `phoneburner.api.team.get` | `read` | Read one person of the team. |
| `team.list` | `phoneburner.api.team.list` | `read` | List the member and the people under them, as links that hold their team IDs. |
| `timezones.list` | `phoneburner.api.timezones.list` | `read` | List the time zones a member can have. |
| `transferAgents.list` | `phoneburner.api.transferAgents.list` | `read` | List the people a call can be transferred to. |
| `voicemails.list` | `phoneburner.api.voicemails.list` | `read` | List the voicemail recordings the member can drop on a call. |
| `webhookUrls.create` | `phoneburner.api.webhookUrls.create` | `destructive` | Send contact or texting events to an address of yours. Personal data goes to it from then on. |
| `webhookUrls.delete` | `phoneburner.api.webhookUrls.delete` | `destructive` | Stop sending events to an address. |
| `webhookUrls.get` | `phoneburner.api.webhookUrls.get` | `read` | Read one webhook. Only the host of its address shows, because the rest can hold a key. |
| `webhookUrls.list` | `phoneburner.api.webhookUrls.list` | `read` | List the webhooks for contact and texting events. Only the host of each address shows, because the rest can hold a key. |
| `webhookUrls.update` | `phoneburner.api.webhookUrls.update` | `destructive` | Replace the type and address of a webhook. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/phoneburner

## License

Apache-2.0
