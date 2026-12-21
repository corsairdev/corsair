# @corsair-dev/line

Send LINE messages, read bot usage and profiles, manage rich menus and process signed webhook batches.

## Install

```bash
pnpm add @corsair-dev/line
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bot.closeCoupon` | `line.api.bot.closeCoupon` | `destructive` | Close coupon. |
| `bot.createCoupon` | `line.api.bot.createCoupon` | `destructive` | Create a new coupon. Define coupon details such as type, title, and validity period. |
| `bot.getBotInfo` | `line.api.bot.getBotInfo` | `read` | Get bot info. |
| `bot.getCouponDetail` | `line.api.bot.getCouponDetail` | `read` | Get coupon detail. |
| `bot.getFollowers` | `line.api.bot.getFollowers` | `read` | Get a list of users who added your LINE Official Account as a friend. |
| `bot.getGroupMemberCount` | `line.api.bot.getGroupMemberCount` | `read` | Get number of users in a group chat. |
| `bot.getGroupMemberProfile` | `line.api.bot.getGroupMemberProfile` | `read` | Get group chat member profile. |
| `bot.getGroupMembersIds` | `line.api.bot.getGroupMembersIds` | `read` | Get group chat member user IDs. |
| `bot.getGroupSummary` | `line.api.bot.getGroupSummary` | `read` | Get group chat summary. |
| `bot.getJoinedMembershipUsers` | `line.api.bot.getJoinedMembershipUsers` | `read` | Get a list of user IDs who joined the membership. |
| `bot.getMembershipList` | `line.api.bot.getMembershipList` | `read` | Get a list of memberships. |
| `bot.getMembershipSubscription` | `line.api.bot.getMembershipSubscription` | `read` | Get a user's membership subscription. |
| `bot.getProfile` | `line.api.bot.getProfile` | `read` | Get profile. |
| `bot.getRoomMemberCount` | `line.api.bot.getRoomMemberCount` | `read` | Get number of users in a multi-person chat. |
| `bot.getRoomMemberProfile` | `line.api.bot.getRoomMemberProfile` | `read` | Get multi-person chat member profile. |
| `bot.getRoomMembersIds` | `line.api.bot.getRoomMembersIds` | `read` | Get multi-person chat member user IDs. |
| `bot.getWebhookEndpoint` | `line.api.bot.getWebhookEndpoint` | `read` | Get webhook endpoint information. |
| `bot.leaveGroup` | `line.api.bot.leaveGroup` | `destructive` | Leave group chat. |
| `bot.leaveRoom` | `line.api.bot.leaveRoom` | `destructive` | Leave multi-person chat. |
| `bot.listCoupon` | `line.api.bot.listCoupon` | `read` | Get a paginated list of coupons. |
| `bot.markMessagesAsReadByToken` | `line.api.bot.markMessagesAsReadByToken` | `destructive` | Mark messages from users as read by token. |
| `bot.richMenuBatch` | `line.api.bot.richMenuBatch` | `destructive` | You can use this endpoint to batch control the rich menu linked to the users using the endpoint such as Link rich menu to user. |
| `bot.setWebhookEndpoint` | `line.api.bot.setWebhookEndpoint` | `destructive` | Set webhook endpoint URL. |
| `bot.showLoadingAnimation` | `line.api.bot.showLoadingAnimation` | `destructive` | Display a loading animation in one-on-one chats between users and LINE Official Accounts. |
| `bot.testWebhookEndpoint` | `line.api.bot.testWebhookEndpoint` | `destructive` | Test webhook endpoint. |
| `files.content` | `line.api.files.content` | `read` | Download content as base64 and return the media type. |
| `files.preview` | `line.api.files.preview` | `read` | Download preview as base64 and return the media type. |
| `files.richMenuImage` | `line.api.files.richMenuImage` | `read` | Download rich menu image as base64 and return the media type. |
| `files.transcoding` | `line.api.files.transcoding` | `read` | Check media preparation status. |
| `files.uploadRichMenu` | `line.api.files.uploadRichMenu` | `destructive` | Upload PNG or JPEG artwork for a rich menu. |
| `menus.cancelDefaultRichMenu` | `line.api.menus.cancelDefaultRichMenu` | `destructive` | Cancel default rich menu. |
| `menus.createRichMenu` | `line.api.menus.createRichMenu` | `write` | Create rich menu. |
| `menus.createRichMenuAlias` | `line.api.menus.createRichMenuAlias` | `write` | Create rich menu alias. |
| `menus.deleteRichMenu` | `line.api.menus.deleteRichMenu` | `destructive` | Deletes a rich menu. |
| `menus.deleteRichMenuAlias` | `line.api.menus.deleteRichMenuAlias` | `destructive` | Delete rich menu alias. |
| `menus.getDefaultRichMenuId` | `line.api.menus.getDefaultRichMenuId` | `read` | Gets the ID of the default rich menu set with the Messaging API. |
| `menus.getRichMenu` | `line.api.menus.getRichMenu` | `read` | Gets a rich menu via a rich menu ID. |
| `menus.getRichMenuAlias` | `line.api.menus.getRichMenuAlias` | `read` | Get rich menu alias information. |
| `menus.getRichMenuAliasList` | `line.api.menus.getRichMenuAliasList` | `read` | Get list of rich menu alias. |
| `menus.getRichMenuBatchProgress` | `line.api.menus.getRichMenuBatchProgress` | `read` | Get the status of Replace or unlink a linked rich menus in batches. |
| `menus.getRichMenuIdOfUser` | `line.api.menus.getRichMenuIdOfUser` | `read` | Get rich menu ID of user. |
| `menus.getRichMenuList` | `line.api.menus.getRichMenuList` | `read` | Get rich menu list. |
| `menus.linkRichMenuIdToUser` | `line.api.menus.linkRichMenuIdToUser` | `destructive` | Link rich menu to user. |
| `menus.linkRichMenuIdToUsers` | `line.api.menus.linkRichMenuIdToUsers` | `destructive` | Link rich menu to multiple users. |
| `menus.setDefaultRichMenu` | `line.api.menus.setDefaultRichMenu` | `destructive` | Set default rich menu. |
| `menus.unlinkRichMenuIdFromUser` | `line.api.menus.unlinkRichMenuIdFromUser` | `destructive` | Unlink rich menu from user. |
| `menus.unlinkRichMenuIdFromUsers` | `line.api.menus.unlinkRichMenuIdFromUsers` | `destructive` | Unlink rich menus from multiple users. |
| `menus.updateRichMenuAlias` | `line.api.menus.updateRichMenuAlias` | `write` | Update rich menu alias. |
| `menus.validateRichMenuBatchRequest` | `line.api.menus.validateRichMenuBatchRequest` | `read` | Validate a request body of the Replace or unlink the linked rich menus in batches endpoint. |
| `menus.validateRichMenuObject` | `line.api.menus.validateRichMenuObject` | `read` | Validate rich menu object. |
| `messages.broadcast` | `line.api.messages.broadcast` | `destructive` | Sends a message to multiple users at any time. |
| `messages.getAggregationUnitNameList` | `line.api.messages.getAggregationUnitNameList` | `read` | Get name list of units used this month. |
| `messages.getAggregationUnitUsage` | `line.api.messages.getAggregationUnitUsage` | `read` | Get number of units used this month. |
| `messages.getMessageQuota` | `line.api.messages.getMessageQuota` | `read` | Gets the target limit for sending messages in the current month. The total number of the free messages and the additional messages is returned. |
| `messages.getMessageQuotaConsumption` | `line.api.messages.getMessageQuotaConsumption` | `read` | Gets the number of messages sent in the current month. |
| `messages.getNarrowcastProgress` | `line.api.messages.getNarrowcastProgress` | `read` | Gets the status of a narrowcast message. |
| `messages.getNumberOfSentBroadcastMessages` | `line.api.messages.getNumberOfSentBroadcastMessages` | `read` | Get number of sent broadcast messages. |
| `messages.getNumberOfSentMulticastMessages` | `line.api.messages.getNumberOfSentMulticastMessages` | `read` | Get number of sent multicast messages. |
| `messages.getNumberOfSentPushMessages` | `line.api.messages.getNumberOfSentPushMessages` | `read` | Get number of sent push messages. |
| `messages.getNumberOfSentReplyMessages` | `line.api.messages.getNumberOfSentReplyMessages` | `read` | Get number of sent reply messages. |
| `messages.markMessagesAsRead` | `line.api.messages.markMessagesAsRead` | `destructive` | Mark messages from users as read. |
| `messages.multicast` | `line.api.messages.multicast` | `destructive` | An API that efficiently sends the same message to multiple user IDs. You can't send messages to group chats or multi-person chats. |
| `messages.narrowcast` | `line.api.messages.narrowcast` | `destructive` | Send narrowcast message. |
| `messages.pushMessage` | `line.api.messages.pushMessage` | `destructive` | Sends a message to a user, group chat, or multi-person chat at any time. |
| `messages.replyMessage` | `line.api.messages.replyMessage` | `destructive` | Send reply message. |
| `messages.validateBroadcast` | `line.api.messages.validateBroadcast` | `read` | Validate message objects of a broadcast message. |
| `messages.validateMulticast` | `line.api.messages.validateMulticast` | `read` | Validate message objects of a multicast message. |
| `messages.validateNarrowcast` | `line.api.messages.validateNarrowcast` | `read` | Validate message objects of a narrowcast message. |
| `messages.validatePush` | `line.api.messages.validatePush` | `read` | Validate message objects of a push message. |
| `messages.validateReply` | `line.api.messages.validateReply` | `read` | Validate message objects of a reply message. |

## Auth

Open your Messaging API channel in LINE Developers.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/line

## License

Apache-2.0
