// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Linear's GraphQL input objects and enums as TypeScript (the operations' arguments).

export type LinearJsonValue =
	| null
	| boolean
	| number
	| string
	| LinearJsonValue[]
	| { [key: string]: LinearJsonValue | undefined };

/** Activity collection filtering options. */
export type LinearActivityCollectionFilterInput = {
	/** Compound filters, all of which need to be matched by the activity. */
	and?: Array<LinearActivityCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all activities. */
	every?: LinearActivityFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the collection length. */
	length?: LinearNumberComparatorInput | null;
	/** Compound filters, one of which need to be matched by the activity. */
	or?: Array<LinearActivityCollectionFilterInput> | null;
	/** Filters that needs to be matched by some activities. */
	some?: LinearActivityFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the activity's user must satisfy. */
	user?: LinearUserFilterInput | null;
};

/** Activity filtering options. */
export type LinearActivityFilterInput = {
	/** Compound filters, all of which need to be matched by the activity. */
	and?: Array<LinearActivityFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compound filters, one of which need to be matched by the activity. */
	or?: Array<LinearActivityFilterInput> | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the activity's user must satisfy. */
	user?: LinearUserFilterInput | null;
};

/** An activity to publish to a session owned by your authenticated agent app. Choose the content type for the step you want to show, and supply signalMetadata when using an auth or select signal. Linear creates user prompt activities itself; this input accepts only agent output. */
export type LinearAgentActivityCreateInput = {
	/** The UUID of the unarchived session to publish to. The session’s appUser must be the user represented by your agent token; an app cannot publish activities to another agent’s session. */
	agentSessionId: string;
	/** The activity as a JSON object. Use {type: "thought", body: "Searching the repository"} for progress, response for an answer, error for a failure, or elicitation to ask for input. These types require a Markdown body. An action instead requires action and parameter strings, and may include a… */
	content:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
	/** Metadata about user-provided contextual information for this agent activity. */
	contextualMetadata?: LinearJsonValue | null;
	/** Hide this activity after the next activity. Defaults to false; only thought and action activities can be ephemeral. */
	ephemeral?: boolean | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** An optional instruction for handling the content. Use continue only with a response to keep the turn active. Use auth or select only with an elicitation, and provide the matching signalMetadata. stop is reserved for user prompts and cannot be published through agentActivityCreate. Omit this… */
	signal?: LinearAgentActivitySignal | null;
	/** Details required by auth and select signals. For auth, provide a valid url, optionally providerName, and optionally a userId UUID identifying who should authenticate. That userId limits the authentication control in Linear, not access to the activity. For select, provide options: an array of… */
	signalMetadata?: LinearJsonValue | null;
};

/** Filters agent activities by their session, content type, source comment, or common entity fields. Use agentSessionId with an equality comparison to read activities for one session; combine conditions with and or or for more specific results. */
export type LinearAgentActivityFilterInput = {
	/** Compares the UUID of the session containing the activity, for example {eq: "session-uuid"}. */
	agentSessionId?: LinearStringComparatorInput | null;
	/** Compound filters, all of which need to be matched by the agent activity. An empty list adds no constraint. */
	and?: Array<LinearAgentActivityFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compound filters, at least one of which needs to be matched by the agent activity. An empty list adds no constraint. */
	or?: Array<LinearAgentActivityFilterInput> | null;
	/** Filters the comment that originated the activity. Use {null: true} to select activities without a source comment. */
	sourceComment?: LinearNullableCommentFilterInput | null;
	/** Compares the content type: thought, action, response, prompt, error, or elicitation. This is the activity's type, not its session status. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** A modifier that provides additional instructions on how the activity should be interpreted. */
export type LinearAgentActivitySignal = 'auth' | 'continue' | 'select' | 'stop';

/** Starts your agent on an existing issue comment thread. The comment must be an unarchived root comment with no existing session. Include external links if users should be able to follow the work in your application. */
export type LinearAgentSessionCreateOnCommentInput = {
	/** UUID of an unarchived root comment on an issue. Replies and comments with an existing agent session are not accepted. */
	commentId: string;
	/** The URL of an external agent-hosted page associated with this session. */
	externalLink?: string | null;
	/** External links to associate with the new session. Each entry contains a url and label; URLs must be unique within the list. If omitted, a supplied externalLink is added with the agent’s name as its label. */
	externalUrls?: Array<LinearAgentSessionExternalUrlInput> | null;
};

/** Starts your agent on an issue and creates a comment thread for the session. Supply the issue UUID or identifier, such as ENG-123. You can include labeled links to the agent’s work outside Linear. */
export type LinearAgentSessionCreateOnIssueInput = {
	/** The URL of an external agent-hosted page associated with this session. */
	externalLink?: string | null;
	/** External links to associate with the new session. Each entry contains a url and label; URLs must be unique within the list. If omitted, a supplied externalLink is added with the agent’s name as its label. */
	externalUrls?: Array<LinearAgentSessionExternalUrlInput> | null;
	/** The issue that this session will be associated with. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	issueId: string;
};

/** A labeled link to work or context hosted outside Linear, such as the agent’s own session page. URLs must use HTTP or HTTPS. Use distinct URLs within a list; the URL identifies the entry when adding or removing links. */
export type LinearAgentSessionExternalUrlInput = {
	/** Label for the URL. */
	label: string;
	/** The URL of the external resource. */
	url: string;
};

/** Changes to the links shown for your agent session. Supply externalUrls to replace the whole list, or use addedExternalUrls, removedExternalUrls, or both for incremental changes. Do not combine replacement with incremental changes. Omitted fields remain unchanged. */
export type LinearAgentSessionUpdateExternalUrlInput = {
	/** Adds URLs or updates labels for existing URLs. Cannot be combined with externalUrls. */
	addedExternalUrls?: Array<LinearAgentSessionExternalUrlInput> | null;
	/** The agent’s external session URL. Setting a URL also adds it to externalUrls with the agent’s name as its label. Null clears this field but leaves entries in externalUrls; use removedExternalUrls to remove those links. */
	externalLink?: string | null;
	/** Replaces all external URLs. Pass an empty list to clear them; cannot be combined with addedExternalUrls or removedExternalUrls. */
	externalUrls?: Array<LinearAgentSessionExternalUrlInput> | null;
	/** Removes exact URL matches. A URL cannot also be added in the same request. */
	removedExternalUrls?: Array<string> | null;
};

/** Changes to a session owned by your agent app. Omitted fields keep their current values. Use summary for its display title, plan for its current steps, and the external URL fields for links to your application. A title-only update does not acknowledge a pending session; other updates can mark a… */
export type LinearAgentSessionUpdateInput = {
	/** Adds URLs or updates labels for existing URLs. Cannot be combined with externalUrls; only the owning app can update this field. */
	addedExternalUrls?: Array<LinearAgentSessionExternalUrlInput> | null;
	/** The agent’s external session URL. Setting a URL also adds it to externalUrls with the agent’s name as its label. Null clears this field but leaves entries in externalUrls; use removedExternalUrls to remove those links. */
	externalLink?: string | null;
	/** Replaces all external URLs. Pass an empty list to clear them. Cannot be combined with addedExternalUrls or removedExternalUrls; only the owning app can update this field. */
	externalUrls?: Array<LinearAgentSessionExternalUrlInput> | null;
	/** Replacement JSON array of 1 to 100 plan entries. Each entry must contain only content (1 to 10,000 characters) and status (pending, inProgress, completed, or canceled). Only the owning app can update it. Null clears the plan, while omission keeps it unchanged. Non-null plan updates are ignored… */
	plan?: LinearJsonValue | null;
	/** Removes exact URL matches. A URL cannot also be added in the same request; only the owning app can update this field. */
	removedExternalUrls?: Array<string> | null;
	/** The session title, displayed as its summary. Must contain 1 to 255 characters, including a non-whitespace character, with no line breaks or NUL bytes. Set to null to clear it and allow automatic title generation. Updating only this field does not acknowledge the session. Only updatable by the… */
	summary?: string | null;
};

/** Instructions and optional display details for a new agent skill. body is required and accepts Markdown. Omit teamId to create a personal skill owned by the authenticated user, or supply a team UUID to make it available to that team. Team skills require the team’s agent skill management permission. */
export type LinearAgentSkillCreateInput = {
	/** The instructions the Linear Agent receives when the skill is used, in Markdown. Describe the task or behavior the skill should guide. On update, this replaces the entire existing instruction body. */
	body: string;
	/** Hex color for the skill icon, such as #5E6AD2. */
	color?: string | null;
	/** Decorative icon name or custom emoji identifier for the skill. */
	icon?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Team UUID. Omit to create a personal skill. */
	teamId?: string | null;
	/** The title of the skill. Defaults to an empty string when omitted. */
	title?: string | null;
};

/** Filters agent skills by owner, workspace sharing, team, or common entity fields. A skill without a team can be personal or shared with the workspace; use shared to distinguish those cases. */
export type LinearAgentSkillFilterInput = {
	/** Compound filters, all of which need to be matched by the agent skill. An empty list adds no constraint. */
	and?: Array<LinearAgentSkillFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compound filters, at least one of which needs to be matched by the agent skill. An empty list adds no constraint. */
	or?: Array<LinearAgentSkillFilterInput> | null;
	/** Comparator for the skill owner's user ID. */
	ownerId?: LinearIDComparatorInput | null;
	/** Comparator for whether the skill is shared with the workspace. */
	shared?: LinearBooleanComparatorInput | null;
	/** Filters the Linear team that owns the skill. Use {null: true} to select skills without a team, then shared to distinguish workspace skills from personal skills. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Changes to an existing agent skill. Supply at least one field; omitted fields keep their current values. A supplied body replaces all instructions rather than appending to them. You cannot edit an inherited copy directly; update the skill on the team that owns its source. */
export type LinearAgentSkillUpdateInput = {
	/** The instructions the Linear Agent receives when the skill is used, in Markdown. Describe the task or behavior the skill should guide. On update, this replaces the entire existing instruction body. */
	body?: string | null;
	/** Hex color for the skill icon, such as #5E6AD2. */
	color?: string | null;
	/** Decorative icon name or custom emoji identifier for the skill. */
	icon?: string | null;
	/** The UUID of the team that should have this skill. Moving a skill requires permission to manage agent skills in its current team and the destination team. Set null to remove the team association, or omit the field to keep its current scope. */
	teamId?: string | null;
	/** The title of the skill. */
	title?: string | null;
};

/** Registers a key that Airbyte can use to export workspace data. Generate and keep the key before calling this mutation; Linear stores its hash and does not return the original key. */
export type LinearAirbyteConfigurationInput = {
	/** Linear export API key. Must be 40 random letters and digits, optionally prefixed with `lin_integration_`. */
	apiKey: string;
};

/** Customer approximate need count sorting options. */
export type LinearApproximateNeedCountSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Conditions on a collection of attachments. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct attachment fields act as some only when no and, or, some, every, or length clause is supplied. */
export type LinearAttachmentCollectionFilterInput = {
	/** Collection conditions that must all match. Different some branches can be satisfied by different attachments. */
	and?: Array<LinearAttachmentCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who added the attachment. Use null: true when no user is recorded. */
	creator?: LinearNullableUserFilterInput | null;
	/** Requires at least one related attachment and requires every related attachment to match these conditions. Use length: { eq: 0 } to find an empty collection. */
	every?: LinearAttachmentFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the total number of related attachments, independent of some or every. Use eq: 0 to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition. */
	or?: Array<LinearAttachmentCollectionFilterInput> | null;
	/** Requires at least one related attachment to match these conditions. An empty collection does not match. */
	some?: LinearAttachmentFilterInput | null;
	/** Conditions on the integration or application that created the attachment, such as github or slack. This uses recorded source metadata rather than inferring a service from the URL. */
	sourceType?: LinearSourceTypeComparatorInput | null;
	/** Conditions on the attachment’s secondary display text. Use null: true for attachments without a subtitle. */
	subtitle?: LinearNullableStringComparatorInput | null;
	/** Conditions on the attachment’s display title, independent of the title at the linked URL. */
	title?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Conditions on the external URL attached to the issue. An exact URL comparison matches the stored value. */
	url?: LinearStringComparatorInput | null;
};

/** The URL and display details to attach to an issue. If that URL is already attached to the issue, the existing attachment is updated. A supplied commentBody creates a linked comment only when a new attachment is created. */
export type LinearAttachmentCreateInput = {
	/** Markdown for a linked comment. Ignored when updating an attachment with the same URL. */
	commentBody?: string | null;
	/** Display name credited with creating the attachment. Available only to OAuth applications using actor=app. */
	createAsUser?: string | null;
	/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
	displayIconUrl?: string | null;
	/** Indicates if attachments for the same source application should be grouped in the Linear UI. */
	groupBySource?: boolean | null;
	/** An icon url to display with the attachment. Should be of jpg or png format. Maximum of 1MB in size. Dimensions should be 20x20px for optimal display quality. */
	iconUrl?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The issue to associate the attachment with. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	issueId: string;
	/** Custom data to display with the attachment. messages is an array of objects with optional subject, Markdown body, and timestamp strings; attributes is an array of name/value string pairs. id may be a string or number and title a string; other top-level keys are allowed. When updating an existing… */
	metadata?: LinearJsonValue | null;
	/** Subtitle displayed below the title, up to 2,048 characters. */
	subtitle?: string | null;
	/** Title displayed for the attachment, up to 2,048 characters. */
	title: string;
	/** Resource URL. If the same URL is already attached to issueId, that attachment is updated. */
	url: string;
};

/** Conditions used to select attachments. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearAttachmentFilterInput = {
	/** Conditions that the attachment must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearAttachmentFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who added the attachment. Use null: true when no user is recorded. */
	creator?: LinearNullableUserFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Alternative conditions; the attachment must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearAttachmentFilterInput> | null;
	/** Conditions on the integration or application that created the attachment, such as github or slack. This uses recorded source metadata rather than inferring a service from the URL. */
	sourceType?: LinearSourceTypeComparatorInput | null;
	/** Conditions on the attachment’s secondary display text. Use null: true for attachments without a subtitle. */
	subtitle?: LinearNullableStringComparatorInput | null;
	/** Conditions on the attachment’s display title, independent of the title at the linked URL. */
	title?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Conditions on the external URL attached to the issue. An exact URL comparison matches the stored value. */
	url?: LinearStringComparatorInput | null;
};

/** The display details to update on an existing attachment. title is required; omitted optional fields keep their values. Supplied metadata replaces the entire object. The attachment’s URL and issue cannot be changed through this input. */
export type LinearAttachmentUpdateInput = {
	/** An icon url to display with the attachment. Should be of jpg or png format. Maximum of 1MB in size. Dimensions should be 20x20px for optimal display quality. */
	iconUrl?: string | null;
	/** Replacement attachment data. messages accepts optional subject, body (Markdown), and timestamp strings; attributes accepts name/value string pairs. Include existing keys that should be kept. */
	metadata?: LinearJsonValue | null;
	/** The attachment subtitle. */
	subtitle?: string | null;
	/** The attachment title. */
	title: string;
};

/** Filters audit events by action type, actor, request IP or country, and selected event metadata. Metadata filters match only events that recorded those particular keys; they do not search every resource mentioned by an event. */
export type LinearAuditEntryFilterInput = {
	/** Filters that the audit entry actor must satisfy. */
	actor?: LinearNullableUserFilterInput | null;
	/** Audit-event filters that must all match. An empty list adds no constraint. */
	and?: Array<LinearAuditEntryFilterInput> | null;
	/** Compares the two-letter country code inferred from the recorded request IP address. */
	countryCode?: LinearStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Compares metadata.entityId when the action records that key. This does not also match IDs stored under other keys such as metadata.id. */
	entityId?: LinearStringComparatorInput | null;
	/** Compares metadata.entityIdentifier when the action records that key, such as a resource's human-readable identifier. This is separate from metadata.entityId. */
	entityIdentifier?: LinearStringComparatorInput | null;
	/** Compares metadata.entityType when the action records that key. Available values depend on the audit event type. */
	entityType?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the IP address. */
	ip?: LinearStringComparatorInput | null;
	/** Audit-event filters where at least one must match. An empty list adds no constraint. */
	or?: Array<LinearAuditEntryFilterInput> | null;
	/** Compares the audit action identifier. Query auditEntryTypes for supported identifiers and their descriptions. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters a boolean field. Use `{ eq: true }` to require it to be enabled, or `{ eq: false }` to require it to be disabled. A missing value does not match either condition. */
export type LinearBooleanComparatorInput = {
	/** Matches this boolean value. */
	eq?: boolean | null;
	/** Matches the opposite boolean value. */
	neq?: boolean | null;
};

/** A candidate code repository to consider when generating repository suggestions for an issue. */
export type LinearCandidateRepositoryInput = {
	/** Hostname of the Git service (e.g., 'github.com', 'github.company.com'). */
	hostname: string;
	/** The full name of the repository in owner/name format (e.g., 'acme/backend'). */
	repositoryFullName: string;
};

/** Conditions on a collection of comments. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct comment fields act as some only when no and, or, some, every, or length clause is supplied. */
export type LinearCommentCollectionFilterInput = {
	/** Collection conditions that must all match. Different some branches can be satisfied by different comments. */
	and?: Array<LinearCommentCollectionFilterInput> | null;
	/** Conditions on the stored comment body text. This filters the comment itself, not its quoted text or replies. */
	body?: LinearStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the rich-text content being discussed, such as a document body or issue description. Use its issue or document filter to choose the enclosing resource. */
	documentContent?: LinearNullableDocumentContentFilterInput | null;
	/** Requires at least one related comment and requires every related comment to match these conditions. Use length: { eq: 0 } to find an empty collection. */
	every?: LinearCommentFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the comment's initiative must satisfy. */
	initiative?: LinearNullableInitiativeFilterInput | null;
	/** Conditions on the initiative update being discussed. Use null: false to select comments on initiative updates. */
	initiativeUpdate?: LinearNullableInitiativeUpdateFilterInput | null;
	/** Conditions on the issue directly associated with the comment. Use documentContent to filter comments attached to an issue’s description content instead. */
	issue?: LinearNullableIssueFilterInput | null;
	/** Conditions on the total number of related comments, independent of some or every. Use eq: 0 to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Conditions on customer requests linked to the comment. Use some to require a matching request or length to count linked requests. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition. */
	or?: Array<LinearCommentCollectionFilterInput> | null;
	/** Conditions on the thread’s root comment. Use null: true to return root comments, or null: false to return replies. An ID condition selects replies in one thread. */
	parent?: LinearNullableCommentFilterInput | null;
	/** Filters that the comment's project must satisfy. */
	project?: LinearNullableProjectFilterInput | null;
	/** Conditions on the project update being discussed. Use null: false to select comments on project updates. */
	projectUpdate?: LinearNullableProjectUpdateFilterInput | null;
	/** Conditions on the comment’s emoji reactions. Use some with an emoji condition to find comments that received that reaction, or length to test the total reaction count. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Requires at least one related comment to match these conditions. An empty collection does not match. */
	some?: LinearCommentFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Conditions on the user recorded as the comment’s author. This does not match an app’s separate display attribution. */
	user?: LinearUserFilterInput | null;
};

/** Conditions used to select comments. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearCommentFilterInput = {
	/** Conditions that the comment must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearCommentFilterInput> | null;
	/** Conditions on the stored comment body text. This filters the comment itself, not its quoted text or replies. */
	body?: LinearStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the rich-text content being discussed, such as a document body or issue description. Use its issue or document filter to choose the enclosing resource. */
	documentContent?: LinearNullableDocumentContentFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the comment's initiative must satisfy. */
	initiative?: LinearNullableInitiativeFilterInput | null;
	/** Conditions on the initiative update being discussed. Use null: false to select comments on initiative updates. */
	initiativeUpdate?: LinearNullableInitiativeUpdateFilterInput | null;
	/** Conditions on the issue directly associated with the comment. Use documentContent to filter comments attached to an issue’s description content instead. */
	issue?: LinearNullableIssueFilterInput | null;
	/** Conditions on customer requests linked to the comment. Use some to require a matching request or length to count linked requests. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Alternative conditions; the comment must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearCommentFilterInput> | null;
	/** Conditions on the thread’s root comment. Use null: true to return root comments, or null: false to return replies. An ID condition selects replies in one thread. */
	parent?: LinearNullableCommentFilterInput | null;
	/** Filters that the comment's project must satisfy. */
	project?: LinearNullableProjectFilterInput | null;
	/** Conditions on the project update being discussed. Use null: false to select comments on project updates. */
	projectUpdate?: LinearNullableProjectUpdateFilterInput | null;
	/** Conditions on the comment’s emoji reactions. Use some with an emoji condition to find comments that received that reaction, or length to test the total reaction count. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Conditions on the user recorded as the comment’s author. This does not match an app’s separate display attribution. */
	user?: LinearUserFilterInput | null;
};

/** A message to Linear support from the authenticated user. Choose a message category and provide the message itself. Optional device, browser, and client details help support understand the context. */
export type LinearContactCreateInput = {
	/** The user's browser name and version (e.g., 'Chrome 120'). */
	browser?: string | null;
	/** The version of the Linear client application the user is running. */
	clientVersion?: string | null;
	/** The user's device type or model information. */
	device?: string | null;
	/** How disappointed the user would be if they could no longer use Linear. Scale: 0 = not disappointed, 1 = somewhat disappointed, 2 = very disappointed, 3 = extremely disappointed. */
	disappointmentRating?: number | null;
	/** The feedback or support message submitted by the user. */
	message: string;
	/** The user's operating system name and version (e.g., 'macOS 14.0'). */
	operatingSystem?: string | null;
	/** Message category: support, question, feedback, sales, exitSurvey, mobilePreorder, or lead. prioritySupport is deprecated. */
	type: string;
};

/** [Internal] Comparator for content. */
export type LinearContentComparatorInput = {
	/** [Internal] Contains constraint. */
	contains?: string | null;
	/** [Internal] Not-contains constraint. */
	notContains?: string | null;
};

/** A built-in team view used by notification subscriptions. */
export type LinearContextViewType =
	| 'activeCycle'
	| 'activeIssues'
	| 'backlog'
	| 'triage'
	| 'upcomingCycle';

/** The name, scope, and filters for a saved view. The current user owns the new view, which is personal unless shared is true. Choose the filter field for the kind of items you want to show; an issue view with no filter matches all issues in its scope that the viewer can access. */
export type LinearCustomViewCreateInput = {
	/** Hex color for the view’s icon, such as #5E6AD2. */
	color?: string | null;
	/** The description of the custom view. */
	description?: string | null;
	/** Filter for a view of updates. Sets the view’s modelName to FeedItem when no project or initiative filter is set. */
	feedItemFilterData?: LinearFeedItemFilterInput | null;
	/** The criteria for an issue view. Use the same IssueFilter structure accepted by the issues query. Omit it for an unfiltered issue view within the view’s scope. */
	filterData?: LinearIssueFilterInput | null;
	/** Emoji name or decorative icon identifier for the view. */
	icon?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** [ALPHA] Filter for a view of initiatives. Sets the view’s modelName to Initiative when no project filter is set. */
	initiativeFilterData?: LinearInitiativeFilterInput | null;
	/** UUID of the initiative to place the view in. */
	initiativeId?: string | null;
	/** The name of the custom view. */
	name: string;
	/** UUID of the owner. Must be the current user; defaults to the current user. */
	ownerId?: string | null;
	/** Filter for a view of projects. Sets the view’s modelName to Project. */
	projectFilterData?: LinearProjectFilterInput | null;
	/** UUID of the project to place the view in. */
	projectId?: string | null;
	/** Whether to make the view shared in its scope. Defaults to false for a personal view. Sharing the view does not change access to the items it contains. */
	shared?: boolean | null;
	/** UUID of the team to place the view in. */
	teamId?: string | null;
};

/** Custom view creation date sorting options. */
export type LinearCustomViewCreatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Conditions used to select saved views. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearCustomViewFilterInput = {
	/** Conditions that the saved view must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearCustomViewFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who created the saved view. */
	creator?: LinearUserFilterInput | null;
	/** Filter based on whether the custom view has a facet. */
	hasFacet?: boolean | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the kind of items the view displays: Issue, Project, Initiative, or FeedItem. This is derived from the saved filter configuration, not the view’s name. */
	modelName?: LinearStringComparatorInput | null;
	/** Conditions on the saved view’s name. */
	name?: LinearStringComparatorInput | null;
	/** Alternative conditions; the saved view must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearCustomViewFilterInput> | null;
	/** Whether the saved view is shared with others. Sharing the view does not grant access to its underlying issues or projects. */
	shared?: LinearBooleanComparatorInput | null;
	/** Conditions on the team associated with the view. Use null: true for views without a team; these may still belong to a project or initiative. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Custom view name sorting options. */
export type LinearCustomViewNameSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Custom view shared status sorting options. Ascending order puts shared views last. */
export type LinearCustomViewSharedSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Sorts views by a single property. Supply exactly one sort option per entry. */
export type LinearCustomViewSortInput = {
	/** Sorts by creation time. Defaults to newest first. */
	createdAt?: LinearCustomViewCreatedAtSortInput | null;
	/** Sorts by view name. Defaults to ascending order. */
	name?: LinearCustomViewNameSortInput | null;
	/** Sorts by whether the view is shared. Defaults to personal views first. */
	shared?: LinearCustomViewSharedSortInput | null;
	/** Sorts by last meaningful update time. Defaults to newest first. */
	updatedAt?: LinearCustomViewUpdatedAtSortInput | null;
};

/** The changes to a saved view’s name, appearance, scope, or filters. Omitted fields keep their values. Each supplied filter object replaces that saved filter rather than merging individual conditions. */
export type LinearCustomViewUpdateInput = {
	/** Hex color for the view’s icon, such as #5E6AD2. Null clears the color. */
	color?: string | null;
	/** The description of the custom view. */
	description?: string | null;
	/** The complete replacement update filter. Used when no project or initiative filter is set. Pass null to remove it, or omit the field to keep it. */
	feedItemFilterData?: LinearFeedItemFilterInput | null;
	/** The complete replacement issue filter. Send an empty object to remove issue-filter conditions, or omit it to keep the current filter. It is used only when the view’s modelName is Issue. */
	filterData?: LinearIssueFilterInput | null;
	/** Emoji name or decorative icon identifier for the view. Null clears the icon. */
	icon?: string | null;
	/** [ALPHA] The complete replacement initiative filter. Used when no project filter is set. Pass null to remove it, or omit the field to keep it. */
	initiativeFilterData?: LinearInitiativeFilterInput | null;
	/** The name of the custom view. */
	name?: string | null;
	/** UUID of the workspace user who will own the view. Transferring a personal view can remove your access to it; omit this field to keep its current owner. */
	ownerId?: string | null;
	/** The complete replacement project filter. A non-null value makes this a project view and takes precedence over initiative and update filters. Pass null to remove it, or omit the field to keep it. */
	projectFilterData?: LinearProjectFilterInput | null;
	/** Whether to share the view with people who can access its team, project, initiative, or workspace scope. False makes it personal to the owner. Views used in some pinned tabs cannot be made personal. */
	shared?: boolean | null;
	/** UUID of the team to place the view in. Null removes the team scope. */
	teamId?: string | null;
};

/** Custom view update date sorting options. */
export type LinearCustomViewUpdatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** The account details for a new customer. Provide its name, and optionally business domains or external-system IDs for matching requests. Domains and external IDs must be unique across customers in the workspace, including archived customers. */
export type LinearCustomerCreateInput = {
	/** The email domains associated with this customer (e.g., 'acme.com'). Public email domains are not allowed. Defaults to an empty array. */
	domains?: Array<string> | null;
	/** External-system customer IDs, unique across customers in the workspace, including archived customers. Defaults to an empty array. */
	externalIds?: Array<string> | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The URL of the customer's logo image. */
	logoUrl?: string | null;
	/** The external ID to select as the primary data source. Must be one of the values provided in externalIds. */
	mainSourceId?: string | null;
	/** The display name of the customer organization. */
	name: string;
	/** The customer owner’s user UUID. Application accounts cannot own customers. */
	ownerId?: string | null;
	/** Annual revenue in whole units of the workspace’s configured revenue currency. Must be a nonnegative integer. */
	revenue?: number | null;
	/** The size of the customer organization (e.g., number of employees). */
	size?: number | null;
	/** The ID of the Slack channel to link to this customer. */
	slackChannelId?: string | null;
	/** Customer status UUID. Defaults to the first status by position. */
	statusId?: string | null;
	/** The identifier of the customer tier to assign. */
	tierId?: string | null;
};

/** Customer creation date sorting options. */
export type LinearCustomerCreatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Filters customers by name, domains, owner, customer needs, revenue, size, status, or tier. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearCustomerFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearCustomerFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the customer's domains. */
	domains?: LinearStringArrayComparatorInput | null;
	/** Comparator for the customer's external IDs. */
	externalIds?: LinearStringArrayComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the customer name. */
	name?: LinearStringComparatorInput | null;
	/** Filters that the customer's needs must satisfy. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearCustomerFilterInput> | null;
	/** Filters that the customer owner must satisfy. */
	owner?: LinearNullableUserFilterInput | null;
	/** Comparator for the customer generated revenue. */
	revenue?: LinearNumberComparatorInput | null;
	/** Comparator for the customer size. */
	size?: LinearNumberComparatorInput | null;
	/** Comparator for the customer slack channel ID. */
	slackChannelId?: LinearStringComparatorInput | null;
	/** Filters that the customer's status must satisfy. */
	status?: LinearCustomerStatusFilterInput | null;
	/** Filters that the customer's tier must satisfy. */
	tier?: LinearCustomerTierFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters a related collection of customer needs. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearCustomerNeedCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearCustomerNeedCollectionFilterInput> | null;
	/** Filters that the need's comment must satisfy. */
	comment?: LinearNullableCommentFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the need's customer must satisfy. */
	customer?: LinearNullableCustomerFilterInput | null;
	/** Filters that needs to be matched by all customer needs. */
	every?: LinearCustomerNeedFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the issue linked to the need. Use { null: true } for needs without an issue. */
	issue?: LinearNullableIssueFilterInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearCustomerNeedCollectionFilterInput> | null;
	/** The need’s importance: 0 for Not important or 1 for Important. */
	priority?: LinearNumberComparatorInput | null;
	/** Conditions on the project linked to the need. Use { null: true } for needs without a project. */
	project?: LinearNullableProjectFilterInput | null;
	/** Filters that needs to be matched by some customer needs. */
	some?: LinearCustomerNeedFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for creating a customer need from an existing issue attachment. If the attachment already has an archived need, it will be unarchived instead. */
export type LinearCustomerNeedCreateFromAttachmentInput = {
	/** The UUID of the existing issue attachment to create a customer need from. */
	attachmentId: string;
};

/** The feedback and optional customer and work links for a new request. Requests may be created without a linked issue, project, or signal when Customer Signals is enabled. You can include Markdown feedback and a source attachment, and identify the customer by either its UUID or external-system ID. */
export type LinearCustomerNeedCreateInput = {
	/** The UUID of an existing attachment to associate with this need as its source. */
	attachmentId?: string | null;
	/** A URL to create an attachment from and associate with this customer need as its source. */
	attachmentUrl?: string | null;
	/** The feedback in Markdown. */
	body?: string | null;
	/** The UUID of an existing comment to associate with this need for additional context. */
	commentId?: string | null;
	/** Create the need attributed to an external user with the provided name. This option is only available to OAuth applications creating needs in `actor=app` mode. */
	createAsUser?: string | null;
	/** The time at which the customer need was created (e.g. if importing from another system). Must be a time in the past. If none is provided, the backend will generate the time as now. */
	createdAt?: string | null;
	/** The external system ID of the customer this need belongs to. Cannot be used together with customerId. */
	customerExternalId?: string | null;
	/** The UUID of the customer this need belongs to. Cannot be used together with customerExternalId. */
	customerId?: string | null;
	/** Avatar URL for the external user specified in `createAsUser`. Can only be used in conjunction with `createAsUser`. This option is only available to OAuth applications creating needs in `actor=app` mode. */
	displayIconUrl?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The optional issue UUID or identifier, such as LIN-123. */
	issueId?: string | null;
	/** Whether the customer need is important or not. 0 = Not important, 1 = Important. */
	priority?: number | null;
};

/** Filters customer needs by priority or the linked customer, issue, project, or comment. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearCustomerNeedFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearCustomerNeedFilterInput> | null;
	/** Filters that the need's comment must satisfy. */
	comment?: LinearNullableCommentFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the need's customer must satisfy. */
	customer?: LinearNullableCustomerFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the issue linked to the need. Use { null: true } for needs without an issue. */
	issue?: LinearNullableIssueFilterInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearCustomerNeedFilterInput> | null;
	/** The need’s importance: 0 for Not important or 1 for Important. */
	priority?: LinearNumberComparatorInput | null;
	/** Conditions on the project linked to the need. Use { null: true } for needs without a project. */
	project?: LinearNullableProjectFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Changes to an existing customer request. Omit fields to keep their current values. Moving the request to another issue also moves its source attachment, and applyPriorityToRelatedNeeds can update other requests from the same customer. */
export type LinearCustomerNeedUpdateInput = {
	/** Whether to apply the supplied priority to other needs from the same customer on the same issue or project. This only has an effect when priority is also supplied. The mutation returns the additional changed needs in updatedRelatedNeeds. */
	applyPriorityToRelatedNeeds?: boolean | null;
	/** An HTTP or HTTPS URL to replace the request’s source attachment. Only manually added sources can be changed; omit this field for sources managed by an integration. For editable sources, null leaves the source unchanged; use clearAttachment to remove it. */
	attachmentUrl?: string | null;
	/** The replacement feedback in Markdown. Null clears the manually supplied body; source attachment content may still be returned by content. */
	body?: string | null;
	/** The external system ID of the customer to reassign this need to. Cannot be used together with customerId. */
	customerExternalId?: string | null;
	/** The UUID of the customer to reassign this need to. Cannot be used together with customerExternalId. */
	customerId?: string | null;
	/** Ignored. The mutation's id argument selects the customer need to update. */
	id?: string | null;
	/** The issue to move this need to. Accepts a UUID or issue identifier (e.g., 'LIN-123'). The need's attachment will also be moved to the target issue. */
	issueId?: string | null;
	/** Whether the customer need is important or not. 0 = Not important, 1 = Important. */
	priority?: number | null;
};

/** Customer sorting options. */
export type LinearCustomerSortInput = {
	/** Sort by approximate customer need count */
	approximateNeedCount?: LinearApproximateNeedCountSortInput | null;
	/** Sort by customer creation date */
	createdAt?: LinearCustomerCreatedAtSortInput | null;
	/** Sort by name */
	name?: LinearNameSortInput | null;
	/** Sort by owner name */
	owner?: LinearOwnerSortInput | null;
	/** Sort by customer generated revenue */
	revenue?: LinearRevenueSortInput | null;
	/** Sort by customer size */
	size?: LinearSizeSortInput | null;
	/** Sort by customer status */
	status?: LinearCustomerStatusSortInput | null;
	/** Sort by customer tier */
	tier?: LinearTierSortInput | null;
};

/** The name and display details for a new customer lifecycle status. Supply at least one of name or displayName; when name is omitted, displayName is used as its name. Omit position to add the status at the end. */
export type LinearCustomerStatusCreateInput = {
	/** The color of the status indicator in the UI, as a HEX string (e.g., '#ff0000'). */
	color: string;
	/** An optional description explaining what this status represents. */
	description?: string | null;
	/** The user-facing display name of the status. At least one of name or displayName must be provided. */
	displayName?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The internal name of the status. At least one of name or displayName must be provided. */
	name?: string | null;
	/** The sort position of the status in the workspace's customer lifecycle flow. If omitted or colliding, a position is automatically assigned at the end. */
	position?: number | null;
};

/** Filters customer statuses by name, type, display position, color, or description. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearCustomerStatusFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearCustomerStatusFilterInput> | null;
	/** Comparator for the customer status color. */
	color?: LinearStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the customer status description. */
	description?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the customer status name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearCustomerStatusFilterInput> | null;
	/** Comparator for the customer status position. */
	position?: LinearNumberComparatorInput | null;
	/** Comparator for the customer status type. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Customer status sorting options. */
export type LinearCustomerStatusSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Changes to a customer lifecycle status. Omitted fields keep their current values. The updated name or display name must not conflict with another status. */
export type LinearCustomerStatusUpdateInput = {
	/** The updated color of the status indicator in the UI, as a HEX string. */
	color?: string | null;
	/** The updated description of the status. */
	description?: string | null;
	/** The updated user-facing display name of the status. */
	displayName?: string | null;
	/** The updated internal name of the status. */
	name?: string | null;
	/** The updated sort position of the status in the workspace's customer lifecycle flow. */
	position?: number | null;
};

/** The name and display details for a customer tier. Supply at least one of name or displayName; when name is omitted, displayName is used as its name. Omit position to add the tier at the end. */
export type LinearCustomerTierCreateInput = {
	/** The color of the tier indicator in the UI, as a HEX string (e.g., '#ff0000'). */
	color: string;
	/** An optional description explaining what this tier represents. */
	description?: string | null;
	/** The user-facing display name of the tier. At least one of name or displayName must be provided. */
	displayName?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The internal name of the tier. Must be unique within the workspace. At least one of name or displayName must be provided. */
	name?: string | null;
	/** The sort position of the tier in the workspace's customer tier ordering. If omitted or colliding, a position is automatically assigned at the end. */
	position?: number | null;
};

/** Filters customer tiers by display name, position, color, or description. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearCustomerTierFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearCustomerTierFilterInput> | null;
	/** Comparator for the customer tier color. */
	color?: LinearStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the customer tier description. */
	description?: LinearStringComparatorInput | null;
	/** Comparator for the customer tier display name. */
	displayName?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearCustomerTierFilterInput> | null;
	/** Comparator for the customer tier position. */
	position?: LinearNumberComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Changes to a customer tier. Omitted fields keep their current values. The updated name or display name must not conflict with another tier. */
export type LinearCustomerTierUpdateInput = {
	/** The updated color of the tier indicator in the UI, as a HEX string. */
	color?: string | null;
	/** The updated description of the tier. */
	description?: string | null;
	/** The updated user-facing display name of the tier. */
	displayName?: string | null;
	/** The updated internal name of the tier. */
	name?: string | null;
	/** The updated sort position of the tier in the workspace's customer tier ordering. */
	position?: number | null;
};

/** Changes to an existing customer. Omit fields to keep their values; domains and externalIds replace their respective lists. For integration-managed customers, fields controlled by the integration are ignored, and a request with no editable fields fails. */
export type LinearCustomerUpdateInput = {
	/** The replacement list of business email domains, such as acme.com. Use [] to remove all domains, or omit to keep them. Public email domains and domains used by another customer, including an archived customer, are not allowed. */
	domains?: Array<string> | null;
	/** The replacement list of external-system customer IDs. Use [] to remove them, or omit to keep them. IDs must be unique across the workspace; if mainSourceId is set, keep that ID in this list or change or clear mainSourceId in the same request. */
	externalIds?: Array<string> | null;
	/** The URL of the customer's logo image. */
	logoUrl?: string | null;
	/** The primary external ID. Must remain in externalIds; null clears it. May also change the customer name to the source’s name. */
	mainSourceId?: string | null;
	/** The updated name of the customer. */
	name?: string | null;
	/** The customer owner’s user UUID. Null removes the owner; application accounts cannot own customers. */
	ownerId?: string | null;
	/** Annual revenue in whole units of the workspace’s configured revenue currency. Null clears the value. */
	revenue?: number | null;
	/** The size of the customer organization (e.g., number of employees). */
	size?: number | null;
	/** The ID of the Slack channel to link to this customer. Set to null to unlink the current channel. */
	slackChannelId?: string | null;
	/** The identifier of the customer status to set. */
	statusId?: string | null;
	/** The customer tier UUID. Null removes the tier. */
	tierId?: string | null;
};

/** Identifiers and account details for finding or creating a customer. Supply matching information through id, externalId, slackChannelId, or domains. If no match is found, name is required. Updates through this input can override integration-managed fields. */
export type LinearCustomerUpsertInput = {
	/** Business email domains used to find the customer. For an existing match, this replaces the customer’s domain list; use [] to remove the domains. Public email domains and domains assigned to another customer are not allowed. */
	domains?: Array<string> | null;
	/** An external-system ID used to find the customer. Added to externalIds when creating a customer; does not add or replace externalIds on an existing match. */
	externalId?: string | null;
	/** The customer UUID to match. If no customer matches the supplied identifiers, this becomes the new customer’s UUID; omit to generate one. */
	id?: string | null;
	/** The URL of the customer's logo image. */
	logoUrl?: string | null;
	/** The name of the customer. Required when creating a new customer. */
	name?: string | null;
	/** The identifier of the user to assign as the owner of the customer. */
	ownerId?: string | null;
	/** Annual revenue in whole units of the workspace’s configured revenue currency. Null clears the value. */
	revenue?: number | null;
	/** The size of the customer organization (e.g., number of employees). */
	size?: number | null;
	/** The ID of the Slack channel to link to this customer. */
	slackChannelId?: string | null;
	/** The identifier of the customer status to set. */
	statusId?: string | null;
	/** The identifier of the customer tier to assign. Cannot be used together with tierName. */
	tierId?: string | null;
	/** The customer tier’s name or display name. An existing matching tier is reused; otherwise a tier is created, which requires permission to manage customer settings. Use this when importing named tiers, or use tierId to select a known tier. The two fields cannot be combined. */
	tierName?: string | null;
};

/** Conditions used to select cycles. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearCycleFilterInput = {
	/** Conditions that the cycle must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearCycleFilterInput> | null;
	/** Conditions on the time the cycle was closed. This is distinct from its scheduled end time. */
	completedAt?: LinearDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the cycle’s end time, which can change when a cycle is completed early. */
	endsAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the inherited cycle ID. */
	inheritedFromId?: LinearIDComparatorInput | null;
	/** Whether the current time falls within the cycle’s start and end times. Use team to restrict the result to one team’s schedule. */
	isActive?: LinearBooleanComparatorInput | null;
	/** Whether the cycle’s start time is in the future. This can match several upcoming cycles; use isNext for only the next one per team. */
	isFuture?: LinearBooleanComparatorInput | null;
	/** Whether the cycle has completed and its next numbered cycle has not started yet. This identifies the completed cycle during the team’s gap between cycles. */
	isInCooldown?: LinearBooleanComparatorInput | null;
	/** Whether this is the team’s next upcoming, uncompleted and unarchived cycle. Combine with team to select one team’s next cycle. */
	isNext?: LinearBooleanComparatorInput | null;
	/** Whether the cycle’s end time has passed. This is independent of whether its completion step has run. */
	isPast?: LinearBooleanComparatorInput | null;
	/** Whether this is the team’s most recently completed, unarchived cycle. A past end time alone does not make a cycle the previous one. */
	isPrevious?: LinearBooleanComparatorInput | null;
	/** Filters that the cycles issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** Comparator for the cycle name. */
	name?: LinearStringComparatorInput | null;
	/** Conditions on the positive cycle number within a team. Combine with team when you need a specific cycle, since different teams can have the same number. */
	number?: LinearNumberComparatorInput | null;
	/** Alternative conditions; the cycle must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearCycleFilterInput> | null;
	/** Conditions on the cycle’s scheduled start time. */
	startsAt?: LinearDateComparatorInput | null;
	/** Filters that the cycles team must satisfy. */
	team?: LinearTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** When an issue was added relative to its cycle. */
export type LinearCyclePeriod = 'after' | 'before' | 'during';

/** Conditions on when an issue joined its cycle relative to the cycle’s schedule. This uses the recorded cycle assignment time, not the issue’s creation time. */
export type LinearCyclePeriodComparatorInput = {
	/** Matches the given value. */
	eq?: LinearCyclePeriod | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<LinearCyclePeriod> | null;
	/** Excludes the given value. */
	neq?: LinearCyclePeriod | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<LinearCyclePeriod> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Shift an upcoming cycle and all later cycles in its team by the same number of days. */
export type LinearCycleShiftAllInput = {
	/** Whole days to shift, from -365 to 365. Negative values move cycles earlier; positive values move them later. */
	daysToShift: number;
	/** UUID of the first cycle to shift. It must not have started or completed. */
	id: string;
};

/** The changes to a cycle’s name, description, or schedule. Omit fields you want to keep. Scheduling uses the team’s time zone and may shorten adjacent cycles to avoid overlaps; inherited cycles must be changed on their parent team. */
export type LinearCycleUpdateInput = {
	/** The recorded completion time. Omit to keep the current value, or pass null to clear the completion marker. Changing this field does not itself move unfinished issues to another cycle. */
	completedAt?: string | null;
	/** The cycle’s goals or other context. Pass null to clear the description, or omit to keep it. */
	description?: string | null;
	/** The new end time. It cannot be changed for a completed cycle or moved before today in the team’s time zone. Extending it into the next cycle moves that cycle’s start, but must leave the next cycle at least one day long. */
	endsAt?: string | null;
	/** The custom cycle name. Pass null to remove it and use the cycle number for display, or omit to keep the current name. */
	name?: string | null;
	/** The new start time. It cannot be changed for an active or completed cycle or moved before today in the team’s time zone. Moving it into the previous cycle shortens that cycle; the new start must be more than one day after the previous cycle’s start. */
	startsAt?: string | null;
};

/** Compares timestamps at millisecond precision. Accepts ISO 8601 timestamps or durations relative to when the filter runs; `{ gte: "-P7D" }` includes times from seven days ago onward. Combine `gte` and `lt` for a time window. A YYYY-MM-DD value means midnight in `timezone`, or UTC by default, so… */
export type LinearDateComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches values greater than the given value. */
	gt?: string | null;
	/** Matches values greater than or equal to the given value. */
	gte?: string | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Matches values less than the given value. */
	lt?: string | null;
	/** Matches values less than or equal to the given value. */
	lte?: string | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Timezone for calendar dates. Saved views use one timezone for all date filters. */
	timezone?: string | null;
	/** Matches today's calendar day, or its complement when false. Uses timezone, defaulting to UTC. */
	today?: boolean | null;
};

/** By which resolution is a date defined. */
export type LinearDateResolutionType =
	| 'halfYear'
	| 'month'
	| 'quarter'
	| 'year';

/** The day of the week. */
export type LinearDay =
	| 'Friday'
	| 'Monday'
	| 'Saturday'
	| 'Sunday'
	| 'Thursday'
	| 'Tuesday'
	| 'Wednesday';

/** A package registry a dependency file's packages can be looked up in. */
export type LinearDependencyEcosystem = 'npm';

/** An exact published package version to look up in a public registry. Provide the registry package name and version, including the scope in an npm name such as @scope/package. Version ranges and tags are not resolved to a version. */
export type LinearDependencyPackageInput = {
	/** The registry the package comes from. */
	ecosystem: LinearDependencyEcosystem;
	/** Package name. */
	name: string;
	/** Package version. */
	version: string;
};

/** The metadata and optional Markdown body for a new document. Choose exactly one container: a project, team, issue, or release. To create a page (sub-document) under another document, set parentDocumentId instead. The document’s UUID identifies its metadata, while a separate DocumentContent record… */
export type LinearDocumentCreateInput = {
	/** Icon color as a hexadecimal CSS color, such as #5E6AD2. */
	color?: string | null;
	/** The initial body in Markdown. Omit it to create the document without a body; Linear creates a content record when content is added. */
	content?: string | null;
	/** Creation time for imported documents. Must be in the past. Defaults to the current time. */
	createdAt?: string | null;
	/** Emoji or decorative icon identifier for the document. */
	icon?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** UUID or identifier of the containing issue, such as ENG-123. Cannot be combined with another parent resource. */
	issueId?: string | null;
	/** UUID of the template to record as last applied. Does not apply the template’s content. */
	lastAppliedTemplateId?: string | null;
	/** The UUID of an active, non-app user who can access the document. Defaults to the acting user for human-authored requests and to no owner for app-authored requests. Pass null to create it without an owner; assigning an owner also subscribes them. */
	ownerId?: string | null;
	/** UUID of the document to create this document under, as a page (sub-document). A page is always in the same container as its parent document: omit the container fields to use the parent's, or pass the same ones. */
	parentDocumentId?: string | null;
	/** Creates the document in this user's private documents. Must be the acting user, or for a sub-document the owner of its private parent document. */
	personalUserId?: string | null;
	/** UUID or identifier of the containing project, such as P-LIN-123. Cannot be combined with another parent resource. */
	projectId?: string | null;
	/** UUID of the containing release. Cannot be combined with another parent resource. */
	releaseId?: string | null;
	/** The position among the container’s resources, with lower values first. Omit it to place the document last. Positions are shared with external links where the container supports them, and collisions may be adjusted. */
	sortOrder?: number | null;
	/** The position of the page among the other pages of its parent document, with lower values first. Defaults to the last position. Requires `parentDocumentId`. */
	subDocumentSortOrder?: number | null;
	/** UUID of the containing team. Cannot be combined with another parent resource. */
	teamId?: string | null;
	/** The title of the document. */
	title: string;
	/** Last edit time for imported documents, shown as when the document was last edited. Requires createdAt and must be in the past, on or after createdAt. Defaults to the current time. */
	updatedAt?: string | null;
};

/** Document creation date sorting options. */
export type LinearDocumentCreatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Document creator sorting options. */
export type LinearDocumentCreatorSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Conditions used to select documents. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearDocumentFilterInput = {
	/** Conditions that the document must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearDocumentFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who created the document, independent of its current owner. */
	creator?: LinearUserFilterInput | null;
	/** Conditions on the cycle that contains the document. */
	cycle?: LinearCycleFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the initiative that contains the document. */
	initiative?: LinearInitiativeFilterInput | null;
	/** Conditions on the issue that contains the document. This selects attached documents, not the issue’s own description. */
	issue?: LinearIssueFilterInput | null;
	/** Alternative conditions; the document must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearDocumentFilterInput> | null;
	/** Conditions on the document’s owner. Use null: true for documents without an owner; ownership is separate from the creator and most recent editor. */
	owner?: LinearNullableUserFilterInput | null;
	/** Filters that the document's parent document must satisfy. Use `null: true` for documents that are not sub-documents. */
	parentDocument?: LinearNullableDocumentFilterInput | null;
	/** Filters that the user owning the personal space of a personal document must satisfy. Use `null: false` for personal documents. */
	personalUser?: LinearNullableUserFilterInput | null;
	/** Conditions on the project that contains the document. This selects documents directly associated with a project, not documents attached to that project’s issues. */
	project?: LinearProjectFilterInput | null;
	/** Conditions on the release that contains the document. */
	release?: LinearReleaseFilterInput | null;
	/** Comparator for the document's searchable content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Conditions on the document’s short URL identifier. This differs from its UUID and title. */
	slugId?: LinearStringComparatorInput | null;
	/** Conditions on the team directly associated with the document. Use null: true when no team is set on the document. */
	team?: LinearNullableTeamFilterInput | null;
	/** Conditions on the document title. This does not search the document’s body. */
	title?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Document project sorting options. */
export type LinearDocumentProjectSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** What a user can do with a document: edit, comment, or view. */
export type LinearDocumentShareRole = 'comment' | 'edit' | 'view';

/** Document sorting options. */
export type LinearDocumentSortInput = {
	/** Sort by document creation date. */
	createdAt?: LinearDocumentCreatedAtSortInput | null;
	/** Sort by the document's creator (author). */
	creator?: LinearDocumentCreatorSortInput | null;
	/** Sort by the document's parent project name. */
	project?: LinearDocumentProjectSortInput | null;
	/** Sort by document title. */
	title?: LinearDocumentTitleSortInput | null;
	/** Sort by document last-updated date. */
	updatedAt?: LinearDocumentUpdatedAtSortInput | null;
};

/** Document title sorting options. */
export type LinearDocumentTitleSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** The metadata or Markdown content to change on a document. Omitted fields keep their values. Supplying a destination project, issue, or release moves the document out of its current container and can change who can access it. */
export type LinearDocumentUpdateInput = {
	/** Icon color as a hexadecimal CSS color. Null clears the color. */
	color?: string | null;
	/** The replacement body in Markdown. A nonempty value replaces the whole body; omitting it, passing null, or passing an empty string leaves the current body unchanged. */
	content?: string | null;
	/** The time to record for hiding the document from its default resource view. Pass null to show it again, or omit the field to keep its current visibility. This does not trash the document. */
	hiddenAt?: string | null;
	/** Emoji or decorative icon identifier. Null clears the icon. */
	icon?: string | null;
	/** UUID or identifier of the destination issue, such as ENG-123. Moves the document out of its previous container. Omitted or null values do not move it. */
	issueId?: string | null;
	/** UUID of the template to record as last applied. Does not apply the template’s content. Pass null to clear the recorded template, or omit to keep it. */
	lastAppliedTemplateId?: string | null;
	/** The UUID of an active, non-app user who can access the document. Assigning an owner also subscribes them. Pass null to clear ownership where the document’s access settings allow it; personal documents keep their owner. */
	ownerId?: string | null;
	/** UUID of the document to move this document under, as a page (sub-document). The document and its pages move to the container of the parent document. Set to null to make the document a top-level document in its container. */
	parentDocumentId?: string | null;
	/** Moves the document and its sub-documents into this user's personal space. Must be the acting user. */
	personalUserId?: string | null;
	/** UUID or identifier of the destination project, such as P-LIN-123. Moves the document out of its previous container. Omitted or null values do not move it. */
	projectId?: string | null;
	/** UUID of the destination release. Moves the document out of its previous container. Omitted or null values do not move it. */
	releaseId?: string | null;
	/** Position among resources in the containing resource’s list. Lower values appear first. */
	sortOrder?: number | null;
	/** The position of the page among the other pages of its parent document, with lower values first. The document must be a page or move under a parent document in the same update; moving it under a new parent without a position places it last. */
	subDocumentSortOrder?: number | null;
	/** UUID of the destination team. Moves the document out of its previous container. Omitted or null values do not move it. */
	teamId?: string | null;
	/** The title of the document. */
	title?: string | null;
	/** The trash marker for an already archived document. Set true to mark it as trashed, or null to remove that marker while keeping it archived. Use documentDelete to trash an active document and documentUnarchive to restore it. */
	trashed?: boolean | null;
};

/** Document update date sorting options. */
export type LinearDocumentUpdatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Configuration for a team, template, or Asks intake address. Supply exactly one destination: teamId or templateId. Without type, Linear selects team or template from that destination. Choose asks explicitly to configure request replies and automatic messages; replies are disabled by default.… */
export type LinearEmailIntakeAddressCreateInput = {
	/** Whether incoming issues become customer requests linked to the sender as a contact. Defaults to false on create. */
	customerRequestsEnabled?: boolean | null;
	/** The customer-facing forwarding address for Asks. Must be unique among active addresses in the workspace. */
	forwardingEmailAddress?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Custom message sent when the issue is canceled. Omit to use the default message. */
	issueCanceledAutoReply?: string | null;
	/** Whether to email the requester when their issue is canceled. Defaults to false on create. */
	issueCanceledAutoReplyEnabled?: boolean | null;
	/** Custom message sent when the issue is completed. Omit to use the default message. */
	issueCompletedAutoReply?: string | null;
	/** Whether to email the requester when their issue is completed. Defaults to false on create. */
	issueCompletedAutoReplyEnabled?: boolean | null;
	/** Custom acknowledgment message for new requests. Omit to use the default message on create; pass null to restore it on update. */
	issueCreatedAutoReply?: string | null;
	/** Whether to email an acknowledgment when a request creates an issue. Defaults to true for new Asks addresses. */
	issueCreatedAutoReplyEnabled?: boolean | null;
	/** Whether to reopen completed or canceled issues when a substantive email reply is received. Defaults to false. */
	reopenOnReply?: boolean | null;
	/** Whether replies to Asks requests can be sent by email. Defaults to false. */
	repliesEnabled?: boolean | null;
	/** The sender name for outgoing Asks emails. */
	senderName?: string | null;
	/** The UUID of the destination team. Use exactly one of teamId and templateId. */
	teamId?: string | null;
	/** The UUID of the destination issue template. Use exactly one of templateId and teamId. */
	templateId?: string | null;
	/** Address type: team, template, or asks. Defaults to team or template based on the destination. asksWeb cannot be created here. */
	type?: LinearEmailIntakeAddressType | null;
	/** Whether the commenter's name is included in email replies. Defaults to false. */
	useUserNamesInReplies?: boolean | null;
};

/** The type of the email address. */
export type LinearEmailIntakeAddressType =
	| 'asks'
	| 'asksWeb'
	| 'team'
	| 'template';

/** Changes to an existing email intake address. Omitted fields keep their current values. Team and template addresses keep their original destination; only Asks addresses can switch teams or templates. When switching an Asks destination, clear the old destination with null and provide the new one… */
export type LinearEmailIntakeAddressUpdateInput = {
	/** Whether incoming issues become customer requests linked to the sender as a contact. Defaults to false on create. */
	customerRequestsEnabled?: boolean | null;
	/** Whether a team or template intake address accepts incoming email. This setting cannot be updated for Asks addresses. */
	enabled?: boolean | null;
	/** The customer-facing forwarding address for Asks. Must be unique among active addresses in the workspace. */
	forwardingEmailAddress?: string | null;
	/** Custom message sent when the issue is canceled. Pass null to restore the default message. */
	issueCanceledAutoReply?: string | null;
	/** Whether to email the requester when their issue is canceled. Defaults to false on create. */
	issueCanceledAutoReplyEnabled?: boolean | null;
	/** Custom message sent when the issue is completed. Pass null to restore the default message. */
	issueCompletedAutoReply?: string | null;
	/** Whether to email the requester when their issue is completed. Defaults to false on create. */
	issueCompletedAutoReplyEnabled?: boolean | null;
	/** Custom acknowledgment message for new requests. Omit to use the default message on create; pass null to restore it on update. */
	issueCreatedAutoReply?: string | null;
	/** Whether to email an acknowledgment when a request creates an issue. Defaults to true for new Asks addresses. */
	issueCreatedAutoReplyEnabled?: boolean | null;
	/** Whether to reopen completed or canceled issues when a substantive email reply is received. */
	reopenOnReply?: boolean | null;
	/** Whether replies to Asks requests can be sent by email. */
	repliesEnabled?: boolean | null;
	/** The sender name for outgoing Asks emails. */
	senderName?: string | null;
	/** The UUID of the destination team. Use exactly one of teamId and templateId. */
	teamId?: string | null;
	/** The UUID of the destination issue template. Use exactly one of templateId and teamId. */
	templateId?: string | null;
	/** Whether the commenter's name is included in the email replies. */
	useUserNamesInReplies?: boolean | null;
};

/** The name and uploaded image for a custom workspace emoji. Upload the image to Linear first, then supply the resulting asset URL. */
export type LinearEmojiCreateInput = {
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** A unique name within the workspace, using lowercase letters, digits, hyphens, and underscores. Use the name without surrounding colons; it must contain 1–256 characters. */
	name: string;
	/** The image URL returned by a Linear file upload. It must point to Linear’s upload storage; arbitrary external image URLs are not accepted. */
	url: string;
};

/** Emoji creation date sorting options. */
export type LinearEmojiCreatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Conditions used to select custom emoji. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearEmojiFilterInput = {
	/** Conditions that the custom emoji must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearEmojiFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on a custom emoji’s name, without surrounding colons. Standard Unicode emoji are not stored as Emoji records. */
	name?: LinearStringComparatorInput | null;
	/** Alternative conditions; the custom emoji must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearEmojiFilterInput> | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Custom emoji sorting options. */
export type LinearEmojiSortInput = {
	/** Sort by emoji creation date. */
	createdAt?: LinearEmojiCreatedAtSortInput | null;
};

/** A resource link to add to an initiative, project, or release. Provide url, label, and exactly one parent field. Initiative and project references accept UUIDs or their identifiers; releaseId accepts a UUID. Omit sortOrder to place the link after the parent’s existing resources. */
export type LinearEntityExternalLinkCreateInput = {
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The initiative associated with the link. Can be a UUID or initiative identifier (e.g., 'I-12'). */
	initiativeId?: string | null;
	/** The label for the link. */
	label: string;
	/** The project associated with the link. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	projectId?: string | null;
	/** UUID of the parent release. Requires access to release management. */
	releaseId?: string | null;
	/** Position among the parent's links and documents. Lower values appear first; omitted on create, the link is placed last. */
	sortOrder?: number | null;
	/** The URL of the link. */
	url: string;
};

/** Changes to an existing resource link’s destination, display label, or position. Omitted fields remain unchanged. This input cannot move a link to another parent; create a new link under that parent and remove the old one if needed. */
export type LinearEntityExternalLinkUpdateInput = {
	/** The label for the link. */
	label?: string | null;
	/** Position among the parent's links and documents. Lower values appear first; omitted on create, the link is placed last. */
	sortOrder?: number | null;
	/** The URL of the link. */
	url?: string | null;
};

/** Compares project or initiative IDs. Accepts UUIDs, generated identifiers, and custom identifiers in the current workspace. Unresolved identifiers match nothing in `eq` or `in` and are ignored in `neq` or `nin`. All supplied conditions must match. */
export type LinearEntityIdentifierIDComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list. An empty list adds no restriction. */
	nin?: Array<string> | null;
};

/** Compares numeric issue estimates, using the values from each issue's team estimate scale. Use `{ null: true }` to find issues without an estimate. Without `and` or `or`, all supplied comparisons must match. When supplied, `and` or `or` replaces the direct comparisons; `and` takes precedence if… */
export type LinearEstimateComparatorInput = {
	/** Requires every listed estimate filter to match. Replaces direct comparisons and `or`; put the comparisons you need inside this list. An empty list adds no restriction. */
	and?: Array<LinearNullableNumberComparatorInput> | null;
	/** Matches the given value. */
	eq?: number | null;
	/** Matches values greater than the given value. */
	gt?: number | null;
	/** Matches values greater than or equal to the given value. */
	gte?: number | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<number> | null;
	/** Matches values less than the given value. */
	lt?: number | null;
	/** Matches values less than or equal to the given value. */
	lte?: number | null;
	/** Excludes the given value. */
	neq?: number | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<number> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
	/** Requires at least one listed estimate filter to match. For example, combine `{ null: true }` and `{ gte: 5 }` to find unestimated issues or estimates of at least 5. Replaces direct comparisons and is ignored when `and` is supplied. An empty list adds no restriction. */
	or?: Array<LinearNullableNumberComparatorInput> | null;
};

/** The service that syncs an external entity to Linear. */
export type LinearExternalSyncService = 'github' | 'jira' | 'slack';

/** A bookmark or folder to add to your sidebar. Supply exactly one target entity, folderName, or liveFolderPreset. parentId can place a bookmark in your own custom folder; folders cannot be nested. */
export type LinearFavoriteCreateInput = {
	/** The identifier of the custom view to favorite. */
	customViewId?: string | null;
	/** The identifier of the customer to favorite. */
	customerId?: string | null;
	/** The identifier of the cycle to favorite. */
	cycleId?: string | null;
	/** The identifier of the dashboard to favorite. */
	dashboardId?: string | null;
	/** The identifier of the document to favorite. */
	documentId?: string | null;
	/** The identifier of the facet to favorite. */
	facetId?: string | null;
	/** The name of the favorite folder. */
	folderName?: string | null;
	/** The identifier. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The tab of the initiative to favorite. */
	initiativeTab?: LinearInitiativeTab | null;
	/** The identifier of the issue to favorite. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	issueId?: string | null;
	/** The identifier of the label to favorite. */
	labelId?: string | null;
	/** The predefined live folder to create. */
	liveFolderPreset?: string | null;
	/** UUID of the destination favorite folder. Omit for the top level; folders cannot have a parent. */
	parentId?: string | null;
	/** The tab of the release pipeline to favorite. */
	pipelineTab?: LinearPipelineTab | null;
	/** The identifier of team for the predefined view to favorite. */
	predefinedViewTeamId?: string | null;
	/** The type of the predefined view to favorite. */
	predefinedViewType?: string | null;
	/** The identifier of the project to favorite. */
	projectId?: string | null;
	/** The identifier of the project label to favorite. */
	projectLabelId?: string | null;
	/** The tab of the project to favorite. */
	projectTab?: LinearProjectTab | null;
	/** The identifier of the pull request to favorite. */
	pullRequestId?: string | null;
	/** The identifier of the release to favorite. */
	releaseId?: string | null;
	/** The identifier of the release note to favorite. */
	releaseNoteId?: string | null;
	/** The identifier of the release pipeline to favorite. */
	releasePipelineId?: string | null;
	/** Position in the favorites list, in ascending order. Omit or pass 0 to append; collisions are adjusted. */
	sortOrder?: number | null;
	/** The identifier of the team to favorite. */
	teamId?: string | null;
	/** The identifier of the user to favorite. */
	userId?: string | null;
	/** The identifier of the loop to favorite. */
	workflowDefinitionId?: string | null;
};

/** Changes to a favorite you own. Omitted fields stay unchanged. Use parentId to move a bookmark into a custom folder or back to the top level; folders cannot be nested. */
export type LinearFavoriteUpdateInput = {
	/** New folder name. Only applies to custom folders; predefined live folders cannot be renamed. */
	folderName?: string | null;
	/** The destination folder UUID. Null moves the favorite to the sidebar’s top level. */
	parentId?: string | null;
	/** Position in the favorites list, in ascending order. Pass 0 to append; collisions are adjusted. */
	sortOrder?: number | null;
};

/** Feed item filtering options */
export type LinearFeedItemFilterInput = {
	/** Compound filters, all of which need to be matched by the feed item. */
	and?: Array<LinearFeedItemFilterInput> | null;
	/** Filters that the feed item author must satisfy. */
	author?: LinearUserFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compound filters, one of which need to be matched by the feed item. */
	or?: Array<LinearFeedItemFilterInput> | null;
	/** Filters that the feed item's project update must satisfy. */
	projectUpdate?: LinearProjectUpdateFilterInput | null;
	/** Filters that the related feed item initiatives must satisfy. */
	relatedInitiatives?: LinearInitiativeCollectionFilterInput | null;
	/** Filters that the related feed item team must satisfy. */
	relatedTeams?: LinearTeamCollectionFilterInput | null;
	/** Comparator for the project or initiative update health: onTrack, atRisk, offTrack */
	updateHealth?: LinearStringComparatorInput | null;
	/** Comparator for the update type: initiative, project, team */
	updateType?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Cadence to generate feed summary */
export type LinearFeedSummarySchedule = 'daily' | 'never' | 'weekly';

/** By which resolution is frequency defined. */
export type LinearFrequencyResolutionType = 'daily' | 'weekly';

/** The team, Git event, and issue status for a new automation rule. Set targetBranchId to restrict the rule to a branch pattern. A branch-specific rule can use a null stateId to suppress the default automation; a default rule requires a status. */
export type LinearGitAutomationStateCreateInput = {
	/** The event that triggers the automation. */
	event: LinearGitAutomationStates;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The UUID of the issue status to apply. Null is allowed only when targetBranchId selects a branch-specific rule, and means no action for that branch and event. Default rules must specify a status. */
	stateId?: string | null;
	/** The UUID of a target branch pattern. Omit or use null to create the team’s default rule for this event. A matching branch-specific rule overrides the default. */
	targetBranchId?: string | null;
	/** The team associated with the automation state. */
	teamId: string;
};

/** Changes to an existing Git automation rule. Omitted fields remain unchanged. A null targetBranchId makes the rule a default, which requires a non-null stateId. */
export type LinearGitAutomationStateUpdateInput = {
	/** The event that triggers the automation. */
	event?: LinearGitAutomationStates | null;
	/** The UUID of the issue status to apply. For a branch-specific rule, null disables the action and overrides the team’s default. A default rule cannot have a null status; omit to keep the current status. */
	stateId?: string | null;
	/** The UUID of a target branch pattern. Null makes this the team’s default rule for the event; matching branch-specific rules override it. Omit to keep the current target. */
	targetBranchId?: string | null;
};

/** The Git events that can trigger an automation rule. Each value corresponds to a pull/merge request lifecycle event (e.g., branch created, PR opened for review, PR merged). */
export type LinearGitAutomationStates =
	| 'draft'
	| 'merge'
	| 'mergeable'
	| 'review'
	| 'start';

/** A target-branch pattern that groups a team’s Git automation rules. By default the pattern is an exact branch name; set isRegex to true for an RE2 regular expression. */
export type LinearGitAutomationTargetBranchCreateInput = {
	/** An exact target-branch name, or an RE2 regular expression when isRegex is true. Regular expressions do not need to match the whole name. */
	branchPattern: string;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Whether the branch pattern is a regular expression. */
	isRegex?: boolean | null;
	/** The team associated with the Git target branch automation. */
	teamId: string;
};

/** Changes to a target-branch pattern. Omitted fields keep their values. Changing the pattern or matching mode changes which pull requests use all automation rules linked to this definition. */
export type LinearGitAutomationTargetBranchUpdateInput = {
	/** An exact target-branch name, or an RE2 regular expression when isRegex is true. Regular expressions do not need to match the whole name. */
	branchPattern?: string | null;
	/** Whether the branch pattern is a regular expression. */
	isRegex?: boolean | null;
};

/** [Internal] The kind of link between an issue and a pull request. */
export type LinearGitLinkKind = 'closes' | 'contributes' | 'links';

/** Compares resource UUIDs by equality or list membership. All supplied conditions must match. Use `in` to fetch a known set of resources; an empty `in` list matches nothing. Human-readable identifiers are accepted only by the entity-specific ID comparators. */
export type LinearIDComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list. An empty list adds no restriction. */
	nin?: Array<string> | null;
};

/** Which users of the source service an import maps to Linear users. */
export type LinearImportUsersOption = 'matchAndInvite' | 'matchOnly' | 'skip';

/** Changes to a group of related inbox notifications. Supply read or snoozedUntilAt; omitted fields remain unchanged. */
export type LinearInboxNotificationUpdateInput = {
	/** True marks the group read; false marks it unread. Null or omission leaves the read state unchanged. */
	read?: boolean | null;
	/** The time until which to snooze the notification stack. Null unsnoozes it. */
	snoozedUntilAt?: string | null;
};

/** Maps existing team states and labels when changing which resources the team inherits. */
export type LinearInheritanceEntityMappingInput = {
	/** Mapping of the IssueLabel ID to the new IssueLabel name. */
	issueLabels?: LinearJsonValue | null;
	/** Mapping of the ProjectLabel ID to the new ProjectLabel name. */
	projectLabels?: LinearJsonValue | null;
	/** Mapping of the WorkflowState ID to the new WorkflowState ID. */
	workflowStates:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
};

/** Filters a related collection of initiatives. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearInitiativeCollectionFilterInput = {
	/** Not supported. Initiative activity is not stored on the server, so filters that set this field are rejected. */
	activityType?: LinearStringComparatorInput | null;
	/** Conditions on this initiative’s parent initiatives and their ancestors. For example, some: { id: { eq: ID } } finds descendants of the specified initiative. */
	ancestors?: LinearInitiativeCollectionFilterInput | null;
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearInitiativeCollectionFilterInput> | null;
	/** Comparator for the initiative canceled at date. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the initiative completed at date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Comparator for the initiative's custom identifier. */
	customIdentifier?: LinearNullableStringComparatorInput | null;
	/** Filters that needs to be matched by all initiatives. */
	every?: LinearInitiativeFilterInput | null;
	/** Comparator for the initiative health: onTrack, atRisk, offTrack */
	health?: LinearStringComparatorInput | null;
	/** The initiative’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate. */
	healthWithAge?: LinearStringComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearEntityIdentifierIDComparatorInput | null;
	/** Conditions on updates published directly to this initiative. Updates on sub-initiatives are not included in this collection. */
	initiativeUpdates?: LinearInitiativeUpdatesCollectionFilterInput | null;
	/** Filters that the initiative labels must satisfy. */
	labels?: LinearInitiativeLabelCollectionFilterInput | null;
	/** Conditions on the initiative’s own lead team. Use { null: true } to find workspace-level initiatives. */
	leadTeam?: LinearNullableTeamFilterInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the initiative name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearInitiativeCollectionFilterInput> | null;
	/** Filters that the initiative owner must satisfy. */
	owner?: LinearNullableUserFilterInput | null;
	/** Comparator for the initiative priority. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Conditions on distinct accessible projects linked to this initiative or its sub-initiatives. A project linked through several sub-initiatives is counted once. */
	projects?: LinearProjectCollectionFilterInput | null;
	/** Comparator for the initiative's name and summary. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Comparator for the initiative slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Filters that needs to be matched by some initiatives. */
	some?: LinearInitiativeFilterInput | null;
	/** Comparator for the initiative started at date. */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the initiative status: Proposed, Planned, Active, Completed, Canceled */
	status?: LinearStringComparatorInput | null;
	/** Comparator for the initiative target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Conditions on teams contributing through projects or lead-team associations. When team initiatives are available, this also accounts for sub-initiative projects and lead teams in the initiative hierarchy. Use leadTeam to filter only the initiative’s own lead team. */
	teams?: LinearTeamCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The details for a new initiative. Provide a name and optionally an owner, lead team, overview, and target date. Projects are linked separately with initiativeToProjectCreate. */
export type LinearInitiativeCreateInput = {
	/** The initiative's color. */
	color?: string | null;
	/** The full initiative overview in Markdown, separate from the short description. */
	content?: string | null;
	/** A short plain-text summary. Use content for the full Markdown overview. */
	description?: string | null;
	/** The initiative's icon. */
	icon?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** UUIDs of initiative labels to apply. Label groups themselves cannot be applied. */
	labelIds?: Array<string> | null;
	/** The UUID of the team that leads the initiative and determines its visibility. Omit or use null for a workspace initiative. Any assigned owner must be able to access a private or restricted lead team. */
	leadTeamId?: string | null;
	/** The name of the initiative. */
	name: string;
	/** The UUID of a workspace member who will own the initiative. Guests cannot be owners. If the lead team is private or restricted, the owner must be able to access that team. */
	ownerId?: string | null;
	/** The priority of the initiative. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** The sort order of the initiative within the workspace, when ordered by priority. */
	prioritySortOrder?: number | null;
	/** The sort order of the initiative within the workspace. */
	sortOrder?: number | null;
	/** The initiative’s lifecycle status. Defaults to Active when omitted. */
	status?: LinearInitiativeStatus | null;
	/** Planned completion date in YYYY-MM-DD format. Use targetDateResolution for a month, quarter, half-year, or year. */
	targetDate?: string | null;
	/** The precision of targetDate: month, quarter, halfYear, or year. Omit for an exact date. */
	targetDateResolution?: LinearDateResolutionType | null;
};

/** Initiative creation date sorting options. */
export type LinearInitiativeCreatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Filters initiatives by status, health, dates, ownership, labels, hierarchy, or related projects. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearInitiativeFilterInput = {
	/** Not supported. Initiative activity is not stored on the server, so filters that set this field are rejected. */
	activityType?: LinearStringComparatorInput | null;
	/** Conditions on this initiative’s parent initiatives and their ancestors. For example, some: { id: { eq: ID } } finds descendants of the specified initiative. */
	ancestors?: LinearInitiativeCollectionFilterInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearInitiativeFilterInput> | null;
	/** Comparator for the initiative canceled at date. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the initiative completed at date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Comparator for the initiative's custom identifier. */
	customIdentifier?: LinearNullableStringComparatorInput | null;
	/** Comparator for the initiative health: onTrack, atRisk, offTrack */
	health?: LinearStringComparatorInput | null;
	/** The initiative’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate. */
	healthWithAge?: LinearStringComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearEntityIdentifierIDComparatorInput | null;
	/** Conditions on updates published directly to this initiative. Updates on sub-initiatives are not included in this collection. */
	initiativeUpdates?: LinearInitiativeUpdatesCollectionFilterInput | null;
	/** Filters that the initiative labels must satisfy. */
	labels?: LinearInitiativeLabelCollectionFilterInput | null;
	/** Conditions on the initiative’s own lead team. Use { null: true } to find workspace-level initiatives. */
	leadTeam?: LinearNullableTeamFilterInput | null;
	/** Comparator for the initiative name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearInitiativeFilterInput> | null;
	/** Filters that the initiative owner must satisfy. */
	owner?: LinearNullableUserFilterInput | null;
	/** Comparator for the initiative priority. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Conditions on distinct accessible projects linked to this initiative or its sub-initiatives. A project linked through several sub-initiatives is counted once. */
	projects?: LinearProjectCollectionFilterInput | null;
	/** Comparator for the initiative's name and summary. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Comparator for the initiative slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Comparator for the initiative started at date. */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the initiative status: Proposed, Planned, Active, Completed, Canceled */
	status?: LinearStringComparatorInput | null;
	/** Comparator for the initiative target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Conditions on teams contributing through projects or lead-team associations. When team initiatives are available, this also accounts for sub-initiative projects and lead teams in the initiative hierarchy. Use leadTeam to filter only the initiative’s own lead team. */
	teams?: LinearTeamCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Initiative health sorting options. */
export type LinearInitiativeHealthSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Initiative health update date sorting options. */
export type LinearInitiativeHealthUpdatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Filters a related collection of initiative labels. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearInitiativeLabelCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearInitiativeLabelCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative labels creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Filters that needs to be matched by all initiative labels. */
	every?: LinearInitiativeLabelFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for whether the label is a group label. */
	isGroup?: LinearBooleanComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the name. */
	name?: LinearStringComparatorInput | null;
	/** True matches an unset label list, which is different from an empty list. Use length: { eq: 0 } to find initiatives without labels. */
	null?: boolean | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearInitiativeLabelCollectionFilterInput> | null;
	/** Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself. */
	parent?: LinearInitiativeLabelFilterInput | null;
	/** Filters that needs to be matched by some initiative labels. */
	some?: LinearInitiativeLabelCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for creating a new initiative label. A name is required. The label is created as a workspace-level label available to all initiatives. */
export type LinearInitiativeLabelCreateInput = {
	/** Hex color, such as #EB5757. Defaults to the parent group's color, or #4EA7FC without a parent. Null is not accepted. */
	color?: string | null;
	/** Description of the label’s purpose, up to 255 characters. */
	description?: string | null;
	/** How children of a label group can be applied to an initiative. singleSelect allows one child; multiSelect allows several. Omission or null uses single-select behavior. This setting applies to groups. */
	groupType?: LinearLabelGroupType | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Create a group to hold child labels. Groups cannot be applied directly. Defaults to false. */
	isGroup?: boolean | null;
	/** Label name, from 1 to 80 characters. Emoji are not allowed. */
	name: string;
	/** UUID of an existing label group. Groups cannot be nested inside other groups. */
	parentId?: string | null;
	/** Retirement time. Set to create a retired label; omit or pass null for an active label. */
	retiredAt?: string | null;
};

/** Filters initiative labels by name, creator, or parent label group. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearInitiativeLabelFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearInitiativeLabelFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative labels creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for whether the label is a group label. */
	isGroup?: LinearBooleanComparatorInput | null;
	/** Comparator for the name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearInitiativeLabelFilterInput> | null;
	/** Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself. */
	parent?: LinearInitiativeLabelFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for updating an existing initiative label. All fields are optional; only provided fields will be updated. */
export type LinearInitiativeLabelUpdateInput = {
	/** Hex color, such as #EB5757. Changing a group's color also updates children that shared its previous color. Null is not accepted. */
	color?: string | null;
	/** Description of the label’s purpose, up to 255 characters. Null clears the description. */
	description?: string | null;
	/** How children of this label group can be applied to an initiative: singleSelect allows one child and multiSelect allows several. Omit to keep the current setting; null uses single-select behavior. */
	groupType?: LinearLabelGroupType | null;
	/** Whether the label is a group of child labels. Changing this requires an unused label with no parent or children. Groups cannot be applied directly. */
	isGroup?: boolean | null;
	/** Label name, from 1 to 80 characters. Emoji and null are not accepted. */
	name?: string | null;
	/** UUID of an existing label group. Null removes the label from its group. Groups cannot be nested. */
	parentId?: string | null;
	/** Retirement time. Set to null to restore the label. Changing a group's retirement state also changes its children; a child cannot be restored while its group is retired. */
	retiredAt?: string | null;
};

/** Initiative manual sorting options. */
export type LinearInitiativeManualSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Initiative name sorting options. */
export type LinearInitiativeNameSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Initiative owner sorting options. */
export type LinearInitiativeOwnerSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Initiative priority sorting options. */
export type LinearInitiativePrioritySortInput = {
	/** Whether to consider no priority as the highest or lowest priority */
	noPriorityFirst?: boolean | null;
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** The parent and child initiatives for a new hierarchy link. Both must be accessible and unarchived, and the workspace must support sub-initiatives. The link cannot create a cycle or exceed the hierarchy’s nesting limit. */
export type LinearInitiativeRelationCreateInput = {
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The identifier of the parent initiative in the hierarchy. */
	initiativeId: string;
	/** The identifier of the child initiative in the hierarchy. */
	relatedInitiativeId: string;
	/** The sort order of the child initiative within its parent. */
	sortOrder?: number | null;
};

/** Changes to the ordering of an existing parent-child link. Omit sortOrder to leave it unchanged. The parent and child cannot be changed through this input; create a new relation to move an initiative. */
export type LinearInitiativeRelationUpdateInput = {
	/** The sort order of the child initiative within its parent. */
	sortOrder?: number | null;
};

/** Initiative sorting options. */
export type LinearInitiativeSortInput = {
	/** Sort by initiative creation date. */
	createdAt?: LinearInitiativeCreatedAtSortInput | null;
	/** Sort by initiative health status. */
	health?: LinearInitiativeHealthSortInput | null;
	/** Sort by initiative health update date. */
	healthUpdatedAt?: LinearInitiativeHealthUpdatedAtSortInput | null;
	/** Sort by manual order. */
	manual?: LinearInitiativeManualSortInput | null;
	/** Sort by initiative name. */
	name?: LinearInitiativeNameSortInput | null;
	/** Sort by initiative owner name. */
	owner?: LinearInitiativeOwnerSortInput | null;
	/** Sort by initiative priority. */
	priority?: LinearInitiativePrioritySortInput | null;
	/** Sort by initiative target date. */
	targetDate?: LinearInitiativeTargetDateSortInput | null;
	/** Sort by initiative update date. */
	updatedAt?: LinearInitiativeUpdatedAtSortInput | null;
};

/** Initiative lifecycle stage, from proposed and planned through active to completed or canceled. */
export type LinearInitiativeStatus =
	| 'Active'
	| 'Canceled'
	| 'Completed'
	| 'Planned'
	| 'Proposed';

/** Different tabs available inside an initiative. */
export type LinearInitiativeTab = 'overview' | 'projects' | 'updates';

/** Initiative target date sorting options. */
export type LinearInitiativeTargetDateSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** The project and initiative to link, with an optional position for the project. Both must be active and editable. The project must not already belong to that initiative or to one of its ancestors or descendants. */
export type LinearInitiativeToProjectCreateInput = {
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The identifier of the initiative. */
	initiativeId: string;
	/** The identifier of the project. */
	projectId: string;
	/** Manual position within the initiative. Lower values appear first; omit or use 0 to append. */
	sortOrder?: number | null;
};

/** Changes to a project’s ordering within an initiative. This input does not move the project to another initiative; create or delete associations for that. */
export type LinearInitiativeToProjectUpdateInput = {
	/** Manual position within the initiative. Lower values appear first; 0 appends the project. */
	sortOrder?: number | null;
};

/** The initiative, Markdown message, and optional health for a new status report. The current user becomes the author and the initiative’s projects are captured automatically. Provide body when using the public API. */
export type LinearInitiativeUpdateCreateInput = {
	/** Update body in Markdown. Required when creating an update through the public API. */
	body?: string | null;
	/** Initiative health reported by this update. Defaults to onTrack. */
	health?: LinearInitiativeUpdateHealthType | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** UUID of the initiative to post the update to. */
	initiativeId: string;
	/** Whether the diff between the current update and the previous one should be hidden. */
	isDiffHidden?: boolean | null;
};

/** Filters initiative updates by author, initiative, or reactions. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearInitiativeUpdateFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearInitiativeUpdateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the initiative update initiative must satisfy. */
	initiative?: LinearInitiativeFilterInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearInitiativeUpdateFilterInput> | null;
	/** Filters that the initiative updates reactions must satisfy. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative update creator must satisfy. */
	user?: LinearUserFilterInput | null;
};

/** The health type when the update is created. */
export type LinearInitiativeUpdateHealthType =
	| 'atRisk'
	| 'offTrack'
	| 'onTrack';

/** Initiative fields to change. Omitted fields remain unchanged. */
export type LinearInitiativeUpdateInput = {
	/** The initiative's color. */
	color?: string | null;
	/** Replacement initiative overview in Markdown. Empty strings, null, and omission leave the existing content unchanged. */
	content?: string | null;
	/** The short plain-text summary. Use content for the full Markdown overview. */
	description?: string | null;
	/** The unit of updateReminderFrequency: daily or weekly. */
	frequencyResolution?: LinearFrequencyResolutionType | null;
	/** The initiative's icon. */
	icon?: string | null;
	/** The replacement list of initiative label UUIDs. Use [] to remove all labels, or omit to leave them unchanged. Use initiativeAddLabel or initiativeRemoveLabel when changing one label at a time. */
	labelIds?: Array<string> | null;
	/** The UUID of the new lead team, which also determines the initiative’s visibility. The owner must be able to access a private or restricted team. Use null to make this a workspace initiative, or omit to keep its current lead team. */
	leadTeamId?: string | null;
	/** The name of the initiative. */
	name?: string | null;
	/** The UUID of the new initiative owner. The user must be a workspace member, not a guest, and must be able to access a private or restricted lead team. Use null to remove the owner, or omit to keep the current owner. */
	ownerId?: string | null;
	/** The priority of the initiative. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** The sort order of the initiative within the workspace, when ordered by priority. */
	prioritySortOrder?: number | null;
	/** The sort order of the initiative within the workspace. */
	sortOrder?: number | null;
	/** The initiative's status. */
	status?: LinearInitiativeStatus | null;
	/** Planned completion date in YYYY-MM-DD format. Pass null to clear it. */
	targetDate?: string | null;
	/** The precision of targetDate: month, quarter, halfYear, or year. Null uses an exact date. */
	targetDateResolution?: LinearDateResolutionType | null;
	/** The stored trash flag. This field does not archive or restore the initiative. Use initiativeDelete to move it to the trash and initiativeUnarchive to restore it. */
	trashed?: boolean | null;
	/** The interval between update reminders, in the unit given by frequencyResolution. Null inherits the workspace setting; omit to leave unchanged. */
	updateReminderFrequency?: number | null;
	/** The interval between update reminders in weeks. Null inherits the workspace setting; omit to leave unchanged. */
	updateReminderFrequencyInWeeks?: number | null;
	/** The day of the week on which to prompt for initiative updates. */
	updateRemindersDay?: LinearDay | null;
	/** The hour of the day (0-23) at which to prompt for initiative updates. */
	updateRemindersHour?: number | null;
};

/** Changes to an initiative update. Omitted fields remain unchanged. Only the author or a user with workspace entity management permission can edit it. */
export type LinearInitiativeUpdateUpdateInput = {
	/** Replacement update body in Markdown. Pass an empty string to clear it. */
	body?: string | null;
	/** The health of the initiative at the time of the update. */
	health?: LinearInitiativeUpdateHealthType | null;
};

/** Initiative update date sorting options. */
export type LinearInitiativeUpdatedAtSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Filters a related collection of initiative updates. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearInitiativeUpdatesCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearInitiativeUpdatesCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all initiative updates. */
	every?: LinearInitiativeUpdatesFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearInitiativeUpdatesCollectionFilterInput> | null;
	/** Filters that needs to be matched by some initiative updates. */
	some?: LinearInitiativeUpdatesFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters initiative updates by ID or creation and update timestamps. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearInitiativeUpdatesFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearInitiativeUpdatesFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearInitiativeUpdatesFilterInput> | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for requesting a currently unavailable integration. */
export type LinearIntegrationRequestInput = {
	/** Optional email address. Currently unused. */
	email?: string | null;
	/** Name of the requested integration. */
	name: string;
};

/** Links an existing issue template to an integration. Slack Asks requires foreignEntityId to identify a configured intake destination and only accepts team templates. Intercom, Slack, Zendesk, and Salesforce also accept workspace templates, with up to ten linked templates per integration. */
export type LinearIntegrationTemplateCreateInput = {
	/** External resource ID, from 1 to 255 characters. Slack Asks requires a channel already connected to the integration. */
	foreignEntityId?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The identifier of the integration. */
	integrationId: string;
	/** The identifier of the template. */
	templateId: string;
};

/** Creates notification preferences for exactly one destination: teamId, projectId, initiativeId, or customViewId. Supply booleans for the events you want to enable; null is not accepted. contextViewType can further scope team settings. These preferences need a connected integration to deliver… */
export type LinearIntegrationsSettingsCreateInput = {
	/** The team view these settings apply to. Requires teamId; omit for general team settings. */
	contextViewType?: LinearContextViewType | null;
	/** The identifier of the custom view to create settings for. */
	customViewId?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The identifier of the initiative to create settings for. */
	initiativeId?: string | null;
	/** Whether to send a Microsoft Teams message when a project update is created. */
	microsoftTeamsProjectUpdateCreated?: boolean | null;
	/** The identifier of the project to create settings for. */
	projectId?: string | null;
	/** Whether to send a Slack message when a top-level initiative comment is created. */
	slackInitiativeCommentCreated?: boolean | null;
	/** Whether to send a Slack message when an initiative update is created. */
	slackInitiativeUpdateCreated?: boolean | null;
	/** Whether to send a Slack message when a new issue is added to triage. */
	slackIssueAddedToTriage?: boolean | null;
	/** Whether to send a Slack message when an issue is added to a view. */
	slackIssueAddedToView?: boolean | null;
	/** Whether to send a Slack message when a new issue is created for the project or the team. */
	slackIssueCreated?: boolean | null;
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
	/** Whether to send a Slack message when a top-level project comment is created. */
	slackProjectCommentCreated?: boolean | null;
	/** Whether to send a Slack message when a project update is created. */
	slackProjectUpdateCreated?: boolean | null;
	/** Whether to send new project updates to the linked team Slack channels. */
	slackProjectUpdateCreatedToTeam?: boolean | null;
	/** Whether to send new project updates to the linked workspace Slack channel. */
	slackProjectUpdateCreatedToWorkspace?: boolean | null;
	/** The identifier of the team to create settings for. */
	teamId?: string | null;
};

/** Changes selected notification preferences on an existing settings record. Send true to enable an event or false to disable it; omitted fields keep their current values and null is not accepted. The destination cannot be changed through this input. */
export type LinearIntegrationsSettingsUpdateInput = {
	/** Whether to send a Microsoft Teams message when a project update is created. */
	microsoftTeamsProjectUpdateCreated?: boolean | null;
	/** Whether to send a Slack message when a top-level initiative comment is created. */
	slackInitiativeCommentCreated?: boolean | null;
	/** Whether to send a Slack message when an initiative update is created. */
	slackInitiativeUpdateCreated?: boolean | null;
	/** Whether to send a Slack message when a new issue is added to triage. */
	slackIssueAddedToTriage?: boolean | null;
	/** Whether to send a Slack message when an issue is added to a view. */
	slackIssueAddedToView?: boolean | null;
	/** Whether to send a Slack message when a new issue is created for the project or the team. */
	slackIssueCreated?: boolean | null;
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
	/** Whether to send a Slack message when a top-level project comment is created. */
	slackProjectCommentCreated?: boolean | null;
	/** Whether to send a Slack message when a project update is created. */
	slackProjectUpdateCreated?: boolean | null;
	/** Whether to send new project updates to the linked team Slack channels. */
	slackProjectUpdateCreatedToTeam?: boolean | null;
	/** Whether to send new project updates to the linked workspace Slack channel. */
	slackProjectUpdateCreatedToWorkspace?: boolean | null;
};

/** The issues to create together in one request, from one to 50 issues. If one creation fails, the entire batch is rolled back. To create a parent and its sub-issues together, give the parent an id and place it before inputs that reference that id. */
export type LinearIssueBatchCreateInput = {
	/** The issues to create, in creation order. Put parents before their sub-issues so each parent exists when its children are created. */
	issues: Array<LinearIssueCreateInput>;
};

/** Conditions on a collection of issues. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct issue fields act as some only when no and, or, some, every, or length clause is supplied. */
export type LinearIssueCollectionFilterInput = {
	/** Comparator for the issue's accumulatedStateUpdatedAt date. */
	accumulatedStateUpdatedAt?: LinearNullableDateComparatorInput | null;
	/** Filters that the issue's activities must satisfy. */
	activity?: LinearActivityCollectionFilterInput | null;
	/** Conditions on when the issue joined its current cycle. Changing cycles resets this time; removing the cycle clears it. */
	addedToCycleAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue joined its cycle. before includes the cycle’s first 24 hours; during covers the remaining time before closure, and after covers times at or after closure. */
	addedToCyclePeriod?: LinearCyclePeriodComparatorInput | null;
	/** Conditions on when the issue joined its current project. Changing projects resets this time; removing the project clears it. Issues added to a project before this time was recorded have none. */
	addedToProjectAt?: LinearNullableDateComparatorInput | null;
	/** Compares the elapsed time from creation to the start of the query's database transaction. The duration is null for completed or canceled issues. Accepts ISO 8601 durations or milliseconds. */
	ageTime?: LinearNullableDurationComparatorInput | null;
	/** Collection conditions that must all match. Different some branches can be satisfied by different issues. */
	and?: Array<LinearIssueCollectionFilterInput> | null;
	/** Conditions on when the issue was archived. Also set includeArchived on the query; a filter alone does not include records excluded by the query’s archive setting. */
	archivedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the assigned user. For example, null: true finds unassigned issues, while id: { eq: "user-uuid" } selects one assignee. */
	assignee?: LinearNullableUserFilterInput | null;
	/** Conditions on the issue’s external links. For example, some with a URL or sourceType condition finds issues with at least one matching attachment. */
	attachments?: LinearAttachmentCollectionFilterInput | null;
	/** Conditions on when the issue was automatically archived. Include archived issues in the query to find them; restoring an issue clears this value. */
	autoArchivedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue was automatically closed after inactivity. The value is cleared when its status changes. */
	autoClosedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue entered a canceled or duplicate status. The value is cleared when the issue leaves those status types. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on direct sub-issues. Use some for a matching child, every for all children, or length to count them. This does not search all descendants recursively. */
	children?: LinearIssueCollectionFilterInput | null;
	/** Conditions on comments linked directly to the issue, including replies. Inline comments on the issue description are linked through documentContent and are not included by this filter. */
	comments?: LinearCommentCollectionFilterInput | null;
	/** Conditions on the recorded completion time. Use null: false to require a completion time, or a date range to find issues completed during that period. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the issues creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Conditions on the number of distinct customers with active requests linked to the issue. Requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerCount conditions in and. */
	customerCount?: LinearNumberComparatorInput | null;
	/** Conditions on the number of distinct customers with active, important requests linked to the issue. Important requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerImportantCount conditions in and. */
	customerImportantCount?: LinearNumberComparatorInput | null;
	/** Conditions on the assigned cycle. Use null: true for issues without a cycle or whose team has cycles disabled. Use null: false to require an assigned cycle on a team with cycles enabled. Other cycle comparisons do not require cycles to be enabled. */
	cycle?: LinearNullableCycleFilterInput | null;
	/** Compares the elapsed time from work starting to completion. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds. */
	cycleTime?: LinearNullableDurationComparatorInput | null;
	/** Filters that the issue's delegated agent must satisfy. */
	delegate?: LinearNullableUserFilterInput | null;
	/** Conditions on the issue’s stored description text. Use null to find issues without a stored description, or text comparisons to match its contents. */
	description?: LinearNullableStringComparatorInput | null;
	/** Conditions on the due date, without a time of day. Use null: true for issues without a due date. */
	dueDate?: LinearNullableTimelessDateComparatorInput | null;
	/** Conditions on the stored numeric estimate in the team’s scale. Use null to find unestimated issues; zero is a separate, explicit estimate. */
	estimate?: LinearEstimateComparatorInput | null;
	/** Requires at least one related issue and requires every related issue to match these conditions. Use length: { eq: 0 } to find an empty collection. */
	every?: LinearIssueFilterInput | null;
	/** Comparator for filtering issues bucketed as having active agent sessions, no closed agent pull requests, and no merged agent pull requests. */
	hasActiveAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Whether another issue blocks this issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead. */
	hasBlockedByRelations?: LinearRelationExistsComparatorInput | null;
	/** Whether this issue blocks another issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead. */
	hasBlockingRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues bucketed as having all agent sessions dismissed or closed, and no merged agent pull requests. */
	hasDismissedAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Whether other issues have been marked as duplicates of this issue. This checks incoming duplicate links, not whether this issue is itself a duplicate. */
	hasDuplicateRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues bucketed as having an errored agent session, no active sessions, and no merged agent pull requests. */
	hasErroredAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have agent-session-linked pull requests that were merged. */
	hasMergedAgentPullRequests?: LinearRelationExistsComparatorInput | null;
	/** Whether the issue has a related link in either direction. Blocking links also count as related when either issue is closed; open blocking relationships are covered by hasBlockingRelations and hasBlockedByRelations. */
	hasRelatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have been shared with users outside of the team. */
	hasSharedUsers?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested assignees. */
	hasSuggestedAssignees?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested labels. */
	hasSuggestedLabels?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested projects. */
	hasSuggestedProjects?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested related issues. */
	hasSuggestedRelatedIssues?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested similar issues. */
	hasSuggestedSimilarIssues?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested teams. */
	hasSuggestedTeams?: LinearRelationExistsComparatorInput | null;
	/** Matches the issue UUID or human-readable identifier, such as ENG-123. Use number with a team filter when matching only the numeric portion. */
	id?: LinearIssueIDComparatorInput | null;
	/** Conditions on assigned labels. Use some for at least one matching label, every to constrain all labels, or length: { eq: 0 } for unlabeled issues. Separate some conditions in and can require different labels on the same issue. */
	labels?: LinearIssueLabelCollectionFilterInput | null;
	/** Filters that the last applied template must satisfy. */
	lastAppliedTemplate?: LinearNullableTemplateFilterInput | null;
	/** Compares the elapsed time from creation to completion. The duration is null for issues without a completion time. Accepts ISO 8601 durations or milliseconds. */
	leadTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions on the total number of related issues, independent of some or every. Use eq: 0 to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Conditions on customer requests linked to the issue. Use some to require a matching request or length to count linked requests. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Matches the issue number within its team. Numbers are not unique across teams, so combine this with team when looking for a specific issue. */
	number?: LinearNumberComparatorInput | null;
	/** Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition. */
	or?: Array<LinearIssueCollectionFilterInput> | null;
	/** Conditions on the immediate parent issue. Use null: true to find top-level issues, or an ID condition to find direct sub-issues of one parent. */
	parent?: LinearNullableIssueFilterInput | null;
	/** Conditions on the numeric priority: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. Lower nonzero values mean higher priority. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Conditions on the assigned project. Use null: true for issues without a project; otherwise the project must match the supplied conditions. */
	project?: LinearNullableProjectFilterInput | null;
	/** Filters that the issues project milestone must satisfy. */
	projectMilestone?: LinearNullableProjectMilestoneFilterInput | null;
	/** Conditions on emoji reactions added directly to the issue. Reactions on its comments are filtered through comments.reactions. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** [ALPHA] Filters that the recurring issue template must satisfy. */
	recurringIssueTemplate?: LinearNullableTemplateFilterInput | null;
	/** Conditions on releases linked to the issue. An issue can belong to several releases; use some to require a matching release or length to count them. */
	releases?: LinearReleaseCollectionFilterInput | null;
	/** Comparator for the issues content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Filters that users the issue has been shared with must satisfy. */
	sharedWith?: LinearUserCollectionFilterInput | null;
	/** Conditions on the SLA deadline. A deadline before now does not by itself mean the SLA was missed; use slaStatus to distinguish unfinished breaches from completed outcomes. */
	slaBreachesAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the current SLA risk or outcome. Use null: true for issues without an SLA status, including canceled issues and issues without an SLA. */
	slaStatus?: LinearSlaStatusComparatorInput | null;
	/** Filters that the issues snoozer must satisfy. */
	snoozedBy?: LinearNullableUserFilterInput | null;
	/** Conditions on when the issue’s triage snooze ends. Use null: true for issues without a recorded snooze time. */
	snoozedUntilAt?: LinearNullableDateComparatorInput | null;
	/** Requires at least one related issue to match these conditions. An empty collection does not match. */
	some?: LinearIssueFilterInput | null;
	/** Filters that the source must satisfy. */
	sourceMetadata?: LinearSourceMetadataComparatorInput | null;
	/** Conditions on when work started. Use null: true for issues with no recorded start time; moving back to triage, backlog, or an unstarted status clears it. */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the issue’s current status. Filter by type, such as started or completed, to match the same workflow category across teams with different status names and IDs. */
	state?: LinearWorkflowStateFilterInput | null;
	/** Filters that issue subscribers must satisfy. */
	subscribers?: LinearUserCollectionFilterInput | null;
	/** Filters that the issue's suggestions must satisfy. */
	suggestions?: LinearIssueSuggestionCollectionFilterInput | null;
	/** Filters that the issues team must satisfy. */
	team?: LinearTeamFilterInput | null;
	/** Conditions on the issue title. This does not search descriptions or comments. */
	title?: LinearStringComparatorInput | null;
	/** Compares the elapsed time from entering triage to leaving triage. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds. */
	triageTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions on when the issue last left triage. The value is unset before triage is completed and after re-entering triage. */
	triagedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The details for a new issue. Choose a team and provide a title, or use templateId to take the title and other defaults from a template. A template can also create sub-issues; supplied field values override its defaults, while supplied labels are combined with the template’s labels. */
export type LinearIssueCreateInput = {
	/** The UUID of the user responsible for the issue. Omit it to use the template’s assignee, if any, or pass null to leave that default unset. Team triage rules can still assign an unassigned issue. */
	assigneeId?: string | null;
	/** Completion time for an imported issue. Requires createdAt and a completed status; must be in the past and not before createdAt. */
	completedAt?: string | null;
	/** Display name credited with creating the issue. Available only to OAuth applications using actor=app. */
	createAsUser?: string | null;
	/** Creation time for imported issues. Must be in the past. Defaults to the current time. */
	createdAt?: string | null;
	/** The UUID of a cycle in the issue’s team. When a cycle is supplied without a status, the issue starts in the team’s default unstarted status. Team cycle settings can also assign a cycle automatically when you leave this unset. */
	cycleId?: string | null;
	/** The UUID of an agent user to delegate work to. Delegation can start an agent session on the issue and requires permission to invoke that agent. */
	delegateId?: string | null;
	/** The issue’s description in Markdown. Use it for the context, requirements, and links that do not belong in the title. When creating from a template, a supplied description replaces the template’s description. */
	description?: string | null;
	/** Avatar URL for createAsUser. Requires createAsUser and an OAuth application using actor=app. */
	displayIconUrl?: string | null;
	/** Due date in YYYY-MM-DD format, without a time or time zone. */
	dueDate?: string | null;
	/** The numeric estimate, from 0 to 64. Linear maps it to the nearest value in the team’s configured scale; use numeric values even for T-shirt sizes. Zero is accepted only when the team allows it. Omit to use the template’s estimate, if any, or pass null for no estimate. */
	estimate?: number | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The UUIDs of labels to apply. Labels must be available to the issue’s team, and a single-select group can contribute at most one label. When using a template, these labels are combined with its labels, with your choice taking precedence within a single-select group. */
	labelIds?: Array<string> | null;
	/** UUID of the template to record as last applied. Use templateId to apply its values. */
	lastAppliedTemplateId?: string | null;
	/** The UUID or identifier of an existing parent issue, such as ENG-123. Setting this makes the new issue a sub-issue; the parent can belong to another team if you can access it. */
	parentId?: string | null;
	/** Keep the supplied sortOrder instead of placing the issue first in its status. Defaults to false. */
	preserveSortOrderOnCreate?: boolean | null;
	/** The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** Position among issues with the same priority. Lower values appear first. */
	prioritySortOrder?: number | null;
	/** UUID or identifier of the project, such as P-LIN-123. The project must include the issue’s team. If omitted for a sub-issue, the parent’s project is used when it includes that team; null leaves the issue without a project. */
	projectId?: string | null;
	/** The UUID of a milestone in the project supplied in projectId. A milestone cannot be assigned without its project. */
	projectMilestoneId?: string | null;
	/** The UUID of a comment whose issue should be linked to the new issue. If the comment belongs to an issue, Linear creates a related-issue relation between that issue and the new one. */
	referenceCommentId?: string | null;
	/** The UUIDs of releases to associate with the new issue. Requires release management to be available in the workspace; the releases must exist and be accessible to you. */
	releaseIds?: Array<string> | null;
	/** The SLA day count type for the issue. Whether SLA should be business days only or calendar days (default). */
	slaType?: LinearSLADayCountType | null;
	/** Position in manually sorted lists. Lower values appear first. Set preserveSortOrderOnCreate to keep this position. */
	sortOrder?: number | null;
	/** The UUID of the comment from which this issue was created. Records the source comment on the issue; use referenceCommentId to also link to the comment’s issue. */
	sourceCommentId?: string | null;
	/** UUID of a status in the issue’s team. Defaults to the team’s initial status, or an unstarted status when cycleId is set. */
	stateId?: string | null;
	/** The position among the parent’s direct sub-issues, with lower values first. Requires parentId. If omitted, the new sub-issue is placed last; conflicting positions are adjusted. */
	subIssueSortOrder?: number | null;
	/** The UUIDs of users to subscribe to issue updates. Linear may also subscribe people involved in the issue, such as its assignee and users mentioned in the description. */
	subscriberIds?: Array<string> | null;
	/** UUID of the team that will own the issue. */
	teamId: string;
	/** The UUID of an issue template to use. Linear applies its defaults and creates any sub-issues it defines, returning the root issue. Supplied values override the template’s defaults; labelIds are combined with its labels. */
	templateId?: string | null;
	/** The title shown in issue lists and at the top of the issue. Required unless templateId is provided; when supplied with a template, it replaces the template’s title. */
	title?: string | null;
	/** Whether to apply the team’s default template. Linear selects the member or non-member default based on your team membership; if no matching default is set, creation proceeds without a template. Cannot be combined with templateId. */
	useDefaultTemplate?: boolean | null;
};

/** Conditions used to select issues. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearIssueFilterInput = {
	/** Comparator for the issue's accumulatedStateUpdatedAt date. */
	accumulatedStateUpdatedAt?: LinearNullableDateComparatorInput | null;
	/** Filters that the issue's activities must satisfy. */
	activity?: LinearActivityCollectionFilterInput | null;
	/** Conditions on when the issue joined its current cycle. Changing cycles resets this time; removing the cycle clears it. */
	addedToCycleAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue joined its cycle. before includes the cycle’s first 24 hours; during covers the remaining time before closure, and after covers times at or after closure. */
	addedToCyclePeriod?: LinearCyclePeriodComparatorInput | null;
	/** Conditions on when the issue joined its current project. Changing projects resets this time; removing the project clears it. Issues added to a project before this time was recorded have none. */
	addedToProjectAt?: LinearNullableDateComparatorInput | null;
	/** Compares the elapsed time from creation to the start of the query's database transaction. The duration is null for completed or canceled issues. Accepts ISO 8601 durations or milliseconds. */
	ageTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions that the issue must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearIssueFilterInput> | null;
	/** Conditions on when the issue was archived. Also set includeArchived on the query; a filter alone does not include records excluded by the query’s archive setting. */
	archivedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the assigned user. For example, null: true finds unassigned issues, while id: { eq: "user-uuid" } selects one assignee. */
	assignee?: LinearNullableUserFilterInput | null;
	/** Conditions on the issue’s external links. For example, some with a URL or sourceType condition finds issues with at least one matching attachment. */
	attachments?: LinearAttachmentCollectionFilterInput | null;
	/** Conditions on when the issue was automatically archived. Include archived issues in the query to find them; restoring an issue clears this value. */
	autoArchivedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue was automatically closed after inactivity. The value is cleared when its status changes. */
	autoClosedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue entered a canceled or duplicate status. The value is cleared when the issue leaves those status types. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on direct sub-issues. Use some for a matching child, every for all children, or length to count them. This does not search all descendants recursively. */
	children?: LinearIssueCollectionFilterInput | null;
	/** Conditions on comments linked directly to the issue, including replies. Inline comments on the issue description are linked through documentContent and are not included by this filter. */
	comments?: LinearCommentCollectionFilterInput | null;
	/** Conditions on the recorded completion time. Use null: false to require a completion time, or a date range to find issues completed during that period. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the issues creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Conditions on the number of distinct customers with active requests linked to the issue. Requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerCount conditions in and. */
	customerCount?: LinearNumberComparatorInput | null;
	/** Conditions on the number of distinct customers with active, important requests linked to the issue. Important requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerImportantCount conditions in and. */
	customerImportantCount?: LinearNumberComparatorInput | null;
	/** Conditions on the assigned cycle. Use null: true for issues without a cycle or whose team has cycles disabled. Use null: false to require an assigned cycle on a team with cycles enabled. Other cycle comparisons do not require cycles to be enabled. */
	cycle?: LinearNullableCycleFilterInput | null;
	/** Compares the elapsed time from work starting to completion. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds. */
	cycleTime?: LinearNullableDurationComparatorInput | null;
	/** Filters that the issue's delegated agent must satisfy. */
	delegate?: LinearNullableUserFilterInput | null;
	/** Conditions on the issue’s stored description text. Use null to find issues without a stored description, or text comparisons to match its contents. */
	description?: LinearNullableStringComparatorInput | null;
	/** Conditions on the due date, without a time of day. Use null: true for issues without a due date. */
	dueDate?: LinearNullableTimelessDateComparatorInput | null;
	/** Conditions on the stored numeric estimate in the team’s scale. Use null to find unestimated issues; zero is a separate, explicit estimate. */
	estimate?: LinearEstimateComparatorInput | null;
	/** Comparator for filtering issues bucketed as having active agent sessions, no closed agent pull requests, and no merged agent pull requests. */
	hasActiveAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Whether another issue blocks this issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead. */
	hasBlockedByRelations?: LinearRelationExistsComparatorInput | null;
	/** Whether this issue blocks another issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead. */
	hasBlockingRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues bucketed as having all agent sessions dismissed or closed, and no merged agent pull requests. */
	hasDismissedAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Whether other issues have been marked as duplicates of this issue. This checks incoming duplicate links, not whether this issue is itself a duplicate. */
	hasDuplicateRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues bucketed as having an errored agent session, no active sessions, and no merged agent pull requests. */
	hasErroredAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have agent-session-linked pull requests that were merged. */
	hasMergedAgentPullRequests?: LinearRelationExistsComparatorInput | null;
	/** Whether the issue has a related link in either direction. Blocking links also count as related when either issue is closed; open blocking relationships are covered by hasBlockingRelations and hasBlockedByRelations. */
	hasRelatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have been shared with users outside of the team. */
	hasSharedUsers?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested assignees. */
	hasSuggestedAssignees?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested labels. */
	hasSuggestedLabels?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested projects. */
	hasSuggestedProjects?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested related issues. */
	hasSuggestedRelatedIssues?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested similar issues. */
	hasSuggestedSimilarIssues?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested teams. */
	hasSuggestedTeams?: LinearRelationExistsComparatorInput | null;
	/** Matches the issue UUID or human-readable identifier, such as ENG-123. Use number with a team filter when matching only the numeric portion. */
	id?: LinearIssueIDComparatorInput | null;
	/** Conditions on assigned labels. Use some for at least one matching label, every to constrain all labels, or length: { eq: 0 } for unlabeled issues. Separate some conditions in and can require different labels on the same issue. */
	labels?: LinearIssueLabelCollectionFilterInput | null;
	/** Filters that the last applied template must satisfy. */
	lastAppliedTemplate?: LinearNullableTemplateFilterInput | null;
	/** Compares the elapsed time from creation to completion. The duration is null for issues without a completion time. Accepts ISO 8601 durations or milliseconds. */
	leadTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions on customer requests linked to the issue. Use some to require a matching request or length to count linked requests. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Matches the issue number within its team. Numbers are not unique across teams, so combine this with team when looking for a specific issue. */
	number?: LinearNumberComparatorInput | null;
	/** Alternative conditions; the issue must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearIssueFilterInput> | null;
	/** Conditions on the immediate parent issue. Use null: true to find top-level issues, or an ID condition to find direct sub-issues of one parent. */
	parent?: LinearNullableIssueFilterInput | null;
	/** Conditions on the numeric priority: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. Lower nonzero values mean higher priority. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Conditions on the assigned project. Use null: true for issues without a project; otherwise the project must match the supplied conditions. */
	project?: LinearNullableProjectFilterInput | null;
	/** Filters that the issues project milestone must satisfy. */
	projectMilestone?: LinearNullableProjectMilestoneFilterInput | null;
	/** Conditions on emoji reactions added directly to the issue. Reactions on its comments are filtered through comments.reactions. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** [ALPHA] Filters that the recurring issue template must satisfy. */
	recurringIssueTemplate?: LinearNullableTemplateFilterInput | null;
	/** Conditions on releases linked to the issue. An issue can belong to several releases; use some to require a matching release or length to count them. */
	releases?: LinearReleaseCollectionFilterInput | null;
	/** Comparator for the issues content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Filters that users the issue has been shared with must satisfy. */
	sharedWith?: LinearUserCollectionFilterInput | null;
	/** Conditions on the SLA deadline. A deadline before now does not by itself mean the SLA was missed; use slaStatus to distinguish unfinished breaches from completed outcomes. */
	slaBreachesAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the current SLA risk or outcome. Use null: true for issues without an SLA status, including canceled issues and issues without an SLA. */
	slaStatus?: LinearSlaStatusComparatorInput | null;
	/** Filters that the issues snoozer must satisfy. */
	snoozedBy?: LinearNullableUserFilterInput | null;
	/** Conditions on when the issue’s triage snooze ends. Use null: true for issues without a recorded snooze time. */
	snoozedUntilAt?: LinearNullableDateComparatorInput | null;
	/** Filters that the source must satisfy. */
	sourceMetadata?: LinearSourceMetadataComparatorInput | null;
	/** Conditions on when work started. Use null: true for issues with no recorded start time; moving back to triage, backlog, or an unstarted status clears it. */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the issue’s current status. Filter by type, such as started or completed, to match the same workflow category across teams with different status names and IDs. */
	state?: LinearWorkflowStateFilterInput | null;
	/** Filters that issue subscribers must satisfy. */
	subscribers?: LinearUserCollectionFilterInput | null;
	/** Filters that the issue's suggestions must satisfy. */
	suggestions?: LinearIssueSuggestionCollectionFilterInput | null;
	/** Filters that the issues team must satisfy. */
	team?: LinearTeamFilterInput | null;
	/** Conditions on the issue title. This does not search descriptions or comments. */
	title?: LinearStringComparatorInput | null;
	/** Compares the elapsed time from entering triage to leaving triage. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds. */
	triageTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions on when the issue last left triage. The value is unset before triage is completed and after re-entering triage. */
	triagedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Compares issue UUIDs or full identifiers such as `ENG-123` in the current workspace. Use the complete team prefix and number, not the number alone. Unresolved identifiers match nothing in `eq` or `in` and are ignored in `neq` or `nin`. All supplied conditions must match. */
export type LinearIssueIDComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list. An empty list adds no restriction. */
	nin?: Array<string> | null;
};

/** The mapping choices to save on an import without starting processing. For external-service imports, mapping replaces the existing configuration, so include the choices you want to retain. */
export type LinearIssueImportUpdateInput = {
	/** Replacement mapping configuration. Include existing mappings that should be kept. */
	mapping:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
};

/** Conditions on a collection of labels. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct label fields act as some only when no and, or, some, every, or length clause is supplied. */
export type LinearIssueLabelCollectionFilterInput = {
	/** Collection conditions that must all match. Different some branches can be satisfied by different labels. */
	and?: Array<LinearIssueLabelCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who created the label. Use null: true for labels without a recorded creator. */
	creator?: LinearNullableUserFilterInput | null;
	/** Requires all assigned labels to match these conditions. A filter made only of exclusions, such as id.nin, also matches an empty label list; a positive condition normally requires labels. Use length to make any nonempty requirement explicit. */
	every?: LinearIssueLabelFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Whether the label is a group rather than an assignable child or standalone label. Group records organize their child labels and define the selection mode. */
	isGroup?: LinearBooleanComparatorInput | null;
	/** Conditions on the total number of related labels, independent of some or every. Use eq: 0 to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Conditions on the label or label-group name. */
	name?: LinearStringComparatorInput | null;
	/** Tests whether the stored label-ID list is null. An empty list is not null; use length: { eq: 0 } to find issues without labels. */
	null?: boolean | null;
	/** Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition. */
	or?: Array<LinearIssueLabelCollectionFilterInput> | null;
	/** Conditions on the label group that contains this label. For example, parent: { id: { eq: "group-uuid" } } selects the group’s child labels. */
	parent?: LinearIssueLabelFilterInput | null;
	/** Matches at least one assigned label against these conditions. A filter made only of exclusions, such as id.nin, also matches an empty label list. Add length: { gt: 0 } when a label must be present. */
	some?: LinearIssueLabelFilterInput | null;
	/** Conditions on the team that owns the label. Use null: true for workspace labels, or a team ID to find labels scoped to that team. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The details for a new label or label group. Omit teamId to create a workspace label, or supply a team UUID to limit its scope. Set isGroup for a group and groupType for its selection behavior; regular labels can join a group through parentId. */
export type LinearIssueLabelCreateInput = {
	/** Hex color, such as #EB5757. Defaults to the parent group's color, or #4EA7FC without a parent. Null is not accepted. */
	color?: string | null;
	/** Description of the label’s purpose, up to 255 characters. */
	description?: string | null;
	/** The selection mode of the label group. Defaults to singleSelect for groups and null for regular labels. */
	groupType?: LinearLabelGroupType | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Create a group to hold child labels. Groups cannot be applied directly. Defaults to false. */
	isGroup?: boolean | null;
	/** Label name, from 1 to 80 characters. Emoji are not allowed. */
	name: string;
	/** UUID of an existing label group. Groups cannot be nested inside other groups. */
	parentId?: string | null;
	/** Retirement time. Set to create a retired label; omit or pass null for an active label. */
	retiredAt?: string | null;
	/** UUID of the team whose issues can use the label. Omit for a workspace label. */
	teamId?: string | null;
};

/** Conditions used to select labels. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearIssueLabelFilterInput = {
	/** Conditions that the label must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearIssueLabelFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who created the label. Use null: true for labels without a recorded creator. */
	creator?: LinearNullableUserFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Whether the label is a group rather than an assignable child or standalone label. Group records organize their child labels and define the selection mode. */
	isGroup?: LinearBooleanComparatorInput | null;
	/** Conditions on the label or label-group name. */
	name?: LinearStringComparatorInput | null;
	/** Alternative conditions; the label must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearIssueLabelFilterInput> | null;
	/** Conditions on the label group that contains this label. For example, parent: { id: { eq: "group-uuid" } } selects the group’s child labels. */
	parent?: LinearIssueLabelFilterInput | null;
	/** Conditions on the team that owns the label. Use null: true for workspace labels, or a team ID to find labels scoped to that team. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The changes to a label or label group. Omitted fields keep their values. Update an inherited label at its source; changing a group’s selection mode affects which combinations of child labels issues can use. */
export type LinearIssueLabelUpdateInput = {
	/** Hex color, such as #EB5757. Changing a group's color also updates children that shared its previous color. Null is not accepted. */
	color?: string | null;
	/** Description of the label’s purpose, up to 255 characters. Null clears the description. */
	description?: string | null;
	/** The selection mode of the label group. Omit to keep the current value. Null resets groups to singleSelect. Regular labels always use null. */
	groupType?: LinearLabelGroupType | null;
	/** Whether the label is a group of child labels. Changing this requires an unused label with no parent or children. Groups cannot be applied directly. */
	isGroup?: boolean | null;
	/** Label name, from 1 to 80 characters. Emoji and null are not accepted. */
	name?: string | null;
	/** UUID of an existing label group. Null removes the label from its group. Groups cannot be nested. */
	parentId?: string | null;
	/** Retirement time. Set to null to restore the label. Changing a group's retirement state also changes its children; a child cannot be restored while its group is retired. */
	retiredAt?: string | null;
};

/** A reference to an issue discovered during release sync, linking the issue identifier to the commit SHA where the reference was found. */
export type LinearIssueReferenceInput = {
	/** The commit SHA where this issue reference was found. */
	commitSha: string;
	/** The issue identifier (e.g. ENG-123). */
	identifier: string;
};

/** Changes to an existing relation’s type or either end. Omit fields you want to keep. The resulting source and target must be distinct, and changing a duplicate relation can undo or trigger duplicate-merge behavior. */
export type LinearIssueRelationUpdateInput = {
	/** The identifier of the issue that is related to another issue. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	issueId?: string | null;
	/** The identifier of the related issue. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	relatedIssueId?: string | null;
	/** Relation type: blocks, duplicate, related, or the deprecated similar. Omit to keep the current type. */
	type?: string | null;
};

/** IssueSuggestion collection filtering options. */
export type LinearIssueSuggestionCollectionFilterInput = {
	/** Compound filters, all of which need to be matched by the suggestion. */
	and?: Array<LinearIssueSuggestionCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all suggestions. */
	every?: LinearIssueSuggestionFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the collection length. */
	length?: LinearNumberComparatorInput | null;
	/** Compound filters, one of which need to be matched by the suggestion. */
	or?: Array<LinearIssueSuggestionCollectionFilterInput> | null;
	/** Filters that needs to be matched by some suggestions. */
	some?: LinearIssueSuggestionFilterInput | null;
	/** Comparator for the suggestion state. */
	state?: LinearStringComparatorInput | null;
	/** Filters that the suggested label must satisfy. */
	suggestedLabel?: LinearIssueLabelFilterInput | null;
	/** Filters that the suggested project must satisfy. */
	suggestedProject?: LinearNullableProjectFilterInput | null;
	/** Filters that the suggested team must satisfy. */
	suggestedTeam?: LinearNullableTeamFilterInput | null;
	/** Filters that the suggested user must satisfy. */
	suggestedUser?: LinearNullableUserFilterInput | null;
	/** Comparator for the suggestion type. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** IssueSuggestion filtering options. */
export type LinearIssueSuggestionFilterInput = {
	/** Compound filters, all of which need to be matched by the suggestion. */
	and?: Array<LinearIssueSuggestionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compound filters, one of which need to be matched by the suggestion. */
	or?: Array<LinearIssueSuggestionFilterInput> | null;
	/** Comparator for the suggestion state. */
	state?: LinearStringComparatorInput | null;
	/** Filters that the suggested label must satisfy. */
	suggestedLabel?: LinearIssueLabelFilterInput | null;
	/** Filters that the suggested project must satisfy. */
	suggestedProject?: LinearNullableProjectFilterInput | null;
	/** Filters that the suggested team must satisfy. */
	suggestedTeam?: LinearNullableTeamFilterInput | null;
	/** Filters that the suggested user must satisfy. */
	suggestedUser?: LinearNullableUserFilterInput | null;
	/** Comparator for the suggestion type. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The issue and release to connect. Supply an issue UUID or human-readable identifier and the release UUID. Each pair can have only one active association. */
export type LinearIssueToReleaseCreateInput = {
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The identifier of the issue. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	issueId: string;
	/** UUID of the release. */
	releaseId: string;
};

/** The changes to make to an existing issue. Omit a field to keep its current value; each nullable field describes how to clear it. Lists such as labelIds and subscriberIds replace existing assignments, while addedLabelIds and removedLabelIds change only the specified labels. */
export type LinearIssueUpdateInput = {
	/** Label UUIDs to add without replacing the full list. Cannot be combined with labelIds. */
	addedLabelIds?: Array<string> | null;
	/** Release UUIDs to add without replacing the full list. Cannot be combined with releaseIds. */
	addedReleaseIds?: Array<string> | null;
	/** UUID of the new assignee. Null unassigns the issue. */
	assigneeId?: string | null;
	/** Record that this status change was caused by closing the parent issue. Requires stateId. */
	autoClosedByParentClosing?: boolean | null;
	/** UUID of a cycle in the issue’s team. Null removes the cycle, subject to the team’s automatic cycle assignment settings. */
	cycleId?: string | null;
	/** The UUID of the agent to delegate work to. Changing the delegate can start an agent session; pass null to remove the delegate, or omit this field to keep the current one. */
	delegateId?: string | null;
	/** The replacement issue description in Markdown. Send an empty string to clear it, or omit this field to keep the current description. Null also leaves it unchanged. This replaces the full description rather than appending to it. */
	description?: string | null;
	/** Due date in YYYY-MM-DD format, without a time or time zone. Null clears it. */
	dueDate?: string | null;
	/** The numeric estimate, from 0 to 64, mapped to the nearest value in the team’s configured scale. Zero is accepted only when the team allows it. Pass null to clear the estimate, or omit it to keep the current value. */
	estimate?: number | null;
	/** Whether people with shared access to the parent also receive access to this issue. Setting true requires a parent issue. Omit this field to keep the current setting. */
	inheritsSharedAccess?: boolean | null;
	/** Replacement list of label UUIDs. An empty list removes all labels. Cannot be combined with addedLabelIds or removedLabelIds. */
	labelIds?: Array<string> | null;
	/** UUID of the template to record as last applied. Does not apply template values. Pass null to clear the recorded template, or omit to keep it. */
	lastAppliedTemplateId?: string | null;
	/** The UUID or identifier of the new parent issue, such as ENG-123. Pass null to make this a top-level issue, or omit it to keep the current parent. An issue cannot be its own ancestor. */
	parentId?: string | null;
	/** The priority of the issue. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. */
	priority?: number | null;
	/** Position among issues with the same priority. Lower values appear first. */
	prioritySortOrder?: number | null;
	/** UUID or identifier of a project that includes the issue’s team. Null removes the project and milestone. */
	projectId?: string | null;
	/** UUID of a milestone in the issue’s project. Null removes the milestone. */
	projectMilestoneId?: string | null;
	/** Replacement list of release UUIDs. An empty list removes all release links. Cannot be combined with addedReleaseIds or removedReleaseIds. */
	releaseIds?: Array<string> | null;
	/** Label UUIDs to remove without replacing the full list. Cannot be combined with labelIds. */
	removedLabelIds?: Array<string> | null;
	/** Release UUIDs to remove without replacing the full list. Cannot be combined with releaseIds. */
	removedReleaseIds?: Array<string> | null;
	/** How to count time for the issue’s SLA: all for calendar days, or onlyBusinessDays for the team’s working days. Omit it to keep the current setting. Changing it recalculates the risk thresholds for an existing SLA. */
	slaType?: LinearSLADayCountType | null;
	/** The UUID of the user recorded as snoozing the issue. For API requests, Linear sets this from the acting user when snoozedUntilAt changes; you cannot change it independently. */
	snoozedById?: string | null;
	/** The time until which to hide the issue from triage. Pass null to clear the snooze. Linear records the acting user as snoozedBy when a snooze is set. */
	snoozedUntilAt?: string | null;
	/** Position in manually sorted lists. Lower values appear first. */
	sortOrder?: number | null;
	/** UUID of a status in the issue’s team. A status change updates lifecycle times and may change cycle membership. Moving to the reserved duplicate status requires an existing duplicate relation; use issueRelationCreate to mark an issue as a duplicate. */
	stateId?: string | null;
	/** Position among the parent’s sub-issues. Lower values appear first. */
	subIssueSortOrder?: number | null;
	/** The complete replacement list of subscriber UUIDs. An empty list removes the current subscribers; omitting the field keeps them. Assignee, delegate, or mention changes can add subscribers as part of the same update. */
	subscriberIds?: Array<string> | null;
	/** The UUID of the destination team. Moving an issue gives it a new team identifier and maps team-specific values, such as status and labels, to the destination team. Its UUID and previous identifiers are preserved. */
	teamId?: string | null;
	/** The replacement issue title. Omit to keep the current title; an empty string or null is not accepted. */
	title?: string | null;
	/** The trash marker for an already archived issue. Set true to mark it as trashed, or null to remove that marker while keeping it archived. Use issueDelete to trash an active issue and issueUnarchive to restore it to normal issue lists. */
	trashed?: boolean | null;
};

/** The Jira projects of one connected Jira site to migrate to Linear. */
export type LinearJiraProjectBatchMigrateInput = {
	/** The identifier of the Jira integration of the site that hosts every project. */
	integrationId: string;
	/** The projects to migrate: 1 to 50, each at most once. */
	projects: Array<LinearJiraProjectBatchMigrateProjectInput>;
};

/** One Jira project to import, sync with a Linear team, or both. Give exactly one of externalId and key, and at least one of import and sync. An import can target an existing team or create one from teamName; sync without an import requires an existing team. If both are requested, synchronization… */
export type LinearJiraProjectBatchMigrateProjectInput = {
	/** The Jira project ID, such as 10016. */
	externalId?: string | null;
	/** The import of the project's existing issues. Omit to only sync. Several imports into one team run one at a time. */
	import?: LinearJiraProjectMigrateImportInput | null;
	/** The Jira project key, such as ENG. Case-insensitive. */
	key?: string | null;
	/** How the project syncs. With an import, sync starts once the import completes. Omit to only import. Requires a team identifier when there is no import. */
	sync?: LinearJiraProjectMigrateSyncInput | null;
	/** The identifier or key of the team to import into and sync with. An import of a project that already syncs must go into the team it syncs with. */
	teamId?: string | null;
	/** Name for a new team to create during import. Requires import and team-creation permission. Ignored when teamId selects an existing team. Leading and trailing whitespace is removed, and a number is added if another team already uses the name. */
	teamName?: string | null;
};

/** Filters Jira project records by their Linear integration, Jira project key, synced team, or common entity fields. Combine integrationId and key when the same project key may exist on more than one connected Jira site. */
export type LinearJiraProjectFilterInput = {
	/** Compound filters, all of which need to be matched by the Jira project. An empty list adds no constraint. */
	and?: Array<LinearJiraProjectFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compares the Linear UUID of the Jira integration that hosts this project, not the Jira site or project ID. */
	integrationId?: LinearIDComparatorInput | null;
	/** Comparator for the Jira project key, such as ENG. */
	key?: LinearStringComparatorInput | null;
	/** Compound filters, one of which needs to be matched by the Jira project. An empty list adds no constraint. */
	or?: Array<LinearJiraProjectFilterInput> | null;
	/** Filters that the team the project syncs with must satisfy. Use `{ null: true }` to find the projects that do not sync. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Options for importing a Jira project's existing issues through its workspace integration. Choose whether to include stale or closed issues and how to map Jira users. This copies existing issues; ongoing synchronization is configured separately with sync. */
export type LinearJiraProjectMigrateImportInput = {
	/** Whether to import closed and done issues. They are imported archived. */
	includeClosedIssues: boolean;
	/** Whether to import issues not updated in the last 6 months. They are imported archived. */
	includeStaleIssues: boolean;
	/** A JQL filter that limits which of the project's issues are imported. Linear adds it to the project's query, so it cannot reach other projects. */
	jql?: string | null;
	/** Which Jira users to map to Linear users. */
	users: LinearImportUsersOption;
};

/** How a Jira project syncs with its team. */
export type LinearJiraProjectMigrateSyncInput = {
	/** Use bidirectional to create issues from either Linear or Jira, or jiraToLinear to create issues from Jira only. Both modes sync changes to already linked issues back to Jira. The legacyJiraToLinear mode is not accepted for a new migration. */
	syncDirection: LinearJiraSyncDirection;
};

/** The direction in which a Jira project syncs with its Linear team. */
export type LinearJiraSyncDirection =
	| 'bidirectional'
	| 'jiraToLinear'
	| 'legacyJiraToLinear';

/** The selection mode of a label group. */
export type LinearLabelGroupType = 'multiSelect' | 'singleSelect';

/** Customer name sorting options. */
export type LinearNameSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** The categories of notifications a user can subscribe to. */
export type LinearNotificationCategory =
	| 'appsAndIntegrations'
	| 'assignments'
	| 'billing'
	| 'commentsAndReplies'
	| 'customers'
	| 'documentChanges'
	| 'feed'
	| 'loops'
	| 'mentions'
	| 'postsAndUpdates'
	| 'reactions'
	| 'reminders'
	| 'reviews'
	| 'statusChanges'
	| 'subscriptions'
	| 'system'
	| 'triage';

/** The notification categories and channels to change. Only supplied channel values are updated; omitted categories and channels keep their saved settings. Channel-wide preferences can still prevent delivery for an enabled category. */
export type LinearNotificationCategoryPreferencesInput = {
	/** The preferences for notifications about apps and integrations. */
	appsAndIntegrations?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about assignments. */
	assignments?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for billing notifications. */
	billing?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about comments and replies. */
	commentsAndReplies?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about customers. */
	customers?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about document changes. */
	documentChanges?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about feed summaries. */
	feed?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about loops. */
	loops?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about mentions. */
	mentions?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about posts and updates. */
	postsAndUpdates?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about reactions. */
	reactions?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about reminders. */
	reminders?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about reviews. */
	reviews?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about status changes. */
	statusChanges?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about subscriptions. */
	subscriptions?: LinearPartialNotificationChannelPreferencesInput | null;
	/** The preferences for notifications about triage. */
	triage?: LinearPartialNotificationChannelPreferencesInput | null;
};

/** The delivery channels a user can receive notifications in. */
export type LinearNotificationChannel =
	| 'desktop'
	| 'email'
	| 'mobile'
	| 'slack';

/** Delivery timing for a notification channel. A schedule limits when delivery is allowed; notificationChannelPreferences controls whether the channel is enabled. */
export type LinearNotificationDeliveryPreferencesChannelInput = {
	/** The schedule for notifications on this channel. */
	schedule?: LinearNotificationDeliveryPreferencesScheduleInput | null;
};

/** Notification delivery window for one day, in the user's time zone. An empty object disables delivery for that day. */
export type LinearNotificationDeliveryPreferencesDayInput = {
	/** End of the delivery window in 24-hour HH:MM format. Requires start; 23:59 includes the rest of the day. */
	end?: string | null;
	/** Start of the delivery window in 24-hour HH:MM format, such as 09:00. Requires end and must be earlier than it. */
	start?: string | null;
};

/** Mobile notification delivery preferences. Other channels do not support delivery schedules. */
export type LinearNotificationDeliveryPreferencesInput = {
	/** The delivery preferences for the mobile channel. */
	mobile?: LinearNotificationDeliveryPreferencesChannelInput | null;
};

/** A weekly mobile notification schedule in your user time zone. Supply all seven days, using an empty object for days without delivery. Days with delivery must use the same start and end times. Set disabled to true to allow delivery at any time. */
export type LinearNotificationDeliveryPreferencesScheduleInput = {
	/** Whether the entire delivery schedule is disabled. When true, notifications are delivered at any time regardless of the per-day settings. */
	disabled?: boolean | null;
	/** Delivery preferences for Friday. */
	friday: LinearNotificationDeliveryPreferencesDayInput;
	/** Delivery preferences for Monday. */
	monday: LinearNotificationDeliveryPreferencesDayInput;
	/** Delivery preferences for Saturday. */
	saturday: LinearNotificationDeliveryPreferencesDayInput;
	/** Delivery preferences for Sunday. */
	sunday: LinearNotificationDeliveryPreferencesDayInput;
	/** Delivery preferences for Thursday. */
	thursday: LinearNotificationDeliveryPreferencesDayInput;
	/** Delivery preferences for Tuesday. */
	tuesday: LinearNotificationDeliveryPreferencesDayInput;
	/** Delivery preferences for Wednesday. */
	wednesday: LinearNotificationDeliveryPreferencesDayInput;
};

/** Identifies a specific entity whose related notifications should be targeted by a batch operation. Exactly one entity identifier should be provided. */
export type LinearNotificationEntityInput = {
	/** A notification UUID identifying the group of related notifications to change. */
	id?: string | null;
	/** The id of the initiative related to the notification. */
	initiativeId?: string | null;
	/** The id of the initiative update related to the notification. */
	initiativeUpdateId?: string | null;
	/** The id of the issue related to the notification. */
	issueId?: string | null;
	/** The id of the OAuth client approval related to the notification. */
	oauthClientApprovalId?: string | null;
	/** [DEPRECATED] The id of the project related to the notification. */
	projectId?: string | null;
	/** The id of the project update related to the notification. */
	projectUpdateId?: string | null;
};

/** Filters notifications by event type, subscription reason, or archive date. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearNotificationFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNotificationFilterInput> | null;
	/** Comparator for the archived at date. */
	archivedAt?: LinearDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNotificationFilterInput> | null;
	/** The reason the recipient received the notification, such as being assigned, mentioned, or subscribed. This is separate from the event type. */
	subscriptionType?: LinearNotificationSubscriptionTypeComparatorInput | null;
	/** The event type that generated the notification, such as issueCreated or issueStatusChanged. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for creating a notification subscription. Exactly one target entity (customer, custom view, cycle, initiative, label, project, team, or user) must be specified along with the notification types to subscribe to. */
export type LinearNotificationSubscriptionCreateInput = {
	/** Accepted for compatibility but ignored at creation. New subscriptions are active; use notificationSubscriptionUpdate to pause one. */
	active?: boolean | null;
	/** The team view whose issues to follow, such as active issues or backlog. Requires teamId. Omit to subscribe without limiting the team to a particular view. */
	contextViewType?: LinearContextViewType | null;
	/** The identifier of the custom view to subscribe to. */
	customViewId?: string | null;
	/** The identifier of the customer to subscribe to. */
	customerId?: string | null;
	/** The identifier of the cycle to subscribe to. */
	cycleId?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Whether to include updates from sub-initiatives. Defaults to false. Enabling it requires initiativeId and a plan that supports sub-initiatives. */
	includeSubInitiativeUpdates?: boolean | null;
	/** The identifier of the initiative to subscribe to. */
	initiativeId?: string | null;
	/** The identifier of the label to subscribe to. */
	labelId?: string | null;
	/** The nonempty list of event type names to subscribe to. Values must be distinct supported subscription event types, such as issueCreated or issueStatusChanged. */
	notificationSubscriptionTypes?: Array<string> | null;
	/** The identifier of the project to subscribe to. */
	projectId?: string | null;
	/** The identifier of the team to subscribe to. */
	teamId?: string | null;
	/** User view to subscribe to. Required with userId. */
	userContextViewType?: LinearUserContextViewType | null;
	/** The identifier of the user to subscribe to. */
	userId?: string | null;
};

/** The delivery target type that caused a notification to be sent. */
export type LinearNotificationSubscriptionType =
	| 'customView'
	| 'customer'
	| 'cycle'
	| 'document'
	| 'initiative'
	| 'issue'
	| 'label'
	| 'oauthClientApproval'
	| 'project'
	| 'pullRequest'
	| 'team'
	| 'user'
	| 'workflowDefinition';

/** Comparator for notification subscription type. */
export type LinearNotificationSubscriptionTypeComparatorInput = {
	/** Matches the given value. */
	eq?: LinearNotificationSubscriptionType | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<LinearNotificationSubscriptionType> | null;
	/** Excludes the given value. */
	neq?: LinearNotificationSubscriptionType | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<LinearNotificationSubscriptionType> | null;
};

/** Changes to your subscription’s event types, active state, or inclusion of sub-initiative updates. Omitted fields stay unchanged. The target entity and view cannot be changed. */
export type LinearNotificationSubscriptionUpdateInput = {
	/** Whether the subscription is active. */
	active?: boolean | null;
	/** Whether to include updates from sub-initiatives. Enabling it requires an initiative subscription and a plan that supports sub-initiatives. */
	includeSubInitiativeUpdates?: boolean | null;
	/** The specific notification event types the subscriber wants to receive. Replaces all previously configured types. */
	notificationSubscriptionTypes?: Array<string> | null;
};

/** Changes to one notification. Omitted fields remain unchanged; use inboxNotificationUpdate to update the related inbox group. */
export type LinearNotificationUpdateInput = {
	/** The id of the initiative update related to the notification. */
	initiativeUpdateId?: string | null;
	/** The id of the project update related to the notification. */
	projectUpdateId?: string | null;
	/** The time the notification was read. Null marks it unread. */
	readAt?: string | null;
	/** Hide the notification until this time. Null removes the snooze. */
	snoozedUntilAt?: string | null;
};

/** Conditions on an optional comment relation. Use null to test whether the relation is set, or supply comment fields to filter the related record. Combine conditions with `and` or `or`. */
export type LinearNullableCommentFilterInput = {
	/** Conditions that the comment must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearNullableCommentFilterInput> | null;
	/** Conditions on the stored comment body text. This filters the comment itself, not its quoted text or replies. */
	body?: LinearStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the rich-text content being discussed, such as a document body or issue description. Use its issue or document filter to choose the enclosing resource. */
	documentContent?: LinearNullableDocumentContentFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the comment's initiative must satisfy. */
	initiative?: LinearNullableInitiativeFilterInput | null;
	/** Conditions on the initiative update being discussed. Use null: false to select comments on initiative updates. */
	initiativeUpdate?: LinearNullableInitiativeUpdateFilterInput | null;
	/** Conditions on the issue directly associated with the comment. Use documentContent to filter comments attached to an issue’s description content instead. */
	issue?: LinearNullableIssueFilterInput | null;
	/** Conditions on customer requests linked to the comment. Use some to require a matching request or length to count linked requests. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Use true to match an unset comment relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties. */
	null?: boolean | null;
	/** Alternative conditions; the comment must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearNullableCommentFilterInput> | null;
	/** Conditions on the thread’s root comment. Use null: true to return root comments, or null: false to return replies. An ID condition selects replies in one thread. */
	parent?: LinearNullableCommentFilterInput | null;
	/** Filters that the comment's project must satisfy. */
	project?: LinearNullableProjectFilterInput | null;
	/** Conditions on the project update being discussed. Use null: false to select comments on project updates. */
	projectUpdate?: LinearNullableProjectUpdateFilterInput | null;
	/** Conditions on the comment’s emoji reactions. Use some with an emoji condition to find comments that received that reaction, or length to test the total reaction count. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Conditions on the user recorded as the comment’s author. This does not match an app’s separate display attribution. */
	user?: LinearUserFilterInput | null;
};

/** Filters an optional relation to customers. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableCustomerFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableCustomerFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the customer's domains. */
	domains?: LinearStringArrayComparatorInput | null;
	/** Comparator for the customer's external IDs. */
	externalIds?: LinearStringArrayComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the customer name. */
	name?: LinearStringComparatorInput | null;
	/** Filters that the customer's needs must satisfy. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableCustomerFilterInput> | null;
	/** Filters that the customer owner must satisfy. */
	owner?: LinearNullableUserFilterInput | null;
	/** Comparator for the customer generated revenue. */
	revenue?: LinearNumberComparatorInput | null;
	/** Comparator for the customer size. */
	size?: LinearNumberComparatorInput | null;
	/** Comparator for the customer slack channel ID. */
	slackChannelId?: LinearStringComparatorInput | null;
	/** Filters that the customer's status must satisfy. */
	status?: LinearCustomerStatusFilterInput | null;
	/** Filters that the customer's tier must satisfy. */
	tier?: LinearCustomerTierFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Conditions on an optional cycle relation. Use null to test whether the relation is set, or supply cycle fields to filter the related record. Combine conditions with `and` or `or`. */
export type LinearNullableCycleFilterInput = {
	/** Conditions that the cycle must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearNullableCycleFilterInput> | null;
	/** Conditions on the time the cycle was closed. This is distinct from its scheduled end time. */
	completedAt?: LinearDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the cycle’s end time, which can change when a cycle is completed early. */
	endsAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the inherited cycle ID. */
	inheritedFromId?: LinearIDComparatorInput | null;
	/** Whether the current time falls within the cycle’s start and end times. Use team to restrict the result to one team’s schedule. */
	isActive?: LinearBooleanComparatorInput | null;
	/** Whether the cycle’s start time is in the future. This can match several upcoming cycles; use isNext for only the next one per team. */
	isFuture?: LinearBooleanComparatorInput | null;
	/** Whether the cycle has completed and its next numbered cycle has not started yet. This identifies the completed cycle during the team’s gap between cycles. */
	isInCooldown?: LinearBooleanComparatorInput | null;
	/** Whether this is the team’s next upcoming, uncompleted and unarchived cycle. Combine with team to select one team’s next cycle. */
	isNext?: LinearBooleanComparatorInput | null;
	/** Whether the cycle’s end time has passed. This is independent of whether its completion step has run. */
	isPast?: LinearBooleanComparatorInput | null;
	/** Whether this is the team’s most recently completed, unarchived cycle. A past end time alone does not make a cycle the previous one. */
	isPrevious?: LinearBooleanComparatorInput | null;
	/** Filters that the cycles issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** Comparator for the cycle name. */
	name?: LinearStringComparatorInput | null;
	/** Use true to match an unset cycle relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties. */
	null?: boolean | null;
	/** Conditions on the positive cycle number within a team. Combine with team when you need a specific cycle, since different teams can have the same number. */
	number?: LinearNumberComparatorInput | null;
	/** Alternative conditions; the cycle must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearNullableCycleFilterInput> | null;
	/** Conditions on the cycle’s scheduled start time. */
	startsAt?: LinearDateComparatorInput | null;
	/** Filters that the cycles team must satisfy. */
	team?: LinearTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Compares optional timestamps at millisecond precision. Accepts ISO 8601 timestamps or durations relative to when the filter runs, such as `-P7D`. Combine `gte` and `lt` for a time window. Use `{ null: true }` for missing timestamps; `nin` also includes missing values, while `neq` and range… */
export type LinearNullableDateComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches values greater than the given value. */
	gt?: string | null;
	/** Matches values greater than or equal to the given value. */
	gte?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Matches values less than the given value. */
	lt?: string | null;
	/** Matches values less than or equal to the given value. */
	lte?: string | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
	/** Timezone for calendar dates. Saved views use one timezone for all date filters. */
	timezone?: string | null;
	/** Matches today's calendar day, or its complement when false. Uses timezone, defaulting to UTC. */
	today?: boolean | null;
};

/** Conditions on an optional document content relation. Use null to test whether the relation is set, or supply document content fields to filter the related record. Combine conditions with `and` or `or`. */
export type LinearNullableDocumentContentFilterInput = {
	/** Conditions that the document content must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearNullableDocumentContentFilterInput> | null;
	/** Conditions on the stored document text, such as a document body or issue description. This does not search titles or comments. */
	content?: LinearNullableStringComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the document whose body this content stores. */
	document?: LinearDocumentFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the initiative whose description this content stores. */
	initiative?: LinearInitiativeFilterInput | null;
	/** Conditions on the issue whose description this content stores. */
	issue?: LinearIssueFilterInput | null;
	/** Use true to match an unset document content relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties. */
	null?: boolean | null;
	/** Alternative conditions; the document content must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearNullableDocumentContentFilterInput> | null;
	/** Conditions on the project whose description this content stores. */
	project?: LinearProjectFilterInput | null;
	/** Conditions on the project milestone whose description this content stores. */
	projectMilestone?: LinearProjectMilestoneFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Conditions on an optional document relation. Use null to test whether the relation is set, or supply document fields to filter the related record. Combine conditions with `and` or `or`. */
export type LinearNullableDocumentFilterInput = {
	/** Conditions that the document must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearNullableDocumentFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the user who created the document, independent of its current owner. */
	creator?: LinearUserFilterInput | null;
	/** Conditions on the cycle that contains the document. */
	cycle?: LinearCycleFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the initiative that contains the document. */
	initiative?: LinearInitiativeFilterInput | null;
	/** Conditions on the issue that contains the document. This selects attached documents, not the issue’s own description. */
	issue?: LinearIssueFilterInput | null;
	/** Use true to match an unset document relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties. */
	null?: boolean | null;
	/** Alternative conditions; the document must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearNullableDocumentFilterInput> | null;
	/** Conditions on the document’s owner. Use null: true for documents without an owner; ownership is separate from the creator and most recent editor. */
	owner?: LinearNullableUserFilterInput | null;
	/** Filters that the document's parent document must satisfy. Use `null: true` for documents that are not sub-documents. */
	parentDocument?: LinearNullableDocumentFilterInput | null;
	/** Filters that the user owning the personal space of a personal document must satisfy. Use `null: false` for personal documents. */
	personalUser?: LinearNullableUserFilterInput | null;
	/** Conditions on the project that contains the document. This selects documents directly associated with a project, not documents attached to that project’s issues. */
	project?: LinearProjectFilterInput | null;
	/** Conditions on the release that contains the document. */
	release?: LinearReleaseFilterInput | null;
	/** Comparator for the document's searchable content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Conditions on the document’s short URL identifier. This differs from its UUID and title. */
	slugId?: LinearStringComparatorInput | null;
	/** Conditions on the team directly associated with the document. Use null: true when no team is set on the document. */
	team?: LinearNullableTeamFilterInput | null;
	/** Conditions on the document title. This does not search the document’s body. */
	title?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Compares optional elapsed durations using ISO 8601 duration strings or numbers in milliseconds. All supplied conditions must match. Use `{ null: true }` for missing durations; `nin` also includes missing values, while `neq` and range comparisons do not. */
export type LinearNullableDurationComparatorInput = {
	/** Matches the given value. */
	eq?: (string | number) | null;
	/** Matches values greater than the given value. */
	gt?: (string | number) | null;
	/** Matches values greater than or equal to the given value. */
	gte?: (string | number) | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string | number> | null;
	/** Matches values less than the given value. */
	lt?: (string | number) | null;
	/** Matches values less than or equal to the given value. */
	lte?: (string | number) | null;
	/** Excludes the given value. */
	neq?: (string | number) | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<string | number> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Filters an optional relation to initiatives. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableInitiativeFilterInput = {
	/** Not supported. Initiative activity is not stored on the server, so filters that set this field are rejected. */
	activityType?: LinearStringComparatorInput | null;
	/** Conditions on this initiative’s parent initiatives and their ancestors. For example, some: { id: { eq: ID } } finds descendants of the specified initiative. */
	ancestors?: LinearInitiativeCollectionFilterInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableInitiativeFilterInput> | null;
	/** Comparator for the initiative canceled at date. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the initiative completed at date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Comparator for the initiative's custom identifier. */
	customIdentifier?: LinearNullableStringComparatorInput | null;
	/** Comparator for the initiative health: onTrack, atRisk, offTrack */
	health?: LinearStringComparatorInput | null;
	/** The initiative’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate. */
	healthWithAge?: LinearStringComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearEntityIdentifierIDComparatorInput | null;
	/** Conditions on updates published directly to this initiative. Updates on sub-initiatives are not included in this collection. */
	initiativeUpdates?: LinearInitiativeUpdatesCollectionFilterInput | null;
	/** Filters that the initiative labels must satisfy. */
	labels?: LinearInitiativeLabelCollectionFilterInput | null;
	/** Conditions on the initiative’s own lead team. Use { null: true } to find workspace-level initiatives. */
	leadTeam?: LinearNullableTeamFilterInput | null;
	/** Comparator for the initiative name. */
	name?: LinearStringComparatorInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableInitiativeFilterInput> | null;
	/** Filters that the initiative owner must satisfy. */
	owner?: LinearNullableUserFilterInput | null;
	/** Comparator for the initiative priority. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Conditions on distinct accessible projects linked to this initiative or its sub-initiatives. A project linked through several sub-initiatives is counted once. */
	projects?: LinearProjectCollectionFilterInput | null;
	/** Comparator for the initiative's name and summary. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Comparator for the initiative slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Comparator for the initiative started at date. */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the initiative status: Proposed, Planned, Active, Completed, Canceled */
	status?: LinearStringComparatorInput | null;
	/** Comparator for the initiative target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Conditions on teams contributing through projects or lead-team associations. When team initiatives are available, this also accounts for sub-initiative projects and lead teams in the initiative hierarchy. Use leadTeam to filter only the initiative’s own lead team. */
	teams?: LinearTeamCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters an optional relation to initiative updates. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableInitiativeUpdateFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableInitiativeUpdateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the initiative update initiative must satisfy. */
	initiative?: LinearInitiativeFilterInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableInitiativeUpdateFilterInput> | null;
	/** Filters that the initiative updates reactions must satisfy. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the initiative update creator must satisfy. */
	user?: LinearUserFilterInput | null;
};

/** Conditions on an optional issue relation. Use null to test whether the relation is set, or supply issue fields to filter the related record. Combine conditions with `and` or `or`. */
export type LinearNullableIssueFilterInput = {
	/** Comparator for the issue's accumulatedStateUpdatedAt date. */
	accumulatedStateUpdatedAt?: LinearNullableDateComparatorInput | null;
	/** Filters that the issue's activities must satisfy. */
	activity?: LinearActivityCollectionFilterInput | null;
	/** Conditions on when the issue joined its current cycle. Changing cycles resets this time; removing the cycle clears it. */
	addedToCycleAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue joined its cycle. before includes the cycle’s first 24 hours; during covers the remaining time before closure, and after covers times at or after closure. */
	addedToCyclePeriod?: LinearCyclePeriodComparatorInput | null;
	/** Conditions on when the issue joined its current project. Changing projects resets this time; removing the project clears it. Issues added to a project before this time was recorded have none. */
	addedToProjectAt?: LinearNullableDateComparatorInput | null;
	/** Compares the elapsed time from creation to the start of the query's database transaction. The duration is null for completed or canceled issues. Accepts ISO 8601 durations or milliseconds. */
	ageTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions that the issue must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearNullableIssueFilterInput> | null;
	/** Conditions on when the issue was archived. Also set includeArchived on the query; a filter alone does not include records excluded by the query’s archive setting. */
	archivedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the assigned user. For example, null: true finds unassigned issues, while id: { eq: "user-uuid" } selects one assignee. */
	assignee?: LinearNullableUserFilterInput | null;
	/** Conditions on the issue’s external links. For example, some with a URL or sourceType condition finds issues with at least one matching attachment. */
	attachments?: LinearAttachmentCollectionFilterInput | null;
	/** Conditions on when the issue was automatically archived. Include archived issues in the query to find them; restoring an issue clears this value. */
	autoArchivedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue was automatically closed after inactivity. The value is cleared when its status changes. */
	autoClosedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on when the issue entered a canceled or duplicate status. The value is cleared when the issue leaves those status types. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on direct sub-issues. Use some for a matching child, every for all children, or length to count them. This does not search all descendants recursively. */
	children?: LinearIssueCollectionFilterInput | null;
	/** Conditions on comments linked directly to the issue, including replies. Inline comments on the issue description are linked through documentContent and are not included by this filter. */
	comments?: LinearCommentCollectionFilterInput | null;
	/** Conditions on the recorded completion time. Use null: false to require a completion time, or a date range to find issues completed during that period. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the issues creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Conditions on the number of distinct customers with active requests linked to the issue. Requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerCount conditions in and. */
	customerCount?: LinearNumberComparatorInput | null;
	/** Conditions on the number of distinct customers with active, important requests linked to the issue. Important requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerImportantCount conditions in and. */
	customerImportantCount?: LinearNumberComparatorInput | null;
	/** Conditions on the assigned cycle. Use null: true for issues without a cycle or whose team has cycles disabled. Use null: false to require an assigned cycle on a team with cycles enabled. Other cycle comparisons do not require cycles to be enabled. */
	cycle?: LinearNullableCycleFilterInput | null;
	/** Compares the elapsed time from work starting to completion. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds. */
	cycleTime?: LinearNullableDurationComparatorInput | null;
	/** Filters that the issue's delegated agent must satisfy. */
	delegate?: LinearNullableUserFilterInput | null;
	/** Conditions on the issue’s stored description text. Use null to find issues without a stored description, or text comparisons to match its contents. */
	description?: LinearNullableStringComparatorInput | null;
	/** Conditions on the due date, without a time of day. Use null: true for issues without a due date. */
	dueDate?: LinearNullableTimelessDateComparatorInput | null;
	/** Conditions on the stored numeric estimate in the team’s scale. Use null to find unestimated issues; zero is a separate, explicit estimate. */
	estimate?: LinearEstimateComparatorInput | null;
	/** Comparator for filtering issues bucketed as having active agent sessions, no closed agent pull requests, and no merged agent pull requests. */
	hasActiveAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Whether another issue blocks this issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead. */
	hasBlockedByRelations?: LinearRelationExistsComparatorInput | null;
	/** Whether this issue blocks another issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead. */
	hasBlockingRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues bucketed as having all agent sessions dismissed or closed, and no merged agent pull requests. */
	hasDismissedAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Whether other issues have been marked as duplicates of this issue. This checks incoming duplicate links, not whether this issue is itself a duplicate. */
	hasDuplicateRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues bucketed as having an errored agent session, no active sessions, and no merged agent pull requests. */
	hasErroredAgentSessions?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have agent-session-linked pull requests that were merged. */
	hasMergedAgentPullRequests?: LinearRelationExistsComparatorInput | null;
	/** Whether the issue has a related link in either direction. Blocking links also count as related when either issue is closed; open blocking relationships are covered by hasBlockingRelations and hasBlockedByRelations. */
	hasRelatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have been shared with users outside of the team. */
	hasSharedUsers?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested assignees. */
	hasSuggestedAssignees?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested labels. */
	hasSuggestedLabels?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested projects. */
	hasSuggestedProjects?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested related issues. */
	hasSuggestedRelatedIssues?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested similar issues. */
	hasSuggestedSimilarIssues?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering issues which have suggested teams. */
	hasSuggestedTeams?: LinearRelationExistsComparatorInput | null;
	/** Matches the issue UUID or human-readable identifier, such as ENG-123. Use number with a team filter when matching only the numeric portion. */
	id?: LinearIssueIDComparatorInput | null;
	/** Conditions on assigned labels. Use some for at least one matching label, every to constrain all labels, or length: { eq: 0 } for unlabeled issues. Separate some conditions in and can require different labels on the same issue. */
	labels?: LinearIssueLabelCollectionFilterInput | null;
	/** Filters that the last applied template must satisfy. */
	lastAppliedTemplate?: LinearNullableTemplateFilterInput | null;
	/** Compares the elapsed time from creation to completion. The duration is null for issues without a completion time. Accepts ISO 8601 durations or milliseconds. */
	leadTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions on customer requests linked to the issue. Use some to require a matching request or length to count linked requests. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Use true to match an unset issue relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties. */
	null?: boolean | null;
	/** Matches the issue number within its team. Numbers are not unique across teams, so combine this with team when looking for a specific issue. */
	number?: LinearNumberComparatorInput | null;
	/** Alternative conditions; the issue must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearNullableIssueFilterInput> | null;
	/** Conditions on the immediate parent issue. Use null: true to find top-level issues, or an ID condition to find direct sub-issues of one parent. */
	parent?: LinearNullableIssueFilterInput | null;
	/** Conditions on the numeric priority: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. Lower nonzero values mean higher priority. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Conditions on the assigned project. Use null: true for issues without a project; otherwise the project must match the supplied conditions. */
	project?: LinearNullableProjectFilterInput | null;
	/** Filters that the issues project milestone must satisfy. */
	projectMilestone?: LinearNullableProjectMilestoneFilterInput | null;
	/** Conditions on emoji reactions added directly to the issue. Reactions on its comments are filtered through comments.reactions. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** [ALPHA] Filters that the recurring issue template must satisfy. */
	recurringIssueTemplate?: LinearNullableTemplateFilterInput | null;
	/** Conditions on releases linked to the issue. An issue can belong to several releases; use some to require a matching release or length to count them. */
	releases?: LinearReleaseCollectionFilterInput | null;
	/** Comparator for the issues content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Filters that users the issue has been shared with must satisfy. */
	sharedWith?: LinearUserCollectionFilterInput | null;
	/** Conditions on the SLA deadline. A deadline before now does not by itself mean the SLA was missed; use slaStatus to distinguish unfinished breaches from completed outcomes. */
	slaBreachesAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the current SLA risk or outcome. Use null: true for issues without an SLA status, including canceled issues and issues without an SLA. */
	slaStatus?: LinearSlaStatusComparatorInput | null;
	/** Filters that the issues snoozer must satisfy. */
	snoozedBy?: LinearNullableUserFilterInput | null;
	/** Conditions on when the issue’s triage snooze ends. Use null: true for issues without a recorded snooze time. */
	snoozedUntilAt?: LinearNullableDateComparatorInput | null;
	/** Filters that the source must satisfy. */
	sourceMetadata?: LinearSourceMetadataComparatorInput | null;
	/** Conditions on when work started. Use null: true for issues with no recorded start time; moving back to triage, backlog, or an unstarted status clears it. */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on the issue’s current status. Filter by type, such as started or completed, to match the same workflow category across teams with different status names and IDs. */
	state?: LinearWorkflowStateFilterInput | null;
	/** Filters that issue subscribers must satisfy. */
	subscribers?: LinearUserCollectionFilterInput | null;
	/** Filters that the issue's suggestions must satisfy. */
	suggestions?: LinearIssueSuggestionCollectionFilterInput | null;
	/** Filters that the issues team must satisfy. */
	team?: LinearTeamFilterInput | null;
	/** Conditions on the issue title. This does not search descriptions or comments. */
	title?: LinearStringComparatorInput | null;
	/** Compares the elapsed time from entering triage to leaving triage. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds. */
	triageTime?: LinearNullableDurationComparatorInput | null;
	/** Conditions on when the issue last left triage. The value is unset before triage is completed and after re-entering triage. */
	triagedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Compares optional numbers by equality, list membership, or range, with values between -2147483648 and 2147483647. Supplied conditions are combined with AND. Use `{ null: true }` for missing values or `{ null: false }` to require a value. `nin` includes missing values; `neq` and range comparisons… */
export type LinearNullableNumberComparatorInput = {
	/** Matches the given value. */
	eq?: number | null;
	/** Matches values greater than the given value. */
	gt?: number | null;
	/** Matches values greater than or equal to the given value. */
	gte?: number | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<number> | null;
	/** Matches values less than the given value. */
	lt?: number | null;
	/** Matches values less than or equal to the given value. */
	lte?: number | null;
	/** Excludes the given value. */
	neq?: number | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<number> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Filters an optional relation to projects. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableProjectFilterInput = {
	/** Conditions on the project’s associated teams that you can access. This can match any associated team, not just the lead team. */
	accessibleTeams?: LinearTeamCollectionFilterInput | null;
	/** [ALPHA] Comparator for the project activity type: buzzin, active, some, none */
	activityType?: LinearStringComparatorInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableProjectFilterInput> | null;
	/** Comparator for the project cancelation date. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the project completion date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on milestones with at least one unarchived issue and no open, non-triage issues. Canceled and completed issues do not keep a milestone open. */
	completedProjectMilestones?: LinearProjectMilestoneCollectionFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the projects creator must satisfy. */
	creator?: LinearUserFilterInput | null;
	/** Comparator for the project's custom identifier. */
	customIdentifier?: LinearNullableStringComparatorInput | null;
	/** The number of distinct customers with unarchived needs associated with this project. Several needs from the same customer count once. */
	customerCount?: LinearNumberComparatorInput | null;
	/** The number of distinct customers with unarchived needs associated with this project and priority of at least 1. Several qualifying needs from one customer count once. */
	customerImportantCount?: LinearNumberComparatorInput | null;
	/** Comparator for filtering projects which are blocked. */
	hasBlockedByRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects which are blocking. */
	hasBlockingRelations?: LinearRelationExistsComparatorInput | null;
	/** [Deprecated] Comparator for filtering projects which this is depended on by. */
	hasDependedOnByRelations?: LinearRelationExistsComparatorInput | null;
	/** [Deprecated]Comparator for filtering projects which this depends on. */
	hasDependsOnRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects with relations. */
	hasRelatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects with violated dependencies. */
	hasViolatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for the project health: onTrack, atRisk, offTrack */
	health?: LinearStringComparatorInput | null;
	/** The project’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate. */
	healthWithAge?: LinearStringComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearEntityIdentifierIDComparatorInput | null;
	/** Filters that the projects initiatives must satisfy. */
	initiatives?: LinearInitiativeCollectionFilterInput | null;
	/** Filters that the projects issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** Filters that project labels must satisfy. */
	labels?: LinearProjectLabelCollectionFilterInput | null;
	/** Filters that the last applied template must satisfy. */
	lastAppliedTemplate?: LinearNullableTemplateFilterInput | null;
	/** Filters that the projects lead must satisfy. */
	lead?: LinearNullableUserFilterInput | null;
	/** [ALPHA] Filters that the project's lead team must satisfy. */
	leadTeam?: LinearNullableTeamFilterInput | null;
	/** Filters that the projects members must satisfy. */
	members?: LinearUserCollectionFilterInput | null;
	/** Comparator for the project name. */
	name?: LinearStringComparatorInput | null;
	/** Filters that the project's customer needs must satisfy. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Filters that the project's next milestone must satisfy. */
	nextProjectMilestone?: LinearProjectMilestoneFilterInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableProjectFilterInput> | null;
	/** The project priority: 0 for no priority, 1 for Urgent, 2 for High, 3 for Medium, or 4 for Low. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Filters that the project's milestones must satisfy. */
	projectMilestones?: LinearProjectMilestoneCollectionFilterInput | null;
	/** Conditions on updates published directly to this project. Use some to find a matching update or length to test whether updates exist. */
	projectUpdates?: LinearProjectUpdatesCollectionFilterInput | null;
	/** Filters that the projects roadmaps must satisfy. */
	roadmaps?: LinearRoadmapCollectionFilterInput | null;
	/** Comparator for the project's content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Comparator for the project slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Comparator for the project start date. */
	startDate?: LinearNullableDateComparatorInput | null;
	/** Comparator for the project started date (when it was moved to an "In Progress" status). */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** [DEPRECATED] Comparator for the project state. */
	state?: LinearStringComparatorInput | null;
	/** Filters that the project status must satisfy. */
	status?: LinearProjectStatusFilterInput | null;
	/** Comparator for the project target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters an optional relation to project milestones. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableProjectMilestoneFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableProjectMilestoneFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the project milestone name. */
	name?: LinearNullableStringComparatorInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableProjectMilestoneFilterInput> | null;
	/** Filters that the project milestone's project must satisfy. */
	project?: LinearNullableProjectFilterInput | null;
	/** Comparator for the project milestone target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters an optional relation to project updates. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableProjectUpdateFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableProjectUpdateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableProjectUpdateFilterInput> | null;
	/** Filters that the project update project must satisfy. */
	project?: LinearProjectFilterInput | null;
	/** Filters that the project updates reactions must satisfy. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the project update creator must satisfy. */
	user?: LinearUserFilterInput | null;
};

/** Compares optional text, with all supplied conditions combined with AND. Text is literal and case-sensitive unless the operator says otherwise. Use `{ null: true }` for missing values; an empty string is a set value. `nin` includes missing values, while other exclusions do not. Prefix, suffix,… */
export type LinearNullableStringComparatorInput = {
	/** Matches strings containing this text. Case-sensitive. */
	contains?: string | null;
	/** Matches strings containing this text, ignoring case. */
	containsIgnoreCase?: string | null;
	/** Matches strings containing this text, ignoring case and accents. */
	containsIgnoreCaseAndAccent?: string | null;
	/** Matches strings ending with this text. Case-sensitive. */
	endsWith?: string | null;
	/** Matches the given value. */
	eq?: string | null;
	/** Matches the full string, ignoring case. */
	eqIgnoreCase?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes the full string, ignoring case. */
	neqIgnoreCase?: string | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Excludes strings containing this text. Case-sensitive. */
	notContains?: string | null;
	/** Excludes strings containing this text, ignoring case. */
	notContainsIgnoreCase?: string | null;
	/** Excludes strings ending with this text. Case-sensitive. */
	notEndsWith?: string | null;
	/** Excludes strings starting with this text. Case-sensitive. */
	notStartsWith?: string | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
	/** Matches strings starting with this text, with case preserved. */
	startsWith?: string | null;
	/** Matches strings starting with this text, ignoring case. */
	startsWithIgnoreCase?: string | null;
};

/** Filters an optional relation to teams. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableTeamFilterInput = {
	/** Conditions on the parent team and all teams above it in the hierarchy. The team itself is excluded. */
	ancestors?: LinearTeamCollectionFilterInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableTeamFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the team description. */
	description?: LinearNullableStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the team's issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** The team key used as the prefix of its issue identifiers, such as ENG in ENG-123. */
	key?: LinearStringComparatorInput | null;
	/** Filters that the team's members must satisfy. */
	members?: LinearUserCollectionFilterInput | null;
	/** Comparator for the team name. */
	name?: LinearStringComparatorInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableTeamFilterInput> | null;
	/** Conditions on users who own this team. Team ownership is separate from the workspace owner role. */
	owners?: LinearUserCollectionFilterInput | null;
	/** Conditions on the immediate parent team. Use { null: true } to find top-level teams. */
	parent?: LinearNullableTeamFilterInput | null;
	/** [DEPRECATED] Comparator for the team privacy. */
	private?: LinearBooleanComparatorInput | null;
	/** Conditions on release pipelines associated with the team. To combine tests, put each in a separate and entry: at one level, and takes precedence over or, then length, then every, then some or direct properties. */
	releasePipelines?: LinearReleasePipelineCollectionFilterInput | null;
	/** Filters that the private team forming this team's visibility boundary must satisfy. Only relevant for non-public teams. */
	restrictedBy?: LinearNullableTeamFilterInput | null;
	/** The time the team was retired. Use { null: true } for teams that are not retired; retirement is separate from archiving for deletion. */
	retiredAt?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the team's members must satisfy. Alias of `members` matching the filter shape produced by the app; prefer `members`. */
	users?: LinearUserCollectionFilterInput | null;
	/** Comparator for the team visibility. */
	visibility?: LinearTeamVisibilityComparatorInput | null;
};

/** Conditions on an optional template relation. Use null to test whether the relation is set, or supply template fields to filter the related record. Combine conditions with `and` or `or`. */
export type LinearNullableTemplateFilterInput = {
	/** Conditions that the template must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearNullableTemplateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the UUID of the template inherited from a parent team. This matches the immediate source template. */
	inheritedFromId?: LinearIDComparatorInput | null;
	/** Conditions on the template’s name, not the titles of resources created from it. */
	name?: LinearStringComparatorInput | null;
	/** Use true to match an unset template relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties. */
	null?: boolean | null;
	/** Alternative conditions; the template must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearNullableTemplateFilterInput> | null;
	/** Conditions on the team that owns the template. Use null: true for templates without a team, including workspace and pipeline-scoped release-note templates. */
	team?: LinearNullableTeamFilterInput | null;
	/** Conditions on the template’s type, such as issue, project, or document. This selects what the template creates, not the scope where the template is available. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Compares optional calendar dates using YYYY-MM-DD strings or durations relative to the day the filter runs, such as `-P7D`. All supplied conditions must match. Use `{ null: true }` for missing dates; `nin` also includes missing values, while `neq` and range comparisons do not. */
export type LinearNullableTimelessDateComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches values greater than the given value. */
	gt?: string | null;
	/** Matches values greater than or equal to the given value. */
	gte?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Matches values less than the given value. */
	lt?: string | null;
	/** Matches values less than or equal to the given value. */
	lte?: string | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
	/** Timezone for calendar dates. Saved views use one timezone for all date filters. */
	timezone?: string | null;
	/** Matches today's calendar day, or its complement when false. Uses timezone, defaulting to UTC. */
	today?: boolean | null;
};

/** Filters an optional relation to users. Use null to test whether the relation is set, or supply property conditions to filter the related object. */
export type LinearNullableUserFilterInput = {
	/** Whether the user is active in the workspace. This is account membership state, not whether the user is currently online. */
	active?: LinearBooleanComparatorInput | null;
	/** Whether the user has the workspace admin role. Workspace owners have a separate role; use owner to test for them. */
	admin?: LinearBooleanComparatorInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearNullableUserFilterInput> | null;
	/** Whether the user represents an installed application rather than a person. */
	app?: LinearBooleanComparatorInput | null;
	/** Conditions on issues assigned to the user. Use some to find a user with a matching issue, or length to test the number of assigned issues. */
	assignedIssues?: LinearIssueCollectionFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the user's display name. */
	displayName?: LinearStringComparatorInput | null;
	/** Comparator for the user's email. */
	email?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the user's invited status. */
	invited?: LinearBooleanComparatorInput | null;
	/** Comparator for the user's invited status. */
	isInvited?: LinearBooleanComparatorInput | null;
	/** Use { eq: true } for the authenticated user or { eq: false } for other users. The value is a BooleanComparator, not a bare boolean. */
	isMe?: LinearBooleanComparatorInput | null;
	/** Comparator for the user's name. */
	name?: LinearStringComparatorInput | null;
	/** True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter. */
	null?: boolean | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearNullableUserFilterInput> | null;
	/** Whether the user has the workspace owner role. This does not test ownership of a team. */
	owner?: LinearBooleanComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Compares numbers by equality, list membership, or range. Values must be between -2147483648 and 2147483647; fields representing counts may require integers. For a numeric field, combine bounds such as `{ gte: 1, lt: 5 }` to include 1 through values below 5. Collection aggregates may accept only… */
export type LinearNumberComparatorInput = {
	/** Matches the given value. */
	eq?: number | null;
	/** Matches values greater than the given value. */
	gt?: number | null;
	/** Matches values greater than or equal to the given value. */
	gte?: number | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<number> | null;
	/** Matches values less than the given value. */
	lt?: number | null;
	/** Matches values less than or equal to the given value. */
	lte?: number | null;
	/** Excludes the given value. */
	neq?: number | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<number> | null;
};

/** Configuration for a private OAuth application owned by the current workspace and managed by your calling OAuth application. Provide its name, developer, and allowed redirect URIs. To receive webhooks, provide both a webhook URL and at least one resource type. Use an idempotencyKey when retrying… */
export type LinearOAuthApplicationCreateInput = {
	/** Description shown during authorization, up to 1,000 characters. */
	description?: string | null;
	/** Name of the developer or company that built the OAuth application. */
	developer: string;
	/** URL of the developer's website, homepage, or documentation. */
	developerUrl?: string | null;
	/** OAuth grant capabilities the app may use. authorization_code is required. Defaults to authorization_code. */
	grantTypes?: Array<LinearOAuthApplicationGrantType> | null;
	/** A nonempty retry key, up to 255 characters, scoped to the current workspace and managing OAuth application. Reusing it returns the existing unarchived application without changing its settings and without returning its secrets again. Keep the key stable when retrying an uncertain create result.… */
	idempotencyKey?: string | null;
	/** Linear upload URL for the application icon. Use fileUpload first; the image is resized and made public. */
	imageUrl?: string | null;
	/** Display name, from 2 to 80 characters. Must not contain a URL or the word Linear. */
	name: string;
	/** Allowed redirect URIs for OAuth authorization flows. */
	redirectUris: Array<string>;
	/** Whether token requests for the OAuth application, including refresh token requests, must include a DPoP proof. Defaults to false. */
	requireTokenBinding?: boolean | null;
	/** The event streams delivered to the application’s webhook endpoint. A nonempty list requires a webhook URL, and a supplied list replaces the previous selection. These subscriptions belong to the application; they are separate from webhooks you create manually with webhookCreate. */
	webhookResourceTypes?: Array<LinearWebhookResourceType> | null;
	/** The public HTTPS endpoint that receives this application’s signed webhook requests. A URL requires at least one webhookResourceTypes entry, and resource types require a configured URL. On update, the existing URL is used when this field is omitted. */
	webhookUrl?: string | null;
};

/** OAuth grant type supported by an OAuth application. */
export type LinearOAuthApplicationGrantType =
	| 'authorization_code'
	| 'client_credentials';

/** Changes to an application created by the calling OAuth application. Omitted properties remain unchanged; supplied redirectUris, grantTypes, and webhookResourceTypes replace their full lists. Enabling client_credentials or changing the webhook URL requires permission to manage the application’s… */
export type LinearOAuthApplicationUpdateInput = {
	/** Description shown during authorization, up to 1,000 characters. */
	description?: string | null;
	/** Name of the developer or company that built the OAuth application. */
	developer?: string | null;
	/** URL of the developer's website, homepage, or documentation. */
	developerUrl?: string | null;
	/** OAuth grant capabilities the app may use. authorization_code is required. Omit to keep the existing grant types. */
	grantTypes?: Array<LinearOAuthApplicationGrantType> | null;
	/** Linear upload URL for the application icon. Use fileUpload first; the image is resized and made public. */
	imageUrl?: string | null;
	/** Display name, from 2 to 80 characters. Must not contain a URL or the word Linear. */
	name?: string | null;
	/** Allowed redirect URIs for OAuth authorization flows. */
	redirectUris?: Array<string> | null;
	/** Whether token requests for the OAuth application, including refresh token requests, must include a DPoP proof. Access tokens issued before this is enabled are not affected. */
	requireTokenBinding?: boolean | null;
	/** Whether webhook delivery is enabled for this OAuth application. */
	webhookEnabled?: boolean | null;
	/** The event streams delivered to the application’s webhook endpoint. A nonempty list requires a webhook URL, and a supplied list replaces the previous selection. These subscriptions belong to the application; they are separate from webhooks you create manually with webhookCreate. */
	webhookResourceTypes?: Array<LinearWebhookResourceType> | null;
	/** The public HTTPS endpoint that receives this application’s signed webhook requests. A URL requires at least one webhookResourceTypes entry, and resource types require a configured URL. On update, the existing URL is used when this field is omitted. */
	webhookUrl?: string | null;
};

/** Workspace authentication restrictions and sign-in behavior. Use allowedAuthServices to limit login providers and the bypass setting to control whether administrators can use other providers. */
export type LinearOrganizationAuthSettingsInput = {
	/** The replacement list of authentication providers allowed for sign-in. An empty array allows all providers. Omit to keep the existing list; restricting providers requires the corresponding plan feature. */
	allowedAuthServices?: Array<string> | null;
	/** Whether to disable admin/owner auth service bypass. */
	disableAuthServiceBypass?: boolean | null;
	/** Whether to hide non-primary workspaces during signup for users with matching email domains. */
	hideNonPrimaryOrganizations?: boolean | null;
};

/** The email address, workspace role, and optional teams for an invitation. The default role is user. Guest invitations require at least one team, and Free workspaces only accept the admin role. */
export type LinearOrganizationInviteCreateInput = {
	/** The email of the invitee. */
	email: string;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** What user role the invite should grant. */
	role?: LinearUserRoleType | null;
	/** UUIDs of the teams the invitee will join when accepting. Required and nonempty for guest invitations. The selected teams must be accessible and available for invitation. */
	teamIds?: Array<string> | null;
};

/** Changes the team memberships granted when this invitation is accepted. */
export type LinearOrganizationInviteUpdateInput = {
	/** Replaces the team UUIDs the invitee will join on acceptance. */
	teamIds: Array<string>;
};

/** Filter public workspace quotas by key or scope. */
export type LinearOrganizationQuotaFilterInput = {
	/** Requires every listed filter to match. */
	and?: Array<LinearOrganizationQuotaFilterInput> | null;
	/** Matches the stable quota key. */
	key?: LinearStringComparatorInput | null;
	/** Requires at least one listed filter to match. */
	or?: Array<LinearOrganizationQuotaFilterInput> | null;
	/** Comparator for the quota scope: workspace, team, project, or initiative. */
	scope?: LinearStringComparatorInput | null;
};

/** Minimum workspace roles required for individual actions, such as inviting members or creating API keys. These settings control who can perform the actions; they do not change users’ assigned roles. */
export type LinearOrganizationSecuritySettingsInput = {
	/** The minimum role required to grant or revoke the workspace admin role. */
	adminManagementRole?: LinearUserRoleType | null;
	/** The minimum role required to manage agent guidance prompts and settings. */
	agentGuidanceRole?: LinearUserRoleType | null;
	/** The minimum role required to manage API settings. */
	apiSettingsRole?: LinearUserRoleType | null;
	/** The minimum role required to manage workspace loops. */
	automationManagementRole?: LinearUserRoleType | null;
	/** The minimum role required to import data. */
	importRole?: LinearUserRoleType | null;
	/** The minimum role required to install and connect new integrations. */
	integrationCreationRole?: LinearUserRoleType | null;
	/** The minimum role required to invite users. */
	invitationsRole?: LinearUserRoleType | null;
	/** The minimum role required to manage workspace labels. */
	labelManagementRole?: LinearUserRoleType | null;
	/** The minimum role required to create personal API keys. */
	personalApiKeysRole?: LinearUserRoleType | null;
	/** The minimum role required to pin views to workspace pages and to change the views pinned there. */
	pinnedViewManagementRole?: LinearUserRoleType | null;
	/** The minimum role required to create teams. */
	teamCreationRole?: LinearUserRoleType | null;
	/** The minimum role required to manage workspace templates. */
	templateManagementRole?: LinearUserRoleType | null;
	/** The minimum role required to create initiatives without a lead team or move initiatives between workspace and team scopes. */
	workspaceInitiativesRole?: LinearUserRoleType | null;
};

/** Input for starting a workspace trial on a specific plan. */
export type LinearOrganizationStartTrialInput = {
	/** The plan type to trial. */
	planType: string;
};

/** Changes to the workspace associated with your credentials. Omitted fields keep their current values. Most settings require workspace-settings permission, while update reminder schedules require schedule-management permission. */
export type LinearOrganizationUpdateInput = {
	/** Whether the workspace has enabled AI discussion summaries for issues. */
	aiDiscussionSummariesEnabled?: boolean | null;
	/** Whether the workspace has enabled resolved thread AI summaries. */
	aiThreadSummariesEnabled?: boolean | null;
	/** The allowed file MIME types or patterns, such as application/pdf or text/*. This replaces the workspace’s upload restriction list. Use null to remove the workspace-specific restriction; configuring restrictions requires the corresponding plan feature. */
	allowedFileUploadContentTypes?: Array<string> | null;
	/** The authentication settings for the workspace. */
	authSettings?: LinearOrganizationAuthSettingsInput | null;
	/** Default schedule for how often feed summaries are generated. */
	defaultFeedSummarySchedule?: LinearFeedSummarySchedule | null;
	/** The default home view for members of the workspace who have not chosen their own default. */
	defaultHomeView?: string | null;
	/** The id of the specific initiative, project, view, or dashboard used as the default home view. The type of entity is given by defaultHomeView. */
	defaultHomeViewTargetId?: string | null;
	/** Whether the workspace has enabled the feed feature. */
	feedEnabled?: boolean | null;
	/** The fiscal year’s first month, from 0 for January to 11 for December. */
	fiscalYearStartMonth?: number | null;
	/** How git branches are formatted. If null, default formatting will be used. */
	gitBranchFormat?: string | null;
	/** Whether issue descriptions should be included in Git integration linkback messages. */
	gitLinkbackDescriptionsEnabled?: boolean | null;
	/** Whether the Git integration linkback messages should be sent for private repositories. */
	gitLinkbackMessagesEnabled?: boolean | null;
	/** Whether the Git integration linkback messages should be sent for public repositories. */
	gitPublicLinkbackMessagesEnabled?: boolean | null;
	/** Whether HIPAA compliance is enabled for the workspace. */
	hipaaComplianceEnabled?: boolean | null;
	/** [ALPHA] Weeks between initiative update reminders, from 0 to 8. Null disables workspace reminders. */
	initiativeUpdateReminderFrequencyInWeeks?: number | null;
	/** [ALPHA] The day at which initiative updates are sent. */
	initiativeUpdateRemindersDay?: LinearDay | null;
	/** [ALPHA] The hour for initiative update reminders, from 0 to 23. */
	initiativeUpdateRemindersHour?: number | null;
	/** The logo URL of the workspace. */
	logoUrl?: string | null;
	/** The name of the workspace. */
	name?: string | null;
	/** Whether the workspace has opted for having to approve all OAuth applications for install. */
	oauthAppReview?: boolean | null;
	/** Weeks between project update reminders, from 0 to 8. Null disables workspace reminders. */
	projectUpdateReminderFrequencyInWeeks?: number | null;
	/** The day at which project updates are sent. */
	projectUpdateRemindersDay?: LinearDay | null;
	/** The hour for project update reminders, from 0 to 23. */
	projectUpdateRemindersHour?: number | null;
	/** How Linear suggests and links issues for pull requests that have none linked: 'off', 'suggest', or 'autoOnMerge'. */
	pullRequestIssueMode?: string | null;
	/** Whether the workspace generates AI Pull Request guides for new pull requests. */
	pullRequestTourEnabled?: boolean | null;
	/** Whether the workspace has opted for reduced customer support attachment information. */
	reducedPersonalInformation?: boolean | null;
	/** Whether agent invocation is restricted to full workspace members. */
	restrictAgentInvocationToMembers?: boolean | null;
	/** Whether initiatives are enabled for the workspace. The field keeps its legacy roadmap name, but controls access to initiative creation. */
	roadmapEnabled?: boolean | null;
	/** The security settings for the workspace. */
	securitySettings?: LinearOrganizationSecuritySettingsInput | null;
	/** The ID of the Slack integration to use for auto-creating project channels. */
	slackProjectChannelIntegrationId?: string | null;
	/** The prefix to use for auto-created Slack project channels (p-, proj-, or project-). */
	slackProjectChannelPrefix?: string | null;
	/** Whether the default prompt for copying an issue or opening it in a coding tool includes a suggested Git branch name. */
	suggestedBranchNameEnabled?: boolean | null;
	/** The URL key of the workspace. */
	urlKey?: string | null;
};

/** Customer owner sorting options. */
export type LinearOwnerSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Whether null values sort before or after non-null values. */
export type LinearPaginationNulls = 'first' | 'last';

/** The timestamp used to order a paginated list. Forward pagination returns the newest results first. */
export type LinearPaginationOrderBy = 'createdAt' | 'updatedAt';

/** Whether values sort in ascending or descending order. */
export type LinearPaginationSortOrder = 'Ascending' | 'Descending';

/** Channel preferences to change. Omitted channels retain their current settings. */
export type LinearPartialNotificationChannelPreferencesInput = {
	/** Whether notifications are currently enabled for desktop. */
	desktop?: boolean | null;
	/** Whether notifications are currently enabled for email. */
	email?: boolean | null;
	/** Whether notifications are currently enabled for mobile. */
	mobile?: boolean | null;
	/** Whether notifications are currently enabled for Slack. */
	slack?: boolean | null;
};

/** Different tabs available inside a release pipeline. */
export type LinearPipelineTab = 'releaseNotes' | 'releases';

/** Filters a related collection of projects. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearProjectCollectionFilterInput = {
	/** Conditions on the project’s associated teams that you can access. This can match any associated team, not just the lead team. */
	accessibleTeams?: LinearTeamCollectionFilterInput | null;
	/** [ALPHA] Comparator for the project activity type: buzzin, active, some, none */
	activityType?: LinearStringComparatorInput | null;
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearProjectCollectionFilterInput> | null;
	/** Comparator for the project cancelation date. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the project completion date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on milestones with at least one unarchived issue and no open, non-triage issues. Canceled and completed issues do not keep a milestone open. */
	completedProjectMilestones?: LinearProjectMilestoneCollectionFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the projects creator must satisfy. */
	creator?: LinearUserFilterInput | null;
	/** Comparator for the project's custom identifier. */
	customIdentifier?: LinearNullableStringComparatorInput | null;
	/** The number of distinct customers with unarchived needs associated with this project. Several needs from the same customer count once. */
	customerCount?: LinearNumberComparatorInput | null;
	/** The number of distinct customers with unarchived needs associated with this project and priority of at least 1. Several qualifying needs from one customer count once. */
	customerImportantCount?: LinearNumberComparatorInput | null;
	/** Filters that needs to be matched by all projects. */
	every?: LinearProjectFilterInput | null;
	/** Comparator for filtering projects which are blocked. */
	hasBlockedByRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects which are blocking. */
	hasBlockingRelations?: LinearRelationExistsComparatorInput | null;
	/** [Deprecated] Comparator for filtering projects which this is depended on by. */
	hasDependedOnByRelations?: LinearRelationExistsComparatorInput | null;
	/** [Deprecated]Comparator for filtering projects which this depends on. */
	hasDependsOnRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects with relations. */
	hasRelatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects with violated dependencies. */
	hasViolatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for the project health: onTrack, atRisk, offTrack */
	health?: LinearStringComparatorInput | null;
	/** The project’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate. */
	healthWithAge?: LinearStringComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearEntityIdentifierIDComparatorInput | null;
	/** Filters that the projects initiatives must satisfy. */
	initiatives?: LinearInitiativeCollectionFilterInput | null;
	/** Filters that the projects issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** Filters that project labels must satisfy. */
	labels?: LinearProjectLabelCollectionFilterInput | null;
	/** Filters that the last applied template must satisfy. */
	lastAppliedTemplate?: LinearNullableTemplateFilterInput | null;
	/** Filters that the projects lead must satisfy. */
	lead?: LinearNullableUserFilterInput | null;
	/** [ALPHA] Filters that the project's lead team must satisfy. */
	leadTeam?: LinearNullableTeamFilterInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Filters that the projects members must satisfy. */
	members?: LinearUserCollectionFilterInput | null;
	/** Comparator for the project name. */
	name?: LinearStringComparatorInput | null;
	/** Filters that the project's customer needs must satisfy. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Filters that the project's next milestone must satisfy. */
	nextProjectMilestone?: LinearProjectMilestoneFilterInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearProjectCollectionFilterInput> | null;
	/** The project priority: 0 for no priority, 1 for Urgent, 2 for High, 3 for Medium, or 4 for Low. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Filters that the project's milestones must satisfy. */
	projectMilestones?: LinearProjectMilestoneCollectionFilterInput | null;
	/** Conditions on updates published directly to this project. Use some to find a matching update or length to test whether updates exist. */
	projectUpdates?: LinearProjectUpdatesCollectionFilterInput | null;
	/** Filters that the projects roadmaps must satisfy. */
	roadmaps?: LinearRoadmapCollectionFilterInput | null;
	/** Comparator for the project's content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Comparator for the project slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Filters that needs to be matched by some projects. */
	some?: LinearProjectFilterInput | null;
	/** Comparator for the project start date. */
	startDate?: LinearNullableDateComparatorInput | null;
	/** Comparator for the project started date (when it was moved to an "In Progress" status). */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** [DEPRECATED] Comparator for the project state. */
	state?: LinearStringComparatorInput | null;
	/** Filters that the project status must satisfy. */
	status?: LinearProjectStatusFilterInput | null;
	/** Comparator for the project target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters projects by status, health, dates, people, teams, milestones, dependencies, or customer needs. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearProjectFilterInput = {
	/** Conditions on the project’s associated teams that you can access. This can match any associated team, not just the lead team. */
	accessibleTeams?: LinearTeamCollectionFilterInput | null;
	/** [ALPHA] Comparator for the project activity type: buzzin, active, some, none */
	activityType?: LinearStringComparatorInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearProjectFilterInput> | null;
	/** Comparator for the project cancelation date. */
	canceledAt?: LinearNullableDateComparatorInput | null;
	/** Comparator for the project completion date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Conditions on milestones with at least one unarchived issue and no open, non-triage issues. Canceled and completed issues do not keep a milestone open. */
	completedProjectMilestones?: LinearProjectMilestoneCollectionFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the projects creator must satisfy. */
	creator?: LinearUserFilterInput | null;
	/** Comparator for the project's custom identifier. */
	customIdentifier?: LinearNullableStringComparatorInput | null;
	/** The number of distinct customers with unarchived needs associated with this project. Several needs from the same customer count once. */
	customerCount?: LinearNumberComparatorInput | null;
	/** The number of distinct customers with unarchived needs associated with this project and priority of at least 1. Several qualifying needs from one customer count once. */
	customerImportantCount?: LinearNumberComparatorInput | null;
	/** Comparator for filtering projects which are blocked. */
	hasBlockedByRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects which are blocking. */
	hasBlockingRelations?: LinearRelationExistsComparatorInput | null;
	/** [Deprecated] Comparator for filtering projects which this is depended on by. */
	hasDependedOnByRelations?: LinearRelationExistsComparatorInput | null;
	/** [Deprecated]Comparator for filtering projects which this depends on. */
	hasDependsOnRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects with relations. */
	hasRelatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for filtering projects with violated dependencies. */
	hasViolatedRelations?: LinearRelationExistsComparatorInput | null;
	/** Comparator for the project health: onTrack, atRisk, offTrack */
	health?: LinearStringComparatorInput | null;
	/** The project’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate. */
	healthWithAge?: LinearStringComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearEntityIdentifierIDComparatorInput | null;
	/** Filters that the projects initiatives must satisfy. */
	initiatives?: LinearInitiativeCollectionFilterInput | null;
	/** Filters that the projects issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** Filters that project labels must satisfy. */
	labels?: LinearProjectLabelCollectionFilterInput | null;
	/** Filters that the last applied template must satisfy. */
	lastAppliedTemplate?: LinearNullableTemplateFilterInput | null;
	/** Filters that the projects lead must satisfy. */
	lead?: LinearNullableUserFilterInput | null;
	/** [ALPHA] Filters that the project's lead team must satisfy. */
	leadTeam?: LinearNullableTeamFilterInput | null;
	/** Filters that the projects members must satisfy. */
	members?: LinearUserCollectionFilterInput | null;
	/** Comparator for the project name. */
	name?: LinearStringComparatorInput | null;
	/** Filters that the project's customer needs must satisfy. */
	needs?: LinearCustomerNeedCollectionFilterInput | null;
	/** Filters that the project's next milestone must satisfy. */
	nextProjectMilestone?: LinearProjectMilestoneFilterInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearProjectFilterInput> | null;
	/** The project priority: 0 for no priority, 1 for Urgent, 2 for High, 3 for Medium, or 4 for Low. */
	priority?: LinearNullableNumberComparatorInput | null;
	/** Filters that the project's milestones must satisfy. */
	projectMilestones?: LinearProjectMilestoneCollectionFilterInput | null;
	/** Conditions on updates published directly to this project. Use some to find a matching update or length to test whether updates exist. */
	projectUpdates?: LinearProjectUpdatesCollectionFilterInput | null;
	/** Filters that the projects roadmaps must satisfy. */
	roadmaps?: LinearRoadmapCollectionFilterInput | null;
	/** Comparator for the project's content. */
	searchableContent?: LinearContentComparatorInput | null;
	/** Comparator for the project slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Comparator for the project start date. */
	startDate?: LinearNullableDateComparatorInput | null;
	/** Comparator for the project started date (when it was moved to an "In Progress" status). */
	startedAt?: LinearNullableDateComparatorInput | null;
	/** [DEPRECATED] Comparator for the project state. */
	state?: LinearStringComparatorInput | null;
	/** Filters that the project status must satisfy. */
	status?: LinearProjectStatusFilterInput | null;
	/** Comparator for the project target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters a related collection of project labels. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearProjectLabelCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearProjectLabelCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the project labels creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Filters that needs to be matched by all project labels. */
	every?: LinearProjectLabelFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for whether the label is a group label. */
	isGroup?: LinearBooleanComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the name. */
	name?: LinearStringComparatorInput | null;
	/** True matches an unset label list, which is different from an empty list. Use length: { eq: 0 } to find projects without labels. */
	null?: boolean | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearProjectLabelCollectionFilterInput> | null;
	/** Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself. */
	parent?: LinearProjectLabelFilterInput | null;
	/** Filters that needs to be matched by some project labels. */
	some?: LinearProjectLabelCollectionFilterInput | null;
	/** Filters that the project label's team must satisfy. Use `{ null: true }` to filter workspace-level labels. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** A project label or label group to create. Omit teamId for a workspace label, or supply a team UUID to limit the label to that team and its inherited copies. Use parentId to place a label in a group; a group’s children must share its scope. */
export type LinearProjectLabelCreateInput = {
	/** Hex color, such as #EB5757. Defaults to the parent group's color, or #4EA7FC without a parent. Null is not accepted. */
	color?: string | null;
	/** Description of the label’s purpose, up to 255 characters. */
	description?: string | null;
	/** How children of a label group can be applied to a project. singleSelect allows one child; multiSelect allows several. Omission or null uses single-select behavior. This setting applies to groups. */
	groupType?: LinearLabelGroupType | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Create a group to hold child labels. Groups cannot be applied directly. Defaults to false. */
	isGroup?: boolean | null;
	/** Label name, from 1 to 80 characters. Emoji are not allowed. */
	name: string;
	/** UUID of an existing label group. Groups cannot be nested inside other groups. */
	parentId?: string | null;
	/** Retirement time. Set to create a retired label; omit or pass null for an active label. */
	retiredAt?: string | null;
	/** The identifier of the team to scope the label to. If not given, the label is a workspace-level label available to all teams. */
	teamId?: string | null;
};

/** Filters project labels by name, creator, team, or parent label group. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearProjectLabelFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearProjectLabelFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the project labels creator must satisfy. */
	creator?: LinearNullableUserFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for whether the label is a group label. */
	isGroup?: LinearBooleanComparatorInput | null;
	/** Comparator for the name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearProjectLabelFilterInput> | null;
	/** Conditions on the label group containing this label. This filters group properties, such as its name, rather than the child label itself. */
	parent?: LinearProjectLabelFilterInput | null;
	/** Filters that the project label's team must satisfy. Use `{ null: true }` to filter workspace-level labels. */
	team?: LinearNullableTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for updating an existing project label. All fields are optional; only provided fields will be updated. */
export type LinearProjectLabelUpdateInput = {
	/** Hex color, such as #EB5757. Changing a group's color also updates children that shared its previous color. Null is not accepted. */
	color?: string | null;
	/** Description of the label’s purpose, up to 255 characters. Null clears the description. */
	description?: string | null;
	/** How children of this label group can be applied to a project: singleSelect allows one child and multiSelect allows several. Omit to keep the current setting; null uses single-select behavior. */
	groupType?: LinearLabelGroupType | null;
	/** Whether the label is a group of child labels. Changing this requires an unused label with no parent or children. Groups cannot be applied directly. */
	isGroup?: boolean | null;
	/** Label name, from 1 to 80 characters. Emoji and null are not accepted. */
	name?: string | null;
	/** UUID of an existing label group. Null removes the label from its group. Groups cannot be nested. */
	parentId?: string | null;
	/** Retirement time. Set to null to restore the label. Changing a group's retirement state also changes its children; a child cannot be restored while its group is retired. */
	retiredAt?: string | null;
};

/** Filters a related collection of project milestones. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearProjectMilestoneCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearProjectMilestoneCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all milestones. */
	every?: LinearProjectMilestoneFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the project milestone name. */
	name?: LinearNullableStringComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearProjectMilestoneCollectionFilterInput> | null;
	/** Filters that the project milestone's project must satisfy. */
	project?: LinearNullableProjectFilterInput | null;
	/** Filters that needs to be matched by some milestones. */
	some?: LinearProjectMilestoneFilterInput | null;
	/** Comparator for the project milestone target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The name and parent project for a new milestone, with optional description, target date, and ordering. The name must be unique among active milestones in that project. */
export type LinearProjectMilestoneCreateInput = {
	/** The description of the project milestone in markdown format. */
	description?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The name of the project milestone. */
	name: string;
	/** Related project for the project milestone. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	projectId: string;
	/** Manual position within the project; lower values appear first. Omit or use 0 to append the milestone. */
	sortOrder?: number | null;
	/** The planned completion date in YYYY-MM-DD format. */
	targetDate?: string | null;
};

/** Filters project milestones by name, target date, or project. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearProjectMilestoneFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearProjectMilestoneFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the project milestone name. */
	name?: LinearNullableStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearProjectMilestoneFilterInput> | null;
	/** Filters that the project milestone's project must satisfy. */
	project?: LinearNullableProjectFilterInput | null;
	/** Comparator for the project milestone target date. */
	targetDate?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Input for moving a project milestone to another project. */
export type LinearProjectMilestoneMoveInput = {
	/** Whether to add each milestone issue's team to the project. This is needed when there is a mismatch between a project's teams and the milestone's issues' teams. Either this or newIssueTeamId is required in that situation to resolve constraints. */
	addIssueTeamToProject?: boolean | null;
	/** The team id to move the attached issues to. This is needed when there is a mismatch between a project's teams and the milestone's issues' teams. Either this or addIssueTeamToProject is required in that situation to resolve constraints. */
	newIssueTeamId?: string | null;
	/** The identifier of the project to move the milestone to. */
	projectId: string;
	/** A list of issue id to team ids, used for undoing a previous milestone move where the specified issues were moved from the specified teams. */
	undoIssueTeamIds?: Array<LinearProjectMilestoneMoveIssueToTeamInput> | null;
	/** A mapping of project id to a previous set of team ids, used for undoing a previous milestone move where the specified teams were added to the project. */
	undoProjectTeamIds?: LinearProjectMilestoneMoveProjectTeamsInput | null;
};

/** Used for ProjectMilestoneMoveInput to describe a mapping between an issue and its team. */
export type LinearProjectMilestoneMoveIssueToTeamInput = {
	/** The identifier of the issue to restore to its previous team. Must match an issue in the milestone. */
	issueId: string;
	/** The team id in this relationship */
	teamId: string;
};

/** Used for ProjectMilestoneMoveInput to describe a snapshot of a project and its team ids */
export type LinearProjectMilestoneMoveProjectTeamsInput = {
	/** The project id */
	projectId: string;
	/** The team ids for the project */
	teamIds: Array<string>;
};

/** Changes to an existing milestone. Omit fields to keep their current values. A null targetDate clears the date, while an empty or null description leaves the existing description unchanged. */
export type LinearProjectMilestoneUpdateInput = {
	/** The replacement description in Markdown. An empty string or null leaves the description unchanged. */
	description?: string | null;
	/** The milestone name, unique among active milestones in the project. */
	name?: string | null;
	/** The destination project’s UUID or human-readable identifier, such as P-LIN-123. Changing it moves the milestone and clears references from issue drafts in the previous project. Omit to keep the milestone in its current project. */
	projectId?: string | null;
	/** Manual position within the project; lower values appear first. Colliding positions are adjusted automatically. */
	sortOrder?: number | null;
	/** The planned completion date in YYYY-MM-DD format. Null clears the target date. */
	targetDate?: string | null;
};

/** The two projects and anchor points for a new dependency. The projects must be different and editable. When an anchor type is milestone, provide the corresponding milestone UUID. */
export type LinearProjectRelationCreateInput = {
	/** Source endpoint: start, end, or milestone. Use projectMilestoneId for a milestone anchor. */
	anchorType: string;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The identifier of the project that is related to another project. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	projectId: string;
	/** UUID of the source milestone when anchorType is milestone. */
	projectMilestoneId?: string | null;
	/** Related endpoint: start, end, or milestone. Use relatedProjectMilestoneId for a milestone anchor. */
	relatedAnchorType: string;
	/** The identifier of the related project. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	relatedProjectId: string;
	/** UUID of the related milestone when relatedAnchorType is milestone. */
	relatedProjectMilestoneId?: string | null;
	/** The relation type. The supported value is dependency. */
	type: string;
};

/** Changes to an existing project dependency. Omitted fields keep their current values. The resulting projects and anchor points are validated together, so update a milestone reference when changing its anchor. */
export type LinearProjectRelationUpdateInput = {
	/** Source endpoint: start, end, or milestone. Use projectMilestoneId for a milestone anchor. */
	anchorType?: string | null;
	/** The identifier of the project that is related to another project. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	projectId?: string | null;
	/** UUID of the source milestone when anchorType is milestone. Null clears the milestone reference. */
	projectMilestoneId?: string | null;
	/** Related endpoint: start, end, or milestone. Use relatedProjectMilestoneId for a milestone anchor. */
	relatedAnchorType?: string | null;
	/** The identifier of the related project. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	relatedProjectId?: string | null;
	/** UUID of the related milestone when relatedAnchorType is milestone. Null clears the milestone reference. */
	relatedProjectMilestoneId?: string | null;
	/** The relation type. The supported value is dependency. */
	type?: string | null;
};

/** The name, color, lifecycle category, and position for a new project status. Use the category to define its lifecycle behavior and the name to describe the stage in your workflow. */
export type LinearProjectStatusCreateInput = {
	/** The UI color of the status as a HEX string. */
	color: string;
	/** Description of the status. */
	description?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Whether or not a project can be in this status indefinitely. */
	indefinite?: boolean | null;
	/** The name of the status. */
	name: string;
	/** Order within the status’s type group. Lower values appear first. */
	position: number;
	/** The lifecycle category: backlog, planned, started, completed, or canceled. The deprecated paused type cannot be created. */
	type: LinearProjectStatusType;
};

/** Filters project statuses by name, lifecycle type, team, or projects using the status. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearProjectStatusFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearProjectStatusFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the project status description. */
	description?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the project status name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearProjectStatusFilterInput> | null;
	/** Comparator for the project status position. */
	position?: LinearNumberComparatorInput | null;
	/** Filters that the project status projects must satisfy. */
	projects?: LinearProjectCollectionFilterInput | null;
	/** Filters that the project status's team must satisfy. Use `{ null: true }` to filter workspace-level statuses. */
	team?: LinearNullableTeamFilterInput | null;
	/** The lifecycle category: backlog, planned, started, paused, completed, or canceled. This is separate from the status name. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** A type of project status. */
export type LinearProjectStatusType =
	| 'backlog'
	| 'canceled'
	| 'completed'
	| 'paused'
	| 'planned'
	| 'started';

/** Changes to an existing project status. Omitted fields keep their current values. Changing a shared status affects how projects using it are presented and classified. */
export type LinearProjectStatusUpdateInput = {
	/** The UI color of the status as a HEX string. */
	color?: string | null;
	/** Description of the status. */
	description?: string | null;
	/** Whether or not a project can be in this status indefinitely. */
	indefinite?: boolean | null;
	/** The name of the status. */
	name?: string | null;
	/** Order within the status’s type group. Lower values appear first. */
	position?: number | null;
	/** The lifecycle category: backlog, planned, started, completed, or canceled. The deprecated paused type cannot be assigned. */
	type?: LinearProjectStatusType | null;
};

/** Different tabs available inside a project. */
export type LinearProjectTab =
	| 'customers'
	| 'documents'
	| 'issues'
	| 'loops'
	| 'updates';

/** The project, message, and optional health for a new status update. The current user becomes the author, and current project progress is captured automatically. Provide body when using the public API. */
export type LinearProjectUpdateCreateInput = {
	/** Update body in Markdown. Required when creating an update through the public API. */
	body?: string | null;
	/** The project health reported by this update: onTrack, atRisk, or offTrack. Defaults to onTrack when omitted; publishing the update refreshes the project’s overall health. */
	health?: LinearProjectUpdateHealthType | null;
	/** The identifier. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Whether the diff between the current update and the previous one should be hidden. */
	isDiffHidden?: boolean | null;
	/** The project to associate the project update with. Can be a UUID or project identifier (e.g., 'P-LIN-123'). */
	projectId: string;
};

/** Filters project updates by author, project, or reactions. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearProjectUpdateFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearProjectUpdateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearProjectUpdateFilterInput> | null;
	/** Filters that the project update project must satisfy. */
	project?: LinearProjectFilterInput | null;
	/** Filters that the project updates reactions must satisfy. */
	reactions?: LinearReactionCollectionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the project update creator must satisfy. */
	user?: LinearUserFilterInput | null;
};

/** The health type when the project update is created. */
export type LinearProjectUpdateHealthType = 'atRisk' | 'offTrack' | 'onTrack';

/** Changes to a published project update. Omitted fields keep their current values. Only the author or a user with permission to manage workspace entities can edit the update. */
export type LinearProjectUpdateUpdateInput = {
	/** Replacement update body in Markdown. Pass an empty string to clear it. */
	body?: string | null;
	/** The health of the project at the time of the update. */
	health?: LinearProjectUpdateHealthType | null;
};

/** Filters a related collection of project updates. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearProjectUpdatesCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearProjectUpdatesCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all updates. */
	every?: LinearProjectUpdatesFilterInput | null;
	/** Comparator for the project update health. */
	health?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearProjectUpdatesCollectionFilterInput> | null;
	/** Filters that needs to be matched by some updates. */
	some?: LinearProjectUpdatesFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters project updates by health, ID, or creation and update timestamps. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearProjectUpdatesFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearProjectUpdatesFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the project update health. */
	health?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearProjectUpdatesFilterInput> | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Identifies a pull or merge request whose closing or contributing issues should be included in the release. Supplying a reference asserts that it shipped; sync does not wait for the imported pull request’s merge status to catch up. */
export type LinearPullRequestReferenceInput = {
	/** The pull request number. */
	number: number;
	/** The name of the repository. */
	repositoryName: string;
	/** The owner of the repository (e.g., organization or user name). */
	repositoryOwner: string;
};

/** Conditions on a collection of reactions. Use some to require a matching item, every to check the whole collection, or length to check its size. Direct reaction fields act as some only when no and, or, some, every, or length clause is supplied. */
export type LinearReactionCollectionFilterInput = {
	/** Collection conditions that must all match. Different some branches can be satisfied by different reactions. */
	and?: Array<LinearReactionCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the custom Emoji record’s UUID. Standard Unicode emoji do not have a custom emoji ID. */
	customEmojiId?: LinearIDComparatorInput | null;
	/** Conditions on the normalized emoji name stored on the reaction, such as +1. Custom workspace emoji use their names. */
	emoji?: LinearStringComparatorInput | null;
	/** Requires at least one related reaction and requires every related reaction to match these conditions. Use length: { eq: 0 } to find an empty collection. */
	every?: LinearReactionFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the total number of related reactions, independent of some or every. Use eq: 0 to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Alternative collection conditions; at least one must match. Other collection clauses at this level still apply. An empty list adds no condition. */
	or?: Array<LinearReactionCollectionFilterInput> | null;
	/** Requires at least one related reaction to match these conditions. An empty collection does not match. */
	some?: LinearReactionFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The emoji and resource to react to as the current user. Supply exactly one target: an issue, comment, project update, or initiative update. Repeating the same emoji on the same resource returns your existing reaction. */
export type LinearReactionCreateInput = {
	/** UUID of the comment to react to. Supply exactly one target. */
	commentId?: string | null;
	/** A standard emoji name, alias, or Unicode emoji, or the name of a custom workspace emoji. Linear normalizes standard emoji to their canonical names; use the returned reaction.emoji when comparing stored reactions. */
	emoji: string;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** UUID of the initiative update to react to. Supply exactly one target. */
	initiativeUpdateId?: string | null;
	/** The issue to associate the reaction with. Can be a UUID or issue identifier (e.g., 'LIN-123'). */
	issueId?: string | null;
	/** UUID of the project update to react to. Supply exactly one target. */
	projectUpdateId?: string | null;
};

/** Conditions used to select reactions. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearReactionFilterInput = {
	/** Conditions that the reaction must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearReactionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the custom Emoji record’s UUID. Standard Unicode emoji do not have a custom emoji ID. */
	customEmojiId?: LinearIDComparatorInput | null;
	/** Conditions on the normalized emoji name stored on the reaction, such as +1. Custom workspace emoji use their names. */
	emoji?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Alternative conditions; the reaction must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearReactionFilterInput> | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Tests whether any related records exist. */
export type LinearRelationExistsComparatorInput = {
	/** True requires at least one related record; false requires none. */
	eq?: boolean | null;
	/** True requires no related records; false requires at least one. */
	neq?: boolean | null;
};

/** Filters a related collection of releases. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearReleaseCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearReleaseCollectionFilterInput> | null;
	/** Comparator for the release completion date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all releases. */
	every?: LinearReleaseFilterInput | null;
	/** Comparator for whether the release is covered by any (non-archived) release note. Filter with `{ eq: false }` to retrieve releases that do not yet have release notes attached. */
	hasReleaseNotes?: LinearBooleanComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearIDComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the release name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearReleaseCollectionFilterInput> | null;
	/** Filters that the release's pipeline must satisfy. */
	pipeline?: LinearReleasePipelineFilterInput | null;
	/** Filters that needs to be matched by some releases. */
	some?: LinearReleaseFilterInput | null;
	/** Filters that the release's stage must satisfy. */
	stage?: LinearReleaseStageFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Comparator for the release version. */
	version?: LinearStringComparatorInput | null;
};

/** Selects a release in a pipeline to complete. Supply version to select a specific release, or omit it to use the latest started release. You can also update its name, description, and attached content as part of completion. */
export type LinearReleaseCompleteInput = {
	/** The commit SHA to store when moving a release to completed. With a version, an existing SHA is preserved. Without a version, this SHA replaces the started release's SHA and is used to detect retries. */
	commitSha?: string | null;
	/** Optional release description to apply when completing the release. Pass null to clear it. */
	description?: string | null;
	/** Documents to attach to the completed release. Existing documents with the same title are updated. */
	documents?: Array<LinearReleaseDocumentInput> | null;
	/** External links to attach to the completed release. */
	links?: Array<LinearReleaseLinkInput> | null;
	/** Optional release name to apply when completing the release. */
	name?: string | null;
	/** The identifier of the pipeline to mark a release as completed. */
	pipelineId: string;
	/** Release notes covering the completed release. */
	releaseNotes?: LinearReleaseNoteInput | null;
	/** The version of the release to complete. If not provided, the latest started release will be completed. */
	version?: string | null;
};

/** Details for a new release in an existing pipeline. Provide its name and pipeline; if stageId is omitted, continuous pipelines use their first completed stage and scheduled pipelines use their first started stage. Version labels must be unique within the pipeline. */
export type LinearReleaseCreateInput = {
	/** The commit SHA associated with this release. */
	commitSha?: string | null;
	/** The actual completion time, for example when importing a release. Requires createdAt and must be in the past, on or after createdAt and any startedAt. Requires a completed stage. */
	completedAt?: string | null;
	/** The time at which the release was created (e.g. if importing from another system). Must be a time in the past. If none is provided, the backend will generate the time as now. */
	createdAt?: string | null;
	/** The description of the release. */
	description?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The name of the release. */
	name: string;
	/** UUID or slug of the pipeline that will own the release. */
	pipelineId: string;
	/** UUID of a stage in this pipeline. Defaults to its first completed stage for continuous pipelines or first started stage for scheduled pipelines. */
	stageId?: string | null;
	/** Planned start date in YYYY-MM-DD format. */
	startDate?: string | null;
	/** The actual start time, for example when importing a release. Requires createdAt and must be in the past, on or after createdAt. */
	startedAt?: string | null;
	/** Planned completion date in YYYY-MM-DD format. */
	targetDate?: string | null;
	/** The version label, such as v1.2.3. An active or archived release in the same pipeline cannot already use it. If a trashed release holds the version, that release is permanently deleted to free the label. */
	version?: string | null;
};

/** Diagnostic data captured during release sync, including inspected commits, discovered issue references, and pull request metadata. Stored on the release for debugging release association issues. */
export type LinearReleaseDebugSinkInput = {
	/** List of paths applied during commit scanning. */
	includePaths?: Array<string> | null;
	/** Regex used to filter commit subjects during scanning. */
	includeSubjects?: Array<string> | null;
	/** List of commit SHAs that were inspected. */
	inspectedShas: Array<string>;
	/** Custom regex used to extract issue identifiers from commit subjects. */
	issuePattern?: string | null;
	/** Map of issue identifiers to their source information. */
	issues:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
	/** Pull request debug information. */
	pullRequests: Array<LinearJsonValue>;
	/** Map of reverted issue identifiers to their source information. */
	revertedIssues?: LinearJsonValue | null;
};

/** A document to attach to the release. Existing documents on the release with the same title are updated in place. Bad rows (empty title, oversized title/body) are skipped with a warning rather than failing the release command. */
export type LinearReleaseDocumentInput = {
	/** The document body as markdown. */
	content: string;
	/** The title of the document. Used to match existing documents on the release for upsert. */
	title: string;
};

/** Filters releases by name, version, pipeline, stage, completion date, or release-note coverage. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearReleaseFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearReleaseFilterInput> | null;
	/** Comparator for the release completion date. */
	completedAt?: LinearNullableDateComparatorInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for whether the release is covered by any (non-archived) release note. Filter with `{ eq: false }` to retrieve releases that do not yet have release notes attached. */
	hasReleaseNotes?: LinearBooleanComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the release name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearReleaseFilterInput> | null;
	/** Filters that the release's pipeline must satisfy. */
	pipeline?: LinearReleasePipelineFilterInput | null;
	/** Filters that the release's stage must satisfy. */
	stage?: LinearReleaseStageFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Comparator for the release version. */
	version?: LinearStringComparatorInput | null;
};

/** An external link to attach to the release. */
export type LinearReleaseLinkInput = {
	/** Optional label for the link. If omitted, the API derives one from the URL. */
	label?: string | null;
	/** The URL of the link. */
	url: string;
};

/** The pipeline, covered releases, and optional written content for a new release note. Select releases with releaseIds or with both range endpoints. All selected releases must belong to the pipeline; scheduled pipelines require exactly one. */
export type LinearReleaseNoteCreateInput = {
	/** The release note body as markdown. */
	content?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Identifier of the release pipeline. */
	pipelineId: string;
	/** UUID of one range endpoint. With rangeToReleaseId, includes unarchived releases between both endpoints by completedAt, falling back to createdAt. */
	rangeFromReleaseId?: string | null;
	/** UUID of the other range endpoint, included in the range. Required with rangeFromReleaseId. */
	rangeToReleaseId?: string | null;
	/** Release UUIDs to include, all in this pipeline. Must contain at least one release. Cannot be combined with range endpoints. */
	releaseIds?: Array<string> | null;
	/** Custom title. Omit to use a title derived from the covered releases in the app. */
	title?: string | null;
};

/** Filters release notes by title, slug, pipeline, or covered releases. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearReleaseNoteFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearReleaseNoteFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearIDComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearReleaseNoteFilterInput> | null;
	/** Filters that the release note's pipeline must satisfy. */
	pipeline?: LinearReleasePipelineFilterInput | null;
	/** Filters that a release covered by the release note must satisfy. */
	release?: LinearReleaseFilterInput | null;
	/** Comparator for the release note slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Comparator for the release note title. */
	title?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Release notes to attach to the release. Upserts the existing release notes that cover only this release. Bad input (empty title, oversized title/body) is skipped with a warning rather than failing the release command. */
export type LinearReleaseNoteInput = {
	/** The release notes body as markdown. */
	content: string;
	/** Optional title. If omitted, the UI derives one from the release range. */
	title?: string | null;
};

/** Changes to a release note. Omitted fields keep their values. A supplied release selection replaces the previous selection; an empty content string clears the body, while null content leaves it unchanged. */
export type LinearReleaseNoteUpdateInput = {
	/** Replacement body in Markdown. Pass an empty string to clear it; null or omission leaves it unchanged. */
	content?: string | null;
	/** UUID of one replacement range endpoint. Pair with rangeToReleaseId; includes unarchived releases between both by completedAt, falling back to createdAt. */
	rangeFromReleaseId?: string | null;
	/** UUID of the other replacement range endpoint, included in the range. Required with rangeFromReleaseId. */
	rangeToReleaseId?: string | null;
	/** Replacement release UUIDs from the same pipeline. Must contain at least one release; scheduled pipelines require exactly one. Takes precedence over range endpoints. */
	releaseIds?: Array<string> | null;
	/** Custom title. Pass an empty string or null to restore the title derived from the covered releases in the app. */
	title?: string | null;
};

/** Filters pipelines related to a team. Use some or every to test pipeline properties, or length to test how many pipelines are associated. Combine separate tests as entries in and; at one level, and takes precedence over or, then length, then every, then some or direct properties. */
export type LinearReleasePipelineCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearReleasePipelineCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all release pipelines. */
	every?: LinearReleasePipelineFilterInput | null;
	/** Comparator for the identifier. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the pipeline production flag. */
	isProduction?: LinearBooleanComparatorInput | null;
	/** The number of pipelines associated with the team. Use { eq: 0 } for no pipelines. To combine this with other collection tests, place each test in a separate and entry. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the pipeline name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearReleasePipelineCollectionFilterInput> | null;
	/** Filters that needs to be matched by some release pipelines. */
	some?: LinearReleasePipelineFilterInput | null;
	/** Filters that the release pipeline's teams must satisfy. */
	teams?: LinearTeamCollectionFilterInput | null;
	/** Comparator for the pipeline type. */
	type?: LinearReleasePipelineTypeComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Settings for a new release pipeline. Provide a name and optionally associate teams or choose a scheduled workflow. The pipeline is created with default stages; continuous is the default workflow. */
export type LinearReleasePipelineCreateInput = {
	/** Whether to automatically generate a release note when a release is completed. Defaults to false. */
	autoGenerateReleaseNotesOnCompletion?: boolean | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Glob patterns that restrict synced commits to matching file paths. Omit or pass [] to include all paths. */
	includePathPatterns?: Array<string> | null;
	/** Whether this pipeline targets a production environment. Default to true. */
	isProduction?: boolean | null;
	/** The name of the pipeline. */
	name: string;
	/** Whether completing a scheduled release moves its open issues to the next release. Defaults to true. When false, open issues remain on the completed release. */
	rolloverIssuesOnCompletion?: boolean | null;
	/** URL slug. Defaults to the pipeline name converted to a slug. A suffix is added if the slug is already in use. */
	slugId?: string | null;
	/** The identifiers of the teams this pipeline is associated with. */
	teamIds?: Array<string> | null;
	/** Release workflow. Defaults to continuous; scheduled pipelines collect issues until explicitly completed. */
	type?: LinearReleasePipelineType | null;
};

/** Filters release pipelines by name, production status, pipeline type, or teams. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearReleasePipelineFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearReleasePipelineFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the pipeline production flag. */
	isProduction?: LinearBooleanComparatorInput | null;
	/** Comparator for the pipeline name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearReleasePipelineFilterInput> | null;
	/** Filters that the release pipeline's teams must satisfy. */
	teams?: LinearTeamCollectionFilterInput | null;
	/** Comparator for the pipeline type. */
	type?: LinearReleasePipelineTypeComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Release pipeline name sorting options. */
export type LinearReleasePipelineNameSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Release pipeline sorting options. */
export type LinearReleasePipelineSortInput = {
	/** Sort by release pipeline name. */
	name?: LinearReleasePipelineNameSortInput | null;
};

/** How a pipeline creates and manages releases. Continuous pipelines create completed releases and reuse matching version and commit SHA pairs on repeated syncs. Scheduled pipelines accumulate issues into a started release that is explicitly completed. */
export type LinearReleasePipelineType = 'continuous' | 'scheduled';

/** Comparator for release pipeline type. */
export type LinearReleasePipelineTypeComparatorInput = {
	/** Matches the given value. */
	eq?: LinearReleasePipelineType | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<LinearReleasePipelineType> | null;
	/** Excludes the given value. */
	neq?: LinearReleasePipelineType | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<LinearReleasePipelineType> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Changes to an existing release pipeline. Omitted fields keep their values. Team and path-pattern lists replace their current selections, while teams you cannot access are preserved. */
export type LinearReleasePipelineUpdateInput = {
	/** Whether to automatically generate a release note when a release is completed. */
	autoGenerateReleaseNotesOnCompletion?: boolean | null;
	/** Replaces the glob patterns used to filter synced commits by file path. Pass [] to include all paths. */
	includePathPatterns?: Array<string> | null;
	/** Whether this pipeline targets a production environment. */
	isProduction?: boolean | null;
	/** The name of the pipeline. */
	name?: string | null;
	/** Whether completing a scheduled release moves its open issues to the next release. When false, open issues remain on the completed release. */
	rolloverIssuesOnCompletion?: boolean | null;
	/** URL slug. A suffix is added if the slug is already in use. */
	slugId?: string | null;
	/** Replaces associated team UUIDs. Pass [] or null to remove accessible teams; private teams you cannot access are preserved. */
	teamIds?: Array<string> | null;
	/** The type of the pipeline. */
	type?: LinearReleasePipelineType | null;
};

/** Release sorting options. */
export type LinearReleaseSortInput = {
	/** Sort by release stage */
	stage?: LinearReleaseStageSortInput | null;
};

/** The stage name, display color, type, and position within a pipeline. Custom stages use the started type. Other types use the pipeline’s standard names and colors; only started stages can be frozen. */
export type LinearReleaseStageCreateInput = {
	/** The UI color of the stage as a HEX string. */
	color: string;
	/** Whether sync skips this stage when no version is supplied. Defaults to false. An explicit version can still target a release here. Only started stages can be frozen, and at least one must remain unfrozen. */
	frozen?: boolean | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The name of the stage. */
	name: string;
	/** The identifier of the pipeline this stage belongs to. */
	pipelineId: string;
	/** Position among stages in the pipeline, in ascending order. */
	position: number;
	/** The type of the stage. */
	type: LinearReleaseStageType;
};

/** Filters release stages by name or lifecycle type. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearReleaseStageFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearReleaseStageFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the identifier. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the stage name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearReleaseStageFilterInput> | null;
	/** Comparator for the stage type. */
	type?: LinearReleaseStageTypeComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Release stage sorting options. */
export type LinearReleaseStageSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** The type of a release stage, which determines the release's lifecycle state. Types include planned, started, completed, and canceled. Each pipeline must have at least one stage of each type, though only started stages may have multiple instances. */
export type LinearReleaseStageType =
	| 'canceled'
	| 'completed'
	| 'planned'
	| 'started';

/** Comparator for release stage type. */
export type LinearReleaseStageTypeComparatorInput = {
	/** Matches the given value. */
	eq?: LinearReleaseStageType | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<LinearReleaseStageType> | null;
	/** Excludes the given value. */
	neq?: LinearReleaseStageType | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<LinearReleaseStageType> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Changes to a started stage. Other stage types cannot be edited; omitted fields remain unchanged. */
export type LinearReleaseStageUpdateInput = {
	/** The UI color of the stage as a HEX string. */
	color?: string | null;
	/** Whether sync skips this stage when no version is supplied. An explicit version can still target a release here. At least one started stage must remain unfrozen. */
	frozen?: boolean | null;
	/** The name of the stage. */
	name?: string | null;
	/** Position among stages in the pipeline, in ascending order. */
	position?: number | null;
};

/** Release data to sync into a pipeline. Provide the pipeline identifier and commit SHA, then add issue or pull request references for work included in the release. Sync adds associations rather than replacing the existing issue list. */
export type LinearReleaseSyncInput = {
	/** The commit SHA associated with this release. */
	commitSha: string;
	/** Debug information for release creation diagnostics. */
	debugSink?: LinearReleaseDebugSinkInput | null;
	/** The description of the release. Pass null to clear an existing description. */
	description?: string | null;
	/** Documents to add or update, matched by title within the release. Existing documents not listed here are kept, and [] makes no changes. Invalid or oversized document entries can be skipped without failing the release sync. */
	documents?: Array<LinearReleaseDocumentInput> | null;
	/** Issues to add to the release, identified by their human-readable identifier and the commit where each reference was found. Missing or archived issues are skipped. Existing issue associations are kept, so an empty list does not clear the release. */
	issueReferences?: Array<LinearIssueReferenceInput> | null;
	/** External links to add or update, matched by URL. Existing links not listed here are kept, and [] makes no changes. Invalid links can be skipped without failing the release sync. */
	links?: Array<LinearReleaseLinkInput> | null;
	/** The name of the release. */
	name?: string | null;
	/** The identifier of the pipeline this release belongs to. */
	pipelineId: string;
	/** When true, an existing scheduled release keeps its stored commit SHA instead of taking this sync’s commit. Use this when syncing from a checkout behind the stored commit so the scan baseline does not move backwards. Has no effect on continuous pipelines. */
	preserveStoredCommitSha?: boolean | null;
	/** Pull or merge requests whose closing or contributing issues should be added to the release. Missing references are skipped. Supplying a reference indicates that the change shipped, even if its imported merge status has not updated yet. */
	pullRequestReferences?: Array<LinearPullRequestReferenceInput> | null;
	/** Release notes covering this release. Upserts the existing release notes that cover only this release. */
	releaseNotes?: LinearReleaseNoteInput | null;
	/** Information about the source repository. */
	repository?: LinearRepositoryDataInput | null;
	/** Issues to remove from the current release in a scheduled pipeline. Only existing release associations are removed; the issues themselves are kept. This field has no effect on continuous pipelines. */
	revertedIssueReferences?: Array<LinearIssueReferenceInput> | null;
	/** The release version. Continuous pipelines default to the first seven characters of commitSha; a repeated version must have the same full commit SHA. Scheduled pipelines target this version when supplied, or select an open release when omitted. */
	version?: string | null;
};

/** Selects a release by pipeline and optionally version. Without a version, the latest started release is used, or the planned release with the earliest target date when none is started. Supplied fields update that release; stage selects a stage by name. */
export type LinearReleaseUpdateByPipelineInput = {
	/** Optional release description to apply when updating the release. Pass null to clear it. */
	description?: string | null;
	/** Documents to attach to the updated release. Existing documents with the same title are updated. */
	documents?: Array<LinearReleaseDocumentInput> | null;
	/** External links to attach to the updated release. */
	links?: Array<LinearReleaseLinkInput> | null;
	/** Optional release name to apply when updating the release. */
	name?: string | null;
	/** The identifier of the pipeline. */
	pipelineId: string;
	/** Release notes covering the updated release. */
	releaseNotes?: LinearReleaseNoteInput | null;
	/** The stage name to set. First tries exact match, then falls back to case-insensitive matching with dashes/underscores treated as spaces. */
	stage?: string | null;
	/** The version of the release to update. If not provided, the latest started release is updated, or else the planned release with the earliest target date. */
	version?: string | null;
};

/** Changes to a release selected by its ID. Omitted fields keep their values, and the release cannot move to another pipeline. Changing stageId updates lifecycle timestamps and may trigger issue rollover when completing a scheduled release. Backdating startedAt or completedAt before createdAt also… */
export type LinearReleaseUpdateInput = {
	/** The commit SHA associated with this release. */
	commitSha?: string | null;
	/** Actual completion time, in the past. If earlier than startedAt and startedAt is omitted, also moves startedAt to this time. Cannot be cleared while the release is completed. */
	completedAt?: string | null;
	/** Release description. Pass null to clear it. */
	description?: string | null;
	/** The name of the release. */
	name?: string | null;
	/** UUID of a stage in this release's pipeline. Changing stages updates lifecycle dates and may roll open issues into the next release. */
	stageId?: string | null;
	/** Planned start date in YYYY-MM-DD format. Pass null to clear it. */
	startDate?: string | null;
	/** Actual start time, in the past. If later than completedAt and completedAt is omitted, also moves completedAt to this time. Supply both dates to require exact ordering. */
	startedAt?: string | null;
	/** Planned completion date in YYYY-MM-DD format. Pass null to clear it. */
	targetDate?: string | null;
	/** The stored trash flag. Set true only on an already archived release; null clears the flag but leaves the release archived. Use releaseDelete to move a release to the trash and releaseUnarchive to restore it. */
	trashed?: boolean | null;
	/** The release’s version label, unique within its pipeline. If another active or archived release uses the label, the request fails. A trashed release holding that label is permanently deleted to free it. */
	version?: string | null;
};

/** Metadata about the source code repository from which a release is being synced, including the hosting provider and repository coordinates. */
export type LinearRepositoryDataInput = {
	/** The name of the repository. */
	name: string;
	/** The owner of the repository (e.g., organization or user name). */
	owner: string;
	/** Repository host: github, gitlab, or bitbucket. */
	provider: string;
	/** The base URL of the repository on the hosting provider (e.g., 'https://github.com/linear/linear-app'). */
	url: string;
};

/** Customer revenue sorting options. */
export type LinearRevenueSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** Filters a related collection of legacy roadmaps. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearRoadmapCollectionFilterInput = {
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearRoadmapCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the roadmap creator must satisfy. */
	creator?: LinearUserFilterInput | null;
	/** Filters that needs to be matched by all roadmaps. */
	every?: LinearRoadmapFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the roadmap name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearRoadmapCollectionFilterInput> | null;
	/** Comparator for the roadmap slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Filters that needs to be matched by some roadmaps. */
	some?: LinearRoadmapFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Filters legacy roadmaps by name, slug, or creator. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearRoadmapFilterInput = {
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearRoadmapFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that the roadmap creator must satisfy. */
	creator?: LinearUserFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the roadmap name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearRoadmapFilterInput> | null;
	/** Comparator for the roadmap slug ID. */
	slugId?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Which day count to use for SLA calculations. */
export type LinearSLADayCountType = 'all' | 'onlyBusinessDays';

/** Additional conditions for each resource type in a semantic search. Each filter applies only to results of its own type; setting an issue filter does not exclude projects or documents. Use the types argument to restrict which resource types are searched. */
export type LinearSemanticSearchFiltersInput = {
	/** Filters applied to documents. */
	documents?: LinearDocumentFilterInput | null;
	/** Filters applied to initiatives. */
	initiatives?: LinearInitiativeFilterInput | null;
	/** Filters applied to issues. */
	issues?: LinearIssueFilterInput | null;
	/** Filters applied to projects. */
	projects?: LinearProjectFilterInput | null;
};

/** The type of the semantic search result. */
export type LinearSemanticSearchResultType =
	| 'document'
	| 'initiative'
	| 'issue'
	| 'project';

/** Customer size sorting options. */
export type LinearSizeSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** An issue's SLA risk or outcome. Canceled issues and issues without an SLA have no status. */
export type LinearSlaStatus =
	| 'Breached'
	| 'Completed'
	| 'Failed'
	| 'HighRisk'
	| 'LowRisk'
	| 'MediumRisk';

/** Conditions on an issue’s SLA state, such as whether it is at risk or has breached. Use the SlaStatus values rather than comparing the display text. */
export type LinearSlaStatusComparatorInput = {
	/** Matches the given value. */
	eq?: LinearSlaStatus | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<LinearSlaStatus> | null;
	/** Excludes the given value. */
	neq?: LinearSlaStatus | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<LinearSlaStatus> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Filters how an issue was created. Match an integration or intake service through `subType`, or a creating workflow through `workflowDefinitionId`. Supplied conditions are combined with AND. The `null` condition tests for an external integration or intake source, so API-created and… */
export type LinearSourceMetadataComparatorInput = {
	/** Null constraint. When true, matches issues without an external source: issues with no source metadata and issues created through the API, an OAuth application, or a loop. When false, matches issues created by an integration or an intake source such as email. */
	null?: boolean | null;
	/** Filters the integration or intake service that created the issue, using its service identifier, such as `github` or `email`. */
	subType?: LinearSubTypeComparatorInput | null;
	/** Filters the workflow definition that created the issue. Use its UUID; this does not match workflows that only modified the issue later. */
	workflowDefinitionId?: LinearWorkflowDefinitionIdComparatorInput | null;
};

/** Filters an attachment's source using literal string comparisons. Matches its stored source type and, for API queries, the linked URL's domain or hostname. For example, a domain filter can match links even when no integration source type is stored. Matching is case-sensitive unless the operator… */
export type LinearSourceTypeComparatorInput = {
	/** Matches strings containing this text. Case-sensitive. */
	contains?: string | null;
	/** Matches strings containing this text, ignoring case. */
	containsIgnoreCase?: string | null;
	/** Matches strings containing this text, ignoring case and accents. */
	containsIgnoreCaseAndAccent?: string | null;
	/** Matches strings ending with this text. Case-sensitive. */
	endsWith?: string | null;
	/** Matches the given value. */
	eq?: string | null;
	/** Matches the full string, ignoring case. */
	eqIgnoreCase?: string | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes the full string, ignoring case. */
	neqIgnoreCase?: string | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Excludes strings containing this text. Case-sensitive. */
	notContains?: string | null;
	/** Excludes strings containing this text, ignoring case. */
	notContainsIgnoreCase?: string | null;
	/** Excludes strings ending with this text. Case-sensitive. */
	notEndsWith?: string | null;
	/** Excludes strings starting with this text. Case-sensitive. */
	notStartsWith?: string | null;
	/** Matches strings starting with this text, with case preserved. */
	startsWith?: string | null;
	/** Matches strings starting with this text, ignoring case. */
	startsWithIgnoreCase?: string | null;
};

/** Filters an array of strings by its length and contents. Combine `length` with either `some` or `every`; those two cannot be used together. Use `{ length: { eq: 0 } }` to find empty or missing arrays. See `StringItemComparator` for the set-based behavior of `in` and `nin`. */
export type LinearStringArrayComparatorInput = {
	/** Applies each string condition to every item. For example, `{ startsWith: "ENG" }` requires a nonempty array whose items all start with `ENG`. The `in` and `nin` operators compare whole sets of values. Cannot be combined with `some`. */
	every?: LinearStringItemComparatorInput | null;
	/** Compares the number of items using nonnegative integers. Empty and missing arrays both have length zero. This condition must match alongside any `some` or `every` condition. */
	length?: LinearNumberComparatorInput | null;
	/** Requires a matching item for each supplied string condition; different items may satisfy different conditions. For example, `{ eq: "ENG" }` requires an item equal to `ENG`. Use `nin` to exclude arrays containing any value from a list. Cannot be combined with `every`. */
	some?: LinearStringItemComparatorInput | null;
};

/** Compares text literally, with all supplied conditions combined with AND. Matching is case-sensitive unless the operator says otherwise; `%` and `_` are ordinary characters, not wildcards. Use `eq` to match a full string or `containsIgnoreCase` to find text anywhere in it. Prefix, suffix,… */
export type LinearStringComparatorInput = {
	/** Matches strings containing this text. Case-sensitive. */
	contains?: string | null;
	/** Matches strings containing this text, ignoring case. */
	containsIgnoreCase?: string | null;
	/** Matches strings containing this text, ignoring case and accents. */
	containsIgnoreCaseAndAccent?: string | null;
	/** Matches strings ending with this text. Case-sensitive. */
	endsWith?: string | null;
	/** Matches the given value. */
	eq?: string | null;
	/** Matches the full string, ignoring case. */
	eqIgnoreCase?: string | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes the full string, ignoring case. */
	neqIgnoreCase?: string | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Excludes strings containing this text. Case-sensitive. */
	notContains?: string | null;
	/** Excludes strings containing this text, ignoring case. */
	notContainsIgnoreCase?: string | null;
	/** Excludes strings ending with this text. Case-sensitive. */
	notEndsWith?: string | null;
	/** Excludes strings starting with this text. Case-sensitive. */
	notStartsWith?: string | null;
	/** Matches strings starting with this text, with case preserved. */
	startsWith?: string | null;
	/** Matches strings starting with this text, ignoring case. */
	startsWithIgnoreCase?: string | null;
};

/** String conditions for array items. All conditions must pass, but `some` can match a different item for each. `some.in` tests overlap and `some.nin` requires none; `every.in` compares sets, ignoring order and duplicates, and `every.nin` rejects that set. Empty `in` or `nin` lists match nothing.… */
export type LinearStringItemComparatorInput = {
	/** Matches strings containing this text. Case-sensitive. */
	contains?: string | null;
	/** Matches strings containing this text, ignoring case. */
	containsIgnoreCase?: string | null;
	/** Matches strings containing this text, ignoring case and accents. */
	containsIgnoreCaseAndAccent?: string | null;
	/** Matches strings ending with this text. Case-sensitive. */
	endsWith?: string | null;
	/** Matches the given value. */
	eq?: string | null;
	/** Matches the full string, ignoring case. */
	eqIgnoreCase?: string | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes the full string, ignoring case. */
	neqIgnoreCase?: string | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Excludes strings containing this text. Case-sensitive. */
	notContains?: string | null;
	/** Excludes strings containing this text, ignoring case. */
	notContainsIgnoreCase?: string | null;
	/** Excludes strings ending with this text. Case-sensitive. */
	notEndsWith?: string | null;
	/** Excludes strings starting with this text. Case-sensitive. */
	notStartsWith?: string | null;
	/** Matches strings starting with this text, with case preserved. */
	startsWith?: string | null;
	/** Matches strings starting with this text, ignoring case. */
	startsWithIgnoreCase?: string | null;
};

/** Compares the integration or intake source recorded on an issue, such as `github`, `slack`, or `email`. Values are service identifiers, not display names. Use `{ null: true }` to find issues without an integration or intake subtype. */
export type LinearSubTypeComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** Filters a related collection of teams. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearTeamCollectionFilterInput = {
	/** Filters that the team's ancestors must satisfy. */
	ancestors?: LinearTeamCollectionFilterInput | null;
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearTeamCollectionFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters that needs to be matched by all teams. */
	every?: LinearTeamFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearTeamCollectionFilterInput> | null;
	/** Conditions on a team’s immediate parent. Use { null: true } to require a top-level team. */
	parent?: LinearNullableTeamFilterInput | null;
	/** Filters that needs to be matched by some teams. */
	some?: LinearTeamFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The name and initial settings for a new team. Omitted settings use the team defaults. When teamCreate copies settings from another team, the copied settings replace the corresponding input values, except an explicit private value. The current user becomes a member and, for private teams or plans… */
export type LinearTeamCreateInput = {
	/** Months after which closed issues are automatically archived: 1, 3, 6, 9, or 12. */
	autoArchivePeriod?: number | null;
	/** Months of inactivity before issues are automatically closed: 1, 3, 6, 9, or 12. Null disables automatic closing. */
	autoClosePeriod?: number | null;
	/** The canceled workflow state which auto closed issues will be set to. */
	autoCloseStateId?: string | null;
	/** The color of the team. */
	color?: string | null;
	/** The number of weeks between cycles, from 0 to 3. A value of 0 creates consecutive cycles and is the standard default. */
	cycleCooldownTime?: number | null;
	/** The cycle length in weeks, from 1 to 8. The standard default is 2 weeks; copying another team’s settings can supply a different value. */
	cycleDuration?: number | null;
	/** Whether completing an issue automatically adds it to the current cycle. */
	cycleIssueAutoAssignCompleted?: boolean | null;
	/** Whether starting an issue automatically adds it to the current cycle. */
	cycleIssueAutoAssignStarted?: boolean | null;
	/** Only allow issues with cycles in Active Issues. */
	cycleLockToActive?: boolean | null;
	/** The weekday on which cycles start, from 0 for Sunday to 6 for Saturday. The standard default is 1, Monday. Cycle boundaries use the team’s timezone. */
	cycleStartDay?: number | null;
	/** Whether the team uses cycles. */
	cyclesEnabled?: boolean | null;
	/** The estimate used in progress calculations for an issue without an explicit estimate: 0 or 1. The standard default is 1. This does not assign an estimate to the issue itself. */
	defaultIssueEstimate?: number | null;
	/** The identifier of the default project template of this team. */
	defaultProjectTemplateId?: string | null;
	/** The identifier of the default template for members of this team. */
	defaultTemplateForMembersId?: string | null;
	/** The identifier of the default template for non-members of this team. */
	defaultTemplateForNonMembersId?: string | null;
	/** The description of the team. */
	description?: string | null;
	/** Whether to group recent issue history entries. */
	groupIssueHistory?: boolean | null;
	/** The icon of the team. */
	icon?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Whether the team should inherit estimation settings from its parent. Only applies to sub-teams. */
	inheritIssueEstimation?: boolean | null;
	/** Whether initiatives are shown in the team's sidebar. */
	initiativesEnabled?: boolean | null;
	/** Whether to allow zeros in issues estimates. */
	issueEstimationAllowZero?: boolean | null;
	/** Whether to add additional points to the estimate scale. */
	issueEstimationExtended?: boolean | null;
	/** The issue estimation type to use. Must be one of "notUsed", "exponential", "fibonacci", "linear", "tShirt". */
	issueEstimationType?: string | null;
	/** Whether issue sharing is enabled for this team. */
	issueSharingEnabled?: boolean | null;
	/** The prefix for issue identifiers, such as ENG in ENG-123. Generated from the team name if omitted. */
	key?: string | null;
	/** The name of the team. */
	name: string;
	/** The parent team ID. */
	parentId?: string | null;
	/** Whether an issue needs to have a priority set before leaving triage. */
	requirePriorityToLeaveTriage?: boolean | null;
	/** Where an issue is placed after a status change: first, last, or noAction to keep its position. */
	setIssueSortOrderOnStateChange?: string | null;
	/** The IANA time zone used for team schedules, such as Europe/Helsinki. The standard default is America/Los_Angeles; copied settings can supply another zone. */
	timezone?: string | null;
	/** Whether triage mode is enabled for the team. */
	triageEnabled?: boolean | null;
	/** Number of future cycles to keep scheduled: 1, 2, 3, 4, 6, 8, 10, 12, or 15. */
	upcomingCycleCount?: number | null;
};

/** Filters teams by name, key, visibility, retirement, people, hierarchy, issues, or release pipelines. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearTeamFilterInput = {
	/** Conditions on the parent team and all teams above it in the hierarchy. The team itself is excluded. */
	ancestors?: LinearTeamCollectionFilterInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearTeamFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the team description. */
	description?: LinearNullableStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Filters that the team's issues must satisfy. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** The team key used as the prefix of its issue identifiers, such as ENG in ENG-123. */
	key?: LinearStringComparatorInput | null;
	/** Filters that the team's members must satisfy. */
	members?: LinearUserCollectionFilterInput | null;
	/** Comparator for the team name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearTeamFilterInput> | null;
	/** Conditions on users who own this team. Team ownership is separate from the workspace owner role. */
	owners?: LinearUserCollectionFilterInput | null;
	/** Conditions on the immediate parent team. Use { null: true } to find top-level teams. */
	parent?: LinearNullableTeamFilterInput | null;
	/** [DEPRECATED] Comparator for the team privacy. */
	private?: LinearBooleanComparatorInput | null;
	/** Conditions on release pipelines associated with the team. To combine tests, put each in a separate and entry: at one level, and takes precedence over or, then length, then every, then some or direct properties. */
	releasePipelines?: LinearReleasePipelineCollectionFilterInput | null;
	/** Filters that the private team forming this team's visibility boundary must satisfy. Only relevant for non-public teams. */
	restrictedBy?: LinearNullableTeamFilterInput | null;
	/** The time the team was retired. Use { null: true } for teams that are not retired; retirement is separate from archiving for deletion. */
	retiredAt?: LinearNullableDateComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
	/** Filters that the team's members must satisfy. Alias of `members` matching the filter shape produced by the app; prefer `members`. */
	users?: LinearUserCollectionFilterInput | null;
	/** Comparator for the team visibility. */
	visibility?: LinearTeamVisibilityComparatorInput | null;
};

/** The user and team to connect with a new membership. The team must be active and the user must not already be a member. Regular workspace members also join ancestor teams; guest and application-user memberships do not propagate. */
export type LinearTeamMembershipCreateInput = {
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The team’s position in this user’s team list. Lower values appear first. */
	sortOrder?: number | null;
	/** The identifier of the team associated with the membership. */
	teamId: string;
	/** The identifier of the user associated with the membership. */
	userId: string;
};

/** Changes to a membership’s personal team ordering. This input does not change the user, team, or ownership role; omit sortOrder to leave the position unchanged. */
export type LinearTeamMembershipUpdateInput = {
	/** The team’s position in this user’s team list. Lower values appear first. */
	sortOrder?: number | null;
};

/** All possible roles within a team in terms of access to team settings and operations. */
export type LinearTeamRoleType = 'member' | 'owner';

/** Minimum team roles required for specific actions. Omitted permissions retain their current settings. */
export type LinearTeamSecuritySettingsInput = {
	/** The minimum team role required to manage agent skills in the team. */
	agentSkillsManagement?: LinearTeamRoleType | null;
	/** The minimum team role required to manage loops in the team. */
	automationManagement?: LinearTeamRoleType | null;
	/** The minimum team role required to share issues with non-team-members. */
	issueSharing?: LinearTeamRoleType | null;
	/** The minimum team role required to manage labels in the team. */
	labelManagement?: LinearTeamRoleType | null;
	/** The minimum team role required to manage full workspace members (non-guests) in the team. */
	memberManagement?: LinearTeamRoleType | null;
	/** The minimum team role required to pin views to the team's pages and to change the views pinned there. */
	pinnedViewManagement?: LinearTeamRoleType | null;
	/** The minimum team role required to manage team settings. */
	teamManagement?: LinearTeamRoleType | null;
	/** The minimum team role required to manage templates in the team. */
	templateManagement?: LinearTeamRoleType | null;
};

/** Changes to a team’s identity, workflow, or settings. Omitted fields keep their current values. Permissions are checked for the settings being changed, and some settings require workspace-level administration. */
export type LinearTeamUpdateInput = {
	/** Whether to enable AI discussion summaries for issues. */
	aiDiscussionSummariesEnabled?: boolean | null;
	/** Whether to enable resolved thread AI summaries. */
	aiThreadSummariesEnabled?: boolean | null;
	/** Whether all members in the workspace can join the team. Only used for public teams. */
	allMembersCanJoin?: boolean | null;
	/** Months after which closed issues are automatically archived: 1, 3, 6, 9, or 12. */
	autoArchivePeriod?: number | null;
	/** Whether to automatically close all sub-issues when a parent issue in this team is closed. */
	autoCloseChildIssues?: boolean | null;
	/** Whether to automatically close a parent issue in this team if all its sub-issues are closed. */
	autoCloseParentIssues?: boolean | null;
	/** Months of inactivity before issues are automatically closed: 1, 3, 6, 9, or 12. Null disables automatic closing. */
	autoClosePeriod?: number | null;
	/** The canceled workflow state which auto closed issues will be set to. */
	autoCloseStateId?: string | null;
	/** The color of the team. */
	color?: string | null;
	/** Weeks between cycles, from 0 to 3. Use 0 for consecutive cycles. */
	cycleCooldownTime?: number | null;
	/** Cycle length in weeks, from 1 to 8. */
	cycleDuration?: number | null;
	/** The time at which to begin cycles. */
	cycleEnabledStartDate?: string | null;
	/** Whether completing an issue automatically adds it to the current cycle. */
	cycleIssueAutoAssignCompleted?: boolean | null;
	/** Whether starting an issue automatically adds it to the current cycle. */
	cycleIssueAutoAssignStarted?: boolean | null;
	/** Only allow issues with cycles in Active Issues. */
	cycleLockToActive?: boolean | null;
	/** The day cycles start: 0 for Sunday through 6 for Saturday. */
	cycleStartDay?: number | null;
	/** Whether the team uses cycles. */
	cyclesEnabled?: boolean | null;
	/** The estimate used in progress calculations for an issue without an explicit estimate: 0 or 1. This changes its contribution to estimated scope, without assigning an estimate to the issue itself. */
	defaultIssueEstimate?: number | null;
	/** The issue status UUID used for new issues created by team members. It must belong to the team. */
	defaultIssueStateId?: string | null;
	/** The identifier of the default project template of this team. */
	defaultProjectTemplateId?: string | null;
	/** The identifier of the default template for members of this team. */
	defaultTemplateForMembersId?: string | null;
	/** The identifier of the default template for non-members of this team. */
	defaultTemplateForNonMembersId?: string | null;
	/** The description of the team. */
	description?: string | null;
	/** Whether to group recent issue history entries. */
	groupIssueHistory?: boolean | null;
	/** The icon of the team. */
	icon?: string | null;
	/** Whether the team should inherit estimation settings from its parent. Only applies to sub-teams. */
	inheritIssueEstimation?: boolean | null;
	/** Whether initiatives are shown in the team's sidebar. */
	initiativesEnabled?: boolean | null;
	/** Whether to allow zeros in issues estimates. */
	issueEstimationAllowZero?: boolean | null;
	/** Whether to add additional points to the estimate scale. */
	issueEstimationExtended?: boolean | null;
	/** The issue estimation type to use. Must be one of "notUsed", "exponential", "fibonacci", "linear", "tShirt". */
	issueEstimationType?: string | null;
	/** Whether issue sharing is enabled for this team. */
	issueSharingEnabled?: boolean | null;
	/** Whether new users should join this team by default. Mutation restricted to workspace admins or owners! */
	joinByDefault?: boolean | null;
	/** The prefix for issue identifiers, such as ENG in ENG-123. */
	key?: string | null;
	/** The name of the team. */
	name?: string | null;
	/** The parent team ID. */
	parentId?: string | null;
	/** Whether the team is private or not. */
	private?: boolean | null;
	/** Whether an issue needs to have a priority set before leaving triage. */
	requirePriorityToLeaveTriage?: boolean | null;
	/** Set a timestamp to retire the team, or null to restore it. Retired teams retain their data but do not accept new issues or members. Send this field separately from other changes. Through the public API, move or retire active sub-teams before retiring their parent. You must have permission to… */
	retiredAt?: string | null;
	/** The SCIM group name for the team. */
	scimGroupName?: string | null;
	/** Whether the team is managed by SCIM integration. Mutation restricted to workspace admins or owners and only unsetting is allowed! */
	scimManaged?: boolean | null;
	/** The security settings for the team. */
	securitySettings?: LinearTeamSecuritySettingsInput | null;
	/** Where an issue is placed after a status change: first, last, or noAction to keep its position. */
	setIssueSortOrderOnStateChange?: string | null;
	/** Whether to send new issue comment notifications to Slack. */
	slackIssueComments?: boolean | null;
	/** Whether to send issue status update notifications to Slack. */
	slackIssueStatuses?: boolean | null;
	/** Whether to send new issue notifications to Slack. */
	slackNewIssue?: boolean | null;
	/** The IANA time zone for team schedules, such as Europe/Helsinki. */
	timezone?: string | null;
	/** Whether triage mode is enabled for the team. */
	triageEnabled?: boolean | null;
	/** Number of future cycles to keep scheduled: 1, 2, 3, 4, 6, 8, 10, 12, or 15. */
	upcomingCycleCount?: number | null;
};

/** The visibility of a team. A team can be public, private, or restricted within an enclosing private-team boundary. */
export type LinearTeamVisibility = 'private' | 'public' | 'restricted';

/** Filters teams by visibility: `public` teams have no private-team boundary, `restricted` teams inherit one from a parent, and `private` teams define their own. All supplied conditions must match. Filtering does not grant access to teams you cannot view. */
export type LinearTeamVisibilityComparatorInput = {
	/** Matches teams with this visibility. */
	eq?: LinearTeamVisibility | null;
	/** Matches any visibility in the list. An empty list matches no teams. */
	in?: Array<LinearTeamVisibility> | null;
	/** Excludes teams with this visibility. */
	neq?: LinearTeamVisibility | null;
	/** Excludes every visibility in the list. An empty list adds no restriction. */
	nin?: Array<LinearTeamVisibility> | null;
};

/** The name, type, and configuration for a new template. Omit teamId to make it available across the workspace, or choose a team for a team template. Release-note templates instead require a release pipeline and are limited to one per pipeline. */
export type LinearTemplateCreateInput = {
	/** Icon color as a hexadecimal CSS color, such as #5E6AD2. */
	color?: string | null;
	/** Description of when to use the template. The content it applies belongs in templateData. */
	description?: string | null;
	/** Emoji or decorative icon identifier for the template. */
	icon?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The template name. */
	name: string;
	/** The identifier of the release pipeline this template is bound to. Required when the template type is 'releaseNote' and rejected otherwise. Each pipeline can have at most one release note template. */
	pipelineId?: string | null;
	/** Position in the template list. Lower values appear first. */
	sortOrder?: number | null;
	/** UUID of the team that owns the template. Omit for a workspace template. Release-note templates use pipelineId instead and cannot belong to a team. */
	teamId?: string | null;
	/** The defaults for the selected type, supplied as a JSON object or a JSON-encoded string. For an issue template, fields can include title, description in Markdown, priority, labelIds, and children. Linear validates and normalizes the data for the template type. */
	templateData:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
	/** The template type: issue, document, project, recurringIssue, releaseNote, or loop. The configuration in templateData must match the type. Loop templates require the feature to be available in the workspace. */
	type: string;
};

/** Conditions used to select templates. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearTemplateFilterInput = {
	/** Conditions that the template must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearTemplateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on the UUID of the template inherited from a parent team. This matches the immediate source template. */
	inheritedFromId?: LinearIDComparatorInput | null;
	/** Conditions on the template’s name, not the titles of resources created from it. */
	name?: LinearStringComparatorInput | null;
	/** Alternative conditions; the template must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearTemplateFilterInput> | null;
	/** Conditions on the team that owns the template. Use null: true for templates without a team, including workspace and pipeline-scoped release-note templates. */
	team?: LinearNullableTeamFilterInput | null;
	/** Conditions on the template’s type, such as issue, project, or document. This selects what the template creates, not the scope where the template is available. */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The changes to a template’s metadata, scope, or saved defaults. Omitted fields keep their values, but templateData replaces the whole configuration when supplied. The template’s type cannot be changed through this input. */
export type LinearTemplateUpdateInput = {
	/** Icon color as a hexadecimal CSS color. Null clears the color. */
	color?: string | null;
	/** Description of when to use the template. The content it applies belongs in templateData. Pass null to clear this description, or omit to keep it. */
	description?: string | null;
	/** Emoji or decorative icon identifier. Null clears the icon. */
	icon?: string | null;
	/** The template name. */
	name?: string | null;
	/** Position in the template list. Lower values appear first. */
	sortOrder?: number | null;
	/** UUID of the team that owns the template. Null moves a team template to the workspace; omit to keep its scope. Changing scope requires permission to manage templates at both the source and destination. Release-note templates remain scoped to their pipeline. */
	teamId?: string | null;
	/** The complete replacement configuration for the template’s existing type, supplied as a JSON object or a JSON-encoded string. Include the fields and nested content you want to keep; this does not merge individual keys with the old configuration. Omit it to leave the configuration unchanged; null… */
	templateData?: LinearJsonValue | null;
};

/** Customer tier sorting options. */
export type LinearTierSortInput = {
	/** Whether nulls should be sorted first or last */
	nulls?: LinearPaginationNulls | null;
	/** The order for the individual sort */
	order?: LinearPaginationSortOrder | null;
};

/** [ALPHA] Upcoming shifts for displaying when each Linear user is next on call. nextShiftByUserId maps user UUIDs to startsAt and endsAt values. Each user must be accessible, and startsAt must be in the future, allowing one minute for request processing. This is display information; entries… */
export type LinearTimeScheduleConfigInput = {
	/** Record of the next on-call shift keyed by Linear user id, e.g. `{ "<linearUserId>": { "startsAt": "X", "endsAt": "Y" } }`. */
	nextShiftByUserId:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
};

/** A name and complete shift list for an API-managed on-call schedule. Provide at most 200 non-overlapping entries. If your system has its own schedule ID, store it in externalId so later calls can use timeScheduleUpsertExternal. The schedule can then be referenced by a team’s triage responsibility. */
export type LinearTimeScheduleCreateInput = {
	/** [ALPHA] The schedule configuration. */
	config?: LinearTimeScheduleConfigInput | null;
	/** The complete shift list, with at most 200 entries. Each shift needs startsAt, endsAt, and userId or userEmail. Shifts must not overlap; adjacent entries with the same user and override must be combined. On update, this replaces the previous list rather than appending to it. An empty list leaves… */
	entries: Array<LinearTimeScheduleEntryInput>;
	/** Schedule identifier in the external service, unique within the workspace. */
	externalId?: string | null;
	/** The URL to the external schedule. */
	externalUrl?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Schedule name, from 1 to 60 characters. */
	name: string;
};

/** One shift with a start time, end time, and responsible user. Provide userId when the person is known in Linear, or userEmail as an external reference. The end cannot be earlier than the start, and shifts in the schedule must not overlap. Combine adjacent shifts for the same user and override… */
export type LinearTimeScheduleEntryInput = {
	/** The end time of the schedule entry in ISO 8601 date-time format. */
	endsAt: string;
	/** [ALPHA] The user this entry replaced, set when the entry is an override. */
	overriddenUser?: LinearTimeScheduleUserInput | null;
	/** The start time of the schedule entry in ISO 8601 date-time format. */
	startsAt: string;
	/** The external email, name or reference text for the user when the reference cannot be mapped to a Linear user id. */
	userEmail?: string | null;
	/** The Linear user id of the referenced user. If the reference cannot be mapped to a Linear user then `userEmail` can be used instead. */
	userId?: string | null;
};

/** Changes to an API-managed schedule. Omitted fields remain unchanged, while entries replaces the complete shift list; use an empty list to clear all shifts. name, entries, externalId, and externalUrl do not accept null. config can be cleared with null. Integration-managed schedules must be… */
export type LinearTimeScheduleUpdateInput = {
	/** [ALPHA] The schedule configuration. Pass null to clear it. */
	config?: LinearTimeScheduleConfigInput | null;
	/** The complete shift list, with at most 200 entries. Each shift needs startsAt, endsAt, and userId or userEmail. Shifts must not overlap; adjacent entries with the same user and override must be combined. On update, this replaces the previous list rather than appending to it. An empty list leaves… */
	entries?: Array<LinearTimeScheduleEntryInput> | null;
	/** Schedule identifier in the external service, unique within the workspace. */
	externalId?: string | null;
	/** The URL to the external schedule. */
	externalUrl?: string | null;
	/** Schedule name, from 1 to 60 characters. */
	name?: string | null;
};

/** A schedule participant identified by userId or an external userEmail reference. */
export type LinearTimeScheduleUserInput = {
	/** The external email, name or reference text for the user when the reference cannot be mapped to a Linear user id. */
	userEmail?: string | null;
	/** The Linear user id of the referenced user. If the reference cannot be mapped to a Linear user then `userEmail` can be used instead. */
	userId?: string | null;
};

/** A rule for handling new triage issues in one team. Provide the team UUID, choose notify or assign, and supply exactly one of manualSelection or timeScheduleId. The team must not already have a triage responsibility, and the caller must have permission to manage it. */
export type LinearTriageResponsibilityCreateInput = {
	/** Action when an issue enters triage: notify or assign. */
	action: string;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Users responsible for triage. Setting this replaces any time schedule; cannot be combined with timeScheduleId. */
	manualSelection?: LinearTriageResponsibilityManualSelectionInput | null;
	/** The identifier of the team associated with the triage responsibility. */
	teamId: string;
	/** UUID of the on-call schedule. Cannot be combined with manualSelection */
	timeScheduleId?: string | null;
};

/** The ordered set of Linear users responsible for triage. With assign, Linear rotates through eligible users; with notify, it notifies eligible users in the selection. Supply user UUIDs, not email addresses. Invalid UUIDs are rejected, and IDs that do not resolve to users are removed; a nonempty… */
export type LinearTriageResponsibilityManualSelectionInput = {
	/** Ordered user UUIDs. Notification rules notify eligible users; assignment rules rotate through them, skipping inactive, unavailable, or inaccessible users. */
	userIds: Array<string>;
};

/** Changes to a team’s triage rule. Omitted fields remain unchanged. Supplying manualSelection replaces the current time schedule; supplying timeScheduleId replaces the manual selection. Do not supply both. The team cannot be changed through this input. */
export type LinearTriageResponsibilityUpdateInput = {
	/** Action when an issue enters triage: notify or assign. */
	action?: string | null;
	/** Users responsible for triage. Setting this replaces any time schedule; cannot be combined with timeScheduleId. */
	manualSelection?: LinearTriageResponsibilityManualSelectionInput | null;
	/** UUID of the on-call schedule. Cannot be combined with manualSelection. */
	timeScheduleId?: string | null;
};

/** Filters recorded usage alerts by the condition that triggered them and common entity fields. Filtering by type does not indicate whether the condition is still active; inspect resolvedAt on each result. */
export type LinearUsageAlertFilterInput = {
	/** Compound filters, all of which need to be matched by the alert. An empty list adds no constraint. */
	and?: Array<LinearUsageAlertFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Compound filters, at least one of which needs to be matched by the alert. An empty list adds no constraint. */
	or?: Array<LinearUsageAlertFilterInput> | null;
	/** Comparator for the condition the alert was triggered by. */
	type?: LinearUsageAlertTypeComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The condition a usage alert was triggered by. */
export type LinearUsageAlertType =
	| 'exhausted'
	| 'expiringPromoCredit'
	| 'lowBalance'
	| 'spendLimitReached';

/** Comparator for the condition a usage alert was triggered by. */
export type LinearUsageAlertTypeComparatorInput = {
	/** Matches the given value. */
	eq?: LinearUsageAlertType | null;
	/** Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing. */
	in?: Array<LinearUsageAlertType> | null;
	/** Excludes the given value. */
	neq?: LinearUsageAlertType | null;
	/** Values to exclude from the match. For scalar comparisons, an empty list adds no restriction. */
	nin?: Array<LinearUsageAlertType> | null;
};

/** Filters a related collection of users. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied. */
export type LinearUserCollectionFilterInput = {
	/** Whether the user is active in the workspace. This is account membership state, not whether the user is currently online. */
	active?: LinearBooleanComparatorInput | null;
	/** Whether the user has the workspace admin role. Workspace owners have a separate role; use owner to test for them. */
	admin?: LinearBooleanComparatorInput | null;
	/** All of these collection conditions must match. Each can test a different member of the collection. */
	and?: Array<LinearUserCollectionFilterInput> | null;
	/** Whether the user represents an installed application rather than a person. */
	app?: LinearBooleanComparatorInput | null;
	/** Conditions on issues assigned to the user. Use some to find a user with a matching issue, or length to test the number of assigned issues. */
	assignedIssues?: LinearIssueCollectionFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the user's display name. */
	displayName?: LinearStringComparatorInput | null;
	/** Comparator for the user's email. */
	email?: LinearStringComparatorInput | null;
	/** Filters that needs to be matched by all users. */
	every?: LinearUserFilterInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the user's invited status. */
	invited?: LinearBooleanComparatorInput | null;
	/** Comparator for the user's invited status. */
	isInvited?: LinearBooleanComparatorInput | null;
	/** Use { eq: true } for the authenticated user or { eq: false } for other users. The value is a BooleanComparator, not a bare boolean. */
	isMe?: LinearBooleanComparatorInput | null;
	/** The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection. */
	length?: LinearNumberComparatorInput | null;
	/** Comparator for the user's name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these collection conditions must match. */
	or?: Array<LinearUserCollectionFilterInput> | null;
	/** Whether the user has the workspace owner role. This does not test ownership of a team. */
	owner?: LinearBooleanComparatorInput | null;
	/** Filters that needs to be matched by some users. */
	some?: LinearUserFilterInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** A built-in user view used by notification subscriptions. */
export type LinearUserContextViewType = 'assigned';

/** Filters users by identity, workspace role, active or invited state, or assigned issues. Supplied conditions must match together; use and and or to combine nested filters. */
export type LinearUserFilterInput = {
	/** Whether the user is active in the workspace. This is account membership state, not whether the user is currently online. */
	active?: LinearBooleanComparatorInput | null;
	/** Whether the user has the workspace admin role. Workspace owners have a separate role; use owner to test for them. */
	admin?: LinearBooleanComparatorInput | null;
	/** All of these nested filters must match, in addition to the other conditions on this filter. */
	and?: Array<LinearUserFilterInput> | null;
	/** Whether the user represents an installed application rather than a person. */
	app?: LinearBooleanComparatorInput | null;
	/** Conditions on issues assigned to the user. Use some to find a user with a matching issue, or length to test the number of assigned issues. */
	assignedIssues?: LinearIssueCollectionFilterInput | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Comparator for the user's display name. */
	displayName?: LinearStringComparatorInput | null;
	/** Comparator for the user's email. */
	email?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Comparator for the user's invited status. */
	invited?: LinearBooleanComparatorInput | null;
	/** Comparator for the user's invited status. */
	isInvited?: LinearBooleanComparatorInput | null;
	/** Use { eq: true } for the authenticated user or { eq: false } for other users. The value is a BooleanComparator, not a bare boolean. */
	isMe?: LinearBooleanComparatorInput | null;
	/** Comparator for the user's name. */
	name?: LinearStringComparatorInput | null;
	/** At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored. */
	or?: Array<LinearUserFilterInput> | null;
	/** Whether the user has the workspace owner role. This does not test ownership of a team. */
	owner?: LinearBooleanComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** The types of flags that the user can have. */
export type LinearUserFlagType =
	| 'agentExamplesDismissed'
	| 'agentHomeHeadlineSeen'
	| 'agentHomePageNotice'
	| 'agentLoopsPromoShown'
	| 'agentSharedSkillsPromoDismissed'
	| 'agentSharedSkillsSplashAnimationSeen'
	| 'all'
	| 'analyticsWelcomeDismissed'
	| 'canPlaySnake'
	| 'canPlayTetris'
	| 'commandMenuClearShortcutTip'
	| 'completedOnboarding'
	| 'cycleWelcomeDismissed'
	| 'desktopDownloadToastDismissed'
	| 'desktopInstalled'
	| 'desktopTabsOnboardingDismissed'
	| 'dueDateShortcutMigration'
	| 'editorSlashCommandUsed'
	| 'emptyActiveIssuesDismissed'
	| 'emptyBacklogDismissed'
	| 'emptyCustomViewsDismissed'
	| 'emptyMyIssuesDismissed'
	| 'emptyParagraphSlashCommandTip'
	| 'figmaPluginBannerDismissed'
	| 'figmaPromptDismissed'
	| 'helpIslandFeatureInsightsDismissed'
	| 'homeCardsEmptyStateDismissed'
	| 'importBannerDismissed'
	| 'initiativesBannerDismissed'
	| 'insightsHelpDismissed'
	| 'insightsWelcomeDismissed'
	| 'issueLabelSuggestionUsed'
	| 'issueMovePromptCompleted'
	| 'joinTeamIntroductionDismissed'
	| 'listSelectionTip'
	| 'loopEditRestrictionSpeedbumpShown'
	| 'migrateThemePreference'
	| 'milestoneOnboardingIsSeenAndDismissed'
	| 'pinnedDocumentsEmptyStateDismissed'
	| 'projectBacklogWelcomeDismissed'
	| 'projectBoardOnboardingIsSeenAndDismissed'
	| 'projectUpdatesWelcomeDismissed'
	| 'projectWelcomeDismissed'
	| 'pulseWelcomeDismissed'
	| 'reviewsPromptToConnectGithubDismissed'
	| 'rewindBannerDismissed'
	| 'slackAgentPromoFromCreateNewIssueShown'
	| 'slackAiFeedbackAcknowledgementShown'
	| 'slackBotWelcomeMessageShown'
	| 'slackCommentReactionTipShown'
	| 'slackProjectChannelsPromoDismissed'
	| 'slackProjectChannelsPromoShown'
	| 'teamsBotWelcomeMessageShown'
	| 'teamsPageIntroductionDismissed'
	| 'threadedCommentsNudgeIsSeen'
	| 'triageWelcomeDismissed'
	| 'tryCodexDismissed'
	| 'tryCursorDismissed'
	| 'tryCyclesDismissed'
	| 'tryGithubDismissed'
	| 'tryInvitePeopleDismissed'
	| 'tryRoadmapsDismissed'
	| 'tryTriageDismissed'
	| 'updatedSlackThreadSyncIntegration'
	| 'workspaceSetupCompletedHidden';

/** Operations that can be applied to UserFlagType. */
export type LinearUserFlagUpdateOperation = 'clear' | 'decr' | 'incr' | 'lock';

/** The different permission roles available to users in a workspace. */
export type LinearUserRoleType = 'admin' | 'app' | 'guest' | 'owner' | 'user';

/** Changes to notification and app preferences. Omitted fields keep their values. General settings merge by key, notification categories and channels merge with existing preferences, and delivery schedules use the replacement rules described on that field. */
export type LinearUserSettingsUpdateInput = {
	/** Category and channel preferences to change. Merged with existing preferences; omitted values remain unchanged. */
	notificationCategoryPreferences?: LinearNotificationCategoryPreferencesInput | null;
	/** Delivery channels to enable or disable. Omitted channels remain unchanged. */
	notificationChannelPreferences?: LinearPartialNotificationChannelPreferencesInput | null;
	/** Replacement delivery schedules. Mobile delivery uses one shared time range across enabled days. Supplying mobile also enables mobile notifications unless its notificationsDisabled is true; an explicitly supplied notificationChannelPreferences.mobile takes precedence. */
	notificationDeliveryPreferences?: LinearNotificationDeliveryPreferencesInput | null;
	/** The user's settings. Merged key by key into the existing settings: keys missing from the object are left unchanged, and a key set to null is removed. */
	settings?: LinearJsonValue | null;
	/** Whether this user is subscribed to changelog email or not. */
	subscribedToChangelog?: boolean | null;
	/** Whether this user is subscribed to DPA emails or not. */
	subscribedToDPA?: boolean | null;
	/** Whether this user is subscribed to general marketing communications or not. */
	subscribedToGeneralMarketingCommunications?: boolean | null;
	/** Whether this user is subscribed to invite accepted emails or not. */
	subscribedToInviteAccepted?: boolean | null;
	/** Whether this user is subscribed to privacy and legal update emails or not. */
	subscribedToPrivacyLegalUpdates?: boolean | null;
};

/** Changes to a user’s profile. Omitted fields keep their values. You can update your own profile; changing another user requires member-management permission. Identity-provider rules can prevent name changes, and application accounts only accept name and displayName. */
export type LinearUserUpdateInput = {
	/** An HTTP or HTTPS URL for the avatar image. Null removes the avatar. */
	avatarUrl?: string | null;
	/** The user description or a short bio. */
	description?: string | null;
	/** The user’s workspace username, using letters, numbers, hyphens, underscores, and periods. It must be unique within the workspace. Identity-provider rules can prevent changes to this value. */
	displayName?: string | null;
	/** The user’s full name. Name changes can be blocked when the account is managed by an identity provider that does not allow them. */
	name?: string | null;
	/** The emoji part of the user status. */
	statusEmoji?: string | null;
	/** The label part of the user status. */
	statusLabel?: string | null;
	/** The time at which the status is cleared. Null removes its expiration. */
	statusUntilAt?: string | null;
	/** The user’s IANA time zone, such as Europe/Helsinki. */
	timezone?: string | null;
	/** The user's job title. */
	title?: string | null;
};

/** The view, scope, and display settings to save. Use type user for your personal overrides or organization for defaults shared in that scope. Entity-specific views require the corresponding ID, such as teamId for cycle views or customViewId for saved views. */
export type LinearViewPreferencesCreateInput = {
	/** UUID of the custom view whose display settings are being saved. */
	customViewId?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** UUID of the initiative label whose view these settings apply to. */
	initiativeLabelId?: string | null;
	/** The default parameters for the insight on that view. */
	insights?: LinearJsonValue | null;
	/** UUID of the issue label whose view these settings apply to. */
	labelId?: string | null;
	/** The display settings to store. Supply the values you want this record to override; omitted fields use the next available workspace or system default when the view is displayed. */
	preferences:
		| Record<string, LinearJsonValue>
		| Array<LinearJsonValue>
		| string
		| number
		| boolean;
	/** UUID of the project whose view these settings apply to. */
	projectId?: string | null;
	/** UUID of the project label whose view these settings apply to. */
	projectLabelId?: string | null;
	/** UUID of the release pipeline whose view these settings apply to. */
	releasePipelineId?: string | null;
	/** UUID of the team whose view these settings apply to. */
	teamId?: string | null;
	/** Whether to save personal overrides for the current user or workspace defaults. */
	type: LinearViewPreferencesType;
	/** UUID of the user whose profile view these settings apply to. This is not the owner of the preferences. */
	userId?: string | null;
	/** The kind of view these settings apply to. */
	viewType: LinearViewType;
};

/** The type of view preferences (either user or workspace level preferences). */
export type LinearViewPreferencesType = 'organization' | 'user';

/** The settings to replace on an existing preferences record. Omit preferences or insights to keep that whole object unchanged. When supplying either object, include the existing values you want to retain; its individual keys are not merged. */
export type LinearViewPreferencesUpdateInput = {
	/** The default parameters for the insight on that view. */
	insights?: LinearJsonValue | null;
	/** The complete replacement set of display overrides. Include existing keys you want to keep. An empty object removes the record’s display overrides so the view can use its fallback defaults. */
	preferences?: LinearJsonValue | null;
};

/** The client view this custom view is targeting. */
export type LinearViewType =
	| 'activeIssues'
	| 'agents'
	| 'allDocuments'
	| 'allIssues'
	| 'archive'
	| 'automationRunHistory'
	| 'automations'
	| 'backlog'
	| 'board'
	| 'completedCycle'
	| 'continuousPipelineReleases'
	| 'createdReviews'
	| 'customView'
	| 'customViews'
	| 'customer'
	| 'customers'
	| 'cycle'
	| 'dashboards'
	| 'embeddedCustomerNeeds'
	| 'feedAll'
	| 'feedCreated'
	| 'feedFollowing'
	| 'feedPopular'
	| 'inbox'
	| 'inboxOther'
	| 'inboxPriority'
	| 'initiative'
	| 'initiativeLabel'
	| 'initiativeOverview'
	| 'initiativeOverviewSubInitiatives'
	| 'initiatives'
	| 'initiativesAll'
	| 'initiativesCanceled'
	| 'initiativesCompleted'
	| 'initiativesPlanned'
	| 'initiativesProposed'
	| 'issueIdentifiers'
	| 'label'
	| 'myDocuments'
	| 'myIssues'
	| 'myIssuesActivity'
	| 'myIssuesCreatedByMe'
	| 'myIssuesSharedWithMe'
	| 'myIssuesSubscribedTo'
	| 'myReviews'
	| 'project'
	| 'projectCustomerNeeds'
	| 'projectDocuments'
	| 'projectLabel'
	| 'projects'
	| 'projectsAll'
	| 'projectsBacklog'
	| 'projectsClosed'
	| 'quickView'
	| 'recentDocuments'
	| 'release'
	| 'releaseOverviewIssues'
	| 'releasePipelines'
	| 'reviews'
	| 'roadmap'
	| 'roadmapAll'
	| 'roadmapBacklog'
	| 'roadmapClosed'
	| 'roadmaps'
	| 'scheduledPipelineReleases'
	| 'search'
	| 'sharedDocuments'
	| 'splitSearch'
	| 'subDocuments'
	| 'subIssues'
	| 'teamDocuments'
	| 'teams'
	| 'triage'
	| 'upcomingCycle'
	| 'userProfile'
	| 'userProfileCreatedByUser'
	| 'userProfileDiffs'
	| 'userProfileProjects'
	| 'workspaceDocuments'
	| 'workspaceMembers';

/** The destination, event streams, and team scope for a new webhook. Provide a public HTTPS URL and at least one resource type. Choose a single teamId or set allPublicTeams to true; when allPublicTeams is true, teamId is ignored. Delivery is enabled by default, and Linear generates a signing secret… */
export type LinearWebhookCreateInput = {
	/** Receive events from every public team, including teams created later. If true, teamId is ignored. */
	allPublicTeams?: boolean | null;
	/** Whether matching events are delivered. Defaults to true on create. */
	enabled?: boolean | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** Display label, up to 64 characters. Must not contain a URL. */
	label?: string | null;
	/** Event streams to subscribe to. Accepted values are Attachment, AuditEntry, Comment, Customer, CustomerNeed, Cycle, Document, Initiative, InitiativeUpdate, Issue, IssueLabel, IssueSLA, Project, ProjectLabel, ProjectUpdate, Reaction, Release, ReleaseNote, and User. Names are case-sensitive.… */
	resourceTypes: Array<string>;
	/** Signing secret, up to 256 characters. A secret is generated when omitted on create. */
	secret?: string | null;
	/** UUID of the team whose events to deliver. Required unless allPublicTeams is true. */
	teamId?: string | null;
	/** Public HTTPS endpoint that receives webhook POST requests, up to 1,000 characters. */
	url: string;
};

/** A webhook event stream resource type that an OAuth application can subscribe to. */
export type LinearWebhookResourceType =
	| 'AgentSessionEvent'
	| 'AppUserNotification'
	| 'Attachment'
	| 'Comment'
	| 'Customer'
	| 'CustomerNeed'
	| 'Cycle'
	| 'Document'
	| 'Initiative'
	| 'InitiativeUpdate'
	| 'Issue'
	| 'IssueLabel'
	| 'IssueSLA'
	| 'OAuthAuthorization'
	| 'PermissionChange'
	| 'Project'
	| 'ProjectLabel'
	| 'ProjectUpdate'
	| 'Reaction'
	| 'Release'
	| 'ReleaseNote'
	| 'User';

/** Changes to an existing webhook’s destination, event streams, delivery state, or signing secret. Omitted fields keep their current values. resourceTypes replaces the whole subscription list. The team scope cannot be changed through this input; create a separate webhook when you need a different… */
export type LinearWebhookUpdateInput = {
	/** Whether matching events are delivered. Set false to pause delivery, or omit to keep the current setting. */
	enabled?: boolean | null;
	/** Display label, up to 64 characters. Must not contain a URL. */
	label?: string | null;
	/** Event streams to subscribe to. Accepted values are Attachment, AuditEntry, Comment, Customer, CustomerNeed, Cycle, Document, Initiative, InitiativeUpdate, Issue, IssueLabel, IssueSLA, Project, ProjectLabel, ProjectUpdate, Reaction, Release, ReleaseNote, and User. Names are case-sensitive.… */
	resourceTypes?: Array<string> | null;
	/** Replacement signing secret, up to 256 characters. Omit to keep the current secret. Update your receiver to verify later deliveries with the replacement. */
	secret?: string | null;
	/** Public HTTPS endpoint that receives webhook POST requests, up to 1,000 characters. */
	url?: string | null;
};

/** Filters the workflow that created an issue, using its workflow definition ID. This describes creation provenance, not workflows that later updated the issue. `neq` and `nin` also match issues without a workflow source; use `{ null: false }` to require one. */
export type LinearWorkflowDefinitionIdComparatorInput = {
	/** Matches the given value. */
	eq?: string | null;
	/** Matches any value in the list. An empty list matches nothing. */
	in?: Array<string> | null;
	/** Excludes the given value. */
	neq?: string | null;
	/** Excludes every value in the list, and includes null. An empty list adds no restriction. */
	nin?: Array<string> | null;
	/** Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute. */
	null?: boolean | null;
};

/** The name, color, and category of a new issue status for a team. Choose the type carefully: it cannot be changed after creation. The name must be unique among active statuses of that type in the team. */
export type LinearWorkflowStateCreateInput = {
	/** Status color as a hexadecimal CSS color, such as #5E6AD2. */
	color: string;
	/** A short explanation of when your team should use this status. Omit it when the name already provides enough context. */
	description?: string | null;
	/** The identifier in UUID v4 format. If none is provided, the backend will generate one. */
	id?: string | null;
	/** The name of the state. */
	name: string;
	/** Display position within the status type, with lower values first. Defaults to the end of that type; collisions are adjusted. */
	position?: number | null;
	/** UUID of the team that owns the status. */
	teamId: string;
	/** The workflow category: backlog, unstarted, started, completed, or canceled. This controls issue lifecycle behavior and cannot be changed later. Triage and duplicate are reserved categories and cannot be created through this mutation. */
	type: string;
};

/** Conditions used to select issue statuses. Supplied fields are combined with AND; use `or` to accept alternatives and `and` to group conditions. */
export type LinearWorkflowStateFilterInput = {
	/** Conditions that the issue status must all match. These are combined with the other fields in this filter. */
	and?: Array<LinearWorkflowStateFilterInput> | null;
	/** Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days. */
	createdAt?: LinearDateComparatorInput | null;
	/** Conditions on the status’s explanatory text. */
	description?: LinearStringComparatorInput | null;
	/** Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs. */
	id?: LinearIDComparatorInput | null;
	/** Conditions on issues currently in this status. For example, length: { eq: 0 } selects statuses with no issues included by the query’s archive settings. */
	issues?: LinearIssueCollectionFilterInput | null;
	/** Conditions on the status name shown in Linear. Use type when you want the same workflow category across teams with different names. */
	name?: LinearStringComparatorInput | null;
	/** Alternative conditions; the issue status must match at least one. Other fields at this level must still match. An empty list adds no condition. */
	or?: Array<LinearWorkflowStateFilterInput> | null;
	/** Conditions on the status’s order within its workflow category. Lower values appear earlier. */
	position?: LinearNumberComparatorInput | null;
	/** Conditions on the team that owns the status. */
	team?: LinearTeamFilterInput | null;
	/** Comparator for the workflow state type. Possible values are "triage", "backlog", "unstarted", "started", "completed", "canceled", "duplicate". */
	type?: LinearStringComparatorInput | null;
	/** Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window. */
	updatedAt?: LinearDateComparatorInput | null;
};

/** Changes to an issue status. Omitted fields keep their values. The status type and team cannot be changed. */
export type LinearWorkflowStateUpdateInput = {
	/** Status color as a hexadecimal CSS color, such as #5E6AD2. */
	color?: string | null;
	/** The explanation of when to use this status. Pass null to clear it, or omit the field to keep the current description. */
	description?: string | null;
	/** The name of the state. */
	name?: string | null;
	/** Display position within the status type, with lower values first. Collisions are adjusted. */
	position?: number | null;
};
