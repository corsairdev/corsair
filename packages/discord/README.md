# @corsair-dev/discord

Discord plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/discord
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditLog.list` | `discord.api.auditLog.list` | `read` | Read a server's audit log, filtered by user or action type (limit up to 100). With no cursor or with before (an entry id) entries come newest first; with after they come oldest first. Needs VIEW_AUDIT_LOG |
| `channels.create` | `discord.api.channels.create` | `write` | Create a text, voice, forum or announcement channel or a category. Needs MANAGE_CHANNELS (MANAGE_ROLES to set permission overwrites) |
| `channels.delete` | `discord.api.channels.delete` | `destructive` | Permanently delete a channel; a server channel can't be restored. Needs MANAGE_CHANNELS (MANAGE_THREADS for a thread) |
| `channels.get` | `discord.api.channels.get` | `read` | Get a channel or thread, including forum tags and thread details |
| `channels.list` | `discord.api.channels.list` | `read` | List a server's channels (not threads); channels the bot can't see are left out |
| `channels.modify` | `discord.api.channels.modify` | `write` | Change a channel's name, topic, category, slowmode, permissions or forum tags. Needs MANAGE_CHANNELS (MANAGE_ROLES for permission overwrites); use threads.modify for threads |
| `emojis.list` | `discord.api.emojis.list` | `read` | List a server's custom emojis |
| `guilds.get` | `discord.api.guilds.get` | `read` | Get info about a server |
| `guilds.list` | `discord.api.guilds.list` | `read` | List the servers the bot is in (with Corsair's shared bot, only your own servers) |
| `interactions.editOriginal` | `discord.api.interactions.editOriginal` | `write` | Replace the first reply to a slash command, button, select or modal: after a command, the "thinking" placeholder; after a button or select, the message it is on. Pass the interaction event's application_id and token; it works for 15 minutes. Mentions ping nobody unless allowed_mentions says so |
| `interactions.followUp` | `discord.api.interactions.followUp` | `destructive` | Send another message in answer to a slash command, button, select or modal (flags 64: only the person who used it sees it). Pass the interaction event's application_id and token; it works for 15 minutes |
| `invites.create` | `discord.api.invites.create` | `write` | Create an invite link to a channel (by default it expires in 24 hours with unlimited uses). Needs CREATE_INSTANT_INVITE |
| `invites.list` | `discord.api.invites.list` | `read` | List a server's invites. Needs MANAGE_GUILD or VIEW_AUDIT_LOG |
| `members.addRole` | `discord.api.members.addRole` | `write` | Give a member a role. Needs MANAGE_ROLES, and the role must be below the bot's highest role |
| `members.ban` | `discord.api.members.ban` | `destructive` | Ban a user from the server, optionally deleting up to 7 days of their messages. Needs BAN_MEMBERS |
| `members.get` | `discord.api.members.get` | `read` | Get info about a server member |
| `members.kick` | `discord.api.members.kick` | `destructive` | Remove a member from the server (they can rejoin with an invite). Needs KICK_MEMBERS |
| `members.list` | `discord.api.members.list` | `read` | List a server's members (page with after = last user id, limit up to 1000). Needs the GUILD_MEMBERS privileged intent |
| `members.removeRole` | `discord.api.members.removeRole` | `write` | Take a role from a member. Needs MANAGE_ROLES |
| `members.search` | `discord.api.members.search` | `read` | Find members whose username or nickname starts with the query (up to 1000) |
| `members.timeout` | `discord.api.members.timeout` | `destructive` | Time a member out (no messages, reactions or voice) until a time up to 28 days ahead, or lift a timeout with null. Needs MODERATE_MEMBERS |
| `messages.bulkDelete` | `discord.api.messages.bulkDelete` | `destructive` | Permanently delete 2-100 messages at once, none older than 2 weeks. Needs MANAGE_MESSAGES |
| `messages.crosspost` | `discord.api.messages.crosspost` | `destructive` | Publish a message from an announcement channel to every server that follows it. Needs SEND_MESSAGES for the bot's own messages, MANAGE_MESSAGES for others |
| `messages.delete` | `discord.api.messages.delete` | `destructive` | Permanently delete a message. Deleting someone else's message needs MANAGE_MESSAGES |
| `messages.edit` | `discord.api.messages.edit` | `write` | Edit a message the bot sent. Mentions ping nobody unless allowed_mentions says so |
| `messages.get` | `discord.api.messages.get` | `read` | Get a specific message. Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY |
| `messages.list` | `discord.api.messages.list` | `read` | List messages in a channel, newest first (page with before/after/around, limit up to 100). Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY |
| `messages.listPins` | `discord.api.messages.listPins` | `read` | List pinned messages in a channel, newest pin first (up to 50 per page; next page: before = last pinned_at). Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY |
| `messages.pin` | `discord.api.messages.pin` | `write` | Pin a message. Needs PIN_MESSAGES |
| `messages.reply` | `discord.api.messages.reply` | `destructive` | Reply to a message. By default pings only the author replied to. Needs SEND_MESSAGES and READ_MESSAGE_HISTORY |
| `messages.search` | `discord.api.messages.search` | `read` | Search a server's messages by text, author, channel, mentions or attachments (up to 25 per page, page with offset). Needs READ_MESSAGE_HISTORY; Discord limits it by the app's MESSAGE_CONTENT privileged intent |
| `messages.send` | `discord.api.messages.send` | `destructive` | Send a message to a channel. Text is capped at 2000 characters and mentions ping nobody unless allowed_mentions says so. Needs SEND_MESSAGES (SEND_MESSAGES_IN_THREADS in a thread) |
| `messages.unpin` | `discord.api.messages.unpin` | `write` | Unpin a message. Needs PIN_MESSAGES |
| `polls.end` | `discord.api.polls.end` | `destructive` | End one of the bot's polls now; it can't be reopened. Apps can only end their own polls |
| `polls.listVoters` | `discord.api.polls.listVoters` | `read` | List the users who voted for one answer of a poll (page with after, limit up to 100). Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY |
| `polls.send` | `discord.api.polls.send` | `destructive` | Post a poll: a question with up to 10 answers, open for up to 32 days. Needs SEND_MESSAGES and SEND_POLLS |
| `reactions.add` | `discord.api.reactions.add` | `write` | Add a reaction to a message. Needs READ_MESSAGE_HISTORY, and ADD_REACTIONS when nobody has used that emoji on the message yet |
| `reactions.list` | `discord.api.reactions.list` | `read` | List users who reacted with an emoji (page with after, limit up to 100) |
| `reactions.remove` | `discord.api.reactions.remove` | `write` | Remove the bot's own reaction from a message |
| `roles.create` | `discord.api.roles.create` | `write` | Create a role. Needs MANAGE_ROLES; the bot can only grant permissions it has |
| `roles.list` | `discord.api.roles.list` | `read` | List a server's roles |
| `roles.modify` | `discord.api.roles.modify` | `write` | Change a role's name, colors, permissions or display settings. Needs MANAGE_ROLES |
| `scheduledEvents.cancel` | `discord.api.scheduledEvents.cancel` | `destructive` | Cancel an event that hasn't started (status 4, canceled); it can't be brought back. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events |
| `scheduledEvents.create` | `discord.api.scheduledEvents.create` | `write` | Schedule an event in a stage or voice channel, or somewhere else (external). Needs CREATE_EVENTS, plus channel permissions for stage and voice events |
| `scheduledEvents.delete` | `discord.api.scheduledEvents.delete` | `destructive` | Delete a scheduled event. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events |
| `scheduledEvents.end` | `discord.api.scheduledEvents.end` | `destructive` | End an active event now (status 3, completed); it can't be restarted. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events |
| `scheduledEvents.get` | `discord.api.scheduledEvents.get` | `read` | Get a scheduled event |
| `scheduledEvents.list` | `discord.api.scheduledEvents.list` | `read` | List a server's scheduled events |
| `scheduledEvents.modify` | `discord.api.scheduledEvents.modify` | `write` | Change a scheduled event's name, time, place or description, or start it (status 2). Ending or cancelling is scheduledEvents.end / scheduledEvents.cancel. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events |
| `stickers.list` | `discord.api.stickers.list` | `read` | List a server's custom stickers |
| `threads.addMember` | `discord.api.threads.addMember` | `write` | Add a member to a thread. The thread must not be archived. Needs SEND_MESSAGES_IN_THREADS in the thread |
| `threads.create` | `discord.api.threads.create` | `write` | Create a thread without a starter message (type 11 public, 12 private; Discord defaults to private). Needs CREATE_PUBLIC_THREADS or CREATE_PRIVATE_THREADS |
| `threads.createForumPost` | `discord.api.threads.createForumPost` | `destructive` | Create a post in a forum or media channel: a thread with its first message and tags. Needs SEND_MESSAGES |
| `threads.createFromMessage` | `discord.api.threads.createFromMessage` | `write` | Start a thread from an existing message. Needs CREATE_PUBLIC_THREADS |
| `threads.join` | `discord.api.threads.join` | `write` | Add the bot to a thread. The thread must not be archived |
| `threads.leave` | `discord.api.threads.leave` | `write` | Remove the bot from a thread. The thread must not be archived |
| `threads.listActive` | `discord.api.threads.listActive` | `read` | List the active threads in a server that the bot can see |
| `threads.listMembers` | `discord.api.threads.listMembers` | `read` | List a thread's members (with_member adds member details and paging with after/limit). Needs the GUILD_MEMBERS privileged intent |
| `threads.listPrivateArchived` | `discord.api.threads.listPrivateArchived` | `read` | List archived private threads in a channel, newest first (next page: before = last archive_timestamp). Needs READ_MESSAGE_HISTORY and MANAGE_THREADS |
| `threads.listPublicArchived` | `discord.api.threads.listPublicArchived` | `read` | List archived public threads in a channel, newest first (next page: before = last archive_timestamp). Needs READ_MESSAGE_HISTORY |
| `threads.modify` | `discord.api.threads.modify` | `write` | Rename, archive, lock, retag or set slowmode on a thread. Archiving or locking needs MANAGE_THREADS; unarchiving an unlocked thread needs SEND_MESSAGES |
| `threads.removeMember` | `discord.api.threads.removeMember` | `write` | Remove a member from a thread. The thread must not be archived. Needs MANAGE_THREADS, or being the creator of a private thread |

## Auth

Auth: API key, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/discord

## License

Apache-2.0
