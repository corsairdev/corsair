# @corsair-dev/orshot

Render designs and manage Orshot templates, assets, and workflows.

## Install

```bash
pnpm add @corsair-dev/orshot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aiPresets.list` | `orshot.api.aiPresets.list` | `read` | The role and look presets for AI video, with preview clips, plus the current AI credit rate card. |
| `aiVideos.create` | `orshot.api.aiVideos.create` | `destructive` | Generate a short clip from a prompt, animate an image, or make a photo speak. This operation can use workspace credits. |
| `aiVideos.estimate` | `orshot.api.aiVideos.estimate` | `write` | Send the same body as Generate an AI Video and get the credits it would cost, without generating anything. |
| `approvalActivity.list` | `orshot.api.approvalActivity.list` | `read` | The audit history: who added, moved, approved or commented, when, and through which channel or agent. |
| `approvalDecisions.approve` | `orshot.api.approvalDecisions.approve` | `destructive` | Approves a template in its current review stage. |
| `approvalDecisions.bulkApprove` | `orshot.api.approvalDecisions.bulkApprove` | `destructive` | Approves up to 100 templates at once, each with the reviewedVersion the person looked at. |
| `approvalDecisions.requestChanges` | `orshot.api.approvalDecisions.requestChanges` | `destructive` | Sends a template back with changes requested, from its current review stage. |
| `approvalDecisions.revoke` | `orshot.api.approvalDecisions.revoke` | `destructive` | Withdraws the signed-in person's own approval of a template in the current round. |
| `approvalFlows.archive` | `orshot.api.approvalFlows.archive` | `destructive` | Archives an approval flow: it disappears from the sidebar, its templates stop being gated by it, and its slug can be reused. |
| `approvalFlows.create` | `orshot.api.approvalFlows.create` | `destructive` | Creates an approval flow with the stages you list, in order. |
| `approvalFlows.createFromPreset` | `orshot.api.approvalFlows.createFromPreset` | `destructive` | Creates an approval flow from a ready-made preset (simple, brand-legal, agency-client, marketing; see list presets). |
| `approvalFlows.duplicate` | `orshot.api.approvalFlows.duplicate` | `destructive` | Copies an approval flow's structure (stages, rules, and approvers matched by email) into another workspace you manage. |
| `approvalFlows.get` | `orshot.api.approvalFlows.get` | `read` | Returns one approval flow with its stages in board order, each stage's rules and how many templates sit in it. |
| `approvalFlows.list` | `orshot.api.approvalFlows.list` | `read` | Lists the workspace's approval flows (for example Brand, Legal) in sidebar order, without stages. |
| `approvalFlows.update` | `orshot.api.approvalFlows.update` | `destructive` | Changes an approval flow's name, description, colour, whether it blocks API renders, or its settings (how templates enter). |
| `approvalInbox.get` | `orshot.api.approvalInbox.get` | `read` | Lists what needs the signed-in person: templates waiting on their approval (default), comments that mention them, or everything. |
| `approvalItems.add` | `orshot.api.approvalItems.add` | `destructive` | Puts a template into an approval flow at its entry stage (or the stage you name). |
| `approvalItems.bulkAdd` | `orshot.api.approvalItems.bulkAdd` | `destructive` | Adds up to 200 templates to an approval flow in one call. |
| `approvalItems.bulkMove` | `orshot.api.approvalItems.bulkMove` | `destructive` | Moves up to 200 templates to one stage, with the same comment rules as a single move. |
| `approvalItems.finishEdit` | `orshot.api.approvalItems.finishEdit` | `destructive` | Ends an edit started with start editing an approved template. |
| `approvalItems.list` | `orshot.api.approvalItems.list` | `read` | Lists templates in an approval flow, one board column at a time when stage is given (50 per page, follow nextCursor). |
| `approvalItems.move` | `orshot.api.approvalItems.move` | `destructive` | Moves a template to another stage, for example "Submit for review" into a review stage. |
| `approvalItems.remove` | `orshot.api.approvalItems.remove` | `destructive` | Takes a template out of an approval flow. |
| `approvalItems.startEdit` | `orshot.api.approvalItems.startEdit` | `destructive` | Starts editing a template that is ready for automation, once the person picks what happens after the edit. |
| `approvalPeople.list` | `orshot.api.approvalPeople.list` | `read` | Lists the people you can @mention in a comment or an approval note: the workspace team and reviewers, sorted by name. |
| `approvalPermissions.get` | `orshot.api.approvalPermissions.get` | `read` | Lists who may manage, approve, review, contribute to or watch an approval flow, per flow or per stage. |
| `approvalPermissions.set` | `orshot.api.approvalPermissions.set` | `destructive` | Replaces the full list of grants on an approval flow. |
| `approvalPresets.list` | `orshot.api.approvalPresets.list` | `read` | Lists ready-made approval flow structures (simple, brand-legal, agency-client, marketing) with their stages. |
| `approvalStages.archive` | `orshot.api.approvalStages.archive` | `destructive` | Archives a stage. |
| `approvalStages.create` | `orshot.api.approvalStages.create` | `destructive` | Adds a stage to an approval flow. |
| `approvalStages.list` | `orshot.api.approvalStages.list` | `read` | Lists an approval flow's stages in board order with their rules and template counts. |
| `approvalStages.reorder` | `orshot.api.approvalStages.reorder` | `destructive` | Sets the board order of an approval flow's stages. |
| `approvalStages.update` | `orshot.api.approvalStages.update` | `destructive` | Renames a stage or changes its color (null for none), category or rules (partial rules are merged). |
| `brandAssets.search` | `orshot.api.brandAssets.search` | `read` | Search across all brand asset types (images, colors, fonts, videos, audio) in your workspace. |
| `brandAudio.create` | `orshot.api.brandAudio.create` | `destructive` | Learn how to upload brand audio to your workspace. |
| `brandAudio.delete` | `orshot.api.brandAudio.delete` | `destructive` | Learn how to delete a brand audio file from your workspace. |
| `brandAudio.list` | `orshot.api.brandAudio.list` | `read` | Learn how to retrieve brand audio from your workspace. |
| `brandAudio.update` | `orshot.api.brandAudio.update` | `destructive` | Learn how to update tags on a brand audio file. |
| `brandColors.create` | `orshot.api.brandColors.create` | `write` | Learn how to save brand colors to your workspace. |
| `brandColors.delete` | `orshot.api.brandColors.delete` | `destructive` | Learn how to delete a saved brand color from your workspace. |
| `brandColors.list` | `orshot.api.brandColors.list` | `read` | Learn how to retrieve saved brand colors from your workspace. |
| `brandColors.update` | `orshot.api.brandColors.update` | `write` | Learn how to update tags on a saved brand color. |
| `brandFonts.create` | `orshot.api.brandFonts.create` | `destructive` | Learn how to upload custom fonts to your workspace. |
| `brandFonts.delete` | `orshot.api.brandFonts.delete` | `destructive` | Learn how to delete a custom font from your workspace. |
| `brandFonts.list` | `orshot.api.brandFonts.list` | `read` | Learn how to retrieve custom fonts from your workspace. |
| `brandFonts.update` | `orshot.api.brandFonts.update` | `destructive` | Learn how to update tags on a custom font. |
| `brandImages.create` | `orshot.api.brandImages.create` | `destructive` | Learn how to upload brand assets to your workspace. |
| `brandImages.delete` | `orshot.api.brandImages.delete` | `destructive` | Learn how to delete brand assets from your workspace. |
| `brandImages.list` | `orshot.api.brandImages.list` | `read` | Learn how to retrieve brand assets from your workspace. |
| `brandImages.update` | `orshot.api.brandImages.update` | `write` | Learn how to update tags on a brand asset image. |
| `brandVideos.create` | `orshot.api.brandVideos.create` | `destructive` | Learn how to upload brand videos to your workspace. |
| `brandVideos.delete` | `orshot.api.brandVideos.delete` | `destructive` | Learn how to delete a brand video from your workspace. |
| `brandVideos.list` | `orshot.api.brandVideos.list` | `read` | Learn how to retrieve brand videos from your workspace. |
| `brandVideos.update` | `orshot.api.brandVideos.update` | `destructive` | Learn how to update tags on a brand video. |
| `comments.create` | `orshot.api.comments.create` | `destructive` | Adds a comment or a reply (parentId) to a template, optionally pinned to a page or element. |
| `comments.delete` | `orshot.api.comments.delete` | `destructive` | Deletes your own comment. |
| `comments.list` | `orshot.api.comments.list` | `read` | Lists comment threads on a template, oldest first, with replies and resolved state. |
| `comments.resolve` | `orshot.api.comments.resolve` | `destructive` | Marks a comment thread resolved, or reopens it with resolved: false. |
| `comments.update` | `orshot.api.comments.update` | `destructive` | Edits the text of a comment the signed-in person wrote. |
| `community.countOpen` | `orshot.api.community.countOpen` | `read` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `community.delete` | `orshot.api.community.delete` | `destructive` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `community.get` | `orshot.api.community.get` | `read` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `community.list` | `orshot.api.community.list` | `read` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `community.moderate` | `orshot.api.community.moderate` | `destructive` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `community.privateReply` | `orshot.api.community.privateReply` | `destructive` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `community.reply` | `orshot.api.community.reply` | `destructive` | List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts. |
| `connectSessions.cancel` | `orshot.api.connectSessions.cancel` | `destructive` | Stop a connect link from working  Available only to Enterprise-plan workspaces and first-party clients. |
| `connectSessions.get` | `orshot.api.connectSessions.get` | `read` | Read the status and outcome of a connect link  Available only to Enterprise-plan workspaces and first-party clients. |
| `conversations.get` | `orshot.api.conversations.get` | `read` | Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram. |
| `conversations.list` | `orshot.api.conversations.list` | `read` | Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram. |
| `conversations.markDoneOrRead` | `orshot.api.conversations.markDoneOrRead` | `destructive` | Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram. |
| `folders.create` | `orshot.api.folders.create` | `write` | Create a new template folder in your workspace. |
| `folders.delete` | `orshot.api.folders.delete` | `destructive` | Delete a template folder from your workspace. |
| `folders.list` | `orshot.api.folders.list` | `read` | List all template folders in your workspace. |
| `folders.update` | `orshot.api.folders.update` | `write` | Rename a template folder in your workspace. |
| `messages.list` | `orshot.api.messages.list` | `read` | Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram. |
| `messages.send` | `orshot.api.messages.send` | `destructive` | Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram. |
| `notificationPreferences.get` | `orshot.api.notificationPreferences.get` | `read` | Returns how the signed-in person is notified per channel (instant, daily digest, off) and their time zone for the digest. |
| `notificationPreferences.set` | `orshot.api.notificationPreferences.set` | `destructive` | Changes how the signed-in person gets approval emails: instant, daily digest or off, optionally per workspace and event kind. |
| `notifications.archive` | `orshot.api.notifications.archive` | `destructive` | Archives the signed-in person's notifications by id so they leave the inbox. |
| `notifications.list` | `orshot.api.notifications.list` | `read` | Lists the signed-in person's in-app notifications, newest first, across the workspaces this connection can reach. |
| `notifications.read` | `orshot.api.notifications.read` | `destructive` | Marks notifications read by id, or all of them with all: true. |
| `profile.get` | `orshot.api.profile.get` | `read` | Retrieve your profile and workspace details using your API key or OAuth token. |
| `profile.update` | `orshot.api.profile.update` | `write` | Update the profile name, work role and work URL using your API key or OAuth token. |
| `renderJobs.cancel` | `orshot.api.renderJobs.cancel` | `destructive` | Cancel an async render job that has not started yet. This operation can use workspace credits. |
| `renderJobs.get` | `orshot.api.renderJobs.get` | `read` | Poll a single async render job by id until it finalizes, then read its result or its actionable error. |
| `renderJobs.list` | `orshot.api.renderJobs.list` | `read` | List your workspace's async render jobs, newest first, with optional status filter and cursor pagination. |
| `renders.create` | `orshot.api.renders.create` | `destructive` | Render any template you've designed in Orshot Studio by making a POST request — as an image, PDF, or video, at any size, and optionally publish it. This operation can use workspace credits. |
| `renders.createFromUtility` | `orshot.api.renders.createFromUtility` | `destructive` | Learn how you can make a POST request to render from a template. This operation can use workspace credits. |
| `socialAccounts.disconnect` | `orshot.api.socialAccounts.disconnect` | `destructive` | Remove a connected social account from your workspace. |
| `socialAccounts.list` | `orshot.api.socialAccounts.list` | `read` | Retrieve connected social accounts for your workspace. |
| `socialAnalytics.accounts` | `orshot.api.socialAnalytics.accounts` | `read` | Follower counts, growth and daily follower history per connected account. |
| `socialAnalytics.daily` | `orshot.api.socialAnalytics.daily` | `read` | Day-by-day metrics across your accounts, with a per-platform breakdown. |
| `socialAnalytics.insights` | `orshot.api.socialAnalytics.insights` | `read` | Best time to post, posting frequency and engagement decay, computed from your own history. |
| `socialAnalytics.list` | `orshot.api.socialAnalytics.list` | `read` | Cross-account analytics for your social posts. |
| `socialAnalytics.post` | `orshot.api.socialAnalytics.post` | `read` | One post's full metrics plus its day-by-day timeline. |
| `socialPosts.discard` | `orshot.api.socialPosts.discard` | `destructive` | Delete a draft or cancel a scheduled post. |
| `socialPosts.get` | `orshot.api.socialPosts.get` | `read` | Read one social post, including per-account status and live post URLs. |
| `socialPosts.list` | `orshot.api.socialPosts.list` | `read` | List the social posts in your workspace, newest first. |
| `socialPosts.publish` | `orshot.api.socialPosts.publish` | `destructive` | Send a draft or scheduled post to its platforms now. |
| `socialPosts.publishNow` | `orshot.api.socialPosts.publishNow` | `destructive` | Publish images or videos directly to connected social accounts. |
| `socialPosts.update` | `orshot.api.socialPosts.update` | `destructive` | Change a draft or scheduled post before it goes out. |
| `templateApprovals.get` | `orshot.api.templateApprovals.get` | `read` | Tells you where a template stands: which approval flows it is in, its stage in each and who it waits on. |
| `templates.bulkCreate` | `orshot.api.templates.bulkCreate` | `destructive` | Create up to 50 studio templates in one JSON request  Available only to Enterprise-plan workspaces and first-party clients. |
| `templates.create` | `orshot.api.templates.create` | `destructive` | Create a single studio template programmatically via API  Available only to Enterprise-plan workspaces and first-party clients. |
| `templates.delete` | `orshot.api.templates.delete` | `destructive` | Learn how to delete a studio template from your workspace. |
| `templates.duplicate` | `orshot.api.templates.duplicate` | `write` | Duplicate a studio template to create a new one  Available only to Enterprise-plan workspaces and first-party clients. |
| `templates.generateVariants` | `orshot.api.templates.generateVariants` | `destructive` | Generate multiple size variants of a template using AI  Available only to Enterprise-plan workspaces and first-party clients. This operation can use workspace credits. |
| `templates.get` | `orshot.api.templates.get` | `read` | Retrieve a specific studio template by ID. |
| `templates.importCanva` | `orshot.api.templates.importCanva` | `destructive` | Turn a public Canva share link into a studio template with one API call. |
| `templates.list` | `orshot.api.templates.list` | `read` | Retrieve studio templates from your workspace with pagination. |
| `templates.move` | `orshot.api.templates.move` | `write` | Move a studio template into a folder, or out of its current folder. |
| `templates.update` | `orshot.api.templates.update` | `destructive` | Update template metadata, dimensions or complete page structure  Available only to Enterprise-plan workspaces and first-party clients. |
| `templates.updateLayers` | `orshot.api.templates.updateLayers` | `destructive` | Add, duplicate, replace, edit, delete or restack layers on a template's pages, including saved animation timing  Available only to Enterprise-plan workspaces and first-party clients. |
| `templates.updateModifications` | `orshot.api.templates.updateModifications` | `destructive` | Update text, images, videos, styles and spoken narration in template layers  Available only to Enterprise-plan workspaces and first-party clients. |
| `templates.updatePages` | `orshot.api.templates.updatePages` | `destructive` | Add, duplicate, replace, edit, delete or reorder pages of a template without re-sending the whole design  Available only to Enterprise-plan workspaces and first-party clients. |
| `templateSharing.get` | `orshot.api.templateSharing.get` | `read` | Get the public sharing state, links and stats for a studio template. |
| `templateSharing.post` | `orshot.api.templateSharing.post` | `write` | Enable or disable public sharing and duplication for a studio template. |
| `templateWatchers.set` | `orshot.api.templateWatchers.set` | `destructive` | Follows a template (get its notifications), mutes it, or clears the choice with none. |
| `versions.create` | `orshot.api.versions.create` | `write` | Keep the template as it is now under a name. |
| `versions.delete` | `orshot.api.versions.delete` | `destructive` | Remove one version from a template's timeline  Available only to Enterprise-plan workspaces and first-party clients. |
| `versions.duplicate` | `orshot.api.versions.duplicate` | `destructive` | Create a new template from an earlier version without touching the live template  Available only to Enterprise-plan workspaces and first-party clients. |
| `versions.get` | `orshot.api.versions.get` | `read` | One version of a studio template, optionally with its full design  Available only to Enterprise-plan workspaces and first-party clients. |
| `versions.list` | `orshot.api.versions.list` | `read` | The version timeline of a studio template, with what each version changed and whether your plan can restore it  Available only to Enterprise-plan workspaces and first-party clients. |
| `versions.restore` | `orshot.api.versions.restore` | `destructive` | Put an earlier design back on the template as a new step on its timeline  Available only to Enterprise-plan workspaces and first-party clients. |
| `versions.update` | `orshot.api.versions.update` | `write` | Give a version a name, or rename a named version  Available only to Enterprise-plan workspaces and first-party clients. |
| `webhookEndpoints.create` | `orshot.api.webhookEndpoints.create` | `destructive` | Subscribe an HTTPS endpoint to Orshot workspace events. |
| `webhookEndpoints.delete` | `orshot.api.webhookEndpoints.delete` | `destructive` | Delete a workspace webhook endpoint. |
| `webhookEndpoints.get` | `orshot.api.webhookEndpoints.get` | `read` | Get the configuration of one workspace webhook endpoint. |
| `webhookEndpoints.list` | `orshot.api.webhookEndpoints.list` | `read` | List workspace webhook endpoints. |
| `webhookEndpoints.listDeliveries` | `orshot.api.webhookEndpoints.listDeliveries` | `read` | List recent delivery outcomes. |
| `webhookEndpoints.sendTest` | `orshot.api.webhookEndpoints.sendTest` | `destructive` | Send a webhook.test event to the endpoint immediately. |
| `webhookEndpoints.update` | `orshot.api.webhookEndpoints.update` | `destructive` | Change webhook delivery settings or rotate its signing secret. |
| `workflowRuns.create` | `orshot.api.workflowRuns.create` | `destructive` | Trigger a workflow run manually  Available only to Enterprise-plan workspaces and first-party clients. This operation can use workspace credits. |
| `workflowRuns.get` | `orshot.api.workflowRuns.get` | `read` | Get one run's step-by-step detail to see which step failed and why  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflowRuns.list` | `orshot.api.workflowRuns.list` | `read` | List recent runs of a workflow with their results  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflows.create` | `orshot.api.workflows.create` | `destructive` | Create a workflow programmatically  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflows.delete` | `orshot.api.workflows.delete` | `destructive` | Delete a workflow from your workspace  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflows.get` | `orshot.api.workflows.get` | `read` | Get a single workflow with its full steps  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflows.list` | `orshot.api.workflows.list` | `read` | List all workflows in your workspace  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflows.update` | `orshot.api.workflows.update` | `destructive` | Update a workflow's steps, status or details  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflowSharing.get` | `orshot.api.workflowSharing.get` | `read` | Get the public sharing state and links for a workflow  Available only to Enterprise-plan workspaces and first-party clients. |
| `workflowSharing.post` | `orshot.api.workflowSharing.post` | `destructive` | Enable or disable public sharing for a workflow  Available only to Enterprise-plan workspaces and first-party clients. |
| `workspace.get` | `orshot.api.workspace.get` | `read` | Retrieve the active workspace's details. |
| `workspace.update` | `orshot.api.workspace.update` | `destructive` | Rename the workspace or change its slug. |
| `workspaceGroupMembers.add` | `orshot.api.workspaceGroupMembers.add` | `destructive` | Adds workspace members to a group by user id. |
| `workspaceGroupMembers.remove` | `orshot.api.workspaceGroupMembers.remove` | `destructive` | Removes people from a group. |
| `workspaceGroups.archive` | `orshot.api.workspaceGroups.archive` | `destructive` | Archives a group; its approval grants stop applying. |
| `workspaceGroups.create` | `orshot.api.workspaceGroups.create` | `destructive` | Creates an empty group of workspace members. |
| `workspaceGroups.get` | `orshot.api.workspaceGroups.get` | `read` | Returns one group of workspace members (for example Legal) with everyone in it, by the group's id or slug. |
| `workspaceGroups.list` | `orshot.api.workspaceGroups.list` | `read` | Lists the workspace's groups of members (for example Legal), used as approvers. |
| `workspaceGroups.update` | `orshot.api.workspaceGroups.update` | `destructive` | Renames a group of workspace members. |
| `workspaceLogs.list` | `orshot.api.workspaceLogs.list` | `read` | Retrieve a paginated, trimmed list of render and API logs for your workspace. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/orshot

## License

Apache-2.0
