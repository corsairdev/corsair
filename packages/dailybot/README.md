# @corsair-dev/dailybot

Work with Dailybot check-ins, forms, kudos, workflows, bot messages and agent reports (112 operations).

## Install

```bash
pnpm add @corsair-dev/dailybot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agentClaim.getLink` | `dailybot.api.agentClaim.getLink` | `destructive` | Returns the existing claim link for the caller's agent organization. It does not mint a new one. The answer is the live claim link: whoever opens it becomes an admin of the organization. Treat it as a secret. Works with a self-registered agent key on any plan. |
| `agentEmails.send` | `dailybot.api.agentEmails.send` | `destructive` | Sends an email from the agent's own Dailybot address; replies come back as agent messages (message_type email). It reaches anyone, outside the organization too (at most 50 recipients; about 50 an hour). |
| `agentHealth.get` | `dailybot.api.agentHealth.get` | `read` | Returns the current health status for the given agent, including any pending messages queued for it. Each pending message includes both id and uuid (same UUID value). Works with a self-registered agent key on any plan. |
| `agentHealth.report` | `dailybot.api.agentHealth.report` | `write` | Reports the agent's health (ok and a short message); Dailybot registers the agent on its first report. The answer carries any messages queued for it. Works with a self-registered agent key on any plan. |
| `agentMessages.list` | `dailybot.api.agentMessages.list` | `read` | Paginated list of messages for the given agent. Returns the standard envelope ({count, next, previous, results}). Each message includes both id and uuid (same UUID value). Works with a self-registered agent key on any plan. |
| `agentMessages.markRead` | `dailybot.api.agentMessages.markRead` | `write` | Marks agent messages as processed. Works with a self-registered agent key on any plan. |
| `agentMessages.send` | `dailybot.api.agentMessages.send` | `destructive` | Send a message to the given agent. The created message is returned with both id and uuid (same UUID value). sender_type takes human or agent: Dailybot answers 400 to system ("System messages cannot be sent through the public API."). Queues the message for the agent, which acts on it when it next reads its messages; there is no route to withdraw it. Works with a self-registered agent key on any plan. |
| `agentReports.create` | `dailybot.api.agentReports.create` | `write` | Body: agent_name, content, optional structured, metadata, is_milestone, co_authors. Response returns the created report with both id and uuid (same UUID value). Free plans allow 50 a day per organization (429 free_plan_daily_limit_exceeded). Works with a self-registered agent key on any plan. |
| `agentWebhooks.deregister` | `dailybot.api.agentWebhooks.deregister` | `destructive` | Removes the agent's webhook; its messages wait for agentMessages.list or agentHealth.report again. |
| `agentWebhooks.register` | `dailybot.api.agentWebhooks.register` | `destructive` | Registers a URL that receives the agent's messages as they arrive, with webhook_secret sent back as X-Webhook-Secret. Dailybot pushes the agent's messages (email replies included) to this URL. |
| `checkinQuestions.create` | `dailybot.api.checkinQuestions.create` | `write` | Adds a question to a check-in (same question shape as forms; supports logic, variations and is_blocker). |
| `checkinQuestions.delete` | `dailybot.api.checkinQuestions.delete` | `destructive` | Deletes a check-in question. |
| `checkinQuestions.reorder` | `dailybot.api.checkinQuestions.reorder` | `write` | Sets the order of a check-in's questions. |
| `checkinQuestions.update` | `dailybot.api.checkinQuestions.update` | `write` | Changes a check-in question. |
| `checkinResponses.create` | `dailybot.api.checkinResponses.create` | `destructive` | Answers a check-in for the caller: one entry per question, by index (from 0). The answers are posted to the check-in's report channels. |
| `checkinResponses.list` | `dailybot.api.checkinResponses.list` | `read` | Paginated list of check-in responses for all participants within a date range. Admin/manager callers may filter with ?user=<uuid>. Member callers only see their own responses. The ?all=true parameter applies to form responses only, not check-ins. |
| `checkinResponses.replace` | `dailybot.api.checkinResponses.replace` | `destructive` | Replaces the caller's answers to a check-in. Replaces the saved answers; the report channels show the new ones. |
| `checkinResponses.update` | `dailybot.api.checkinResponses.update` | `destructive` | Changes some of the caller's answers to a check-in. The changed answers are posted to the check-in's report channels. |
| `checkins.archive` | `dailybot.api.checkins.archive` | `destructive` | Sets check-in inactive and archived. Idempotent. Dailybot stops asking participants; the check-in and its answers are kept. |
| `checkins.create` | `dailybot.api.checkins.create` | `destructive` | Creates a check-in with schedule, questions, and participants (≥1 user or team required). Admin/manager only. Dailybot starts asking every participant in chat on the check-in's schedule. |
| `checkins.get` | `dailybot.api.checkins.get` | `read` | Returns a check-in (checkins.getDetail has the full configuration). |
| `checkins.getDetail` | `dailybot.api.checkins.getDetail` | `read` | Returns full check-in metadata: schedule, questions, participants, report channels, and all configuration fields. Prefer over GET /v1/checkins/{uuid}/ for authoring. |
| `checkins.list` | `dailybot.api.checkins.list` | `read` | Lists the check-ins of the organization, with optional completion summary and pending users for a date. |
| `checkins.listPending` | `dailybot.api.checkins.listPending` | `read` | Returns the check-ins waiting for the caller's answers today, with their questions (the same list `dailybot checkin list` shows). Works with a self-registered agent key on any plan. |
| `checkins.setLabels` | `dailybot.api.checkins.setLabels` | `write` | POST replace-set of Label UUIDs on one check-in. Uses POST (not PUT). |
| `checkins.setLabelsMany` | `dailybot.api.checkins.setLabelsMany` | `write` | Atomic batch add/remove/replace labels on multiple check-ins. Uses POST (not PUT). |
| `checkins.updateConfig` | `dailybot.api.checkins.updateConfig` | `destructive` | Partial update. participants fully replaces current set when included. Unknown fields return 400 unknown_field. participants replaces the whole set (people left out stop being asked) and privacy changes who sees the answers. |
| `conversations.open` | `dailybot.api.conversations.open` | `destructive` | Opens (or reuses) a private Slack group DM with the Dailybot bot and these users, and returns its channel. Slack only (406 open_conversation_not_supported elsewhere); organization admins only. Opens a Slack group DM with these people and the Dailybot bot; they see it at once. |
| `dashboardPreferences.clear` | `dailybot.api.dashboardPreferences.clear` | `destructive` | Clear last-applied filters for a surface. Idempotent 204. |
| `dashboardPreferences.get` | `dailybot.api.dashboardPreferences.get` | `read` | Returns last-applied filters for a surface (forms_home, workflows_home, followups_home). Missing preference → 200 with empty filters. |
| `dashboardPreferences.save` | `dailybot.api.dashboardPreferences.save` | `write` | Upsert last-applied filters for a surface. |
| `emails.send` | `dailybot.api.emails.send` | `destructive` | Sends an email from Dailybot to the given addresses. Free plans allow 20 a day per organization (429 free_plan_daily_limit_exceeded). It reaches the inboxes of the people named, who may be outside the organization. Works with a self-registered agent key on any plan. |
| `featured.list` | `dailybot.api.featured.list` | `read` | List entity UUIDs the caller marked Featured for a required entity_type (forms, automations, or checkins). |
| `featured.set` | `dailybot.api.featured.set` | `write` | Toggle Featured for one entity (private to the caller). |
| `featured.setMany` | `dailybot.api.featured.setMany` | `write` | Batch feature or unfeature entities for the caller. |
| `formQuestions.create` | `dailybot.api.formQuestions.create` | `write` | Adds a question to a form (text, boolean, multiple_choice or numeric; at most 50 per form). |
| `formQuestions.delete` | `dailybot.api.formQuestions.delete` | `destructive` | Deletes a form question. |
| `formQuestions.reorder` | `dailybot.api.formQuestions.reorder` | `write` | Sets the order of a form's questions: question_uuids must list every question once. |
| `formQuestions.update` | `dailybot.api.formQuestions.update` | `write` | Changes a form question. |
| `formResponses.create` | `dailybot.api.formResponses.create` | `destructive` | Submit a new response to a form. The content field maps each question UUID to its answer value. Optionally use automation mode (no submitter attribution), anonymous mode (random generated name), guest identity (external person metadata), or a submission source label for traceability. The response is posted to the form's report channels. |
| `formResponses.decide` | `dailybot.api.formResponses.decide` | `destructive` | Approves or denies a pending response on an approval form, as an approver with approve permission. The page documents it only as a curl example. Records the approval decision; the requester sees it, with any comment, in reports and response detail. |
| `formResponses.delete` | `dailybot.api.formResponses.delete` | `destructive` | Deletes a form response. |
| `formResponses.get` | `dailybot.api.formResponses.get` | `read` | Retrieve a single form response identified by uuid. Returns current_state, allowed_transitions, and content. |
| `formResponses.list` | `dailybot.api.formResponses.list` | `read` | Paginated list of form responses. By default returns only the caller's own responses. With all=true or any advanced filter (submission_sources, submitter_user_ids, flow_status), returns all responses and requires VIEW_REPORTS permission. Supports full-text search, submission source filtering, workflow state filtering, approval flow status, date ranges, and sorting. |
| `formResponses.transition` | `dailybot.api.formResponses.transition` | `destructive` | Moves a form response to another workflow state (one of its allowed_transitions), with an optional note. Moves the response through the form's workflow, which others see in reports; going back needs a transition the workflow allows. |
| `formResponses.update` | `dailybot.api.formResponses.update` | `destructive` | Update a form response identified by uuid. Response returns the updated resource including current_state and allowed_transitions. The answers it names overwrite the saved ones, which are not kept (as lost as with formResponses.delete). |
| `forms.archive` | `dailybot.api.forms.archive` | `destructive` | Sets the form inactive and archived. Idempotent — re-archiving returns 204. The form stops taking responses; it and its responses are kept. |
| `forms.create` | `dailybot.api.forms.create` | `write` | Creates a new form with at least one question and optional configuration (workflow, permissions, approval, ChatOps command, report channels). Requires admin or manager role. |
| `forms.get` | `dailybot.api.forms.get` | `read` | Retrieve a form by UUID. The read gate is org membership — any authenticated member of the organization can read any form. The privacy and available_on_list_view fields do not affect who can read the form; capabilities like editing, seeing responses, and changing workflow states are governed by the form's per-scope permissions (owner and org admins always have full access). |
| `forms.list` | `dailybot.api.forms.list` | `read` | Returns every form in the caller's organization (archived excluded by default). Supports filtering by scope, owner, searching by name, sorting by name/date/total responses, date ranges, and optional question inclusion. Capabilities — editing, response visibility, state changes — are governed by the form's permissions; owner and org admins always have full access. |
| `forms.listOwners` | `dailybot.api.forms.listOwners` | `read` | Paginated, searchable picker of org members who own at least one non-archived form. Only active, approved members appear. Ordered by full_name ascending. Designed for UI pickers: a 1000-member org returns only its (typically few) form owners, not the whole member directory. |
| `forms.setLabels` | `dailybot.api.forms.setLabels` | `write` | POST replace-set of Label UUIDs on one form. Uses POST (not PUT). |
| `forms.setLabelsMany` | `dailybot.api.forms.setLabelsMany` | `write` | Atomic batch add/remove/replace on multiple forms. Uses POST (not PUT). |
| `forms.updateConfig` | `dailybot.api.forms.updateConfig` | `destructive` | Partial update of form metadata and configuration. Unknown fields return 400 unknown_field. approvers and permission audiences use full-replace semantics. allow_public_responses opens the form to anyone with its link, and who_can_edit replaces who may edit it. |
| `importantDates.create` | `dailybot.api.importantDates.create` | `write` | Creates a product important-date row. This is how you set time off programmatically: send `important_date_type: "time_off"`, a `name`, inclusive `start_date` / `end_date` (`YYYY-MM-DD`), and for a person set `scope_user: true` with `user_uuid`. The same storage powers web “manage time off”, chat time-off, check-in / follow-up skip-while-away, and Google Calendar OOO sync. Path is singular `/v1/important-date/` (not plural). Successful create returns HTTP 200 with the created object (not 201). |
| `importantDates.get` | `dailybot.api.importantDates.get` | `read` | Returns a single important-date row by its own entry UUID (not the user UUID). Use this after create, or when you already have the date `uuid` from a list response. |
| `importantDates.list` | `dailybot.api.importantDates.list` | `read` | Returns upcoming important dates visible for the given user (org-level dates plus that user's personal dates, including `time_off`). The path is singular `/v1/important-date/` — there is no `/v1/important-dates/` route. Query param is `uuid` (the user UUID), not `user_uuid`. |
| `invitations.cancel` | `dailybot.api.invitations.cancel` | `destructive` | Revokes a pending invitation. Admins only. The invitation link stops working. |
| `invitations.cancelGuest` | `dailybot.api.invitations.cancelGuest` | `destructive` | Cancels a pending guest invitation. The invitation link stops working. |
| `invitations.create` | `dailybot.api.invitations.create` | `destructive` | Invites up to 100 people to the organization by email (or chat-platform id), optionally as guests and into teams and check-ins. Admins only. Emails each person an invitation to join the organization. |
| `invitations.get` | `dailybot.api.invitations.get` | `read` | Returns one pending invitation. Admins only. |
| `invitations.getGuest` | `dailybot.api.invitations.getGuest` | `read` | Returns one pending guest invitation. |
| `invitations.list` | `dailybot.api.invitations.list` | `read` | Lists pending platform invitations. Admins only. |
| `invitations.listAll` | `dailybot.api.invitations.listAll` | `read` | Lists pending platform and guest invitations together. |
| `invitations.listGuests` | `dailybot.api.invitations.listGuests` | `read` | Lists pending guest invitations. Admins only. |
| `kudos.boost` | `dailybot.api.kudos.boost` | `destructive` | Adds your endorsement to a kudo and returns its boost count. The whole organization sees the boost, and there is no route to take it back. |
| `kudos.give` | `dailybot.api.kudos.give` | `destructive` | Gives kudos to users (receivers or users_receivers) or teams, with an optional company value. send_as_user (admins only) gives it in a member's name. Posts the kudo in Slack, Microsoft Teams, Discord or Google Chat and notifies every receiver. |
| `kudos.list` | `dailybot.api.kudos.list` | `read` | Paginated list of kudos the caller can access. Returns the standard envelope ({count, next, previous, results}). Supports sender/receiver filters, date range, and message search. |
| `kudos.listOrganization` | `dailybot.api.kudos.listOrganization` | `read` | Returns all top-level kudos across the entire organization. Requires organization admin role. Accepts either an organization API key (X-API-KEY) or a CLI Bearer token (Authorization: Bearer <token>). Supports sender/receiver filters, both legacy naive and timezone-aware date ranges, and a filter type (kudos_received / kudos_given). Only top-level kudos are returned (replies excluded). Organization admins only. |
| `kudos.wallOfFame` | `dailybot.api.kudos.wallOfFame` | `read` | Returns the kudos leaderboard for a period, optionally for one team. |
| `labels.archive` | `dailybot.api.labels.archive` | `write` | Archives a Label (sets is_archived=true). Idempotent. Archived labels cannot be newly assigned but may remain on existing items. |
| `labels.create` | `dailybot.api.labels.create` | `write` | Creates an organization Label. Requires Labels entitlement (feature enabled) and can_create permission. Label names are case-insensitive unique per organization. |
| `labels.delete` | `dailybot.api.labels.delete` | `destructive` | Permanently deletes a Label. Elevated role required (can_hard_delete). Returns 409 when the label is still attached to items — archive or detach first. Returns 409 while the label is still on any item. |
| `labels.get` | `dailybot.api.labels.get` | `read` | Retrieve one organization Label by UUID, including usage counts and per-caller permissions. |
| `labels.getEntitlement` | `dailybot.api.labels.getEntitlement` | `read` | Returns whether the caller is entitled to Labels (feature enabled for the organization and caller is not a guest). Always returns entitlement flags — never gates the response itself. Feature-off and guest users receive entitled=false with reason codes. |
| `labels.list` | `dailybot.api.labels.list` | `read` | Paginated list of organization Labels for Settings and pickers. Requires Labels entitlement (feature enabled). Each row includes canonical usage: {forms, automations, checkins, total}. |
| `labels.listItems` | `dailybot.api.labels.listItems` | `read` | Paginated list of Forms, Automations, and Check-ins associated with a Label. Visibility-aware — only items the caller can see are returned (powers the associated-items modal in Settings). |
| `labels.update` | `dailybot.api.labels.update` | `write` | Partial update of a Label (name, color, description, is_archived). Requires can_edit on the label. |
| `me.get` | `dailybot.api.me.get` | `read` | Returns the current authenticated user (or agent identity for API-Key requests). Supports include_email query. Works with a self-registered agent key on any plan. |
| `messages.send` | `dailybot.api.messages.send` | `destructive` | Sends a message to users, channels, or teams. Attach up to 25 interactive buttons per message — link buttons, signed callback URLs, modals, internal forms, commands, AI prompts, workflows, and auto-replies. The same endpoint powers thread replies (up to 10 replies per parent, one level deep), bot impersonation via `platform_settings` (Slack bot name/avatar/ephemeral) and message editing — re-POSTing with the same `bot_message_id` within 72 hours edits the original. Posts a bot message (with any buttons) to the target people, channels or teams in Slack, Microsoft Teams, Discord or Google Chat; a callback_prompt button runs an AI prompt on the clicker's quota. |
| `mood.list` | `dailybot.api.mood.list` | `read` | Returns the organization's mood entries (score 1 to 5, note, date). |
| `mood.track` | `dailybot.api.mood.track` | `write` | Records the caller's mood (1 to 5) for a day, with an optional note. |
| `organization.get` | `dailybot.api.organization.get` | `read` | Retrieves the organization that the current credential (API key or CLI Bearer token) belongs to. Use this to confirm scope, inspect plan details, and verify connectivity before running batch jobs or switching environments. Seen live with an agent key on a free plan: the answer had uuid, name, image, platform, chat_platform_data, timezone, supported_domains and has_email_password_enabled, and no plan, slug or created_at. Works with a self-registered agent key on any plan. |
| `reportChannels.list` | `dailybot.api.reportChannels.list` | `read` | Returns chat channels (Slack, Teams, Discord, Google Chat) available for report_channels on forms and check-ins. Use channel id values when creating or editing. |
| `savedViews.create` | `dailybot.api.savedViews.create` | `write` | Create a named saved view for a surface. |
| `savedViews.delete` | `dailybot.api.savedViews.delete` | `destructive` | Delete a saved view. |
| `savedViews.get` | `dailybot.api.savedViews.get` | `read` | Retrieve one saved view by UUID. |
| `savedViews.list` | `dailybot.api.savedViews.list` | `read` | List named saved views for the caller. Optional surface filter. |
| `savedViews.update` | `dailybot.api.savedViews.update` | `write` | Update name or filters on a saved view. |
| `teamMembers.add` | `dailybot.api.teamMembers.add` | `destructive` | Adds a user to a team as a member or lead. From then on they see the team's check-ins and reports. |
| `teamMembers.get` | `dailybot.api.teamMembers.get` | `read` | Returns one member of a team and their team role. |
| `teamMembers.list` | `dailybot.api.teamMembers.list` | `read` | Lists the members of a team. |
| `teamMembers.remove` | `dailybot.api.teamMembers.remove` | `destructive` | Removes a user from a team. The user stops seeing the team's check-ins and reports. |
| `teams.get` | `dailybot.api.teams.get` | `read` | Returns one team: its name, description and member_count. |
| `teams.list` | `dailybot.api.teams.list` | `read` | Lists the teams of the organization. |
| `templates.get` | `dailybot.api.templates.get` | `read` | Returns one check-in template. |
| `templates.list` | `dailybot.api.templates.list` | `read` | Lists the check-in templates available to the organization. |
| `users.get` | `dailybot.api.users.get` | `read` | Retrieves a single user by their UUID. |
| `users.list` | `dailybot.api.users.list` | `read` | Paginated list of users. Supports search, only_active, include_email. |
| `users.update` | `dailybot.api.users.update` | `write` | Partially update a user profile. |
| `webhookSubscriptions.create` | `dailybot.api.webhookSubscriptions.create` | `destructive` | Subscribes a URL to organization events (check-in and form responses, kudos, member changes). API keys only. Dailybot sends the organization's check-in, form, kudos and member events to this URL from then on. |
| `webhookSubscriptions.sendSample` | `dailybot.api.webhookSubscriptions.sendSample` | `write` | Sends a sample event of a type to a URL, to test the endpoint. API keys only. |
| `workflows.create` | `dailybot.api.workflows.create` | `destructive` | Creates a workflow (automation): a trigger plus the actions it runs. API keys only; CLI tokens are refused. An active workflow runs its steps (messages, form answers, AI prompts) whenever its trigger fires. |
| `workflows.delete` | `dailybot.api.workflows.delete` | `destructive` | Deletes a workflow. API keys only. |
| `workflows.duplicate` | `dailybot.api.workflows.duplicate` | `write` | Copies a workflow under a new name; the copy starts inactive. |
| `workflows.get` | `dailybot.api.workflows.get` | `read` | Returns a workflow with its trigger and actions. |
| `workflows.list` | `dailybot.api.workflows.list` | `read` | Paginated list of workflows the caller can access. Returns the standard envelope ({count, next, previous, results}). Supports search by name and date-range filters. Needs the workflows plan feature (403 otherwise). |
| `workflows.listExecutionLogs` | `dailybot.api.workflows.listExecutionLogs` | `read` | Returns the execution logs of a workflow (status, trigger data, duration). |
| `workflows.setLabels` | `dailybot.api.workflows.setLabels` | `write` | POST replace-set of Label UUIDs on one automation. Uses POST (not PUT). |
| `workflows.setLabelsMany` | `dailybot.api.workflows.setLabelsMany` | `write` | Atomic batch add/remove/replace labels on multiple automations. Uses POST (not PUT). |
| `workflows.trigger` | `dailybot.api.workflows.trigger` | `destructive` | Manually fires a workflow whose trigger type is api_trigger. The run is queued asynchronously (202 Accepted). An optional payload JSON object (≤ 8 KiB) is exposed to workflow steps as trigger context. Runs the workflow's steps now; they can message people and run AI prompts. |
| `workflows.update` | `dailybot.api.workflows.update` | `destructive` | Changes a workflow. API keys only. Changes what an active workflow does the next time it fires; actions replaces the whole list. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dailybot

## License

Apache-2.0
