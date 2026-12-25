# @corsair-dev/mightynetworks

Manage members, spaces, posts, events, courses, plans and badges of a Mighty Networks community.

## Install

```bash
pnpm add @corsair-dev/mightynetworks
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `abuseReports.list` | `mightynetworks.api.abuseReports.list` | `read` | List the posts, comments and people that members reported, with the reason they gave. Raise page while links.next is set. |
| `assets.upload` | `mightynetworks.api.assets.upload` | `write` | Upload an image or another file of up to 25 MB. Pass its ID as avatar_id in badges.create. The reply has a link that opens the file. |
| `badges.create` | `mightynetworks.api.badges.create` | `write` | Create a badge. Upload its image with assets.upload and pass the ID as avatar_id. |
| `badges.delete` | `mightynetworks.api.badges.delete` | `destructive` | Delete a badge. Every member who has it loses it. |
| `badges.get` | `mightynetworks.api.badges.get` | `read` | Read one badge. |
| `badges.list` | `mightynetworks.api.badges.list` | `read` | List the badges of the Network. Raise page while links.next is set. |
| `badges.update` | `mightynetworks.api.badges.update` | `write` | Edit a badge. Members who have it get the new look. |
| `collections.create` | `mightynetworks.api.collections.create` | `write` | Create a collection that members do not see yet. collections.setVisibility shows it. |
| `collections.delete` | `mightynetworks.api.collections.delete` | `destructive` | Delete a collection. Mighty refuses while it still holds spaces. |
| `collections.get` | `mightynetworks.api.collections.get` | `read` | Read one collection. |
| `collections.list` | `mightynetworks.api.collections.list` | `read` | List the collections that group spaces. Raise page while links.next is set. |
| `collections.reorderSpaces` | `mightynetworks.api.collections.reorderSpaces` | `write` | Put the spaces of a collection in another order. Positions start at 1. |
| `collections.setVisibility` | `mightynetworks.api.collections.setVisibility` | `destructive` | Show a collection to members, or hide it from them. |
| `collections.update` | `mightynetworks.api.collections.update` | `write` | Rename a collection or change its description. |
| `commentReactions.add` | `mightynetworks.api.commentReactions.add` | `write` | React to a comment with an emoji as the owner of the key. In a space the owner has not joined, Mighty refuses. |
| `commentReactions.list` | `mightynetworks.api.commentReactions.list` | `read` | List the reactions to a comment. Raise page while links.next is set. |
| `commentReactions.remove` | `mightynetworks.api.commentReactions.remove` | `write` | Take back the key owner's own reaction to a comment. |
| `comments.create` | `mightynetworks.api.comments.create` | `destructive` | Comment on a post, or answer a comment with reply_to_id. It appears as the owner of the key and members can be notified. |
| `comments.delete` | `mightynetworks.api.comments.delete` | `destructive` | Delete a comment for good. |
| `comments.get` | `mightynetworks.api.comments.get` | `read` | Read one comment on a post. |
| `comments.list` | `mightynetworks.api.comments.list` | `read` | List the comments on a post. Raise page while links.next is set. |
| `courseworks.create` | `mightynetworks.api.courseworks.create` | `destructive` | Add a lesson, quiz or section to a course and choose whether members see it. Without a status it stays hidden. |
| `courseworks.createDraft` | `mightynetworks.api.courseworks.createDraft` | `write` | Add a lesson, quiz or section to a course, hidden from members. courseworks.updateSettings shows it. |
| `courseworks.delete` | `mightynetworks.api.courseworks.delete` | `destructive` | Delete a lesson, quiz or section. Mighty refuses for the course's Overview. |
| `courseworks.get` | `mightynetworks.api.courseworks.get` | `read` | Read one lesson, quiz or section. |
| `courseworks.list` | `mightynetworks.api.courseworks.list` | `read` | List the lessons, quizzes and sections of a course. The course is a space, so pass its space ID. Raise page while links.next is set. |
| `courseworks.update` | `mightynetworks.api.courseworks.update` | `write` | Edit the title or text of a lesson, quiz or section. The text you send replaces the old text. |
| `courseworks.updateSettings` | `mightynetworks.api.courseworks.updateSettings` | `destructive` | Show or hide a lesson, quiz or section, move it, or change when it unlocks and when it counts as complete. |
| `events.create` | `mightynetworks.api.events.create` | `destructive` | Schedule an event in a space. Members see it, and it appears in the feed unless post_in_feed is false. |
| `events.delete` | `mightynetworks.api.events.delete` | `destructive` | Delete an event with its replies. |
| `events.get` | `mightynetworks.api.events.get` | `read` | Read one event. |
| `events.list` | `mightynetworks.api.events.list` | `read` | List the events of the Network. Raise page while links.next is set. |
| `events.update` | `mightynetworks.api.events.update` | `destructive` | Change an event: its time, place, link, repeats or who can reply. Members see the change. Use events.updateDetails for the title and text. |
| `events.updateDetails` | `mightynetworks.api.events.updateDetails` | `write` | Edit the title or text of an event. |
| `invites.delete` | `mightynetworks.api.invites.delete` | `destructive` | Delete an invite that nobody has accepted. |
| `invites.list` | `mightynetworks.api.invites.list` | `read` | List the invites to the Network, or those for one email address. Raise page while links.next is set. |
| `invites.send` | `mightynetworks.api.invites.send` | `destructive` | Invite someone to the Network. Mighty emails them. |
| `invites.update` | `mightynetworks.api.invites.update` | `destructive` | Change the recipient or the sender of an invite. Mighty does not say whether it emails the new address. |
| `me.get` | `mightynetworks.api.me.get` | `read` | Read the person and the Network this key belongs to. |
| `memberBadges.add` | `mightynetworks.api.memberBadges.add` | `write` | Give a member a badge, which others see on their profile. The community's automations may message the member. |
| `memberBadges.get` | `mightynetworks.api.memberBadges.get` | `read` | Read one badge of a member. Not found means the member does not have it. |
| `memberBadges.list` | `mightynetworks.api.memberBadges.list` | `read` | List the badges of a member. Raise page while links.next is set. |
| `memberBadges.remove` | `mightynetworks.api.memberBadges.remove` | `write` | Take a badge away from a member. memberBadges.add gives it back. The community's automations may message the member. |
| `members.create` | `mightynetworks.api.members.create` | `destructive` | Add a member to the Network. Mighty emails them a sign-in link unless send_welcome_email is false. An account that already has this email is reused and gets the name you send. A host can manage everything in the Network. The community's automations may message the member. |
| `members.deleteAccount` | `mightynetworks.api.members.deleteAccount` | `destructive` | Delete a member's account in the Network. Mighty calls this a soft delete and has no call to undo it. To let them come back later, use members.remove. |
| `members.findByEmail` | `mightynetworks.api.members.findByEmail` | `read` | Find one member by their exact email address. |
| `members.get` | `mightynetworks.api.members.get` | `read` | Read one member by their ID. |
| `members.list` | `mightynetworks.api.members.list` | `read` | List the members of the Network. Emails are masked or empty when the plan or the member does not share them. Raise page while links.next is set. |
| `members.listPlans` | `mightynetworks.api.members.listPlans` | `read` | List the plans a member has access to. Raise page while links.next is set. |
| `members.listSpaces` | `mightynetworks.api.members.listSpaces` | `read` | List the spaces a member belongs to. Raise page while links.next is set. |
| `members.remove` | `mightynetworks.api.members.remove` | `destructive` | Remove a member from the Network. They can join again. Set cancel_plans to also cancel the plans they bought. |
| `members.sendPasswordReset` | `mightynetworks.api.members.sendPasswordReset` | `destructive` | Email a member a link to reset their password. |
| `members.setEmail` | `mightynetworks.api.members.setEmail` | `destructive` | Change the email address a member signs in with and gets messages at. |
| `members.setRole` | `mightynetworks.api.members.setRole` | `destructive` | Change a member's role in the Network: host, moderator or contributor. A host can manage everything in it. |
| `members.updateName` | `mightynetworks.api.members.updateName` | `write` | Change a member's first or last name. |
| `memberTags.add` | `mightynetworks.api.memberTags.add` | `write` | Put a tag on a member. The community's automations may message the member. |
| `memberTags.get` | `mightynetworks.api.memberTags.get` | `read` | Read one tag of a member. Not found means the member does not have it. |
| `memberTags.list` | `mightynetworks.api.memberTags.list` | `read` | List the tags on a member. Raise page while links.next is set. |
| `memberTags.remove` | `mightynetworks.api.memberTags.remove` | `write` | Take a tag off a member. memberTags.add puts it back. The community's automations may message the member. |
| `network.get` | `mightynetworks.api.network.get` | `read` | Read the title, purpose and description of the Network. |
| `planInvites.get` | `mightynetworks.api.planInvites.get` | `read` | Read one invite to a plan. |
| `planInvites.list` | `mightynetworks.api.planInvites.list` | `read` | List the invites to a plan. Raise page while links.next is set. |
| `planInvites.resend` | `mightynetworks.api.planInvites.resend` | `destructive` | Send an invite to a plan again. |
| `planInvites.revoke` | `mightynetworks.api.planInvites.revoke` | `destructive` | Revoke an invite to a plan that nobody has accepted. |
| `planInvites.send` | `mightynetworks.api.planInvites.send` | `destructive` | Invite someone to a plan by email address or by user ID, one of the two. coupon_id applies a promo code at checkout. |
| `planMembers.add` | `mightynetworks.api.planMembers.add` | `destructive` | Put a member on a free plan. They get access at once and no invite is sent. The community's automations may message the member. |
| `planMembers.get` | `mightynetworks.api.planMembers.get` | `read` | Read one member on a plan. Not found means they are not on it. |
| `planMembers.list` | `mightynetworks.api.planMembers.list` | `read` | List the members on a plan. Raise page while links.next is set. |
| `planMembers.remove` | `mightynetworks.api.planMembers.remove` | `destructive` | Take a member off a plan by canceling their subscription or purchase. The id is the member ID. |
| `plans.archive` | `mightynetworks.api.plans.archive` | `destructive` | Archive a plan. Paid subscriptions usually cancel at the end of their current billing period, and members keep access until then. Some, such as free trials and past-due subscriptions, end immediately. |
| `plans.get` | `mightynetworks.api.plans.get` | `read` | Read one plan. |
| `plans.list` | `mightynetworks.api.plans.list` | `read` | List the plans people can join or buy. Raise page while links.next is set. |
| `polls.create` | `mightynetworks.api.polls.create` | `destructive` | Publish a poll or an open question in a space. Members see it at once. Set notify to also notify the Network. Every poll_type but question needs choices. |
| `polls.delete` | `mightynetworks.api.polls.delete` | `destructive` | Delete a poll or question with its answers. |
| `polls.get` | `mightynetworks.api.polls.get` | `read` | Read one poll or question. |
| `polls.list` | `mightynetworks.api.polls.list` | `read` | List polls and questions, of the whole Network or of one space. Raise page while links.next is set. |
| `polls.update` | `mightynetworks.api.polls.update` | `write` | Edit the title or text of a poll or question. |
| `postReactions.add` | `mightynetworks.api.postReactions.add` | `write` | React to a post with an emoji as the owner of the key. In a space the owner has not joined, Mighty refuses. |
| `postReactions.list` | `mightynetworks.api.postReactions.list` | `read` | List the reactions to a post. Raise page while links.next is set. |
| `postReactions.remove` | `mightynetworks.api.postReactions.remove` | `write` | Take back the key owner's own reaction to a post. |
| `posts.create` | `mightynetworks.api.posts.create` | `destructive` | Publish a post or an article in a space. Members see it at once. Set notify to also notify the Network. Mighty answers 429 when the last post was a few seconds ago. |
| `posts.delete` | `mightynetworks.api.posts.delete` | `destructive` | Delete a post or article for good. |
| `posts.get` | `mightynetworks.api.posts.get` | `read` | Read one post or article. |
| `posts.list` | `mightynetworks.api.posts.list` | `read` | List posts and articles, of the whole Network or of one space. Raise page while links.next is set. |
| `posts.mute` | `mightynetworks.api.posts.mute` | `write` | Stop notifications about a post for one member. posts.unmute turns them on again. |
| `posts.unmute` | `mightynetworks.api.posts.unmute` | `write` | Turn notifications about a post on again for one member. |
| `posts.update` | `mightynetworks.api.posts.update` | `write` | Edit the title or text of a post or article without notifying anyone. The text you send replaces the old text. |
| `posts.updateAndNotify` | `mightynetworks.api.posts.updateAndNotify` | `destructive` | Edit the title or text of a post or article and notify the members of the Network. The text you send replaces the old text. |
| `profileAnswers.delete` | `mightynetworks.api.profileAnswers.delete` | `destructive` | Delete a member's answer to a profile field. |
| `profileAnswers.get` | `mightynetworks.api.profileAnswers.get` | `read` | Read one of a member's answers to a profile field. |
| `profileAnswers.list` | `mightynetworks.api.profileAnswers.list` | `read` | List a member's answers to a profile field. Raise page while links.next is set. |
| `profileAnswers.set` | `mightynetworks.api.profileAnswers.set` | `write` | Answer a profile field for a member. This replaces the answer they have, and members can see an answer to a public field on the profile. An empty value is refused: profileAnswers.delete clears an answer. Use the input that fits the field's response_type. The result is null when Mighty cleared the answer. |
| `profileFieldOptions.create` | `mightynetworks.api.profileFieldOptions.create` | `write` | Add an option to a dropdown profile field. |
| `profileFieldOptions.delete` | `mightynetworks.api.profileFieldOptions.delete` | `destructive` | Delete an option of a dropdown profile field. Members who chose it lose that answer. |
| `profileFieldOptions.get` | `mightynetworks.api.profileFieldOptions.get` | `read` | Read one option of a dropdown profile field. |
| `profileFieldOptions.list` | `mightynetworks.api.profileFieldOptions.list` | `read` | List the options of a dropdown profile field. Raise page while links.next is set. |
| `profileFieldOptions.update` | `mightynetworks.api.profileFieldOptions.update` | `write` | Edit an option of a dropdown profile field. Members who chose it show the new title. |
| `profileFields.create` | `mightynetworks.api.profileFields.create` | `destructive` | Add a field to member profiles. Mighty does not say whether members see it at once. |
| `profileFields.delete` | `mightynetworks.api.profileFields.delete` | `destructive` | Delete a profile field with the answers members gave. |
| `profileFields.get` | `mightynetworks.api.profileFields.get` | `read` | Read one custom profile field. |
| `profileFields.list` | `mightynetworks.api.profileFields.list` | `read` | List the custom profile fields. Mighty ignores a response_type it does not know. Raise page while links.next is set. |
| `profileFields.setVisibility` | `mightynetworks.api.profileFields.setVisibility` | `destructive` | Show or hide a profile field, or make it the primary one. notify_all_members notifies every member when you show it. |
| `profileFields.update` | `mightynetworks.api.profileFields.update` | `write` | Edit the title or help text of a profile field. |
| `purchases.get` | `mightynetworks.api.purchases.get` | `read` | Read one purchase. |
| `purchases.list` | `mightynetworks.api.purchases.list` | `read` | List purchases and subscriptions, for one plan or one member if you like. Raise page while links.next is set. |
| `purchases.revoke` | `mightynetworks.api.purchases.revoke` | `destructive` | Take away the access a purchase gave. Set immediate to skip the grace period. Apple in-app purchases cannot be revoked. |
| `rsvps.delete` | `mightynetworks.api.rsvps.delete` | `destructive` | Delete a member's reply to an event. |
| `rsvps.get` | `mightynetworks.api.rsvps.get` | `read` | Read one reply to an event. |
| `rsvps.list` | `mightynetworks.api.rsvps.list` | `read` | List who replied to an event. For a repeating event, instance_at picks one date. Raise page while links.next is set. |
| `rsvps.set` | `mightynetworks.api.rsvps.set` | `destructive` | Reply to an event for a member, or change the reply they gave. Mighty does not say whether the member is told. |
| `rsvps.update` | `mightynetworks.api.rsvps.update` | `destructive` | Change a reply to an event. Mighty does not say whether the member is told. |
| `spaceMembers.add` | `mightynetworks.api.spaceMembers.add` | `destructive` | Add a member to a space, which opens its content to them. The community's automations may message the member. |
| `spaceMembers.banFromNetwork` | `mightynetworks.api.spaceMembers.banFromNetwork` | `destructive` | Ban a member from the whole Network, not only from this space. The API has no call to lift a ban. |
| `spaceMembers.get` | `mightynetworks.api.spaceMembers.get` | `read` | Read one member of a space. |
| `spaceMembers.list` | `mightynetworks.api.spaceMembers.list` | `read` | List the members of a space. Raise page while links.next is set. |
| `spaceMembers.remove` | `mightynetworks.api.spaceMembers.remove` | `destructive` | Remove a member from a space. Mighty refuses while they hold a paid plan in it or are its only host. |
| `spaceMembers.setRole` | `mightynetworks.api.spaceMembers.setRole` | `destructive` | Change a member's role in a space: host, moderator or contributor. |
| `spaces.create` | `mightynetworks.api.spaces.create` | `write` | Create a space with a name. Set who can see it and what it holds in Mighty itself. |
| `spaces.delete` | `mightynetworks.api.spaces.delete` | `destructive` | Delete a space with everything in it. For a course, this deletes the whole course. |
| `spaces.get` | `mightynetworks.api.spaces.get` | `read` | Read one space. |
| `spaces.list` | `mightynetworks.api.spaces.list` | `read` | List the spaces of the Network, courses included. Raise page while links.next is set. |
| `spaces.moveToCollection` | `mightynetworks.api.spaces.moveToCollection` | `destructive` | Move a space to another collection. Whether members see the collection can differ. |
| `spaces.rename` | `mightynetworks.api.spaces.rename` | `write` | Rename a space. |
| `subscriptions.cancel` | `mightynetworks.api.subscriptions.cancel` | `destructive` | Cancel a member's subscription at the end of the billing period, or at once with when set to now. |
| `subscriptions.get` | `mightynetworks.api.subscriptions.get` | `read` | Read one subscription. |
| `subscriptions.list` | `mightynetworks.api.subscriptions.list` | `read` | List the subscriptions members pay for. Set status to canceled for ended ones. Raise page while links.next is set. |
| `tags.create` | `mightynetworks.api.tags.create` | `write` | Create a tag. |
| `tags.delete` | `mightynetworks.api.tags.delete` | `destructive` | Delete a tag. Every member who has it loses it. |
| `tags.get` | `mightynetworks.api.tags.get` | `read` | Read one tag. |
| `tags.list` | `mightynetworks.api.tags.list` | `read` | List the tags of the Network. Raise page while links.next is set. |
| `tags.update` | `mightynetworks.api.tags.update` | `write` | Edit a tag. Members who have it get the new look. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 49 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mightynetworks

## License

Apache-2.0
