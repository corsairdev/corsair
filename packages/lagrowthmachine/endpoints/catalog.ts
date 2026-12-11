// Generated with endpoints/operation-types.ts from LaGrowthMachine's OpenAPI spec:
// one entry per operation in lagrowthmachine-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { lagrowthmachineSchemaEntry } from './openapi-schema';
import { createLaGrowthMachineOperation as op } from './operations';

export const lagrowthmachineEndpointsNested = {
	audiences: {
		create: op('audiences.create'),
		get: op('audiences.get'),
		importFromLinkedIn: op('audiences.importFromLinkedIn'),
		list: op('audiences.list'),
		listLeads: op('audiences.listLeads'),
	},
	campaigns: {
		duplicate: op('campaigns.duplicate'),
		duplicateShared: op('campaigns.duplicateShared'),
		get: op('campaigns.get'),
		getShared: op('campaigns.getShared'),
		getStats: op('campaigns.getStats'),
		launch: op('campaigns.launch'),
		leadMessages: {
			delete: op('campaigns.leadMessages.delete'),
			get: op('campaigns.leadMessages.get'),
			list: op('campaigns.leadMessages.list'),
			upsert: op('campaigns.leadMessages.upsert'),
			upsertMany: op('campaigns.leadMessages.upsertMany'),
		},
		list: op('campaigns.list'),
		listLeadStats: op('campaigns.listLeadStats'),
		listMessages: op('campaigns.listMessages'),
		listPublic: op('campaigns.listPublic'),
		listSteps: op('campaigns.listSteps'),
		messages: {
			update: op('campaigns.messages.update'),
		},
		share: op('campaigns.share'),
		steps: {
			addMessage: op('campaigns.steps.addMessage'),
		},
		stopSharing: op('campaigns.stopSharing'),
		updateSettings: op('campaigns.updateSettings'),
		updateStatus: op('campaigns.updateStatus'),
	},
	conversations: {
		listMessages: op('conversations.listMessages'),
		search: op('conversations.search'),
	},
	credits: {
		get: op('credits.get'),
	},
	crm: {
		search: op('crm.search'),
	},
	identities: {
		list: op('identities.list'),
		preferences: {
			delete: op('identities.preferences.delete'),
			list: op('identities.preferences.list'),
			save: op('identities.preferences.save'),
		},
	},
	inbox: {
		archive: op('inbox.archive'),
		sendEmail: op('inbox.sendEmail'),
		sendLinkedIn: op('inbox.sendLinkedIn'),
		snooze: op('inbox.snooze'),
		unarchive: op('inbox.unarchive'),
		unsnooze: op('inbox.unsnooze'),
		updateNote: op('inbox.updateNote'),
	},
	inboxWebhooks: {
		create: op('inboxWebhooks.create'),
		delete: op('inboxWebhooks.delete'),
		list: op('inboxWebhooks.list'),
	},
	leads: {
		enrich: op('leads.enrich'),
		getEnrichment: op('leads.getEnrichment'),
		importVisitor: op('leads.importVisitor'),
		listConversations: op('leads.listConversations'),
		listLogs: op('leads.listLogs'),
		removeFromAudiences: op('leads.removeFromAudiences'),
		search: op('leads.search'),
		updateStatus: op('leads.updateStatus'),
		upsert: op('leads.upsert'),
	},
	manualTasks: {
		completeCall: op('manualTasks.completeCall'),
		completeMessage: op('manualTasks.completeMessage'),
		list: op('manualTasks.list'),
	},
	members: {
		list: op('members.list'),
	},
	posts: {
		enrich: op('posts.enrich'),
	},
	profile: {
		get: op('profile.get'),
	},
	workspaces: {
		list: op('workspaces.list'),
	},
} as const;

export const lagrowthmachineEndpointSchemas = {
	'audiences.create': lagrowthmachineSchemaEntry('audiences.create'),
	'audiences.get': lagrowthmachineSchemaEntry('audiences.get'),
	'audiences.importFromLinkedIn': lagrowthmachineSchemaEntry(
		'audiences.importFromLinkedIn',
	),
	'audiences.list': lagrowthmachineSchemaEntry('audiences.list'),
	'audiences.listLeads': lagrowthmachineSchemaEntry('audiences.listLeads'),
	'campaigns.duplicate': lagrowthmachineSchemaEntry('campaigns.duplicate'),
	'campaigns.duplicateShared': lagrowthmachineSchemaEntry(
		'campaigns.duplicateShared',
	),
	'campaigns.get': lagrowthmachineSchemaEntry('campaigns.get'),
	'campaigns.getShared': lagrowthmachineSchemaEntry('campaigns.getShared'),
	'campaigns.getStats': lagrowthmachineSchemaEntry('campaigns.getStats'),
	'campaigns.launch': lagrowthmachineSchemaEntry('campaigns.launch'),
	'campaigns.leadMessages.delete': lagrowthmachineSchemaEntry(
		'campaigns.leadMessages.delete',
	),
	'campaigns.leadMessages.get': lagrowthmachineSchemaEntry(
		'campaigns.leadMessages.get',
	),
	'campaigns.leadMessages.list': lagrowthmachineSchemaEntry(
		'campaigns.leadMessages.list',
	),
	'campaigns.leadMessages.upsert': lagrowthmachineSchemaEntry(
		'campaigns.leadMessages.upsert',
	),
	'campaigns.leadMessages.upsertMany': lagrowthmachineSchemaEntry(
		'campaigns.leadMessages.upsertMany',
	),
	'campaigns.list': lagrowthmachineSchemaEntry('campaigns.list'),
	'campaigns.listLeadStats': lagrowthmachineSchemaEntry(
		'campaigns.listLeadStats',
	),
	'campaigns.listMessages': lagrowthmachineSchemaEntry(
		'campaigns.listMessages',
	),
	'campaigns.listPublic': lagrowthmachineSchemaEntry('campaigns.listPublic'),
	'campaigns.listSteps': lagrowthmachineSchemaEntry('campaigns.listSteps'),
	'campaigns.messages.update': lagrowthmachineSchemaEntry(
		'campaigns.messages.update',
	),
	'campaigns.share': lagrowthmachineSchemaEntry('campaigns.share'),
	'campaigns.steps.addMessage': lagrowthmachineSchemaEntry(
		'campaigns.steps.addMessage',
	),
	'campaigns.stopSharing': lagrowthmachineSchemaEntry('campaigns.stopSharing'),
	'campaigns.updateSettings': lagrowthmachineSchemaEntry(
		'campaigns.updateSettings',
	),
	'campaigns.updateStatus': lagrowthmachineSchemaEntry(
		'campaigns.updateStatus',
	),
	'conversations.listMessages': lagrowthmachineSchemaEntry(
		'conversations.listMessages',
	),
	'conversations.search': lagrowthmachineSchemaEntry('conversations.search'),
	'credits.get': lagrowthmachineSchemaEntry('credits.get'),
	'crm.search': lagrowthmachineSchemaEntry('crm.search'),
	'identities.list': lagrowthmachineSchemaEntry('identities.list'),
	'identities.preferences.delete': lagrowthmachineSchemaEntry(
		'identities.preferences.delete',
	),
	'identities.preferences.list': lagrowthmachineSchemaEntry(
		'identities.preferences.list',
	),
	'identities.preferences.save': lagrowthmachineSchemaEntry(
		'identities.preferences.save',
	),
	'inbox.archive': lagrowthmachineSchemaEntry('inbox.archive'),
	'inbox.sendEmail': lagrowthmachineSchemaEntry('inbox.sendEmail'),
	'inbox.sendLinkedIn': lagrowthmachineSchemaEntry('inbox.sendLinkedIn'),
	'inbox.snooze': lagrowthmachineSchemaEntry('inbox.snooze'),
	'inbox.unarchive': lagrowthmachineSchemaEntry('inbox.unarchive'),
	'inbox.unsnooze': lagrowthmachineSchemaEntry('inbox.unsnooze'),
	'inbox.updateNote': lagrowthmachineSchemaEntry('inbox.updateNote'),
	'inboxWebhooks.create': lagrowthmachineSchemaEntry('inboxWebhooks.create'),
	'inboxWebhooks.delete': lagrowthmachineSchemaEntry('inboxWebhooks.delete'),
	'inboxWebhooks.list': lagrowthmachineSchemaEntry('inboxWebhooks.list'),
	'leads.enrich': lagrowthmachineSchemaEntry('leads.enrich'),
	'leads.getEnrichment': lagrowthmachineSchemaEntry('leads.getEnrichment'),
	'leads.importVisitor': lagrowthmachineSchemaEntry('leads.importVisitor'),
	'leads.listConversations': lagrowthmachineSchemaEntry(
		'leads.listConversations',
	),
	'leads.listLogs': lagrowthmachineSchemaEntry('leads.listLogs'),
	'leads.removeFromAudiences': lagrowthmachineSchemaEntry(
		'leads.removeFromAudiences',
	),
	'leads.search': lagrowthmachineSchemaEntry('leads.search'),
	'leads.updateStatus': lagrowthmachineSchemaEntry('leads.updateStatus'),
	'leads.upsert': lagrowthmachineSchemaEntry('leads.upsert'),
	'manualTasks.completeCall': lagrowthmachineSchemaEntry(
		'manualTasks.completeCall',
	),
	'manualTasks.completeMessage': lagrowthmachineSchemaEntry(
		'manualTasks.completeMessage',
	),
	'manualTasks.list': lagrowthmachineSchemaEntry('manualTasks.list'),
	'members.list': lagrowthmachineSchemaEntry('members.list'),
	'posts.enrich': lagrowthmachineSchemaEntry('posts.enrich'),
	'profile.get': lagrowthmachineSchemaEntry('profile.get'),
	'workspaces.list': lagrowthmachineSchemaEntry('workspaces.list'),
} satisfies RequiredPluginEndpointSchemas<
	typeof lagrowthmachineEndpointsNested
>;

export const lagrowthmachineEndpointMeta = {
	'audiences.create': {
		riskLevel: 'write',
		description:
			'Creates an empty audience (type `CLASSIC`). Add leads to it with `POST /flow/leads`. To create an audience from a LinkedIn URL (search or post), use `POST /flow/audiences` instead.',
	},
	'audiences.get': {
		riskLevel: 'read',
		description:
			'Returns detailed information about a specific audience. Use it to follow an import started with `POST /flow/audiences`: `importStatus` reports how many leads were screened.',
	},
	'audiences.importFromLinkedIn': {
		riskLevel: 'destructive',
		description:
			"Import leads into your LGM audiences by providing a LinkedIn Regular search URL, a Sales Navigator search or list URL, a LinkedIn post URL, a company followers URL or a LinkedIn event URL. You must also provide the identity to impersonate for the search query and specify the name of the audience to populate. If no audience matches `audience` (by name, then by ID), a new one is created, with the `type` of the URL: `CLASSIC` (Regular search), `SALES_NAV` (Sales Navigator search), `LIST_SALES_NAV` (Sales Navigator list), `LIKE_POST` or `COMMENT_POST` (post), `FOLLOW_MY_COMPANY` (followers) or `ATTEND_AN_EVENT` (event). The import runs asynchronously on the identity's LinkedIn account: the response only confirms that it was queued, and the audience shows `importationPending: true` from then on. Follow its progress with `GET /flow/audiences/{audienceId}/detail`. - The identity's LinkedIn account must be connected and the LGM extension (widget) open while the import runs. - For a post URL, set `linkedinPostCategory` to import the people who liked (`like`) or commented (`comment`) the post. - For an event URL, only an identity registered to the event can see its attendees; any other identity imports 0 leads. - `autoImport` is only available for Sales Navigator, post, followers and event URLs, not for a Regular search URL, and needs a plan that includes automatic import (`403` otherwise). More information: https://www.youtube.com/watch?v=nt54qlEbZJM (https://www.youtube.com/watch?v=nt54qlEbZJM).",
	},
	'audiences.list': {
		riskLevel: 'read',
		description:
			'Returns all audiences of the authenticated workspace (deleted audiences excluded). No parameter needed. Each audience carries its `id`, `name`, `type`, `size` (number of leads) and import state.',
	},
	'audiences.listLeads': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of leads belonging to a specific audience, with the full lead record. Use `skip` and `limit` to page through the audience; `total` is the number of leads in the audience. Every field is always present in the response. Values depend on the lead's enrichment level: a lead that was never enriched returns empty strings (and `null` for `relationsCount`, `emailStatus`, `emailFoundBy`). The example response is truncated to `customAttribute1`–`customAttribute3` for readability; all 20 are always returned.",
	},
	'campaigns.duplicate': {
		riskLevel: 'write',
		description:
			"Creates a new draft copy of a campaign: its sequence and every step's message (with new message IDs). The copy is created with status `READY` and is not launched. Works with: - your own campaigns (IDs from `GET /campaigns`): the copy keeps the source identity, audience and language; - public catalog templates (IDs from `GET /campaigns/public`): the copy uses the last identity you used, your last language for that identity and no audience. In a workspace with auto-enrichment, the copy of a campaign that only used the legacy *Enrich Leads* setting gets auto-enrichment of LinkedIn data and verified emails instead (see `preEnrich` in `GET /campaigns/{campaignId}`). The copy is named after the source campaign followed by a number (for example `Acme outbound Q4 12`). Duplicating a campaign with a custom sequence requires a plan that includes custom sequences. Typical flow: duplicate the campaign, read its messages with `GET /campaigns/{campaignId}/messages`, then rewrite them with `POST /campaigns/{campaignId}/messages/{templateId}`, set the audience and identity with `POST /campaigns/{campaignId}/settings`, then launch it with `POST /campaigns/{campaignId}/launch`. This endpoint takes no request body. Unknown query parameters are rejected with a `400`.",
	},
	'campaigns.duplicateShared': {
		riskLevel: 'write',
		description:
			'Copies a campaign shared with an access code into your workspace, as a new draft campaign (status `READY`, not launched, no audience). The copy uses the last identity you used and your last language for that identity. Your workspace needs at least one identity. Then edit its messages like any of your campaigns. This endpoint takes no request body.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get one campaign: its status, audience, sending identity and settings. This endpoint takes no query parameter: any query parameter is rejected with a `404` error.',
	},
	'campaigns.getShared': {
		riskLevel: 'destructive',
		description:
			'Returns a preview of a campaign shared with an access code: name, description, language, the inventory of sequence actions and the content of its messages. Use it to review a shared campaign before copying it with `POST /campaigns/duplicate/accessible/{code}`. Leading and trailing spaces in the code are ignored.',
	},
	'campaigns.getStats': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the stats of one campaign: audience, replies, LinkedIn relations, per-channel metrics, lead statuses and per-message (template) metrics. All `...Percent` fields are integers between 0 and 100. If your plan does not include lead qualification, the detailed `status.won` and `status.lost` counters and percentages are returned as `0` (only their `total` is kept). This endpoint takes no query parameter: any query parameter is rejected with a `404` error.',
	},
	'campaigns.launch': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to launch a campaign that has never been launched (status `READY`), for example a copy made with _Duplicate Campaign_ once its audience, identity and messages are set. The campaign switches to `RUNNING` and the leads of its audience are started in the background. To pause or resume a campaign afterwards, use _Update Campaign Status_. The call is not idempotent: launching a campaign that is not `READY` returns a `400` error (`CAMPAIGN_ALREADY_LAUNCHED`, with its current `status`) and nothing is changed. Any request body is ignored. ### Before the launch The campaign is checked first, and every problem found is returned at once in `errors`, each with its code: * `AUDIENCE_MISSING`: no audience is selected (set one with _Update Campaign_, `audienceId`). * `AUDIENCE_EMPTY`: the audience has no lead and no import in progress. * `SEQUENCE_START_NOT_CONNECTED`: the Start block of the sequence leads to no step. * `STEPS_WITHOUT_CONTENT`: some steps have no message, voice recording or call script yet; `stepIds` lists them (see _Get Campaign Steps_). * `NO_SENDER_EMAIL_ADDRESS`: the sequence has email steps but the campaign has no sender email address. * `SENDER_EMAIL_ADDRESS_DISCONNECTED`: a sender email address of the campaign is disconnected. * `IDENTITY_NOT_CONNECTED_TO_LINKEDIN`: the campaign uses LinkedIn (LinkedIn steps or the legacy `enrich` setting) but its identity is not connected to LinkedIn, or must be reconnected in the app. * `LINKEDIN_INVITE_NOTE_NOT_AVAILABLE`: the sequence sends connection requests with a note, which a LinkedIn Basic account cannot send. Then the rules of your plan apply, one refusal at a time: `IDENTITY_PAYMENT_ISSUE`, `CRM_NOT_AVAILABLE`, `CUSTOM_CAMPAIGN_NOT_AVAILABLE`, `CUSTOM_MESSAGES_NOT_AVAILABLE`, `AB_TESTING_NOT_AVAILABLE` (an A/B step counts only when both its versions are active). Last, `IDENTITY_WITHOUT_CLONED_VOICE` refuses a campaign with AI voice messages whose identity has no cloned voice (`stepIds` lists those steps). Rely on the codes rather than on the messages, which can change. The response returns the id, name, new status and launch date of the campaign.',
	},
	'campaigns.leadMessages.delete': {
		riskLevel: 'destructive',
		description:
			"Beta. Deletes the version written for one lead on one step: the lead gets the step's shared message again. Only a version still to send (`TO_SEND`) can be deleted. A version already handed over, unused, being sent right now, or whose task waits in the inbox is refused with the reason. To replace the text instead, write it again.",
	},
	'campaigns.leadMessages.get': {
		riskLevel: 'read',
		description:
			'Beta. Reads the version written for one lead on one step: its text and what became of it. When the version is `SENT`, `sentMessage` and `sentSubject` hold the text handed over, variables filled. A version `SENT` or `UNUSED` stays readable 10 days after `endedAt`, then the call returns `404`.',
	},
	'campaigns.leadMessages.list': {
		riskLevel: 'read',
		description:
			"Beta. Lists the leads that have their own version of a step's message, oldest written first, with the state of each version. The text is not returned: read one version with _Get a lead's message on a step_. - `TO_SEND`: the version will be sent to the lead instead of the step's shared message. - `SENT`: the version has been handed over: sent by the step, or used to pre-fill the lead's task when the step is in manual validation. - `UNUSED`: the step passed for the lead without the version (A/B step, invitation without a note, feature no longer available on the workspace, step type changed, or step ended without sending). Versions that are `SENT` or `UNUSED` stay listed for 10 days after `endedAt`, then disappear. Rewriting a version moves it to the end of the list.",
	},
	'campaigns.leadMessages.upsert': {
		riskLevel: 'destructive',
		description:
			"Beta. Requires the custom messages feature, included in the Pro and Ultimate plans: without it, the call is refused with `400`. Writes, or rewrites, the version of one step's message for one lead. When the step runs for this lead, this text is sent instead of the step's shared message; every other lead keeps the shared message. Works on email steps, LinkedIn message steps and LinkedIn invitations that carry a note. The `stepId` comes from _Get Campaign Steps_. - Format. `newHtml` uses the same format as the edit message endpoint. Its variables (`<var name=\"firstname\"/>`…) are filled for the lead when the step runs. - Subject. On an email step, `subjectNewHtml` replaces the shared subject for this lead. A follow-up sent in the same thread keeps its `Re:` subject and refuses a subject. - Manual validation. If the step waits for a manual validation, nothing is sent automatically: the lead's task in the inbox is pre-filled with this version. - Invitation note. The note must fit the sender identity's note length limit once filled for the lead. - Until when. A version can be rewritten until it is handed over. It is refused once its text has been sent or has pre-filled a task, once the step has passed for the lead, and while a task waits for the lead on this step in the inbox. If the workspace later loses the feature, versions still to send are not sent: the lead gets the shared message and the version becomes `UNUSED`.",
	},
	'campaigns.leadMessages.upsertMany': {
		riskLevel: 'destructive',
		description:
			'Beta. Requires the custom messages feature, included in the Pro and Ultimate plans: without it, the whole call is refused with `400`. Writes, or rewrites, up to 100 versions on one campaign in one call: any mix of leads and steps, one version per lead and step. Each version is decided exactly as by _Write a lead\'s own message on a step_: same rules, same refusal texts. To write a version for every lead of a campaign, prefer this endpoint: a call carries 100 versions where the single endpoint carries one, and each call counts as one against the rate limit, whatever the number of versions. - One row per version. `data` lists the versions in the order of the call. A written row carries the version as stored; a refused row carries the reason and the status code the single endpoint would have answered (`400` or `404`). The call answers `200` even when every row is refused: read `refused` and each row\'s `error`. - Refused as a whole. Nothing is written and the call answers `400` when the campaign is stopped, when the workspace does not have the feature, or when the body is invalid: no version, more than 100, the same lead twice on the same step, or a row with a missing, malformed or unknown field. The error names the first invalid row (`"messages[1].leadId" …`). - Retry. If the versions could not be saved, the call answers `500` and can be sent again as is: a version still to send is replaced, never duplicated.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve all your campaigns, with their status, audience, sending identity and a few key metrics. ### Pagination This endpoint supports pagination using the `skip` and `limit` query parameters: * `limit` → number of items to return (required, 25 maximum) * `skip` → number of items to skip (used to navigate pages) Examples: * Page 1 → `?skip=0&limit=25` * Page 2 → `?skip=25&limit=25` * Page 3 → `?skip=50&limit=25` You can adjust these values depending on your pagination logic. `total` in the response is the number of campaigns matching your filters, use it to know when to stop. ### Sorting Campaigns are returned prioritised campaigns first, then by status (`RUNNING`, `PAUSED`, `READY`, `CANCELED`), then most recently launched first. When you filter on `status=READY` only, they are sorted by last modification date instead. ### Filtering * `status`: one or several statuses, comma-separated (`?status=RUNNING,PAUSED`). * `search`: case-insensitive match on the campaign name. Any other query parameter is rejected with a `404` error. Each item contains the fields documented below. Other internal fields may be present: they are not part of the contract and can change without notice. To read the settings of one campaign (`autoRescheduleOutOfOffice`, `ignoreEmojiOnlyReply`…), use _Get Campaign_.',
	},
	'campaigns.listLeadStats': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the stats of every lead of one campaign: status in the campaign, LinkedIn relation, counts of emails, LinkedIn messages and tweets, and the lead tag. ### Pagination Each request returns 25 leads maximum, most recently added leads first. * To get the first 25 leads, do not specify any query parameter. * To get the 25 next leads, use `getLeadsAfter` with the `id` of the last lead of the previous page (`?getLeadsAfter=<lastLead.id>`). * `hasMore` tells whether more leads follow, `hasLess` whether leads precede the first one returned. `count` is the total number of leads in the campaign audience. `getLeadsAfter` and `getLeadsBefore` are the only accepted query parameters: any other one is rejected with a `404` error. If the campaign does not exist in your workspace or has no audience, the response is an empty list (`count: 0`).',
	},
	'campaigns.listMessages': {
		riskLevel: 'read',
		description:
			"Returns the text messages (templates) configured in a campaign's sequence: emails, LinkedIn messages and tweets. Audio and call steps are not returned. Each message has two representations: * `contentHtml` / `subjectHtml`: rendered output, read-only. * `newHtml` / `subjectNewHtml`: editable source in the LGM editor format. Send these back to _Edit Campaign Message_ to change a message. Messages come in the order of the sequence: by the `position` of their step (the same `position` as in _Get Campaign Steps_), then in the order of the steps in the sequence. `order` is the index of the message in this list. The two versions of an A/B step share the same `stepId`. A message that no step of the sequence carries any more comes last, with `stepId` and `position` set to `null` (all messages are in that case if the sequence was deleted). `sameThread: true` marks an email follow-up sent as a reply in the thread of an earlier email: it has no subject of its own, and _Edit Campaign Message_ refuses a new subject on it.",
	},
	'campaigns.listPublic': {
		riskLevel: 'read',
		description:
			'Lists the ready-made campaigns anyone can copy with _Duplicate Campaign_. The copy has no audience and uses the last identity you used: set them with _Update Campaign_ (`audienceId`, `identityId`), then launch it with _Launch Campaign_. Each item has an `origin`: * `catalog`: official LGM strategy templates (sequence architectures such as "LinkedIn > Email - 3 Follow-ups"). * `creators`: use-case templates shared by LGM or by other LGM users. They only appear with `type=public`. Use `type` to choose the set: * `public` (default): the full list, catalog then creators. * `recommended`: a short curated catalog shortlist, the usual starting point. * `featured`: catalog campaigns flagged as featured. The list is not paginated. `channels` includes passive steps (a LinkedIn profile visit on an email sequence, for instance), so it does not tell which channel the sequence messages through; the `description` and `name` do.',
	},
	'campaigns.listSteps': {
		riskLevel: 'read',
		description:
			"Lists the steps of a campaign sequence that carry a message (email, LinkedIn message, LinkedIn invitation whose note is written, tweet, Twitter DM), in sequence order. Use it to find a step's `stepId` and to spot empty steps (`hasMessage: false`), then fill them with _Add Campaign Step Message_. A step that already has a message is edited with _Edit Campaign Message_, using the step's `templateId`. The same `stepId` is the one the lead message endpoints take, to write one lead's own version of a step (beta). Each step also names the message steps just before it (`previousSteps`) and just after it (`nextSteps`), so you can write messages that follow each other. Each entry has: * `stepId`: the neighbouring message step, or `START` for the start of the sequence (in `previousSteps` only). A step in a loop can name itself. * `conditions`: the conditions drawn on the arrows of the path, each once, in the order met. `type` is the type of the arrow (`IF_AFTER_DELAY`, `DURING_DELAY`, `IF_BOUNCED`, `LGM_HAS_ATTRIBUTE`, `LGM_HAS_NOT_ATTRIBUTE`, `LINKEDIN_IS_ACTIVE`, `LINKEDIN_IS_NOT_ACTIVE`…), `condition` what is checked (for example `LINKEDIN_HAS_NOT_REPLY`, or several checks joined by `-AND-`), `null` when it only repeats `type`, and `delayMinutes` the delay of `IF_AFTER_DELAY` and `DURING_DELAY`, otherwise `null`. A plain _And then_ arrow brings no condition. A step reached by paths with different conditions is listed once per set of conditions. * `via`: the types of the blocks crossed on the way that are not message steps (profile visit, wait, check…), in order. In a sequence saved before the visual editor, links carry no condition: waits and checks are blocks and appear in `via`. `position` is the distance of the step from the start of the sequence (`2` for a step right after the start): two steps of different branches can share a position. `sameThread: true` marks an email follow-up sent in the same thread as an earlier email (an A/B step too, when its versions are): it has no subject of its own.",
	},
	'campaigns.messages.update': {
		riskLevel: 'destructive',
		description:
			'Replaces the content of an existing message of a campaign step. Get the `campaignId` and the `templateId` (the `id` of each message) from `GET /campaigns/{campaignId}/messages`. To fill a step that has no message yet, use `POST /campaigns/{campaignId}/steps/{stepId}/message` instead. The content is validated server-side; a malformed message is rejected with a `400` and nothing is saved. An email follow-up sent in the same thread as an earlier email (`sameThread: true` in `GET /campaigns/{campaignId}/messages`) has no subject of its own: a new `subjectNewHtml` is rejected with a `400`. Sending the subject read from that endpoint, an empty subject or no subject is accepted. Not retroactive. On a campaign that has already started (`RUNNING` or `PAUSED`), leads who already received this step keep the message they got; the new content only applies to actions still pending. ### The `newHtml` format - The body is a sequence of block tags (`<p>…</p>`, `<ul><li>…</li></ul>`, `<h2>…</h2>`); wrap all text in blocks. - Send the whole string on a single line, with no whitespace between top-level blocks (`</p><p>`, never `</p> <p>`). - Personalization variables only as `<var name="firstname"/>`, optionally with a fallback: `<var name="firstname" default="there"/>`. `{{…}}`, `{…}`, `%…%` or `[…]` are not variables. - Inline tags: `<b>`, `<i>`, `<u>`, `<s>`, `<br/>` (line break inside a paragraph), `<a href="https://…" track="true">text</a>`, `<spin>Hi|Hello</spin>` (text only), `<signature/>` (emails). - Escape `<` as `&lt;` and `&` as `&amp;`.',
	},
	'campaigns.share': {
		riskLevel: 'destructive',
		description:
			'Generates an access code for one of your campaigns. Anyone with an LGM account and the code can preview the campaign (`GET /campaigns/accessible/{code}`) and copy it into their own workspace (`POST /campaigns/duplicate/accessible/{code}`). The preview exposes the sequence and its messages only; leads and stats are never shared. The code is made of 24 random hex characters, a `-`, then a compact form of the campaign name. Idempotent: if the campaign is already shared, the existing code is returned. Requires a plan that includes campaign sharing. This endpoint takes no request body.',
	},
	'campaigns.steps.addMessage': {
		riskLevel: 'destructive',
		description:
			'Creates a new message and links it to a campaign step that has no message yet (a step returned by `GET /campaigns/{campaignId}/steps` with `hasMessage: false`). The channel is inferred from the step. If the step already has a message, the call is rejected: edit it with `POST /campaigns/{campaignId}/messages/{templateId}` instead. The content is validated server-side with the same rules as the edit endpoint (see the `newHtml` format described on `POST /campaigns/{campaignId}/messages/{templateId}`). Not retroactive. On a campaign that has already started (`RUNNING` or `PAUSED`), leads who already passed this step are not sent the new message; it only applies to actions still pending.',
	},
	'campaigns.stopSharing': {
		riskLevel: 'destructive',
		description:
			'Revokes the access code of a campaign. The code stops working immediately; copies already made by other accounts are not affected. Idempotent: calling it on a campaign that is not shared returns the same response. This endpoint takes no request body.',
	},
	'campaigns.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to update the settings of one campaign. Send only the settings you want to change. At least one of `name`, `audienceId`, `identityId`, `enrich`, `autoRescheduleOutOfOffice`, `hubspot`, `pipedrive`, `skipAlreadyContacted`, `ignoreEmojiOnlyReply` is required. The other settings of the campaign are left unchanged. Any other field is rejected with a `400` error. Some settings depend on the campaign status: * `name`: must not be used by another campaign of your workspace. * `audienceId`: can only be changed while the campaign has not been started yet (status `READY`). Replacing the audience deletes the lead messages written for leads that are not in the new audience. * `identityId`: can only be changed while the campaign is `READY`. The campaign then sends from every connected email address of the new identity (`senderEmailAddressesCount` in the response, `0` if it has none); the addresses of the previous identity are removed. * `hubspot` / `pipedrive`: cannot be changed while the campaign is `RUNNING` (pause it first), and enabling them requires the CRM sync in your plan. * `skipAlreadyContacted`: can only be changed while the campaign is `READY` or `PAUSED`. * `ignoreEmojiOnlyReply`: can only be changed while the campaign is `READY` or `PAUSED`. * `enrich`: the legacy *Enrich Leads* setting. It can no longer be turned on, and it can only be turned off while the campaign is `READY`. Auto-enrichment (`preEnrichActivated` / `preEnrich` in the response) is set in the app. * `autoRescheduleOutOfOffice` can be changed in any status. Sending a setting with its current value is accepted in any status. A refused call changes nothing. Turning `enrich` on, changing `audienceId` or `identityId` or turning `enrich` off once the campaign is started, and a missing campaign, sequence, audience or identity come with an `errors` list of reason codes: `CAMPAIGN_ALREADY_LAUNCHED` (with the current `status`), `ENRICH_LEADS_NO_LONGER_AVAILABLE`, `CAMPAIGN_NOT_FOUND`, `SEQUENCE_NOT_FOUND`, `AUDIENCE_NOT_FOUND`, `IDENTITY_NOT_FOUND`. Rely on the codes rather than on the messages. The other refusals, including the `403` locks on `hubspot`, `pipedrive`, `skipAlreadyContacted` and `ignoreEmojiOnlyReply`, only have `error`. The response returns the updated settings of the campaign.',
	},
	'campaigns.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to pause or resume one campaign. Send the target `status`: * `PAUSED`: pauses the campaign. Only a `RUNNING` campaign can be paused. Scheduled actions of the campaign leads are put on hold. * `RUNNING`: resumes the campaign. Only a `PAUSED` campaign can be resumed. Actions of the campaign leads are scheduled again. The same plan rules as in the app apply (identity subscription, CRM / custom campaign / custom messages / A/B testing permissions; an A/B step counts only when both its versions are active), and an identity without a cloned voice cannot resume a campaign with AI voice messages. The launch checks of _Launch Campaign_ are not applied again. This endpoint does not launch a campaign for the first time: launch a `READY` campaign with _Launch Campaign_. Refusals come with an `errors` list of reason codes (see the examples), except the validation of `status`. Rely on the codes rather than on the messages. The call is not idempotent: pausing an already paused campaign, or resuming an already running campaign, returns a `400` error and nothing is changed. Pausing a campaign synced with your CRM can take a few seconds (one timeline event is created per lead already contacted). If your client times out, check the campaign status with _Get Campaign_ instead of retrying. Edits made while the campaign is paused are not retroactive: they only apply to the actions still pending once the campaign is resumed. The response returns the id, name and new status of the campaign.',
	},
	'conversations.listMessages': {
		riskLevel: 'read',
		description:
			"Returns the 25 most recent messages of a conversation, sorted chronologically (oldest first). Besides LinkedIn and email messages, the list can hold inbox system entries (`channel` `LGM`, `COMMENT`, `MANUAL_TASK`...). For these, and for messages with status `INFO` or `SEND_FAILED`, `direction` is `received`: rely on `status` to know who wrote a message. ### Without the Inbox in your plan The endpoint still answers, but only with your own messages with status `SENT` sent before the lead's first reply (all of them when the lead has not replied). When the lead has replied, `restricted` tells that the replies are hidden. With `x-lgm-workspace` on another of your workspaces, your role there must give access to the inbox, and the conversation must belong to an identity assigned to you: otherwise the request fails with `403`, even when the conversation does not exist.",
	},
	'conversations.search': {
		riskLevel: 'read',
		description:
			'Searches and filters the inbox conversations of your workspace: free text, lead, identity, campaign, audience, channel, direction of the last message, dates and flags. Filters combine with AND. Returns conversation IDs and metadata only, no lead names or message text: get the messages with *Get conversation messages*. ### Pagination Results are sorted by `lastMessageAt`, newest first, by default. Each page holds up to `limit` conversations (25 by default, 100 max). When `hasMore` is `true`, pass `nextToken` as `searchAfter`, with the same filters and sort, to get the next page. `total` is only computed on the first page (it is `null` on the next ones). List filters (`identityIds`, `leadIds`, `status`...) take comma-separated values, e.g. `status=OPEN,SNOOZED`. `favourite` and `read` apply to the member behind the call: by default the oldest admin of the workspace; with `x-lgm-workspace` on another of your workspaces, your own member there. With a role limited to some identities, the conversations of the other identities are left out.',
	},
	'credits.get': {
		riskLevel: 'read',
		description:
			'Returns the credit balance for the authenticated workspace, and whether it has CRM and extension access. - `credits.total` — total credits available. - `credits.perishable` — credits that expire soon (already included in `total`). Credits are spent by `POST /flow/leads/enrich` (up to 1, 5 or 20 credits depending on `enrichType`) and `POST /flow/posts/enrich` (1 credit).',
	},
	'crm.search': {
		riskLevel: 'read',
		description:
			'Looks up a contact in the CRM connected to the workspace (HubSpot or Pipedrive). ### Body — at least one of the following is required - `email` | `proEmail` | `persoEmail` (email) - OR `firstname` (+ `lastname` to narrow down) - OR `hubspotId` / `pipedriveId` (direct lookup by CRM contact id) ### Additional optional fields - `lastname`, `companyName` (string, max 255) - `linkedinUrl` (string, max 500), `linkedinLongPublicId` — used when the LinkedIn URL is mapped to a CRM field. ### Matching order 1. CRM contact id. 2. LinkedIn URL, when mapped to a CRM field. 3. Emails. 4. `firstname` + `lastname`. Returns one entry per CRM connected to the workspace (empty array when none). When a search matches several contacts, the entry has `found: false` and `tooManyResults: true`: refine the search. A matched contact comes with its deals, lifecycle stage, owner and recent activities.',
	},
	'identities.list': {
		riskLevel: 'read',
		description:
			'Lists the identities (the LinkedIn and email accounts that send your campaigns) connected to the workspace. Use an identity `id` wherever an `identityId` is required, for example to create an audience from a LinkedIn URL or to send a message.',
	},
	'identities.preferences.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes one preference of an identity. Get the `preferenceId` from `GET /identities/{identityId}/preferences`.',
	},
	'identities.preferences.list': {
		riskLevel: 'read',
		description:
			'Lists the preferences saved for an identity, sorted by category then key (by key only when filtered on a category). Preferences are key-value pairs, grouped by category, used to personalize the AI-generated content of this identity (tone, language, signature…).',
	},
	'identities.preferences.save': {
		riskLevel: 'write',
		description:
			'Creates or updates a preference of an identity. A preference is identified by its `category`, `key` and `channel`: saving the same triple again replaces its value. An identity holds at most 50 preferences. The response does not return the preference ID; list the preferences to get it.',
	},
	'inbox.archive': {
		riskLevel: 'destructive',
		description:
			'Archives a conversation, removing it from the active inbox. Reversible with *Unarchive conversation*. Provide `conversationId`, or identify the lead with `leadId`, `email` or `linkedinUrl`. When the lead has several conversations (one per identity), narrow it down with `identityId`, `campaignId` or `campaignName`.',
	},
	'inbox.sendEmail': {
		riskLevel: 'destructive',
		description:
			'Sends an email to a lead from one of your connected email identities, as a reply in an existing email thread. ### Important rules * You must provide at least one of `leadId` or `leadEmail`. * You must provide `replyInLastThread: true` or a `replyToMessageId`: * `replyInLastThread: true` replies in the most recent email thread of the conversation. The subject is set to `Re: <subject of that thread>`, whatever `subject` you send. * `replyToMessageId` replies to a specific message (an `id` from *Get conversation messages*). * Sending a brand new email (only a `subject`, no thread to reply to) is not supported through the API: the request fails with `email or replyMessageId parameter needed`. ### Notes * `identityId` must match a connected email identity in your account. * The lead is looked up by `leadId`, or by `leadEmail` among your existing leads. * A conversation between this lead and this identity must already exist. With `replyInLastThread`, it must also already contain an email. * The email is sent on behalf of the oldest admin of your workspace (with `x-lgm-workspace` on another of your workspaces: your own member there). `memberId` is not accepted on this endpoint. * Your plan must include the Inbox, otherwise the request fails with `403`. > ⚠️ Warning: Be Responsible with Your API Usage > > Please ensure that your scripts are properly controlled and not unintentionally looping over this endpoint. > Uncontrolled or excessive calls may affect your experience and platform stability. > La Growth Machine is not responsible for accidental or abusive usage caused by misconfigured automations or scripts.',
	},
	'inbox.sendLinkedIn': {
		riskLevel: 'destructive',
		description:
			'Sends a LinkedIn text or voice message to a lead from one of your connected LinkedIn identities. You must provide either a `leadId` or a `linkedinUrl`, along with the `identityId` and the `memberId` performing the action. ### Important rules * You must provide at least one of: `leadId` or `linkedinUrl`. * You must provide at least one of: `message` or `audioUrl`. When `audioUrl` is set, a voice message is sent. * `identityId` and `memberId` are always required. ### Notes * `memberId` must be retrieved with *List members*. It must belong to your workspace. When `x-lgm-workspace` targets another of your workspaces, it is ignored: the message is sent as your own member there. * `identityId` must match a connected LinkedIn identity in your account (see *List identities*). * Your plan must include the Inbox, otherwise the request fails with `403`. * `attachments` are downloaded before sending. If one of them cannot be attached, the request fails with `400` and nothing is sent. * The lead is looked up by `leadId`, or by `linkedinUrl` among your existing leads. The lead is not created if it does not exist. * A conversation between this lead and this identity must already exist, otherwise the request fails with `Conversation not found`. * A `200` means the message has been queued for sending, not that LinkedIn has delivered it. If delivery fails, the message shows up with status `SEND_FAILED` in *Get conversation messages*. * Identities running through the browser extension (not LinkedIn cloud) need the extension to be connected, otherwise the request fails with `Widget running identity ... need to be connected`. > ⚠️ Warning: Be Responsible with Your API Usage > > Please ensure that your scripts are properly controlled and not unintentionally looping over this endpoint. > Uncontrolled or excessive calls may affect your experience and platform stability. > La Growth Machine is not responsible for accidental or abusive usage caused by misconfigured automations or scripts.',
	},
	'inbox.snooze': {
		riskLevel: 'write',
		description:
			'Snoozes a conversation until `snoozeUntil`: it leaves the active inbox and comes back at that date. Reversible with *Unsnooze conversation*. Provide `conversationId`, or identify the lead with `leadId`, `email` or `linkedinUrl`. When the lead has several conversations (one per identity), narrow it down with `identityId`, `campaignId` or `campaignName`. A conversation that is already snoozed cannot be snoozed again: unsnooze it first.',
	},
	'inbox.unarchive': {
		riskLevel: 'write',
		description:
			'Moves an archived conversation back to the active inbox. Provide `conversationId`, or identify the lead with `leadId`, `email` or `linkedinUrl`. When the lead has several conversations (one per identity), narrow it down with `identityId`, `campaignId` or `campaignName`.',
	},
	'inbox.unsnooze': {
		riskLevel: 'write',
		description:
			'Brings a snoozed conversation back to the active inbox right away. Provide `conversationId`, or identify the lead with `leadId`, `email` or `linkedinUrl`. When the lead has several conversations (one per identity), narrow it down with `identityId`, `campaignId` or `campaignName`.',
	},
	'inbox.updateNote': {
		riskLevel: 'write',
		description:
			"Writes the note (post-it) attached to an inbox conversation. ### Finding the conversation Provide `conversationId`, or identify the lead with `leadId`, `email` or `linkedinUrl`. When you identify the lead and it has several conversations (one per identity), narrow it down with `identityId`, `campaignId` or `campaignName` (the campaign's identity is used), otherwise the request fails with `Multiple conversations found ... Be more specific.` ### Modes * `replace` (default): the note becomes `note`. An empty string clears the note. * `append`: `note` is added after the existing note, separated by a line `-- YYYY-MM-DD HH:mm --` (UTC). A note is limited to 1,500 characters. In `append` mode, when the result is longer, the oldest characters are dropped and `truncated` is `true`.",
	},
	'inboxWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Registers a webhook that receives real-time inbox events: every new LinkedIn or email message, sent or received, in the conversations of your workspace. url must be publicly accessible and respond to POST requests with a 200 OK. If campaigns is omitted, the webhook receives messages from all campaigns (`["all"]`). To filter, pass the IDs of the campaigns to follow: an event is sent when the lead is in at least one of them. Do not send an empty array: a webhook with `campaigns: []` never fires. ### Payload sent to your URL LGM sends a `POST` with a JSON body about one minute after a new message (LinkedIn or email, sent or received) is recorded. If several messages arrive for the same lead within that delay, a single call is made, for the latest one. The request carries an `Authorization: Bearer <token>` header with a token generated for the webhook. The body contains the latest message at the root, the lead in `lead`, and the lead\'s 20 latest LinkedIn and email messages (all identities, newest first) in `messages`: ```json { "messageChannel": "LINKEDIN", "messageBody": "Thanks for reaching out, let\'s talk next week.", "messageId": "6650a1b2c3d4e5f6a7b8c950", "conversationId": "6650a1b2c3d4e5f6a7b8c940", "externalConversationId": "2-ZmFrZS10aHJlYWQtaWQ=", "leadId": "6650a1b2c3d4e5f6a7b8c903", "identityId": "6650a1b2c3d4e5f6a7b8c901", "userId": "6650a1b2c3d4e5f6a7b8c900", "createdAt": 1720000000000, "sent": false, "received": true, "campaignId": "6650a1b2c3d4e5f6a7b8c920", "campaignName": "Q3 outreach", "lead": { "id": "6650a1b2c3d4e5f6a7b8c903", "firstName": "John", "lastName": "Doe", "jobTitle": "Head of Sales", "gender": "man", "shortBio": "Head of Sales at Acme", "dateOfBirth": null, "email": "john.doe@acme.com", "persoEmail": null, "picture": null, "note": null, "companyName": "Acme", "companyWebsite": "https://acme.com", "industry": "Software", "linkedin": "https://www.linkedin.com/in/john-doe-acme", "twitter": null, "phone": null, "location": "Paris, France", "customAttribute1": null, "customAttribute20": null, "crmId": null }, "messages": [ { "messageChannel": "LINKEDIN", "messageBody": "Thanks for reaching out, let\'s talk next week.", "messageId": "6650a1b2c3d4e5f6a7b8c950", "conversationId": "6650a1b2c3d4e5f6a7b8c940", "createdAt": 1720000000000, "sent": false, "received": true } ] } ``` * `messageChannel`: `LINKEDIN` or `EMAIL`. `messageSubject` is only present for emails. * Fields without a value are omitted: `messageSubject` on LinkedIn, `attachments` when there is none, `campaignId` and `campaignName` outside campaigns. * `sent` / `received`: direction of the message. Both are `false` while an outgoing message is still being sent or failed. * `createdAt`: Unix timestamp in milliseconds. * `lead` holds `customAttribute1` to `customAttribute20` (shortened above) and `crmId` (HubSpot or Pipedrive ID). * Each item of `messages` has the same message fields as the root (without `lead`).',
	},
	'inboxWebhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an inbox webhook by its `webhookId`. Once deleted, no more inbox events are sent to its URL. The response is `{"success": true}` even when no webhook has this ID: check with *List inbox webhooks* if needed.',
	},
	'inboxWebhooks.list': {
		riskLevel: 'read',
		description:
			'Lists the inbox webhooks configured in your workspace, with their IDs, names, target URLs and campaign filters.',
	},
	'leads.enrich': {
		riskLevel: 'destructive',
		description:
			'Starts enrichment, which can cost up to 20 credits for a phone number, 5 for an email or full enrichment, or 1 for a LinkedIn profile. Poll leads.getEnrichment using the request ID. Sync waits up to 60 seconds. Webhook mode sends the result to the supplied HTTPS URL.',
	},
	'leads.getEnrichment': {
		riskLevel: 'destructive',
		description:
			'Get the result for an enrichment request within 24 hours. A late email result after an expired synchronous request can consume up to 5 credits when retrieved.',
	},
	'leads.importVisitor': {
		riskLevel: 'destructive',
		description:
			'Native webhook for website visitor identification tools (RB2B, Warmly, Vector). Copy this URL into the tool\'s dashboard (for RB2B: Integration > La Growth Machine): ``` https://apiv2.lagrowthmachine.com/flow/leads/visitors/{provider}/{audience}?apikey=YOUR_API_KEY ``` Each visitor identified by the tool is created (or updated) as a lead and added to the audience. Make sure to replace YOUR_API_KEY with your actual API key. The key is in the URL because these tools only accept a URL; the `Authorization` and `x-api-key` headers also work. ### The audience The last segment is the name of the audience (or its ID). If no audience has this name or ID, an audience with this name is created. Defaults used in the tools\' setup: `RB2B_Website_Visitor`, `Warmly_Website_Visitors`, `Vector_Website_Visitors`. Spaces are allowed, URL-encoded: `High%20Intent%20Visitors`. ### Mapping to lead fields The body is the tool\'s own payload. Fields are mapped as below; other fields are ignored. The visitor must have at least a LinkedIn URL or an email, or a first name, last name and company (name or website). Once mapped, the lead must weigh at most 66 KB; fields that are not mapped do not count. The request body itself is limited to 1 MB. RB2B ```json { "LinkedIn URL": "linkedinUrl", "First Name": "firstname", "Last Name": "lastname", "Title": "jobTitle", "Company Name": "companyName", "Business Email": "proEmail", "Website": "companyUrl", "Industry": "industry", "Employee Count": "customAttribute1", "Estimate Revenue": "customAttribute2", "City": "location", "State": "customAttribute3", "Zipcode": "customAttribute4", "Seen At": "customAttribute5", "Referrer": "customAttribute6", "Captured URL": "customAttribute7", "Tags": "customAttribute8" } ``` Warmly ```json { "LinkedIn URL": "linkedinUrl", "Business Email": "proEmail", "First Name": "firstname", "Last Name": "lastname", "Title": "jobTitle", "City": "location", "State": "customAttribute3", "Country": "customAttribute4", "Company Name": "companyName", "Seen At": "customAttribute5", "Website": "companyUrl", "Industry": "industry", "Employee Count": "customAttribute1", "Estimate Revenue": "customAttribute2", "Referrer": "customAttribute6", "Session Identification Confidence": "customAttribute8", "Pages Viewed": "customAttribute7" } ``` Vector ```json { "contact.first_name": "firstname", "contact.last_name": "lastname", "contact.email": "proEmail", "contact.title": "jobTitle", "contact.company": "companyName", "contact.linkedin_url": "linkedinUrl", "segment.id": "customAttribute1", "segment.name": "customAttribute2" } ``` All values are stored as strings.',
	},
	'leads.listConversations': {
		riskLevel: 'read',
		description:
			'Returns all inbox conversations associated with a specific lead. Read the messages of a conversation with `GET /flow/conversations/{conversationId}/messages`. If your plan does not include the Inbox, `lastMessagePreview` only gives the number of messages (e.g. `3 messages`), and `restricted` says why when the lead has replied in at least one conversation. When your key targets another of your workspaces with `x-lgm-workspace`, only the conversations of identities your role there can read are returned.',
	},
	'leads.listLogs': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of activity logs for a specific lead, most recent first. `total` is the number of logs before pagination.',
	},
	'leads.removeFromAudiences': {
		riskLevel: 'destructive',
		description:
			'Removes a lead from one or more audiences. ### Body - `audience` (required) — `"all"`, an audience name or ID, or an array of names or IDs. - At least one lead identifier: `crm_id`, `proEmail`, `persoEmail`, `linkedinUrl`, `twitter`, or `firstname` + `lastname` + (`companyName` or `companyUrl`). `leadId` is not accepted here. If the lead is not present in the audience, the operation is silently ignored. A single audience name that does not exist returns 404; unknown names in an array are ignored. Removing the lead ends the running or paused campaigns that use these audiences for it, and deletes its own message versions in every campaign that uses them (see lead messages). The request body may not exceed 1 MB (`413`).',
	},
	'leads.search': {
		riskLevel: 'read',
		description:
			"Searches for a lead in the authenticated workspace and returns the first match, with the campaigns it is involved in and its most recent activity. ### Query params — at least one criterion required - `leadId` — direct lookup by id - `crmId` — direct lookup by external CRM id - `linkedinUrl` / `linkedinId` / `linkedinPublicId` / `linkedinLongPublicId` — LinkedIn lookup - `email` — lookup by email (pro or perso) - `firstname` + `lastname` + (`companyName` or `companyUrl`) — first and last name alone do not match ### Matching priority 1. `leadId` 2. `crmId` 3. Any of the other criteria: the first lead matching at least one of them is returned. ### Response - `lead` — the matched lead, with `involvedCampaigns`: running, paused or canceled campaigns whose audience contains the lead. - `recentLogs` — the most recent successful action per campaign (up to 20 campaigns). - `lead.reply` — the lead's last reply. When your key targets another of your workspaces with `x-lgm-workspace`, its `content` is empty if your role there cannot read the replies of that identity. Returns 404 when no lead matches.",
	},
	'leads.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint for updating lead status in campaign. You need to specify at least one Lead field (persoEmail, proEmail, linkedinUrl, twitter, crm_id) or firstname + lastname + (companyUrl or companyName), or you can specify its ID in the body with the param `leadId`. ### Campaigns `campaign` is a campaign name or ID, an array of them, or `"all"` for every non-stopped campaign whose audience contains the lead. Campaigns that are stopped or do not contain the lead are skipped; when none matches, `logs` is empty. ### Statuses - `PAUSED`, `RESUME` — pause or resume the lead in the campaign. - `STOPPED` — end the campaign for the lead. - `CONVERTED` — mark the lead as converted and end the campaign. - `SUBSCRIBED` — resubscribe a lead that was unsubscribed. - A lead tag: `NOT_ACTIVATED`, `SKIPPED`, `ACTIVATED`, `ENRICHED`, `CONTACTED`, `COMPLETED_WITHOUT_REPLY`, `TO_QUALIFY`, `OUT_OF_OFFICE`, `WRONG_TIMING`, `INTERESTED`, `NOT_INTERESTED`, `CALL_BOOKED`, `NEGOTIATING`, `READY_TO_BUY`, `CONVERTED`, `UNSUBSCRIBED`, `WRONG_TARGET`, `ALREADY_EQUIPPED`. Tagging the lead `INTERESTED`, `CALL_BOOKED`, `NEGOTIATING`, `READY_TO_BUY` or `CONVERTED` also converts it; `TO_QUALIFY`, `WRONG_TIMING`, `UNSUBSCRIBED`, `WRONG_TARGET`, `NOT_INTERESTED` or `ALREADY_EQUIPPED` also ends the campaign for it. - Aliases: `COMPLETED_NO_REPLY` (= `COMPLETED_WITHOUT_REPLY`), `REPLIED` (= `TO_QUALIFY`), `CANNOT_CONTACT` (= `UNSUBSCRIBED`). The qualification statuses `INTERESTED`, `CALL_BOOKED`, `NEGOTIATING`, `READY_TO_BUY`, `WRONG_TARGET`, `NOT_INTERESTED` and `ALREADY_EQUIPPED` need a plan that includes lead qualification; otherwise the call is refused with a `403`. `CONVERTED` and `UNSUBSCRIBED` are always accepted. Every status that ends the campaign for the lead (`STOPPED`, `CONVERTED` and the tags above that convert it or end the campaign) also deletes the lead\'s own message versions in that campaign (see lead messages). The request body may not exceed 1 MB (`413`). `memberEmail` picks the member on whose behalf a `SUBSCRIBED` change is made (default: the workspace owner); `from` (`lead` or `member`) records who asked for it. More information: https://www.youtube.com/watch?v=s4jevOQR4aY (https://www.youtube.com/watch?v=s4jevOQR4aY).',
	},
	'leads.upsert': {
		riskLevel: 'destructive',
		description:
			'Creates a lead (or updates it when it already exists). ### Identifying the lead At least one of the following is required: `leadId`, `proEmail`, `persoEmail`, `linkedinUrl`, `twitter`, `crm_id`, OR `firstname` + `lastname` + (`companyName` or `companyUrl`). - With `leadId`, that exact lead is updated (404 if it does not exist). - Otherwise the lead is matched against existing leads on these identifiers. A duplicate is merged or ignored depending on the workspace\'s "merge duplicate leads" setting; the response `message` says which. ### Audience `audience` (optional) is the name (or ID) of the target audience. If no audience matches, a new one is created. If omitted, the lead is created with no audience. ### Profile fields All optional, max 255 characters unless specified: `firstname`, `lastname`, `gender` (`man`|`woman`), `bio` (max 5000), `companyName`, `companyUrl`, `jobTitle`, `profilePicture`, `linkedinUrl`, `twitter`, `proEmail`, `persoEmail`, `industry`, `phone`, `crm_id`, `location`, `relationsCount` (integer). `crm_id` links the lead to a contact of the CRM connected to the workspace (HubSpot or Pipedrive). ### Custom fields `customAttribute1`…`customAttribute20` (string, max 2500). ### Note `note` (string, max 1500) — free-text note displayed on the lead profile. Providing it replaces the existing note; omitting it keeps it. ### Options - `excludeContactedLeads` (boolean, default `false`) — when `true`, a lead already contacted in one of your campaigns is ignored (nothing is created nor updated). - `enrichData` (object) — enrichment data already available on the caller side, keyed by field name. - `enrichStatus` (string). Empty values (`""`, `null`, `0`, `false`) are ignored. ### Size A lead may weigh at most 68,124 characters once serialized as JSON, empty values excluded (about 66 KB; a newline or a quote inside a value counts as 2 characters). A heavier lead is refused with a `400` before its fields are checked. The request body itself may not exceed 1 MB (`413`).',
	},
	'manualTasks.completeCall': {
		riskLevel: 'destructive',
		description:
			'Completes a call manual task of a campaign, as when you log the call outcome in the inbox. The task is marked as done and leaves the call inbox. The outcome (`callStatus`, and `tag` if given) is then applied to the lead asynchronously. The task must still be open: completing it twice fails with `This call task is already completed`. List the open tasks with *List manual tasks*. Your plan must include call tasks, otherwise the request fails with `403`. The task is completed as the member behind the call: by default the oldest admin of the workspace; with `x-lgm-workspace` on another of your workspaces, your own member there. There, your role must allow replying in the inbox, and editing leads when `tag` is sent.',
	},
	'manualTasks.completeMessage': {
		riskLevel: 'destructive',
		description:
			"Completes a custom message manual task: you provide the message that the campaign step will send to the lead. The message is stored on the pending campaign action, which is then released and sent by the campaign. The channel comes from the campaign step: * LinkedIn: `message` is the text sent. `subject`, `cc`, `bcc` and `attachments` are ignored. * Email: `message` is the HTML body, `subject` the subject; `cc`, `bcc` and `attachments` are optional. Other custom message tasks of the same lead for the same campaign step are removed. When the task is a LinkedIn invitation note (`inviteNote: true` in *List manual tasks*), `message` is the note and cannot exceed `inviteNoteMaxLength` characters (the limit of the identity's LinkedIn account, for example 300): a longer note fails with `400`. Your plan must include personalized messages, otherwise the request fails with `403`. The task is completed as the member behind the call: by default the oldest admin of the workspace; with `x-lgm-workspace` on another of your workspaces, your own member there, whose role must allow replying in the inbox.",
	},
	'manualTasks.list': {
		riskLevel: 'read',
		description:
			'Lists the open manual tasks of your running campaigns, oldest first: the call tasks and the custom message tasks waiting for you. Complete them with *Complete call manual task* and *Complete message manual task*, using `manualTaskId`. Snoozed tasks, tasks of paused or finished campaigns and tasks already completed are not listed. ### Your plan Call tasks need call tasks in your plan, custom message tasks need personalized messages. Without `type`, the types your plan does not include are left out; asking for one of them with `type` fails with `403`. ### Custom message tasks `channel` tells whether the message is sent on LinkedIn or by email. When `inviteNote` is `true`, the task is a LinkedIn invitation note: the message you send cannot exceed `inviteNoteMaxLength` characters. ### Pagination Up to `limit` tasks per page (25 by default, 100 max), from `skip`. `total` is the number of matching tasks. With `x-lgm-workspace` on another of your workspaces, your role there must give access to the inbox, and only the tasks of the identities assigned to you are listed.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			'Lists the members (users) of the workspace. Use a member `id` as the `memberId` required by some endpoints, such as sending a LinkedIn message.',
	},
	'posts.enrich': {
		riskLevel: 'destructive',
		description:
			'Fetches the content and engagement of a public LinkedIn post from its URL: text, author, reaction counts, comments and reposts, posting date and URN. Costs 1 credit per successful call. The balance is checked first (`400` when it is too low) and the credit is only charged when the post is fetched. Requires a plan with enrichment; during a trial it requires the external enrichment option. The result is returned synchronously. No campaign or identity is needed.',
	},
	'profile.get': {
		riskLevel: 'read',
		description:
			'Returns the member (the person) behind the credentials used for the call: their member ID and email. This is the person, not the workspace: in a workspace shared by several members, each member gets their own answer. With a standard API key, the member is the owner of the workspace.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'Lists the workspaces the authenticated person can act in: their own workspace and the sub-workspaces (clones) of the same account. Most accounts have a single workspace, in which case `multiWorkspace` is `false` and nothing else is needed. ### Acting in another workspace By default every call acts in the workspace of your API key. On a multi-workspace account, add the header `X-LGM-Workspace: <workspaceId>` (a `workspaceId` from this list) to any endpoint of the API to act in that workspace instead. The workspace must belong to the same account as your key; otherwise the call is rejected with a `403` (`You are not a member of the targeted workspace`). On this endpoint, `isCurrent` marks the workspace the call acted in (the one from the header, or the default one).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof lagrowthmachineEndpointsNested
>;
