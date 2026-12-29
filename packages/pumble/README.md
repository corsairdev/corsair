# @corsair-dev/pumble

Send, search and manage Pumble messages, scheduled messages, reactions, channels and users (26 operations).

## Install

```bash
pnpm add @corsair-dev/pumble
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `channels.addUsers` | `pumble.api.channels.addUsers` | `destructive` | Adds users to a channel. Pumble refuses to add its own Pumblebot (403). They are notified and see the channel and its history. |
| `channels.create` | `pumble.api.channels.create` | `destructive` | Creates a public or private channel. Workspace members can see a public channel, and the API has no route to delete or archive it. |
| `channels.get` | `pumble.api.channels.get` | `read` | Returns one channel, by id or name, with its member ids and pinned messages. |
| `channels.list` | `pumble.api.channels.list` | `read` | Lists the channels the key's user can see (public, private, direct and self), each with its member ids and pinned messages. |
| `channels.removeUser` | `pumble.api.channels.removeUser` | `destructive` | Removes a user from a channel. The user stops seeing the channel; channels.addUsers brings them back. |
| `messages.delete` | `pumble.api.messages.delete` | `destructive` | Deletes a message. The message and its text are gone for everyone. |
| `messages.get` | `pumble.api.messages.get` | `read` | Returns one message with its reactions, files, link previews and thread info. |
| `messages.list` | `pumble.api.messages.list` | `read` | Lists messages in a channel, with hasMoreBefore and hasMoreAfter for paging. Paging: pass a message id as cursor with strategy BEFORE (older) or AFTER (newer). |
| `messages.listReplies` | `pumble.api.messages.listReplies` | `read` | Lists the replies in a message's thread. |
| `messages.reply` | `pumble.api.messages.reply` | `destructive` | Replies in the thread of a message. Everyone following the thread sees it and may be notified. |
| `messages.search` | `pumble.api.messages.search` | `read` | Searches messages by text, author ids and channel ids; send at least one of text, from or in. Pumble does not answer a search with none of them, so the plugin refuses it before sending. |
| `messages.send` | `pumble.api.messages.send` | `destructive` | Posts a message in a channel, by channel id or name, as the key's user or as the addon bot (asBot). Everyone in the channel sees it and may be notified; deleting it later does not take back a notification. |
| `messages.sendDirect` | `pumble.api.messages.sendDirect` | `destructive` | Sends a direct message to one user, by user id or email. The user sees it and is notified. |
| `messages.sendGroupDirect` | `pumble.api.messages.sendGroupDirect` | `destructive` | Sends a group direct message to several users, by user ids or emails. Every participant sees it and is notified. |
| `messages.update` | `pumble.api.messages.update` | `destructive` | Replaces the text of a message the key's user posted. Everyone in the channel sees the new text; the old text is not kept. |
| `reactions.add` | `pumble.api.reactions.add` | `write` | Adds an emoji reaction to a message as the key's user. |
| `reactions.remove` | `pumble.api.reactions.remove` | `destructive` | Removes the key user's emoji reaction from a message. reactions.add puts it back. |
| `scheduledMessages.create` | `pumble.api.scheduledMessages.create` | `destructive` | Schedules a message in a channel for a time in epoch milliseconds. Pumble posts it in the channel at sendAt, where everyone sees it, unless it is deleted first. |
| `scheduledMessages.delete` | `pumble.api.scheduledMessages.delete` | `destructive` | Deletes a scheduled message before Pumble posts it. Pumble will not post it. |
| `scheduledMessages.get` | `pumble.api.scheduledMessages.get` | `read` | Returns one scheduled message: its channel, text and sendAt. |
| `scheduledMessages.list` | `pumble.api.scheduledMessages.list` | `read` | Lists the caller's pending scheduled messages, in one channel or all of them. Leave out limit to get every pending scheduled message in one answer. Pumble also takes limit with cursor (the id of a scheduled message), but those pages were unreliable when tested: hasMore came back false while messages remained. |
| `scheduledMessages.update` | `pumble.api.scheduledMessages.update` | `destructive` | Changes a scheduled message's text, channel or time; send all three again. Changes what Pumble posts at sendAt; the old text is not kept. |
| `userGroups.list` | `pumble.api.userGroups.list` | `read` | Lists the user groups of the workspace (their handle, members and description), in one answer. |
| `users.list` | `pumble.api.users.list` | `read` | Lists every user of the workspace (bots included), in one answer with no paging. |
| `users.me` | `pumble.api.users.me` | `read` | Returns the user the API key acts as: id, name, email, role, time zone and custom status. |
| `users.setCustomStatus` | `pumble.api.users.setCustomStatus` | `write` | Sets the custom status (emoji and text) of the user the key acts as, with when it clears. Pumble requires expiresAt whatever expiration says. There is no route to clear a status apart from setting one that expires; users.me reads it. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pumble

## License

Apache-2.0
