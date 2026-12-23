# @corsair-dev/tumblr

Read blogs, publish and edit posts, and manage Tumblr social activity.

## Install

```bash
pnpm add @corsair-dev/tumblr
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blocks.create` | `tumblr.api.blocks.create` | `destructive` | Block a blog or an anonymous post. |
| `blocks.createMany` | `tumblr.api.blocks.createMany` | `destructive` | Block comma-separated blog identifiers. The force flag can cancel existing Post+ subscriptions. |
| `blocks.delete` | `tumblr.api.blocks.delete` | `destructive` | Remove a block from a blog or remove anonymous blocks. |
| `blocks.list` | `tumblr.api.blocks.list` | `read` | Page through the blogs a Tumblr blog blocks. |
| `blogs.get` | `tumblr.api.blogs.get` | `read` | Read public blog metadata and its theme. |
| `blogs.getAvatar` | `tumblr.api.blogs.getAvatar` | `read` | Get the address of a blog’s avatar image, 64 pixels wide unless you pick a size. |
| `blogs.isFollowedBy` | `tumblr.api.blogs.isFollowedBy` | `read` | Check whether a named blog follows the authenticated blog. |
| `blogs.listFollowers` | `tumblr.api.blogs.listFollowers` | `read` | Page through blogs that follow the authenticated blog. |
| `blogs.listFollowing` | `tumblr.api.blogs.listFollowing` | `read` | Page through the blogs the authenticated blog follows. |
| `blogs.listLikes` | `tumblr.api.blogs.listLikes` | `read` | Page through a blog’s public likes. Use offset or a timestamp cursor. |
| `blogs.listNotifications` | `tumblr.api.blogs.listNotifications` | `read` | Read the blog’s recent activity with optional categories and cursor. |
| `communities.addReaction` | `tumblr.api.communities.addReaction` | `destructive` | React to a community post with an emoji, by slug or by the character. |
| `communities.cancelInvitation` | `tumblr.api.communities.cancelInvitation` | `destructive` | Cancel a pending invitation, or decline one sent to you. Set do_not_invite to block future ones. |
| `communities.createInvitation` | `tumblr.api.communities.createInvitation` | `destructive` | Invite a blog to a community, with an optional message. Admins only, up to 250 a day. |
| `communities.get` | `tumblr.api.communities.get` | `read` | Read a community and its settings. The edit context adds settings available to edit. |
| `communities.getInvitation` | `tumblr.api.communities.getInvitation` | `read` | Check whether one of your blogs has an invitation to a community, and who sent it. |
| `communities.join` | `tumblr.api.communities.join` | `destructive` | Join an open community, accept a pending invitation, or join with an invite hash. |
| `communities.list` | `tumblr.api.communities.list` | `read` | List the communities joined by the authenticated user. |
| `communities.listInvitations` | `tumblr.api.communities.listInvitations` | `read` | List a community’s pending invitations, 20 at a time. |
| `communities.listMembers` | `tumblr.api.communities.listMembers` | `read` | Page through community members with an optional relationship or role filter. |
| `communities.listTimeline` | `tumblr.api.communities.listTimeline` | `read` | Read recent, polls, or discover posts from a community. |
| `communities.mute` | `tumblr.api.communities.mute` | `destructive` | Mute notifications from a community. |
| `communities.regenerateInviteLink` | `tumblr.api.communities.regenerateInviteLink` | `destructive` | Make a new invite link for a community. The old link stops working. |
| `communities.removeMember` | `tumblr.api.communities.removeMember` | `destructive` | Remove a member from a community, or leave it with your own blog. Set ban_user to stop them rejoining. |
| `communities.removeReaction` | `tumblr.api.communities.removeReaction` | `destructive` | Remove your own reaction from a community post. |
| `communities.setMemberRole` | `tumblr.api.communities.setMemberRole` | `destructive` | Make a community member a member, moderator or admin. |
| `communities.unmute` | `tumblr.api.communities.unmute` | `destructive` | Resume notifications from a community. |
| `communities.update` | `tumblr.api.communities.update` | `destructive` | Edit a community. Changing the handle frees the old one and is possible once every 7 days. |
| `filters.addContent` | `tumblr.api.filters.addContent` | `destructive` | Add one or more content strings to the dashboard filter. |
| `filters.addTags` | `tumblr.api.filters.addTags` | `destructive` | Add tags to the dashboard filter list. |
| `filters.deleteContent` | `tumblr.api.filters.deleteContent` | `destructive` | Remove one content filter. |
| `filters.deleteTag` | `tumblr.api.filters.deleteTag` | `destructive` | Remove a tag from the dashboard filter list. |
| `filters.listContent` | `tumblr.api.filters.listContent` | `read` | List content strings filtered on the dashboard. |
| `filters.listTags` | `tumblr.api.filters.listTags` | `read` | List filtered tags. |
| `posts.create` | `tumblr.api.posts.create` | `destructive` | Create a Tumblr post in Neue Post Format, with images or videos given as files or image links. The default state is published and publishing can notify followers. A post with an uploaded video reports the state transcoding until Tumblr has processed it. |
| `posts.delete` | `tumblr.api.posts.delete` | `destructive` | Permanently delete a post by its numeric ID or id_string. |
| `posts.get` | `tumblr.api.posts.get` | `read` | Get the full content of one post in NPF or legacy format. |
| `posts.like` | `tumblr.api.posts.like` | `destructive` | Like a post. Use the ID and reblog_key from the referenced post. |
| `posts.list` | `tumblr.api.posts.list` | `read` | Read published blog posts. Use before for time-based pagination or offset for offsets. A list of up to four tags matches all supplied tags. |
| `posts.listDrafts` | `tumblr.api.posts.listDrafts` | `read` | List posts in draft state. Use before_id to request an older page. |
| `posts.listNotes` | `tumblr.api.posts.listNotes` | `read` | Read notes for a post. Continue with the before_timestamp in the response link. |
| `posts.listQueued` | `tumblr.api.posts.listQueued` | `read` | List posts waiting in the publish queue. |
| `posts.listSubmissions` | `tumblr.api.posts.listSubmissions` | `read` | List submitted posts for the blog. |
| `posts.mute` | `tumblr.api.posts.mute` | `destructive` | Stop notifications for one post. Omit the duration to mute indefinitely. |
| `posts.reblog` | `tumblr.api.posts.reblog` | `destructive` | Reblog a post into the destination blog. The default state publishes the reblog. |
| `posts.reorderQueue` | `tumblr.api.posts.reorderQueue` | `write` | Move a queued post after another post, or to the front when insert_after is omitted. |
| `posts.shuffleQueue` | `tumblr.api.posts.shuffleQueue` | `destructive` | Randomize the whole publish queue. |
| `posts.unlike` | `tumblr.api.posts.unlike` | `destructive` | Unlike a post. Use the ID and reblog_key from the referenced post. |
| `posts.unmute` | `tumblr.api.posts.unmute` | `destructive` | Resume notifications for one post. |
| `posts.update` | `tumblr.api.posts.update` | `destructive` | Edit Neue Post Format content, layout, or scheduling. This call can publish the post and replace content. Tumblr refuses some PNG files on an edit with error 8005; give that image as a link instead. |
| `tags.listPosts` | `tumblr.api.tags.listPosts` | `read` | Browse posts for a tag. Supply the prior page’s oldest timestamp as before. |
| `users.follow` | `tumblr.api.users.follow` | `destructive` | Follow a blog by URL or by a discoverable email address. |
| `users.getCurrent` | `tumblr.api.users.getCurrent` | `read` | Read the authenticated user profile and their blogs. |
| `users.getLimits` | `tumblr.api.users.getLimits` | `read` | Read limits for the authenticated Tumblr user. |
| `users.listDashboard` | `tumblr.api.users.listDashboard` | `read` | Page through the current user’s dashboard posts. |
| `users.listFollowing` | `tumblr.api.users.listFollowing` | `read` | Page through blogs the current user follows. |
| `users.listLikes` | `tumblr.api.users.listLikes` | `read` | Page through the current user’s likes. |
| `users.unfollow` | `tumblr.api.users.unfollow` | `destructive` | Unfollow a blog by URL. |

## Auth

Public reads use a Tumblr Consumer Key by default. Use `tumblr({ authType: 'managed' })` to connect a user through Corsair Hub or `tumblr({ authType: 'oauth_2' })` for your own OAuth app.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tumblr

## License

Apache-2.0
