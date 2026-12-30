# @corsair-dev/zohobugtracker

Standalone Zoho BugTracker portals, projects, bugs, comments, and followers.

## Install

```bash
pnpm add @corsair-dev/zohobugtracker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bugs.activities.list` | `zohobugtracker.api.bugs.activities.list` | `read` | Bugs Activities. |
| `bugs.attachments.list` | `zohobugtracker.api.bugs.attachments.list` | `read` | Get Bug Attachments. |
| `bugs.comments.create` | `zohobugtracker.api.bugs.comments.create` | `destructive` | Add Comment. |
| `bugs.comments.delete` | `zohobugtracker.api.bugs.comments.delete` | `destructive` | Delete Comment. |
| `bugs.comments.list` | `zohobugtracker.api.bugs.comments.list` | `read` | Get Comment. |
| `bugs.comments.listMany` | `zohobugtracker.api.bugs.comments.listMany` | `read` | Get Comments for Multiple Bugs. |
| `bugs.create` | `zohobugtracker.api.bugs.create` | `destructive` | Create a Bug. |
| `bugs.customFields.list` | `zohobugtracker.api.bugs.customFields.list` | `read` | Bugs Custom Fields. |
| `bugs.customViews.list` | `zohobugtracker.api.bugs.customViews.list` | `read` | Get Bug Custom Views. |
| `bugs.defaultFields.list` | `zohobugtracker.api.bugs.defaultFields.list` | `read` | Bugs Default Fields. |
| `bugs.delete` | `zohobugtracker.api.bugs.delete` | `destructive` | Delete a Bug. |
| `bugs.followers.create` | `zohobugtracker.api.bugs.followers.create` | `destructive` | Add Bug Follower. |
| `bugs.followers.delete` | `zohobugtracker.api.bugs.followers.delete` | `destructive` | Delete Bug Follower. |
| `bugs.followers.list` | `zohobugtracker.api.bugs.followers.list` | `read` | Get Bug Followers. |
| `bugs.get` | `zohobugtracker.api.bugs.get` | `read` | Bug Details. |
| `bugs.list` | `zohobugtracker.api.bugs.list` | `read` | All Bugs. |
| `bugs.renamedFields.list` | `zohobugtracker.api.bugs.renamedFields.list` | `read` | Get Renamed Value. |
| `bugs.resolution.get` | `zohobugtracker.api.bugs.resolution.get` | `read` | Get Bug Resolution. |
| `bugs.timer.get` | `zohobugtracker.api.bugs.timer.get` | `read` | Get Bug Timer. |
| `bugs.update` | `zohobugtracker.api.bugs.update` | `destructive` | Update a Bug. |
| `portals.list` | `zohobugtracker.api.portals.list` | `read` | All Portals. |
| `projects.create` | `zohobugtracker.api.projects.create` | `destructive` | Create a Project. |
| `projects.customFields.list` | `zohobugtracker.api.projects.customFields.list` | `read` | Get Project Custom Fields. |
| `projects.delete` | `zohobugtracker.api.projects.delete` | `destructive` | Delete a Project. |
| `projects.get` | `zohobugtracker.api.projects.get` | `read` | Project Details. |
| `projects.list` | `zohobugtracker.api.projects.list` | `read` | All Projects. |
| `projects.update` | `zohobugtracker.api.projects.update` | `write` | Update a Project. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohobugtracker

## License

Apache-2.0
