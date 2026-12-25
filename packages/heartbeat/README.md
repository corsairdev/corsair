# @corsair-dev/heartbeat

Run a Heartbeat community: members, groups, channels, threads, events, courses, documents and direct messages.

## Install

```bash
pnpm add @corsair-dev/heartbeat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `channelCategories.create` | `heartbeat.api.channelCategories.create` | `write` | Add a heading for channels. |
| `channelCategories.list` | `heartbeat.api.channelCategories.list` | `read` | List the headings that channels sit under. |
| `channelCategories.remove` | `heartbeat.api.channelCategories.remove` | `destructive` | Delete a channel heading. |
| `channelCategories.update` | `heartbeat.api.channelCategories.update` | `write` | Rename a channel heading. |
| `channels.create` | `heartbeat.api.channels.create` | `destructive` | Open a thread or chat channel. A private one is shared with the members and groups you invite. The reply has no ID, so find it with channels.list. |
| `channels.list` | `heartbeat.api.channels.list` | `read` | List channels: thread, chat and voice. |
| `channels.remove` | `heartbeat.api.channels.remove` | `destructive` | Delete a channel and what is in it. |
| `channels.update` | `heartbeat.api.channels.update` | `destructive` | Change a channel, including who can see it and who can post. restrictedTo replaces the list of members and groups, and null opens the channel to everyone. |
| `channels.updateDetails` | `heartbeat.api.channels.updateDetails` | `write` | Rename a channel or edit its description. |
| `chatMessages.list` | `heartbeat.api.chatMessages.list` | `read` | List messages in a chat channel. Pass the last ID as startingAfter while hasMore is true. |
| `chatMessages.send` | `heartbeat.api.chatMessages.send` | `destructive` | Send a message to a chat channel. It comes from the person who made the key unless from names another admin. |
| `comments.create` | `heartbeat.api.comments.create` | `destructive` | Reply to a thread, or to a comment by passing parentCommentID. Pass null there to answer the thread itself. |
| `courses.list` | `heartbeat.api.courses.list` | `read` | List courses with their cohorts, modules and lesson names. Lesson, module and cohort IDs come from here. |
| `customFields.list` | `heartbeat.api.customFields.list` | `read` | List the custom fields you can read and set, with their options. Empty when the community has custom fields turned off. |
| `directMessages.list` | `heartbeat.api.directMessages.list` | `read` | Read the newest 100 messages of a direct chat. Heartbeat only shares chats that include an admin. |
| `directMessages.openChat` | `heartbeat.api.directMessages.openChat` | `destructive` | Open a direct chat between two members and get its ID and link. An existing chat is returned as it is. |
| `directMessages.send` | `heartbeat.api.directMessages.send` | `destructive` | Send a member a direct message from an admin. It comes from the person who made the key unless from names another admin. |
| `documents.get` | `heartbeat.api.documents.get` | `read` | Get one document with its content in Markdown. |
| `documents.list` | `heartbeat.api.documents.list` | `read` | List documents. Pass the last ID as startingAfter for the next page. |
| `events.addRsvp` | `heartbeat.api.events.addRsvp` | `destructive` | RSVP a member to an event. They get a confirmation email, even when they were not invited or the event is full. |
| `events.create` | `heartbeat.api.events.create` | `destructive` | Create an event and invite members or groups, with up to 5 reminders that Heartbeat sends them. The reply has no ID, so find it with events.list. |
| `events.get` | `heartbeat.api.events.get` | `read` | Get one event. |
| `events.list` | `heartbeat.api.events.list` | `read` | List events, newest created first. Filter by group or by a time range. Pass the last ID as startingAfter for the next page. |
| `events.listAttendance` | `heartbeat.api.events.listAttendance` | `read` | See who attended the last 10 instances of an event. |
| `events.listInstances` | `heartbeat.api.events.listInstances` | `read` | List the dates of a recurring event. |
| `events.listRsvps` | `heartbeat.api.events.listRsvps` | `read` | List who said they would come, members and guests. |
| `events.remove` | `heartbeat.api.events.remove` | `destructive` | Delete an event. For a recurring event, every instance goes. |
| `events.removeRsvp` | `heartbeat.api.events.removeRsvp` | `destructive` | Cancel a member's RSVP. |
| `events.update` | `heartbeat.api.events.update` | `destructive` | Change the time, place, invitations or reminders of an event. The change applies to every instance of a recurring event, and a list you send replaces the old one. |
| `events.updateDetails` | `heartbeat.api.events.updateDetails` | `write` | Rename an event or edit its description, for every instance of a recurring one. |
| `groups.addUsers` | `heartbeat.api.groups.addUsers` | `destructive` | Add members to a group by email, which opens its channels and courses to them. shouldRemoveFromSiblingGroups also takes them out of related groups. The community's workflows may message the member. |
| `groups.create` | `heartbeat.api.groups.create` | `write` | Create an empty group that people cannot join by themselves. groups.update can open it. The reply has no ID, so find it with groups.list, then use groups.addUsers. |
| `groups.get` | `heartbeat.api.groups.get` | `read` | Get one group with its members. |
| `groups.list` | `heartbeat.api.groups.list` | `read` | List groups with their members. |
| `groups.remove` | `heartbeat.api.groups.remove` | `destructive` | Delete a group. Members lose what only that group could see. |
| `groups.removeUsers` | `heartbeat.api.groups.removeUsers` | `destructive` | Take members out of a group by email. They lose what only that group could see. The community's workflows may message the member. |
| `groups.update` | `heartbeat.api.groups.update` | `destructive` | Change a group, including whether members can join it themselves or see people outside it. Only the fields you send change. |
| `groups.updateDetails` | `heartbeat.api.groups.updateDetails` | `write` | Rename a group or edit its description. |
| `invitations.addUsers` | `heartbeat.api.invitations.addUsers` | `destructive` | Let these emails join through an invitation link. shouldSendEmail also emails them the invitation. |
| `invitations.create` | `heartbeat.api.invitations.create` | `destructive` | Make an invitation link. Anyone who has it can join with the role and groups you set. |
| `invitations.list` | `heartbeat.api.invitations.list` | `read` | List invitations with the role and groups each one gives. The codes are left out, because anyone with a code can join. |
| `leads.save` | `heartbeat.api.leads.save` | `write` | Create a lead, or update the one with this email. A lead is someone outside the community, such as a newsletter signup. Nothing changes when the email belongs to a member, and result says so. A lead made here can receive the community's marketing email, and a new one starts any sequence that is set to begin when someone becomes a lead through the API. |
| `lessons.create` | `heartbeat.api.lessons.create` | `destructive` | Add a lesson and choose when members see it: now, on a date, some days after they start, or free for all. |
| `lessons.createDraft` | `heartbeat.api.lessons.createDraft` | `write` | Add a lesson to a course module as a draft. Members see it only after lessons.update publishes it. |
| `lessons.get` | `heartbeat.api.lessons.get` | `read` | Get one lesson with its content. |
| `lessons.update` | `heartbeat.api.lessons.update` | `destructive` | Publish, schedule or hide a lesson, or replace its video and cards. Members see the change. |
| `lessons.updateContent` | `heartbeat.api.lessons.updateContent` | `write` | Edit a lesson's title or text. The text you send replaces the old text, so read it first with lessons.get. |
| `roles.list` | `heartbeat.api.roles.list` | `read` | List the roles a member can have. |
| `threads.create` | `heartbeat.api.threads.create` | `destructive` | Post a thread that members can see and be notified about. It goes out as the person who made the key unless userID names another admin. |
| `threads.get` | `heartbeat.api.threads.get` | `read` | Get one thread with its comments and reactions. |
| `threads.list` | `heartbeat.api.threads.list` | `read` | List threads in a channel with their comments and reactions, newest first. Pass the last ID as startingAfter for the next page. |
| `users.completeLessons` | `heartbeat.api.users.completeLessons` | `destructive` | Mark lessons as completed for a member. Heartbeat has no call to undo it, and finishing a course can start the community's own follow-ups. The community's workflows may message the member. |
| `users.create` | `heartbeat.api.users.create` | `destructive` | Add a member with a role, which decides what they can do. createIntroductionThread also posts their bio to the community. The community's workflows may message the member. |
| `users.createPending` | `heartbeat.api.users.createPending` | `destructive` | Prepare a member who gets their account the first time they log in, or change one who is already waiting. The role decides what they can do. The community's workflows may message the member. |
| `users.find` | `heartbeat.api.users.find` | `read` | Find a member by email. |
| `users.get` | `heartbeat.api.users.get` | `read` | Get one member with their role, groups, profile and custom fields. |
| `users.getNotificationCount` | `heartbeat.api.users.getNotificationCount` | `read` | Count the unread notifications a member has. |
| `users.list` | `heartbeat.api.users.list` | `read` | List every member with their role, groups, profile and custom fields. The reply can be long, so use users.find for one person. |
| `users.listCompletedLessons` | `heartbeat.api.users.listCompletedLessons` | `read` | List the lessons a member has finished, newest first. Pass the last lessonID as startingAfter for the next page. |
| `users.reactivate` | `heartbeat.api.users.reactivate` | `destructive` | Let a removed member back into the community. The community's workflows may message the member. |
| `users.remove` | `heartbeat.api.users.remove` | `destructive` | Remove a member, found by email, so they lose access. Their posts and messages stay. users.reactivate lets them back in. The community's workflows may message the member. |
| `users.update` | `heartbeat.api.users.update` | `write` | Edit a member's profile or custom fields, found by email. Only the fields you send change, and null clears a custom field. |
| `videos.create` | `heartbeat.api.videos.create` | `write` | Copy a public video file into the Heartbeat library. Share pages from YouTube, Loom or Vimeo are refused: use the direct file link. |
| `videos.list` | `heartbeat.api.videos.list` | `read` | List the videos in the Heartbeat library. |
| `voiceChannels.create` | `heartbeat.api.voiceChannels.create` | `destructive` | Open a voice channel. A private one is shared with the members and groups you invite. The reply has no ID, so find it with channels.list. |
| `voiceChannels.update` | `heartbeat.api.voiceChannels.update` | `destructive` | Change a voice channel, including who can join. restrictedTo replaces the list of members and groups, and null opens it to everyone. |
| `voiceChannels.updateDetails` | `heartbeat.api.voiceChannels.updateDetails` | `write` | Rename a voice channel or edit its description. |
| `webhooks.create` | `heartbeat.api.webhooks.create` | `destructive` | Send events from the community to an address of yours. Payloads can hold member emails, and Heartbeat does not sign them. |
| `webhooks.list` | `heartbeat.api.webhooks.list` | `read` | List where Heartbeat sends events and for which action. |
| `webhooks.remove` | `heartbeat.api.webhooks.remove` | `destructive` | Stop sending events to an address. |

## Auth

On the Build plan or higher, open your Heartbeat admin settings, find API keys and create one. Messages and posts go out as the person who made the key unless you name another admin.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heartbeat

## License

Apache-2.0
