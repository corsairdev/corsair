// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// The fields each Linear operation selects, as TypeScript: every one optional and
// nullable, matching how the zod output schemas parse.
import type { LinearJsonValue } from './operation-input-types';

/** Display identity for an integration, application, or automation credited with an action. type and subType identify its source; userDisplayName can identify the person who triggered it externally. Built-in AI and workflow actions can use the shared Linear actor rather than a separate user account. */
export type LinearActorBotSummary = {
	/** Identifier selected from the source's user, external user, or source record. Its meaning depends on type and subType; do not assume it is a Linear User UUID. Null when the source provides no identifier. */
	id?: string | null;
	/** Display name of the application or automation. Null when unavailable. */
	name?: string | null;
};

/** One message or action in an agent session. Use activities to show what your agent is doing and to read messages from users. The content type distinguishes progress updates, tool actions, responses, errors, and requests for input; a signal can modify how Linear handles that content. Access to an… */
export type LinearAgentActivity = {
	/** The agent session this activity belongs to. */
	agentSession?: LinearAgentSessionSummary | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The message or action recorded by this activity. This is a GraphQL union: request __typename and use inline fragments to select the fields for each content type. Thought, response, prompt, error, and elicitation content have a body; action content describes the action, its parameter, and any… */
	content?: LinearAgentActivityContentSummary | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Whether this progress activity should stop being displayed after the next agent activity arrives. Use this for temporary thoughts or actions, such as a current search step. It does not mean the activity is deleted from the API. */
	ephemeral?: boolean | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The user who sent this prompt, including stop requests. Null for other activity types or if the user is not accessible. */
	promptAuthor?: LinearUserSummary | null;
	/** How Linear or the agent should handle this activity beyond its content type. continue keeps a response from ending the turn; auth and select turn an elicitation into an authentication or selection request; stop appears on user prompts that request cancellation. Null means normal handling for the… */
	signal?: string | null;
	/** JSON-encoded details for the activity’s signal. auth metadata contains the authentication URL and may identify a provider and user. select metadata contains the available options; Linear may add display labels for recognized URLs. Null means no signal metadata was recorded. */
	signalMetadata?: LinearJsonValue | null;
	/** The source comment this activity is linked to. Null if the activity was not triggered by a comment. */
	sourceComment?: LinearCommentSummary | null;
	/** JSON object attributing the activity to the integration, application, or automation that created it. Available properties depend on the source type. Null means no external source was recorded; user identifies the activity's author separately. */
	sourceMetadata?: LinearJsonValue | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The author: the app user for agent output, or the person who sent a prompt. */
	user?: LinearUserSummary | null;
};

/** A tool call or other action reported by the agent. action names the work and parameter describes its target or input. result is optional Markdown output from that action; this record describes work reported by the agent and does not invoke the tool itself. */
export type LinearAgentActivityActionContentSummary = {
	/** The action being performed. */
	action?: string | null;
	/** The parameters for the action, e.g. a file path, a keyword, etc. */
	parameter?: string | null;
	/** The action result in Markdown. Null if no result was reported. */
	result?: string | null;
	/** The type of activity. */
	type?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearAgentActivityConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearAgentActivity> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** One of: AgentActivityActionContent, AgentActivityElicitationContent, AgentActivityErrorContent, AgentActivityPromptContent, AgentActivityResponseContent, AgentActivityThoughtContent. */
export type LinearAgentActivityContentSummary =
	| LinearAgentActivityActionContentSummary
	| LinearAgentActivityElicitationContentSummary
	| LinearAgentActivityErrorContentSummary
	| LinearAgentActivityPromptContentSummary
	| LinearAgentActivityResponseContentSummary
	| LinearAgentActivityThoughtContentSummary;

/** A Markdown request for information or a decision from the user. Publishing it moves the session to awaiting input. The activity's signal and signalMetadata may specify an authentication request or a set of choices. */
export type LinearAgentActivityElicitationContentSummary = {
	/** The elicitation message in Markdown format. */
	body?: string | null;
	/** The type of activity. */
	type?: string | null;
};

/** A failure reported by the agent, with a Markdown message and an optional reason code for specialized handling. Publishing this activity puts the session in its error state. */
export type LinearAgentActivityErrorContentSummary = {
	/** The error message in Markdown format. */
	body?: string | null;
	/** A stable reason code for specialized error handling. */
	reasonCode?: string | null;
	/** The type of activity. */
	type?: string | null;
};

/** The result of an agent activity mutation. */
export type LinearAgentActivityPayload = {
	/** The agent activity that was created or updated. */
	agentActivity?: LinearAgentActivity | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A message sent by a user to the agent. */
export type LinearAgentActivityPromptContentSummary = {
	/** The user's message to the agent, in Markdown. */
	body?: string | null;
	/** A short title capturing the intent of the prompt. */
	title?: string | null;
	/** The type of activity. */
	type?: string | null;
};

/** A Markdown response from the agent to the user. Publishing a response completes the current turn unless the activity has the continue signal, which keeps the agent active while showing the message. */
export type LinearAgentActivityResponseContentSummary = {
	/** The response content in Markdown format. */
	body?: string | null;
	/** The type of activity. */
	type?: string | null;
};

/** A progress message from the agent while it works. */
export type LinearAgentActivityThoughtContentSummary = {
	/** The thought content in Markdown format. */
	body?: string | null;
	/** The type of activity. */
	type?: string | null;
};

/** A record of an agent’s work and its conversation with users. A session belongs to one app user and may be linked to an issue or comment thread. Your agent publishes activities to report progress and results, and can attach external links and a plan. status reflects the latest activity, so the… */
export type LinearAgentSession = {
	/** The app user that owns and runs this session. Its agent credentials are required to publish activities or update the session’s plan, title, and external links. This is distinct from creator, the human responsible for starting the session. */
	appUser?: LinearUserSummary | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The root comment of the session's thread. Null for sessions without a comment thread. */
	comment?: LinearCommentSummary | null;
	/** JSON array of entity references supplied as context to the session, such as issues or projects referenced in chat. These provide additional context beyond the session's primary issue or comment. An empty array means no such entity context is recorded. */
	context?: LinearJsonValue | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The human user responsible for the agent session. When a person starts the session, this is that person. When an automation such as a Loop or a triage rule delegates an issue to a third-party agent, this is the issue assignee, on whose behalf the agent works. Null when the session has no… */
	creator?: LinearUserSummary | null;
	/** The time the session was dismissed. Dismissal stops its work and removes the issue delegate if no other active session needs it. Null if not dismissed. */
	dismissedAt?: string | null;
	/** The user who dismissed the agent session. Automatically set when dismissedAt is updated. Null if the session has not been dismissed. */
	dismissedBy?: LinearUserSummary | null;
	/** The time the session most recently became complete. Cleared when the status becomes active, pending, or stopping. Null if no completion is recorded or the timestamp has been cleared. */
	endedAt?: string | null;
	/** External links associated with this session. */
	externalLinks?: Array<LinearAgentSessionExternalLinkSummary> | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue the agent is working on. Null for sessions not associated with an issue. */
	issue?: LinearIssueSummary | null;
	/** The agent's current plan as a JSON object with entries and updatedAt. entries contains each step's content and status (pending, inProgress, completed, or canceled); updatedAt is the ISO timestamp when Linear accepted the plan. The owning app updates the entries through agentSessionUpdate. Null… */
	plan?: LinearJsonValue | null;
	/** The agent session's unique URL slug. */
	slugId?: string | null;
	/** The comment in another thread that started this session. Use comment for the session’s own thread. Null means no separate source comment is recorded, or that comment is no longer available. */
	sourceComment?: LinearCommentSummary | null;
	/** JSON object describing the integration, application, or automation that created this session. Available keys depend on the source type; agentSessionMetadata.sourceCommentId can identify the comment that converted an existing thread into a session. Null when no source metadata is recorded. */
	sourceMetadata?: LinearJsonValue | null;
	/** The time this session most recently became active. A new user turn can make a completed session active again and replace this value, so it is not necessarily the session’s original start time. Null means the session has not started. */
	startedAt?: string | null;
	/** The current session status: pending, active, stopping, awaitingInput, complete, error, or stale. A completed session can become active again when a new turn starts. */
	status?: string | null;
	/** The session title, generated automatically, set by the owning OAuth application, or set by the session's creator. Null if no title is set. */
	summary?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL to the agent session page in the Linear app. Null when no issue is associated. */
	url?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearAgentSessionConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearAgentSession> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** An external link associated with an agent session. */
export type LinearAgentSessionExternalLinkSummary = {
	/** Label for the link. */
	label?: string | null;
	/** The URL of the external resource. */
	url?: string | null;
};

/** The agent session created or updated by a mutation. */
export type LinearAgentSessionPayload = {
	/** The agent session that was created or updated. */
	agentSession?: LinearAgentSession | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A record of an agent’s work and its conversation with users. A session belongs to one app user and may be linked to an issue or comment thread. Your agent publishes activities to report progress and results, and can attach external links and a plan. status reflects the latest activity, so the… */
export type LinearAgentSessionSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** Reusable instructions that guide the Linear Agent when a user selects the skill. body contains the instructions, while title, icon, and color identify the skill in Linear. A skill may be personal, shared with a team, or shared with the workspace. Teams can inherit skills from a parent team; edit… */
export type LinearAgentSkill = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The skill instructions in markdown format. */
	body?: string | null;
	/** Hex color for the skill icon. Null if no color is set. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the skill. */
	creator?: LinearUserSummary | null;
	/** The skill's description. Null if no description has been generated. */
	description?: string | null;
	/** The icon of the skill. Null if no icon is set. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The parent-team skill this skill was inherited from. Null if the skill is not inherited. */
	inheritedFrom?: LinearAgentSkillSummary | null;
	/** The user who last updated the skill. Null if unknown. */
	lastUpdatedBy?: LinearUserSummary | null;
	/** The time the skill was last used by anyone in the workspace. Null if it has never been used. */
	lastUsedAt?: string | null;
	/** The user who owns the skill. */
	owner?: LinearUserSummary | null;
	/** Recorded skill uses across the workspace in the last 30 days. Updated on use and refreshed periodically as older uses expire, so the count can lag the current 30-day window. */
	recentUsageCount?: number | null;
	/** Whether a skill without a team is shared across the workspace. When false and teamId is null, only the owner can use it. */
	shared?: boolean | null;
	/** The skill's unique URL slug. */
	slugId?: string | null;
	/** Team that can use the skill. Null for personal or workspace-wide skills. */
	teamId?: string | null;
	/** The skill's title. */
	title?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearAgentSkillConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearAgentSkill> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an agent skill mutation. */
export type LinearAgentSkillPayload = {
	/** The agent skill that was created or updated. */
	agentSkill?: LinearAgentSkill | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Reusable instructions that guide the Linear Agent when a user selects the skill. body contains the instructions, while title, icon, and color identify the skill in Linear. A skill may be personal, shared with a team, or shared with the workspace. Teams can inherit skills from a parent team; edit… */
export type LinearAgentSkillSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The skill's title. */
	title?: string | null;
};

/** Public display information for an OAuth application, including its developer and branding. id identifies the application record; clientId is the identifier used in OAuth authorization requests. This object contains no client secret or access token. */
export type LinearApplication = {
	/** OAuth application's client ID. */
	clientId?: string | null;
	/** Description of the application. Null if none is configured. */
	description?: string | null;
	/** Name of the developer. */
	developer?: string | null;
	/** URL of the developer's website, homepage, or documentation. */
	developerUrl?: string | null;
	/** OAuth application's ID. */
	id?: string | null;
	/** URL of the application icon. Null if no icon is configured. */
	imageUrl?: string | null;
	/** Application name. */
	name?: string | null;
};

/** Archived search results and related records serialized for Linear's client. External integrations can read the search connection's nodes instead. */
export type LinearArchiveResponse = {
	/** A JSON-encoded array of archived model records. An empty payload is the string `[]`. */
	archive?: string | null;
	/** Database schema version used by Linear's client to interpret the serialized records. External integrations can ignore it. */
	databaseVersion?: number | null;
	/** Model types whose dependencies are included in the archive. Empty when no dependency groups are included. */
	includesDependencies?: Array<string> | null;
	/** Number of archived issues for issue search, or serialized records (including related records) for document and project search. This is not the total search match count. */
	totalCount?: number | null;
};

/** A recently archived integration. */
export type LinearArchivedIntegrationPayload = {
	/** The time at which the integration was archived. */
	archivedAt?: string | null;
	/** Whether the integration had full code access. */
	codeAccess?: boolean | null;
	/** The enterprise URL if this is a GitHub Enterprise Cloud integration. */
	enterpriseUrl?: string | null;
	/** The external identifier of the connected GitHub organization. */
	externalOrgId?: string | null;
	/** The unique identifier of the integration. */
	id?: string | null;
	/** The avatar URL of the connected GitHub organization. */
	orgAvatarUrl?: string | null;
	/** The login name of the connected GitHub organization. */
	orgLogin?: string | null;
	/** The integration service type. */
	service?: string | null;
};

/** A link from an issue to an external resource, such as a pull request, support ticket, design, or web page. The same URL can be attached to several issues, but only once per issue. Integration-created attachments can carry source-specific metadata and sync behavior beyond a basic link. */
export type LinearAttachment = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The first available metadata message body as a JSON-encoded ProseMirror document. Null if the body is missing, empty, or cannot be parsed. */
	bodyData?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The Linear user who created the attachment. Null if no user is recorded or the account was deleted. */
	creator?: LinearUserSummary | null;
	/** The external user credited with creating the attachment. Null if none is recorded or the external user was deleted. */
	externalUserCreator?: LinearExternalUserSummary | null;
	/** Whether attachments from the same source application should be visually grouped together in the Linear issue detail view. */
	groupBySource?: boolean | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue this attachment belongs to. */
	issue?: LinearIssueSummary | null;
	/** Details supplied by the source, such as ticket messages, named attributes, or pull request status. The available keys depend on the integration; treat missing keys as unavailable rather than assuming every attachment has the same shape. */
	metadata?: LinearJsonValue | null;
	/** The issue this attachment was moved from, for example when its issue was marked as a duplicate. Null if no original issue is recorded. The issue field identifies where the attachment belongs now. */
	originalIssue?: LinearIssueSummary | null;
	/** Details identifying the application or integration that created the attachment. Null if no source is recorded. */
	source?: LinearJsonValue | null;
	/** Raw source type from source.type, such as github, slack, or oauthClient. Returns unknown when no source is recorded. */
	sourceType?: string | null;
	/** Subtitle displayed below the title. Null if none is set. */
	subtitle?: string | null;
	/** Title displayed for the attachment. */
	title?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** Resource URL, unique among attachments on the same issue. */
	url?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearAttachmentConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearAttachment> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an attachment mutation. */
export type LinearAttachmentPayload = {
	/** The attachment created or updated by the operation. */
	attachment?: LinearAttachment | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of an attachment sources query. */
export type LinearAttachmentSourcesPayload = {
	/** A unique list of all source types used in this workspace. */
	sources?: LinearJsonValue | null;
};

/** A link from an issue to an external resource, such as a pull request, support ticket, design, or web page. The same URL can be attached to several issues, but only once per issue. Integration-created attachments can carry source-specific metadata and sync behavior beyond a basic link. */
export type LinearAttachmentSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Title displayed for the attachment. */
	title?: string | null;
};

/** A workspace audit event, such as a sign-in, permission change, or export. Records the actor, request details, and action-specific metadata; requires audit log access. */
export type LinearAuditEntry = {
	/** The user that caused the audit entry to be created. */
	actor?: LinearUserSummary | null;
	/** The ID of the user that caused the audit entry to be created. */
	actorId?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The ISO 3166-1 alpha-2 country code derived from the request IP address. Null if geo-location could not be determined. */
	countryCode?: string | null;
	/** The time at which the entity was created. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The IP address of the actor at the time the audited action was performed. Null if the IP was not captured. */
	ip?: string | null;
	/** JSON object with details captured for this action, such as the affected resource's ID or changed settings. Its keys depend on type and may refer to resources that have since changed or been deleted. Null when no metadata was recorded. */
	metadata?: LinearJsonValue | null;
	/** The workspace the audit log belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** Request details such as user agent, location, authentication method, or integration. Null if unavailable. */
	requestInformation?: LinearJsonValue | null;
	/** Action identifier. Query auditEntryTypes for supported values and their descriptions. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearAuditEntryConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearAuditEntry> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** An audit event identifier and its meaning. */
export type LinearAuditEntryType = {
	/** Description of the audit entry type. */
	description?: string | null;
	/** The audit entry type. */
	type?: string | null;
};

/** A sign-in session for the authenticated account, with device details and the most recently recorded location and activity. Location is inferred from request IP information, and activity timestamps may lag the latest request. Use isCurrentSession to distinguish this request's session and id with… */
export type LinearAuthenticationSessionResponse = {
	/** Detected browser type. Null when unknown. */
	browserType?: string | null;
	/** Browser or desktop client name. Null when unknown. */
	client?: string | null;
	/** Country codes observed on requests from this session. These describe the session's recorded IP locations and may include VPN or proxy locations. */
	countryCodes?: Array<string> | null;
	/** The time at which the entity was created. */
	createdAt?: string | null;
	/** Detailed name of the session including version information, derived from the user agent. */
	detailedName?: string | null;
	/** UUID of the sign-in session. Use this with logoutSession to revoke it. */
	id?: string | null;
	/** Last recorded IP address for the session. Null when unavailable. */
	ip?: string | null;
	/** Whether this session is the one used to make the current API request. */
	isCurrentSession?: boolean | null;
	/** Last recorded activity time. Activity is recorded periodically, so this may lag the most recent request. */
	lastActiveAt?: string | null;
	/** City, region, and country inferred from the recorded IP address. Null when unavailable. */
	location?: string | null;
	/** City inferred from the last recorded IP address. Null when unavailable. */
	locationCity?: string | null;
	/** Country inferred from the last recorded IP address. Null when unavailable. */
	locationCountry?: string | null;
	/** Country code inferred from the last recorded IP address. Null when unavailable. */
	locationCountryCode?: string | null;
	/** Region inferred from the last recorded IP address. Null when unavailable. */
	locationRegionCode?: string | null;
	/** Display name inferred from the client and operating system, such as a browser on a named OS or Linear iOS. Uses an unknown-device label when there is not enough request information. */
	name?: string | null;
	/** Operating system inferred from the User-Agent header. Null when unknown. */
	operatingSystem?: string | null;
	/** Service used for logging in. */
	service?: string | null;
	/** Type of application used to authenticate. */
	type?: string | null;
	/** Time when the session details were last saved. */
	updatedAt?: string | null;
	/** Last recorded User-Agent header. Null when unavailable. */
	userAgent?: string | null;
};

/** A message in a discussion on an issue, document, project, initiative, or update. A thread consists of a root comment and replies whose parent points to that root. Resolution belongs to the root comment; replies do not form additional nested threads. */
export type LinearComment = {
	/** The earliest agent session associated with this comment. Null if none exists. */
	agentSession?: LinearAgentSessionSummary | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The comment’s content as Markdown. This is the message text; quotedText, when present, identifies the separate passage being discussed. */
	body?: string | null;
	/** The bot credited with the comment. Null when a Linear user is credited instead. */
	botActor?: LinearActorBotSummary | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The document content that the comment is associated with. Null if the comment belongs to a different parent entity type. Used for inline comments on documents. */
	documentContent?: LinearDocumentContentSummary | null;
	/** The ID of the document content that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	documentContentId?: string | null;
	/** The time the comment was last edited by its author. Null if the comment has not been edited since creation. */
	editedAt?: string | null;
	/** The external discussion synced with this root comment. Null for replies and unsynced comments. */
	externalThread?: LinearSyncedExternalThreadSummary | null;
	/** The external user who wrote the comment, when the comment was created through an integration such as Slack or Intercom. Null for comments created by workspace users. */
	externalUser?: LinearExternalUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	initiative?: LinearInitiativeSummary | null;
	/** The ID of the initiative that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	initiativeId?: string | null;
	/** The initiative update that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	initiativeUpdate?: LinearInitiativeUpdateSummary | null;
	/** The ID of the initiative update that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	initiativeUpdateId?: string | null;
	/** The issue that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	issue?: LinearIssueSummary | null;
	/** The ID of the issue that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	issueId?: string | null;
	/** The user on whose behalf the comment was created, such as when an agent posts for a user. This attribution is separate from the comment's author. Null when no user is attributed or the attributed user is archived or inaccessible. */
	onBehalfOf?: LinearUserSummary | null;
	/** The root comment of this reply’s thread. Null for a root comment. */
	parent?: LinearCommentSummary | null;
	/** UUID of the root comment of this reply’s thread. Null for a root comment. */
	parentId?: string | null;
	/** The project that the comment is associated with. Used for project-level discussion threads. Null if the comment belongs to a different parent entity type. */
	project?: LinearProjectSummary | null;
	/** The ID of the project that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	projectId?: string | null;
	/** The project update that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	projectUpdate?: LinearProjectUpdateSummary | null;
	/** The ID of the project update that the comment is associated with. Null if the comment belongs to a different parent entity type. */
	projectUpdateId?: string | null;
	/** The text that this comment references, used for inline comments on documents or issue descriptions. Null for standard comments that do not quote specific text. */
	quotedText?: string | null;
	/** Emoji reactions grouped by emoji type, including the individual reaction IDs and user information. Use reactions when you need the full Reaction objects, for example to remove a specific reaction. */
	reactionData?: LinearJsonValue | null;
	/** Reactions associated with the comment. */
	reactions?: Array<LinearReactionSummary> | null;
	/** The time this root comment’s thread was marked resolved. Null for an unresolved thread and for replies. A resolved thread does not need to have a resolvingComment. */
	resolvedAt?: string | null;
	/** The reply selected as the resolution. Null if no resolving reply was selected, even when the thread is resolved. */
	resolvingComment?: LinearCommentSummary | null;
	/** UUID of the reply selected as the resolution. Null if none was selected. */
	resolvingCommentId?: string | null;
	/** The user who resolved the thread. Null if unresolved, this is a reply, or the user was deleted. */
	resolvingUser?: LinearUserSummary | null;
	/** The external services the comment is synced with. */
	syncedWith?: Array<LinearExternalEntityInfoSummary> | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL that opens the comment in Linear, including its comment anchor. The viewer must still have access to the resource containing the comment. */
	url?: string | null;
	/** The Linear user who wrote the comment. Null if no user is recorded or the account was deleted. */
	user?: LinearUserSummary | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearCommentConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearComment> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a comment mutation. */
export type LinearCommentPayload = {
	/** The comment that was created or updated. */
	comment?: LinearComment | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A message in a discussion on an issue, document, project, initiative, or update. A thread consists of a root comment and replies whose parent points to that root. Resolution belongs to the root comment; replies do not form additional nested threads. */
export type LinearCommentSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** Return type for contact mutations. */
export type LinearContactPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Result of queuing a workspace CSV export. Success confirms scheduling; the download link is sent by email when ready. */
export type LinearCreateCsvExportReportPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A saved set of filters for issues, projects, initiatives, or updates. A view can be personal or shared and can be placed in a team, project, or initiative. Its filters choose the matching items; separate view preferences control how those items are grouped, sorted, and displayed. */
export type LinearCustomView = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The hex color code of the custom view icon. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who originally created the custom view. */
	creator?: LinearUserSummary | null;
	/** The description of the custom view. */
	description?: string | null;
	/** The filter applied to feed items in the custom view. When set, this view displays feed items (updates) instead of issues. */
	feedItemFilterData?: LinearJsonValue | null;
	/** The saved issue filter used when modelName is Issue. This selects matching issues; layout, grouping, and ordering are stored in view preferences rather than this filter. */
	filterData?: LinearJsonValue | null;
	/** [Internal] The timezone captured when the view was created. Missing values use UTC. */
	filterTimezone?: string | null;
	/** The icon of the custom view. Can be an emoji or a decorative icon identifier. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The filter applied to initiatives in the custom view. When set, this view displays initiatives instead of issues. */
	initiativeFilterData?: LinearJsonValue | null;
	/** The entity type this view displays. Determined by which filter is set: "Project" if projectFilterData is set, "Initiative" if initiativeFilterData is set, "FeedItem" if feedItemFilterData is set, or "Issue" by default. */
	modelName?: string | null;
	/** The name of the custom view, displayed in the sidebar and navigation. */
	name?: string | null;
	/** The workspace of the custom view. */
	organization?: LinearOrganizationSummary | null;
	/** The workspace’s saved default display settings for this view, or null if none exist. Personal overrides take precedence; use viewPreferencesValues for the effective settings for you. */
	organizationViewPreferences?: LinearViewPreferencesSummary | null;
	/** The user who owns the custom view. For personal views, only the owner can see and edit the view. */
	owner?: LinearUserSummary | null;
	/** The saved project filter. When present, this view displays projects and modelName is Project, taking precedence over the initiative and update filters. */
	projectFilterData?: LinearJsonValue | null;
	/** Whether the view is shared rather than personal. Sharing makes the view available to people in its scope; it does not grant access to issues, projects, or other items they could not otherwise see. */
	shared?: boolean | null;
	/** Short ID used in the view’s URL. Generated on creation. */
	slugId?: string | null;
	/** The team the view belongs to. Null for views without a team scope, or when you cannot access the associated team. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user who last updated the custom view. Null if the updater's account has been deleted. */
	updatedBy?: LinearUserSummary | null;
	/** Your saved display overrides for this view, or null if you have none. These are the stored overrides; use viewPreferencesValues to read the effective settings after defaults are applied. */
	userViewPreferences?: LinearViewPreferencesSummary | null;
	/** The display settings that apply to you after combining system defaults, workspace defaults, and your personal overrides. Use this for rendering a view; the separate preferences fields expose the stored records you can edit. */
	viewPreferencesValues?: LinearViewPreferencesValuesSummary | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearCustomViewConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearCustomViewListItem> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a custom view subscribers check. */
export type LinearCustomViewHasSubscribersPayload = {
	/** Whether the custom view has subscribers. */
	hasSubscribers?: boolean | null;
};

/** A saved set of filters for issues, projects, initiatives, or updates. A view can be personal or shared and can be placed in a team, project, or initiative. Its filters choose the matching items; separate view preferences control how those items are grouped, sorted, and displayed. */
export type LinearCustomViewListItem = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The hex color code of the custom view icon. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who originally created the custom view. */
	creator?: LinearUserSummary | null;
	/** The description of the custom view. */
	description?: string | null;
	/** The filter applied to feed items in the custom view. When set, this view displays feed items (updates) instead of issues. */
	feedItemFilterData?: LinearJsonValue | null;
	/** The saved issue filter used when modelName is Issue. This selects matching issues; layout, grouping, and ordering are stored in view preferences rather than this filter. */
	filterData?: LinearJsonValue | null;
	/** [Internal] The timezone captured when the view was created. Missing values use UTC. */
	filterTimezone?: string | null;
	/** The icon of the custom view. Can be an emoji or a decorative icon identifier. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The filter applied to initiatives in the custom view. When set, this view displays initiatives instead of issues. */
	initiativeFilterData?: LinearJsonValue | null;
	/** The entity type this view displays. Determined by which filter is set: "Project" if projectFilterData is set, "Initiative" if initiativeFilterData is set, "FeedItem" if feedItemFilterData is set, or "Issue" by default. */
	modelName?: string | null;
	/** The name of the custom view, displayed in the sidebar and navigation. */
	name?: string | null;
	/** The workspace of the custom view. */
	organization?: LinearOrganizationSummary | null;
	/** The workspace’s saved default display settings for this view, or null if none exist. Personal overrides take precedence; use viewPreferencesValues for the effective settings for you. */
	organizationViewPreferences?: LinearViewPreferencesSummary | null;
	/** The user who owns the custom view. For personal views, only the owner can see and edit the view. */
	owner?: LinearUserSummary | null;
	/** The saved project filter. When present, this view displays projects and modelName is Project, taking precedence over the initiative and update filters. */
	projectFilterData?: LinearJsonValue | null;
	/** Whether the view is shared rather than personal. Sharing makes the view available to people in its scope; it does not grant access to issues, projects, or other items they could not otherwise see. */
	shared?: boolean | null;
	/** Short ID used in the view’s URL. Generated on creation. */
	slugId?: string | null;
	/** The team the view belongs to. Null for views without a team scope, or when you cannot access the associated team. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user who last updated the custom view. Null if the updater's account has been deleted. */
	updatedBy?: LinearUserSummary | null;
	/** Your saved display overrides for this view, or null if you have none. These are the stored overrides; use viewPreferencesValues to read the effective settings after defaults are applied. */
	userViewPreferences?: LinearViewPreferencesSummary | null;
};

/** The result of a custom view mutation. */
export type LinearCustomViewPayload = {
	/** The custom view that was created or updated. */
	customView?: LinearCustomView | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A saved set of filters for issues, projects, initiatives, or updates. A view can be personal or shared and can be placed in a team, project, or initiative. Its filters choose the matching items; separate view preferences control how those items are grouped, sorted, and displayed. */
export type LinearCustomViewSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the custom view, displayed in the sidebar and navigation. */
	name?: string | null;
};

/** A customer company whose requests help you prioritize work. Customer needs link its feedback to issues or projects, while status, tier, revenue, and size describe the account. Domains and external IDs match incoming requests and integration records to the same customer. */
export type LinearCustomer = {
	/** An approximate count of the customer’s distinct requests, counting multiple needs for the same issue or project once. The count is updated separately and may lag recent changes; use needs to inspect the individual records. */
	approximateNeedCount?: number | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Business email domains used to match requests to this customer. Domains must be unique across customers in the workspace, including archived customers; public email domains are not allowed. */
	domains?: Array<string> | null;
	/** Customer identifiers in external systems. Each ID must be unique across customers in the workspace, including archived customers. */
	externalIds?: Array<string> | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The integration that manages this customer's data (e.g., Intercom, Salesforce). Null if the customer is not managed by any data source integration. */
	integration?: LinearIntegrationSummary | null;
	/** URL of the customer's logo image. Null if no logo has been uploaded. */
	logoUrl?: string | null;
	/** The external ID selected as the primary data source. When set, it must be in externalIds. Null when no primary source has been selected. */
	mainSourceId?: string | null;
	/** The display name of the customer organization. */
	name?: string | null;
	/** The list of customer needs (product requests and feedback) associated with this customer. */
	needs?: Array<LinearCustomerNeedSummary> | null;
	/** The workspace member assigned as the owner of this customer. Null if no owner has been assigned. App users cannot be set as customer owners. */
	owner?: LinearUserSummary | null;
	/** Annual revenue in whole units of the workspace’s configured revenue currency. Null if not provided; the value remains annual when the UI displays monthly revenue. */
	revenue?: number | null;
	/** The number of employees or seats at the customer organization. Null if size data has not been provided. May be synced from an external data source such as a CRM integration. */
	size?: number | null;
	/** The ID of the Slack channel linked to this customer for communication. Null if no Slack channel has been associated. Must be unique across all customers in the workspace. */
	slackChannelId?: string | null;
	/** A unique, human-readable URL slug for the customer. Automatically generated and used in customer page URLs. */
	slugId?: string | null;
	/** The current lifecycle status of the customer. Defaults to the first status by position when a customer is created without an explicit status. */
	status?: LinearCustomerStatusSummary | null;
	/** The workspace-defined customer tier used for prioritization. Null if no tier has been assigned. */
	tier?: LinearCustomerTierSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL of the customer's page in the Linear application. */
	url?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearCustomerConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearCustomer> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** A request or piece of feedback optionally associated with a customer and linked to work. It can include a written message, priority, and an attachment pointing to the original conversation. Multiple needs can connect the same customer to the same work, preserving each source of feedback. */
export type LinearCustomerNeed = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The issue attachment linked to this need. Populated when the need originates from an intake source (e.g., Slack, Intercom) or when a URL is manually provided. Provides a link back to the original source of the customer feedback. Mutually exclusive with projectAttachment. */
	attachment?: LinearAttachmentSummary | null;
	/** Manually supplied feedback in Markdown. Null if no body was set; content also includes feedback extracted from the source attachment. */
	body?: string | null;
	/** An optional comment providing additional context for this need. Null if the need was not created from or associated with a specific comment. */
	comment?: LinearCommentSummary | null;
	/** The effective Markdown content shown for this customer need. Returns the manually stored body when present, otherwise falls back to content extracted from the source attachment. Null if no content is available. */
	content?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user recorded as the creator of this customer request. Null if no creator was recorded or the user was deleted. */
	creator?: LinearUserSummary | null;
	/** The customer organization this need belongs to. Null if the need has not yet been associated with a customer. */
	customer?: LinearCustomerSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue linked to this request. Null for requests linked directly to a project or another source. */
	issue?: LinearIssueSummary | null;
	/** The original issue recorded when this request moved during an issue merge. Moving the request explicitly with customerNeedUpdate clears this reference. Null when no original issue is recorded or that issue was deleted. */
	originalIssue?: LinearIssueSummary | null;
	/** Whether the customer need is important or not. 0 = Not important, 1 = Important. */
	priority?: number | null;
	/** The project linked to this request, either directly or through its issue. Null if no project is associated. */
	project?: LinearProjectSummary | null;
	/** The project attachment linked to this need. Populated when the need originates from an intake source or when a URL is manually provided for a project-level need. Provides a link back to the original source of the customer feedback. Mutually exclusive with attachment. */
	projectAttachment?: LinearProjectAttachmentSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL of the source attachment linked to this need, if any. Returns the URL from either the issue attachment or project attachment. Null if the need has no attached source. */
	url?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearCustomerNeedArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearCustomerNeed | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearCustomerNeedConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearCustomerNeed> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Return type for customer need mutations. */
export type LinearCustomerNeedPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The customer need entity that was created or updated by the mutation. */
	need?: LinearCustomerNeed | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A request or piece of feedback optionally associated with a customer and linked to work. It can include a written message, priority, and an attachment pointing to the original conversation. Multiple needs can connect the same customer to the same work, preserving each source of feedback. */
export type LinearCustomerNeedSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** Return type for customer need update mutations, including any related needs that were also updated. */
export type LinearCustomerNeedUpdatePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The customer need entity that was created or updated by the mutation. */
	need?: LinearCustomerNeed | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** Additional customer needs from the same customer on the same issue/project that were updated when applyPriorityToRelatedNeeds was set. */
	updatedRelatedNeeds?: Array<LinearCustomerNeed> | null;
};

/** Return type for customer mutations. */
export type LinearCustomerPayload = {
	/** The customer entity that was created or updated by the mutation. */
	customer?: LinearCustomer | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A stage in your customer lifecycle, such as Trial, Active, or Churned. These statuses are defined for the workspace and assigned to customer records. The first status by position is the default for customers created without an explicit status. */
export type LinearCustomerStatus = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The color of the status indicator in the UI, as a HEX string (e.g., '#ff0000'). */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** An optional description explaining what this status represents in the customer lifecycle. */
	description?: string | null;
	/** The user-facing display name of the status shown in the UI. Defaults to the internal name if not explicitly set. */
	displayName?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The internal name of the status. Used as the default display name if no displayName is explicitly set. */
	name?: string | null;
	/** The sort position of the status in the workspace's customer lifecycle flow. Lower values appear first. Collisions are automatically resolved by redistributing positions. */
	position?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearCustomerStatusConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearCustomerStatus> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Return type for customer status mutations. */
export type LinearCustomerStatusPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The customer status entity that was created or updated by the mutation. */
	status?: LinearCustomerStatus | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A stage in your customer lifecycle, such as Trial, Active, or Churned. These statuses are defined for the workspace and assigned to customer records. The first status by position is the default for customers created without an explicit status. */
export type LinearCustomerStatusSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The internal name of the status. Used as the default display name if no displayName is explicitly set. */
	name?: string | null;
};

/** A customer company whose requests help you prioritize work. Customer needs link its feedback to issues or projects, while status, tier, revenue, and size describe the account. Domains and external IDs match incoming requests and integration records to the same customer. */
export type LinearCustomerSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The display name of the customer organization. */
	name?: string | null;
};

/** A workspace-defined customer segment, such as a service tier or account category. Assign tiers to customers to filter and prioritize their requests. Names identify the tiers, while position controls their display order. */
export type LinearCustomerTier = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The color of the tier indicator in the UI, as a HEX string (e.g., '#ff0000'). */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** An optional description explaining what this tier represents and its intended use for customer segmentation. */
	description?: string | null;
	/** The user-facing display name of the tier shown in the UI. Defaults to the internal name if not explicitly set. */
	displayName?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The internal name of the tier. Must be unique within the workspace. Used as the default display name if no displayName is explicitly set. */
	name?: string | null;
	/** The sort position of the tier in the workspace's customer tier ordering. Lower values appear first. Collisions are automatically resolved by redistributing positions. */
	position?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearCustomerTierConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearCustomerTier> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Return type for customer tier mutations. */
export type LinearCustomerTierPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The customer tier entity that was created or updated by the mutation. */
	tier?: LinearCustomerTier | null;
};

/** A workspace-defined customer segment, such as a service tier or account category. Assign tiers to customers to filter and prioritize their requests. Names identify the tiers, while position controls their display order. */
export type LinearCustomerTierSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The internal name of the tier. Must be unique within the workspace. Used as the default display name if no displayName is explicitly set. */
	name?: string | null;
};

/** A scheduled period of work for a team. Issues can belong to one cycle at a time, and unfinished work can move into the next cycle when the current one closes. Use the history arrays to track scope and completion over time, and progress for the cycle’s current progress. */
export type LinearCycle = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Time the cycle was automatically archived. Null if it has not been auto-archived. */
	autoArchivedAt?: string | null;
	/** The time the cycle was closed, or null while it is upcoming or active. A cycle can close before its originally scheduled end, for example when the next cycle is started early. */
	completedAt?: string | null;
	/** Daily completed issue counts. Entries align with issueCountHistory. */
	completedIssueCountHistory?: Array<number> | null;
	/** Daily completed scope, weighted by the team’s estimation settings. Entries align with scopeHistory. */
	completedScopeHistory?: Array<number> | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Description of the cycle’s goals. Null if none is set. */
	description?: string | null;
	/** Time the cycle ends. Completing a cycle early moves this time to its completion time. */
	endsAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Daily started scope, weighted by the team’s estimation settings. Entries align with scopeHistory. */
	inProgressScopeHistory?: Array<number> | null;
	/** The parent team’s cycle that this cycle inherits. Null if this cycle is not inherited. */
	inheritedFrom?: LinearCycleSummary | null;
	/** Whether the cycle is currently active. A cycle is active if the current time is between its start and end dates and it has not been completed. */
	isActive?: boolean | null;
	/** Whether the cycle has not yet started. True if the cycle's start date is in the future. */
	isFuture?: boolean | null;
	/** Whether this cycle is the next upcoming (not yet started) cycle for the team. */
	isNext?: boolean | null;
	/** Whether the cycle's end date has passed. */
	isPast?: boolean | null;
	/** Whether this cycle is the most recently completed cycle for the team. */
	isPrevious?: boolean | null;
	/** Daily snapshots of the total number of issues in the cycle, starting with its first day. The corresponding positions in completedIssueCountHistory and the scope histories describe the same days. */
	issueCountHistory?: Array<number> | null;
	/** The custom name of the cycle. If not set, the cycle is displayed using its number (e.g., "Cycle 5"). */
	name?: string | null;
	/** Automatically assigned cycle number, unique within the team. */
	number?: number | null;
	/** The cycle’s progress from 0 to 1. Completed work contributes fully and started work contributes 25%; triage, canceled, and duplicate issues are excluded. Uses estimates when their total is nonzero and otherwise uses issue counts. Returns 0 for no eligible work, and 0.999 instead of 1 when open… */
	progress?: number | null;
	/** Daily snapshots of the cycle’s total scope, using the team’s estimation settings. This can change as work is added, removed, or re-estimated; it is not a fixed commitment captured at the start. */
	scopeHistory?: Array<number> | null;
	/** The time the cycle starts. Cycle scheduling uses the team’s time zone, so local start times can have different UTC offsets across daylight-saving changes. */
	startsAt?: string | null;
	/** The team that owns the cycle. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearCycleArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearCycle | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The payload returned by cycle mutations. */
export type LinearCyclePayload = {
	/** The cycle that was created or updated. */
	cycle?: LinearCycle | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A scheduled period of work for a team. Issues can belong to one cycle at a time, and unfinished work can move into the next cycle when the current one closes. Use the history arrays to track scope and completion over time, and progress for the cycle’s current progress. */
export type LinearCycleSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The custom name of the cycle. If not set, the cycle is displayed using its number (e.g., "Cycle 5"). */
	name?: string | null;
};

/** The result of a delete mutation. The mutation determines whether the resource is deleted immediately or scheduled for deletion. */
export type LinearDeletePayload = {
	/** The ID of the resource targeted by the delete operation. Use this to remove the resource from your local state after a successful mutation. */
	entityId?: string | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Registry metadata for one dependency package version. */
export type LinearDependencyPackageMetadataResult = {
	/** SPDX license identifier. Null if the registry doesn't report one. */
	license?: string | null;
	/** Package name, echoed back from the request. */
	name?: string | null;
	/** When this version was published. Null if the registry doesn't report it. */
	publishedAt?: string | null;
	/** Package version, echoed back from the request. */
	version?: string | null;
	/** Downloads for the package across all versions during the registry's last-week interval. Null when unavailable, including failed lookups or skipped uncached lookups for batches containing more than 20 scoped npm package names. Cached counts can be up to a day old. */
	weeklyDownloads?: number | null;
};

/** A document for longer-form context, such as a project brief or an issue’s supporting notes. Its metadata identifies the owner and containing resource, while content returns the body as Markdown. Access depends on both its location and any document sharing restrictions. */
export type LinearDocument = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The hex color of the document icon. Null if no custom color has been set. */
	color?: string | null;
	/** The document’s current body as Markdown, or null if no content is stored. Metadata such as title and owner is returned separately on the document. */
	content?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the document. Null if the creator's account has been deleted. */
	creator?: LinearUserSummary | null;
	/** The UUID of the document’s separate content record. Use this ID for document-content history or comments attached to the content, rather than the document’s own UUID. Null if no content record exists. */
	documentContentId?: string | null;
	/** What users other than the owner can do with a document that is not personal: edit, comment, or view. People shared on the document with a higher role keep it. Null on a personal document, which only its owner and the people it is shared with can access. */
	generalAccess?: string | null;
	/** The time the document was hidden from its default resource view. Null when it is not hidden. Hiding is separate from trashing or archiving and does not remove the document’s content. */
	hiddenAt?: string | null;
	/** The icon of the document, either a decorative icon type or an emoji string. Null if no icon has been set. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative that the document is associated with. Null if the document belongs to a different parent entity type. */
	initiative?: LinearInitiativeSummary | null;
	/** The issue that the document is associated with. Null if the document belongs to a different parent entity type. */
	issue?: LinearIssueSummary | null;
	/** The last template recorded as applied to this document. Later edits to the template do not replace the document’s content. Null if no template is recorded or it was deleted. */
	lastAppliedTemplate?: LinearTemplateSummary | null;
	/** The user responsible for the document. Assigning an owner also subscribes them to updates. Null if no owner is assigned or the account was deleted; ownership is distinct from who last edited the document. */
	owner?: LinearUserSummary | null;
	/** The document this page (sub-document) is nested under. Null for a top-level document. */
	parentDocument?: LinearDocumentSummary | null;
	/** The user whose personal space holds the document, who owns and manages it. Null if the document belongs to a different parent entity type. */
	personalUser?: LinearUserSummary | null;
	/** The project that the document is associated with. Null if the document belongs to a different parent entity type. */
	project?: LinearProjectSummary | null;
	/** The release that the document is associated with. Null if the document belongs to a different parent entity type. */
	release?: LinearReleaseSummary | null;
	/** Unique short identifier used in the document’s URL. */
	slugId?: string | null;
	/** The document’s position among resources in its container, with lower values first. Documents and external links can share this ordering, so use their sortOrder values together when reproducing a resource list. */
	sortOrder?: number | null;
	/** The position of the page among the other pages of its parent document, with lower values first. Null if the document is not a page. */
	subDocumentSortOrder?: number | null;
	/** The team that the document is associated with. Null if the document belongs to a different parent entity type. */
	team?: LinearTeamSummary | null;
	/** The title of the document. An empty string indicates an untitled document. */
	title?: string | null;
	/** True if the document is in the trash; null otherwise. Trashed documents are archived and can be restored. */
	trashed?: boolean | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user who last updated the document. Null if the user's account has been deleted. */
	updatedBy?: LinearUserSummary | null;
	/** The canonical url for the document. */
	url?: string | null;
	/** What people who can open a document in a public team, or in a project with a public team, but are not members of its teams can do with it: edit, comment, or view. Never above general access. Null means the same as general access, and is always null on a personal document. */
	workspaceAccess?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearDocumentArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearDocument | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearDocumentConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearDocument> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Saved-version metadata for one DocumentContent record, ordered newest first. An empty history means no accessible saved versions were found. */
export type LinearDocumentContentHistoryPayload = {
	/** The document content history entries. */
	history?: Array<LinearDocumentContentHistoryType> | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Metadata for a saved version of rich-text content. The capture time identifies the content state, while actorIds identifies users whose edits contributed to it. This public type does not include the historical body. */
export type LinearDocumentContentHistoryType = {
	/** UUIDs of users whose edits are included in this version. */
	actorIds?: Array<string> | null;
	/** The time of the content state captured in this version. It can precede createdAt because saving a new edit may first record the previously stored state. */
	contentDataSnapshotAt?: string | null;
	/** Time the history entry was saved. */
	createdAt?: string | null;
	/** The identifier of the document content that this history entry snapshots. */
	documentContentId?: string | null;
	/** The unique identifier of the document content history entry. */
	id?: string | null;
};

/** The rich-text content of a resource, such as an issue description or document body, stored separately from that resource’s metadata. Read content for Markdown that your integration can display or process. contentState is the serialized collaborative-editing state and is not Markdown. */
export type LinearDocumentContentSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** The result of a document mutation. */
export type LinearDocumentPayload = {
	/** The document that was created or updated. */
	document?: LinearDocument | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of document search results. Read nodes for the matched documents and pageInfo to continue paging. totalCount is the size of the limited candidate set, not an exact workspace-wide match count. */
export type LinearDocumentSearchPayload = {
	/** Serialized archived documents on this page and their archived projects, for Linear’s client. For normal API reads, select the document fields you need from nodes instead. */
	archivePayload?: LinearArchiveResponse | null;
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearDocumentSearchResult> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
	/** Number of candidates retrieved that match the document filter, before pagination. Search caps candidates, so this is not an exact count of all matching documents. */
	totalCount?: number | null;
};

/** A document returned by search, with the same fields as Document plus search metadata. The meaning of metadata.score depends on the query’s ordering. */
export type LinearDocumentSearchResult = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The hex color of the document icon. Null if no custom color has been set. */
	color?: string | null;
	/** The document’s current body as Markdown, or null if no content is stored. Metadata such as title and owner is returned separately on the document. */
	content?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the document. Null if the creator's account has been deleted. */
	creator?: LinearUserSummary | null;
	/** The UUID of the document’s separate content record. Use this ID for document-content history or comments attached to the content, rather than the document’s own UUID. Null if no content record exists. */
	documentContentId?: string | null;
	/** What users other than the owner can do with a document that is not personal: edit, comment, or view. People shared on the document with a higher role keep it. Null on a personal document, which only its owner and the people it is shared with can access. */
	generalAccess?: string | null;
	/** The time the document was hidden from its default resource view. Null when it is not hidden. Hiding is separate from trashing or archiving and does not remove the document’s content. */
	hiddenAt?: string | null;
	/** The icon of the document, either a decorative icon type or an emoji string. Null if no icon has been set. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative that the document is associated with. Null if the document belongs to a different parent entity type. */
	initiative?: LinearInitiativeSummary | null;
	/** The issue that the document is associated with. Null if the document belongs to a different parent entity type. */
	issue?: LinearIssueSummary | null;
	/** The last template recorded as applied to this document. Later edits to the template do not replace the document’s content. Null if no template is recorded or it was deleted. */
	lastAppliedTemplate?: LinearTemplateSummary | null;
	/** score reflects relevance by default, or can contain timestamp milliseconds when orderBy selects createdAt or updatedAt. Compare scores only within the same query and ordering. context is an empty object retained for compatibility. */
	metadata?: LinearJsonValue | null;
	/** The user responsible for the document. Assigning an owner also subscribes them to updates. Null if no owner is assigned or the account was deleted; ownership is distinct from who last edited the document. */
	owner?: LinearUserSummary | null;
	/** The document this page (sub-document) is nested under. Null for a top-level document. */
	parentDocument?: LinearDocumentSummary | null;
	/** The user whose personal space holds the document, who owns and manages it. Null if the document belongs to a different parent entity type. */
	personalUser?: LinearUserSummary | null;
	/** The project that the document is associated with. Null if the document belongs to a different parent entity type. */
	project?: LinearProjectSummary | null;
	/** The release that the document is associated with. Null if the document belongs to a different parent entity type. */
	release?: LinearReleaseSummary | null;
	/** Unique short identifier used in the document’s URL. */
	slugId?: string | null;
	/** The document’s position among resources in its container, with lower values first. Documents and external links can share this ordering, so use their sortOrder values together when reproducing a resource list. */
	sortOrder?: number | null;
	/** The position of the page among the other pages of its parent document, with lower values first. Null if the document is not a page. */
	subDocumentSortOrder?: number | null;
	/** The team that the document is associated with. Null if the document belongs to a different parent entity type. */
	team?: LinearTeamSummary | null;
	/** The title of the document. An empty string indicates an untitled document. */
	title?: string | null;
	/** True if the document is in the trash; null otherwise. Trashed documents are archived and can be restored. */
	trashed?: boolean | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user who last updated the document. Null if the user's account has been deleted. */
	updatedBy?: LinearUserSummary | null;
	/** The canonical url for the document. */
	url?: string | null;
	/** What people who can open a document in a public team, or in a project with a public team, but are not members of its teams can do with it: edit, comment, or view. Never above general access. Null means the same as general access, and is always null on a personal document. */
	workspaceAccess?: string | null;
};

/** A document for longer-form context, such as a project brief or an issue’s supporting notes. Its metadata identifies the owner and containing resource, while content returns the body as Markdown. Access depends on both its location and any document sharing restrictions. */
export type LinearDocumentSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The title of the document. An empty string indicates an untitled document. */
	title?: string | null;
};

/** An address that routes incoming email into Linear issues. Team addresses use a team directly; template addresses use an issue template; Asks addresses add a request workflow with replies and optional automatic messages. Use emailAddress when configuring email forwarding or sending requests.… */
export type LinearEmailIntakeAddress = {
	/** The unique routing token within the intake address. Use emailAddress for the full address to send email to. */
	address?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the intake address. Null if the creator is unavailable. */
	creator?: LinearUserSummary | null;
	/** Whether issues created from emails sent to this address are automatically converted into customer requests, linking the sender as a customer contact. */
	customerRequestsEnabled?: boolean | null;
	/** The full email address, including the domain, to which incoming emails can be sent. */
	emailAddress?: string | null;
	/** Whether the email address is enabled. */
	enabled?: boolean | null;
	/** The address your requesters use, such as support@example.com, before your mail provider forwards messages to emailAddress. It can also provide the custom sending domain for Asks replies. Configure the actual forwarding rule with your mail provider. Null means no customer-facing forwarding… */
	forwardingEmailAddress?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Custom message sent when the issue is canceled. Null uses the default reply. */
	issueCanceledAutoReply?: string | null;
	/** Whether to email the requester when their issue is canceled. */
	issueCanceledAutoReplyEnabled?: boolean | null;
	/** Custom message sent when the issue is completed. Null uses the default reply. */
	issueCompletedAutoReply?: string | null;
	/** Whether to email the requester when their issue is completed. */
	issueCompletedAutoReplyEnabled?: boolean | null;
	/** Custom message sent when a request creates an issue. Null uses the default reply. */
	issueCreatedAutoReply?: string | null;
	/** Whether to email an acknowledgment when a request creates an issue. */
	issueCreatedAutoReplyEnabled?: boolean | null;
	/** The time an incoming email was last processed successfully. Null if none has been processed. */
	lastUsedAt?: string | null;
	/** The workspace that the email address is associated with. */
	organization?: LinearOrganizationSummary | null;
	/** Whether to reopen completed or canceled issues when a substantive email reply is received. */
	reopenOnReply?: boolean | null;
	/** Whether replies to Asks requests can be sent by email. */
	repliesEnabled?: boolean | null;
	/** The sender name for outgoing Asks emails. Null if no custom name is set. */
	senderName?: string | null;
	/** The custom sending domain for outgoing Asks email, including the DNS records needed to verify it. Read canSendFromCustomDomain to determine whether verification is complete. Null means no custom sending domain is configured. */
	sesDomainIdentity?: LinearSesDomainIdentitySummary | null;
	/** The team that receives incoming requests directly. Null when the destination comes from a template or Asks web settings. */
	team?: LinearTeamSummary | null;
	/** The issue template used for incoming requests. Null when this address routes directly to a team. */
	template?: LinearTemplateSummary | null;
	/** The type of the email address. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** Whether the commenter's name is included in the email replies. */
	useUserNamesInReplies?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearEmailIntakeAddressConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearEmailIntakeAddress> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an email intake address mutation. */
export type LinearEmailIntakeAddressPayload = {
	/** The email address that was created or updated. */
	emailIntakeAddress?: LinearEmailIntakeAddress | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of requesting custom sending domain verification. */
export type LinearEmailIntakeAddressRefreshSesDomainStatusPayload = {
	/** Whether a verification check was queued. False if no custom domain is configured or it is already verified. */
	success?: boolean | null;
};

/** A custom image emoji available throughout a workspace. Use its name in reactions and its url to display the image. Standard Unicode emoji do not have Emoji records. */
export type LinearEmoji = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who uploaded the emoji. Null if none is recorded or the account was deleted. */
	creator?: LinearUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The unique name of the custom emoji within the workspace. */
	name?: string | null;
	/** The workspace that the emoji belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** How the emoji was added: user for an upload, or slack for an import from Slack. */
	source?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL of the uploaded image for this custom emoji. */
	url?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearEmojiConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearEmoji> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a custom emoji mutation. */
export type LinearEmojiPayload = {
	/** The emoji that was created. */
	emoji?: LinearEmoji | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A resource link that points from a Linear entity to content hosted elsewhere, such as a design file, dashboard, or external document. label is the text shown in Linear and url is the destination. Each link belongs to one parent, and sortOrder positions it alongside that parent’s other links and… */
export type LinearEntityExternalLink = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the link. Null if the creator is unavailable. */
	creator?: LinearUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The parent initiative. Null if the link belongs to another kind of resource. */
	initiative?: LinearInitiativeSummary | null;
	/** The link's label. */
	label?: string | null;
	/** The parent project. Null if the link belongs to another kind of resource. */
	project?: LinearProjectSummary | null;
	/** The sort order of this link within the parent entity's resources list. Links are sorted together with documents and other resources attached to the entity. */
	sortOrder?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The link's URL. */
	url?: string | null;
};

/** The result of an entity external link mutation. */
export type LinearEntityExternalLinkPayload = {
	/** The link that was created or updated. */
	entityExternalLink?: LinearEntityExternalLink | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A reference from a Linear entity to a Jira issue or epic, GitHub issue, or Slack message. id belongs to the external service; metadata provides the identifiers or links needed to interpret it. This is a reference, not a full copy of the external record or a guarantee that it is still accessible. */
export type LinearExternalEntityInfoSummary = {
	/** Identifier in the external service: a Jira issue ID, GitHub issue node ID, or Slack message timestamp. */
	id?: string | null;
};

/** A person or bot identified through an external service, such as Slack, Jira, or GitHub. Scoped to a workspace and used to attribute issues, comments, and reactions received through integrations. */
export type LinearExternalUser = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** A URL to the external user's avatar image. Null if no avatar is available from the external service. */
	avatarUrl?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The name shown when attributing activity to this external user. It is not a unique identifier. */
	displayName?: string | null;
	/** The external user's email address, in lowercase. Null if unavailable. */
	email?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The last time the external user was seen interacting with Linear through their external service. Defaults to the creation time and is updated on subsequent interactions. */
	lastSeen?: string | null;
	/** The external user's full name. */
	name?: string | null;
	/** The workspace that the external user belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearExternalUserConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearExternalUser> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** A person or bot identified through an external service, such as Slack, Jira, or GitHub. Scoped to a workspace and used to attribute issues, comments, and reactions received through integrations. */
export type LinearExternalUserSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The external user's full name. */
	name?: string | null;
};

/** A personal sidebar bookmark or folder. The type identifies the target, and the corresponding relation contains the bookmarked entity. Folders organize favorites without changing the underlying entities or other users’ sidebars. */
export type LinearFavorite = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The favorited custom view. */
	customView?: LinearCustomViewSummary | null;
	/** The favorited customer. */
	customer?: LinearCustomerSummary | null;
	/** The favorited cycle. */
	cycle?: LinearCycleSummary | null;
	/** The favorited document. */
	document?: LinearDocumentSummary | null;
	/** The name of the folder. Only applies to favorites of type folder. */
	folderName?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The favorited initiative. */
	initiative?: LinearInitiativeSummary | null;
	/** The targeted tab of the initiative. */
	initiativeTab?: string | null;
	/** The favorited issue. */
	issue?: LinearIssueSummary | null;
	/** The favorited label. */
	label?: LinearIssueLabelSummary | null;
	/** The saved definition of a live folder whose contents are computed from your work. Includes version and root keys, plus a filter for roots that support it. These contents are not stored as child favorites. */
	liveFolderDefinition?: LinearJsonValue | null;
	/** The predefined live folder represented by this favorite. */
	liveFolderPreset?: string | null;
	/** The user who owns this favorite. Favorites are personal and only visible to their owner. */
	owner?: LinearUserSummary | null;
	/** The parent folder of the favorite. Null if the favorite is at the top level of the sidebar. Only favorites of type 'folder' can be parents. */
	parent?: LinearFavoriteSummary | null;
	/** The targeted tab of the release pipeline. */
	pipelineTab?: string | null;
	/** The team of the favorited predefined view. */
	predefinedViewTeam?: LinearTeamSummary | null;
	/** The type of favorited predefined view (e.g., 'allIssues', 'activeCycle', 'backlog', 'triage'). Only populated when the favorite type is 'predefinedView'. */
	predefinedViewType?: string | null;
	/** The favorited project. */
	project?: LinearProjectSummary | null;
	/** The favorited project label. */
	projectLabel?: LinearProjectLabelSummary | null;
	/** The targeted tab of the project. */
	projectTab?: string | null;
	/** [DEPRECATED] The favorited team of the project. */
	projectTeam?: LinearTeamSummary | null;
	/** The favorited release. */
	release?: LinearReleaseSummary | null;
	/** The favorited release note. */
	releaseNote?: LinearReleaseNoteSummary | null;
	/** The favorited release pipeline. */
	releasePipeline?: LinearReleasePipelineSummary | null;
	/** The position of this item in the user's favorites list. Lower values appear first. Used to maintain user-defined ordering within the sidebar. */
	sortOrder?: number | null;
	/** The favorited team. */
	team?: LinearTeamSummary | null;
	/** The type of entity this favorite references, such as 'issue', 'project', 'cycle', 'customView', 'document', 'folder', etc. Determines which associated entity field is populated. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** URL of the favorited entity. Folders return 'null' value. */
	url?: string | null;
	/** The favorited user. */
	user?: LinearUserSummary | null;
	/** The favorited loop. */
	workflowDefinition?: LinearWorkflowDefinitionSummary | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearFavoriteConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearFavorite> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Return type for favorite mutations. */
export type LinearFavoritePayload = {
	/** The favorite that was created or updated. */
	favorite?: LinearFavorite | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A personal sidebar bookmark or folder. The type identifies the target, and the corresponding relation contains the bookmarked entity. Folders organize favorites without changing the underlying entities or other users’ sidebars. */
export type LinearFavoriteSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

export type LinearFileUploadDeletePayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of a Front attachment mutation. */
export type LinearFrontAttachmentPayload = {
	/** The issue attachment that was created. */
	attachment?: LinearAttachment | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A team rule that moves linked issues to an issue status after a Git event. A rule for a matching target branch overrides the team’s default rule for that event. A branch-specific rule can have a null status to explicitly take no action. */
export type LinearGitAutomationState = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The Git event that triggers this automation rule (e.g., branch created, PR opened for review, or PR merged). */
	event?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue status to apply when the event occurs. A branch-specific rule can return null to take no action, overriding the team’s default for the same event. Default rules must have a status. */
	state?: LinearWorkflowStateSummary | null;
	/** Limits this rule to matching pull request target branches. Null makes it the default for branches without a matching rule for this event. */
	targetBranch?: LinearGitAutomationTargetBranchSummary | null;
	/** The team that this automation rule belongs to. Issues must belong to this team for the automation to apply. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of a git automation state mutation. */
export type LinearGitAutomationStatePayload = {
	/** The automation state that was created or updated. */
	gitAutomationState?: LinearGitAutomationState | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A team’s target-branch rule for Git automation. Exact names or regular expressions select pull request target branches; matching rules override defaults for the same event. */
export type LinearGitAutomationTargetBranch = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** An exact target-branch name, or an RE2 regular expression when isRegex is true. Use anchors such as ^release/ to constrain regular-expression matches. */
	branchPattern?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether the branch pattern should be interpreted as a regular expression. When false, the pattern is matched as an exact branch name. */
	isRegex?: boolean | null;
	/** The team that this target branch definition belongs to. The branch pattern is unique within a team. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of a git automation target branch mutation. */
export type LinearGitAutomationTargetBranchPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The Git target branch automation that was created or updated. */
	targetBranch?: LinearGitAutomationTargetBranch | null;
};

/** A team’s target-branch rule for Git automation. Exact names or regular expressions select pull request target branches; matching rules override defaults for the same event. */
export type LinearGitAutomationTargetBranchSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** GitHub commit connection and its webhook verification secret. */
export type LinearGitHubCommitIntegrationPayload = {
	/** GitHub-specific details for the operation. Populated by GitHub-related mutations only. */
	gitHub?: LinearGitHubIntegrationConnectDetails | null;
	/** The integration that was created or updated. */
	integration?: LinearIntegration | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The webhook secret to provide to GitHub. */
	webhookSecret?: string | null;
};

/** Whether the GitHub Enterprise Server app has connected during setup. */
export type LinearGitHubEnterpriseServerInstallVerificationPayload = {
	/** Whether Linear has received a connection from the app during this setup attempt. */
	success?: boolean | null;
};

/** Connection record and URLs needed to finish GitHub Enterprise Server setup. */
export type LinearGitHubEnterpriseServerPayload = {
	/** GitHub-specific details for the operation. Populated by GitHub-related mutations only. */
	gitHub?: LinearGitHubIntegrationConnectDetails | null;
	/** URL to install the registered GitHub App. */
	installUrl?: string | null;
	/** The integration that was created or updated. */
	integration?: LinearIntegration | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** URL to register the GitHub App on the Enterprise Server. */
	setupUrl?: string | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The webhook secret to provide to GitHub. */
	webhookSecret?: string | null;
};

/** GitHub-specific details that some integration mutations may return alongside the standard payload. Populated only by GitHub-related mutations. */
export type LinearGitHubIntegrationConnectDetails = {
	/** Full names ('owner/repo') of repositories whose existing GitHub Issues sync mappings would become inaccessible if the new GitHub App installation replaces the existing one. When non-empty the connect was halted; the client should surface the impact and re-call the mutation with `confirmReplace:… */
	lostRepositoryNames?: Array<string> | null;
};

/** Result of connecting GitLab. On success, use webhookSecret to configure the GitLab webhook. If success is false, the integration was not created and error fields explain the failed token or connectivity check; webhookSecret is then an empty string. */
export type LinearGitLabIntegrationCreatePayload = {
	/** Error message if the connection failed. */
	error?: string | null;
	/** Method and post-encoding upstream URI of the failed request, for debugging proxy allowlist rules (e.g. `GET /api/v4/projects/aire%2Fagents`). */
	errorRequest?: string | null;
	/** Response body from GitLab for debugging. */
	errorResponseBody?: string | null;
	/** Response headers from GitLab for debugging (JSON stringified). */
	errorResponseHeaders?: string | null;
	/** GitHub-specific details for the operation. Populated by GitHub-related mutations only. */
	gitHub?: LinearGitHubIntegrationConnectDetails | null;
	/** The integration that was created or updated. */
	integration?: LinearIntegration | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The webhook secret to provide to GitLab. */
	webhookSecret?: string | null;
};

/** GitLab connectivity check result, with diagnostic details when the check fails. */
export type LinearGitLabTestConnectionPayload = {
	/** Error message if the connection test failed. */
	error?: string | null;
	/** Method and post-encoding upstream URI of the failed request, for debugging proxy allowlist rules (e.g. `GET /api/v4/projects/aire%2Fagents`). */
	errorRequest?: string | null;
	/** Response body from GitLab for debugging. */
	errorResponseBody?: string | null;
	/** Response headers from GitLab for debugging (JSON stringified). */
	errorResponseHeaders?: string | null;
	/** GitHub-specific details for the operation. Populated by GitHub-related mutations only. */
	gitHub?: LinearGitHubIntegrationConnectDetails | null;
	/** The integration that was created or updated. */
	integration?: LinearIntegration | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of copying an external image into Linear storage. */
export type LinearImageUploadFromUrlPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The Linear asset URL after the image has been copied. Null if no upload is returned. */
	url?: string | null;
};

/** Return type for inbox notification updates. */
export type LinearInboxNotificationUpdatePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The requested notification after the update. */
	notification?: LinearNotification | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The notifications changed by the stack update. */
	updatedNotifications?: Array<LinearNotification> | null;
};

/** A strategic goal supported by projects and, optionally, sub-initiatives. An initiative has its own owner, lifecycle status, target date, and written updates. Linking a project to an initiative does not change the project’s teams or issue workflow. */
export type LinearInitiative = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The initiative's color. */
	color?: string | null;
	/** The time the initiative entered Completed status. Changing to any other status clears this value. Null when the initiative has no current completion time. */
	completedAt?: string | null;
	/** The full initiative overview in Markdown. Null if no overview has been set; description is the separate short summary. */
	content?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the initiative. */
	creator?: LinearUserSummary | null;
	/** A short plain-text summary of the initiative. Use content for its longer Markdown overview. Null if no summary is set. */
	description?: string | null;
	/** The document backing the initiative overview. Null if no overview has been set. */
	documentContent?: LinearDocumentContentSummary | null;
	/** The resolution of the reminder frequency. */
	frequencyResolution?: string | null;
	/** The overall health of the initiative, derived from the most recent initiative update. Possible values are onTrack, atRisk, or offTrack. Null if no health has been reported. */
	health?: string | null;
	/** The time at which the initiative health was last updated, typically when a new initiative update is posted. Null if health has never been set. */
	healthUpdatedAt?: string | null;
	/** The icon of the initiative. Can be an emoji or a decorative icon type. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Settings for all integrations associated with that initiative. */
	integrationsSettings?: LinearIntegrationsSettingsSummary | null;
	/** The IDs of the initiative labels associated with this initiative. */
	labelIds?: Array<string> | null;
	/** The most recent status update posted for this initiative. Null if no updates have been posted. */
	lastUpdate?: LinearInitiativeUpdateSummary | null;
	/** The team that leads the initiative and determines its visibility. An initiative without a lead team is visible at workspace level. Null if no lead team is assigned. */
	leadTeam?: LinearTeamSummary | null;
	/** The name of the initiative. */
	name?: string | null;
	/** The workspace of the initiative. */
	organization?: LinearOrganizationSummary | null;
	/** The user responsible for the initiative and its status updates. Null if no owner is assigned. */
	owner?: LinearUserSummary | null;
	/** The immediate parent initiative. Null if this is a top-level initiative. */
	parentInitiative?: LinearInitiativeSummary | null;
	/** The priority of the initiative. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** The sort order of the initiative within the workspace when ordered by priority. */
	prioritySortOrder?: number | null;
	/** The initiative's unique URL slug, used to construct human-readable URLs. */
	slugId?: string | null;
	/** The sort order of the initiative within the workspace. */
	sortOrder?: number | null;
	/** The time the initiative most recently entered Active status. This is refreshed if the initiative leaves Active and later returns to it. Null if no activation time has been recorded. */
	startedAt?: string | null;
	/** The lifecycle status of the initiative. One of Proposed, Planned, Active, Completed, Canceled. */
	status?: string | null;
	/** The estimated completion date of the initiative. Null if no target date is set. */
	targetDate?: string | null;
	/** The precision of targetDate: month, quarter, halfYear, or year. Null means an exact date or no target date. */
	targetDateResolution?: string | null;
	/** Whether the initiative is in the trash. Trashed initiatives are also archived and can be restored with initiativeUnarchive while they remain available. Null means the initiative is not trashed. */
	trashed?: boolean | null;
	/** The frequency at which to prompt for updates. When not set, reminders are inherited from workspace. */
	updateReminderFrequency?: number | null;
	/** The n-weekly frequency at which to prompt for updates. When not set, reminders are inherited from workspace. */
	updateReminderFrequencyInWeeks?: number | null;
	/** The day at which to prompt for updates. */
	updateRemindersDay?: string | null;
	/** The hour at which to prompt for updates. */
	updateRemindersHour?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The initiative’s URL in Linear. */
	url?: string | null;
	/** The initiative’s visibility, inherited from its lead team. Without a lead team, the initiative is public within the workspace. This does not make it accessible outside the workspace. */
	visibility?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearInitiativeArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearInitiative | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearInitiativeConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearInitiative> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an AI-generated initiative filter suggestion based on a text prompt. */
export type LinearInitiativeFilterSuggestionPayload = {
	/** The json filter that is suggested. */
	filter?: LinearJsonValue | null;
	/** The log id of the prompt that created this filter. */
	logId?: string | null;
};

/** A workspace label for categorizing initiatives. Labels can belong to groups; the group’s selection mode controls how many child labels can be applied together. */
export type LinearInitiativeLabel = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Hex color of the label, such as #EB5757. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the label. */
	creator?: LinearUserSummary | null;
	/** The label's description. */
	description?: string | null;
	/** The selection mode of this label group. Null for regular labels. Groups without a type use single-select behavior. */
	groupType?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether this is a group of child labels. Groups cannot be applied directly to issues, projects, or initiatives. */
	isGroup?: boolean | null;
	/** Time the label was last applied to an issue, project, or initiative. Null if it has never been applied. */
	lastAppliedAt?: string | null;
	/** The label's name. */
	name?: string | null;
	/** The workspace that the initiative label belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** The parent label group. Null for labels outside a group. The group’s groupType controls whether multiple children can be applied together. */
	parent?: LinearInitiativeLabelSummary | null;
	/** The user who retired the label. Retired labels cannot be applied to new initiatives but remain on existing ones. Null if the label is active. */
	retiredBy?: LinearUserSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearInitiativeLabelConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearInitiativeLabel> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an initiative label mutation. */
export type LinearInitiativeLabelPayload = {
	/** The label that was created or updated. */
	initiativeLabel?: LinearInitiativeLabel | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A workspace label for categorizing initiatives. Labels can belong to groups; the group’s selection mode controls how many child labels can be applied together. */
export type LinearInitiativeLabelSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The label's name. */
	name?: string | null;
};

/** The payload returned by the initiative mutations. */
export type LinearInitiativePayload = {
	/** The initiative that was created or updated. */
	initiative?: LinearInitiative | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A parent-child relation between two initiatives, forming a hierarchy. The initiative field is the parent and relatedInitiative is the child. Cycles and excessive nesting depth are prevented. */
export type LinearInitiativeRelation = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The parent initiative in this hierarchical relation. */
	initiative?: LinearInitiativeSummary | null;
	/** The child initiative in this hierarchical relation. */
	relatedInitiative?: LinearInitiativeSummary | null;
	/** The sort order of the child initiative within its parent initiative. */
	sortOrder?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user who created the parent-child relation. Null if no creator was recorded or the user was deleted. */
	user?: LinearUserSummary | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearInitiativeRelationConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearInitiativeRelation> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an initiative relation mutation. */
export type LinearInitiativeRelationPayload = {
	/** The initiative relation that was created or updated. */
	initiativeRelation?: LinearInitiativeRelation | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A strategic goal supported by projects and, optionally, sub-initiatives. An initiative has its own owner, lifecycle status, target date, and written updates. Linking a project to an initiative does not change the project’s teams or issue workflow. */
export type LinearInitiativeSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the initiative. */
	name?: string | null;
};

/** The association that includes a project in an initiative and stores its manual ordering there. A project can support multiple initiatives, but cannot be linked to both an initiative and one of its ancestors or descendants. */
export type LinearInitiativeToProject = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative that the project is associated with. */
	initiative?: LinearInitiativeSummary | null;
	/** The project that the initiative is associated with. */
	project?: LinearProjectSummary | null;
	/** The project’s manual position within the initiative, returned as a numeric string. Lower values appear first. */
	sortOrder?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearInitiativeToProjectConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearInitiativeToProject> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an initiative-to-project mutation. */
export type LinearInitiativeToProjectPayload = {
	/** The initiative-to-project association that was created or updated. */
	initiativeToProject?: LinearInitiativeToProject | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A published status report for an initiative. It combines a written message and reported health with a snapshot of the initiative’s projects, so readers can see what changed since the previous update. */
export type LinearInitiativeUpdate = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The update content in markdown format. */
	body?: string | null;
	/** Number of comments associated with the initiative update. */
	commentCount?: number | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Changes between the project snapshots captured by this initiative update and the previous update. These are changes at publication time, rather than changes since your last API request. Null if snapshot data is unavailable. */
	diff?: LinearJsonValue | null;
	/** Changes in the initiative's project snapshots since the previous update, in Markdown. Null if snapshot data is unavailable. */
	diffMarkdown?: string | null;
	/** The time the update was edited. */
	editedAt?: string | null;
	/** The health of the initiative at the time this update was posted. Possible values are onTrack, atRisk, or offTrack. */
	health?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative that this status update was posted to. */
	initiative?: LinearInitiativeSummary | null;
	/** Whether the diff between this update and the previous one should be hidden in the UI. Only used for legacy updates. Not settable in the UI. */
	isDiffHidden?: boolean | null;
	/** Whether this update's health is outdated based on its age and the initiative's update reminder schedule. */
	isStale?: boolean | null;
	/** Emoji reaction summary, grouped by emoji type. */
	reactionData?: LinearJsonValue | null;
	/** Reactions associated with the initiative update. */
	reactions?: Array<LinearReactionSummary> | null;
	/** The update's unique URL slug. */
	slugId?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL to the initiative update. */
	url?: string | null;
	/** The user who wrote the update. */
	user?: LinearUserSummary | null;
};

/** The result of archiving or restoring a resource. */
export type LinearInitiativeUpdateArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearInitiativeUpdate | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearInitiativeUpdateConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearInitiativeUpdate> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an initiative update mutation. */
export type LinearInitiativeUpdatePayload = {
	/** The initiative update that was created or updated. */
	initiativeUpdate?: LinearInitiativeUpdate | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of an initiative update reminder mutation. */
export type LinearInitiativeUpdateReminderPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A published status report for an initiative. It combines a written message and reported health with a snapshot of the initiative’s projects, so readers can see what changed since the previous update. */
export type LinearInitiativeUpdateSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** A configured connection between Linear and an external service. The service value distinguishes workspace connections, personal account connections, and destinations such as Slack notification channels. Connections can belong to a workspace, user, team, project, initiative, or view; the same… */
export type LinearIntegration = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user that added the integration. */
	creator?: LinearUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The workspace that the integration is associated with. */
	organization?: LinearOrganizationSummary | null;
	/** Service and connection type, such as slack, slackPersonal, github, or jira. */
	service?: string | null;
	/** Team that owns the connection. Null for connections scoped to the workspace, a user, or another resource. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearIntegrationConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearIntegration> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Next step after removing GitHub code access. */
export type LinearIntegrationGithubRemoveCodeAccessPayload = {
	/** Done if code access was removed; InstallBasicApp if the caller must complete the basic GitHub App installation flow. */
	action?: string | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
};

/** Result of comparing requested scopes with the scopes stored for an integration. This does not contact the provider or test whether its token is still valid. */
export type LinearIntegrationHasScopesPayload = {
	/** Whether the integration has the required scopes. */
	hasAllScopes?: boolean | null;
	/** Requested scopes not recorded on the integration. Empty when all requested scopes are present. */
	missingScopes?: Array<string> | null;
};

/** Result of an integration operation. Check success and any service-specific details before continuing setup. The integration can be absent on success, for example when the operation only disconnects a service or schedules work. */
export type LinearIntegrationPayload = {
	/** GitHub-specific details for the operation. Populated by GitHub-related mutations only. */
	gitHub?: LinearGitHubIntegrationConnectDetails | null;
	/** The integration that was created or updated. */
	integration?: LinearIntegration | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of an integration request mutation. */
export type LinearIntegrationRequestPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Slack workspace name refreshed from Slack. */
export type LinearIntegrationSlackWorkspaceNamePayload = {
	/** The current name of the Slack workspace. */
	name?: string | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A configured connection between Linear and an external service. The service value distinguishes workspace connections, personal account connections, and destinations such as Slack notification channels. Connections can belong to a workspace, user, team, project, initiative, or view; the same… */
export type LinearIntegrationSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** A link that makes an existing issue template available through an integration. foreignEntityId can restrict the link to a provider resource such as a Slack channel. This record does not copy the template; removing the link leaves the template and integration in place. */
export type LinearIntegrationTemplate = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** External resource that can use the template, such as a Slack channel ID. Null when the link has no resource scope. */
	foreignEntityId?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The integration that the template is associated with. */
	integration?: LinearIntegrationSummary | null;
	/** Issue template used when the integration creates an issue. */
	template?: LinearTemplateSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearIntegrationTemplateConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearIntegrationTemplate> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of an integration template mutation. */
export type LinearIntegrationTemplatePayload = {
	/** The link created between the template and integration. */
	integrationTemplate?: LinearIntegrationTemplate | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Notification preferences for one team, project, initiative, or custom view. These settings decide which events are sent through that destination's Slack or Microsoft Teams connection; they do not establish the connection themselves. A team can also have separate preferences for a particular… */
export type LinearIntegrationsSettings = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The team view these preferences apply to. Null for settings without a specific team view. */
	contextViewType?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative these settings apply to. Null for another destination type. */
	initiative?: LinearInitiativeSummary | null;
	/** Whether to send a Microsoft Teams message when a project update is created. */
	microsoftTeamsProjectUpdateCreated?: boolean | null;
	/** The project these settings apply to. Null for another destination type. */
	project?: LinearProjectSummary | null;
	/** Whether to send a Slack message when a top-level initiative comment is created. New settings default to true. Existing unset settings inherit the initiative update preference until first edited. */
	slackInitiativeCommentCreated?: boolean | null;
	/** Whether to send a Slack message when an initiative update is created. */
	slackInitiativeUpdateCreated?: boolean | null;
	/** Whether to send a Slack message when a new issue is added to triage. */
	slackIssueAddedToTriage?: boolean | null;
	/** Whether to send a Slack message when an issue enters the associated team or custom view. */
	slackIssueAddedToView?: boolean | null;
	/** Whether to send a Slack message when a comment is created on any of the project or team's issues. */
	slackIssueNewComment?: boolean | null;
	/** Whether to send a Slack message when an SLA is breached. */
	slackIssueSlaBreached?: boolean | null;
	/** Whether to send a Slack message when an SLA is at high risk. */
	slackIssueSlaHighRisk?: boolean | null;
	/** Whether to send a Slack message when any of the project or team's issues has a change in status. */
	slackIssueStatusChangedAll?: boolean | null;
	/** Whether to send a Slack message when any of the project or team's issues change to completed or canceled. */
	slackIssueStatusChangedDone?: boolean | null;
	/** Whether to send a Slack message when a top-level project comment is created. New settings default to true. Existing unset settings inherit the project update preference until first edited. */
	slackProjectCommentCreated?: boolean | null;
	/** Whether to send a Slack message when a project update is created. */
	slackProjectUpdateCreated?: boolean | null;
	/** Whether to send a new project update to team Slack channels. */
	slackProjectUpdateCreatedToTeam?: boolean | null;
	/** Whether to send a new project update to workspace Slack channel. */
	slackProjectUpdateCreatedToWorkspace?: boolean | null;
	/** The team these settings apply to. Null for another destination type. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The created or updated integration notification preferences. */
export type LinearIntegrationsSettingsPayload = {
	/** The settings that were created or updated. */
	integrationsSettings?: LinearIntegrationsSettings | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Notification preferences for one team, project, initiative, or custom view. These settings decide which events are sent through that destination's Slack or Microsoft Teams connection; they do not establish the connection themselves. A team can also have separate preferences for a particular… */
export type LinearIntegrationsSettingsSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** An issue is a work item owned by a team, with a title and a status in that team’s workflow. Use projects to group related work, cycles to plan when to work on it, and parent issues to organize sub-issues. The UUID stays the same when an issue moves between teams; its human-readable identifier… */
export type LinearIssue = {
	/** The time the issue was added to its current cycle. Changes when the cycle changes, and is null when the issue has no cycle. */
	addedToCycleAt?: string | null;
	/** The time the issue was added to its current project. Changes when the project changes, and is null when the issue has no project. */
	addedToProjectAt?: string | null;
	/** The time the issue was created in or moved to its current team. Use this to distinguish a team move from the issue’s original creation time. */
	addedToTeamAt?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The external user who requested creation of the Asks issue on behalf of the creator. */
	asksExternalUserRequester?: LinearExternalUserSummary | null;
	/** The internal user who requested creation of the Asks issue on behalf of the creator. */
	asksRequester?: LinearUserSummary | null;
	/** The user to whom the issue is assigned. Null if the issue is unassigned. */
	assignee?: LinearUserSummary | null;
	/** The time the issue was automatically archived under the team’s inactivity settings. Null if it was not auto-archived or has since been restored. */
	autoArchivedAt?: string | null;
	/** The time the issue was automatically closed after inactivity. Null if it has not been auto-closed or its status has changed since then. */
	autoClosedAt?: string | null;
	/** The bot that created the issue, if applicable. */
	botActor?: LinearActorBotSummary | null;
	/** A suggested Git branch name based on the issue’s identifier and title and your branch naming preferences. This generates a name; it does not create a branch in a repository. */
	branchName?: string | null;
	/** Time the issue entered a canceled or duplicate status. Cleared when it leaves those status types. */
	canceledAt?: string | null;
	/** Time the issue entered a completed status. Null when it is not completed. */
	completedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the issue. Null if the creator's account has been deleted or if the issue was created by an integration or system process. */
	creator?: LinearUserSummary | null;
	/** Number of linked attachments from supported customer support ticket systems. */
	customerTicketCount?: number | null;
	/** The cycle that the issue is associated with. Null if the issue is not part of any cycle. */
	cycle?: LinearCycleSummary | null;
	/** The agent delegated to work on the issue. Null if no agent is delegated. */
	delegate?: LinearUserSummary | null;
	/** The issue’s description as Markdown, or null if no description is stored. Use this field to read the content and IssueUpdateInput.description to replace it. */
	description?: string | null;
	/** [ALPHA] The document content representing this issue description. */
	documentContent?: LinearDocumentContentSummary | null;
	/** Due date in YYYY-MM-DD format, without a time or time zone. Null if no due date is set. */
	dueDate?: string | null;
	/** The numeric estimate in the team’s configured scale. For T-shirt estimates, the stored values 1, 2, 3, 5, and 8 correspond to XS through XL, with 13 and 21 for extended sizes. Zero is an explicit estimate; null means the issue has not been estimated. */
	estimate?: number | null;
	/** The external user who created the issue. Set when the issue was created via an integration (e.g., Slack, Intercom) on behalf of a non-Linear user. Null if the issue was created by a Linear user. */
	externalUserCreator?: LinearExternalUserSummary | null;
	/** The caller’s favorite for this issue. Null if the caller has not favorited it. */
	favorite?: LinearFavoriteSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue’s current human-readable identifier, such as ENG-123. It changes when the issue moves to another team; use id when you need a stable identifier. */
	identifier?: string | null;
	/** Whether this issue inherits shared access from its parent issue. */
	inheritsSharedAccess?: boolean | null;
	/** The integration service recorded as the source of this issue. Null when no integration source is recorded; this does not indicate whether the issue is currently syncing with an external service. */
	integrationSourceType?: string | null;
	/** The UUIDs of labels assigned to the issue. Use labels to read their names, colors, and groups, or use these IDs when comparing or updating label assignments. */
	labelIds?: Array<string> | null;
	/** The most recently applied issue template. This records where the issue’s defaults came from; subsequent edits to the template do not replace the issue’s current values. Null if no template is recorded or it was deleted. */
	lastAppliedTemplate?: LinearTemplateSummary | null;
	/** The issue’s number within its current team. Combine it with the team key to form an identifier such as ENG-123, or read the identifier field directly. Numbers are not necessarily consecutive. */
	number?: number | null;
	/** The parent issue. Null if this is a top-level issue or the parent is inaccessible. */
	parent?: LinearIssueSummary | null;
	/** Identifiers the issue used before it moved between teams. Use identifier for its current identifier and id for a UUID that remains stable across team moves. */
	previousIdentifiers?: Array<string> | null;
	/** The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** Display name for priority: No priority, Urgent, High, Medium, or Low. */
	priorityLabel?: string | null;
	/** The issue’s position within its priority group, with lower values first. This order is separate from sortOrder, which is used for other manually sorted lists. */
	prioritySortOrder?: number | null;
	/** The project that the issue is associated with. Null if the issue is not part of any project. */
	project?: LinearProjectSummary | null;
	/** Milestone within the issue’s project. Null if no milestone is assigned. */
	projectMilestone?: LinearProjectMilestoneSummary | null;
	/** Emoji reaction summary for the issue, grouped by emoji type. Contains the count and reacting user information for each emoji. */
	reactionData?: LinearJsonValue | null;
	/** Reactions associated with the issue. */
	reactions?: Array<LinearReactionSummary> | null;
	/** The recurring template that created the issue. Null if none is recorded or the template was deleted. */
	recurringIssueTemplate?: LinearTemplateSummary | null;
	/** Shared access metadata for this issue. */
	sharedAccess?: LinearIssueSharedAccessSummary | null;
	/** Deadline after which the current SLA is breached. Null if no SLA is set. */
	slaBreachesAt?: string | null;
	/** Time the current SLA enters high risk. Null if no SLA is set. */
	slaHighRiskAt?: string | null;
	/** Time the current SLA enters medium risk. Null if no SLA is set. */
	slaMediumRiskAt?: string | null;
	/** Time the current SLA started. Null if no SLA is set. */
	slaStartedAt?: string | null;
	/** How SLA days are counted: all for calendar days, or onlyBusinessDays for the team’s working days. */
	slaType?: string | null;
	/** The user who last snoozed the issue in triage. Null if no snoozing user is recorded, the snooze was cleared, or the user was deleted. */
	snoozedBy?: LinearUserSummary | null;
	/** Time until which the issue is hidden from triage. Null if it is not snoozed. */
	snoozedUntilAt?: string | null;
	/** The issue’s position in manually sorted lists, with lower values first. Use a value between two neighboring issues to place it between them; Linear may adjust positions to avoid collisions. */
	sortOrder?: number | null;
	/** The comment from which this issue was created. Null if none is recorded or the comment was deleted. */
	sourceComment?: LinearCommentSummary | null;
	/** Time the issue entered a started status. Cleared when moved back to triage, backlog, or an unstarted status. */
	startedAt?: string | null;
	/** Time the issue most recently entered triage. Null if it has never entered triage. */
	startedTriageAt?: string | null;
	/** The issue’s current status in its team’s workflow. The status name is customizable; its type identifies the workflow category, such as started or completed. */
	state?: LinearWorkflowStateSummary | null;
	/** The issue’s position among its parent’s direct sub-issues, with lower values first. Null for top-level issues. This order is independent of the issue’s position in team lists. */
	subIssueSortOrder?: number | null;
	/** The external services the issue is synced with. */
	syncedWith?: Array<LinearExternalEntityInfoSummary> | null;
	/** The team that owns the issue. Its settings determine the available statuses, estimation scale, and cycle schedule. */
	team?: LinearTeamSummary | null;
	/** The issue title. */
	title?: string | null;
	/** Whether the issue is in the trash: true for a trashed issue, null otherwise. Trashed issues are also archived and are scheduled for permanent deletion after the grace period. */
	trashed?: boolean | null;
	/** Time the issue last left triage. Null before triage is completed or after re-entering triage. */
	triagedAt?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL for opening this issue in Linear. Access to the page still depends on the viewer’s workspace and issue permissions. */
	url?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearIssueArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearIssue | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of creating or updating a batch of issues. The issues array contains the resulting issues, so you can read assigned identifiers and any values set by team defaults. */
export type LinearIssueBatchPayload = {
	/** The issues created or updated by the operation. */
	issues?: Array<LinearIssue> | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearIssueConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearIssue> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Suggested issue-view filters generated from a natural-language prompt. A suggestion can be absent when the prompt does not produce a filter. */
export type LinearIssueFilterSuggestionPayload = {
	/** The suggested filter configuration as JSON. Null if no filter was generated; inspect the suggestion before using it to change a saved view. */
	filter?: LinearJsonValue | null;
	/** The identifier of the prompt execution that generated the suggestion. Null if no execution identifier is returned. */
	logId?: string | null;
};

/** A job that brings issues and related data from another service into Linear. Import creation fetches the source data; mappings then choose how to create the Linear records. Processing continues asynchronously, so use status, progress, and error to follow the job rather than treating a mutation’s… */
export type LinearIssueImport = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Identifier of the user who started the import job. Can be used to query the user directly. Null if the user has been deleted. */
	creatorId?: string | null;
	/** File URL for the uploaded CSV for the import, if there is one. */
	csvFileUrl?: string | null;
	/** The display name of the import service. */
	displayName?: string | null;
	/** User readable error message, if one has occurred during the import. */
	error?: string | null;
	/** Structured import error with a code and optional messages and details. Null if no error is recorded. */
	errorMetadata?: LinearJsonValue | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The source-to-Linear mappings and import options, such as which users, statuses, or epics to use. The shape depends on the source service. Mapping data may be cleared after processing, so do not rely on it as a permanent record of imported entities. */
	mapping?: LinearJsonValue | null;
	/** Progress of the current import step, from 0 to 100. This is not an overall percentage across every stage and can reset as the job advances. Null when progress is not available. */
	progress?: number | null;
	/** Source service: asana, clubhouse (Shortcut), github, jira, linear (legacy), or linearV2. */
	service?: string | null;
	/** Source-specific details such as the Jira site and project, or Asana and Shortcut team names. */
	serviceMetadata?: LinearJsonValue | null;
	/** The current stage of the import. inProgress covers fetching and configuration; inProcess means Linear records are being created; complete means processing finished. notStarted, error, expired, and deleting describe the other lifecycle states. Read error or errorMetadata when the status is error. */
	status?: string | null;
	/** Name of the team to create when importing into a new team. Null when importing into an existing team. */
	teamName?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of checking whether an import from an external service can proceed. */
export type LinearIssueImportCheckPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The import job scheduled for deletion, including removal of the data it created. */
export type LinearIssueImportDeletePayload = {
	/** The import job with status deleting. Deletion continues asynchronously. */
	issueImport?: LinearIssueImport | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of validating a custom JQL query for a Jira import. */
export type LinearIssueImportJqlCheckPayload = {
	/** An approximate number of issues matching the JQL query. Null when the query is invalid or the count is unavailable. */
	count?: number | null;
	/** An error message returned by Jira when validating the JQL query. */
	error?: string | null;
	/** Returns true if the JQL query has been validated successfully, false otherwise */
	success?: boolean | null;
};

/** The result of an issue import mutation, containing the import job and a success indicator. */
export type LinearIssueImportPayload = {
	/** The import job that was created or updated. */
	issueImport?: LinearIssueImport | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the requested step was accepted. A true value does not mean the asynchronous import has finished. */
	success?: boolean | null;
};

/** A job that brings issues and related data from another service into Linear. Import creation fetches the source data; mappings then choose how to create the Linear records. Processing continues asynchronously, so use status, progress, and error to follow the job rather than treating a mutation’s… */
export type LinearIssueImportSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** The result of checking whether an issue import can be synced with its source service after import completes. */
export type LinearIssueImportSyncCheckPayload = {
	/** Returns true if the import can be synced, false otherwise */
	canSync?: boolean | null;
	/** An error message explaining why the import cannot be synced. Null when canSync is true. */
	error?: string | null;
};

/** A label for categorizing issues, such as Bug or Customer request. Labels can be available across the workspace or limited to a team, and can belong to groups that control whether one or several labels may be selected. Inherited labels are managed at their workspace or parent-team source. */
export type LinearIssueLabel = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Hex color of the label, such as #EB5757. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the label. Null if no creator is recorded or the account was deleted. */
	creator?: LinearUserSummary | null;
	/** The label's description. */
	description?: string | null;
	/** How labels in this group can be selected: singleSelect permits one child label per issue, while multiSelect permits several. Null for regular labels; a group without an explicit type behaves as singleSelect. */
	groupType?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The original workspace or parent-team label that this label was inherited from. Null if the label is not inherited. */
	inheritedFrom?: LinearIssueLabelSummary | null;
	/** Whether this is a group of child labels. Groups cannot be applied directly to issues, projects, or initiatives. */
	isGroup?: boolean | null;
	/** Time the label was last applied to an issue, project, or initiative. Null if it has never been applied. */
	lastAppliedAt?: string | null;
	/** The label's name. */
	name?: string | null;
	/** The group containing this label. Null if the label is not in a group. */
	parent?: LinearIssueLabelSummary | null;
	/** The user who retired the label. Null if none is recorded or the account was deleted. */
	retiredBy?: LinearUserSummary | null;
	/** The team that can use this label. Null for a workspace label available to all teams. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of a label mutation, containing the created or updated label and a success indicator. */
export type LinearIssueLabelPayload = {
	/** The label that was created or updated. */
	issueLabel?: LinearIssueLabel | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A label for categorizing issues, such as Bug or Customer request. Labels can be available across the workspace or limited to a team, and can belong to groups that control whether one or several labels may be selected. Inherited labels are managed at their workspace or parent-team source. */
export type LinearIssueLabelSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The label's name. */
	name?: string | null;
};

/** The result of an issue mutation. Read issue for the resulting values when the operation returns an issue; reminder creation can return success without an issue. */
export type LinearIssuePayload = {
	/** The issue returned by the mutation, with its resulting values. Null for operations that only return a success flag, such as issueReminder. */
	issue?: LinearIssue | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A mapping of an issue priority value to its human-readable label. */
export type LinearIssuePriorityValue = {
	/** Display name for the priority value. */
	label?: string | null;
	/** Priority value: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
};

/** A relationship between two issues, with issue as the source and relatedIssue as the target. For blocks, the source blocks the target; for duplicate, the source is a duplicate of the target. Related links have no meaningful direction, so read both an issue’s relations and inverseRelations to find… */
export type LinearIssueRelation = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The source issue. It blocks or duplicates relatedIssue when the relation has that type. */
	issue?: LinearIssueSummary | null;
	/** The target issue. It is blocked by the source for blocks, or is the original issue for duplicate. */
	relatedIssue?: LinearIssueSummary | null;
	/** Relation type: blocks, duplicate, related, or the deprecated similar. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearIssueRelationConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearIssueRelation> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The issue relation created, updated, or reused by a mutation. */
export type LinearIssueRelationPayload = {
	/** The issue relation that was created or updated. */
	issueRelation?: LinearIssueRelation | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of issue search results. Read nodes for the matched issues and pageInfo to continue paging. totalCount describes the retrieved candidate set and can be larger than the results remaining after an issue filter is applied. */
export type LinearIssueSearchPayload = {
	/** Serialized archived issues on this page and related archived records needed by Linear’s client. For normal API reads, select the issue fields you need from nodes instead. */
	archivePayload?: LinearArchiveResponse | null;
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearIssueSearchResult> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
	/** Number of candidates retrieved before filtering and pagination. Search caps candidates, so this is not an exact count of all matching issues. */
	totalCount?: number | null;
};

/** An issue returned by search, with the same fields as Issue plus search metadata. The meaning of metadata.score depends on the query’s ordering. */
export type LinearIssueSearchResult = {
	/** The time the issue was added to its current cycle. Changes when the cycle changes, and is null when the issue has no cycle. */
	addedToCycleAt?: string | null;
	/** The time the issue was added to its current project. Changes when the project changes, and is null when the issue has no project. */
	addedToProjectAt?: string | null;
	/** The time the issue was created in or moved to its current team. Use this to distinguish a team move from the issue’s original creation time. */
	addedToTeamAt?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The external user who requested creation of the Asks issue on behalf of the creator. */
	asksExternalUserRequester?: LinearExternalUserSummary | null;
	/** The internal user who requested creation of the Asks issue on behalf of the creator. */
	asksRequester?: LinearUserSummary | null;
	/** The user to whom the issue is assigned. Null if the issue is unassigned. */
	assignee?: LinearUserSummary | null;
	/** The time the issue was automatically archived under the team’s inactivity settings. Null if it was not auto-archived or has since been restored. */
	autoArchivedAt?: string | null;
	/** The time the issue was automatically closed after inactivity. Null if it has not been auto-closed or its status has changed since then. */
	autoClosedAt?: string | null;
	/** The bot that created the issue, if applicable. */
	botActor?: LinearActorBotSummary | null;
	/** A suggested Git branch name based on the issue’s identifier and title and your branch naming preferences. This generates a name; it does not create a branch in a repository. */
	branchName?: string | null;
	/** Time the issue entered a canceled or duplicate status. Cleared when it leaves those status types. */
	canceledAt?: string | null;
	/** Time the issue entered a completed status. Null when it is not completed. */
	completedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the issue. Null if the creator's account has been deleted or if the issue was created by an integration or system process. */
	creator?: LinearUserSummary | null;
	/** Number of linked attachments from supported customer support ticket systems. */
	customerTicketCount?: number | null;
	/** The cycle that the issue is associated with. Null if the issue is not part of any cycle. */
	cycle?: LinearCycleSummary | null;
	/** The agent delegated to work on the issue. Null if no agent is delegated. */
	delegate?: LinearUserSummary | null;
	/** The issue’s description as Markdown, or null if no description is stored. Use this field to read the content and IssueUpdateInput.description to replace it. */
	description?: string | null;
	/** [ALPHA] The document content representing this issue description. */
	documentContent?: LinearDocumentContentSummary | null;
	/** Due date in YYYY-MM-DD format, without a time or time zone. Null if no due date is set. */
	dueDate?: string | null;
	/** The numeric estimate in the team’s configured scale. For T-shirt estimates, the stored values 1, 2, 3, 5, and 8 correspond to XS through XL, with 13 and 21 for extended sizes. Zero is an explicit estimate; null means the issue has not been estimated. */
	estimate?: number | null;
	/** The external user who created the issue. Set when the issue was created via an integration (e.g., Slack, Intercom) on behalf of a non-Linear user. Null if the issue was created by a Linear user. */
	externalUserCreator?: LinearExternalUserSummary | null;
	/** The caller’s favorite for this issue. Null if the caller has not favorited it. */
	favorite?: LinearFavoriteSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue’s current human-readable identifier, such as ENG-123. It changes when the issue moves to another team; use id when you need a stable identifier. */
	identifier?: string | null;
	/** Whether this issue inherits shared access from its parent issue. */
	inheritsSharedAccess?: boolean | null;
	/** The integration service recorded as the source of this issue. Null when no integration source is recorded; this does not indicate whether the issue is currently syncing with an external service. */
	integrationSourceType?: string | null;
	/** The UUIDs of labels assigned to the issue. Use labels to read their names, colors, and groups, or use these IDs when comparing or updating label assignments. */
	labelIds?: Array<string> | null;
	/** The most recently applied issue template. This records where the issue’s defaults came from; subsequent edits to the template do not replace the issue’s current values. Null if no template is recorded or it was deleted. */
	lastAppliedTemplate?: LinearTemplateSummary | null;
	/** score reflects relevance by default, or can contain timestamp milliseconds when orderBy selects createdAt or updatedAt. Compare scores only within the same query and ordering. context is an empty object retained for compatibility. */
	metadata?: LinearJsonValue | null;
	/** The issue’s number within its current team. Combine it with the team key to form an identifier such as ENG-123, or read the identifier field directly. Numbers are not necessarily consecutive. */
	number?: number | null;
	/** The parent issue. Null if this is a top-level issue or the parent is inaccessible. */
	parent?: LinearIssueSummary | null;
	/** Identifiers the issue used before it moved between teams. Use identifier for its current identifier and id for a UUID that remains stable across team moves. */
	previousIdentifiers?: Array<string> | null;
	/** The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** Display name for priority: No priority, Urgent, High, Medium, or Low. */
	priorityLabel?: string | null;
	/** The issue’s position within its priority group, with lower values first. This order is separate from sortOrder, which is used for other manually sorted lists. */
	prioritySortOrder?: number | null;
	/** The project that the issue is associated with. Null if the issue is not part of any project. */
	project?: LinearProjectSummary | null;
	/** Milestone within the issue’s project. Null if no milestone is assigned. */
	projectMilestone?: LinearProjectMilestoneSummary | null;
	/** Emoji reaction summary for the issue, grouped by emoji type. Contains the count and reacting user information for each emoji. */
	reactionData?: LinearJsonValue | null;
	/** Reactions associated with the issue. */
	reactions?: Array<LinearReactionSummary> | null;
	/** The recurring template that created the issue. Null if none is recorded or the template was deleted. */
	recurringIssueTemplate?: LinearTemplateSummary | null;
	/** Shared access metadata for this issue. */
	sharedAccess?: LinearIssueSharedAccessSummary | null;
	/** Deadline after which the current SLA is breached. Null if no SLA is set. */
	slaBreachesAt?: string | null;
	/** Time the current SLA enters high risk. Null if no SLA is set. */
	slaHighRiskAt?: string | null;
	/** Time the current SLA enters medium risk. Null if no SLA is set. */
	slaMediumRiskAt?: string | null;
	/** Time the current SLA started. Null if no SLA is set. */
	slaStartedAt?: string | null;
	/** How SLA days are counted: all for calendar days, or onlyBusinessDays for the team’s working days. */
	slaType?: string | null;
	/** The user who last snoozed the issue in triage. Null if no snoozing user is recorded, the snooze was cleared, or the user was deleted. */
	snoozedBy?: LinearUserSummary | null;
	/** Time until which the issue is hidden from triage. Null if it is not snoozed. */
	snoozedUntilAt?: string | null;
	/** The issue’s position in manually sorted lists, with lower values first. Use a value between two neighboring issues to place it between them; Linear may adjust positions to avoid collisions. */
	sortOrder?: number | null;
	/** The comment from which this issue was created. Null if none is recorded or the comment was deleted. */
	sourceComment?: LinearCommentSummary | null;
	/** Time the issue entered a started status. Cleared when moved back to triage, backlog, or an unstarted status. */
	startedAt?: string | null;
	/** Time the issue most recently entered triage. Null if it has never entered triage. */
	startedTriageAt?: string | null;
	/** The issue’s current status in its team’s workflow. The status name is customizable; its type identifies the workflow category, such as started or completed. */
	state?: LinearWorkflowStateSummary | null;
	/** The issue’s position among its parent’s direct sub-issues, with lower values first. Null for top-level issues. This order is independent of the issue’s position in team lists. */
	subIssueSortOrder?: number | null;
	/** The external services the issue is synced with. */
	syncedWith?: Array<LinearExternalEntityInfoSummary> | null;
	/** The team that owns the issue. Its settings determine the available statuses, estimation scale, and cycle schedule. */
	team?: LinearTeamSummary | null;
	/** The issue title. */
	title?: string | null;
	/** Whether the issue is in the trash: true for a trashed issue, null otherwise. Trashed issues are also archived and are scheduled for permanent deletion after the grace period. */
	trashed?: boolean | null;
	/** Time the issue last left triage. Null before triage is completed or after re-entering triage. */
	triagedAt?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL for opening this issue in Linear. Access to the page still depends on the viewer’s workspace and issue permissions. */
	url?: string | null;
};

/** Metadata about an issue's shared access state, including which users the issue is shared with and any field restrictions for shared-only viewers. */
export type LinearIssueSharedAccessSummary = {
	/** Issue update fields the viewer cannot modify due to shared-only access. */
	disallowedIssueFields?: Array<string> | null;
	/** Whether this issue has been shared with users outside the team. */
	isShared?: boolean | null;
	/** The number of users this issue is shared with. */
	sharedWithCount?: number | null;
	/** Whether the viewer can access this issue only through issue sharing. */
	viewerHasOnlySharedAccess?: boolean | null;
};

/** An issue is a work item owned by a team, with a title and a status in that team’s workflow. Use projects to group related work, cycles to plan when to work on it, and parent issues to organize sub-issues. The UUID stays the same when an issue moves between teams; its human-readable identifier… */
export type LinearIssueSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue’s current human-readable identifier, such as ENG-123. It changes when the issue moves to another team; use id when you need a stable identifier. */
	identifier?: string | null;
	/** The issue title. */
	title?: string | null;
};

/** Return type for AI-generated issue title suggestions based on customer request content. */
export type LinearIssueTitleSuggestionFromCustomerRequestPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The AI-suggested issue title based on the customer request content. */
	title?: string | null;
};

/** The association between one issue and one release. An issue can belong to several releases, with a separate link for each pair. The link’s UUID is distinct from both the issue and release UUIDs. */
export type LinearIssueToRelease = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The issue that is linked to the release. */
	issue?: LinearIssueSummary | null;
	/** The release that the issue is linked to. */
	release?: LinearReleaseSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearIssueToReleaseConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearIssueToRelease> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The created link between an issue and a release. */
export type LinearIssueToReleasePayload = {
	/** The link that was created. */
	issueToRelease?: LinearIssueToRelease | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A Linear record of a project on a connected Jira site that has been imported, synced with a team, or both. id is the Linear UUID; externalId and key identify the project in Jira. team describes the active sync destination, while linearTeam can also identify the destination of the latest import.… */
export type LinearJiraProject = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The last reported error reading the project’s issue types and fields from Jira. Null when no error is recorded. */
	configurationError?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who linked the project or first imported it. For a link made by a background job, the user who connected the Jira site. Null if the user has been deleted. */
	creator?: LinearUserSummary | null;
	/** The Jira project ID, such as 10016. Unique only within one Jira site. */
	externalId?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Progress of the project’s latest import. */
	importStatus?: string | null;
	/** The number of issues the project's latest import created. Null until that import completes. */
	importedIssueCount?: number | null;
	/** The Jira integration of the site that hosts the project. */
	integration?: LinearIntegrationSummary | null;
	/** Whether issues created in the team go to this Jira project. A team has at most one default project, and only a two-way sync can be it. */
	isDefault?: boolean | null;
	/** The Jira project key, such as ENG. Jira admins can change it, and Linear then updates it. */
	key?: string | null;
	/** The project's newest import that the user can see, with its status, progress, and error. Null when the project has none. */
	latestImport?: LinearIssueImportSummary | null;
	/** The synced team, or the destination of the latest import if not syncing. Null if the team has not been created yet or the caller cannot access it. */
	linearTeam?: LinearTeamSummary | null;
	/** The Jira project name. */
	name?: string | null;
	/** The direction in which the project syncs with its team. Null when the project does not sync. */
	syncDirection?: string | null;
	/** The time at which sync last turned on for the project. Null if the project never synced. */
	syncEnabledAt?: string | null;
	/** Current sync state. afterImport means syncing will start after the running import completes. */
	syncStatus?: string | null;
	/** The Linear team the project syncs with. Null when the project does not sync with a team. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** Results of starting a batch of Jira project migrations. Each project is checked independently, so successful projects can start even when success is false for the batch. Follow each project's jiraProject and issueImport to track the background work; retry only the failed projects. */
export type LinearJiraProjectBatchMigratePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** One result per project, in input order. */
	projects?: Array<LinearJiraProjectMigrationResultSummary> | null;
	/** Whether every project is migrating. False when a project failed its checks; the projects that passed still started. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearJiraProjectConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearJiraProject> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result for one project in a Jira migration request, identified by its zero-based index. success means the requested migration is running or was already running with the same settings, not that the import finished. error explains a failed check, and the returned records let you track progress. */
export type LinearJiraProjectMigrationResultSummary = {
	/** The Jira project ID. Null when the project was not found on the site. */
	externalId?: string | null;
	/** The position of the project in the input, from 0. */
	index?: number | null;
	/** The number of issues the import reads, counted by the checks before it started. Null when the checks did not count them: for a project that only syncs, one that failed before the count, or one that was already migrating when the checks began. */
	issueCount?: number | null;
	/** The Jira project key, read from Jira when the checks counted the project's issues. Null when the project was not found on the site. */
	key?: string | null;
	/** The Jira project name. Null when the project was not found on the site. */
	name?: string | null;
	/** Whether the project is migrating: the migration started it, or an earlier call already migrates it as asked. */
	success?: boolean | null;
};

/** An activity notification sent to a workspace member. Its concrete type identifies the related entity, while type identifies the event that occurred. Read, snooze, and archive states belong to the recipient. The inbox can group several related notifications into one item. */
export type LinearNotification = {
	/** The concrete type. */
	__typename?: string | null;
	/** The user that caused the notification. Null if the notification was triggered by a non-user actor such as an integration, external user, or system event. */
	actor?: LinearUserSummary | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The bot that caused the notification. */
	botActor?: LinearActorBotSummary | null;
	/** The category of the notification. */
	category?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The time at which an email reminder for this notification was sent to the user. Null if no email reminder has been sent. */
	emailedAt?: string | null;
	/** The external user that caused the notification. Populated when the notification was triggered by an external user (e.g., a commenter from a connected integration like Slack or GitHub) rather than a Linear workspace member. */
	externalUserActor?: LinearExternalUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The time at which the user marked the notification as read. Null if the notification is unread. */
	readAt?: string | null;
	/** The time until which a notification is snoozed. After this time, the notification reappears in the user's inbox. Null if the notification is not currently snoozed. */
	snoozedUntilAt?: string | null;
	/** Notification type. Determines the kind of event that triggered this notification and which associated entity fields will be populated. */
	type?: string | null;
	/** The time at which a notification was unsnoozed. Null if the notification has not been unsnoozed. */
	unsnoozedAt?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The recipient user of this notification. */
	user?: LinearUserSummary | null;
};

/** The result of archiving or restoring a resource. */
export type LinearNotificationArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearNotification | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Return type for batch notification mutations that operate on multiple notifications at once. */
export type LinearNotificationBatchActionPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The notifications that were updated by the batch operation. */
	notifications?: Array<LinearNotification> | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Whether each delivery channel is enabled. A notification also needs its category enabled for that channel. */
export type LinearNotificationChannelPreferencesSummary = {
	/** Whether notifications are currently enabled for desktop. */
	desktop?: boolean | null;
	/** Whether notifications are currently enabled for email. */
	email?: boolean | null;
	/** Whether notifications are currently enabled for mobile. */
	mobile?: boolean | null;
	/** Whether notifications are currently enabled for Slack. */
	slack?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearNotificationConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearNotification> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Return type for notification mutations. */
export type LinearNotificationPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The notification that was updated. */
	notification?: LinearNotification | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A user’s subscription to events for one entity or view. Matching events can generate notifications while the subscription is active; the user’s notification preferences control how those notifications are delivered. The concrete subscription type identifies its target. */
export type LinearNotificationSubscription = {
	/** The concrete type. */
	__typename?: string | null;
	/** Whether the subscription is active. When inactive, no notifications are generated from this subscription even though it still exists. */
	active?: boolean | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The type of contextual view (e.g., active issues, backlog) that further scopes a team notification subscription. Null if the subscription is not associated with a specific view type. */
	contextViewType?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The custom view that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	customView?: LinearCustomViewSummary | null;
	/** The customer that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	customer?: LinearCustomerSummary | null;
	/** The cycle that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	cycle?: LinearCycleSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether initiative update notifications also include updates from sub-initiatives. Applies only when initiative updates are enabled and the workspace supports sub-initiatives. */
	includeSubInitiativeUpdates?: boolean | null;
	/** The initiative that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	initiative?: LinearInitiativeSummary | null;
	/** The issue label that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	label?: LinearIssueLabelSummary | null;
	/** The project that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	project?: LinearProjectSummary | null;
	/** The user who will receive notifications from this subscription. */
	subscriber?: LinearUserSummary | null;
	/** The team that this notification subscription is scoped to. Null if the subscription targets a different entity type. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user that this notification subscription is scoped to, for user-specific view subscriptions. Null if the subscription targets a different entity type. */
	user?: LinearUserSummary | null;
	/** The type of user-specific view that further scopes a user notification subscription. Null if the subscription is not associated with a user view type. */
	userContextViewType?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearNotificationSubscriptionConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearNotificationSubscription> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a notification subscription mutation. */
export type LinearNotificationSubscriptionPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The notification subscription that was created or updated. This controls which notifications the user receives for the associated entity. */
	notificationSubscription?: LinearNotificationSubscription | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** An OAuth application created and managed by another OAuth application through this API. id identifies the record for management mutations, while clientId identifies it in OAuth flows. The returned object includes branding, redirect URIs, grant capabilities, and webhook settings, but no secrets.… */
export type LinearOAuthApplication = {
	/** The client ID used during OAuth authorization flows. */
	clientId?: string | null;
	/** The time at which the OAuth application was created. */
	createdAt?: string | null;
	/** Description shown during authorization, up to 1,000 characters. Null if not set. */
	description?: string | null;
	/** Name of the developer or company that built the OAuth application. */
	developer?: string | null;
	/** URL of the developer's website, homepage, or documentation. */
	developerUrl?: string | null;
	/** Distribution setting for the OAuth application. Private applications are only installable by the owning workspace. */
	distribution?: string | null;
	/** OAuth grant types supported by this application. authorization_code is always included. */
	grantTypes?: Array<string> | null;
	/** The application record’s UUID. Use this value as id in the management queries and mutations. It is distinct from clientId, which is used during OAuth authorization and token exchange. */
	id?: string | null;
	/** Linear upload URL for the application icon. Use fileUpload first; the image is resized and made public. Null if not set. */
	imageUrl?: string | null;
	/** The human-readable name of the OAuth application. */
	name?: string | null;
	/** Allowed redirect URIs for OAuth authorization flows. */
	redirectUris?: Array<string> | null;
	/** Whether token requests for the OAuth application, including refresh token requests, must include a DPoP proof. */
	requireTokenBinding?: boolean | null;
	/** The time at which the OAuth application was last updated. */
	updatedAt?: string | null;
	/** Whether webhook delivery is enabled for this OAuth application. */
	webhookEnabled?: boolean | null;
	/** The event streams delivered to the application’s webhook endpoint. A nonempty list requires a webhook URL, and a supplied list replaces the previous selection. These subscriptions belong to the application; they are separate from webhooks you create manually with webhookCreate. */
	webhookResourceTypes?: Array<string> | null;
	/** Webhook URL used for delivering webhook payloads. Null if not set. */
	webhookUrl?: string | null;
};

/** The result of archiving an OAuth application. */
export type LinearOAuthApplicationArchivePayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The authenticated OAuth application's trusted-source status for Coding Sessions in the token's workspace. Combines workspace availability with the application's trust setting. This status does not grant permissions or account for team and repository access. */
export type LinearOAuthApplicationCodingSessionTrustedSource = {
	/** The first reason that enabled is false, or null when enabled is true. Checks run in this order: workspace availability, trusted external source availability, then application approval. */
	disabledReason?: string | null;
	/** Whether Coding Sessions are available and enabled in the workspace, trusted external sources are available, and the authenticated OAuth application is trusted. A true value does not guarantee that a specific session can start. */
	enabled?: boolean | null;
};

/** The result of creating an OAuth application. */
export type LinearOAuthApplicationCreatePayload = {
	/** The OAuth application that was created or updated. */
	application?: LinearOAuthApplication | null;
	/** The client secret. Store this value securely because it cannot be retrieved later. Null when returning an existing OAuth application for an idempotency key. */
	clientSecret?: string | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The webhook signing secret. Null if the OAuth application does not have a webhook configured or an existing OAuth application is returned for an idempotency key. */
	webhookSecret?: string | null;
};

/** The result of an OAuth application mutation. */
export type LinearOAuthApplicationPayload = {
	/** The OAuth application that was created or updated. */
	application?: LinearOAuthApplication | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of rotating an OAuth application's client secret. */
export type LinearOAuthApplicationRotateSecretPayload = {
	/** The new client secret. Store this value securely because it cannot be retrieved later. */
	clientSecret?: string | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of rotating an OAuth application's webhook signing secret. */
export type LinearOAuthApplicationRotateWebhookSecretPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The new webhook signing secret. */
	webhookSecret?: string | null;
};

/** Your Linear workspace, named Organization in the API. It contains teams, members, projects, and shared configuration such as security settings, integrations, and update schedules. The organization query returns the workspace associated with your credentials. */
export type LinearOrganization = {
	/** Whether the workspace has enabled AI discussion summaries for issues. */
	aiDiscussionSummariesEnabled?: boolean | null;
	/** Whether the workspace has enabled resolved thread AI summaries. */
	aiThreadSummariesEnabled?: boolean | null;
	/** Allowed file MIME types or patterns, such as application/pdf or text/*. Null means no workspace-specific restriction. */
	allowedFileUploadContentTypes?: Array<string> | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Authentication settings, including allowed providers, administrator bypass rules, and workspace visibility during signup. */
	authSettings?: LinearJsonValue | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Approximate total number of issues created in the workspace, including archived ones. This count is cached and may not reflect the exact real-time count. */
	createdIssueCount?: number | null;
	/** The number of active (non-archived) customers tracked in the workspace. */
	customerCount?: number | null;
	/** Configuration settings for the Customers feature, including revenue currency and other customer tracking preferences. */
	customersConfiguration?: LinearJsonValue | null;
	/** Whether the Customers feature is enabled and accessible for the workspace based on the current plan. */
	customersEnabled?: boolean | null;
	/** Default schedule for how often feed summaries are generated. */
	defaultFeedSummarySchedule?: string | null;
	/** The default home view for members of the workspace who have not chosen their own default. */
	defaultHomeView?: string | null;
	/** The id of the specific initiative, project, view, dashboard, or page tab used as the default home view. The type of entity is given by defaultHomeView. */
	defaultHomeViewTargetId?: string | null;
	/** The time at which deletion of the workspace was requested. Null if no deletion has been requested. */
	deletionRequestedAt?: string | null;
	/** Whether the activity feed feature is enabled for the workspace. */
	feedEnabled?: boolean | null;
	/** The zero-indexed month at which the fiscal year starts (0 = January, 11 = December). Defaults to 0 (January). */
	fiscalYearStartMonth?: number | null;
	/** The template format for Git branch names created from issues. Supports template variables like {issueIdentifier} and {issueTitle}. If null, the default formatting will be used. To get an issue's branch name, read the issue's branchName field instead of rendering this format. */
	gitBranchFormat?: string | null;
	/** Whether issue descriptions should be included in the Git integration linkback messages posted to pull requests. */
	gitLinkbackDescriptionsEnabled?: boolean | null;
	/** Whether the Git integration linkback messages should be posted as comments on pull requests in private repositories. */
	gitLinkbackMessagesEnabled?: boolean | null;
	/** Whether the Git integration linkback messages should be posted as comments on pull requests in public repositories. */
	gitPublicLinkbackMessagesEnabled?: boolean | null;
	/** Whether HIPAA compliance is enabled for the workspace. When enabled, certain data processing features are restricted to meet compliance requirements. */
	hipaaComplianceEnabled?: boolean | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The workspace default interval between initiative update reminders, in weeks. Initiatives can override the schedule. Null disables the workspace default; accepted values range from 0 to 8. */
	initiativeUpdateReminderFrequencyInWeeks?: number | null;
	/** The day of the week on which initiative update reminders are sent. */
	initiativeUpdateRemindersDay?: string | null;
	/** The hour of the day (0-23) at which initiative update reminders are sent. */
	initiativeUpdateRemindersHour?: number | null;
	/** The URL of the workspace's logo image. Null if no logo has been uploaded. */
	logoUrl?: string | null;
	/** The workspace's name. */
	name?: string | null;
	/** Rolling 30-day total file upload volume for the workspace, measured in megabytes. Used for enforcing upload quotas. */
	periodUploadVolume?: number | null;
	/** Previously used URL keys for the workspace. The last 3 are kept and automatically redirected to the current URL key. */
	previousUrlKeys?: Array<string> | null;
	/** The workspace's available project statuses, which define the lifecycle stages for projects. */
	projectStatuses?: Array<LinearProjectStatusSummary> | null;
	/** The workspace default interval between project update reminders, in weeks. Projects can override the schedule. Null disables the workspace default; accepted values range from 0 to 8. */
	projectUpdateReminderFrequencyInWeeks?: number | null;
	/** The day of the week on which project update reminders are sent. */
	projectUpdateRemindersDay?: string | null;
	/** The hour of the day (0-23) at which project update reminders are sent. */
	projectUpdateRemindersHour?: number | null;
	/** How Linear suggests and links issues for pull requests that have none linked: 'off', 'suggest', or 'autoOnMerge'. */
	pullRequestIssueMode?: string | null;
	/** Whether the workspace generates AI Pull Request guides for new pull requests. */
	pullRequestTourEnabled?: boolean | null;
	/** The feature release channel the workspace belongs to, which controls access to pre-release features. */
	releaseChannel?: string | null;
	/** Whether release management is enabled for the workspace. */
	releasesEnabled?: boolean | null;
	/** Whether initiatives are enabled for the workspace. This field retains its legacy roadmap name; new integrations should use the initiative APIs. */
	roadmapEnabled?: boolean | null;
	/** Whether SAML-based single sign-on authentication is enabled for the workspace. */
	samlEnabled?: boolean | null;
	/** Whether SCIM provisioning is enabled for the workspace, allowing automated user and team management from an identity provider. */
	scimEnabled?: boolean | null;
	/** Security settings for the workspace, including role-based restrictions for invitations, team creation, label management, and other sensitive operations. */
	securitySettings?: LinearJsonValue | null;
	/** The Slack integration used for auto-creating project channels. */
	slackProjectChannelIntegration?: LinearIntegrationSummary | null;
	/** The prefix used for auto-created Slack project channels. */
	slackProjectChannelPrefix?: string | null;
	/** The workspace’s active billing subscription. Null if it has no active paid subscription. */
	subscription?: LinearPaidSubscriptionSummary | null;
	/** Whether the default prompt for copying an issue or opening it in a coding tool includes a suggested Git branch name. */
	suggestedBranchNameEnabled?: boolean | null;
	/** [ALPHA] Theme settings for the workspace. */
	themeSettings?: LinearJsonValue | null;
	/** The time at which the current plan trial will end. Null if the workspace is not in a trial period. */
	trialEndsAt?: string | null;
	/** The time at which the current plan trial started. Null if the workspace is not in a trial period. */
	trialStartsAt?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The workspace's unique URL key, used in URLs to identify the workspace. */
	urlKey?: string | null;
	/** The number of active (non-deactivated) users in the workspace. */
	userCount?: number | null;
};

/** Status of an invitation that can no longer be accepted. */
export type LinearOrganizationAcceptedOrExpiredInviteDetailsPayload = {
	/** The status of the invite. */
	status?: string | null;
};

/** Response for checking whether a workspace exists. */
export type LinearOrganizationExistsPayload = {
	/** Whether the organization exists. */
	exists?: boolean | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** An invitation for an email address to join the workspace with a role and optional team memberships. acceptedAt records acceptance; an unaccepted invitation is pending only while it has not expired. Revoking the invite prevents later acceptance. */
export type LinearOrganizationInvite = {
	/** The time the invitation was accepted. Null if it has not been accepted, including expired invitations. */
	acceptedAt?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The email address of the person being invited to the workspace. */
	email?: string | null;
	/** The time at which the invite will expire and can no longer be accepted. Null if the invite does not have an expiration date. */
	expiresAt?: string | null;
	/** Whether the invite was sent to an email address outside the workspace's verified domains. */
	external?: boolean | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The user who has accepted the invite. Null, if the invite hasn't been accepted. */
	invitee?: LinearUserSummary | null;
	/** The user who created the invitation. */
	inviter?: LinearUserSummary | null;
	/** Extra metadata associated with the invite. */
	metadata?: LinearJsonValue | null;
	/** The workspace that the invite is associated with. */
	organization?: LinearOrganizationSummary | null;
	/** The workspace role (admin, member, guest, or owner) that the invitee will receive upon accepting the invite. */
	role?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearOrganizationInviteConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearOrganizationInvite> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** One of: OrganizationAcceptedOrExpiredInviteDetailsPayload, OrganizationInviteFullDetailsPayload. */
export type LinearOrganizationInviteDetailsPayload =
	| LinearOrganizationAcceptedOrExpiredInviteDetailsPayload
	| LinearOrganizationInviteFullDetailsPayload;

/** Details returned while a workspace invitation is pending. The email identifies the invited account and role is the membership role the invitation grants on acceptance. Use allowedAuthServices when choosing the sign-in flow. */
export type LinearOrganizationInviteFullDetailsPayload = {
	/** Whether the invite has already been accepted. */
	accepted?: boolean | null;
	/** Sign-in services allowed for this invitation, such as email, google, or saml. An empty list imposes no provider restriction. */
	allowedAuthServices?: Array<string> | null;
	/** When the invite was created. */
	createdAt?: string | null;
	/** The email of the invitee. */
	email?: string | null;
	/** Whether the invite has expired. */
	expired?: boolean | null;
	/** The name of the inviter. */
	inviter?: string | null;
	/** ID of the workspace the invite is for. */
	organizationId?: string | null;
	/** URL of the workspace logo the invite is for. */
	organizationLogoUrl?: string | null;
	/** Name of the workspace the invite is for. */
	organizationName?: string | null;
	/** What user role the invite should grant. */
	role?: string | null;
	/** The status of the invite. */
	status?: string | null;
};

/** Workspace invite operation response. */
export type LinearOrganizationInvitePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The workspace invitation that was created or updated. */
	organizationInvite?: LinearOrganizationInvite | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Workspace update operation response. */
export type LinearOrganizationPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The workspace that was created or updated. */
	organization?: LinearOrganization | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A limit on the number of a particular resource that can be created. The scope tells you whether it applies to the whole workspace or separately to each team, project, or initiative. The effective limit includes workspace-specific overrides. */
export type LinearOrganizationQuota = {
	/** The resource or operation restricted by this quota. */
	description?: string | null;
	/** The resource's unique, stable identifier. Use this value in queries and mutations that accept the resource's ID. */
	id?: string | null;
	/** Stable quota key. */
	key?: string | null;
	/** Effective quota limit, including workspace overrides. Scoped quotas apply this limit to each entity. */
	limit?: number | null;
	/** The quota's display name. */
	name?: string | null;
	/** Whether the limit applies to the whole workspace or separately to each team, project, or initiative. */
	scope?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearOrganizationQuotaConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearOrganizationQuota> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Workspace trial start response. */
export type LinearOrganizationStartTrialPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Your Linear workspace, named Organization in the API. It contains teams, members, projects, and shared configuration such as security settings, integrations, and update schedules. The organization query returns the workspace associated with your credentials. */
export type LinearOrganizationSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The workspace's name. */
	name?: string | null;
};

/** Cursors and continuation flags for this page. To paginate forward, pass `endCursor` as `after` with `first` until `hasNextPage` is false. Use `hasPreviousPage` when paginating backward with `last`; connections do not always calculate availability in the opposite direction. */
export type LinearPageInfo = {
	/** Cursor of the last result. Use with `after` to fetch the next page. Null for an empty page. */
	endCursor?: string | null;
	/** Whether more results are available in the forward direction when using `first`. If true, request the next page with this page's `endCursor` as `after`. */
	hasNextPage?: boolean | null;
	/** Whether more results are available in the backward direction when using `last`. A false value on a forward page does not always mean there are no earlier results. */
	hasPreviousPage?: boolean | null;
	/** The cursor of the first result in this page's returned order. Null for an empty page. The connection's ordering determines which boundary to use when changing pagination direction. */
	startCursor?: string | null;
};

/** A workspace’s billing subscription, including its plan, seat count, billing schedule, and pending cancellation or plan changes. */
export type LinearPaidSubscriptionSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** A group of issues that work toward a shared outcome. A project belongs to one or more teams and can be included in initiatives. Use its overview, milestones, status updates, and progress to plan and communicate work across those teams. */
export type LinearProject = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The time at which the project was automatically archived by the auto-pruning process. Null if the project has not been auto-archived. */
	autoArchivedAt?: string | null;
	/** The time the project entered a canceled status. Moving to a backlog, planned, started, or completed status clears this value. Null when no cancellation time is recorded. */
	canceledAt?: string | null;
	/** The project's color as a HEX string. Used in the UI to visually identify the project. */
	color?: string | null;
	/** The time the project entered a completed status. Moving to a backlog, planned, started, or canceled status clears this value. Null when no completion time is recorded. */
	completedAt?: string | null;
	/** Weekly completed-issue counts since startedAt, in chronological order. Empty before the first full week. */
	completedIssueCountHistory?: Array<number> | null;
	/** Weekly completed estimate-point totals since startedAt, in chronological order. Empty before the first full week. */
	completedScopeHistory?: Array<number> | null;
	/** The full project overview in Markdown. Null if no overview has been set; description is the separate short summary. */
	content?: string | null;
	/** The issue that was converted into this project. Null if the project was not created from an issue. */
	convertedFromIssue?: LinearIssueSummary | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the project. Null when no user was recorded or the user is no longer available. */
	creator?: LinearUserSummary | null;
	/** A short plain-text summary of the project. Use content for the longer Markdown overview, and documents for additional project resources. */
	description?: string | null;
	/** The document backing the project overview. Null if no overview has been set. */
	documentContent?: LinearDocumentContentSummary | null;
	/** The authenticated user’s favorite for this project. Null if the user has not favorited it. */
	favorite?: LinearFavoriteSummary | null;
	/** The resolution of the reminder frequency. */
	frequencyResolution?: string | null;
	/** The overall health of the project, derived from the most recent project update. Possible values are onTrack, atRisk, or offTrack. Null if no health has been reported. */
	health?: string | null;
	/** The time at which the project health was last updated, typically when a new project update is posted. Null if health has never been set. */
	healthUpdatedAt?: string | null;
	/** The icon of the project. Can be an emoji or a decorative icon type. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Weekly started estimate-point totals since startedAt, in chronological order. Empty before the first full week. */
	inProgressScopeHistory?: Array<number> | null;
	/** Settings for all integrations associated with that project. */
	integrationsSettings?: LinearIntegrationsSettingsSummary | null;
	/** Weekly issue-count snapshots since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week. */
	issueCountHistory?: Array<number> | null;
	/** The UUIDs of labels applied to this project. Use labels to read their names and colors. These are project labels, separate from labels applied to individual issues. */
	labelIds?: Array<string> | null;
	/** The most recently recorded project template. Null if no template is recorded or the template is no longer available. This is a reference to the template, not a snapshot of its contents. */
	lastAppliedTemplate?: LinearTemplateSummary | null;
	/** The most recent status update posted for this project. Null if no updates have been posted. */
	lastUpdate?: LinearProjectUpdateSummary | null;
	/** The user responsible for the project and its status updates. Null if no lead is assigned. */
	lead?: LinearUserSummary | null;
	/** The ID of the Microsoft Teams channel connected to the project, if any. */
	microsoftTeamsChannelId?: string | null;
	/** The name of the project. */
	name?: string | null;
	/** The priority of the project. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** The display label for priority: No priority, Urgent, High, Medium, or Low. Use priority for the corresponding numeric value. */
	priorityLabel?: string | null;
	/** The sort order for the project within the workspace when ordered by priority. */
	prioritySortOrder?: number | null;
	/** Completion fraction from 0 to 1. Started issues contribute 25% of their estimates; issue counts are used when total estimates are zero. Excludes triage, canceled, and duplicate issues. Returns 0 when no issues remain in the calculation, and 0.999 instead of 1 when unfinished issues with zero… */
	progress?: number | null;
	/** The time until which update reminders are paused. Null means no project-specific pause is set. */
	projectUpdateRemindersPausedUntilAt?: string | null;
	/** The number of resources associated with the project, including documents, external links, and attachments. */
	resourceCount?: number | null;
	/** Total estimate points, excluding triage, canceled, and duplicate issues. Archived projects use their last stored scope snapshot. */
	scope?: number | null;
	/** Weekly estimate-point totals since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week. */
	scopeHistory?: Array<number> | null;
	/** The ID of the Slack channel connected to the project, if any. */
	slackChannelId?: string | null;
	/** The project's unique URL slug, used to construct human-readable URLs. */
	slugId?: string | null;
	/** The sort order for the project within the workspace. Used for manual ordering in list views. */
	sortOrder?: number | null;
	/** The estimated start date of the project. Null if no start date is set. */
	startDate?: string | null;
	/** The precision of startDate: month, quarter, halfYear, or year. Null means an exact date or no start date. */
	startDateResolution?: string | null;
	/** The time the project first entered a started status. Moving back to backlog or planned keeps this time and the progress history. Null if the project has not been started. */
	startedAt?: string | null;
	/** The current project status. Its type places the project in a lifecycle stage, such as planned, started, or completed. Changing the status also updates the corresponding lifecycle timestamps. */
	status?: LinearProjectStatusSummary | null;
	/** The external services the project is synced with. */
	syncedWith?: Array<LinearExternalEntityInfoSummary> | null;
	/** The estimated completion date of the project. Null if no target date is set. */
	targetDate?: string | null;
	/** The precision of targetDate: month, quarter, halfYear, or year. Null means an exact date or no target date. */
	targetDateResolution?: string | null;
	/** Whether the project is in the trash. Trashed projects are also archived and can be restored with projectUnarchive while they remain available. Null means the project is not trashed. */
	trashed?: boolean | null;
	/** The frequency at which to prompt for updates. When not set, reminders are inherited from workspace. */
	updateReminderFrequency?: number | null;
	/** The n-weekly frequency at which to prompt for updates. When not set, reminders are inherited from workspace. */
	updateReminderFrequencyInWeeks?: number | null;
	/** The day at which to prompt for updates. */
	updateRemindersDay?: string | null;
	/** The hour at which to prompt for updates. */
	updateRemindersHour?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The project’s URL in Linear. */
	url?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearProjectArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearProject | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** An external resource attached to a project, such as a link or an item from an integration. The title and subtitle describe it in Linear, while url opens the resource and metadata can provide additional display details. */
export type LinearProjectAttachmentSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Title of the attachment. */
	title?: string | null;
};

/** The result of a project filter suggestion query. */
export type LinearProjectFilterSuggestionPayload = {
	/** The json filter that is suggested. */
	filter?: LinearJsonValue | null;
	/** The log id of the prompt, that created this filter. */
	logId?: string | null;
};

/** A label for organizing and filtering projects. Labels can apply across the workspace or be scoped to a team. A label group contains related labels; projects use the labels within the group, rather than the group itself. */
export type LinearProjectLabel = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Hex color of the label, such as #EB5757. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the label. */
	creator?: LinearUserSummary | null;
	/** The label's description. */
	description?: string | null;
	/** The selection mode of this label group. Null for regular labels. Groups without a type use single-select behavior. */
	groupType?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The original workspace or parent-team label that this label was inherited from. Null if the label is not inherited. */
	inheritedFrom?: LinearProjectLabelSummary | null;
	/** Whether this is a group of child labels. Groups cannot be applied directly to issues, projects, or initiatives. */
	isGroup?: boolean | null;
	/** Time the label was last applied to an issue, project, or initiative. Null if it has never been applied. */
	lastAppliedAt?: string | null;
	/** The label's name. */
	name?: string | null;
	/** The workspace that the project label belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** The parent label group. Null for labels outside a group. The group’s groupType controls whether multiple children can be applied together. */
	parent?: LinearProjectLabelSummary | null;
	/** The user who retired the label. Retired labels cannot be applied to new projects but remain on existing ones. Null if the label is active. */
	retiredBy?: LinearUserSummary | null;
	/** The team that the label is scoped to. If null, the label is a workspace-level label available to all teams in the workspace. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearProjectLabelConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearProjectLabel> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a project label mutation. */
export type LinearProjectLabelPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The label that was created or updated. */
	projectLabel?: LinearProjectLabel | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A label for organizing and filtering projects. Labels can apply across the workspace or be scoped to a team. A label group contains related labels; projects use the labels within the group, rather than the group itself. */
export type LinearProjectLabelSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The label's name. */
	name?: string | null;
};

/** A checkpoint within a project, with a name, optional description, and target date. Assign project issues to a milestone to track its progress. Milestones are ordered within the project, and their status is calculated from that order, their target dates, and issue progress. */
export type LinearProjectMilestone = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The milestone description in Markdown. Null if no description has been set. */
	description?: string | null;
	/** The rich-text content of the milestone description. Null if no description has been set. */
	documentContent?: LinearDocumentContentSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The milestone name, unique among active milestones in the project. */
	name?: string | null;
	/** Issue-based completion as a percentage from 0 to 100, rounded to two decimal places. Completed issues contribute their full estimate and started issues contribute 25%. When total estimates are zero, issue counts are used instead. Triage, canceled, and duplicate issues are excluded. Returns 0… */
	progress?: number | null;
	/** The project that this milestone belongs to. */
	project?: LinearProjectSummary | null;
	/** The milestone’s manual position within its project. Lower values appear first. */
	sortOrder?: number | null;
	/** The milestone’s calculated status. An incomplete milestone past its target date is overdue. Otherwise, the first incomplete milestone by sortOrder is next, later incomplete milestones are unstarted, and complete milestones are done. */
	status?: string | null;
	/** The planned completion date of the milestone. Null if no target date is set. */
	targetDate?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearProjectMilestoneConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearProjectMilestone> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

export type LinearProjectMilestoneMoveIssueToTeam = {
	/** The identifier of the issue to restore to its previous team. Must match an issue in the milestone. */
	issueId?: string | null;
	/** The team id in this relationship */
	teamId?: string | null;
};

/** The result of a project milestone move mutation. */
export type LinearProjectMilestoneMovePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** A snapshot of the issues that were moved to new teams, if the user selected to do it, containing an array of mappings between an issue and its previous team. Store on the client to use for undoing a previous milestone move. */
	previousIssueTeamIds?: Array<LinearProjectMilestoneMoveIssueToTeam> | null;
	/** A snapshot of the project that had new teams added to it, if the user selected to do it, containing an array of mappings between a project and its previous teams. Store on the client to use for undoing a previous milestone move. */
	previousProjectTeamIds?: LinearProjectMilestoneMoveProjectTeams | null;
	/** The project milestone that was created or updated. */
	projectMilestone?: LinearProjectMilestone | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

export type LinearProjectMilestoneMoveProjectTeams = {
	/** The project id */
	projectId?: string | null;
	/** The team ids for the project */
	teamIds?: Array<string> | null;
};

/** The result of a project milestone mutation. */
export type LinearProjectMilestonePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The project milestone that was created or updated. */
	projectMilestone?: LinearProjectMilestone | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A checkpoint within a project, with a name, optional description, and target date. Assign project issues to a milestone to track its progress. Milestones are ordered within the project, and their status is calculated from that order, their target dates, and issue progress. */
export type LinearProjectMilestoneSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The milestone name, unique among active milestones in the project. */
	name?: string | null;
};

/** The result of a project mutation. */
export type LinearProjectPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The project that was created or updated. */
	project?: LinearProject | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A dependency connecting two projects at their start dates, target dates, or milestones. The source and related anchor types define the dependency’s direction and meaning. The relation describes the connection without merging the projects or their issues. */
export type LinearProjectRelation = {
	/** The source endpoint: start for the project’s start date, end for its target date, or milestone for projectMilestone. */
	anchorType?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The source project in the dependency relation. */
	project?: LinearProjectSummary | null;
	/** The specific milestone within the source project that the relation is anchored to. Null if the relation applies to the project as a whole. */
	projectMilestone?: LinearProjectMilestoneSummary | null;
	/** The related endpoint: start for the project’s start date, end for its target date, or milestone for relatedProjectMilestone. */
	relatedAnchorType?: string | null;
	/** The target project in the dependency relation. */
	relatedProject?: LinearProjectSummary | null;
	/** The specific milestone within the target project that the relation is anchored to. Null if the relation applies to the target project as a whole. */
	relatedProjectMilestone?: LinearProjectMilestoneSummary | null;
	/** The relation type. Currently always dependency. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user who last created or modified the relation. Null if the user has been deleted. */
	user?: LinearUserSummary | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearProjectRelationConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearProjectRelation> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a project relation mutation. */
export type LinearProjectRelationPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The project relation that was created or updated. */
	projectRelation?: LinearProjectRelation | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of project search results. Read nodes for the matched projects and pageInfo to continue paging. totalCount is the size of the limited candidate set, not an exact workspace-wide match count. */
export type LinearProjectSearchPayload = {
	/** Serialized archived projects on this page and their archived statuses, for Linear’s client. For normal API reads, select the project fields you need from nodes instead. */
	archivePayload?: LinearArchiveResponse | null;
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearProjectSearchResult> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
	/** Number of candidates retrieved before filtering and pagination. Search caps candidates, so this is not an exact count of all matching projects. */
	totalCount?: number | null;
};

/** A project returned by search, with the same fields as Project plus search metadata. The meaning of metadata.score depends on the query’s ordering. */
export type LinearProjectSearchResult = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The time at which the project was automatically archived by the auto-pruning process. Null if the project has not been auto-archived. */
	autoArchivedAt?: string | null;
	/** The time the project entered a canceled status. Moving to a backlog, planned, started, or completed status clears this value. Null when no cancellation time is recorded. */
	canceledAt?: string | null;
	/** The project's color as a HEX string. Used in the UI to visually identify the project. */
	color?: string | null;
	/** The time the project entered a completed status. Moving to a backlog, planned, started, or canceled status clears this value. Null when no completion time is recorded. */
	completedAt?: string | null;
	/** Weekly completed-issue counts since startedAt, in chronological order. Empty before the first full week. */
	completedIssueCountHistory?: Array<number> | null;
	/** Weekly completed estimate-point totals since startedAt, in chronological order. Empty before the first full week. */
	completedScopeHistory?: Array<number> | null;
	/** The full project overview in Markdown. Null if no overview has been set; description is the separate short summary. */
	content?: string | null;
	/** The issue that was converted into this project. Null if the project was not created from an issue. */
	convertedFromIssue?: LinearIssueSummary | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the project. Null when no user was recorded or the user is no longer available. */
	creator?: LinearUserSummary | null;
	/** A short plain-text summary of the project. Use content for the longer Markdown overview, and documents for additional project resources. */
	description?: string | null;
	/** The document backing the project overview. Null if no overview has been set. */
	documentContent?: LinearDocumentContentSummary | null;
	/** The authenticated user’s favorite for this project. Null if the user has not favorited it. */
	favorite?: LinearFavoriteSummary | null;
	/** The resolution of the reminder frequency. */
	frequencyResolution?: string | null;
	/** The overall health of the project, derived from the most recent project update. Possible values are onTrack, atRisk, or offTrack. Null if no health has been reported. */
	health?: string | null;
	/** The time at which the project health was last updated, typically when a new project update is posted. Null if health has never been set. */
	healthUpdatedAt?: string | null;
	/** The icon of the project. Can be an emoji or a decorative icon type. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Weekly started estimate-point totals since startedAt, in chronological order. Empty before the first full week. */
	inProgressScopeHistory?: Array<number> | null;
	/** Settings for all integrations associated with that project. */
	integrationsSettings?: LinearIntegrationsSettingsSummary | null;
	/** Weekly issue-count snapshots since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week. */
	issueCountHistory?: Array<number> | null;
	/** The UUIDs of labels applied to this project. Use labels to read their names and colors. These are project labels, separate from labels applied to individual issues. */
	labelIds?: Array<string> | null;
	/** The most recently recorded project template. Null if no template is recorded or the template is no longer available. This is a reference to the template, not a snapshot of its contents. */
	lastAppliedTemplate?: LinearTemplateSummary | null;
	/** The most recent status update posted for this project. Null if no updates have been posted. */
	lastUpdate?: LinearProjectUpdateSummary | null;
	/** The user responsible for the project and its status updates. Null if no lead is assigned. */
	lead?: LinearUserSummary | null;
	/** score reflects relevance by default, or can contain timestamp milliseconds when orderBy selects createdAt or updatedAt. Compare scores only within the same query and ordering. context is an empty object retained for compatibility. */
	metadata?: LinearJsonValue | null;
	/** The ID of the Microsoft Teams channel connected to the project, if any. */
	microsoftTeamsChannelId?: string | null;
	/** The name of the project. */
	name?: string | null;
	/** The priority of the project. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** The display label for priority: No priority, Urgent, High, Medium, or Low. Use priority for the corresponding numeric value. */
	priorityLabel?: string | null;
	/** The sort order for the project within the workspace when ordered by priority. */
	prioritySortOrder?: number | null;
	/** Completion fraction from 0 to 1. Started issues contribute 25% of their estimates; issue counts are used when total estimates are zero. Excludes triage, canceled, and duplicate issues. Returns 0 when no issues remain in the calculation, and 0.999 instead of 1 when unfinished issues with zero… */
	progress?: number | null;
	/** The time until which update reminders are paused. Null means no project-specific pause is set. */
	projectUpdateRemindersPausedUntilAt?: string | null;
	/** The number of resources associated with the project, including documents, external links, and attachments. */
	resourceCount?: number | null;
	/** Total estimate points, excluding triage, canceled, and duplicate issues. Archived projects use their last stored scope snapshot. */
	scope?: number | null;
	/** Weekly estimate-point totals since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week. */
	scopeHistory?: Array<number> | null;
	/** The ID of the Slack channel connected to the project, if any. */
	slackChannelId?: string | null;
	/** The project's unique URL slug, used to construct human-readable URLs. */
	slugId?: string | null;
	/** The sort order for the project within the workspace. Used for manual ordering in list views. */
	sortOrder?: number | null;
	/** The estimated start date of the project. Null if no start date is set. */
	startDate?: string | null;
	/** The precision of startDate: month, quarter, halfYear, or year. Null means an exact date or no start date. */
	startDateResolution?: string | null;
	/** The time the project first entered a started status. Moving back to backlog or planned keeps this time and the progress history. Null if the project has not been started. */
	startedAt?: string | null;
	/** The current project status. Its type places the project in a lifecycle stage, such as planned, started, or completed. Changing the status also updates the corresponding lifecycle timestamps. */
	status?: LinearProjectStatusSummary | null;
	/** The external services the project is synced with. */
	syncedWith?: Array<LinearExternalEntityInfoSummary> | null;
	/** The estimated completion date of the project. Null if no target date is set. */
	targetDate?: string | null;
	/** The precision of targetDate: month, quarter, halfYear, or year. Null means an exact date or no target date. */
	targetDateResolution?: string | null;
	/** Whether the project is in the trash. Trashed projects are also archived and can be restored with projectUnarchive while they remain available. Null means the project is not trashed. */
	trashed?: boolean | null;
	/** The frequency at which to prompt for updates. When not set, reminders are inherited from workspace. */
	updateReminderFrequency?: number | null;
	/** The n-weekly frequency at which to prompt for updates. When not set, reminders are inherited from workspace. */
	updateReminderFrequencyInWeeks?: number | null;
	/** The day at which to prompt for updates. */
	updateRemindersDay?: string | null;
	/** The hour at which to prompt for updates. */
	updateRemindersHour?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The project’s URL in Linear. */
	url?: string | null;
};

/** A named stage in a project’s lifecycle. Each status belongs to a category such as planned or started, with its own name, color, and position. Projects use statuses available in their lead team’s scope. */
export type LinearProjectStatus = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The color of the status as a HEX string, used for display in the UI. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** An explanation of when to use the status. Null if none has been set. */
	description?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether projects are expected to remain in this status without a planned end. */
	indefinite?: boolean | null;
	/** The name of the status. */
	name?: string | null;
	/** The position of the status within its type group in the workspace's project flow. Used for ordering statuses of the same type. */
	position?: number | null;
	/** The lifecycle category: backlog, planned, started, completed, or canceled. The paused value is deprecated. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearProjectStatusArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearProjectStatus | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearProjectStatusConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearProjectStatus> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a project status mutation. */
export type LinearProjectStatusPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The project status that was created or updated. */
	status?: LinearProjectStatus | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A named stage in a project’s lifecycle. Each status belongs to a category such as planned or started, with its own name, color, and position. Projects use statuses available in their lead team’s scope. */
export type LinearProjectStatusSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the status. */
	name?: string | null;
};

/** A group of issues that work toward a shared outcome. A project belongs to one or more teams and can be included in initiatives. Use its overview, milestones, status updates, and progress to plan and communicate work across those teams. */
export type LinearProjectSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the project. */
	name?: string | null;
};

/** A published status report for a project. It combines a Markdown message and reported health with a snapshot of project details and issue progress, so readers can compare the project with its previous update. */
export type LinearProjectUpdate = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The update content in markdown format. */
	body?: string | null;
	/** Number of comments associated with the project update. */
	commentCount?: number | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Changes in project details and issue progress between this update’s snapshot and the previous update. This describes the change at publication, rather than changes since you last fetched the project. Null if the comparison snapshots are unavailable. */
	diff?: LinearJsonValue | null;
	/** Changes in project details and progress since the previous update, in Markdown. Null if comparison data is unavailable. */
	diffMarkdown?: string | null;
	/** The time the update was edited. */
	editedAt?: string | null;
	/** The health of the project at the time this update was posted. Possible values are onTrack, atRisk, or offTrack. */
	health?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether the diff between this update and the previous one should be hidden in the UI. */
	isDiffHidden?: boolean | null;
	/** Whether the health reported by this update is considered outdated. This depends on the update’s age and the project’s reminder schedule, rather than whether the update has been read. */
	isStale?: boolean | null;
	/** The project that this status update was posted to. */
	project?: LinearProjectSummary | null;
	/** Emoji reaction summary, grouped by emoji type. */
	reactionData?: LinearJsonValue | null;
	/** Reactions associated with the project update. */
	reactions?: Array<LinearReactionSummary> | null;
	/** A short AI-generated summary of the project update. Null if no short summary is available. */
	shortSummary?: string | null;
	/** The update's unique URL slug. */
	slugId?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL to the project update. */
	url?: string | null;
	/** The user who wrote the update. */
	user?: LinearUserSummary | null;
};

/** The result of archiving or restoring a resource. */
export type LinearProjectUpdateArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearProjectUpdate | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearProjectUpdateConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearProjectUpdate> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a project update mutation. */
export type LinearProjectUpdatePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The project update that was created or updated. */
	projectUpdate?: LinearProjectUpdate | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of a project update reminder mutation. */
export type LinearProjectUpdateReminderPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A published status report for a project. It combines a Markdown message and reported health with a snapshot of project details and issue progress, so readers can compare the project with its previous update. */
export type LinearProjectUpdateSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** The rate limits applied to the request that contains this query. identifier and kind tell you which caller or credential is being limited; limits reports request-count and query-complexity quotas. Values describe a snapshot after this request, so other requests using the same quota can change… */
export type LinearRateLimitPayload = {
	/** Identifier of the credential or caller whose quota is used. Null when no limit identifier was assigned. */
	identifier?: string | null;
	/** How the rate limit was selected: OAuth app, API key, Access key, JWT, Custom, or Default. */
	kind?: string | null;
	/** The current state of each rate limit type, including remaining quota and reset timing. */
	limits?: Array<LinearRateLimitResultPayloadSummary> | null;
};

/** The state of a specific rate limit type, including remaining quota and reset timing. */
export type LinearRateLimitResultPayloadSummary = {
	/** The total allowed quantity for this type of limit. */
	allowedAmount?: number | null;
	/** Refill period in milliseconds. Quota replenishes gradually throughout this period. */
	period?: number | null;
	/** The remaining quantity for this type of limit after this request. */
	remainingAmount?: number | null;
	/** Amount consumed by this GraphQL request: one request or its calculated query complexity. */
	requestedAmount?: number | null;
	/** Unix time in milliseconds one refill period after this request. Quota refills gradually, so requests may be possible before this time. */
	reset?: number | null;
	/** The measured quota: requests or complexity. */
	type?: string | null;
};

/** An emoji reaction from one user on an issue, comment, or update. The target’s reactionData groups reactions by emoji for display; each Reaction identifies a single user’s contribution and can be removed by its UUID. */
export type LinearReaction = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The comment that the reaction is associated with. Null if the reaction belongs to a different parent entity type. */
	comment?: LinearCommentSummary | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Normalized emoji name, such as +1, or the name of a custom workspace emoji. */
	emoji?: string | null;
	/** The external user that created the reaction through an integration. Null if the reaction was created by a workspace user. */
	externalUser?: LinearExternalUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initiative update that the reaction is associated with. Null if the reaction belongs to a different parent entity type. */
	initiativeUpdate?: LinearInitiativeUpdateSummary | null;
	/** The issue that the reaction is associated with. Null if the reaction belongs to a different parent entity type. */
	issue?: LinearIssueSummary | null;
	/** The project update that the reaction is associated with. Null if the reaction belongs to a different parent entity type. */
	projectUpdate?: LinearProjectUpdateSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The workspace user that created the reaction. Null if the reaction was created by an external user through an integration. */
	user?: LinearUserSummary | null;
};

/** The result of a reaction mutation. */
export type LinearReactionPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The reaction that was created. */
	reaction?: LinearReaction | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** An emoji reaction from one user on an issue, comment, or update. The target’s reactionData groups reactions by emoji for display; each Reaction identifies a single user’s contribution and can be removed by its UUID. */
export type LinearReactionSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** A software deployment or version tracked in a release pipeline. It groups the issues included in that release and records its stage, planned dates, and actual lifecycle times. Release notes and documents provide the written context for what shipped. */
export type LinearRelease = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** When the release was automatically archived. Null if it has not been automatically archived. */
	autoArchivedAt?: string | null;
	/** The time at which the release was canceled. Set automatically when the release moves to a canceled stage. Reset to null if the release moves back to a non-canceled stage. */
	canceledAt?: string | null;
	/** The Git commit SHA for the release. Used to identify repeated sync or completion requests. Null if no commit is set. */
	commitSha?: string | null;
	/** The time at which the release was completed. Set automatically when the release moves to a completed stage. Reset to null if the release moves back to a non-completed stage. */
	completedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the release. Null if the release was created by a non-user context such as an access key or automation. */
	creator?: LinearUserSummary | null;
	/** The current progress summary for the release, including counts of issues by workflow state type (e.g., completed, in progress, unstarted). */
	currentProgress?: LinearJsonValue | null;
	/** The description of the release in plain text or markdown. Null if no description has been set. */
	description?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Number of issues associated with the release. */
	issueCount?: number | null;
	/** The name of the release. */
	name?: string | null;
	/** The pipeline that owns the release. A release cannot move between pipelines. */
	pipeline?: LinearReleasePipelineSummary | null;
	/** The historical progress snapshots for the release, tracking how issue completion has evolved over time. */
	progressHistory?: LinearJsonValue | null;
	/** Release notes for the release. */
	releaseNotes?: Array<LinearReleaseNoteSummary> | null;
	/** The release's unique URL slug, used to construct human-readable URLs for the release. */
	slugId?: string | null;
	/** The current stage. Stage changes update lifecycle dates; completing a scheduled release can move open issues to the next release. */
	stage?: LinearReleaseStageSummary | null;
	/** The planned start date in YYYY-MM-DD format. Set to today when the release first enters a started stage if no date is set. */
	startDate?: string | null;
	/** The time at which the release first entered a started stage. Null if the release has not yet been started. */
	startedAt?: string | null;
	/** The planned completion date in YYYY-MM-DD format. Null if no target date is set. */
	targetDate?: string | null;
	/** A flag that indicates whether the release is in the trash bin. Trashed releases are archived and will be permanently deleted after a retention period. Null when the release is not trashed. */
	trashed?: boolean | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL to the release page in the Linear app. */
	url?: string | null;
	/** The version identifier for this release (e.g., 'v1.2.3' or a short commit hash). Must be unique within the pipeline. Null if no version has been assigned. */
	version?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearReleaseArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearRelease | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearReleaseConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearRelease> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Written notes covering one or more releases in a single pipeline. The covered releases define the note’s range and default title, while the body is stored as document content. Scheduled pipelines allow a note to cover exactly one release. */
export type LinearReleaseNote = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The note body. Null if no content has been written. */
	documentContent?: LinearDocumentContentSummary | null;
	/** The first covered release when ordered by completion time, using creation time for releases without a completion time. Null if no covered release is available. */
	firstRelease?: LinearReleaseSummary | null;
	/** AI generation status: pending or completed. Null if the note has not been generated by AI. */
	generationStatus?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The last covered release when ordered by completion time, using creation time for releases without a completion time. Null if no covered release is available. */
	lastRelease?: LinearReleaseSummary | null;
	/** The release pipeline that this note belongs to. A note always belongs to exactly one pipeline. */
	pipeline?: LinearReleasePipelineSummary | null;
	/** The number of releases covered by this note. */
	releaseCount?: number | null;
	/** Covered releases in completion order, using creation time for incomplete releases. Includes archived releases. */
	releases?: Array<LinearReleaseSummary> | null;
	/** The release note's unique URL slug, used to construct human-readable URLs for the note. */
	slugId?: string | null;
	/** The custom title of the note. Null when no custom title is set; the Linear app then derives a title from the covered releases. */
	title?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL to the release note page in the Linear app. */
	url?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearReleaseNoteConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearReleaseNote> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a release note mutation. */
export type LinearReleaseNotePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The release note that was created or updated. */
	releaseNote?: LinearReleaseNote | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** Written notes covering one or more releases in a single pipeline. The covered releases define the note’s range and default title, while the body is stored as document content. Scheduled pipelines allow a note to cover exactly one release. */
export type LinearReleaseNoteSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The custom title of the note. Null when no custom title is set; the Linear app then derives a title from the covered releases. */
	title?: string | null;
};

/** The result of a release mutation, containing the release that was created or updated and a success indicator. */
export type LinearReleasePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The release that was created or updated. */
	release?: LinearRelease | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A workflow for tracking releases of a product or environment. Continuous pipelines record completed releases as changes are synced, while scheduled pipelines collect issues in an open release until it is completed. Each pipeline defines its own stages, team associations, and release-note settings. */
export type LinearReleasePipeline = {
	/** Approximate number of unarchived releases. May lag behind recent changes. */
	approximateReleaseCount?: number | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Whether to automatically generate a release note when a release is completed. */
	autoGenerateReleaseNotesOnCompletion?: boolean | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Glob patterns to filter commits by file path. When non-empty, only commits that modify files matching at least one pattern will be included in release syncs. An empty array means all commits are included regardless of file paths. */
	includePathPatterns?: Array<string> | null;
	/** Whether the pipeline targets a production environment. */
	isProduction?: boolean | null;
	/** The release note in this pipeline whose covered range ends with the most recent release. */
	latestReleaseNote?: LinearReleaseNoteSummary | null;
	/** The name of the pipeline. */
	name?: string | null;
	/** The document template used to define the release notes format for this pipeline. AI-generated release notes follow the structure and tone of this template. Null if no template has been configured. */
	releaseNoteTemplate?: LinearTemplateSummary | null;
	/** Whether completing a scheduled release moves its open issues to the next release. When false, open issues remain on the completed release. */
	rolloverIssuesOnCompletion?: boolean | null;
	/** The pipeline's unique slug identifier, used in URLs and for lookup by human-readable identifier instead of UUID. */
	slugId?: string | null;
	/** A flag that indicates whether the pipeline is in the trash bin. Trashed pipelines are archived and will be permanently deleted after a retention period. Null when the pipeline is not trashed. */
	trashed?: boolean | null;
	/** How the pipeline manages releases. Continuous pipelines create completed releases and reuse them when a sync repeats the same version and commit SHA. Scheduled pipelines accumulate issues in a started release until it is explicitly completed. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The URL to the release pipeline's releases list in the Linear app. */
	url?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearReleasePipelineArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearReleasePipeline | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearReleasePipelineConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearReleasePipeline> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a release pipeline mutation. */
export type LinearReleasePipelinePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The release pipeline that was created or updated. */
	releasePipeline?: LinearReleasePipeline | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A workflow for tracking releases of a product or environment. Continuous pipelines record completed releases as changes are synced, while scheduled pipelines collect issues in an open release until it is completed. Each pipeline defines its own stages, team associations, and release-note settings. */
export type LinearReleasePipelineSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the pipeline. */
	name?: string | null;
};

/** A step in a release pipeline, such as a planned, started, completed, or canceled stage. The stage type controls the release’s lifecycle timestamps. Custom started stages can be frozen so untargeted syncs do not add new issues to their releases. */
export type LinearReleaseStage = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The display color of the stage as a HEX string (e.g., '#0f783c'), used for visual representation in the UI. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Whether sync skips this stage when choosing a release without an explicit version. A sync that specifies a version can still target its release. Only started stages can be frozen, and at least one started stage must remain unfrozen. */
	frozen?: boolean | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the stage. */
	name?: string | null;
	/** The release pipeline that this stage belongs to. A stage always belongs to exactly one pipeline. */
	pipeline?: LinearReleasePipelineSummary | null;
	/** The position of the stage within its pipeline, used for ordering stages in the UI. Lower values appear first. */
	position?: number | null;
	/** The lifecycle type of the stage (planned, started, completed, or canceled). The type determines what lifecycle timestamps are set on a release when it enters this stage. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearReleaseStageArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearReleaseStage | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearReleaseStageConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearReleaseStage> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The result of a release stage mutation. */
export type LinearReleaseStagePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The release stage that was created or updated. */
	releaseStage?: LinearReleaseStage | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A step in a release pipeline, such as a planned, started, completed, or canceled stage. The stage type controls the release’s lifecycle timestamps. Custom started stages can be frozen so untargeted syncs do not add new issues to their releases. */
export type LinearReleaseStageSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the stage. */
	name?: string | null;
};

/** A software deployment or version tracked in a release pipeline. It groups the issues included in that release and records its stage, planned dates, and actual lifecycle times. Release notes and documents provide the written context for what shipped. */
export type LinearReleaseSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the release. */
	name?: string | null;
};

/** A suggested code repository that may be relevant for implementing an issue. */
export type LinearRepositorySuggestionSummary = {
	/** Confidence score from 0.0 to 1.0. */
	confidence?: number | null;
	/** Hostname of the Git service (e.g., 'github.com', 'github.company.com'). */
	hostname?: string | null;
	/** The full name of the repository in owner/name format (e.g., 'acme/backend'). */
	repositoryFullName?: string | null;
};

/** The result of a repository suggestions query, containing the list of suggested repositories. */
export type LinearRepositorySuggestionsPayload = {
	/** The suggested repositories. */
	suggestions?: Array<LinearRepositorySuggestionSummary> | null;
};

/** A relevance-ordered set of matches across the requested resource types. This endpoint returns one bounded result list rather than a paginated connection; use the type-specific search queries when you need cursor pagination. */
export type LinearSemanticSearchPayload = {
	/** The list of matching search results, ordered by relevance score. */
	results?: Array<LinearSemanticSearchResult> | null;
};

/** One match from a search across several resource types. id identifies the matched resource, and type tells you which of the issue, project, initiative, or document fields to select. The other resource fields return null. */
export type LinearSemanticSearchResult = {
	/** The document entity, if this search result is of type Document. Null for other result types. */
	document?: LinearDocumentSummary | null;
	/** The resource's unique, stable identifier. Use this value in queries and mutations that accept the resource's ID. */
	id?: string | null;
	/** The initiative entity, if this search result is of type Initiative. Null for other result types. */
	initiative?: LinearInitiativeSummary | null;
	/** The issue entity, if this search result is of type Issue. Null for other result types. */
	issue?: LinearIssueSummary | null;
	/** The project entity, if this search result is of type Project. Null for other result types. */
	project?: LinearProjectSummary | null;
	/** The type of the semantic search result. */
	type?: string | null;
};

/** A DNS record required to verify a custom email sending domain. */
export type LinearSesDomainIdentityDnsRecordSummary = {
	/** The content of the DNS record. */
	content?: string | null;
	/** Whether the latest DNS check confirmed this record. False also covers failed or timed-out lookups. */
	isVerified?: boolean | null;
	/** The name of the DNS record. */
	name?: string | null;
	/** The type of the DNS record. */
	type?: string | null;
};

/** A custom domain that Linear can use to send Asks email on behalf of your workspace. Publish the returned dnsRecords in your domain’s DNS configuration, then wait for verification or request a refresh through the intake address. Domain ownership, DKIM, and MAIL FROM verification must all complete… */
export type LinearSesDomainIdentitySummary = {
	/** Whether domain ownership, DKIM, and MAIL FROM verification are complete and the domain can send email. */
	canSendFromCustomDomain?: boolean | null;
	/** The domain of the SES domain identity. */
	domain?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The DNS records your domain needs for ownership verification, email signing, and delivery. Each record gives its type, name, and expected content. isVerified reports whether the latest DNS lookup confirmed that record; publishing records does not make verification immediate because DNS changes… */
	dnsRecords?: Array<LinearSesDomainIdentityDnsRecordSummary> | null;
};

/** An enabled SLA workflow that may apply to issues in the requested team. The rule either sets an SLA or removes one. Team and status conditions have been checked for the team, but other conditions still need to match an individual issue; this is configuration, not an issue's resolved deadline. */
export type LinearSlaConfiguration = {
	/** The workflow conditions that determine when this SLA rule applies. */
	conditions?: LinearJsonValue | null;
	/** The identifier of the SLA rule. */
	id?: string | null;
	/** The name of the SLA rule. */
	name?: string | null;
	/** Whether the rule removes an SLA instead of setting one. */
	removesSla?: boolean | null;
	/** SLA duration: milliseconds for calendar days, or a count of business days. Null when the rule removes the SLA. */
	sla?: number | null;
	/** How the SLA duration is counted. Null when the rule removes the SLA. */
	slaType?: string | null;
	/** When SLA timing begins. Defaults to ruleMatch when a stored rule does not specify a start mode. Null when the rule removes an SLA. */
	startMode?: string | null;
};

/** A Linear comment thread associated with an external conversation, issue, or message. Use url to open the source when a link is available, isConnected to check the retained sync relation, and the personal-integration fields to determine whether the current user needs to connect an account before… */
export type LinearSyncedExternalThreadSummary = {
	/** The external source ID, or the email message ID for email threads. Null when unavailable. */
	id?: string | null;
	/** A human-readable display name for the external source (e.g., 'Slack', 'Jira', 'GitHub'). */
	name?: string | null;
};

/** A group within a workspace that owns issues and defines their workflow. Teams have members, issue statuses, cycles, and settings, and can share projects with other teams. Sub-teams can inherit resources from a parent, while team visibility controls access. */
export type LinearTeam = {
	/** The cycle containing the current time. Null if the team has no active cycle. */
	activeCycle?: LinearCycleSummary | null;
	/** Whether to enable AI discussion summaries for issues in this team. */
	aiDiscussionSummariesEnabled?: boolean | null;
	/** Whether to enable resolved thread AI summaries. */
	aiThreadSummariesEnabled?: boolean | null;
	/** Whether all members in the workspace can join the team. Only used for public teams. */
	allMembersCanJoin?: boolean | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Months after which closed issues are automatically archived: 1, 3, 6, 9, or 12. */
	autoArchivePeriod?: number | null;
	/** Whether child issues should automatically close when their parent issue is closed */
	autoCloseChildIssues?: boolean | null;
	/** Whether parent issues should automatically close when all child issues are closed */
	autoCloseParentIssues?: boolean | null;
	/** Period after which issues are automatically closed in months. Null/undefined means disabled. */
	autoClosePeriod?: number | null;
	/** The canceled workflow state which auto closed issues will be set to. Defaults to the first canceled state. */
	autoCloseStateId?: string | null;
	/** The team's color. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Calendar feed URL (iCal) for cycles. */
	cycleCalenderUrl?: string | null;
	/** The number of weeks between consecutive cycles. A value of 0 schedules the next cycle immediately after the current one. */
	cycleCooldownTime?: number | null;
	/** The length of each cycle, in weeks. Together with cycleCooldownTime, this determines the repeating cycle schedule. */
	cycleDuration?: number | null;
	/** Whether completing an issue automatically adds it to the current cycle. */
	cycleIssueAutoAssignCompleted?: boolean | null;
	/** Whether starting an issue automatically adds it to the current cycle. */
	cycleIssueAutoAssignStarted?: boolean | null;
	/** Auto assign issues to current cycle if in active status. */
	cycleLockToActive?: boolean | null;
	/** The day of the week that a new cycle starts (0 = Sunday, 1 = Monday, ..., 6 = Saturday). */
	cycleStartDay?: number | null;
	/** Whether the team plans work in cycles. */
	cyclesEnabled?: boolean | null;
	/** The estimate used in progress calculations for issues without an explicit estimate. A value of 1 makes unestimated issues contribute to scope; 0 excludes their weight from estimate-based totals. */
	defaultIssueEstimate?: number | null;
	/** The default workflow state into which issues are set when they are opened by team members. */
	defaultIssueState?: LinearWorkflowStateSummary | null;
	/** The team’s default project template. Public API callers can apply it with ProjectCreateInput.useDefaultTemplate when this is the first supplied team. Null if no default is configured. */
	defaultProjectTemplate?: LinearTemplateSummary | null;
	/** The default issue template for members of this team. Null if the team has no member template configured. */
	defaultTemplateForMembers?: LinearTemplateSummary | null;
	/** The default issue template for users who are not members of this team. Null if no non-member template is configured. */
	defaultTemplateForNonMembers?: LinearTemplateSummary | null;
	/** The team's description. */
	description?: string | null;
	/** The name of the team including its parent team name if it has one. */
	displayName?: string | null;
	/** Whether to group recent issue history entries. */
	groupIssueHistory?: boolean | null;
	/** The icon of the team. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether the team should inherit its estimation settings from its parent. Only applies to sub-teams. */
	inheritIssueEstimation?: boolean | null;
	/** Whether the team should inherit its workflow statuses from its parent. Only applies to sub-teams. */
	inheritWorkflowStatuses?: boolean | null;
	/** Whether team initiatives are enabled and shown in the team's sidebar. */
	initiativesEnabled?: boolean | null;
	/** Settings for all integrations associated with that team. */
	integrationsSettings?: LinearIntegrationsSettingsSummary | null;
	/** The total number of issues in the team. By default excludes archived issues; use the includeArchived argument to include them. */
	issueCount?: number | null;
	/** Whether to allow zeros in issues estimates. */
	issueEstimationAllowZero?: boolean | null;
	/** Whether to add additional points to the estimate scale. */
	issueEstimationExtended?: boolean | null;
	/** The issue estimation type to use. Must be one of "notUsed", "exponential", "fibonacci", "linear", "tShirt". */
	issueEstimationType?: string | null;
	/** The team's unique key, used as a prefix in issue identifiers (e.g., 'ENG' in 'ENG-123') and in URLs. */
	key?: string | null;
	/** The number of initiatives led by this team that would be deleted along with it. Counts every led initiative, including ones not otherwise visible to the caller, to mirror what deleting the team cascades. */
	ledInitiativeCount?: number | null;
	/** The team's name. */
	name?: string | null;
	/** The workspace that the team belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** The team directly above this one in the hierarchy. A sub-team can inherit settings and resources from its parent. Null for a top-level team. */
	parent?: LinearTeamSummary | null;
	/** Whether an issue needs to have a priority set before leaving triage. */
	requirePriorityToLeaveTriage?: boolean | null;
	/** The time the team was retired from active use. Retired teams retain their data but no longer accept new issues or members. Null when the team is active; retirement is separate from archiving a team for deletion. */
	retiredAt?: string | null;
	/** The SCIM group name for the team. */
	scimGroupName?: string | null;
	/** Whether the team is managed by a SCIM integration. SCIM-managed teams have their membership controlled by the identity provider. */
	scimManaged?: boolean | null;
	/** Security settings for the team, including role-based restrictions for issue sharing, label management, member management, template management, and agent skills. */
	securitySettings?: LinearJsonValue | null;
	/** Where an issue is placed after a status change: first, last, or noAction to keep its position. */
	setIssueSortOrderOnStateChange?: string | null;
	/** The IANA time zone used for team schedules, such as Europe/Helsinki. Defaults to America/Los_Angeles. */
	timezone?: string | null;
	/** Whether triage mode is enabled for the team. When enabled, issues created by non-members or integrations are routed to a triage state for review before entering the normal workflow. */
	triageEnabled?: boolean | null;
	/** The workflow state into which issues are set when they are opened by non-team members or integrations if triage is enabled. */
	triageIssueState?: LinearWorkflowStateSummary | null;
	/** The team’s triage assignment rules. Null if none are configured. */
	triageResponsibility?: LinearTriageResponsibilitySummary | null;
	/** How many upcoming cycles to create. */
	upcomingCycleCount?: number | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** Whether the viewer can add themselves to the team. False when the viewer is already a member, the team is archived, retired, or SCIM-managed, the viewer lacks the plan access or permission to add themselves, or the viewer has reached their team membership limit. Runs the same checks… */
	viewerCanJoin?: boolean | null;
	/** Whether the viewer can remove themselves from the team. False when the viewer is not a member, the team is SCIM-managed, the viewer is an app user the team does not accept, or leaving would leave the viewer without an active team. Otherwise mirrors the checks `teamMembershipDelete` applies to a… */
	viewerCanLeave?: boolean | null;
	/** The viewer's membership in the team. Null when the viewer is not a member. */
	viewerMembership?: LinearTeamMembershipSummary | null;
	/** The visibility of the team. Returns public for teams visible to all workspace members, private for teams visible only to members, and restricted for non-private teams inside a private-team boundary. */
	visibility?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearTeamArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearTeam | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearTeamConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearTeam> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** The relationship between a user and a team. It records whether the user owns the team and where the team appears in that user’s personal list. Team ownership is separate from a workspace admin or owner role. */
export type LinearTeamMembership = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Whether the user is an owner of the team. Team owners have elevated permissions for managing team settings, members, and resources. */
	owner?: boolean | null;
	/** The sort order of this team in the user's personal team list. Lower values appear first. */
	sortOrder?: number | null;
	/** The team that the membership is associated with. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user that the membership is associated with. */
	user?: LinearUserSummary | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearTeamMembershipConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearTeamMembership> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Team membership operation response. */
export type LinearTeamMembershipPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The team membership that was created or updated. */
	teamMembership?: LinearTeamMembership | null;
};

/** The relationship between a user and a team. It records whether the user owns the team and where the team appears in that user’s personal list. Team ownership is separate from a workspace admin or owner role. */
export type LinearTeamMembershipSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** Team operation response. */
export type LinearTeamPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The team that was created or updated. */
	team?: LinearTeam | null;
};

/** A group within a workspace that owns issues and defines their workflow. Teams have members, issue statuses, cycles, and settings, and can share projects with other teams. Sub-teams can inherit resources from a parent, while team visibility controls access. */
export type LinearTeamSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The team's unique key, used as a prefix in issue identifiers (e.g., 'ENG' in 'ENG-123') and in URLs. */
	key?: string | null;
	/** The team's name. */
	name?: string | null;
};

/** Reusable defaults for creating issues, projects, documents, and other resources. The template’s name and description help people choose it; templateData holds the fields and content it applies. Templates can belong to the workspace, a team, or a release pipeline, and team templates can be inherited. */
export type LinearTemplate = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The hex color of the template icon. Null if no custom color has been set. */
	color?: string | null;
	/** The body that the template applies, converted to Markdown. Form fields appear as placeholders so you can preview the template without interpreting its configuration. Null if the template has no body content. */
	content?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the template. Null if the creator's account has been deleted. */
	creator?: LinearUserSummary | null;
	/** A description of what the template is used for. */
	description?: string | null;
	/** Whether the template contains form fields. This does not indicate whether those fields have values. */
	hasFormFields?: boolean | null;
	/** The icon of the template, either a decorative icon type or an emoji string. Null if no icon has been set. */
	icon?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The parent team template this template was inherited from. Null for original (non-inherited) templates. */
	inheritedFrom?: LinearTemplateSummary | null;
	/** The time the template was most recently applied to a resource. Null if it has never been applied; this is usage history, not the time its definition was last edited. */
	lastAppliedAt?: string | null;
	/** The user who last updated the template. Null if the user's account has been deleted. */
	lastUpdatedBy?: LinearUserSummary | null;
	/** The name of the template. */
	name?: string | null;
	/** The workspace that owns this template. */
	organization?: LinearOrganizationSummary | null;
	/** The release pipeline this template is bound to. Required when the template type is 'releaseNote' and forbidden otherwise. The pipeline owns at most one release note template, which defines the format AI follows when generating release notes. */
	pipeline?: LinearReleasePipelineSummary | null;
	/** Position in the template list. Lower values appear first. */
	sortOrder?: number | null;
	/** The team that owns the template. Null for workspace templates and release-note templates scoped to a pipeline. */
	team?: LinearTeamSummary | null;
	/** The template’s configuration as a JSON-encoded string. Its structure depends on type and can contain field defaults, rich-text content, and nested issue definitions. Use content when you only need the body in Markdown rather than the full configuration. */
	templateData?: LinearJsonValue | null;
	/** The template type: issue, document, project, recurringIssue, releaseNote, or loop. The type determines the structure of templateData. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of a template mutation. */
export type LinearTemplatePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The template that was created or updated. */
	template?: LinearTemplate | null;
};

/** Reusable defaults for creating issues, projects, documents, and other resources. The template’s name and description help people choose it; templateData holds the fields and content it applies. Templates can belong to the workspace, a team, or a release pipeline, and team templates can be inherited. */
export type LinearTemplateSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the template. */
	name?: string | null;
};

/** An on-call schedule that a team’s triage responsibility can use to choose who handles incoming issues. entries contains the actual shifts and determines who is on call now; config can describe upcoming shifts for display. A schedule can be maintained through the API or synced from an… */
export type LinearTimeSchedule = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** [ALPHA] The schedule configuration. */
	config?: LinearTimeScheduleConfigSummary | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Non-overlapping shifts used to determine the current on-call user. Null if no entries are stored. */
	entries?: Array<LinearTimeScheduleEntrySummary> | null;
	/** Schedule identifier in the external service. Unique within the workspace; null for a schedule without an external reference. */
	externalId?: string | null;
	/** URL of the schedule in its source service. Null if not set. */
	externalUrl?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The integration that syncs this schedule. Null for a schedule managed directly through the API. */
	integration?: LinearIntegrationSummary | null;
	/** The name of the schedule. */
	name?: string | null;
	/** The workspace of the schedule. */
	organization?: LinearOrganizationSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** [ALPHA] The configuration of a time schedule. */
export type LinearTimeScheduleConfigSummary = {
	/** Record of the next on-call shift keyed by Linear user id, e.g. `{ "<linearUserId>": { "startsAt": "X", "endsAt": "Y" } }`. */
	nextShiftByUserId?: LinearJsonValue | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearTimeScheduleConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearTimeSchedule> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** A single entry in a time schedule, defining a time range and the user responsible during that period. */
export type LinearTimeScheduleEntrySummary = {
	/** The end time of the schedule entry in ISO 8601 date-time format. */
	endsAt?: string | null;
	/** The start time of the schedule entry in ISO 8601 date-time format. */
	startsAt?: string | null;
	/** The external email, name or reference text for the user when the reference cannot be mapped to a Linear user id. */
	userEmail?: string | null;
	/** The Linear user id of the referenced user. If the reference cannot be mapped to a Linear user then `userEmail` can be used instead. */
	userId?: string | null;
};

/** The result of a time schedule mutation. */
export type LinearTimeSchedulePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The time schedule that was created or updated. */
	timeSchedule?: LinearTimeSchedule | null;
};

/** An on-call schedule that a team’s triage responsibility can use to choose who handles incoming issues. entries contains the actual shifts and determines who is on call now; config can describe upcoming shifts for display. A schedule can be maintained through the API or synced from an… */
export type LinearTimeScheduleSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the schedule. */
	name?: string | null;
};

/** The rule that chooses who handles issues entering a team’s triage queue. action either notifies responsible users or assigns the issue. Each team has at most one rule, with responsibility supplied by exactly one manual user list or time schedule. Eligible users must be active, available, and… */
export type LinearTriageResponsibility = {
	/** The action to take when an issue is added to triage. */
	action?: string | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user selected by the current manual rotation position or active schedule shift, if that user is eligible. Reading this field does not advance the rotation. Null can mean no active shift, an unavailable or ineligible selected user, or a workspace plan without triage responsibility. For a… */
	currentUser?: LinearUserSummary | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Manually selected users. Null when responsibility is determined by timeSchedule. */
	manualSelection?: LinearTriageResponsibilityManualSelectionSummary | null;
	/** The team to which the triage responsibility belongs to. */
	team?: LinearTeamSummary | null;
	/** On-call schedule that determines the responsible user. Null when manualSelection is used. */
	timeSchedule?: LinearTimeScheduleSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearTriageResponsibilityConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearTriageResponsibility> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** Manual triage responsibility configuration specifying a set of users to assign triaged issues to, with optional round-robin rotation. */
export type LinearTriageResponsibilityManualSelectionSummary = {
	/** Ordered user UUIDs. Notification rules notify eligible users; assignment rules rotate through them, skipping inactive, unavailable, or inaccessible users. */
	userIds?: Array<string> | null;
};

/** The result of a triage responsibility mutation. */
export type LinearTriageResponsibilityPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The triage responsibility that was created or updated. */
	triageResponsibility?: LinearTriageResponsibility | null;
};

/** The rule that chooses who handles issues entering a team’s triage queue. action either notifies responsible users or assigns the issue. Each team has at most one rule, with responsibility supplied by exactly one manual user list or time schedule. Eligible users must be active, available, and… */
export type LinearTriageResponsibilitySummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** Instructions for uploading one file directly to Linear’s storage. Send the raw file bytes in an HTTP PUT to uploadUrl, with every returned header and a Content-Type matching contentType. After that request succeeds, use assetUrl to reference the file in Linear. Preparing these instructions does… */
export type LinearUploadFile = {
	/** URL to reference in issue descriptions, comments, or attachments after the upload succeeds. */
	assetUrl?: string | null;
	/** MIME type to send in the upload request's Content-Type header. */
	contentType?: string | null;
	/** The generated storage path. The original filename is preserved in the download headers. */
	filename?: string | null;
	/** Headers required by the PUT request, in addition to Content-Type matching contentType. */
	headers?: Array<LinearUploadFileHeaderSummary> | null;
	/** Optional metadata associated with the upload, such as the related issue or comment ID. */
	metaData?: LinearJsonValue | null;
	/** The exact number of bytes expected in the upload request. */
	size?: number | null;
	/** Signed URL for an HTTP PUT of the file bytes. The request must start within one minute of generating the URL. */
	uploadUrl?: string | null;
};

/** An HTTP header required by the signed upload request. */
export type LinearUploadFileHeaderSummary = {
	/** Upload file header key. */
	key?: string | null;
	/** Upload file header value. */
	value?: string | null;
};

/** The result of preparing a direct upload. success confirms that an upload destination was prepared, not that file bytes have reached storage. Read uploadFile, perform its PUT request, and only then use the asset URL in content or an attachment. */
export type LinearUploadPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The upload file details including signed URL, asset URL, and required headers. Null if the upload could not be prepared. */
	uploadFile?: LinearUploadFile | null;
};

/** A usage alert triggered when a workspace crosses a billing or consumption threshold. */
export type LinearUsageAlert = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** Type-specific snapshot captured when the alert was triggered, keyed by the alert type — for example the credit balance and threshold for a lowBalance alert. A resolution entry is added once new usage credits have landed and cleared the alert's condition. */
	metadata?: LinearJsonValue | null;
	/** The time when the usage alert was resolved or archived. Null if the alert is still active. */
	resolvedAt?: string | null;
	/** The kind of usage alert that was triggered. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearUsageAlertConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearUsageAlert> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** A person or application account in a workspace. Workspace roles and team memberships determine which data the account can access; guests are limited to teams they join. Use viewer to identify the account making the current request, including application accounts. */
export type LinearUser = {
	/** Whether the account is currently active in the workspace. False for suspended or otherwise disabled accounts; disableReason explains the recorded reason. Inactive user records can still appear on historical work. */
	active?: boolean | null;
	/** Whether the user is a workspace administrator. On Free plans, all members are treated as admins. */
	admin?: boolean | null;
	/** Whether this account represents an installed application rather than a person. */
	app?: boolean | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The background color of the avatar for users without set avatar. */
	avatarBackgroundColor?: string | null;
	/** The avatar image URL. Null if no avatar has been set. */
	avatarUrl?: string | null;
	/** [DEPRECATED] Hash for the user to be used in calendar URLs. */
	calendarHash?: string | null;
	/** Whether this user can access any public team in the workspace. True for non-guest members and app users with public team access. */
	canAccessAnyPublicTeam?: boolean | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Number of issues created. */
	createdIssueCount?: number | null;
	/** A short description of the user, such as their title or a brief bio. */
	description?: string | null;
	/** The reason why the user account is disabled. Null if the user is active. Possible values include admin suspension, downgrade, voluntary departure, or pending invite. */
	disableReason?: string | null;
	/** The user's display (nick) name. Must be unique within the workspace. */
	displayName?: string | null;
	/** The user's email address. */
	email?: string | null;
	/** The user's GitHub user ID. */
	gitHubUserId?: string | null;
	/** Whether the user is a guest in the workspace and limited to accessing a subset of teams. */
	guest?: boolean | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The initials of the user. */
	initials?: string | null;
	/** Whether the user can be assigned to issues. Active app users require the assignments capability. The Linear agent also requires coding sessions to be enabled. */
	isAssignable?: boolean | null;
	/** Whether the user is the currently authenticated user. */
	isMe?: boolean | null;
	/** Whether the user can be mentioned. Active app users require the mentions capability. */
	isMentionable?: boolean | null;
	/** The last time the user was seen online. Updated based on user activity. Null if the user has never been seen. */
	lastSeen?: string | null;
	/** The user's full name. */
	name?: string | null;
	/** The workspace that the user belongs to. */
	organization?: LinearOrganizationSummary | null;
	/** Whether the user is a workspace owner, which is the highest permission level. */
	owner?: boolean | null;
	/** The emoji representing the user's current status. Null if no status is set. */
	statusEmoji?: string | null;
	/** The text label of the user's current status. Null if no status is set. */
	statusLabel?: string | null;
	/** The time at which the current status is cleared. Null if the status has no expiration. */
	statusUntilAt?: string | null;
	/** Whether this agent user supports agent sessions. */
	supportsAgentSessions?: boolean | null;
	/** The user’s IANA time zone, such as Europe/Helsinki. This is used for user-specific schedules and reminders. Null if no time zone has been recorded. */
	timezone?: string | null;
	/** The user's job title. */
	title?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** User's profile URL. */
	url?: string | null;
};

/** User admin operation response. */
export type LinearUserAdminPayload = {
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** User operation response. */
export type LinearUserPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The user that was created or updated. */
	user?: LinearUser | null;
};

/** A user’s preferences for notifications and the Linear app within a workspace. Channel preferences enable delivery methods, category preferences choose which events use them, and delivery preferences control scheduling. These are separate from billing subscriptions. */
export type LinearUserSettings = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Whether to auto-assign newly created issues to the current user by default. */
	autoAssignToSelf?: boolean | null;
	/** A unique hash for the user, used to construct secure calendar subscription URLs. */
	calendarHash?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user's last seen time for the pulse feed. */
	feedLastSeenTime?: string | null;
	/** The user's preferred schedule for receiving feed summary digests. Null if the user has not set a preference and will use the workspace default. */
	feedSummarySchedule?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The user's notification channel preferences, indicating which notification delivery channels (email, in-app, mobile push, Slack) are enabled. */
	notificationChannelPreferences?: LinearNotificationChannelPreferencesSummary | null;
	/** Whether to show line numbers in code blocks. */
	showCodeBlockLineNumbers?: boolean | null;
	/** Whether to show full user names instead of display names. */
	showFullUserNames?: boolean | null;
	/** Whether this user is subscribed to receive changelog emails about Linear product updates. */
	subscribedToChangelog?: boolean | null;
	/** Whether this user is subscribed to receive Data Processing Agreement (DPA) related emails. */
	subscribedToDPA?: boolean | null;
	/** Whether this user is subscribed to receive email notifications when their workspace invitations are accepted. */
	subscribedToInviteAccepted?: boolean | null;
	/** Whether this user is subscribed to receive emails about privacy policy and legal updates. */
	subscribedToPrivacyLegalUpdates?: boolean | null;
	/** The user's theme configuration for the specified color mode (light/dark) and device type (desktop/mobile). Returns null if no valid theme preset is configured. */
	theme?: LinearUserSettingsThemeSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The user that these settings belong to. */
	user?: LinearUserSummary | null;
};

/** User settings flag update response. */
export type LinearUserSettingsFlagPayload = {
	/** The flag key which was updated. */
	flag?: string | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The flag value after update. */
	value?: number | null;
};

/** User settings flags reset response. */
export type LinearUserSettingsFlagsResetPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** User settings operation response. */
export type LinearUserSettingsPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The user's settings. */
	userSettings?: LinearUserSettings | null;
};

/** The user's resolved theme configuration for a specific color mode and device type. */
export type LinearUserSettingsThemeSummary = {
	/** The theme preset. */
	preset?: string | null;
};

/** A person or application account in a workspace. Workspace roles and team memberships determine which data the account can access; guests are limited to teams they join. Use viewer to identify the account making the current request, including application accounts. */
export type LinearUserSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The user's full name. */
	name?: string | null;
	/** The user's job title. */
	title?: string | null;
};

/** A saved set of display settings for a particular view and scope. Workspace defaults and personal overrides are separate records; personal values take precedence when the view is displayed. These settings control presentation, while a custom view’s filters determine its matching items. */
export type LinearViewPreferences = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The settings stored on this record, which may contain only a subset of the available fields. Unset values fall back to workspace or system defaults when the view is displayed; this field does not return that merged result. */
	preferences?: LinearViewPreferencesValuesSummary | null;
	/** The type of view preferences: "organization" for workspace-wide defaults or "user" for personal overrides. */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The kind of view these settings apply to, such as board, cycle, project, or customView. */
	viewType?: string | null;
};

/** The result of a view preferences mutation. */
export type LinearViewPreferencesPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The view preferences entity being mutated. */
	viewPreferences?: LinearViewPreferences | null;
};

/** A saved set of display settings for a particular view and scope. Workspace defaults and personal overrides are separate records; personal values take precedence when the view is displayed. These settings control presentation, while a custom view’s filters determine its matching items. */
export type LinearViewPreferencesSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
};

/** Display settings shared by several kinds of views. Use the fields relevant to the viewType you are configuring; unrelated fields may have no effect there. A missing or null value is unset, so the displayed view can fall back to workspace or system defaults. These settings affect presentation,… */
export type LinearViewPreferencesValuesSummary = {
	/** Whether to show the loop last executed field. */
	automationFieldLastExecuted?: boolean | null;
	/** Whether to show loop run statistics. */
	automationFieldStats?: boolean | null;
	/** Whether to show the loop team field. */
	automationFieldTeam?: boolean | null;
	/** Whether to show the loop trigger field. */
	automationFieldTrigger?: boolean | null;
	/** The loop grouping. Values: none, team, trigger, owner. */
	automationGrouping?: string | null;
	/** The loop ordering. Values: name, lastExecuted, runs, trigger, team, owner, sortOrder. */
	automationOrdering?: string | null;
	/** Whether to group consecutive runs with no changes in Loop run history. */
	automationRunHistoryGroupNoChanges?: boolean | null;
	/** Whether to show the number of recorded changes in Loop run history. */
	automationRunHistoryShowChangeCount?: boolean | null;
	/** Whether to show the run duration in Loop run history. */
	automationRunHistoryShowDuration?: boolean | null;
	/** Whether to show the initiative identifier in Loop run history. */
	automationRunHistoryShowInitiativeIdentifier?: boolean | null;
	/** Whether to show the issue identifier in Loop run history. */
	automationRunHistoryShowIssueIdentifier?: boolean | null;
	/** Whether to show the project identifier in Loop run history. */
	automationRunHistoryShowProjectIdentifier?: boolean | null;
	/** Whether to show sub-team loops. */
	automationShowDescendants?: boolean | null;
	/** Whether to show disabled loops. */
	automationShowDisabled?: boolean | null;
	/** Whether to show templates above the workspace loops list. */
	automationShowTemplates?: boolean | null;
	/** Period for loop statistics: day (24 hours), week (7 days), or month (30 days). */
	automationStatsPeriod?: string | null;
	/** Whether issues in closed columns should be ordered by recency. */
	closedIssuesOrderedByRecency?: boolean | null;
	/** Group identifiers in the desired order for board columns. These reorder groups, not the issues within each group. */
	columnOrderBoard?: Array<string> | null;
	/** Group identifiers in the desired order for list groups. These reorder groups, not the issues within each group. */
	columnOrderList?: Array<string> | null;
	/** Whether to show the release date field for continuous pipeline releases. */
	continuousPipelineReleaseFieldReleaseDate?: boolean | null;
	/** Whether to show the release-note field for continuous pipeline releases. */
	continuousPipelineReleaseFieldReleaseNote?: boolean | null;
	/** Whether to show the version field for continuous pipeline releases. */
	continuousPipelineReleaseFieldVersion?: boolean | null;
	/** The continuous pipeline releases view grouping. Values: releaseDay, none. */
	continuousPipelineReleasesViewGrouping?: string | null;
	/** Whether to show the custom view creation date field. */
	customViewFieldDateCreated?: boolean | null;
	/** Whether to show the custom view updated date field. */
	customViewFieldDateUpdated?: boolean | null;
	/** Whether to show the custom view owner field. */
	customViewFieldOwner?: boolean | null;
	/** Whether to show the custom view visibility field. */
	customViewFieldVisibility?: boolean | null;
	/** The custom views ordering. Values: name, owner, createdAt, updatedAt. */
	customViewsOrdering?: string | null;
	/** Whether to show the customer domains field. */
	customerFieldDomains?: boolean | null;
	/** Whether to show the customer owner field. */
	customerFieldOwner?: boolean | null;
	/** Whether to show the customer request count field. */
	customerFieldRequestCount?: boolean | null;
	/** Whether to show the customer revenue field. */
	customerFieldRevenue?: boolean | null;
	/** Whether to show the customer size field. */
	customerFieldSize?: boolean | null;
	/** Whether to show the customer source field. */
	customerFieldSource?: boolean | null;
	/** Whether to show the customer status field. */
	customerFieldStatus?: boolean | null;
	/** Whether to show the customer tier field. */
	customerFieldTier?: boolean | null;
	/** Whether to show the issue identifier field in the customer page. */
	customerPageNeedsFieldIssueIdentifier?: boolean | null;
	/** Whether to show the issue priority field in the customer page. */
	customerPageNeedsFieldIssuePriority?: boolean | null;
	/** Whether to show the issue status field in the customer page. */
	customerPageNeedsFieldIssueStatus?: boolean | null;
	/** Whether to show the issue due date field in the customer page. */
	customerPageNeedsFieldIssueTargetDueDate?: boolean | null;
	/** Whether to show completed issues and projects in the customer page. Values: day, week, month, all, none. */
	customerPageNeedsShowCompletedIssuesAndProjects?: string | null;
	/** Whether to show important customer needs first. */
	customerPageNeedsShowImportantFirst?: boolean | null;
	/** The customer page needs view grouping. Values: statusType, none. */
	customerPageNeedsViewGrouping?: string | null;
	/** The customer page needs view ordering. Values: createdAt, statusType. */
	customerPageNeedsViewOrdering?: string | null;
	/** The customers view ordering. Values: name, createdAt, owner, status, revenue, size, tier, approximateNeedCount. */
	customersViewOrdering?: string | null;
	/** Whether to show the dashboard creation date field. */
	dashboardFieldDateCreated?: boolean | null;
	/** Whether to show the dashboard updated date field. */
	dashboardFieldDateUpdated?: boolean | null;
	/** Whether to show the dashboard owner field. */
	dashboardFieldOwner?: boolean | null;
	/** The dashboards ordering. Values: name, owner, createdAt, updatedAt. */
	dashboardsOrdering?: string | null;
	/** Whether to show the creator field for documents. */
	documentFieldCreator?: boolean | null;
	/** Whether to show the created date field for documents. */
	documentFieldDateCreated?: boolean | null;
	/** Whether to show the updated date field for documents. */
	documentFieldDateUpdated?: boolean | null;
	/** Whether to show the owner field for documents. */
	documentFieldOwner?: boolean | null;
	/** Whether to show the parent field for documents. */
	documentFieldParent?: boolean | null;
	/** Whether to show important embedded customer needs first. */
	embeddedCustomerNeedsShowImportantFirst?: boolean | null;
	/** The embedded customer needs view ordering. Values: createdAt, customerName, customerRevenue. */
	embeddedCustomerNeedsViewOrdering?: string | null;
	/** Whether to show the issue assignee field. */
	fieldAssignee?: boolean | null;
	/** Whether to show the customer request count field. */
	fieldCustomerCount?: boolean | null;
	/** Whether to show the customer revenue field. */
	fieldCustomerRevenue?: boolean | null;
	/** Whether to show the cycle field. */
	fieldCycle?: boolean | null;
	/** Whether to show the issue archived date field. */
	fieldDateArchived?: boolean | null;
	/** Whether to show the issue creation date field. */
	fieldDateCreated?: boolean | null;
	/** Whether to show the issue last activity date field. */
	fieldDateMyActivity?: boolean | null;
	/** Whether to show the issue updated date field. */
	fieldDateUpdated?: boolean | null;
	/** Whether to show the due date field. */
	fieldDueDate?: boolean | null;
	/** Whether to show the issue estimate field. */
	fieldEstimate?: boolean | null;
	/** Whether to show the issue identifier field. */
	fieldId?: boolean | null;
	/** Whether to show the labels field. */
	fieldLabels?: boolean | null;
	/** Whether to show the link count field. */
	fieldLinkCount?: boolean | null;
	/** Whether to show the milestone field. */
	fieldMilestone?: boolean | null;
	/** Whether to show preview links. */
	fieldPreviewLinks?: boolean | null;
	/** Whether to show the issue priority field. */
	fieldPriority?: boolean | null;
	/** Whether to show the project field. */
	fieldProject?: boolean | null;
	/** Whether to show the pull requests field. */
	fieldPullRequests?: boolean | null;
	/** Whether to show the release field. */
	fieldRelease?: boolean | null;
	/** Whether to show the Sentry issues field. */
	fieldSentryIssues?: boolean | null;
	/** Whether to show the SLA field. */
	fieldSla?: boolean | null;
	/** Whether to show the issue status field. */
	fieldStatus?: boolean | null;
	/** Whether to show the time in current status field. */
	fieldTimeInCurrentStatus?: boolean | null;
	/** Whether to show the avatars of the other people currently viewing an issue. */
	fieldUserPresence?: boolean | null;
	/** The ordering mode for groups. Supersedes projectGroupOrdering. Values: custom, default, asc, desc, name, targetDate, status, priority, stage, releaseDate, version. */
	groupOrderingMode?: string | null;
	/** The identifiers of groups to hide as board columns. These identify the values of the active grouping, such as status or assignee IDs, rather than issue IDs. */
	hiddenColumns?: Array<string> | null;
	/** The identifiers of groups to hide in the list layout. The identifiers depend on the active grouping, such as status IDs when grouping by status. */
	hiddenGroupsList?: Array<string> | null;
	/** The identifiers of groups to hide as board rows. These correspond to the active sub-grouping, rather than the individual issues in a row. */
	hiddenRows?: Array<string> | null;
	/** The inbox view grouping. Values: none, focus. */
	inboxViewGrouping?: string | null;
	/** The inbox view ordering. Values: movedToInboxAt, reverseMovedToInboxAt, priority. */
	inboxViewOrdering?: string | null;
	/** Whether to show the initiative activity field. */
	initiativeFieldActivity?: boolean | null;
	/** Whether to show the initiative completed date field. */
	initiativeFieldDateCompleted?: boolean | null;
	/** Whether to show the initiative created date field. */
	initiativeFieldDateCreated?: boolean | null;
	/** Whether to show the initiative updated date field. */
	initiativeFieldDateUpdated?: boolean | null;
	/** Whether to show the initiative description field. */
	initiativeFieldDescription?: boolean | null;
	/** Whether to show the initiative active projects health field. */
	initiativeFieldHealth?: boolean | null;
	/** Whether to show the initiative identifier field. */
	initiativeFieldId?: boolean | null;
	/** Whether to show the initiative health field. */
	initiativeFieldInitiativeHealth?: boolean | null;
	/** Whether to show the initiative labels field. */
	initiativeFieldLabels?: boolean | null;
	/** Whether to show the initiative lead team field. */
	initiativeFieldLeadTeam?: boolean | null;
	/** Whether to show the initiative owner field. */
	initiativeFieldOwner?: boolean | null;
	/** Whether to show the initiative priority field. */
	initiativeFieldPriority?: boolean | null;
	/** Whether to show the initiative projects field. */
	initiativeFieldProjects?: boolean | null;
	/** Whether to show the initiative start date field. */
	initiativeFieldStartDate?: boolean | null;
	/** Whether to show the initiative status field. */
	initiativeFieldStatus?: boolean | null;
	/** Whether to show the initiative target date field. */
	initiativeFieldTargetDate?: boolean | null;
	/** Whether to show the initiative teams field. */
	initiativeFieldTeams?: boolean | null;
	/** The initiative grouping. Values: none, team, leadTeam, owner, health, status, priority, activity, label, labelGroup. */
	initiativeGrouping?: string | null;
	/** The UUID of the initiative-label group to use when initiativeGrouping is labelGroup. Its child labels define the groups. */
	initiativeGroupingLabelGroupId?: string | null;
	/** The initiative ordering. Values: sortOrder, name, status, targetDate, updatedAt, healthUpdatedAt, priority, activity. */
	initiativesViewOrdering?: string | null;
	/** The issue grouping. Values: sla, focus, assignee, delegate, workflowState, workflowStateType, priority, project, projectMilestone, cycle, team, rootIssue, label, labelGroup, customer, release, releaseDay, activityDate, none. */
	issueGrouping?: string | null;
	/** The UUID of the label group to use when issueGrouping is labelGroup. The group’s child labels become the groups in the view. */
	issueGroupingLabelGroupId?: string | null;
	/** How sub-issues appear in the hierarchy: none displays issues without nesting, showAll includes all sub-issues, and showMatching includes only sub-issues matching the view’s filters. This controls presentation rather than changing parent relationships. */
	issueNesting?: string | null;
	/** The issue sub-grouping. Values: sla, focus, assignee, delegate, workflowState, workflowStateType, priority, project, projectMilestone, cycle, team, rootIssue, label, labelGroup, customer, release, releaseDay, activityDate, none. */
	issueSubGrouping?: string | null;
	/** The UUID of the label group to use when issueSubGrouping is labelGroup. It determines the second level of grouping within each primary group. */
	issueSubGroupingLabelGroupId?: string | null;
	/** The issue layout: list for rows, board for columns, or split for a list with a detail panel. Layout-specific settings, such as empty-group visibility, apply only in that layout. */
	layout?: string | null;
	/** Whether to show the member joined date field. */
	memberFieldJoined?: boolean | null;
	/** Whether to show the member status field. */
	memberFieldStatus?: boolean | null;
	/** Whether to show the member teams field. */
	memberFieldTeams?: boolean | null;
	/** Whether clicking an item in a board or list opens it in a split view panel. */
	openInSplitView?: boolean | null;
	/** Whether to show completed issues last in project customer needs. */
	projectCustomerNeedsShowCompletedIssuesLast?: boolean | null;
	/** Whether to show important project customer needs first. */
	projectCustomerNeedsShowImportantFirst?: boolean | null;
	/** The project customer needs view grouping. Values: issue, customerOwner, customerStatus, customerTier, none. */
	projectCustomerNeedsViewGrouping?: string | null;
	/** The project customer needs view ordering. Values: createdAt, customerName, customerRevenue. */
	projectCustomerNeedsViewOrdering?: string | null;
	/** Whether to show the project activity field. */
	projectFieldActivity?: boolean | null;
	/** Whether to show the project customer count field. */
	projectFieldCustomerCount?: boolean | null;
	/** Whether to show the project customer revenue field. */
	projectFieldCustomerRevenue?: boolean | null;
	/** Whether to show the project completion date field. */
	projectFieldDateCompleted?: boolean | null;
	/** Whether to show the project creation date field. */
	projectFieldDateCreated?: boolean | null;
	/** Whether to show the project updated date field. */
	projectFieldDateUpdated?: boolean | null;
	/** Whether to show the project description field. */
	projectFieldDescription?: boolean | null;
	/** Whether to show the project description field on the board. */
	projectFieldDescriptionBoard?: boolean | null;
	/** Whether to show the project health field. */
	projectFieldHealth?: boolean | null;
	/** Whether to show the project health field on the timeline. */
	projectFieldHealthTimeline?: boolean | null;
	/** Whether to show the project identifier field. */
	projectFieldId?: boolean | null;
	/** Whether to show the project initiatives field. */
	projectFieldInitiatives?: boolean | null;
	/** Whether to show the project issue count field. */
	projectFieldIssues?: boolean | null;
	/** Whether to show the project labels field. */
	projectFieldLabels?: boolean | null;
	/** Whether to show the project lead field. */
	projectFieldLead?: boolean | null;
	/** Whether to show the project lead field on the timeline. */
	projectFieldLeadTimeline?: boolean | null;
	/** Whether to show the project members field. */
	projectFieldMembers?: boolean | null;
	/** Whether to show the project members field on the board. */
	projectFieldMembersBoard?: boolean | null;
	/** Whether to show the project members field on the list. */
	projectFieldMembersList?: boolean | null;
	/** Whether to show the project members field on the timeline. */
	projectFieldMembersTimeline?: boolean | null;
	/** Whether to show the project milestone field. */
	projectFieldMilestone?: boolean | null;
	/** Whether to show the project milestone field on the timeline. */
	projectFieldMilestoneTimeline?: boolean | null;
	/** Whether to show the project predictions field. */
	projectFieldPredictions?: boolean | null;
	/** Whether to show the project predictions field on the timeline. */
	projectFieldPredictionsTimeline?: boolean | null;
	/** Whether to show the project priority field. */
	projectFieldPriority?: boolean | null;
	/** Whether to show the project relations field. */
	projectFieldRelations?: boolean | null;
	/** Whether to show the project relations field on the timeline. */
	projectFieldRelationsTimeline?: boolean | null;
	/** Whether to show the project roadmaps field. */
	projectFieldRoadmaps?: boolean | null;
	/** Whether to show the project roadmaps field on the board. */
	projectFieldRoadmapsBoard?: boolean | null;
	/** Whether to show the project roadmaps field on the list. */
	projectFieldRoadmapsList?: boolean | null;
	/** Whether to show the project roadmaps field on the timeline. */
	projectFieldRoadmapsTimeline?: boolean | null;
	/** Whether to show the project rollout stage field. */
	projectFieldRolloutStage?: boolean | null;
	/** Whether to show the project start date field. */
	projectFieldStartDate?: boolean | null;
	/** Whether to show the project status field. */
	projectFieldStatus?: boolean | null;
	/** Whether to show the project status field on the timeline. */
	projectFieldStatusTimeline?: boolean | null;
	/** Whether to show the project target date field. */
	projectFieldTargetDate?: boolean | null;
	/** Whether to show the project teams field. */
	projectFieldTeams?: boolean | null;
	/** Whether to show the project teams field on the board. */
	projectFieldTeamsBoard?: boolean | null;
	/** Whether to show the project teams field on the list. */
	projectFieldTeamsList?: boolean | null;
	/** Whether to show the project teams field on the timeline. */
	projectFieldTeamsTimeline?: boolean | null;
	/** The project grouping. Values: statusType, activity, leadTeam, lead, member, health, none, status, priority, label, labelGroup, roadmap, initiative, subInitiative, team, startDate, targetDate, rolloutStage, customer. */
	projectGrouping?: string | null;
	/** Date grouping interval: month, quarter, halfYear, or year. */
	projectGroupingDateResolution?: string | null;
	/** The UUID of the project-label group to use when projectGrouping is labelGroup. Its child labels define the groups. */
	projectGroupingLabelGroupId?: string | null;
	/** The project layout type. Values: list, timeline, board. */
	projectLayout?: string | null;
	/** How to show empty project groups. Values: all, none, upcoming. */
	projectShowEmptyGroups?: string | null;
	/** How to show empty project groups on the board layout. Values: all, none, upcoming. */
	projectShowEmptyGroupsBoard?: string | null;
	/** How to show empty project groups on the list layout. Values: all, none, upcoming. */
	projectShowEmptyGroupsList?: string | null;
	/** How to show empty project groups on the timeline layout. Values: all, none, upcoming. */
	projectShowEmptyGroupsTimeline?: string | null;
	/** How to show empty project sub-groups. Values: all, none, upcoming. */
	projectShowEmptySubGroups?: string | null;
	/** How to show empty project sub-groups on the board layout. Values: all, none, upcoming. */
	projectShowEmptySubGroupsBoard?: string | null;
	/** How to show empty project sub-groups on the list layout. Values: all, none, upcoming. */
	projectShowEmptySubGroupsList?: string | null;
	/** How to show empty project sub-groups on the timeline layout. Values: all, none, upcoming. */
	projectShowEmptySubGroupsTimeline?: string | null;
	/** The project sub-grouping. Values: statusType, activity, leadTeam, lead, member, health, none, status, priority, label, labelGroup, roadmap, initiative, subInitiative, team, startDate, targetDate, rolloutStage, customer. */
	projectSubGrouping?: string | null;
	/** The UUID of the project-label group to use when projectSubGrouping is labelGroup. Its child labels define the second level of grouping. */
	projectSubGroupingLabelGroupId?: string | null;
	/** The project ordering. Values: sortOrder, name, createdAt, updatedAt, healthUpdatedAt, startDate, targetDate, status, priority, customerCount, customerImportantCount, customerRevenue, activity. */
	projectViewOrdering?: string | null;
	/** Whether to show the latest release field for release pipelines. */
	releasePipelineFieldLatestRelease?: boolean | null;
	/** Whether to show the releases field for release pipelines. */
	releasePipelineFieldReleases?: boolean | null;
	/** Whether to show the teams field for release pipelines. */
	releasePipelineFieldTeams?: boolean | null;
	/** Whether to show the type field for release pipelines. */
	releasePipelineFieldType?: boolean | null;
	/** The release pipeline grouping. Values: none, team. */
	releasePipelineGrouping?: string | null;
	/** The release pipelines view ordering. Values: title, type, releases, latestRelease. */
	releasePipelinesViewOrdering?: string | null;
	/** Whether agent and bot reviews without a decision, such as comments and running reviews, show on review list items. Approvals and change requests always show. Null if the preference is unset. */
	reviewFieldAgentActivity?: boolean | null;
	/** Whether to show the review avatar field. */
	reviewFieldAvatar?: boolean | null;
	/** No longer used. Previously controlled the review checks field. */
	reviewFieldChecks?: boolean | null;
	/** Whether to show the review GitHub team field. */
	reviewFieldGithubTeam?: boolean | null;
	/** Whether to show the review identifier field. */
	reviewFieldIdentifier?: boolean | null;
	/** Whether to show GitHub labels on review list items. Null if the preference is unset. */
	reviewFieldLabels?: boolean | null;
	/** Whether to show the pull request opened timestamp. */
	reviewFieldOpenedAt?: boolean | null;
	/** No longer used. Previously controlled the review preview links field. */
	reviewFieldPreviewLinks?: boolean | null;
	/** Whether to show the quick-to-review badge on review list items. Null if the preference is unset. */
	reviewFieldQuickToReview?: boolean | null;
	/** Whether to show the review repository field. */
	reviewFieldRepository?: boolean | null;
	/** Whether to show reviewer avatars on review list items. Null if the preference is unset. */
	reviewFieldReviewers?: boolean | null;
	/** Whether to show the pull request risk level on review list items. Null if the preference is unset. */
	reviewFieldRisk?: boolean | null;
	/** Whether to show the most pressing SLA from connected issues on review list items. Null if the preference is unset. */
	reviewFieldSla?: boolean | null;
	/** Whether to show review status details on a second line. */
	reviewFieldStatusDetails?: boolean | null;
	/** The review grouping. Values: responsibility, creator, status, repository, none. */
	reviewGrouping?: string | null;
	/** The review view ordering. Values: closestToMerge, linkedIssuePriority, title, status, openedAt, updatedAt, diffSize, creator, manual. */
	reviewViewOrdering?: string | null;
	/** Whether to show the completion field for scheduled pipeline releases. */
	scheduledPipelineReleaseFieldCompletion?: boolean | null;
	/** Whether to show the description field for scheduled pipeline releases. */
	scheduledPipelineReleaseFieldDescription?: boolean | null;
	/** Whether to show the release date field for scheduled pipeline releases. */
	scheduledPipelineReleaseFieldReleaseDate?: boolean | null;
	/** Whether to show the release-note field for scheduled pipeline releases. */
	scheduledPipelineReleaseFieldReleaseNote?: boolean | null;
	/** Whether to show the version field for scheduled pipeline releases. */
	scheduledPipelineReleaseFieldVersion?: boolean | null;
	/** The scheduled pipeline releases view grouping. Values: stage, none. */
	scheduledPipelineReleasesViewGrouping?: string | null;
	/** The scheduled pipeline releases view ordering. Values: version, stage, releaseDate. */
	scheduledPipelineReleasesViewOrdering?: string | null;
	/** Result type filter: All, Issue, Project, Document, PullRequest, or Initiative. */
	searchResultType?: string | null;
	/** The search view ordering. Values: relevance, createdAt, updatedAt. */
	searchViewOrdering?: string | null;
	/** Whether the view displays archived items. This is a saved display preference; pass includeArchived on a GraphQL connection when you also need that query to return archived records. */
	showArchivedItems?: boolean | null;
	/** Whether completed agent sessions are shown and for how long. Values: day, week, month, all, none. */
	showCompletedAgentSessions?: string | null;
	/** Which completed issues remain visible: all, none, or those completed within the last day, week, or month. currentCycle uses the team’s previous cycle completion time, falling back to the active cycle’s start. These options also apply to canceled issues based on when they were closed. */
	showCompletedIssues?: string | null;
	/** Whether completed projects are shown and for how long. Values: week, month, all, none, 3months, 6months. */
	showCompletedProjects?: string | null;
	/** Whether completed reviews are shown and for how long. Values: day, week, month, all, none. */
	showCompletedReviews?: string | null;
	/** Whether to show draft reviews. */
	showDraftReviews?: boolean | null;
	/** Whether to show empty groups. */
	showEmptyGroups?: boolean | null;
	/** Whether to show empty groups on the board layout. */
	showEmptyGroupsBoard?: boolean | null;
	/** Whether to show empty groups on the list layout. */
	showEmptyGroupsList?: boolean | null;
	/** Whether to show empty sub-groups. */
	showEmptySubGroups?: boolean | null;
	/** Whether to show empty sub-groups on the board layout. */
	showEmptySubGroupsBoard?: boolean | null;
	/** Whether to show empty sub-groups on the list layout. */
	showEmptySubGroupsList?: boolean | null;
	/** Whether to show sub-initiatives nested. */
	showNestedInitiatives?: boolean | null;
	/** Whether a team's project views show only the projects that team leads. When true, projects the team only contributes to are hidden. Null if the preference is unset. */
	showOnlyLeadTeamProjects?: boolean | null;
	/** Whether to show only snoozed items. */
	showOnlySnoozedItems?: boolean | null;
	/** Whether to show parent issues for sub-issues. */
	showParents?: boolean | null;
	/** Whether to show read items. */
	showReadItems?: boolean | null;
	/** Whether to show snoozed items. */
	showSnoozedItems?: boolean | null;
	/** Whether to show sub-initiative projects. */
	showSubInitiativeProjects?: boolean | null;
	/** Whether to show sub-issues. */
	showSubIssues?: boolean | null;
	/** Whether to show sub-team issues. */
	showSubTeamIssues?: boolean | null;
	/** Whether to show sub-team projects. */
	showSubTeamProjects?: boolean | null;
	/** Whether to show supervised issues. */
	showSupervisedIssues?: boolean | null;
	/** Whether to show team-level initiatives in the workspace. */
	showTeamInitiatives?: boolean | null;
	/** Whether team reviews are shown in the reviews list. */
	showTeamReviews?: boolean | null;
	/** Whether to show triage issues. */
	showTriageIssues?: boolean | null;
	/** Whether to show unread items first. */
	showUnreadItemsFirst?: boolean | null;
	/** Whether to show the team cycle field. */
	teamFieldCycle?: boolean | null;
	/** Whether to show the team creation date field. */
	teamFieldDateCreated?: boolean | null;
	/** Whether to show the team updated date field. */
	teamFieldDateUpdated?: boolean | null;
	/** Whether to show the team identifier field. */
	teamFieldIdentifier?: boolean | null;
	/** Whether to show the team members field. */
	teamFieldMembers?: boolean | null;
	/** Whether to show the team membership field. */
	teamFieldMembership?: boolean | null;
	/** Whether to show the team owner field. */
	teamFieldOwner?: boolean | null;
	/** Whether to show the team projects field. */
	teamFieldProjects?: boolean | null;
	/** The team view ordering. Values: name, createdAt, updatedAt. */
	teamViewOrdering?: string | null;
	/** UUIDs of teams whose cycles appear above the timeline. */
	timelineChronologyShowCycleTeamIds?: Array<string> | null;
	/** Whether to show week numbers in timeline chronology bar. */
	timelineChronologyShowWeekNumbers?: boolean | null;
	/** Whether to show the projects aside panel on the timeline. */
	timelineShowProjectsAside?: boolean | null;
	/** Timeline zoom scale. Higher values show fewer days across the same width; the interface uses values from 0.5 to 100. */
	timelineZoomScale?: number | null;
	/** The triage view ordering. Values: startedTriage, priority, dueDate, dateCreated, reverseDateCreated. */
	triageViewOrdering?: string | null;
	/** The issue ordering. Values: manual, title, priority, dateCreated, dateUpdated, dateMyActivity, dueDate, linkCount, estimate, workflowState, assignee, delegate, customerCount, customerImportantCount, customerRevenue, accumulatedStateUpdatedAt. */
	viewOrdering?: string | null;
	/** Sort direction: asc for ascending or desc for descending. */
	viewOrderingDirection?: string | null;
	/** The workspace members view ordering. Values: title, status, joined. */
	workspaceMembersViewOrdering?: string | null;
};

/** A subscription that delivers Linear events to your HTTPS endpoint as signed HTTP POST requests. resourceTypes selects the event streams, while the team settings limit which team events are included. Manually created webhooks have their own URL and signing secret; OAuth application webhooks use… */
export type LinearWebhook = {
	/** Whether to receive events from all public teams in the workspace, including public teams created later. */
	allPublicTeams?: boolean | null;
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** The user who created the webhook. Null if the creator is unavailable or it was created for an OAuth application. */
	creator?: LinearUserSummary | null;
	/** Whether the webhook is enabled. When disabled, no payloads will be delivered even if matching events occur. */
	enabled?: boolean | null;
	/** Up to 50 recorded delivery failures for this webhook in the current workspace, newest first. */
	failures?: Array<LinearWebhookFailureEventSummary> | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** A human-readable label for the webhook, used for identification in the UI. Null if no label has been set. */
	label?: string | null;
	/** The resource types this webhook is subscribed to (e.g., 'Issue', 'Comment', 'Project', 'Cycle'). The webhook will only receive payloads for events affecting these resource types. */
	resourceTypes?: Array<string> | null;
	/** The secret used to sign webhook payloads with HMAC-SHA256. Your receiver uses it to verify that a request came from Linear and that the body has not changed. Keep it private and update your receiver when rotating it. Null means the secret is unavailable on this record, as with an OAuth webhook… */
	secret?: string | null;
	/** The team whose events this webhook receives. Null when the subscription is not limited to one team. */
	team?: LinearTeamSummary | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
	/** The destination URL where webhook payloads will be sent via HTTP POST. Null for OAuth application webhooks, which use the webhook URL configured on the OAuth client instead. */
	url?: string | null;
};

/** A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size. */
export type LinearWebhookConnection = {
	/** The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction. */
	nodes?: Array<LinearWebhook> | null;
	/** Cursors and availability of pages before and after this one. */
	pageInfo?: LinearPageInfo | null;
};

/** A record of a failed webhook delivery attempt. Created when a webhook payload could not be successfully delivered to the destination URL, either due to an HTTP error response or a network failure. Each failure event captures the HTTP status code (if available), the response body or error… */
export type LinearWebhookFailureEventSummary = {
	/** The unique identifier of the entity. */
	id?: string | null;
};

/** The result of a webhook mutation. */
export type LinearWebhookPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The webhook entity being mutated. */
	webhook?: LinearWebhook | null;
};

/** The result of a webhook secret rotation mutation. */
export type LinearWebhookRotateSecretPayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** The new webhook signing secret. */
	secret?: string | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The saved configuration for an automation, including Loops, triage rules, SLAs, release automations, and view notification subscriptions. triggerType and trigger describe what can start it; conditions and activationMode decide which events qualify; activities describe what it does. The enabled… */
export type LinearWorkflowDefinitionSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The name of the workflow. */
	name?: string | null;
};

/** An issue status in a team’s workflow, such as Backlog, In Progress, or Done. Names and colors can be customized, while the status type determines behavior such as whether an issue is open or completed. Each team has its own status IDs, including when its workflow is inherited from a parent team. */
export type LinearWorkflowState = {
	/** When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true. */
	archivedAt?: string | null;
	/** Status color as a hexadecimal CSS color, such as #5E6AD2. */
	color?: string | null;
	/** The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time. */
	createdAt?: string | null;
	/** Description of when to use the status. Null if none is set. */
	description?: string | null;
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The parent team's workflow state that this state was inherited from. Null if the state is not inherited from a parent team. */
	inheritedFrom?: LinearWorkflowStateSummary | null;
	/** The state's human-readable name (e.g., 'In Progress', 'Done', 'Backlog'). */
	name?: string | null;
	/** The status’s display position within its type group, with lower values first. The type determines the group; changing position does not move a status from one type to another. */
	position?: number | null;
	/** The team whose issues can use this status. */
	team?: LinearTeamSummary | null;
	/** The type of the state. One of "triage", "backlog", "unstarted", "started", "completed", "canceled", "duplicate". */
	type?: string | null;
	/** When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp. */
	updatedAt?: string | null;
};

/** The result of archiving or restoring a resource. */
export type LinearWorkflowStateArchivePayload = {
	/** The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result. */
	entity?: LinearWorkflowState | null;
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
};

/** The result of a workflow state mutation, containing the created or updated state and a success indicator. */
export type LinearWorkflowStatePayload = {
	/** Synchronization cursor used by Linear clients. External integrations can ignore this field. */
	lastSyncId?: number | null;
	/** Whether the operation was successful. */
	success?: boolean | null;
	/** The state that was created or updated. */
	workflowState?: LinearWorkflowState | null;
};

/** An issue status in a team’s workflow, such as Backlog, In Progress, or Done. Names and colors can be customized, while the status type determines behavior such as whether an issue is open or completed. Each team has its own status IDs, including when its workflow is inherited from a parent team. */
export type LinearWorkflowStateSummary = {
	/** The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations. */
	id?: string | null;
	/** The state's human-readable name (e.g., 'In Progress', 'Done', 'Backlog'). */
	name?: string | null;
};
