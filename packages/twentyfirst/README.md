# @corsair-dev/twentyfirst

21st.dev component registry plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/twentyfirst
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `twentyfirst.api.account.get` | `read` | Get the caller’s identity, plan, and remaining request quota. |
| `account.getRegistry` | `twentyfirst.api.account.getRegistry` | `read` | Get the caller's identity for registry/CLI context (includes team slug) |
| `components.getInstallPackage` | `twentyfirst.api.components.getInstallPackage` | `read` | Retrieve component source files and dependency metadata. |
| `components.publish` | `twentyfirst.api.components.publish` | `destructive` | Publish a new component, or update an existing one. 21st builds it in a sandbox and answers when the build is done (30 publishes per hour). |
| `components.search` | `twentyfirst.api.components.search` | `read` | Search the 21st component catalog or your team library. |
| `components.submitReview` | `twentyfirst.api.components.submitReview` | `destructive` | Move a component through catalog review |
| `components.unpublish` | `twentyfirst.api.components.unpublish` | `destructive` | Unpublish a component: 21st sets it to private. It is not hard-deleted. |
| `components.update` | `twentyfirst.api.components.update` | `destructive` | Update an owned component's visibility, description, or tags |
| `drafts.create` | `twentyfirst.api.drafts.create` | `destructive` | Create a new draft (spawns a sandbox) |
| `drafts.createRevision` | `twentyfirst.api.drafts.createRevision` | `destructive` | Check out a published component into an editable draft |
| `drafts.delete` | `twentyfirst.api.drafts.delete` | `destructive` | Delete a draft |
| `drafts.get` | `twentyfirst.api.drafts.get` | `read` | Poll a draft's status |
| `drafts.getReview` | `twentyfirst.api.drafts.getReview` | `read` | Get review context for a draft |
| `drafts.listWorkspaces` | `twentyfirst.api.drafts.listWorkspaces` | `read` | List the caller's published components and in-progress drafts together |
| `drafts.publish` | `twentyfirst.api.drafts.publish` | `destructive` | Publish a draft as a real component |
| `drafts.requestReview` | `twentyfirst.api.drafts.requestReview` | `destructive` | Trigger generated cover/video capture for a draft |
| `drafts.updateSource` | `twentyfirst.api.drafts.updateSource` | `write` | Push updated source into an existing draft |
| `libraries.create` | `twentyfirst.api.libraries.create` | `write` | Create a new library |
| `libraries.get` | `twentyfirst.api.libraries.get` | `read` | Get one manageable library |
| `libraries.list` | `twentyfirst.api.libraries.list` | `read` | List every library (personal and team) the caller can manage |
| `libraries.update` | `twentyfirst.api.libraries.update` | `write` | Edit a library's identity/branding |
| `profile.get` | `twentyfirst.api.profile.get` | `read` | Get the caller's own bento profile board |
| `profile.replaceBento` | `twentyfirst.api.profile.replaceBento` | `destructive` | Replace the caller's public bento profile board, clear it, or turn it on or off. The old board is not kept. |
| `profile.uploadMedia` | `twentyfirst.api.profile.uploadMedia` | `write` | Upload an image for use in an `image` bento block |
| `teams.createInviteLink` | `twentyfirst.api.teams.createInviteLink` | `write` | Create the team's invite link if it doesn't exist yet |
| `teams.getInviteLink` | `twentyfirst.api.teams.getInviteLink` | `read` | Get the team's invite link. Needs a team API key; a personal key gets 403 no_team. |
| `teams.rotateInviteLink` | `twentyfirst.api.teams.rotateInviteLink` | `destructive` | Rotate the team's invite link so the old link stops working (team owner only). |
| `templates.delete` | `twentyfirst.api.templates.delete` | `destructive` | Delete an owned template |
| `templates.publish` | `twentyfirst.api.templates.publish` | `destructive` | Publish a new template listing |
| `templates.update` | `twentyfirst.api.templates.update` | `write` | Edit a template listing |
| `themes.publish` | `twentyfirst.api.themes.publish` | `destructive` | Publish a community theme |
| `themes.unpublish` | `twentyfirst.api.themes.unpublish` | `destructive` | Unpublish an owned theme |
| `themes.update` | `twentyfirst.api.themes.update` | `destructive` | Rename, retag, or change visibility of an owned theme |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/twentyfirst

## License

Apache-2.0
