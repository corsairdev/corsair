# @corsair-dev/calltrackingmetrics

Track and route calls and texts in CallTrackingMetrics: numbers, the call log, queues, dialers, routing, reports and users.

## Install

```bash
pnpm add @corsair-dev/calltrackingmetrics
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessGroups.create` | `calltrackingmetrics.api.accessGroups.create` | `destructive` | Make an access group. It changes what its users can see. |
| `accessGroups.get` | `calltrackingmetrics.api.accessGroups.get` | `read` | Get one access group. |
| `accessGroups.list` | `calltrackingmetrics.api.accessGroups.list` | `read` | List access groups, which limit what people see. |
| `accessGroups.remove` | `calltrackingmetrics.api.accessGroups.remove` | `destructive` | Delete an access group. Its limits no longer apply. |
| `accessGroups.update` | `calltrackingmetrics.api.accessGroups.update` | `destructive` | Change an access group. Send the whole list of numbers or users, because it can replace the saved one. |
| `accounts.cancel` | `calltrackingmetrics.api.accounts.cancel` | `destructive` | Cancel a sub-account. It gives up all its tracking numbers for good. Needs agency keys. |
| `accounts.create` | `calltrackingmetrics.api.accounts.create` | `destructive` | Open a sub-account that the agency pays for. Names can repeat, so look for it with accounts.listNames first. Needs agency keys. |
| `accounts.disableAutoRedaction` | `calltrackingmetrics.api.accounts.disableAutoRedaction` | `destructive` | Stop erasing personal details from calls by themselves. |
| `accounts.enableAutoRedaction` | `calltrackingmetrics.api.accounts.enableAutoRedaction` | `destructive` | Erase personal details from calls by themselves after some days. What is erased is gone for good. Needs agency keys and redaction turned on for the agency. |
| `accounts.get` | `calltrackingmetrics.api.accounts.get` | `read` | Get one account with its call numbers per day. |
| `accounts.getStatus` | `calltrackingmetrics.api.accounts.getStatus` | `read` | See whether an account is active, paused or stopped. |
| `accounts.list` | `calltrackingmetrics.api.accounts.list` | `read` | List the accounts this key reaches. A key of one account sees only that one. |
| `accounts.listNames` | `calltrackingmetrics.api.accounts.listNames` | `read` | List the ID and name of every active account. |
| `accounts.pause` | `calltrackingmetrics.api.accounts.pause` | `destructive` | Pause an account. Websites stop swapping numbers, and calls still work. |
| `accounts.resume` | `calltrackingmetrics.api.accounts.resume` | `destructive` | Resume a paused account, so websites swap numbers again. |
| `accounts.start` | `calltrackingmetrics.api.accounts.start` | `destructive` | Start an account again. Its tracking numbers take calls and websites swap numbers. |
| `accounts.stop` | `calltrackingmetrics.api.accounts.stop` | `destructive` | Stop an account. Its tracking numbers no longer take calls and websites stop swapping numbers. |
| `accounts.update` | `calltrackingmetrics.api.accounts.update` | `destructive` | Change the name, website, phone number or time zone of a sub-account. A new time zone changes how reports count days. |
| `addresses.create` | `calltrackingmetrics.api.addresses.create` | `write` | Add an address. Many numbers outside the US and Canada need one. |
| `addresses.list` | `calltrackingmetrics.api.addresses.list` | `read` | List addresses for phone numbers. |
| `addresses.remove` | `calltrackingmetrics.api.addresses.remove` | `destructive` | Delete an address. |
| `agency.get` | `calltrackingmetrics.api.agency.get` | `read` | Get the name and ID of your agency. |
| `agents.assignCall` | `calltrackingmetrics.api.agents.assignCall` | `destructive` | Assign an agent to a call. Nobody may be able to answer a call that waits in a queue afterwards. |
| `agents.getStatus` | `calltrackingmetrics.api.agents.getStatus` | `read` | Get whether an agent is online and on a call. |
| `agents.getUtilization` | `calltrackingmetrics.api.agents.getUtilization` | `read` | Get how much time agents spent in each status. |
| `agents.list` | `calltrackingmetrics.api.agents.list` | `read` | List the people who take calls. |
| `agents.listByStatus` | `calltrackingmetrics.api.agents.listByStatus` | `read` | List agents by status, or the status of everyone. |
| `agents.listEvents` | `calltrackingmetrics.api.agents.listEvents` | `read` | List what agents did in a period. |
| `agents.setStatus` | `calltrackingmetrics.api.agents.setStatus` | `destructive` | Set the status of an agent. It decides whether calls reach them. |
| `agents.unassignCall` | `calltrackingmetrics.api.agents.unassignCall` | `destructive` | Take an agent off a call. |
| `blockedNumbers.add` | `calltrackingmetrics.api.blockedNumbers.add` | `destructive` | Block a phone number. Its calls no longer come in. |
| `blockedNumbers.list` | `calltrackingmetrics.api.blockedNumbers.list` | `read` | List blocked numbers. |
| `blockedNumbers.remove` | `calltrackingmetrics.api.blockedNumbers.remove` | `destructive` | Let a blocked number call again. |
| `calls.addComment` | `calltrackingmetrics.api.calls.addComment` | `write` | Add a comment to a call. The account's automations may message the caller. |
| `calls.addTag` | `calltrackingmetrics.api.calls.addTag` | `write` | Add a tag to a call. The account's automations may message the caller. |
| `calls.blockCaller` | `calltrackingmetrics.api.calls.blockCaller` | `destructive` | Block the caller of a call. |
| `calls.end` | `calltrackingmetrics.api.calls.end` | `destructive` | Hang up a live call. |
| `calls.get` | `calltrackingmetrics.api.calls.get` | `read` | Get one call, text, chat or form with everything known about it. |
| `calls.getMapping` | `calltrackingmetrics.api.calls.getMapping` | `read` | Get which fields the records of calls, texts, chats and forms have. |
| `calls.getSale` | `calltrackingmetrics.api.calls.getSale` | `read` | Get the score and sale recorded for a call. |
| `calls.getSchema` | `calltrackingmetrics.api.calls.getSchema` | `read` | Get the JSON schema of the call log. |
| `calls.getTranscript` | `calltrackingmetrics.api.calls.getTranscript` | `read` | Get the transcript of a recorded call. |
| `calls.list` | `calltrackingmetrics.api.calls.list` | `read` | List calls, texts, chats and forms, newest first. Pass after from the last reply to get the next page. A search reaches back about 3 months at a time. |
| `calls.markSpam` | `calltrackingmetrics.api.calls.markSpam` | `write` | Mark a call as spam. The account's automations may message the caller. |
| `calls.redact` | `calltrackingmetrics.api.calls.redact` | `destructive` | Erase all personal details from a call. It can't be undone. redact_related does this to every call with the same phone number. |
| `calls.removeComment` | `calltrackingmetrics.api.calls.removeComment` | `destructive` | Delete a comment on a call. |
| `calls.removeRecording` | `calltrackingmetrics.api.calls.removeRecording` | `destructive` | Delete the recording of a call. It can't be undone. |
| `calls.removeSale` | `calltrackingmetrics.api.calls.removeSale` | `destructive` | Delete the sale recorded for a call. |
| `calls.removeTag` | `calltrackingmetrics.api.calls.removeTag` | `destructive` | Remove a tag from a call. |
| `calls.removeTranscript` | `calltrackingmetrics.api.calls.removeTranscript` | `destructive` | Delete the transcript of a call. It can't be undone. |
| `calls.search` | `calltrackingmetrics.api.calls.search` | `read` | Search calls, texts, chats and forms. It takes the same filters as calls.list, for long searches. |
| `calls.setSale` | `calltrackingmetrics.api.calls.setSale` | `destructive` | Record the score or sale of a call. It replaces what is there, and sale triggers run. |
| `calls.start` | `calltrackingmetrics.api.calls.start` | `destructive` | Phone someone and connect them to a tracking number, agent or queue. The call is real and billed. |
| `calls.startRecording` | `calltrackingmetrics.api.calls.startRecording` | `destructive` | Start recording a live call. The law may ask for consent of the caller. |
| `calls.stopRecording` | `calltrackingmetrics.api.calls.stopRecording` | `destructive` | Stop recording a live call. |
| `calls.transferToAgent` | `calltrackingmetrics.api.calls.transferToAgent` | `destructive` | Transfer a live call to an agent. |
| `calls.transferToNumber` | `calltrackingmetrics.api.calls.transferToNumber` | `destructive` | Transfer a live call to a phone number. |
| `calls.unblockCaller` | `calltrackingmetrics.api.calls.unblockCaller` | `destructive` | Let the caller of a call through again. |
| `calls.unmarkSpam` | `calltrackingmetrics.api.calls.unmarkSpam` | `write` | Mark a call as not spam. The account's automations may message the caller. |
| `calls.update` | `calltrackingmetrics.api.calls.update` | `destructive` | Change the contact details, custom fields or tags of a call. Integrations and triggers run afterwards. They can message people and change other apps. |
| `calls.updateComment` | `calltrackingmetrics.api.calls.updateComment` | `write` | Change a comment on a call. The account's automations may message the caller. |
| `callSettings.create` | `calltrackingmetrics.api.callSettings.create` | `write` | Make a call setting. No number uses it until you assign one with callSettings.update. |
| `callSettings.get` | `calltrackingmetrics.api.callSettings.get` | `read` | Get one call setting. |
| `callSettings.getDefault` | `calltrackingmetrics.api.callSettings.getDefault` | `read` | Get the default call setting. |
| `callSettings.list` | `calltrackingmetrics.api.callSettings.list` | `read` | List call settings, such as recording and greetings. |
| `callSettings.listNumbers` | `calltrackingmetrics.api.callSettings.listNumbers` | `read` | List the numbers a call setting uses and could use. |
| `callSettings.remove` | `calltrackingmetrics.api.callSettings.remove` | `destructive` | Delete a call setting. |
| `callSettings.setDefault` | `calltrackingmetrics.api.callSettings.setDefault` | `destructive` | Make a call setting the default of the account. |
| `callSettings.update` | `calltrackingmetrics.api.callSettings.update` | `destructive` | Change a call setting for all its numbers. Recording can need consent of the caller. send_sms_to_callers texts every caller, and post_back_url sends data about calls to an address. recordings_on is the field callSettings.get returns as inbound_recordings_on. |
| `changeNotifications.create` | `calltrackingmetrics.api.changeNotifications.create` | `destructive` | Send changes to settings, such as numbers and custom fields, to a web address from now on. |
| `changeNotifications.list` | `calltrackingmetrics.api.changeNotifications.list` | `read` | List change notifications, which report changes to settings. |
| `changeNotifications.remove` | `calltrackingmetrics.api.changeNotifications.remove` | `destructive` | Delete a change notification. |
| `contactLists.addContact` | `calltrackingmetrics.api.contactLists.addContact` | `write` | Add a contact to a list. A dialer or text campaign that uses the list can reach them. |
| `contactLists.clear` | `calltrackingmetrics.api.contactLists.clear` | `destructive` | Take every contact off a list. The list stays. |
| `contactLists.contains` | `calltrackingmetrics.api.contactLists.contains` | `read` | See whether a phone number is on a list. The answer is also false when the list does not exist. |
| `contactLists.create` | `calltrackingmetrics.api.contactLists.create` | `write` | Make a contact list. Names can repeat. |
| `contactLists.get` | `calltrackingmetrics.api.contactLists.get` | `read` | Get one contact list with its number of contacts. |
| `contactLists.list` | `calltrackingmetrics.api.contactLists.list` | `read` | List contact lists. |
| `contactLists.listContacts` | `calltrackingmetrics.api.contactLists.listContacts` | `read` | List the contacts on a list. |
| `contactLists.remove` | `calltrackingmetrics.api.contactLists.remove` | `destructive` | Delete a contact list. |
| `contactLists.removeContacts` | `calltrackingmetrics.api.contactLists.removeContacts` | `destructive` | Take phone numbers off a list. |
| `contactLists.update` | `calltrackingmetrics.api.contactLists.update` | `write` | Rename a contact list or change its description. |
| `customFields.create` | `calltrackingmetrics.api.customFields.create` | `write` | Make a custom field. |
| `customFields.get` | `calltrackingmetrics.api.customFields.get` | `read` | Get one custom field. |
| `customFields.list` | `calltrackingmetrics.api.customFields.list` | `read` | List custom fields. |
| `customFields.listByType` | `calltrackingmetrics.api.customFields.listByType` | `read` | List custom fields grouped by type. |
| `customFields.remove` | `calltrackingmetrics.api.customFields.remove` | `destructive` | Delete a custom field. |
| `customFields.setOptions` | `calltrackingmetrics.api.customFields.setOptions` | `destructive` | Set the choices of a picker field. They replace the ones that are there. |
| `customFields.update` | `calltrackingmetrics.api.customFields.update` | `destructive` | Change a custom field for all records. |
| `customPanels.get` | `calltrackingmetrics.api.customPanels.get` | `read` | Get one panel. |
| `customPanels.list` | `calltrackingmetrics.api.customPanels.list` | `read` | List panels, which group custom fields. |
| `customPanels.save` | `calltrackingmetrics.api.customPanels.save` | `destructive` | Save panels and their fields in one go. An ID that starts with an underscore, such as _0, makes a new panel. Existing ones change. |
| `dialers.addNumbers` | `calltrackingmetrics.api.dialers.addNumbers` | `destructive` | Add phone numbers to a dialer. If it runs, it phones them. Without new_only, a number that is already there starts over. |
| `dialers.clear` | `calltrackingmetrics.api.dialers.clear` | `destructive` | Take every number out of a dialer. |
| `dialers.create` | `calltrackingmetrics.api.dialers.create` | `write` | Make a dialer. It phones nobody until dialers.start. |
| `dialers.get` | `calltrackingmetrics.api.dialers.get` | `read` | Get one dialer. |
| `dialers.getStatus` | `calltrackingmetrics.api.dialers.getStatus` | `read` | See whether a dialer runs. |
| `dialers.importContactList` | `calltrackingmetrics.api.dialers.importContactList` | `destructive` | Add a contact list to a dialer. If it runs, it phones them. |
| `dialers.list` | `calltrackingmetrics.api.dialers.list` | `read` | List dialers, which phone a list of numbers. |
| `dialers.listNumbers` | `calltrackingmetrics.api.dialers.listNumbers` | `read` | List the numbers in a dialer. |
| `dialers.removeFromAll` | `calltrackingmetrics.api.dialers.removeFromAll` | `destructive` | Take a phone number out of every dialer. |
| `dialers.removeNumbers` | `calltrackingmetrics.api.dialers.removeNumbers` | `destructive` | Take phone numbers out of a dialer. |
| `dialers.start` | `calltrackingmetrics.api.dialers.start` | `destructive` | Start phoning the numbers in a dialer. The calls are real and billed, and you confirm that they follow the law on sales calls. |
| `dialers.stop` | `calltrackingmetrics.api.dialers.stop` | `destructive` | Stop a dialer. |
| `dialers.update` | `calltrackingmetrics.api.dialers.update` | `destructive` | Change a dialer. If it runs, the change applies to live calls. contact_list_id adds the people on that list, and then you confirm that the calls follow the law. |
| `divisions.list` | `calltrackingmetrics.api.divisions.list` | `read` | List divisions. |
| `divisions.listAccounts` | `calltrackingmetrics.api.divisions.listAccounts` | `read` | List the accounts of a division. |
| `divisions.listAdmins` | `calltrackingmetrics.api.divisions.listAdmins` | `read` | List the admins of a division. |
| `divisions.listUsers` | `calltrackingmetrics.api.divisions.listUsers` | `read` | List the users of a division. |
| `doNotCall.add` | `calltrackingmetrics.api.doNotCall.add` | `write` | Put a number on the Do Not Call list. |
| `doNotCall.list` | `calltrackingmetrics.api.doNotCall.list` | `read` | List the numbers nobody in the account may call. |
| `doNotCall.remove` | `calltrackingmetrics.api.doNotCall.remove` | `destructive` | Take a number off the Do Not Call list, so it can be called again. Give the digits with the country code. |
| `formReactors.get` | `calltrackingmetrics.api.formReactors.get` | `read` | Get one FormReactor. |
| `formReactors.grantConsent` | `calltrackingmetrics.api.formReactors.grantConsent` | `destructive` | Accept the terms for sending forms, for the whole agency. Ask the agency owner first. |
| `formReactors.list` | `calltrackingmetrics.api.formReactors.list` | `read` | List FormReactors, which act on web forms. |
| `formReactors.lookup` | `calltrackingmetrics.api.formReactors.lookup` | `read` | Find the calls that came from submitted forms. |
| `formReactors.submit` | `calltrackingmetrics.api.formReactors.submit` | `destructive` | Send a form as if a visitor filled it in. It can phone or text them right away. A new form ID makes a new FormReactor. delay_calling_by waits that many minutes. |
| `geoRouters.create` | `calltrackingmetrics.api.geoRouters.create` | `write` | Make a geo router. It takes no calls until a tracking number points to it. |
| `geoRouters.get` | `calltrackingmetrics.api.geoRouters.get` | `read` | Get one geo router. |
| `geoRouters.list` | `calltrackingmetrics.api.geoRouters.list` | `read` | List geo routers, which send callers to a place near them. |
| `geoRouters.pauseNumber` | `calltrackingmetrics.api.geoRouters.pauseNumber` | `destructive` | Pause a number of a geo router. Callers no longer go there. |
| `geoRouters.resumeNumber` | `calltrackingmetrics.api.geoRouters.resumeNumber` | `destructive` | Let callers go to a paused number of a geo router again. |
| `geoRouters.runCommands` | `calltrackingmetrics.api.geoRouters.runCommands` | `destructive` | Change many numbers of a geo router with a list of commands. purge delete deletes every number you did not mark. |
| `geoRouters.update` | `calltrackingmetrics.api.geoRouters.update` | `destructive` | Change a geo router. It changes where live calls go. |
| `googleAnalytics.getLink` | `calltrackingmetrics.api.googleAnalytics.getLink` | `read` | Get how an account is linked to Google Analytics. Needs agency keys. |
| `googleAnalytics.listLinks` | `calltrackingmetrics.api.googleAnalytics.listLinks` | `read` | List the Google Analytics links of the agency. Needs agency keys. |
| `googleAnalytics.sendEvent` | `calltrackingmetrics.api.googleAnalytics.sendEvent` | `destructive` | Send an event for a call to Google Analytics. Google keeps it. Needs agency keys. |
| `leadReactors.addTask` | `calltrackingmetrics.api.leadReactors.addTask` | `destructive` | Have a LeadReactor phone someone. The call is real and billed. |
| `leadReactors.create` | `calltrackingmetrics.api.leadReactors.create` | `write` | Make a LeadReactor, which phones leads and connects them to your agents. It phones nobody until you add a task. |
| `leadReactors.remove` | `calltrackingmetrics.api.leadReactors.remove` | `destructive` | Delete a LeadReactor. |
| `leadReactors.removeTask` | `calltrackingmetrics.api.leadReactors.removeTask` | `destructive` | Delete a task, so the person is not phoned. |
| `leadReactors.update` | `calltrackingmetrics.api.leadReactors.update` | `destructive` | Change a LeadReactor. |
| `leadReactors.updateTask` | `calltrackingmetrics.api.leadReactors.updateTask` | `destructive` | Change a task of a LeadReactor. |
| `lookup.find` | `calltrackingmetrics.api.lookup.find` | `read` | Find anything by type and text, such as tags, queues, users or sources. |
| `numbers.addReceivingNumber` | `calltrackingmetrics.api.numbers.addReceivingNumber` | `destructive` | Let a tracking number also ring a receiving number. |
| `numbers.addTargetNumber` | `calltrackingmetrics.api.numbers.addTargetNumber` | `destructive` | Let a tracking number replace a target number on your website. |
| `numbers.buy` | `calltrackingmetrics.api.numbers.buy` | `destructive` | Buy a phone number. The account pays for it. With test true, nothing is bought. Leave test out to buy. |
| `numbers.buyByAreaCode` | `calltrackingmetrics.api.numbers.buyByAreaCode` | `destructive` | Buy any phone number in an area code. The account pays for it. With test true, nothing is bought. Leave test out to buy. |
| `numbers.disableSms` | `calltrackingmetrics.api.numbers.disableSms` | `destructive` | Turn off texting for a tracking number. |
| `numbers.enableSms` | `calltrackingmetrics.api.numbers.enableSms` | `destructive` | Turn on texting for a tracking number that can text. |
| `numbers.get` | `calltrackingmetrics.api.numbers.get` | `read` | Get one tracking number. |
| `numbers.getAddress` | `calltrackingmetrics.api.numbers.getAddress` | `read` | Get the address linked to a tracking number. |
| `numbers.getRoutes` | `calltrackingmetrics.api.numbers.getRoutes` | `read` | Get where the calls to a tracking number go. |
| `numbers.list` | `calltrackingmetrics.api.numbers.list` | `read` | List tracking numbers. |
| `numbers.release` | `calltrackingmetrics.api.numbers.release` | `destructive` | Give up a tracking number. Someone else can get it, so you may not get it back. |
| `numbers.removeReceivingNumber` | `calltrackingmetrics.api.numbers.removeReceivingNumber` | `destructive` | Stop a tracking number from ringing a receiving number. |
| `numbers.removeTargetNumber` | `calltrackingmetrics.api.numbers.removeTargetNumber` | `destructive` | Stop a tracking number from replacing a target number on your website. |
| `numbers.search` | `calltrackingmetrics.api.numbers.search` | `read` | Look for phone numbers to buy. For the US and Canada, give searchby and its field. For other countries, give a pattern. |
| `numbers.setAddress` | `calltrackingmetrics.api.numbers.setAddress` | `destructive` | Link an address to a tracking number. Many countries require one. |
| `numbers.setMenuOrAgentRoute` | `calltrackingmetrics.api.numbers.setMenuOrAgentRoute` | `destructive` | Send the calls to a tracking number to a voice menu or an agent. |
| `numbers.setRoute` | `calltrackingmetrics.api.numbers.setRoute` | `destructive` | Send the calls to a tracking number to receiving numbers or to a geo router. |
| `numbers.setStatus` | `calltrackingmetrics.api.numbers.setStatus` | `destructive` | Set a tracking number to active, paused or stopped. A stopped number takes no calls. |
| `numbers.update` | `calltrackingmetrics.api.numbers.update` | `write` | Change the name or custom fields of a tracking number. |
| `paymentMethods.get` | `calltrackingmetrics.api.paymentMethods.get` | `read` | Get one payment card with its last digits. |
| `paymentMethods.list` | `calltrackingmetrics.api.paymentMethods.list` | `read` | List payment cards with their last digits, and the balance. |
| `paymentMethods.remove` | `calltrackingmetrics.api.paymentMethods.remove` | `destructive` | Delete a payment card. |
| `paymentMethods.setPrimary` | `calltrackingmetrics.api.paymentMethods.setPrimary` | `destructive` | Make a card the one that is charged. |
| `paymentMethods.toggleBackup` | `calltrackingmetrics.api.paymentMethods.toggleBackup` | `destructive` | Turn a card into the backup card, or back. |
| `priceSchedules.addAccount` | `calltrackingmetrics.api.priceSchedules.addAccount` | `destructive` | Charge an account by a price schedule. |
| `priceSchedules.create` | `calltrackingmetrics.api.priceSchedules.create` | `write` | Make a price schedule. It charges nobody until you add an account. |
| `priceSchedules.get` | `calltrackingmetrics.api.priceSchedules.get` | `read` | Get one price schedule. |
| `priceSchedules.list` | `calltrackingmetrics.api.priceSchedules.list` | `read` | List price schedules, which set what an agency charges its accounts. Needs agency keys. |
| `priceSchedules.remove` | `calltrackingmetrics.api.priceSchedules.remove` | `destructive` | Delete a price schedule. |
| `priceSchedules.removeAccount` | `calltrackingmetrics.api.priceSchedules.removeAccount` | `destructive` | Stop charging an account by a price schedule. |
| `priceSchedules.update` | `calltrackingmetrics.api.priceSchedules.update` | `destructive` | Change a price schedule. The accounts on it are charged the new prices. |
| `priceSettings.create` | `calltrackingmetrics.api.priceSettings.create` | `destructive` | Make a price setting. It can apply to people who sign up through your pages. |
| `priceSettings.get` | `calltrackingmetrics.api.priceSettings.get` | `read` | Get one price setting. |
| `priceSettings.list` | `calltrackingmetrics.api.priceSettings.list` | `read` | List price settings. Needs agency keys. |
| `priceSettings.remove` | `calltrackingmetrics.api.priceSettings.remove` | `destructive` | Delete a price setting. |
| `priceSettings.update` | `calltrackingmetrics.api.priceSettings.update` | `destructive` | Change a price setting and the accounts it charges. |
| `queues.addAgent` | `calltrackingmetrics.api.queues.addAgent` | `destructive` | Add an agent to a queue. Its calls ring them. |
| `queues.create` | `calltrackingmetrics.api.queues.create` | `write` | Make a call queue. It takes no calls until something points to it. |
| `queues.list` | `calltrackingmetrics.api.queues.list` | `read` | List call queues. |
| `queues.removeAgent` | `calltrackingmetrics.api.queues.removeAgent` | `destructive` | Take an agent out of a queue. |
| `receivingNumbers.create` | `calltrackingmetrics.api.receivingNumbers.create` | `write` | Add a receiving number. |
| `receivingNumbers.get` | `calltrackingmetrics.api.receivingNumbers.get` | `read` | Get one receiving number. |
| `receivingNumbers.list` | `calltrackingmetrics.api.receivingNumbers.list` | `read` | List receiving numbers, where calls end up. |
| `receivingNumbers.remove` | `calltrackingmetrics.api.receivingNumbers.remove` | `destructive` | Delete a receiving number. Calls no longer reach it. |
| `receivingNumbers.update` | `calltrackingmetrics.api.receivingNumbers.update` | `destructive` | Change a receiving number, its extension or where unanswered calls go. |
| `reports.getSeries` | `calltrackingmetrics.api.reports.getSeries` | `read` | Count calls, texts and forms in a period, grouped by one thing such as source, agent or day. |
| `reports.getUsage` | `calltrackingmetrics.api.reports.getUsage` | `read` | Get what tracking numbers or accounts used in a period. Days are in UTC. |
| `schedules.create` | `calltrackingmetrics.api.schedules.create` | `write` | Make a schedule. Times are minutes after midnight, so 550 is 9:10. |
| `schedules.get` | `calltrackingmetrics.api.schedules.get` | `read` | Get one schedule. |
| `schedules.list` | `calltrackingmetrics.api.schedules.list` | `read` | List schedules, such as opening hours. |
| `schedules.remove` | `calltrackingmetrics.api.schedules.remove` | `destructive` | Delete a schedule. |
| `smartRouters.create` | `calltrackingmetrics.api.smartRouters.create` | `write` | Make a smart router. It takes no calls until a tracking number points to it. |
| `smartRouters.get` | `calltrackingmetrics.api.smartRouters.get` | `read` | Get one smart router. |
| `smartRouters.list` | `calltrackingmetrics.api.smartRouters.list` | `read` | List smart routers, which send calls by rules. |
| `smartRouters.remove` | `calltrackingmetrics.api.smartRouters.remove` | `destructive` | Delete a smart router. |
| `smartRouters.update` | `calltrackingmetrics.api.smartRouters.update` | `destructive` | Change a smart router. It changes where live calls go. routing_rules can replace the saved rules, so send all of them. |
| `sms.get` | `calltrackingmetrics.api.sms.get` | `read` | Get one text message. |
| `sms.list` | `calltrackingmetrics.api.sms.list` | `read` | List text messages. |
| `sms.send` | `calltrackingmetrics.api.sms.send` | `destructive` | Text someone from a tracking number. It is sent right away and billed. Make sure they agreed to get texts. |
| `smsOptOuts.add` | `calltrackingmetrics.api.smsOptOuts.add` | `write` | Stop all texts to a number. |
| `smsOptOuts.get` | `calltrackingmetrics.api.smsOptOuts.get` | `read` | Get one opt-out. |
| `smsOptOuts.list` | `calltrackingmetrics.api.smsOptOuts.list` | `read` | List numbers that get no texts. |
| `smsOptOuts.remove` | `calltrackingmetrics.api.smsOptOuts.remove` | `destructive` | Allow texts to a number again. Do this only if the person asked for it. |
| `sources.addNumber` | `calltrackingmetrics.api.sources.addNumber` | `destructive` | Show a tracking number to visitors from a source. |
| `sources.create` | `calltrackingmetrics.api.sources.create` | `write` | Make a tracking source. |
| `sources.get` | `calltrackingmetrics.api.sources.get` | `read` | Get one tracking source. |
| `sources.list` | `calltrackingmetrics.api.sources.list` | `read` | List tracking sources, such as an ad campaign. |
| `sources.pause` | `calltrackingmetrics.api.sources.pause` | `destructive` | Pause a tracking source. |
| `sources.remove` | `calltrackingmetrics.api.sources.remove` | `destructive` | Delete a tracking source. |
| `sources.removeNumber` | `calltrackingmetrics.api.sources.removeNumber` | `destructive` | Stop showing a tracking number to visitors from a source. |
| `sources.unpause` | `calltrackingmetrics.api.sources.unpause` | `destructive` | Turn a paused tracking source on again. |
| `sources.update` | `calltrackingmetrics.api.sources.update` | `destructive` | Change a tracking source. It changes how new visitors are counted. |
| `targetNumbers.create` | `calltrackingmetrics.api.targetNumbers.create` | `write` | Add a target number. |
| `targetNumbers.get` | `calltrackingmetrics.api.targetNumbers.get` | `read` | Get one target number. |
| `targetNumbers.list` | `calltrackingmetrics.api.targetNumbers.list` | `read` | List target numbers, which are the numbers on your website that get swapped. |
| `targetNumbers.remove` | `calltrackingmetrics.api.targetNumbers.remove` | `destructive` | Delete a target number. Your website stops swapping it. |
| `trackingScript.get` | `calltrackingmetrics.api.trackingScript.get` | `read` | Get the script that swaps numbers on your website. |
| `trackingScript.getSettings` | `calltrackingmetrics.api.trackingScript.getSettings` | `read` | Get the settings of the tracking script. |
| `trackingScript.updateSettings` | `calltrackingmetrics.api.trackingScript.updateSettings` | `destructive` | Change the tracking script on your live website. custom_code runs in the browser of every visitor. Send whole lists, because Corsair can't tell whether they add to the saved ones. |
| `triggers.create` | `calltrackingmetrics.api.triggers.create` | `destructive` | Make a trigger. It acts on calls from now on, and can text or email people. |
| `triggers.get` | `calltrackingmetrics.api.triggers.get` | `read` | Get one trigger. |
| `triggers.list` | `calltrackingmetrics.api.triggers.list` | `read` | List triggers, which act on calls by themselves. |
| `triggers.remove` | `calltrackingmetrics.api.triggers.remove` | `destructive` | Delete a trigger. |
| `triggers.update` | `calltrackingmetrics.api.triggers.update` | `destructive` | Change a trigger. routing_rules can replace the saved rules, so send all of them. |
| `trustCenter.list` | `calltrackingmetrics.api.trustCenter.list` | `read` | List the business registrations for texting. |
| `trustCenter.listCampaigns` | `calltrackingmetrics.api.trustCenter.listCampaigns` | `read` | List A2P campaigns, which carriers must approve before you text. |
| `trustCenter.listCampaignsOf` | `calltrackingmetrics.api.trustCenter.listCampaignsOf` | `read` | List the A2P campaigns of one registration. |
| `trustCenter.listTollFree` | `calltrackingmetrics.api.trustCenter.listTollFree` | `read` | List toll-free number registrations. |
| `userGroups.create` | `calltrackingmetrics.api.userGroups.create` | `write` | Make a user group. |
| `userGroups.list` | `calltrackingmetrics.api.userGroups.list` | `read` | List user groups with their members. |
| `userGroups.remove` | `calltrackingmetrics.api.userGroups.remove` | `destructive` | Delete a user group. Its users stay. |
| `userGroups.update` | `calltrackingmetrics.api.userGroups.update` | `destructive` | Rename a user group or set its members. user_ids replaces all members, so send everyone. |
| `users.create` | `calltrackingmetrics.api.users.create` | `destructive` | Give someone access to an account. With send_instructions 1, they get an email to set their own password. |
| `users.get` | `calltrackingmetrics.api.users.get` | `read` | Get one user. |
| `users.list` | `calltrackingmetrics.api.users.list` | `read` | List the users of an account. |
| `users.remove` | `calltrackingmetrics.api.users.remove` | `destructive` | Take a user out of an account. They stay in CallTrackingMetrics. |
| `users.setOutboundNumber` | `calltrackingmetrics.api.users.setOutboundNumber` | `destructive` | Set the tracking number a user calls from. |
| `users.setReceivingNumber` | `calltrackingmetrics.api.users.setReceivingNumber` | `destructive` | Set the phone number where calls reach a user. |
| `users.setRole` | `calltrackingmetrics.api.users.setRole` | `destructive` | Set the role of a user in an account. |
| `voiceMenuItems.create` | `calltrackingmetrics.api.voiceMenuItems.create` | `destructive` | Add a choice to a voice menu. Callers hear it right away. |
| `voiceMenuItems.get` | `calltrackingmetrics.api.voiceMenuItems.get` | `read` | Get one choice of a voice menu. |
| `voiceMenuItems.list` | `calltrackingmetrics.api.voiceMenuItems.list` | `read` | List the choices of a voice menu. |
| `voiceMenuItems.remove` | `calltrackingmetrics.api.voiceMenuItems.remove` | `destructive` | Delete a choice of a voice menu. |
| `voiceMenuItems.update` | `calltrackingmetrics.api.voiceMenuItems.update` | `destructive` | Change a choice of a voice menu. |
| `voiceMenus.create` | `calltrackingmetrics.api.voiceMenus.create` | `write` | Make a voice menu. To send calls to it, use numbers.setMenuOrAgentRoute. |
| `voiceMenus.get` | `calltrackingmetrics.api.voiceMenus.get` | `read` | Get one voice menu. |
| `voiceMenus.list` | `calltrackingmetrics.api.voiceMenus.list` | `read` | List voice menus. |
| `voiceMenus.remove` | `calltrackingmetrics.api.voiceMenus.remove` | `destructive` | Delete a voice menu. |
| `voiceMenus.update` | `calltrackingmetrics.api.voiceMenus.update` | `destructive` | Change a voice menu that callers hear. items can replace the saved ones, so send all of them. |
| `webhooks.create` | `calltrackingmetrics.api.webhooks.create` | `destructive` | Send data about calls to a web address from now on. Whoever owns the address gets it. |
| `webhooks.get` | `calltrackingmetrics.api.webhooks.get` | `read` | Get one webhook. Its password is left out. |
| `webhooks.list` | `calltrackingmetrics.api.webhooks.list` | `read` | List webhooks. Passwords are left out. |
| `webhooks.remove` | `calltrackingmetrics.api.webhooks.remove` | `destructive` | Delete a webhook. |
| `webhooks.update` | `calltrackingmetrics.api.webhooks.update` | `destructive` | Change where or when a webhook sends data. |

## Auth

In CallTrackingMetrics, open Settings, then Account Settings, turn on API Integration, and copy the Access Key and Secret Key. The account ID is the number at the start of the address in your tracking code, such as 12345 in 12345.tctm.co.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/calltrackingmetrics

## License

Apache-2.0
