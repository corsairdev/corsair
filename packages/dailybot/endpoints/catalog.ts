// Generated with endpoints/operation-types.ts from Dailybot's API reference pages:
// one entry per operation in dailybot-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dailybotSchemaEntry } from './openapi-schema';
import { createDailybotOperation as op } from './operations';

export const dailybotEndpointsNested = {
	agentClaim: {
		getLink: op('agentClaim.getLink'),
	},
	agentEmails: {
		send: op('agentEmails.send'),
	},
	agentHealth: {
		get: op('agentHealth.get'),
		report: op('agentHealth.report'),
	},
	agentMessages: {
		list: op('agentMessages.list'),
		markRead: op('agentMessages.markRead'),
		send: op('agentMessages.send'),
	},
	agentReports: {
		create: op('agentReports.create'),
	},
	agentWebhooks: {
		deregister: op('agentWebhooks.deregister'),
		register: op('agentWebhooks.register'),
	},
	checkinQuestions: {
		create: op('checkinQuestions.create'),
		delete: op('checkinQuestions.delete'),
		reorder: op('checkinQuestions.reorder'),
		update: op('checkinQuestions.update'),
	},
	checkinResponses: {
		create: op('checkinResponses.create'),
		list: op('checkinResponses.list'),
		replace: op('checkinResponses.replace'),
		update: op('checkinResponses.update'),
	},
	checkins: {
		archive: op('checkins.archive'),
		create: op('checkins.create'),
		get: op('checkins.get'),
		getDetail: op('checkins.getDetail'),
		list: op('checkins.list'),
		listPending: op('checkins.listPending'),
		setLabels: op('checkins.setLabels'),
		setLabelsMany: op('checkins.setLabelsMany'),
		updateConfig: op('checkins.updateConfig'),
	},
	conversations: {
		open: op('conversations.open'),
	},
	dashboardPreferences: {
		clear: op('dashboardPreferences.clear'),
		get: op('dashboardPreferences.get'),
		save: op('dashboardPreferences.save'),
	},
	emails: {
		send: op('emails.send'),
	},
	featured: {
		list: op('featured.list'),
		set: op('featured.set'),
		setMany: op('featured.setMany'),
	},
	formQuestions: {
		create: op('formQuestions.create'),
		delete: op('formQuestions.delete'),
		reorder: op('formQuestions.reorder'),
		update: op('formQuestions.update'),
	},
	formResponses: {
		create: op('formResponses.create'),
		decide: op('formResponses.decide'),
		delete: op('formResponses.delete'),
		get: op('formResponses.get'),
		list: op('formResponses.list'),
		transition: op('formResponses.transition'),
		update: op('formResponses.update'),
	},
	forms: {
		archive: op('forms.archive'),
		create: op('forms.create'),
		get: op('forms.get'),
		list: op('forms.list'),
		listOwners: op('forms.listOwners'),
		setLabels: op('forms.setLabels'),
		setLabelsMany: op('forms.setLabelsMany'),
		updateConfig: op('forms.updateConfig'),
	},
	importantDates: {
		create: op('importantDates.create'),
		get: op('importantDates.get'),
		list: op('importantDates.list'),
	},
	invitations: {
		cancel: op('invitations.cancel'),
		cancelGuest: op('invitations.cancelGuest'),
		create: op('invitations.create'),
		get: op('invitations.get'),
		getGuest: op('invitations.getGuest'),
		list: op('invitations.list'),
		listAll: op('invitations.listAll'),
		listGuests: op('invitations.listGuests'),
	},
	kudos: {
		boost: op('kudos.boost'),
		give: op('kudos.give'),
		list: op('kudos.list'),
		listOrganization: op('kudos.listOrganization'),
		wallOfFame: op('kudos.wallOfFame'),
	},
	labels: {
		archive: op('labels.archive'),
		create: op('labels.create'),
		delete: op('labels.delete'),
		get: op('labels.get'),
		getEntitlement: op('labels.getEntitlement'),
		list: op('labels.list'),
		listItems: op('labels.listItems'),
		update: op('labels.update'),
	},
	me: {
		get: op('me.get'),
	},
	messages: {
		send: op('messages.send'),
	},
	mood: {
		list: op('mood.list'),
		track: op('mood.track'),
	},
	organization: {
		get: op('organization.get'),
	},
	reportChannels: {
		list: op('reportChannels.list'),
	},
	savedViews: {
		create: op('savedViews.create'),
		delete: op('savedViews.delete'),
		get: op('savedViews.get'),
		list: op('savedViews.list'),
		update: op('savedViews.update'),
	},
	teamMembers: {
		add: op('teamMembers.add'),
		get: op('teamMembers.get'),
		list: op('teamMembers.list'),
		remove: op('teamMembers.remove'),
	},
	teams: {
		get: op('teams.get'),
		list: op('teams.list'),
	},
	templates: {
		get: op('templates.get'),
		list: op('templates.list'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		sendSample: op('webhookSubscriptions.sendSample'),
	},
	workflows: {
		create: op('workflows.create'),
		delete: op('workflows.delete'),
		duplicate: op('workflows.duplicate'),
		get: op('workflows.get'),
		list: op('workflows.list'),
		listExecutionLogs: op('workflows.listExecutionLogs'),
		setLabels: op('workflows.setLabels'),
		setLabelsMany: op('workflows.setLabelsMany'),
		trigger: op('workflows.trigger'),
		update: op('workflows.update'),
	},
} as const;

export const dailybotEndpointSchemas = {
	'agentClaim.getLink': dailybotSchemaEntry('agentClaim.getLink'),
	'agentEmails.send': dailybotSchemaEntry('agentEmails.send'),
	'agentHealth.get': dailybotSchemaEntry('agentHealth.get'),
	'agentHealth.report': dailybotSchemaEntry('agentHealth.report'),
	'agentMessages.list': dailybotSchemaEntry('agentMessages.list'),
	'agentMessages.markRead': dailybotSchemaEntry('agentMessages.markRead'),
	'agentMessages.send': dailybotSchemaEntry('agentMessages.send'),
	'agentReports.create': dailybotSchemaEntry('agentReports.create'),
	'agentWebhooks.deregister': dailybotSchemaEntry('agentWebhooks.deregister'),
	'agentWebhooks.register': dailybotSchemaEntry('agentWebhooks.register'),
	'checkinQuestions.create': dailybotSchemaEntry('checkinQuestions.create'),
	'checkinQuestions.delete': dailybotSchemaEntry('checkinQuestions.delete'),
	'checkinQuestions.reorder': dailybotSchemaEntry('checkinQuestions.reorder'),
	'checkinQuestions.update': dailybotSchemaEntry('checkinQuestions.update'),
	'checkinResponses.create': dailybotSchemaEntry('checkinResponses.create'),
	'checkinResponses.list': dailybotSchemaEntry('checkinResponses.list'),
	'checkinResponses.replace': dailybotSchemaEntry('checkinResponses.replace'),
	'checkinResponses.update': dailybotSchemaEntry('checkinResponses.update'),
	'checkins.archive': dailybotSchemaEntry('checkins.archive'),
	'checkins.create': dailybotSchemaEntry('checkins.create'),
	'checkins.get': dailybotSchemaEntry('checkins.get'),
	'checkins.getDetail': dailybotSchemaEntry('checkins.getDetail'),
	'checkins.list': dailybotSchemaEntry('checkins.list'),
	'checkins.listPending': dailybotSchemaEntry('checkins.listPending'),
	'checkins.setLabels': dailybotSchemaEntry('checkins.setLabels'),
	'checkins.setLabelsMany': dailybotSchemaEntry('checkins.setLabelsMany'),
	'checkins.updateConfig': dailybotSchemaEntry('checkins.updateConfig'),
	'conversations.open': dailybotSchemaEntry('conversations.open'),
	'dashboardPreferences.clear': dailybotSchemaEntry(
		'dashboardPreferences.clear',
	),
	'dashboardPreferences.get': dailybotSchemaEntry('dashboardPreferences.get'),
	'dashboardPreferences.save': dailybotSchemaEntry('dashboardPreferences.save'),
	'emails.send': dailybotSchemaEntry('emails.send'),
	'featured.list': dailybotSchemaEntry('featured.list'),
	'featured.set': dailybotSchemaEntry('featured.set'),
	'featured.setMany': dailybotSchemaEntry('featured.setMany'),
	'formQuestions.create': dailybotSchemaEntry('formQuestions.create'),
	'formQuestions.delete': dailybotSchemaEntry('formQuestions.delete'),
	'formQuestions.reorder': dailybotSchemaEntry('formQuestions.reorder'),
	'formQuestions.update': dailybotSchemaEntry('formQuestions.update'),
	'formResponses.create': dailybotSchemaEntry('formResponses.create'),
	'formResponses.decide': dailybotSchemaEntry('formResponses.decide'),
	'formResponses.delete': dailybotSchemaEntry('formResponses.delete'),
	'formResponses.get': dailybotSchemaEntry('formResponses.get'),
	'formResponses.list': dailybotSchemaEntry('formResponses.list'),
	'formResponses.transition': dailybotSchemaEntry('formResponses.transition'),
	'formResponses.update': dailybotSchemaEntry('formResponses.update'),
	'forms.archive': dailybotSchemaEntry('forms.archive'),
	'forms.create': dailybotSchemaEntry('forms.create'),
	'forms.get': dailybotSchemaEntry('forms.get'),
	'forms.list': dailybotSchemaEntry('forms.list'),
	'forms.listOwners': dailybotSchemaEntry('forms.listOwners'),
	'forms.setLabels': dailybotSchemaEntry('forms.setLabels'),
	'forms.setLabelsMany': dailybotSchemaEntry('forms.setLabelsMany'),
	'forms.updateConfig': dailybotSchemaEntry('forms.updateConfig'),
	'importantDates.create': dailybotSchemaEntry('importantDates.create'),
	'importantDates.get': dailybotSchemaEntry('importantDates.get'),
	'importantDates.list': dailybotSchemaEntry('importantDates.list'),
	'invitations.cancel': dailybotSchemaEntry('invitations.cancel'),
	'invitations.cancelGuest': dailybotSchemaEntry('invitations.cancelGuest'),
	'invitations.create': dailybotSchemaEntry('invitations.create'),
	'invitations.get': dailybotSchemaEntry('invitations.get'),
	'invitations.getGuest': dailybotSchemaEntry('invitations.getGuest'),
	'invitations.list': dailybotSchemaEntry('invitations.list'),
	'invitations.listAll': dailybotSchemaEntry('invitations.listAll'),
	'invitations.listGuests': dailybotSchemaEntry('invitations.listGuests'),
	'kudos.boost': dailybotSchemaEntry('kudos.boost'),
	'kudos.give': dailybotSchemaEntry('kudos.give'),
	'kudos.list': dailybotSchemaEntry('kudos.list'),
	'kudos.listOrganization': dailybotSchemaEntry('kudos.listOrganization'),
	'kudos.wallOfFame': dailybotSchemaEntry('kudos.wallOfFame'),
	'labels.archive': dailybotSchemaEntry('labels.archive'),
	'labels.create': dailybotSchemaEntry('labels.create'),
	'labels.delete': dailybotSchemaEntry('labels.delete'),
	'labels.get': dailybotSchemaEntry('labels.get'),
	'labels.getEntitlement': dailybotSchemaEntry('labels.getEntitlement'),
	'labels.list': dailybotSchemaEntry('labels.list'),
	'labels.listItems': dailybotSchemaEntry('labels.listItems'),
	'labels.update': dailybotSchemaEntry('labels.update'),
	'me.get': dailybotSchemaEntry('me.get'),
	'messages.send': dailybotSchemaEntry('messages.send'),
	'mood.list': dailybotSchemaEntry('mood.list'),
	'mood.track': dailybotSchemaEntry('mood.track'),
	'organization.get': dailybotSchemaEntry('organization.get'),
	'reportChannels.list': dailybotSchemaEntry('reportChannels.list'),
	'savedViews.create': dailybotSchemaEntry('savedViews.create'),
	'savedViews.delete': dailybotSchemaEntry('savedViews.delete'),
	'savedViews.get': dailybotSchemaEntry('savedViews.get'),
	'savedViews.list': dailybotSchemaEntry('savedViews.list'),
	'savedViews.update': dailybotSchemaEntry('savedViews.update'),
	'teamMembers.add': dailybotSchemaEntry('teamMembers.add'),
	'teamMembers.get': dailybotSchemaEntry('teamMembers.get'),
	'teamMembers.list': dailybotSchemaEntry('teamMembers.list'),
	'teamMembers.remove': dailybotSchemaEntry('teamMembers.remove'),
	'teams.get': dailybotSchemaEntry('teams.get'),
	'teams.list': dailybotSchemaEntry('teams.list'),
	'templates.get': dailybotSchemaEntry('templates.get'),
	'templates.list': dailybotSchemaEntry('templates.list'),
	'users.get': dailybotSchemaEntry('users.get'),
	'users.list': dailybotSchemaEntry('users.list'),
	'users.update': dailybotSchemaEntry('users.update'),
	'webhookSubscriptions.create': dailybotSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.sendSample': dailybotSchemaEntry(
		'webhookSubscriptions.sendSample',
	),
	'workflows.create': dailybotSchemaEntry('workflows.create'),
	'workflows.delete': dailybotSchemaEntry('workflows.delete'),
	'workflows.duplicate': dailybotSchemaEntry('workflows.duplicate'),
	'workflows.get': dailybotSchemaEntry('workflows.get'),
	'workflows.list': dailybotSchemaEntry('workflows.list'),
	'workflows.listExecutionLogs': dailybotSchemaEntry(
		'workflows.listExecutionLogs',
	),
	'workflows.setLabels': dailybotSchemaEntry('workflows.setLabels'),
	'workflows.setLabelsMany': dailybotSchemaEntry('workflows.setLabelsMany'),
	'workflows.trigger': dailybotSchemaEntry('workflows.trigger'),
	'workflows.update': dailybotSchemaEntry('workflows.update'),
} satisfies RequiredPluginEndpointSchemas<typeof dailybotEndpointsNested>;

export const dailybotEndpointMeta = {
	'agentClaim.getLink': {
		riskLevel: 'destructive',
		description:
			"Returns the existing claim link for the caller's agent organization. It does not mint a new one. The answer is the live claim link: whoever opens it becomes an admin of the organization. Treat it as a secret. Works with a self-registered agent key on any plan.",
	},
	'agentEmails.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends an email from the agent's own Dailybot address; replies come back as agent messages (message_type email). It reaches anyone, outside the organization too (at most 50 recipients; about 50 an hour).",
	},
	'agentHealth.get': {
		riskLevel: 'read',
		description:
			'Returns the current health status for the given agent, including any pending messages queued for it. Each pending message includes both id and uuid (same UUID value). Works with a self-registered agent key on any plan.',
	},
	'agentHealth.report': {
		riskLevel: 'write',
		description:
			"Reports the agent's health (ok and a short message); Dailybot registers the agent on its first report. The answer carries any messages queued for it. Works with a self-registered agent key on any plan.",
	},
	'agentMessages.list': {
		riskLevel: 'read',
		description:
			'Paginated list of messages for the given agent. Returns the standard envelope ({count, next, previous, results}). Each message includes both id and uuid (same UUID value). Works with a self-registered agent key on any plan.',
	},
	'agentMessages.markRead': {
		riskLevel: 'write',
		description:
			'Marks agent messages as processed. Works with a self-registered agent key on any plan.',
	},
	'agentMessages.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a message to the given agent. The created message is returned with both id and uuid (same UUID value). sender_type takes human or agent: Dailybot answers 400 to system ("System messages cannot be sent through the public API."). Queues the message for the agent, which acts on it when it next reads its messages; there is no route to withdraw it. Works with a self-registered agent key on any plan.',
	},
	'agentReports.create': {
		riskLevel: 'write',
		description:
			'Body: agent_name, content, optional structured, metadata, is_milestone, co_authors. Response returns the created report with both id and uuid (same UUID value). Free plans allow 50 a day per organization (429 free_plan_daily_limit_exceeded). Works with a self-registered agent key on any plan.',
	},
	'agentWebhooks.deregister': {
		riskLevel: 'destructive',
		description:
			"Removes the agent's webhook; its messages wait for agentMessages.list or agentHealth.report again.",
	},
	'agentWebhooks.register': {
		riskLevel: 'destructive',
		description:
			"Registers a URL that receives the agent's messages as they arrive, with webhook_secret sent back as X-Webhook-Secret. Dailybot pushes the agent's messages (email replies included) to this URL.",
	},
	'checkinQuestions.create': {
		riskLevel: 'write',
		description:
			'Adds a question to a check-in (same question shape as forms; supports logic, variations and is_blocker).',
	},
	'checkinQuestions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a check-in question.',
	},
	'checkinQuestions.reorder': {
		riskLevel: 'write',
		description: "Sets the order of a check-in's questions.",
	},
	'checkinQuestions.update': {
		riskLevel: 'write',
		description: 'Changes a check-in question.',
	},
	'checkinResponses.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Answers a check-in for the caller: one entry per question, by index (from 0). The answers are posted to the check-in's report channels.",
	},
	'checkinResponses.list': {
		riskLevel: 'read',
		description:
			'Paginated list of check-in responses for all participants within a date range. Admin/manager callers may filter with ?user=<uuid>. Member callers only see their own responses. The ?all=true parameter applies to form responses only, not check-ins.',
	},
	'checkinResponses.replace': {
		riskLevel: 'destructive',
		description:
			"Replaces the caller's answers to a check-in. Replaces the saved answers; the report channels show the new ones.",
	},
	'checkinResponses.update': {
		riskLevel: 'destructive',
		description:
			"Changes some of the caller's answers to a check-in. The changed answers are posted to the check-in's report channels.",
	},
	'checkins.archive': {
		riskLevel: 'destructive',
		description:
			'Sets check-in inactive and archived. Idempotent. Dailybot stops asking participants; the check-in and its answers are kept.',
	},
	'checkins.create': {
		riskLevel: 'destructive',
		description:
			"Creates a check-in with schedule, questions, and participants (≥1 user or team required). Admin/manager only. Dailybot starts asking every participant in chat on the check-in's schedule.",
	},
	'checkins.get': {
		riskLevel: 'read',
		description:
			'Returns a check-in (checkins.getDetail has the full configuration).',
	},
	'checkins.getDetail': {
		riskLevel: 'read',
		description:
			'Returns full check-in metadata: schedule, questions, participants, report channels, and all configuration fields. Prefer over GET /v1/checkins/{uuid}/ for authoring.',
	},
	'checkins.list': {
		riskLevel: 'read',
		description:
			'Lists the check-ins of the organization, with optional completion summary and pending users for a date.',
	},
	'checkins.listPending': {
		riskLevel: 'read',
		description:
			"Returns the check-ins waiting for the caller's answers today, with their questions (the same list `dailybot checkin list` shows). Works with a self-registered agent key on any plan.",
	},
	'checkins.setLabels': {
		riskLevel: 'write',
		description:
			'POST replace-set of Label UUIDs on one check-in. Uses POST (not PUT).',
	},
	'checkins.setLabelsMany': {
		riskLevel: 'write',
		description:
			'Atomic batch add/remove/replace labels on multiple check-ins. Uses POST (not PUT).',
	},
	'checkins.updateConfig': {
		riskLevel: 'destructive',
		description:
			'Partial update. participants fully replaces current set when included. Unknown fields return 400 unknown_field. participants replaces the whole set (people left out stop being asked) and privacy changes who sees the answers.',
	},
	'conversations.open': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Opens (or reuses) a private Slack group DM with the Dailybot bot and these users, and returns its channel. Slack only (406 open_conversation_not_supported elsewhere); organization admins only. Opens a Slack group DM with these people and the Dailybot bot; they see it at once.',
	},
	'dashboardPreferences.clear': {
		riskLevel: 'destructive',
		description: 'Clear last-applied filters for a surface. Idempotent 204.',
	},
	'dashboardPreferences.get': {
		riskLevel: 'read',
		description:
			'Returns last-applied filters for a surface (forms_home, workflows_home, followups_home). Missing preference → 200 with empty filters.',
	},
	'dashboardPreferences.save': {
		riskLevel: 'write',
		description: 'Upsert last-applied filters for a surface.',
	},
	'emails.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends an email from Dailybot to the given addresses. Free plans allow 20 a day per organization (429 free_plan_daily_limit_exceeded). It reaches the inboxes of the people named, who may be outside the organization. Works with a self-registered agent key on any plan.',
	},
	'featured.list': {
		riskLevel: 'read',
		description:
			'List entity UUIDs the caller marked Featured for a required entity_type (forms, automations, or checkins).',
	},
	'featured.set': {
		riskLevel: 'write',
		description: 'Toggle Featured for one entity (private to the caller).',
	},
	'featured.setMany': {
		riskLevel: 'write',
		description: 'Batch feature or unfeature entities for the caller.',
	},
	'formQuestions.create': {
		riskLevel: 'write',
		description:
			'Adds a question to a form (text, boolean, multiple_choice or numeric; at most 50 per form).',
	},
	'formQuestions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a form question.',
	},
	'formQuestions.reorder': {
		riskLevel: 'write',
		description:
			"Sets the order of a form's questions: question_uuids must list every question once.",
	},
	'formQuestions.update': {
		riskLevel: 'write',
		description: 'Changes a form question.',
	},
	'formResponses.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Submit a new response to a form. The content field maps each question UUID to its answer value. Optionally use automation mode (no submitter attribution), anonymous mode (random generated name), guest identity (external person metadata), or a submission source label for traceability. The response is posted to the form's report channels.",
	},
	'formResponses.decide': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Approves or denies a pending response on an approval form, as an approver with approve permission. The page documents it only as a curl example. Records the approval decision; the requester sees it, with any comment, in reports and response detail.',
	},
	'formResponses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a form response.',
	},
	'formResponses.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single form response identified by uuid. Returns current_state, allowed_transitions, and content.',
	},
	'formResponses.list': {
		riskLevel: 'read',
		description:
			"Paginated list of form responses. By default returns only the caller's own responses. With all=true or any advanced filter (submission_sources, submitter_user_ids, flow_status), returns all responses and requires VIEW_REPORTS permission. Supports full-text search, submission source filtering, workflow state filtering, approval flow status, date ranges, and sorting.",
	},
	'formResponses.transition': {
		riskLevel: 'destructive',
		description:
			"Moves a form response to another workflow state (one of its allowed_transitions), with an optional note. Moves the response through the form's workflow, which others see in reports; going back needs a transition the workflow allows.",
	},
	'formResponses.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Update a form response identified by uuid. Response returns the updated resource including current_state and allowed_transitions. The answers it names overwrite the saved ones, which are not kept (as lost as with formResponses.delete).',
	},
	'forms.archive': {
		riskLevel: 'destructive',
		description:
			'Sets the form inactive and archived. Idempotent — re-archiving returns 204. The form stops taking responses; it and its responses are kept.',
	},
	'forms.create': {
		riskLevel: 'write',
		description:
			'Creates a new form with at least one question and optional configuration (workflow, permissions, approval, ChatOps command, report channels). Requires admin or manager role.',
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			"Retrieve a form by UUID. The read gate is org membership — any authenticated member of the organization can read any form. The privacy and available_on_list_view fields do not affect who can read the form; capabilities like editing, seeing responses, and changing workflow states are governed by the form's per-scope permissions (owner and org admins always have full access).",
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			"Returns every form in the caller's organization (archived excluded by default). Supports filtering by scope, owner, searching by name, sorting by name/date/total responses, date ranges, and optional question inclusion. Capabilities — editing, response visibility, state changes — are governed by the form's permissions; owner and org admins always have full access.",
	},
	'forms.listOwners': {
		riskLevel: 'read',
		description:
			'Paginated, searchable picker of org members who own at least one non-archived form. Only active, approved members appear. Ordered by full_name ascending. Designed for UI pickers: a 1000-member org returns only its (typically few) form owners, not the whole member directory.',
	},
	'forms.setLabels': {
		riskLevel: 'write',
		description:
			'POST replace-set of Label UUIDs on one form. Uses POST (not PUT).',
	},
	'forms.setLabelsMany': {
		riskLevel: 'write',
		description:
			'Atomic batch add/remove/replace on multiple forms. Uses POST (not PUT).',
	},
	'forms.updateConfig': {
		riskLevel: 'destructive',
		description:
			'Partial update of form metadata and configuration. Unknown fields return 400 unknown_field. approvers and permission audiences use full-replace semantics. allow_public_responses opens the form to anyone with its link, and who_can_edit replaces who may edit it.',
	},
	'importantDates.create': {
		riskLevel: 'write',
		description:
			'Creates a product important-date row. This is how you set time off programmatically: send `important_date_type: "time_off"`, a `name`, inclusive `start_date` / `end_date` (`YYYY-MM-DD`), and for a person set `scope_user: true` with `user_uuid`. The same storage powers web “manage time off”, chat time-off, check-in / follow-up skip-while-away, and Google Calendar OOO sync. Path is singular `/v1/important-date/` (not plural). Successful create returns HTTP 200 with the created object (not 201).',
	},
	'importantDates.get': {
		riskLevel: 'read',
		description:
			'Returns a single important-date row by its own entry UUID (not the user UUID). Use this after create, or when you already have the date `uuid` from a list response.',
	},
	'importantDates.list': {
		riskLevel: 'read',
		description:
			"Returns upcoming important dates visible for the given user (org-level dates plus that user's personal dates, including `time_off`). The path is singular `/v1/important-date/` — there is no `/v1/important-dates/` route. Query param is `uuid` (the user UUID), not `user_uuid`.",
	},
	'invitations.cancel': {
		riskLevel: 'destructive',
		description:
			'Revokes a pending invitation. Admins only. The invitation link stops working.',
	},
	'invitations.cancelGuest': {
		riskLevel: 'destructive',
		description:
			'Cancels a pending guest invitation. The invitation link stops working.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Invites up to 100 people to the organization by email (or chat-platform id), optionally as guests and into teams and check-ins. Admins only. Emails each person an invitation to join the organization.',
	},
	'invitations.get': {
		riskLevel: 'read',
		description: 'Returns one pending invitation. Admins only.',
	},
	'invitations.getGuest': {
		riskLevel: 'read',
		description: 'Returns one pending guest invitation.',
	},
	'invitations.list': {
		riskLevel: 'read',
		description: 'Lists pending platform invitations. Admins only.',
	},
	'invitations.listAll': {
		riskLevel: 'read',
		description: 'Lists pending platform and guest invitations together.',
	},
	'invitations.listGuests': {
		riskLevel: 'read',
		description: 'Lists pending guest invitations. Admins only.',
	},
	'kudos.boost': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds your endorsement to a kudo and returns its boost count. The whole organization sees the boost, and there is no route to take it back.',
	},
	'kudos.give': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Gives kudos to users (receivers or users_receivers) or teams, with an optional company value. send_as_user (admins only) gives it in a member's name. Posts the kudo in Slack, Microsoft Teams, Discord or Google Chat and notifies every receiver.",
	},
	'kudos.list': {
		riskLevel: 'read',
		description:
			'Paginated list of kudos the caller can access. Returns the standard envelope ({count, next, previous, results}). Supports sender/receiver filters, date range, and message search.',
	},
	'kudos.listOrganization': {
		riskLevel: 'read',
		description:
			'Returns all top-level kudos across the entire organization. Requires organization admin role. Accepts either an organization API key (X-API-KEY) or a CLI Bearer token (Authorization: Bearer <token>). Supports sender/receiver filters, both legacy naive and timezone-aware date ranges, and a filter type (kudos_received / kudos_given). Only top-level kudos are returned (replies excluded). Organization admins only.',
	},
	'kudos.wallOfFame': {
		riskLevel: 'read',
		description:
			'Returns the kudos leaderboard for a period, optionally for one team.',
	},
	'labels.archive': {
		riskLevel: 'write',
		description:
			'Archives a Label (sets is_archived=true). Idempotent. Archived labels cannot be newly assigned but may remain on existing items.',
	},
	'labels.create': {
		riskLevel: 'write',
		description:
			'Creates an organization Label. Requires Labels entitlement (feature enabled) and can_create permission. Label names are case-insensitive unique per organization.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a Label. Elevated role required (can_hard_delete). Returns 409 when the label is still attached to items — archive or detach first. Returns 409 while the label is still on any item.',
	},
	'labels.get': {
		riskLevel: 'read',
		description:
			'Retrieve one organization Label by UUID, including usage counts and per-caller permissions.',
	},
	'labels.getEntitlement': {
		riskLevel: 'read',
		description:
			'Returns whether the caller is entitled to Labels (feature enabled for the organization and caller is not a guest). Always returns entitlement flags — never gates the response itself. Feature-off and guest users receive entitled=false with reason codes.',
	},
	'labels.list': {
		riskLevel: 'read',
		description:
			'Paginated list of organization Labels for Settings and pickers. Requires Labels entitlement (feature enabled). Each row includes canonical usage: {forms, automations, checkins, total}.',
	},
	'labels.listItems': {
		riskLevel: 'read',
		description:
			'Paginated list of Forms, Automations, and Check-ins associated with a Label. Visibility-aware — only items the caller can see are returned (powers the associated-items modal in Settings).',
	},
	'labels.update': {
		riskLevel: 'write',
		description:
			'Partial update of a Label (name, color, description, is_archived). Requires can_edit on the label.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			'Returns the current authenticated user (or agent identity for API-Key requests). Supports include_email query. Works with a self-registered agent key on any plan.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message to users, channels, or teams. Attach up to 25 interactive buttons per message — link buttons, signed callback URLs, modals, internal forms, commands, AI prompts, workflows, and auto-replies. The same endpoint powers thread replies (up to 10 replies per parent, one level deep), bot impersonation via `platform_settings` (Slack bot name/avatar/ephemeral) and message editing — re-POSTing with the same `bot_message_id` within 72 hours edits the original. Posts a bot message (with any buttons) to the target people, channels or teams in Slack, Microsoft Teams, Discord or Google Chat; a callback_prompt button runs an AI prompt on the clicker's quota.",
	},
	'mood.list': {
		riskLevel: 'read',
		description:
			"Returns the organization's mood entries (score 1 to 5, note, date).",
	},
	'mood.track': {
		riskLevel: 'write',
		description:
			"Records the caller's mood (1 to 5) for a day, with an optional note.",
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'Retrieves the organization that the current credential (API key or CLI Bearer token) belongs to. Use this to confirm scope, inspect plan details, and verify connectivity before running batch jobs or switching environments. Seen live with an agent key on a free plan: the answer had uuid, name, image, platform, chat_platform_data, timezone, supported_domains and has_email_password_enabled, and no plan, slug or created_at. Works with a self-registered agent key on any plan.',
	},
	'reportChannels.list': {
		riskLevel: 'read',
		description:
			'Returns chat channels (Slack, Teams, Discord, Google Chat) available for report_channels on forms and check-ins. Use channel id values when creating or editing.',
	},
	'savedViews.create': {
		riskLevel: 'write',
		description: 'Create a named saved view for a surface.',
	},
	'savedViews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a saved view.',
	},
	'savedViews.get': {
		riskLevel: 'read',
		description: 'Retrieve one saved view by UUID.',
	},
	'savedViews.list': {
		riskLevel: 'read',
		description:
			'List named saved views for the caller. Optional surface filter.',
	},
	'savedViews.update': {
		riskLevel: 'write',
		description: 'Update name or filters on a saved view.',
	},
	'teamMembers.add': {
		riskLevel: 'destructive',
		description:
			"Adds a user to a team as a member or lead. From then on they see the team's check-ins and reports.",
	},
	'teamMembers.get': {
		riskLevel: 'read',
		description: 'Returns one member of a team and their team role.',
	},
	'teamMembers.list': {
		riskLevel: 'read',
		description: 'Lists the members of a team.',
	},
	'teamMembers.remove': {
		riskLevel: 'destructive',
		description:
			"Removes a user from a team. The user stops seeing the team's check-ins and reports.",
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Returns one team: its name, description and member_count.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Lists the teams of the organization.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Returns one check-in template.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Lists the check-in templates available to the organization.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieves a single user by their UUID.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Paginated list of users. Supports search, only_active, include_email.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Partially update a user profile.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Subscribes a URL to organization events (check-in and form responses, kudos, member changes). API keys only. Dailybot sends the organization's check-in, form, kudos and member events to this URL from then on.",
	},
	'webhookSubscriptions.sendSample': {
		riskLevel: 'write',
		description:
			'Sends a sample event of a type to a URL, to test the endpoint. API keys only.',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description:
			'Creates a workflow (automation): a trigger plus the actions it runs. API keys only; CLI tokens are refused. An active workflow runs its steps (messages, form answers, AI prompts) whenever its trigger fires.',
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a workflow. API keys only.',
	},
	'workflows.duplicate': {
		riskLevel: 'write',
		description:
			'Copies a workflow under a new name; the copy starts inactive.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Returns a workflow with its trigger and actions.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'Paginated list of workflows the caller can access. Returns the standard envelope ({count, next, previous, results}). Supports search by name and date-range filters. Needs the workflows plan feature (403 otherwise).',
	},
	'workflows.listExecutionLogs': {
		riskLevel: 'read',
		description:
			'Returns the execution logs of a workflow (status, trigger data, duration).',
	},
	'workflows.setLabels': {
		riskLevel: 'write',
		description:
			'POST replace-set of Label UUIDs on one automation. Uses POST (not PUT).',
	},
	'workflows.setLabelsMany': {
		riskLevel: 'write',
		description:
			'Atomic batch add/remove/replace labels on multiple automations. Uses POST (not PUT).',
	},
	'workflows.trigger': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Manually fires a workflow whose trigger type is api_trigger. The run is queued asynchronously (202 Accepted). An optional payload JSON object (≤ 8 KiB) is exposed to workflow steps as trigger context. Runs the workflow's steps now; they can message people and run AI prompts.",
	},
	'workflows.update': {
		riskLevel: 'destructive',
		description:
			'Changes a workflow. API keys only. Changes what an active workflow does the next time it fires; actions replaces the whole list.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dailybotEndpointsNested>;
