# @corsair-dev/solapi

Send KakaoTalk AlimTalk, brand and text messages in Korea, and follow delivery, templates and costs in SOLAPI.

## Install

```bash
pnpm add @corsair-dev/solapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `solapi.api.account.get` | `read` | Read the SOLAPI member who signed in. |
| `balance.get` | `solapi.api.balance.get` | `read` | Read the balance and points in KRW, with the settings for automatic top-ups and low balance alerts. |
| `balance.listHistory` | `solapi.api.balance.listHistory` | `read` | List what changed the balance: sent messages, refunds, top-ups and transfers. Pass nextKey back as startKey. |
| `balance.listTopUps` | `solapi.api.balance.listTopUps` | `read` | List the top-ups of the balance. Pass nextKey back as startKey. |
| `brandTemplates.copy` | `solapi.api.brandTemplates.copy` | `write` | Copy a brand message template that another account shares into your own channel, with its pictures. |
| `brandTemplates.create` | `solapi.api.brandTemplates.create` | `write` | Write a brand message template for a channel. It needs no review and can be sent at once. |
| `brandTemplates.delete` | `solapi.api.brandTemplates.delete` | `destructive` | Delete a brand message template. Messages can no longer use it. |
| `brandTemplates.list` | `solapi.api.brandTemplates.list` | `read` | List the brand message templates. Pass startKey back for more. |
| `brandTemplates.listSendable` | `solapi.api.brandTemplates.listSendable` | `read` | List the brand message templates that can be sent now. |
| `brandTemplates.update` | `solapi.api.brandTemplates.update` | `destructive` | Change a brand message template. Send all its parts from brandTemplates.list: SOLAPI keeps only the name when you leave it out. The new version is used at once. |
| `channels.add` | `solapi.api.channels.add` | `destructive` | Link a KakaoTalk channel to the account with the code its admin received, so that messages can go out in its name. |
| `channels.get` | `solapi.api.channels.get` | `read` | Read one linked channel. |
| `channels.list` | `solapi.api.channels.list` | `read` | List the KakaoTalk channels linked to the account. channelId is the pfId that messages need. Pass startKey back for more. |
| `channels.listCategories` | `solapi.api.channels.listCategories` | `read` | List the category codes for channels.add. |
| `channels.remove` | `solapi.api.channels.remove` | `destructive` | Unlink a channel from SOLAPI. This also deletes the AlimTalk templates registered to it. The channel in KakaoTalk stays. |
| `channels.requestToken` | `solapi.api.channels.requestToken` | `destructive` | Send the code that channels.add needs to the phone of a channel's admin, by AlimTalk. |
| `files.delete` | `solapi.api.files.delete` | `destructive` | Delete an uploaded file for good. SOLAPI refuses while a template or message still uses it. |
| `files.get` | `solapi.api.files.get` | `read` | Read one uploaded file with its link. |
| `files.list` | `solapi.api.files.list` | `read` | List uploaded pictures and documents with their links. Pass nextKey back as startKey. |
| `files.upload` | `solapi.api.files.upload` | `write` | Upload a picture or document and get the fileId that messages and templates take. Kakao checks the size and shape of pictures: ATA has to be exactly twice as wide as high. |
| `groups.addMessages` | `solapi.api.groups.addMessages` | `write` | Add up to 10,000 messages to a group that has not been sent. They wait there. |
| `groups.cancelSchedule` | `solapi.api.groups.cancelSchedule` | `destructive` | Cancel the planned time of a group, so it does not go out. Its messages stay. |
| `groups.create` | `solapi.api.groups.create` | `write` | Create an empty group for up to a million messages. Nothing goes out until groups.send or groups.schedule. |
| `groups.delete` | `solapi.api.groups.delete` | `destructive` | Delete a group that has not been sent, with its messages. |
| `groups.get` | `solapi.api.groups.get` | `read` | Read one group: how many messages it holds, how many arrived and what it cost. |
| `groups.list` | `solapi.api.groups.list` | `read` | List message groups with their status, counts and cost. groupList is an object with the group ID as key. Pass nextKey back as startKey. |
| `groups.listMessages` | `solapi.api.groups.listMessages` | `read` | List the messages in a group with their status. Pass nextKey back as startKey. |
| `groups.removeMessages` | `solapi.api.groups.removeMessages` | `destructive` | Take messages out of a group that has not been sent. |
| `groups.schedule` | `solapi.api.groups.schedule` | `destructive` | Send every message in a group at a time within six months. The cost is taken when it goes out. If automatic top-up is on, SOLAPI charges the account's card when the balance runs low. SOLAPI refuses SMS, LMS, MMS and RCS from servers outside Korea from 15 March 2027, and the whole request with them. AlimTalk and brand messages still go, with disableSms true. |
| `groups.send` | `solapi.api.groups.send` | `destructive` | Send every message in a group now. It costs balance and cannot be stopped. If automatic top-up is on, SOLAPI charges the account's card when the balance runs low. SOLAPI refuses SMS, LMS, MMS and RCS from servers outside Korea from 15 March 2027, and the whole request with them. AlimTalk and brand messages still go, with disableSms true. |
| `messages.list` | `solapi.api.messages.list` | `read` | List messages with their text, delivery status and time, newest first. messageList is an object with the message ID as key. SOLAPI keeps them for 12 months. |
| `messages.send` | `solapi.api.messages.send` | `destructive` | Send AlimTalk, brand, text, fax or voice messages to one or more people, now or at scheduledDate. It costs balance. If automatic top-up is on, SOLAPI charges the account's card when the balance runs low. failedMessageList in the reply names the ones that were refused. SOLAPI refuses SMS, LMS, MMS and RCS from servers outside Korea from 15 March 2027, and the whole request with them. AlimTalk and brand messages still go, with disableSms true. |
| `prices.get` | `solapi.api.prices.get` | `read` | Read what each type of message costs this account in KRW, for one country. |
| `prices.listByCountry` | `solapi.api.prices.listByCountry` | `read` | List message prices by country. Raise offset by limit for more. |
| `senderAliases.delete` | `solapi.api.senderAliases.delete` | `destructive` | Delete the name of a sender number. |
| `senderAliases.list` | `solapi.api.senderAliases.list` | `read` | List the names given to sender numbers. |
| `senderAliases.set` | `solapi.api.senderAliases.set` | `write` | Give a sender number a name, or change it. |
| `senderNumbers.check` | `solapi.api.senderNumbers.check` | `read` | See whether another account already uses a number as its sender number. |
| `senderNumbers.delete` | `solapi.api.senderNumbers.delete` | `destructive` | Delete a sender number that is off. SOLAPI emails the account about it. |
| `senderNumbers.list` | `solapi.api.senderNumbers.list` | `read` | List the sender numbers of the account with their status and what each still needs. |
| `senderNumbers.listActive` | `solapi.api.senderNumbers.listActive` | `read` | List the sender numbers that can send now. |
| `senderNumbers.register` | `solapi.api.senderNumbers.register` | `destructive` | Register a sender number. SOLAPI then reviews it, or asks the person to confirm the number in the console. Documents are IDs from files.upload. |
| `senderNumbers.setStatus` | `solapi.api.senderNumbers.setStatus` | `destructive` | Turn a sender number on or off. Messages cannot be sent from one that is off. |
| `statistics.get` | `solapi.api.statistics.get` | `read` | Sum up a period: messages by type, how many arrived, and what they cost. |
| `statistics.listDaily` | `solapi.api.statistics.listDaily` | `read` | List the days of a period with their messages by status code and type. Raise offset by limit for more. |
| `templates.cancelReview` | `solapi.api.templates.cancelReview` | `write` | Take an AlimTalk template back from review, to edit it. templates.requestReview sends it again. |
| `templates.create` | `solapi.api.templates.create` | `write` | Write an AlimTalk template for a channel or a channel group. Kakao has to approve it before it can be sent: templates.requestReview asks for that. |
| `templates.delete` | `solapi.api.templates.delete` | `destructive` | Delete an AlimTalk template for good. Messages can no longer use it. |
| `templates.get` | `solapi.api.templates.get` | `read` | Read one AlimTalk template with its variables, its review status and comments from the review. |
| `templates.list` | `solapi.api.templates.list` | `read` | List AlimTalk templates with their text and review status. Pass nextKey back as startKey. |
| `templates.listCategories` | `solapi.api.templates.listCategories` | `read` | List the category codes for templates.create. |
| `templates.listSendable` | `solapi.api.templates.listSendable` | `read` | List the AlimTalk templates that can be sent now: approved, and not dormant or hidden. |
| `templates.reactivate` | `solapi.api.templates.reactivate` | `write` | Wake up an approved AlimTalk template that Kakao put to sleep because nobody used it. |
| `templates.rename` | `solapi.api.templates.rename` | `write` | Rename an AlimTalk template. It stays approved. |
| `templates.requestReview` | `solapi.api.templates.requestReview` | `destructive` | Send an AlimTalk template to Kakao for review, which takes one to three working days. |
| `templates.update` | `solapi.api.templates.update` | `destructive` | Change an AlimTalk template. It cannot be sent again until Kakao has approved the new version. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/solapi

## License

Apache-2.0
