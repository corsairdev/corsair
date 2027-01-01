# @corsair-dev/dribbble

Manage Dribbble shots, attachments, projects, and partner job listings.

## Install

```bash
pnpm add @corsair-dev/dribbble
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.create` | `dribbble.api.attachments.create` | `destructive` | Attach a file up to 10 MiB to a shot. Dribbble processes the attachment asynchronously. |
| `attachments.delete` | `dribbble.api.attachments.delete` | `destructive` | Delete an attachment from a shot. |
| `jobs.create` | `dribbble.api.jobs.create` | `destructive` | Create a Dribbble job with a partner token. Setting active publishes the listing immediately. |
| `jobs.get` | `dribbble.api.jobs.get` | `read` | Get one job listing. This endpoint requires a Dribbble partner token. |
| `jobs.update` | `dribbble.api.jobs.update` | `destructive` | Edit a partner job listing. Changing active can publish or remove it from search. |
| `projects.create` | `dribbble.api.projects.create` | `write` | Create a portfolio project. |
| `projects.delete` | `dribbble.api.projects.delete` | `destructive` | Delete a portfolio project. |
| `projects.list` | `dribbble.api.projects.list` | `read` | Page through the authenticated user’s projects. |
| `projects.update` | `dribbble.api.projects.update` | `write` | Update a project’s name or description. |
| `shots.create` | `dribbble.api.shots.create` | `destructive` | Upload and publish a shot, or schedule its publication. Use a GIF, JPG, or PNG at 400 by 300 or 800 by 600 pixels, up to 8 MiB. Poll shots.get with the returned shotId after the upload is accepted. |
| `shots.delete` | `dribbble.api.shots.delete` | `destructive` | Permanently delete a shot. |
| `shots.get` | `dribbble.api.shots.get` | `read` | Fetch a shot owned by the currently authenticated user, including its attachments and publishing details. Someone else’s shot answers 404, even a public one. |
| `shots.list` | `dribbble.api.shots.list` | `read` | Page through the authenticated user’s own shots. Dribbble’s API has no search and can’t read other people’s shots: to find those, search the web for pages on dribbble.com. |
| `shots.update` | `dribbble.api.shots.update` | `destructive` | Edit a shot. Sending tags replaces the existing tag set. Send an empty team_id to remove the team association. |
| `users.getCurrent` | `dribbble.api.users.getCurrent` | `read` | Read the currently authenticated user, their teams, and whether they can publish shots. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dribbble

## License

Apache-2.0
