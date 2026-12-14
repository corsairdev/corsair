// Generated from Glean's OpenAPI spec (https://raw.githubusercontent.com/gleanwork/open-api/ca938922263887330bd5ead023b0879b47bdd439/final_specs/platform.yaml,
// fetched 2026-12-11); glean-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type GleanJsonValue =
	| null
	| boolean
	| number
	| string
	| GleanJsonValue[]
	| { [key: string]: GleanJsonValue | undefined };

export const GLEAN_OPERATION_IDS = [
	'adminAgents.list',
	'adminIdpGroups.get',
	'adminIdpGroups.list',
	'adminOauthClients.get',
	'adminOauthClients.list',
	'adminRequests.create',
	'adminRequests.get',
	'adminRequests.list',
	'adminRequests.resolve',
	'adminUsage.search',
	'adminUsageLimits.apply',
	'adminUsageLimits.evaluate',
	'adminUsageLimits.list',
	'adminUsageLimits.reset',
	'adminUsageLimits.upsert',
	'agentRuns.cancel',
	'agentRuns.create',
	'agentRuns.get',
	'agentRuns.list',
	'agentRuns.respond',
	'agentVersions.create',
	'agentVersions.delete',
	'agentVersions.get',
	'agentVersions.list',
	'agents.create',
	'agents.delete',
	'agents.get',
	'agents.getSchemas',
	'agents.search',
	'agents.update',
	'chats.cancel',
	'chats.create',
	'chats.update',
	'departments.get',
	'departments.list',
	'documents.get',
	'documents.getByUrl',
	'documents.getMany',
	'documents.search',
	'models.list',
	'requests.create',
	'requests.get',
	'requests.list',
	'searchFilters.list',
	'skillSources.preview',
	'skillVersions.create',
	'skillVersions.download',
	'skillVersions.get',
	'skillVersions.list',
	'skills.create',
	'skills.delete',
	'skills.download',
	'skills.get',
	'skills.import',
	'skills.list',
	'skills.sync',
	'skills.update',
	'skills.validate',
	'triggerEvents.preview',
	'triggerEvents.search',
	'triggerInputs.list',
	'triggerPresets.get',
	'triggerPresets.list',
	'triggers.delete',
	'triggers.get',
	'triggers.list',
	'triggers.update',
	'usage.search',
	'usageLimits.evaluate',
	'usageSettings.get',
	'usageSettings.update',
	'users.get',
	'users.list',
] as const;

export type GleanOperationId = (typeof GLEAN_OPERATION_IDS)[number];

/** A filter on one agent field. */
export type GleanPlatformAdminAgentFilterInput = {
	/** What to filter on. - name: matches agents whose name contains the value, ignoring case and surrounding whitespace. Each value is at most 256 characters. - description: matches agents whose description contains the value, ignoring case and surrounding whitespace. Each value is at most 256… */
	field: string;
	/** The values to match. An agent matches when any value matches. */
	values: Array<string>;
	/** The only supported operator is EQUALS. Defaults to EQUALS. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** Definition fields shared by agents and subagents. */
export type GleanPlatformAgentBaseInput = {
	/** Human-readable name. */
	name: string;
	/** Description of the agent's purpose and behavior. */
	description?: string;
	/** System prompt the agent follows. */
	instructions?: string;
	/** Skills defined inline. */
	skills?: Array<GleanPlatformAgentSkillInput>;
	/** Published artifacts referenced by platform ID. Their content is not inlined in `skills` or `subagents`. */
	dependencies?: Array<GleanPlatformAgentDependencyInput>;
	/** Tool providers and the subset of their tools available to the agent. */
	tools?: Array<GleanPlatformAgentToolsetInput>;
	glean_search_config?: GleanPlatformAgentGleanSearchConfigInput;
	model?: GleanPlatformAgentLlmModelInput;
	/** Service credentials the agent uses to call tools. */
	service_credentials?: Array<GleanPlatformAgentServiceCredentialInput>;
};

/** Messaging channels the agent is deployed to. Requires `use_agent_identity`. */
export type GleanPlatformAgentChannelsInput = {
	slack?: GleanPlatformAgentSlackChannelInput;
};

/** A subscribed document event and the filters that narrow it. */
export type GleanPlatformAgentContentTriggerInput = {
	/** Event source in enum form, for example `JIRA`. */
	datasource: string;
	/** Subscribed event identifier, for example `JIRA_TICKET_CREATED`. */
	template_id: string;
	/** Document type the entry watches. */
	document_type?: string;
	/** Seconds before an event time carried in the document at which the agent runs. Pre-event triggers only. */
	time_offset_seconds?: number;
	/** Filters on the document that fired the event. Every filter must match for the entry to fire. Without filters, every event for this entry fires. */
	filters?: Array<GleanPlatformAgentContentTriggerFilterInput>;
};

/** A filter on the document that fired a content trigger. Values are ORed. */
export type GleanPlatformAgentContentTriggerFilterInput = {
	/** `TITLE` or `CONTENT` for the document's title or body, or a facet key. */
	field: string;
	operator: GleanPlatformAgentContentTriggerFilterOperatorInput;
	/** Match values. Required except for FIELD_CHANGED. */
	values?: Array<string>;
};

/** Operator of a content trigger filter. */
export type GleanPlatformAgentContentTriggerFilterOperatorInput =
	| 'IS_ONE_OF'
	| 'IS_NOT_ONE_OF'
	| 'CONTAINS'
	| 'FIELD_CHANGED';

/** Complete agent definition. */
export type GleanPlatformAgentCreateRequestInput =
	GleanPlatformAgentBaseInput & {
		/** Whether the agent acts with its own identity instead of the invoking user's. Cannot be changed after the agent is created. */
		use_agent_identity?: boolean;
		channels?: GleanPlatformAgentChannelsInput;
		/** Subagents the agent dispatches work to. Subagents cannot contain subagents, and their dependencies may only reference published skills. */
		subagents?: Array<GleanPlatformSubagentInput>;
		trigger?: GleanPlatformAgentTriggerInput;
		/** Whether to save the agent as an unpublished draft instead of publishing it. */
		draft?: boolean;
	};

/** A published artifact the agent references by platform ID. */
export type GleanPlatformAgentDependencyInput = {
	/** ID of the referenced artifact: the `skill_id` of a published skill when `type` is SKILL, or the `agent_id` of a published agent when `type` is AGENT. */
	id: string;
	/** Type of a published artifact referenced as a dependency. */
	type: 'SKILL' | 'AGENT';
};

/** Glean Search configuration. When omitted, Glean Search is disabled for the agent. An empty object searches all company knowledge available to the invoking user. Populated lists restrict search to the union of the listed datasource instances and URLs. */
export type GleanPlatformAgentGleanSearchConfigInput = {
	/** ID of a knowledge profile whose permissions Glean Search uses instead of the invoking user's permissions. */
	knowledge_profile_id?: string;
	/** Datasource instance names that search is restricted to. Each name selects one instance, not every instance of a datasource type. */
	datasource_instances?: Array<string>;
	/** Document or folder URLs that search is restricted to. Folder URLs include every document contained in the folder. */
	urls?: Array<string>;
};

/** A typed input of the agent, referenced from the instructions as `[[display_name]]`. */
export type GleanPlatformAgentInputFieldInput = {
	/** Label of the field and its placeholder name in the instructions. Unique within the agent. */
	display_name: string;
	/** Type of an agent input field. */
	type: 'TEXT' | 'SELECT' | 'DATE' | 'DOCUMENT';
	/** Helper text describing the field. */
	description?: string;
	/** Pre-filled value. For SELECT fields, one of the option values. For DATE fields, a `YYYY-MM-DD` date. */
	default_value?: string;
	/** Whether the field accepts empty input. Defaults to false. */
	is_optional?: boolean;
	/** Choices of a SELECT field. */
	options?: Array<GleanPlatformAgentInputFieldOptionInput>;
};

/** A choice of a SELECT input field. */
export type GleanPlatformAgentInputFieldOptionInput = {
	/** Value substituted into the field's placeholder. */
	value: string;
};

/** Agentic model the agent runs on and its reasoning effort. */
export type GleanPlatformAgentLlmModelInput = {
	/** Agentic model set ID. When omitted, the tenant default is used. */
	model_set_id?: string;
	/** Reasoning effort per turn. Defaults to ADVANCED. */
	mode?: 'ADVANCED' | 'FAST';
	/** Whether the agent follows model upgrades. When omitted, a model with a `model_set_id` is pinned, and a model without one follows the tenant default. */
	auto_upgrade?: boolean;
};

/** A conversation starter whose template is sent as the first chat message. */
export type GleanPlatformAgentPromptInput = {
	/** Short title of the conversation starter. */
	display_name: string;
	/** Chat message that starts the conversation. May contain `[[variable_name]]` placeholders. */
	template: string;
};

/** Approve or reject the invocation identified by a pending interaction ID. */
export type GleanPlatformAgentRunApprovalDecisionInput = {
	/** The interaction_id returned in the run's pending_interactions. */
	interaction_id: string;
	/** The decision for this invocation only. Rejection follows normal workflow behavior. */
	decision: 'APPROVE' | 'REJECT';
};

/** Wall-clock schedule for INPUT_FORM and CHAT_MESSAGE agents. */
export type GleanPlatformAgentScheduleInput = {
	/** Five-field Unix cron expression, for example `0 9 * * 1-5`. */
	frequency: string;
	/** IANA time zone name, for example `America/Los_Angeles`. */
	timezone: string;
	/** ISO 8601 timestamp with an explicit offset before which the schedule stays dormant. */
	start_at?: string;
};

/** A tool selected from a tool provider. */
export type GleanPlatformAgentSelectedToolInput = {
	/** Name of the tool within its provider. */
	display_name: string;
};

/** A service credential the agent uses. */
export type GleanPlatformAgentServiceCredentialInput = {
	/** ID of the service credential. */
	service_credential_id: string;
};

/** A skill defined inline in the agent. Reference a published skill through `dependencies` instead. */
export type GleanPlatformAgentSkillInput = {
	/** Human-readable skill name. */
	display_name: string;
	/** Main skill content, inlined from `SKILL.md`. */
	main_content: string;
	/** Additional files bundled in the skill folder. */
	files?: Array<GleanPlatformSkillSourcePreviewFileInput>;
};

/** Slack deployment of the agent. */
export type GleanPlatformAgentSlackChannelInput = {
	/** ID of the service credential for the Slack app. */
	service_credential_id?: string;
	/** Slack channels the agent is mapped to. */
	channel_mappings?: Array<GleanPlatformAgentSlackChannelMappingInput>;
	/** Instructions that decide which messages the agent engages with. */
	engagement_filter_instructions?: string;
	/** Whether the agent responds to mentions in channels that are not mapped. */
	allow_mentions_outside_channel_mappings?: boolean;
};

/** A Slack channel the agent is mapped to. */
export type GleanPlatformAgentSlackChannelMappingInput = {
	/** ID of the Slack channel. */
	channel_id: string;
	/** Whether the agent engages with messages without being mentioned. */
	auto_engage?: boolean;
};

/** A tool provider and the subset of its tools available to the agent. */
export type GleanPlatformAgentToolsetInput = {
	/** ID of the tool provider, or `native` for built-in Glean tools. */
	tool_provider_id: string;
	/** Tools from the provider that are exposed to the agent. */
	selected_tools?: Array<GleanPlatformAgentSelectedToolInput>;
	/** Settings applied to every tool in this provider entry. */
	customisation_data?: {
		/** Whether tools in this entry run without asking the user for confirmation. Defaults to false. */
		skip_confirmation?: boolean;
	};
};

/** How the agent is invoked. Applies to top-level agents only. */
export type GleanPlatformAgentTriggerInput = {
	/** Invocation mode of the agent. */
	type: 'CHAT_MESSAGE' | 'INPUT_FORM' | 'CONTENT_TRIGGER';
	/** Typed inputs collected when the agent is invoked. Valid for INPUT_FORM and CONTENT_TRIGGER. An INPUT_FORM trigger without input fields runs with no input. */
	input_fields?: Array<GleanPlatformAgentInputFieldInput>;
	schedule?: GleanPlatformAgentScheduleInput;
	/** Conversation starters. Valid only for CHAT_MESSAGE. */
	prompts?: Array<GleanPlatformAgentPromptInput>;
	/** Document events that run a CONTENT_TRIGGER agent. */
	content?: {
		/** Event subscriptions. The agent runs when any entry matches. */
		triggers: Array<GleanPlatformAgentContentTriggerInput>;
	};
};

/** How a usage limit budget is shared across the target population. */
export type GleanPlatformAllocationModeInput = 'SHARED_POOL' | 'PER_MEMBER';

/** Kind of configured cap or remaining headroom. */
export type GleanPlatformAmountModeInput = 'FINITE' | 'UNLIMITED';

/** Recorded positive additive increase in the applicable rule's denomination, encoded as a plain decimal string. Existing enforcement consumes eligible USER and AGENT current-period grants without changing standing rules. This does not add capacity for other targets. The backend stores float32… */
export type GleanPlatformApprovedIncreaseAmountInput = string;

export type GleanPlatformChatInputMessageInput = {
	role: 'USER' | 'ASSISTANT';
	content: string;
};

export type GleanPlatformContentTypeInput = 'text';

/** A filter on one department field. */
export type GleanPlatformDepartmentFilterInput = {
	/** The department field to filter on. The only supported field is name, which matches departments whose display_name contains the value, ignoring case and surrounding whitespace. Each value is at most 256 characters. To find the department with an exact name, such as a department_name from a usage… */
	field: string;
	/** The values to match. A department matches when any value matches. */
	values: Array<string>;
	/** The only supported operator is EQUALS. Defaults to EQUALS. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** Desired new total monthly limit in the applicable limit's denomination, encoded as a positive plain decimal string, not an additive increase. Required on creation when the workspace requires an amount and business justification; otherwise optional. The backend stores float32 values, not… */
export type GleanPlatformDesiredLimitAmountInput = string;

/** Optional document projection. */
export type GleanPlatformDocumentIncludeInput = 'CONTENT';

export type GleanPlatformDocumentsBatchSpecByIdInput = {
	/** Indexed Glean store ID. For Gmail or Outlook caller-specific citation IDs, try a URL selector instead. */
	document_id: string;
};

export type GleanPlatformDocumentsBatchSpecByUrlInput = {
	/** Document URL to resolve. An empty or malformed URL is not a schema 400. The batch response reports it as a warning after a complete read. */
	url: string;
};

/** Enforcement behavior when a usage limit is reached. */
export type GleanPlatformEnforcementInput = 'HARD' | 'SOFT';

/** A single filter criterion. For `EQUALS`, multiple values within a filter are OR'd; for `NOT_EQUALS`, listed values are excluded. Separate filters are AND'd with each other and with inline operators in `query`. Repeated same-field `EQUALS` filters are rejected. */
export type GleanPlatformFilterInput = {
	/** Filter field name. Built-in names (case-sensitive, lowercase only): `type`, `owner`, `from`, `author`, `channel`, `status`, `assignee`, `reporter`, `component`, `mentions`, and `collection`. Built-ins accept only `EQUALS` and `NOT_EQUALS`. Any other nonblank name is accepted as a custom filter… */
	field: string;
	/** One or more values to match. Prefer values returned by filter discovery unchanged. For people (`USER`) fields, values may be email addresses or display names. */
	values: Array<string>;
	/** Comparison operator. Defaults to `EQUALS`. Built-in fields support only `EQUALS` and `NOT_EQUALS`. Range operators (`GT`, `GTE`, `LT`, `LTE`) require exactly one value; express ranges with multiple filters on the same field. Custom fields may support different operators depending on the data source. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** Supported filter operator. */
export type GleanPlatformFilterOperatorInput =
	| 'EQUALS'
	| 'NOT_EQUALS'
	| 'GT'
	| 'GTE'
	| 'LT'
	| 'LTE';

/** A filter on one IdP group field. */
export type GleanPlatformIdpGroupFilterInput = {
	/** The IdP group field to filter on. - provider_instance: matches groups from the datasource instance, such as "okta", ignoring case. - provider: matches groups from the identity provider, such as "okta", ignoring case. - name: matches groups whose display_name contains the value, ignoring case and… */
	field: string;
	/** The values to match. An IdP group matches when any value matches. */
	values: Array<string>;
	/** The only supported operator is EQUALS. Defaults to EQUALS. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** Settings that govern usage limit increase requests. */
export type GleanPlatformLimitIncreaseRequestSettingsInput = {
	/** Whether a business justification is required when requesting a usage limit increase. */
	business_justification: 'OPTIONAL' | 'REQUIRED';
};

export type GleanPlatformMessageInput = {
	role: GleanPlatformMessageRoleInput;
	/** Content blocks in the message. */
	content: Array<GleanPlatformMessageTextBlockInput>;
};

/** Role of the message author. */
export type GleanPlatformMessageRoleInput = 'USER' | 'GLEAN_AI';

export type GleanPlatformMessageTextBlockInput = {
	/** Text content. */
	text: string;
	type: GleanPlatformContentTypeInput;
};

/** Opaque model identifier: the internal model enum name (for example `GPT5_6_LUNA`). Case-sensitive; never parse it. */
export type GleanPlatformModelIdInput = string;

/** Settings for resolving limits across multiple memberships. */
export type GleanPlatformMultipleMembershipResolutionSettingsInput = {
	/** Resolution settings for the per-member limit family. */
	per_member: GleanPlatformPerMemberSettingsInput;
};

/** A filter on one OAuth client field. */
export type GleanPlatformOAuthClientFilterInput = {
	/** The client field to filter on. - is_enabled: "true" matches enabled clients, and "false" matches disabled clients. - name: matches clients whose display_name contains the value, ignoring case and surrounding whitespace. Each value is at most 256 characters. - client_id: matches the client with… */
	field: string;
	/** The values to match. A client matches when any value matches. */
	values: Array<string>;
	/** The only supported operator is EQUALS. Defaults to EQUALS. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** Resolution settings for the per-member limit family. */
export type GleanPlatformPerMemberSettingsInput = {
	/** How to resolve effective usage limits when a user belongs to multiple IdP groups. */
	idp_groups: 'HIGHEST' | 'LOWEST';
};

/** Period over which usage is counted for a limit. */
export type GleanPlatformPeriodInput = {
	/** Kind of usage period. */
	type: GleanPlatformPeriodTypeInput;
};

/** Kind of period over which usage is counted. */
export type GleanPlatformPeriodTypeInput = 'RECURRING_CALENDAR_MONTH';

/** How much reasoning a model applies to a turn, from least effort to most. */
export type GleanPlatformReasoningEffortInput =
	| 'NONE'
	| 'MINIMAL'
	| 'LOW'
	| 'MEDIUM'
	| 'HIGH'
	| 'XHIGH'
	| 'MAX';

/** A status filter using the backend's status-IN matching. */
export type GleanPlatformRequestFilterInput = {
	/** Allowed field is status, spelled exactly in lowercase. */
	field: string;
	/** Status values to match with OR. */
	values: Array<GleanPlatformRequestStatusInput>;
	/** Only EQUALS is supported; defaults to EQUALS when omitted. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** Breadth of the approved increase; GROUP identifies an IdP group. */
export type GleanPlatformRequestResolutionTargetInput =
	| 'USER'
	| 'ALL'
	| 'DEPARTMENT'
	| 'GROUP';

/** PERIOD records a decision for the stored request month; approval requires the current UTC month. Existing enforcement consumes eligible USER and AGENT current-period grants without changing standing rules; no capacity is added for other targets. ONGOING identifies a standing-rule approval in… */
export type GleanPlatformRequestScopeInput = 'PERIOD' | 'ONGOING';

/** Stored request state. */
export type GleanPlatformRequestStatusInput = 'PENDING' | 'APPROVED' | 'DENIED';

/** A supporting file bundled with a skill. */
export type GleanPlatformSkillSourcePreviewFileInput = {
	/** Relative path within the skill bundle. */
	path: string;
	/** UTF-8 file content. */
	content: string;
};

/** Activation to apply for the authenticated caller. For the owner, this updates the skill's stored status. For any other caller, it updates only that caller's setting. */
export type GleanPlatformSkillUpdateStatusInput = 'ENABLED' | 'DISABLED';

/** An isolated execution unit that its parent agent dispatches work to. A subagent has no trigger, channels, or subagents of its own, and its dependencies may only reference published skills. */
export type GleanPlatformSubagentInput = GleanPlatformAgentBaseInput & {
	/** ID of the subagent, unique within its parent agent. It is not an agent ID and cannot be used with other Agents APIs. */
	subagent_id?: string;
};

/** Filter results to those last updated within this range. */
export type GleanPlatformTimeRangeInput = {
	/** Inclusive lower bound in ISO 8601 format. */
	start?: string;
	/** Exclusive upper bound in ISO 8601 format. */
	end?: string;
};

/** Optional caller credential sent as an HTTP auth header on each delivery, in addition to the HMAC signature. Lets the receiving endpoint authenticate the request. On update, omit `auth` to preserve the existing credential; there is no in-place removal — recreate the trigger to remove auth. */
export type GleanPlatformTriggerAuthInput = {
	/** Credential scheme. */
	type: 'BEARER';
};

export type GleanPlatformTriggerDeliveryInput = {
	/** HTTPS URL that signed events are delivered to. */
	webhook_url: string;
	auth?: GleanPlatformTriggerAuthInput;
};

/** Current trigger lifecycle state. */
export type GleanPlatformTriggerStatusInput = 'ENABLED' | 'DISABLED';

/** Grouping key, named for the response dimension it fills (MODEL_ID fills model_id). USER_ID is admin-only. DEPARTMENT_NAME and GROUP_ID are admin-only and deferred. Their well-formed personal requests return 403, not 400. */
export type GleanPlatformUsageDimensionInput =
	| 'PRODUCT'
	| 'FEATURE'
	| 'MODEL_ID'
	| 'CLIENT_ID'
	| 'AGENT_ID'
	| 'USER_ID'
	| 'DEPARTMENT_NAME'
	| 'GROUP_ID';

/** A configured usage limit. Ordinary limits require value and their existing allocation mode. Phase 1 exposes the workspace premium policy only at DEFAULT_USER with client_id *. That key forbids value and allocation_mode and requires actions, containing zero or one RESTRICT_MODELS action. Ordinary… */
export type GleanPlatformUsageLimitInput = (
	| {
			/** Workspace-wide premium model policy. */
			target?: {
				/** All-clients per-user default. */
				type?: 'DEFAULT_USER';
				/** Reserved all-clients policy key, not an aggregate counter. */
				client_id: string;
			};
			/** Zero or one premium restriction; an empty list clears it. */
			actions: GleanJsonValue;
	  }
	| {
			/** Ordinary policy; * is reserved for the premium policy. */
			target?: {
				/** Concrete spend client. */
				client_id?: GleanJsonValue;
			};
	  }
) &
	(
		| {
				/** Actions-only workspace premium policy. */
				target?: {
					/** All-clients per-user default. */
					type?: 'DEFAULT_USER';
					/** Reserved premium policy key. */
					client_id: string;
				};
		  }
		| {
				/** Organization pool. */
				target?: {
					/** Organization policy. */
					type?: 'ORGANIZATION';
				};
				/** Shared organization budget. */
				allocation_mode: 'SHARED_POOL';
		  }
		| {
				/** Per-member default. */
				target?: {
					/** User or agent default. */
					type?: 'DEFAULT_USER' | 'DEFAULT_AGENT';
					/** Concrete client when present. */
					client_id?: GleanJsonValue;
				};
				/** Separate member budgets. */
				allocation_mode: 'PER_MEMBER';
		  }
		| {
				/** Individual policy; actions are unavailable in phase 1. */
				target?: {
					/** User or agent policy. */
					type?: 'USER' | 'AGENT';
				};
		  }
	) &
	(
		| {
				/** Client-scoped policy. */
				target?: {
					/** Client-scoped population. */
					type?: 'ORGANIZATION' | 'DEFAULT_USER' | 'USER';
				};
		  }
		| {
				/** Aggregate agent policy. */
				target?: {
					/** Aggregate agent population. */
					type?: 'DEFAULT_AGENT' | 'AGENT';
				};
		  }
	) & {
		/** Population and spend client governed by this limit. */
		target: GleanPlatformUsageTargetInput;
		/** Reset cadence for counted usage. */
		period: GleanPlatformPeriodInput;
		/** SHARED_POOL for ORGANIZATION and PER_MEMBER for ordinary DEFAULT_USER and DEFAULT_AGENT. Forbidden for USER, AGENT, and DEFAULT_USER/*. */
		allocation_mode?: GleanPlatformAllocationModeInput;
		/** Required for ordinary limits; forbidden for DEFAULT_USER/*. */
		value?: GleanPlatformUsageLimitValueInput;
		/** Ordered threshold actions. Omission preserves existing actions; [] clears them. Phase 1 supports NOTIFY on ordinary ORGANIZATION, DEFAULT_USER, and DEFAULT_AGENT policies, and only a singleton RESTRICT_MODELS action on DEFAULT_USER/*. No other action placements or actions-only rows are supported. */
		actions?: Array<GleanPlatformUsageLimitActionInput>;
	};

/** Phase 1 accepts NOTIFY only on ordinary ORGANIZATION, DEFAULT_USER, and DEFAULT_AGENT policies. Its at_percent must be an integer in (0, 100] and allow must be omitted. RESTRICT_MODELS is accepted only as the single DEFAULT_USER/* action, requires allow, and uses at_percent in [0, 100). BLOCK is… */
export type GleanPlatformUsageLimitActionInput = {
	/** Action kind; BLOCK cannot be configured. */
	type: GleanPlatformUsageLimitActionTypeInput;
	/** Percent that triggers the action. RESTRICT_MODELS uses the resolved limit plus current-period approved increases; NOTIFY uses the resolved base limit, matching the existing notification service. */
	at_percent: number;
	/** Required only for RESTRICT_MODELS; reads preserve legacy model IDs. */
	allow?: GleanPlatformUsageModelFilterInput;
};

/** Threshold action kind. Clients must tolerate unknown response values. */
export type GleanPlatformUsageLimitActionTypeInput =
	| 'NOTIFY'
	| 'RESTRICT_MODELS'
	| 'BLOCK';

/** Value and enforcement configuration for a usage limit. */
export type GleanPlatformUsageLimitValueInput = (
	| {
			/** Whether the limit has a finite cap or is unlimited. */
			mode?: 'FINITE';
	  }
	| {
			/** Whether the limit has a finite cap or is unlimited. */
			mode?: 'UNLIMITED';
	  }
) & {
	/** Whether the limit has a finite cap or is unlimited. */
	mode: GleanPlatformAmountModeInput;
	/** Plain non-negative decimal amount with at most six fractional digits; required when mode is FINITE and forbidden when mode is UNLIMITED. Limits use single-precision (float32) storage: inputs are rounded to that precision, and responses report the stored value rounded to six fractional digits.… */
	amount?: string;
	/** Unit for the selected spend domain; must match its billing denomination. Aggregate agent limits use the workspace plan denomination. */
	unit?: GleanPlatformUsageUnitInput;
	/** How the limit is enforced when reached. */
	enforcement?: GleanPlatformEnforcementInput;
};

/** Usage limit assignment with bounds for new actions and model allowlists. Responses preserve legacy policies accepted by earlier writers. */
export type GleanPlatformUsageLimitWriteInput = GleanPlatformUsageLimitInput & {
	/** At most 20 configured threshold actions per assignment. */
	actions?: Array<{
		/** Model allowlist with bounds for new assignments. */
		allow?: {
			/** Distinct, nonblank model IDs for a new premium policy. */
			models?: Array<string>;
		};
	}>;
};

/** Nonempty allowlist of model IDs. Reads preserve legacy policies, including IDs and list sizes accepted by older writers. Model tiers are deferred. */
export type GleanPlatformUsageModelFilterInput = {
	/** Distinct model IDs from the stored allowlist. */
	models: Array<string>;
};

/** Exact, case-sensitive filter. Values OR together; filters AND together. Null cannot be selected. */
export type GleanPlatformUsageSearchFilterInput = {
	/** Allowlist is product, feature, model_id, client_id, agent_id, user_id, department_name, group_id. Unknown names return invalid_filter. user_id and agent_id also select the scope (see the operation); department_name and group_id are admin-only and deferred. */
	field: string;
	/** Nonblank exact values with no trimming. client_id follows Usage limit target client_id validation: empty, whitespace-only, control, and synthetic IDs are invalid; unknown IDs are valid. PRODUCT and FEATURE match normalized taxonomy. */
	values: Array<string>;
	/** EQUALS (default) or NOT_EQUALS only; range operators are invalid. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** NONE omits periods; DAY, Monday-based WEEK, and MONTH are clipped to the interval. */
export type GleanPlatformUsageSearchGranularityInput =
	| 'NONE'
	| 'DAY'
	| 'WEEK'
	| 'MONTH';

/** Sort without converting units. Missing spend in the selected unit sorts last in either direction. Without unit, compare USD then CREDITS. Ties use dimension values ASC (null first), then period.start ASC. */
export type GleanPlatformUsageSearchSortInput = {
	/** PERIOD_START requires time granularity. */
	field: 'USED' | 'PERIOD_START';
	/** Sort direction; required whenever sort is supplied. */
	direction: 'ASC' | 'DESC';
	/** Valid only with USED; omission compares USD first, then CREDITS. */
	unit?: GleanPlatformUsageUnitInput;
};

/** UTC midnight interval, end exclusive. A new search starts no earlier than the UTC day 90 days before the request; an earlier start is 400 invalid_parameter. Cursor pages keep the bound their first page passed. NONE and MONTH allow at most 12 calendar months; DAY and WEEK allow 180 days. USER_ID… */
export type GleanPlatformUsageSearchTimeRangeInput =
	GleanPlatformTimeRangeInput & {
		/** Inclusive UTC midnight boundary, no earlier than midnight of the UTC day that contains the request time minus 90 days. */
		start: string;
		/** Exclusive UTC midnight boundary, strictly after start. */
		end: string;
	};

/** Population governed by a usage limit. A target identifies policy, not access. Administrative operations require their dedicated scope and billing permissions. Non-admin evaluation accepts the authenticated USER or an AGENT the caller currently has permission to edit. Billing permission does not… */
export type GleanPlatformUsageTargetInput = (
	| {
			/** Kind of governed population. */
			type?: 'USER';
	  }
	| {
			/** Kind of governed population. */
			type?: 'AGENT';
	  }
	| {
			/** Kind of governed population. */
			type?: 'ORGANIZATION' | 'DEFAULT_USER' | 'DEFAULT_AGENT';
	  }
) & {
	/** Kind of governed population. */
	type: GleanPlatformUsageTargetTypeInput;
	/** Opaque, case-sensitive spend-client ID, such as glean or an external gateway spend-client ID. Case and leading or trailing padding are preserved exactly; this is not inferred from the authenticating OAuth application, prefixed, or normalized. Empty and whitespace-only IDs (including Unicode… */
	client_id?: string;
	/** Canonical user ID; valid only when type is USER. A USER target requires user_id, email, or both. */
	user_id?: string;
	/** Email address of the user, including a known alias email; valid only when type is USER. Matching is case-insensitive and resolves to the canonical user_id. When user_id is also supplied, both must identify the same user. Email is never part of the stored limit key. Responses include the user's… */
	email?: string;
	/** Canonical agent ID; required only when type is AGENT. */
	agent_id?: string;
};

/** Kind of governed population or inherited policy source. */
export type GleanPlatformUsageTargetTypeInput =
	| 'ORGANIZATION'
	| 'DEFAULT_USER'
	| 'DEFAULT_AGENT'
	| 'USER'
	| 'AGENT'
	| 'IDP_GROUP'
	| 'DEPARTMENT';

/** Unit used by a usage limit and its counters. */
export type GleanPlatformUsageUnitInput = 'USD' | 'CREDITS';

/** A filter on one user field. */
export type GleanPlatformUserFilterInput = {
	/** The user field to filter on. - name: matches users whose display_name contains the value, ignoring case and surrounding whitespace. Each value is at most 256 characters. - email: matches the user with the email, ignoring case. An alias email matches only when the list would return it in… */
	field: string;
	/** The values to match. A user matches when any value matches. */
	values: Array<string>;
	/** The only supported operator is EQUALS. Defaults to EQUALS. */
	operator?: GleanPlatformFilterOperatorInput;
};

/** An optional field group to add to each user. */
export type GleanPlatformUserIncludeInput = 'DATASOURCE_PROFILES';

export type GleanPlatformActionSummary = {
	/** Unique identifier of the action. */
	tool_id?: string | null;
	/** Display name of the action. */
	display_name?: string | null;
	/** Tool type. */
	type?: string | null;
	/** Authentication type required by the action. */
	auth_type?: string | null;
	/** Write-action execution type. */
	write_action_type?: string | null;
	/** Whether this action has been fully configured. */
	is_setup_finished?: boolean | null;
	/** Kind of knowledge the action accesses or modifies. */
	data_source?: string | null;
};

/** A request as a billing reader sees it: every PersonalLimitIncreaseRequest field, plus who resolved it and the approval's scope and breadth. */
export type GleanPlatformAdministrativeLimitIncreaseRequest = (
	| GleanPlatformRequestResolutionFields
	| {
			/** Agent request. */
			entity_type?: string | null;
			/** Ongoing approval. */
			scope?: string | null;
	  }
) &
	(
		| {
				/** Approved request. */
				status?: string | null;
		  }
		| {
				/** Pending or denied request. */
				status?: string | null;
		  }
	) & {
		/** Stored desired total monthly limit, when supplied; older requests may omit it. */
		desired_limit_amount?: GleanPlatformDesiredLimitAmount | null;
		/** Server-assigned resource identifier, distinct from the response's trace request_id. */
		request_id?: string | null;
		/** Whether the request concerns a user or an agent. */
		entity_type?: GleanPlatformRequestEntityType | null;
		/** Canonical user ID or agent ID whose limit the request concerns. */
		entity_id?: string | null;
		/** Spend client for this user or agent request. */
		client_id?: string | null;
		/** Authenticated user who created the request. */
		requester_user_id?: string | null;
		/** Stored explanation of why the increase is needed, when supplied. */
		business_justification?: string | null;
		/** Stored request month; resolution does not change this month. */
		period?: GleanPlatformRequestPeriod | null;
		/** Current stored request state. */
		status?: GleanPlatformRequestStatus | null;
		/** User who resolved the request, when recorded; older records may omit it. */
		resolved_by_user_id?: string | null;
		/** Stored additive approval amount; present exactly when status is APPROVED. */
		approved_increase_amount?: GleanPlatformRecordedApprovedAmount | null;
		/** Approval scope derived from the stored ongoing flag; present exactly when status is APPROVED. */
		scope?: GleanPlatformRequestScope | null;
		/** Stored approval breadth, only on approvals; older PERIOD approvals may omit it. AGENT ONGOING approvals, which raise the agent's own limit, always omit it. */
		resolution_target?: GleanPlatformRequestResolutionTarget | null;
		/** Stored department name, or the idp_group_id of the IdP group, for GROUP and DEPARTMENT approvals. The idp_group_id is the same ID that the IdP groups API returns. */
		resolution_target_id?: string | null;
		/** Stored resolution note, when supplied. */
		resolution_note?: string | null;
		/** Request creation time. */
		created_at?: string | null;
		/** Last stored update time; this is the resolution time for resolved requests. */
		updated_at?: string | null;
	};

/** Bounded page of the billing request queue with opaque continuation state. */
export type GleanPlatformAdministrativeRequestListResponse =
	GleanPlatformRequestListContinuation & {
		/** Requests visible to the caller under the current filters and authorization. */
		results?: Array<GleanPlatformAdministrativeLimitIncreaseRequest> | null;
		/** Whether a further page is available through next_cursor. */
		has_more?: boolean | null;
		/** Opaque nonempty continuation when has_more is true; null or omitted otherwise. */
		next_cursor?: string | null;
		/** Trace identifier for this list response, not a request resource ID. */
		request_id?: string | null;
	};

/** Single request in the billing view, with the response's trace identifier. */
export type GleanPlatformAdministrativeRequestResponse = {
	/** Authorized request at its current stored state. */
	request?: GleanPlatformAdministrativeLimitIncreaseRequest | null;
	/** Trace identifier, distinct from the resource ID. */
	request_id?: string | null;
};

/** An agent available to the authenticated user. */
export type GleanPlatformAgent = GleanPlatformAgentBase & {
	/** ID of the agent. */
	agent_id?: string | null;
	/** Agent metadata. */
	metadata?: Record<string, GleanJsonValue> | null;
	capabilities?: GleanPlatformAgentCapabilities | null;
	/** Whether the agent acts with its own identity instead of the invoking user's. Cannot be changed after the agent is created. */
	use_agent_identity?: boolean | null;
	channels?: GleanPlatformAgentChannels | null;
	/** Subagents the agent dispatches work to. Subagents cannot contain subagents. */
	subagents?: Array<GleanPlatformSubagent> | null;
	trigger?: GleanPlatformAgentTrigger | null;
	/** Whether the agent is an unpublished draft that has never been published. Omitted for a published agent. */
	is_draft?: boolean | null;
	/** Person who created the agent. Omitted when the agent hides attribution. */
	created_by?: GleanPlatformPersonReference | null;
	/** Person who last updated the agent. Omitted when the agent hides attribution. */
	updated_by?: GleanPlatformPersonReference | null;
	/** Time the agent was created. */
	created_at?: string | null;
	/** Time the agent was last updated. */
	updated_at?: string | null;
};

/** Definition fields shared by agents and subagents. */
export type GleanPlatformAgentBase = {
	/** Human-readable name. */
	name?: string | null;
	/** Description of the agent's purpose and behavior. */
	description?: string | null;
	/** System prompt the agent follows. */
	instructions?: string | null;
	/** Skills defined inline. */
	skills?: Array<GleanPlatformAgentSkill> | null;
	/** Published artifacts referenced by platform ID. Their content is not inlined in `skills` or `subagents`. */
	dependencies?: Array<GleanPlatformAgentDependency> | null;
	/** Tool providers and the subset of their tools available to the agent. */
	tools?: Array<GleanPlatformAgentToolset> | null;
	glean_search_config?: GleanPlatformAgentGleanSearchConfig | null;
	model?: GleanPlatformAgentLlmModel | null;
	/** Service credentials the agent uses to call tools. */
	service_credentials?: Array<GleanPlatformAgentServiceCredential> | null;
};

export type GleanPlatformAgentCapabilities = {
	/** Whether the agent supports messages as input. */
	'ap.io.messages'?: boolean | null;
	/** Whether the agent supports streaming output. */
	'ap.io.streaming'?: boolean | null;
};

/** Messaging channels the agent is deployed to. Requires `use_agent_identity`. */
export type GleanPlatformAgentChannels = {
	slack?: GleanPlatformAgentSlackChannel | null;
};

/** A subscribed document event and the filters that narrow it. */
export type GleanPlatformAgentContentTrigger = {
	/** Event source in enum form, for example `JIRA`. */
	datasource?: string | null;
	/** Subscribed event identifier, for example `JIRA_TICKET_CREATED`. */
	template_id?: string | null;
	/** Document type the entry watches. */
	document_type?: string | null;
	/** Seconds before an event time carried in the document at which the agent runs. Pre-event triggers only. */
	time_offset_seconds?: number | null;
	/** Filters on the document that fired the event. Every filter must match for the entry to fire. Without filters, every event for this entry fires. */
	filters?: Array<GleanPlatformAgentContentTriggerFilter> | null;
};

/** A filter on the document that fired a content trigger. Values are ORed. */
export type GleanPlatformAgentContentTriggerFilter = {
	/** `TITLE` or `CONTENT` for the document's title or body, or a facet key. */
	field?: string | null;
	operator?: GleanPlatformAgentContentTriggerFilterOperator | null;
	/** Match values. Required except for FIELD_CHANGED. */
	values?: Array<string> | null;
};

/** Operator of a content trigger filter. */
export type GleanPlatformAgentContentTriggerFilterOperator = string;

/** A published artifact the agent references by platform ID. */
export type GleanPlatformAgentDependency = {
	/** ID of the referenced artifact: the `skill_id` of a published skill when `type` is SKILL, or the `agent_id` of a published agent when `type` is AGENT. */
	id?: string | null;
	/** Type of a published artifact referenced as a dependency. */
	type?: string | null;
};

/** Status of the agent run. `requires_input` means the run paused for user input; continue it by creating a run with `USER` messages and this run's `metadata.chat_session_id`. Tool approval pauses require DURABLE execution. */
export type GleanPlatformAgentExecutionStatus = string;

export type GleanPlatformAgentGetResponse = {
	agent?: GleanPlatformAgent | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** Glean Search configuration. When omitted, Glean Search is disabled for the agent. An empty object searches all company knowledge available to the invoking user. Populated lists restrict search to the union of the listed datasource instances and URLs. */
export type GleanPlatformAgentGleanSearchConfig = {
	/** ID of a knowledge profile whose permissions Glean Search uses instead of the invoking user's permissions. */
	knowledge_profile_id?: string | null;
	/** Datasource instance names that search is restricted to. Each name selects one instance, not every instance of a datasource type. */
	datasource_instances?: Array<string> | null;
	/** Document or folder URLs that search is restricted to. Folder URLs include every document contained in the folder. */
	urls?: Array<string> | null;
};

/** A typed input of the agent, referenced from the instructions as `[[display_name]]`. */
export type GleanPlatformAgentInputField = {
	/** Label of the field and its placeholder name in the instructions. Unique within the agent. */
	display_name?: string | null;
	/** Type of an agent input field. */
	type?: string | null;
	/** Helper text describing the field. */
	description?: string | null;
	/** Pre-filled value. For SELECT fields, one of the option values. For DATE fields, a `YYYY-MM-DD` date. */
	default_value?: string | null;
	/** Whether the field accepts empty input. Defaults to false. */
	is_optional?: boolean | null;
	/** Choices of a SELECT field. */
	options?: Array<GleanPlatformAgentInputFieldOption> | null;
};

/** A choice of a SELECT input field. */
export type GleanPlatformAgentInputFieldOption = {
	/** Value substituted into the field's placeholder. */
	value?: string | null;
};

/** Agentic model the agent runs on and its reasoning effort. */
export type GleanPlatformAgentLlmModel = {
	/** Agentic model set ID. When omitted, the tenant default is used. */
	model_set_id?: string | null;
	/** Reasoning effort per turn. Defaults to ADVANCED. */
	mode?: string | null;
	/** Whether the agent follows model upgrades. When omitted, a model with a `model_set_id` is pinned, and a model without one follows the tenant default. */
	auto_upgrade?: boolean | null;
};

/** A conversation starter whose template is sent as the first chat message. */
export type GleanPlatformAgentPrompt = {
	/** Short title of the conversation starter. */
	display_name?: string | null;
	/** Chat message that starts the conversation. May contain `[[variable_name]]` placeholders. */
	template?: string | null;
};

export type GleanPlatformAgentRun = GleanPlatformAgentRunCreate & {
	status?: GleanPlatformAgentExecutionStatus | null;
};

export type GleanPlatformAgentRunCreate = {
	/** ID of the agent being run. */
	agent_id?: string | null;
	/** Input fields for an input-form triggered agent. */
	input?: Record<string, GleanJsonValue> | null;
	/** Messages passed to the agent. */
	messages?: Array<GleanPlatformMessage> | null;
	/** Metadata passed to the agent. Successful or paused runs started without conversation history return `chat_session_id`, which a later run can pass in its metadata to continue the conversation. */
	metadata?: Record<string, GleanJsonValue> | null;
};

/** Caller-safe details of an agent run execution failure. */
export type GleanPlatformAgentRunError = {
	/** Machine-readable execution failure code. */
	code?: string | null;
	/** Caller-safe execution failure description. */
	message?: string | null;
};

/** Persisted agent run snapshot with a request ID for support correlation. */
export type GleanPlatformAgentRunResponse = {
	/** Current persisted snapshot of the requested agent run. */
	run?: GleanPlatformDurableAgentRun | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** State of the persisted workflow execution. REQUIRES_INPUT is nonterminal. */
export type GleanPlatformAgentRunState = string;

/** Metadata of a persisted agent run, without its output or pending approvals. */
export type GleanPlatformAgentRunSummary = {
	/** ID of the run. Use it with the agent-scoped GET run endpoint. */
	run_id?: string | null;
	/** ID of the agent that owns the run. */
	agent_id?: string | null;
	/** Stored lifecycle state of the run. */
	state?: GleanPlatformAgentRunState | null;
	/** Timestamp when the run was first persisted. */
	created_at?: string | null;
	/** Timestamp when the run reached SUCCEEDED, FAILED, or CANCELLED. Omitted in other states. */
	ended_at?: string | null;
	/** What started the run. Omitted when the run did not record it. */
	triggered_by?: GleanPlatformAgentRunTrigger | null;
};

/** Pending approval for a specific persisted tool invocation and its arguments. */
export type GleanPlatformAgentRunToolApproval = {
	/** Identifies this specific invocation approval, not the tool definition. */
	interaction_id?: string | null;
	/** Interaction type identifying a tool execution approval request. */
	type?: string | null;
	/** Platform tool identifier when recorded. Omitted for requests without one, such as some MCP tools. */
	tool_id?: string | null;
	/** Display name of the tool requesting approval. */
	display_name?: string | null;
	/** Description of the tool associated with this approval request. */
	description?: string | null;
	/** Arguments from the persisted approval request. Older platform tools use flattened parameters. */
	arguments?: Record<string, GleanJsonValue> | null;
	/** Approval deadline, when one is set. Omitted when the approval has no expiration. */
	expires_at?: string | null;
};

/** What started an agent run. MANUAL is a user or API request, SCHEDULE is a recurring schedule, CONTENT_CHANGE is a change to indexed content, and CONTENT_SCHEDULE is a time relative to a content event such as a meeting. */
export type GleanPlatformAgentRunTrigger = string;

export type GleanPlatformAgentRunWaitResponse = {
	run?: GleanPlatformAgentRun | null;
	/** Messages returned by the run. */
	messages?: Array<GleanPlatformMessage> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** Wall-clock schedule for INPUT_FORM and CHAT_MESSAGE agents. */
export type GleanPlatformAgentSchedule = {
	/** Five-field Unix cron expression, for example `0 9 * * 1-5`. */
	frequency?: string | null;
	/** IANA time zone name, for example `America/Los_Angeles`. */
	timezone?: string | null;
	/** ISO 8601 timestamp with an explicit offset before which the schedule stays dormant. */
	start_at?: string | null;
};

export type GleanPlatformAgentSchemasResponse = {
	/** ID of the agent. */
	agent_id?: string | null;
	/** Name of the agent. */
	name?: string | null;
	/** Agent input schema in JSON Schema format. */
	input_schema?: Record<string, GleanJsonValue> | null;
	/** Agent output schema in JSON Schema format. */
	output_schema?: Record<string, GleanJsonValue> | null;
	/** Tools that the agent can invoke, when requested. */
	tools?: Array<GleanPlatformActionSummary> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** A tool selected from a tool provider. */
export type GleanPlatformAgentSelectedTool = {
	/** Name of the tool within its provider. */
	display_name?: string | null;
};

/** A service credential the agent uses. */
export type GleanPlatformAgentServiceCredential = {
	/** ID of the service credential. */
	service_credential_id?: string | null;
};

/** A skill defined inline in the agent. Reference a published skill through `dependencies` instead. */
export type GleanPlatformAgentSkill = {
	/** Human-readable skill name. */
	display_name?: string | null;
	/** Main skill content, inlined from `SKILL.md`. */
	main_content?: string | null;
	/** Additional files bundled in the skill folder. */
	files?: Array<GleanPlatformSkillSourcePreviewFile> | null;
};

/** Slack deployment of the agent. */
export type GleanPlatformAgentSlackChannel = {
	/** ID of the service credential for the Slack app. */
	service_credential_id?: string | null;
	/** Slack channels the agent is mapped to. */
	channel_mappings?: Array<GleanPlatformAgentSlackChannelMapping> | null;
	/** Instructions that decide which messages the agent engages with. */
	engagement_filter_instructions?: string | null;
	/** Whether the agent responds to mentions in channels that are not mapped. */
	allow_mentions_outside_channel_mappings?: boolean | null;
};

/** A Slack channel the agent is mapped to. */
export type GleanPlatformAgentSlackChannelMapping = {
	/** ID of the Slack channel. */
	channel_id?: string | null;
	/** Whether the agent engages with messages without being mentioned. */
	auto_engage?: boolean | null;
};

/** A tool provider and the subset of its tools available to the agent. */
export type GleanPlatformAgentToolset = {
	/** ID of the tool provider, or `native` for built-in Glean tools. */
	tool_provider_id?: string | null;
	/** Tools from the provider that are exposed to the agent. */
	selected_tools?: Array<GleanPlatformAgentSelectedTool> | null;
	/** Settings applied to every tool in this provider entry. */
	customisation_data?: {
		/** Whether tools in this entry run without asking the user for confirmation. Defaults to false. */
		skip_confirmation?: boolean | null;
	} | null;
};

/** How the agent is invoked. Applies to top-level agents only. */
export type GleanPlatformAgentTrigger = {
	/** Invocation mode of the agent. */
	type?: string | null;
	/** Typed inputs collected when the agent is invoked. Valid for INPUT_FORM and CONTENT_TRIGGER. An INPUT_FORM trigger without input fields runs with no input. */
	input_fields?: Array<GleanPlatformAgentInputField> | null;
	schedule?: GleanPlatformAgentSchedule | null;
	/** Conversation starters. Valid only for CHAT_MESSAGE. */
	prompts?: Array<GleanPlatformAgentPrompt> | null;
	/** Document events that run a CONTENT_TRIGGER agent. */
	content?: {
		/** Event subscriptions. The agent runs when any entry matches. */
		triggers?: Array<GleanPlatformAgentContentTrigger> | null;
	} | null;
};

/** A named, immutable snapshot of an agent. */
export type GleanPlatformAgentVersion = {
	/** Opaque ID of the version, unique within the agent. It is not an ordinal; do not sort or compare IDs. */
	version_id?: string | null;
	/** Name given to the version when it was created. */
	display_name?: string | null;
	/** Time the version was created. */
	created_at?: string | null;
};

/** A saved version of an agent. */
export type GleanPlatformAgentVersionGetResponse = {
	/** The saved version. */
	version?: GleanPlatformAgentVersionWithDefinition | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** A saved version of an agent and the complete agent it saved. */
export type GleanPlatformAgentVersionWithDefinition =
	GleanPlatformAgentVersion & {
		/** The agent as saved in this version. Audit fields are omitted; the version's creation time is on the version. */
		agent?: GleanPlatformAgent | null;
	};

/** One page of saved versions of an agent. */
export type GleanPlatformAgentVersionsListResponse = {
	/** Versions of the agent, newest first. */
	results?: Array<GleanPlatformAgentVersion> | null;
	/** Whether more versions are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformAgentsSearchResponse = {
	/** Agents on this page that match the search request, ordered by created_at, oldest first, and then by agent_id. Servers that predate this field send only agents, so read agents when results is absent. Becomes required when agents is removed. */
	results?: Array<GleanPlatformAgent> | null;
	/** Deprecated. Use results, which has the same contents. */
	agents?: Array<GleanPlatformAgent> | null;
	/** Whether more matching agents are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** How a usage limit budget is shared across the target population. */
export type GleanPlatformAllocationMode = string;

/** Kind of configured cap or remaining headroom. */
export type GleanPlatformAmountMode = string;

/** Response body for successfully applied usage limit policies. */
export type GleanPlatformBatchUsageLimitsResponse = {
	/** Applied usage limit policies, in the same order as the request. */
	results?: Array<GleanPlatformUsageLimit> | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** A chat resource. */
export type GleanPlatformChat = {
	/** The ID of the chat. */
	chat_id?: string | null;
	/** The stored name of the chat. Names longer than 80 Unicode code points are truncated to 80 before storage. */
	name?: string | null;
};

/** Confirmation that the cancel request was handled. */
export type GleanPlatformChatCancelResponse = {
	/** An identifier for this request. */
	request_id?: string | null;
};

export type GleanPlatformChatCitationAnnotation = {
	type?: string | null;
	sources?: Array<GleanPlatformChatCitationSource> | null;
	start_index?: number | null;
	end_index?: number | null;
	snippets?: Array<GleanPlatformChatCitationSnippet> | null;
};

export type GleanPlatformChatCitationSnippet = {
	text?: string | null;
	page_number?: number | null;
};

/** Four-variant citation source union. */
export type GleanPlatformChatCitationSource =
	| GleanPlatformChatDocumentSource
	| GleanPlatformChatPersonSource
	| GleanPlatformChatFileSource
	| GleanPlatformChatCustomEntitySource;

export type GleanPlatformChatCompletedResponse = {
	id?: GleanPlatformChatStreamResponseId | null;
	object?: string | null;
	/** RFC 3339 UTC timestamp when the response was created. */
	created_at?: string | null;
	status?: string | null;
	output?: Array<GleanPlatformChatOutputMessage> | null;
	store?: boolean | null;
	/** Present when the interaction was persisted. */
	conversation_id?: string | null;
	request_id?: string | null;
};

export type GleanPlatformChatCustomEntitySource = {
	type?: string | null;
	entity_id?: string | null;
	name?: string | null;
	title?: string | null;
	url?: string | null;
	datasource?: string | null;
};

export type GleanPlatformChatDocumentSource =
	| {
			document_id?: string | null;
	  }
	| {
			url?: string | null;
	  };

export type GleanPlatformChatFileSource = {
	type?: string | null;
	file_id?: string | null;
	title?: string | null;
	url?: string | null;
	datasource?: string | null;
};

export type GleanPlatformChatOutputMessage = {
	type?: string | null;
	role?: string | null;
	content?: Array<GleanPlatformChatOutputTextContent> | null;
};

export type GleanPlatformChatOutputTextContent = {
	type?: string | null;
	text?: string | null;
	annotations?: Array<GleanPlatformChatCitationAnnotation> | null;
};

export type GleanPlatformChatPersonSource = {
	type?: string | null;
	person_id?: string | null;
	name?: string | null;
	url?: string | null;
};

/** Platform-owned, non-persisted response envelope identifier in `resp_<uuid>` form. The same identifier is used for every event in one streamed response. */
export type GleanPlatformChatStreamResponseId = string;

/** The updated chat and request metadata. */
export type GleanPlatformChatUpdateResponse = {
	/** The updated chat. */
	chat?: GleanPlatformChat | null;
	/** An identifier for this request. */
	request_id?: string | null;
};

export type GleanPlatformContentType = string;

export type GleanPlatformDatasourceFilterInfo = {
	/** Datasource identifier usable in `POST /api/search` `datasources`. */
	datasource?: string | null;
	/** Common built-in filter fields for this datasource. May be empty. A built-in omitted here can still be valid in `POST /api/search`; see `Filter.field` for the full built-in name list. */
	filters?: Array<GleanPlatformFilterFieldInfo> | null;
};

/** A department in the Glean directory. */
export type GleanPlatformDepartment = GleanPlatformDepartmentReference;

/** A reference to a department in the Glean directory. */
export type GleanPlatformDepartmentReference = {
	/** Opaque department ID. The users and departments APIs return the same ID for the same department. A renamed department gets a new ID. */
	department_id?: string | null;
	/** Department name, exactly as the directory stores it. */
	display_name?: string | null;
};

/** Desired new total monthly limit in the applicable limit's denomination, encoded as a positive plain decimal string, not an additive increase. Required on creation when the workspace requires an amount and business justification; otherwise optional. The backend stores float32 values, not… */
export type GleanPlatformDesiredLimitAmount = string;

export type GleanPlatformDocument = {
	/** Indexed Glean store ID. Get document by ID accepts it. */
	document_id?: string | null;
	/** Permalink of the document. Pass it to get document by URL to retrieve the document again. May differ from a submitted lookup URL. */
	url?: string | null;
	/** Document title. The server returns the placeholder title, Untitled, when the source item has no title. */
	title?: string | null;
	/** Origin datasource. */
	datasource?: string | null;
	/** Datasource-specific document type. */
	document_type?: string | null;
	/** Source MIME type. Omitted when absent. */
	mime_type?: string | null;
	creator?: GleanPlatformPersonReference | null;
	owner?: GleanPlatformPersonReference | null;
	/** When the document was last modified. */
	updated_at?: string | null;
	/** When the document was created. */
	created_at?: string | null;
	/** Extracted text. Present on every found document when include contains CONTENT; omitted otherwise. A failure to retrieve requested content fails the request rather than returning a document without it. */
	content?: GleanPlatformDocumentContent | null;
};

export type GleanPlatformDocumentContent = {
	/** Extracted plain-text segments. Empty when Glean has no extracted text for the document after a complete content read. */
	full_text_list?: Array<string> | null;
};

export type GleanPlatformDocumentGetResponse = {
	document?: GleanPlatformDocument | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformDocumentsBatchResponse = {
	/** Found documents, correlated by index into document_specs. */
	results?: Array<GleanPlatformDocumentsBatchResult> | null;
	/** Complete per-item failures. Empty when every spec was found. */
	warnings?: Array<GleanPlatformDocumentsBatchWarning> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformDocumentsBatchResult = {
	/** Zero-based index into document_specs. */
	index?: number | null;
	document?: GleanPlatformDocument | null;
};

export type GleanPlatformDocumentsBatchWarning = {
	/** Warning code such as resource_not_found or invalid_parameter. */
	code?: string | null;
	/** Human-readable warning. */
	message?: string | null;
	context?: GleanPlatformDocumentsBatchWarningContext | null;
};

export type GleanPlatformDocumentsBatchWarningContext = {
	/** Zero-based index into document_specs. */
	index?: number | null;
	/** Submitted document_id when the spec was an ID. */
	document_id?: string | null;
	/** Submitted URL when the spec was a URL. Empty when the caller sent an empty url. */
	url?: string | null;
};

/** Agent run state, pending tool approvals, and output available independently of the creation request. */
export type GleanPlatformDurableAgentRun = {
	/** ID of the run, preserved across approval continuations. */
	run_id?: string | null;
	/** ID of the agent that owns the run. */
	agent_id?: string | null;
	/** Current lifecycle state of the run. */
	state?: GleanPlatformAgentRunState | null;
	/** Timestamp when the run was first persisted. */
	created_at?: string | null;
	/** Latest persisted activity timestamp across the execution and its messages, including checkpoint messages. This is not a worker heartbeat or an exact state-transition timestamp. */
	updated_at?: string | null;
	/** Execution deadline, when one is set. Not the run history retention deadline. */
	expires_at?: string | null;
	/** Unanswered tool approvals when the run is in REQUIRES_INPUT. Empty in other states. */
	pending_interactions?: Array<GleanPlatformAgentRunToolApproval> | null;
	/** Accumulated text-only agent output under the messages key, when available. */
	output?: Record<string, GleanJsonValue> | null;
	/** Caller-safe failure details when the run is in FAILED. */
	error?: GleanPlatformAgentRunError | null;
};

/** Enforcement behavior when a usage limit is reached. */
export type GleanPlatformEnforcement = string;

/** Configured-budget evaluation for a concrete target and period, not runtime admission, model eligibility, or agent-run preflight. AVAILABLE can mean that no configured policy applies; inspect applicable_policy_count and the normalized target and exact period echo. Optional used_by_unit reports… */
export type GleanPlatformEvaluateUsageLimitResponse = {
	/** Normalized concrete ORGANIZATION, USER, or AGENT evaluated. USER targets contain the canonical user_id, not the supplied alias ID or email. Included even when no configured policies apply. */
	target?: GleanPlatformUsageTarget | null;
	/** Exact evaluated period; target.client_id preserves case and padding. */
	period?: GleanPlatformPeriod | null;
	/** Active restrictions, combined by intersection. Empty when unrestricted. */
	restrictions?: Array<GleanPlatformUsageRestriction> | null;
	/** Number of applicable configured policies returned in evaluated_limits, including UNLIMITED policies. Zero explicitly means no returned policy matched, not an unlimited configured rule. Non-admin evaluation excludes shared budgets. Included even when zero. */
	applicable_policy_count?: number | null;
	/** Present only for AGENT, including without configured policies. Existing clientless AGENT counters, never relabeled as selected-client usage. Omitted, as unknown, when the counters are unavailable. */
	aggregate_usage?: GleanPlatformUsageAggregateUsage | null;
	/** Live accrued usage for exactly the normalized USER or ORGANIZATION and selected app in the current UTC calendar month. When present, contains USD then CREDITS, including zero amounts and when no policy applies. AGENT omits this field until exact per-app counters are ready; existing agent policy… */
	used_by_unit?: Array<GleanPlatformUsageUsedValue> | null;
	/** Overall configured-budget status across all applicable limits, not runtime admission. On non-admin evaluation this includes shared budgets that are not returned: BLOCKED with remaining effective_limits headroom means a shared budget is exhausted. Shared soft limits never cause WARNING there.… */
	decision?: GleanPlatformUsageLimitDecision | null;
	/** Categories of limit that make decision WARNING or BLOCKED, BLOCKED causes first. Empty exactly when decision is AVAILABLE. Each distinct decision, budget_scope, and source_type appears once. A SHARED cause with decision BLOCKED means usage is unavailable even when effective_limits shows… */
	decision_causes?: Array<GleanPlatformUsageDecisionCause> | null;
	/** Tightest visible remaining budget per finite unit, ordered USD then CREDITS. remaining is headroom after accrued usage and approved one-period grants, not a configured cap. Units are never combined or converted. When no visible finite policy applies, contains a single UNLIMITED entry without… */
	effective_limits?: Array<GleanPlatformUsageHeadroomValue> | null;
	/** Per-rule evaluation details; non-admin evaluation omits shared budgets. */
	evaluated_limits?: Array<GleanPlatformEvaluatedLimit> | null;
	/** ISO 8601 timestamp of when usage counters were read. */
	evaluated_at?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** Evaluation details for one independently applicable usage limit. */
export type GleanPlatformEvaluatedLimit = (
	| {
			/** Finite configured cap. */
			value?: {
				/** Whether the limit has a finite cap or is unlimited. */
				mode?: string | null;
			} | null;
	  }
	| {
			/** Unlimited configured cap. */
			value?: {
				/** Whether the limit has a finite cap or is unlimited. */
				mode?: string | null;
			} | null;
	  }
) & {
	/** Configured source of this limit. Default and group policies retain their source population; used is the concrete evaluated user's or agent's counter. Non-admin evaluation withholds IdP-group identities but returns the limit value, counter, and decision of every policy it lists. */
	target?: GleanPlatformUsagePolicySourceTarget | null;
	/** Counter period; target.client_id identifies client scope and is omitted for aggregate agent rules. */
	period?: GleanPlatformPeriod | null;
	/** Actions active at current usage, with their inheritance source. */
	active_actions?: Array<GleanPlatformEvaluatedUsageLimitAction> | null;
	/** Next threshold action; hard limits include an implicit BLOCK at 100 percent. */
	next_action?: GleanPlatformEvaluatedUsageLimitAction | null;
	/** Configured cap before approved one-period grants; value.amount is not remaining headroom. */
	value?: GleanPlatformUsageLimitValue | null;
	/** Decimal amount of accrued usage for this limit in used_unit. */
	used?: string | null;
	/** Resolved counter denomination, including when value.mode is UNLIMITED. */
	used_unit?: GleanPlatformUsageUnit | null;
	/** The cap this rule enforces in the current period: configured cap plus approved current-period grants. Present for FINITE rules and omitted for UNLIMITED rules. Show usage as used against current_period_amount; used can exceed it once a rule is over its limit. */
	current_period_amount?: string | null;
	/** This rule's nonnegative headroom: current_period_amount minus used, floored at zero. Present for FINITE rules and omitted for UNLIMITED rules. Over the limit, used + remaining exceeds current_period_amount. This is independent of the tightest effective_limits[].remaining and is not runtime… */
	remaining?: string | null;
	/** Decision for this limit. */
	decision?: GleanPlatformUsageLimitDecision | null;
};

/** Active or upcoming threshold action on a resolved limit. */
export type GleanPlatformEvaluatedUsageLimitAction = {
	/** Action kind, including response-only BLOCK. */
	type?: GleanPlatformUsageLimitActionType | null;
	/** Percent of the resolved base limit for NOTIFY, or the limit plus current-period approved increases for RESTRICT_MODELS and BLOCK. Premium thresholds retain runtime float32 rounding; BLOCK uses exact micro-unit counters. */
	at_percent?: number | null;
	/** Model allowlist for RESTRICT_MODELS. */
	allow?: GleanPlatformUsageModelFilter | null;
	/** Source of an inherited action; omitted for local and implicit actions. */
	inherited_from?: GleanPlatformUsagePolicySourceTarget | null;
};

export type GleanPlatformFilterFieldInfo = {
	/** Field name usable in the `filters` array for `POST /api/search`. */
	field?: string | null;
	/** Open field-type string. Current values are `STRING` for text and keyword fields and `USER` for people fields (`owner`, `from`, `author`, `assignee`, `reporter`, `mentions`). Clients must tolerate unknown values. */
	type?: string | null;
	/** Comparison operators supported for this field. Built-in fields expose `EQUALS` and `NOT_EQUALS`. */
	operators?: Array<GleanPlatformFilterOperator> | null;
	/** Suggested filter values observed for the supplied `query`. Omitted in catalog-only responses. Present as an array, including `[]`, when `query` is provided. Values are a bounded, non-exhaustive sample in search-provider order and may include duplicates; blank values are omitted. No additional… */
	values?: Array<string> | null;
};

/** Supported filter operator. */
export type GleanPlatformFilterOperator = string;

/** One department. */
export type GleanPlatformGetDepartmentResponse = {
	department?: GleanPlatformDepartment | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One IdP group. */
export type GleanPlatformGetIdpGroupResponse = {
	/** The IdP group identified by the requested idp_group_id. */
	idp_group?: GleanPlatformIdpGroup | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One OAuth client. */
export type GleanPlatformGetOAuthClientResponse = {
	/** The OAuth client. */
	client?: GleanPlatformOAuthClient | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One user. */
export type GleanPlatformGetUserResponse = {
	/** The requested user. */
	user?: GleanPlatformUser | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** An IdP group in the Glean directory. */
export type GleanPlatformIdpGroup = GleanPlatformIdpGroupReference & {
	/** The identity provider datasource that the group comes from, for example "okta", "gdrive", or "o365". */
	provider?: string | null;
	/** The datasource instance that the group comes from, for example "okta". A provider can have more than one instance. */
	provider_instance?: string | null;
};

/** Opaque IdP group ID. The same group always gets the same ID. Callers must not parse or build it. */
export type GleanPlatformIdpGroupId = string;

/** A reference to an identity provider (IdP) group in the Glean directory. */
export type GleanPlatformIdpGroupReference = {
	/** Opaque IdP group ID. The same group always gets the same ID. Callers must not parse or build it. */
	idp_group_id?: GleanPlatformIdpGroupId | null;
	/** Group name from the identity provider. When the provider has no display name, this is the group's name or ID in the provider. */
	display_name?: string | null;
};

/** Settings that govern usage limit increase requests. */
export type GleanPlatformLimitIncreaseRequestSettings = {
	/** Whether a business justification is required when requesting a usage limit increase. */
	business_justification?: string | null;
};

/** One page of agents. */
export type GleanPlatformListAdminAgentsResponse = {
	/** The agents on this page, ordered by name and then by agent_id. Only about the first 2 KB of a name is compared, less when agent_id is long, so names that share that leading part are ordered by agent_id. */
	results?: Array<GleanPlatformAgent> | null;
	/** Whether more agents are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One page of the authenticated user's runs of an agent. */
export type GleanPlatformListAgentRunsResponse = {
	/** The runs on this page, newest first, ordered by created_at and then by run_id. */
	results?: Array<GleanPlatformAgentRunSummary> | null;
	/** Whether more runs are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One page of departments. */
export type GleanPlatformListDepartmentsResponse = {
	/** The departments on this page, ordered by display_name and then by department_id. Only about the first 2 KB of a name is compared, less when department_id is long, so names that share that leading part are ordered by department_id. */
	results?: Array<GleanPlatformDepartment> | null;
	/** Whether more departments are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One page of IdP groups. */
export type GleanPlatformListIdpGroupsResponse = {
	/** The IdP groups on this page, ordered by display_name and then by idp_group_id. Only about the first 2 KB of a name is compared, less when idp_group_id is long, so names that share that leading part are ordered by idp_group_id. */
	results?: Array<GleanPlatformIdpGroup> | null;
	/** Whether more IdP groups are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One page of OAuth clients. */
export type GleanPlatformListOAuthClientsResponse = {
	/** The clients on this page, ordered by display_name and then by client_id. Only about the first 2 KB of a name is compared, less when client_id is long, so names that share that leading part are ordered by client_id. */
	results?: Array<GleanPlatformOAuthClient> | null;
	/** Whether more clients are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** Response body for listing configured usage limits. */
export type GleanPlatformListUsageLimitsResponse = {
	/** Up to page_size matching configured limits. The service scans past omitted rules to fill the page unless the collection is exhausted. Continue with next_cursor and the same filters while has_more is true. */
	results?: Array<GleanPlatformUsageLimit> | null;
	/** Whether more rules remain to scan; later pages may contain no matching results. */
	has_more?: boolean | null;
	/** Opaque cursor; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** One page of users. */
export type GleanPlatformListUsersResponse = {
	/** The users on this page, ordered by display_name and then by user_id. Only about the first 2 KB of a name is compared, less when user_id is long, so names that share that leading part are ordered by user_id. */
	results?: Array<GleanPlatformUser> | null;
	/** Whether more users are available after this page. */
	has_more?: boolean | null;
	/** Opaque cursor for the next page; null or absent when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

export type GleanPlatformMessage = {
	role?: GleanPlatformMessageRole | null;
	/** Content blocks in the message. */
	content?: Array<GleanPlatformMessageTextBlock> | null;
};

/** Role of the message author. */
export type GleanPlatformMessageRole = string;

export type GleanPlatformMessageTextBlock = {
	/** Text content. */
	text?: string | null;
	type?: GleanPlatformContentType | null;
	annotations?: Array<GleanPlatformChatCitationAnnotation> | null;
};

/** A model configured for the caller. */
export type GleanPlatformModel = {
	id?: GleanPlatformModelId | null;
	/** Human-readable name for the model. */
	display_name?: string | null;
	/** Organization that created the model. */
	creator?: string | null;
	/** Description of the model. Omitted when the deployment has none. */
	description?: string | null;
	endpoints?: GleanPlatformModelEndpoints | null;
};

/** The model is usable with Platform chat, and `POST /api/chat` accepts it as `model`. When `chat` is present, `POST /api/chat` does not reject the model at `/model`, except across a deployment change. Other request checks still apply, and the access check runs before the model check. Acceptance… */
export type GleanPlatformModelChatEndpoint = {
	/** Reasoning efforts that `POST /api/chat` accepts for this model as `reasoning_effort`, ordered from least to most. The list comes from the chat decision for the caller. `POST /api/chat` does not reject a listed effort at `/reasoning_effort`, except across a deployment change. Other request checks… */
	reasoning_efforts?: Array<GleanPlatformReasoningEffort> | null;
};

/** The Platform endpoints that accept this model, one property per endpoint. A property is absent when that endpoint does not accept the model. For a caller that passes the access check, a model without `chat` is rejected at `/model` by `POST /api/chat`. Other request checks still apply. Clients… */
export type GleanPlatformModelEndpoints = {
	chat?: GleanPlatformModelChatEndpoint | null;
};

/** Opaque model identifier: the internal model enum name (for example `GPT5_6_LUNA`). Case-sensitive; never parse it. */
export type GleanPlatformModelId = string;

/** A paginated list of models configured for the caller. */
export type GleanPlatformModelsListResponse = {
	/** Models configured for the caller, ordered by `id`. */
	results?: Array<GleanPlatformModel> | null;
	/** Whether additional results are available. */
	has_more?: boolean | null;
	/** Cursor for the next page, or null when no more results are available. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** Settings for resolving limits across multiple memberships. */
export type GleanPlatformMultipleMembershipResolutionSettings = {
	/** Resolution settings for the per-member limit family. */
	per_member?: GleanPlatformPerMemberSettings | null;
};

/** An OAuth client that an admin created for the workspace. */
export type GleanPlatformOAuthClient = {
	/** The OAuth client_id that the client sends to the authorization server. This is not the ID that usage records and usage limits use; see ai_gateway.usage_client_id. */
	client_id?: string | null;
	/** The client name that admins gave the client, or client_id when it has no name. */
	display_name?: string | null;
	/** How the client was registered. */
	registration_type?: GleanPlatformOAuthClientRegistrationType | null;
	/** Whether the client can keep a secret. Absent when it is not set. */
	client_type?: GleanPlatformOAuthClientType | null;
	/** The OAuth grant types that the client can use. */
	grant_types?: Array<GleanPlatformOAuthGrantType> | null;
	/** How the client authenticates to the token endpoint. Absent when it is not set. */
	token_endpoint_auth_method?: GleanPlatformOAuthTokenEndpointAuthMethod | null;
	/** The redirect URIs that the client can use. */
	redirect_uris?: Array<string> | null;
	/** Whether the client is enabled. A client that an admin disabled cannot authenticate. */
	is_enabled?: boolean | null;
	/** When the client was created. Absent when it is not known. */
	created_at?: string | null;
	/** LLM Gateway details. Present only when the client can call the Glean LLM Gateway. */
	ai_gateway?: GleanPlatformOAuthClientAiGateway | null;
};

/** LLM Gateway details of an OAuth client. */
export type GleanPlatformOAuthClientAiGateway = {
	/** The spend-client ID that usage records and usage limits use for this client. Send it as the client_id of a usage limit. It is an opaque, case-sensitive string; do not build it from client_id. */
	usage_client_id?: string | null;
	/** The apps that the client is set up for, in alphabetical order. Empty when no app is recorded for the client. */
	supported_apps?: Array<GleanPlatformOAuthClientSupportedApp> | null;
};

/** How an OAuth client was registered. */
export type GleanPlatformOAuthClientRegistrationType = string;

/** An app that an LLM Gateway client is set up for. */
export type GleanPlatformOAuthClientSupportedApp = string;

/** Whether an OAuth client can keep a secret. */
export type GleanPlatformOAuthClientType = string;

/** An OAuth grant type. */
export type GleanPlatformOAuthGrantType = string;

/** How an OAuth client authenticates to the token endpoint. */
export type GleanPlatformOAuthTokenEndpointAuthMethod = string;

/** Resolution settings for the per-member limit family. */
export type GleanPlatformPerMemberSettings = {
	/** How to resolve effective usage limits when a user belongs to multiple IdP groups. */
	idp_groups?: string | null;
};

/** Period over which usage is counted for a limit. */
export type GleanPlatformPeriod = {
	/** Kind of usage period. */
	type?: GleanPlatformPeriodType | null;
};

/** Kind of period over which usage is counted. */
export type GleanPlatformPeriodType = string;

/** A lightweight reference to a person, used where a payload merely points at someone. */
export type GleanPlatformPersonReference = {
	/** Opaque Glean person ID. */
	id?: string | null;
	/** Display name. */
	name?: string | null;
};

/** Person employment status or account type. */
export type GleanPlatformPersonType = string;

/** A request as its requester or agent editor sees it: the outcome, approved amount, and note, but not who resolved it or how broadly. The Glean app shows those details only to billing readers, through AdministrativeLimitIncreaseRequest. */
export type GleanPlatformPersonalLimitIncreaseRequest = (
	| {
			/** Approved request. */
			status?: string | null;
	  }
	| {
			/** Pending or denied request. */
			status?: string | null;
	  }
) & {
	/** Stored desired total monthly limit, when supplied; older requests may omit it. */
	desired_limit_amount?: GleanPlatformDesiredLimitAmount | null;
	/** Server-assigned resource identifier, distinct from the response's trace request_id. */
	request_id?: string | null;
	/** Whether the request concerns a user or an agent. */
	entity_type?: GleanPlatformRequestEntityType | null;
	/** Canonical user ID or agent ID whose limit the request concerns. */
	entity_id?: string | null;
	/** Spend client for this user or agent request. */
	client_id?: string | null;
	/** Authenticated user who created the request. */
	requester_user_id?: string | null;
	/** Stored explanation of why the increase is needed, when supplied. */
	business_justification?: string | null;
	/** Stored request month; resolution does not change this month. */
	period?: GleanPlatformRequestPeriod | null;
	/** Current stored request state. */
	status?: GleanPlatformRequestStatus | null;
	/** Stored additive approval amount; present exactly when status is APPROVED. */
	approved_increase_amount?: GleanPlatformRecordedApprovedAmount | null;
	/** Stored resolution note, when supplied. */
	resolution_note?: string | null;
	/** Request creation time. */
	created_at?: string | null;
	/** Last stored update time; this is the resolution time for resolved requests. */
	updated_at?: string | null;
};

/** Bounded page of the caller's own requests with opaque continuation state. */
export type GleanPlatformPersonalRequestListResponse =
	GleanPlatformRequestListContinuation & {
		/** Requests visible to the caller under the current filters and authorization. */
		results?: Array<GleanPlatformPersonalLimitIncreaseRequest> | null;
		/** Whether a further page is available through next_cursor. */
		has_more?: boolean | null;
		/** Opaque nonempty continuation when has_more is true; null or omitted otherwise. */
		next_cursor?: string | null;
		/** Trace identifier for this list response, not a request resource ID. */
		request_id?: string | null;
	};

/** Single request in the personal view, with the response's trace identifier. */
export type GleanPlatformPersonalRequestResponse = {
	/** Authorized request at its current stored state. */
	request?: GleanPlatformPersonalLimitIncreaseRequest | null;
	/** Trace identifier, distinct from the resource ID. */
	request_id?: string | null;
};

/** How much reasoning a model applies to a turn, from least effort to most. */
export type GleanPlatformReasoningEffort = string;

/** Recorded additive amount in the applicable rule's denomination, encoded as a plain decimal string. Positive for approved increases; negative for an administrator's PERIOD decrease of the current period's approved increases. The backend stores float32 values, not arbitrary-precision decimals. */
export type GleanPlatformRecordedApprovedAmount = string;

/** Whether the request concerns a user or an agent. */
export type GleanPlatformRequestEntityType = string;

/** Continuation availability must agree with the cursor. */
export type GleanPlatformRequestListContinuation =
	| {
			/** Further-page discriminator. */
			has_more?: boolean | null;
			/** Opaque nonempty cursor for the next authorized page. */
			next_cursor?: string | null;
	  }
	| {
			/** Last-page discriminator. */
			has_more?: boolean | null;
			/** If present on the last page, the cursor must be null. */
			next_cursor?: null;
	  };

/** UTC calendar month in YYYY-MM format, assigned by the server at creation. */
export type GleanPlatformRequestPeriod = string;

/** Valid input and response combinations: PERIOD may omit both fields; USER and ALL forbid an identifier; GROUP requires the idp_group_id that the IdP groups API returns; DEPARTMENT requires a nonempty explicit department name. ONGOING requires a resolution target. */
export type GleanPlatformRequestResolutionFields =
	| {
			/** Only PERIOD can omit the resolution target when scope is present. */
			scope?: string | null;
	  }
	| {
			/** User or organization approval breadth. */
			resolution_target?: string | null;
	  }
	| {
			/** Group or department approval breadth. */
			resolution_target?: string | null;
			/** The idp_group_id of an IdP group, or an explicit department name. */
			resolution_target_id?: GleanJsonValue | null;
	  };

/** Breadth of the approved increase; GROUP identifies an IdP group. */
export type GleanPlatformRequestResolutionTarget = string;

/** PERIOD records a decision for the stored request month; approval requires the current UTC month. Existing enforcement consumes eligible USER and AGENT current-period grants without changing standing rules; no capacity is added for other targets. ONGOING identifies a standing-rule approval in… */
export type GleanPlatformRequestScope = string;

/** Stored request state. */
export type GleanPlatformRequestStatus = string;

/** Response body for resetting a usage limit. */
export type GleanPlatformResetUsageLimitsResponse = {
	/** Whether the matching usage limit configuration was removed. */
	is_configuration_removed?: boolean | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

export type GleanPlatformResult = {
	/** Canonical URL of the result. */
	url?: string | null;
	/** Display title. For a conversation, this is a title built from the participants, such as "Alice and Bob", including when the indexed title is the message body. When the result has no title, the server returns Untitled. */
	title?: string | null;
	/** Query-relevant plain-text excerpts from the result body. */
	snippets?: Array<string> | null;
	/** The datasource this result originates from. */
	datasource?: string | null;
	/** The document type within the datasource. */
	document_type?: string | null;
	creator?: GleanPlatformPersonReference | null;
	owner?: GleanPlatformPersonReference | null;
	/** When the result was last modified. */
	updated_at?: string | null;
	/** When the result was created. */
	created_at?: string | null;
};

export type GleanPlatformSearchFiltersResponse = {
	/** Datasources visible to the authenticated user. Each `datasource` is an identifier you can pass to `POST /api/search` `datasources`. An empty array means no visible datasources. */
	datasources?: Array<GleanPlatformDatasourceFilterInfo> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSearchResponse = {
	/** Ordered list of ranked document results. People cards, Q&A blocks, and other UI-only result types are not included. */
	results?: Array<GleanPlatformResult> | null;
	/** Indicates whether additional pages of results are available. */
	has_more?: boolean | null;
	/** Opaque token to pass as `cursor` in the next request. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
	/** Non-blocking warnings for this response. Required; use `[]` when there are none. Clients must tolerate unknown warning codes. `results_incomplete` means some results may be unavailable for the requested datasource scope while `results`, `has_more`, and `next_cursor` remain present. Warning… */
	warnings?: Array<GleanPlatformWarning> | null;
};

/** Measured spend observed in one pinned stored snapshot, not live counters, certified export completeness, verified absent usage or a final invoice. Source freshness and historical coverage are unknown when unsupported. Legacy rows without a unit use the app's current-plan fallback frozen at read… */
export type GleanPlatformSearchUsageResponse = {
	/** Scope measured for this query, derived from its user_id and agent_id filters: ORGANIZATION, USER with canonical user_id and known email, or AGENT. */
	target?: GleanPlatformUsageTarget | null;
	/** Requested page of observed buckets, at most page_size. */
	results?: Array<GleanPlatformUsageSearchBucket> | null;
	/** Totals over all observed stored rows matching this query across every page; USD then CREDITS, observed units only. */
	totals?: Array<GleanPlatformUsageUsedValue> | null;
	/** Bucket count across every page; present only with TOTAL_COUNT. */
	total_count?: number | null;
	/** Resolved inclusive-start, exclusive-end UTC interval. */
	time_range?: GleanPlatformUsageSearchTimeRange | null;
	/** Last completed source refresh when supported, otherwise null; read selection time is not source freshness. */
	data_updated_at?: string | null;
	/** Earliest historical coverage when supported for this scope, otherwise null; an empty result does not verify absent usage. */
	earliest_available_at?: string | null;
	/** With DISPLAY_NAMES, labels for grouped IDs on this page only, hydrated outside the shared measured-data cache. */
	labels?: GleanPlatformUsageSearchLabels | null;
	/** Whether another page exists in the pinned snapshot. */
	has_more?: boolean | null;
	/** Opaque continuation cursor, or null when has_more is false. */
	next_cursor?: string | null;
	/** Request identifier for troubleshooting. */
	request_id?: string | null;
};

export type GleanPlatformSkill = {
	/** Glean skill ID. */
	skill_id?: string | null;
	/** Human-readable skill name. */
	display_name?: string | null;
	/** Human-readable skill description. */
	description?: string | null;
	/** Latest major version number for the skill. */
	latest_version?: number | null;
	/** Latest minor version number for the skill. */
	latest_minor_version?: number | null;
	status?: GleanPlatformSkillStatus | null;
	origin?: GleanPlatformSkillOrigin | null;
	source_provenance?: GleanPlatformSkillSourceProvenance | null;
	owner?: GleanPlatformPersonReference | null;
	/** Time the skill was created. */
	created_at?: string | null;
	/** Time the skill was last updated. */
	updated_at?: string | null;
};

export type GleanPlatformSkillCreateResponse = {
	skill?: GleanPlatformSkill | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillGetResponse = {
	skill?: GleanPlatformSkill | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillImportResponse = {
	/** Imported skills in request order. The import is atomic: either every source persists or none does. */
	skills?: Array<GleanPlatformSkill> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** Source category for the skill. */
export type GleanPlatformSkillOrigin = string;

export type GleanPlatformSkillSourcePreview = {
	/** Skill name parsed from SKILL.md frontmatter. */
	display_name?: string | null;
	/** Skill description parsed from SKILL.md frontmatter. */
	description?: string | null;
	/** Resolved URL for this skill within the source. */
	source_url?: string | null;
	/** Commit SHA used to produce the preview. */
	commit_sha?: string | null;
	/** SKILL.md content fetched as part of the preview. */
	main_content?: string | null;
	/** Supporting files fetched with the skill. */
	files?: Array<GleanPlatformSkillSourcePreviewFile> | null;
	/** Relative paths discovered for the skill. */
	file_tree?: Array<string> | null;
};

export type GleanPlatformSkillSourcePreviewFailure = {
	/** Resolved URL for the entry that could not be previewed. */
	source_url?: string | null;
	code?: GleanPlatformSkillSourcePreviewFailureCode | null;
	/** Safe explanation of why the entry was excluded. */
	detail?: string | null;
};

/** Stable machine-readable reason a discovered entry was excluded. */
export type GleanPlatformSkillSourcePreviewFailureCode = string;

/** A supporting file bundled with a skill. */
export type GleanPlatformSkillSourcePreviewFile = {
	/** Relative path within the skill bundle. */
	path?: string | null;
	/** UTF-8 file content. */
	content?: string | null;
};

export type GleanPlatformSkillSourcePreviewResponse = {
	/** Valid skills discovered at the source URL. */
	skills?: Array<GleanPlatformSkillSourcePreview> | null;
	/** Discovered entries that could not be included in the preview. */
	failures?: Array<GleanPlatformSkillSourcePreviewFailure> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillSourceProvenance = {
	/** URL of the external source the skill was imported from. */
	source_url?: string | null;
	/** Source commit SHA for the imported skill. */
	commit_sha?: string | null;
	/** Time the skill was imported. */
	imported_at?: string | null;
	/** Time the skill was last synced from its source. */
	last_synced_at?: string | null;
	sync_status?: GleanPlatformSkillSyncStatus | null;
	/** Human-readable sync failure reason, present only when sync_status is SYNC_FAILED. */
	sync_error?: string | null;
};

/** The caller's effective activation. The owner sees the skill's stored status. Another caller sees their personal setting, or DISABLED when they have none. DRAFT is the stored draft state and is not set by update. Effective activation may also reflect workspace governance policy. */
export type GleanPlatformSkillStatus = string;

export type GleanPlatformSkillSyncResponse = {
	/** Git commit SHA now associated with the skill. */
	commit_sha?: string | null;
	/** Whether this request created a new skill version. */
	is_updated?: boolean | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** Current external-source sync status. */
export type GleanPlatformSkillSyncStatus = string;

export type GleanPlatformSkillUpdateResponse = {
	skill?: GleanPlatformSkill | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillValidationFile = {
	/** Normalized relative path in the skill bundle. */
	path?: string | null;
	/** File size in bytes. */
	size_bytes?: number | null;
	/** Whether this file is the skill manifest. */
	is_manifest?: boolean | null;
};

export type GleanPlatformSkillValidationMetadata = {
	/** Skill name parsed from SKILL.md frontmatter. */
	display_name?: string | null;
	/** Skill description parsed from SKILL.md frontmatter. */
	description?: string | null;
};

export type GleanPlatformSkillValidationResponse = {
	metadata?: GleanPlatformSkillValidationMetadata | null;
	/** Normalized files in the bundle after stripping an optional single root folder. */
	files?: Array<GleanPlatformSkillValidationFile> | null;
	/** Non-blocking validation warnings. */
	warnings?: Array<GleanPlatformWarning> | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillVersion = {
	/** Glean skill ID. */
	skill_id?: string | null;
	/** Major version number. */
	version?: number | null;
	/** Minor version number. */
	minor_version?: number | null;
	/** Whether this is the latest version of the skill. */
	is_latest?: boolean | null;
	created_by?: GleanPlatformPersonReference | null;
	/** Person who last saved this version. */
	updated_by?: GleanPlatformPersonReference | null;
	/** Time this version was created. */
	created_at?: string | null;
	/** Time this version was last updated. */
	updated_at?: string | null;
	source_provenance?: GleanPlatformSkillSourceProvenance | null;
};

export type GleanPlatformSkillVersionCreateResponse = {
	version?: GleanPlatformSkillVersion | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillVersionGetResponse = {
	version?: GleanPlatformSkillVersion | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillVersionsListResponse = {
	/** Versions available for the skill. */
	results?: Array<GleanPlatformSkillVersion> | null;
	/** Whether additional results are available. */
	has_more?: boolean | null;
	/** Cursor for the next page, or null when no more results are available. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformSkillsListResponse = {
	/** Skills available to the user. */
	results?: Array<GleanPlatformSkill> | null;
	/** Whether additional results are available. */
	has_more?: boolean | null;
	/** Cursor for the next page, or null when no more results are available. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

/** An isolated execution unit that its parent agent dispatches work to. A subagent has no trigger, channels, or subagents of its own, and its dependencies may only reference published skills. */
export type GleanPlatformSubagent = GleanPlatformAgentBase & {
	/** ID of the subagent, unique within its parent agent. It is not an agent ID and cannot be used with other Agents APIs. */
	subagent_id?: string | null;
};

/** Filter results to those last updated within this range. */
export type GleanPlatformTimeRange = {
	/** Inclusive lower bound in ISO 8601 format. */
	start?: string | null;
	/** Exclusive upper bound in ISO 8601 format. */
	end?: string | null;
};

export type GleanPlatformTrigger = {
	/** ID of the trigger. */
	trigger_id?: string | null;
	/** ID of the preset this trigger was created from. */
	preset_id?: string | null;
	/** Optional caller-supplied note describing this trigger. */
	description?: string | null;
	status?: GleanPlatformTriggerStatus | null;
	/** Values supplied for the preset's inputs. */
	inputs?: Record<string, GleanJsonValue> | null;
	delivery?: GleanPlatformTriggerDelivery | null;
	/** Time the trigger was created. */
	created_at?: string | null;
	/** Time the trigger was last updated. */
	updated_at?: string | null;
};

/** Optional caller credential sent as an HTTP auth header on each delivery, in addition to the HMAC signature. Lets the receiving endpoint authenticate the request. On update, omit `auth` to preserve the existing credential; there is no in-place removal — recreate the trigger to remove auth. */
export type GleanPlatformTriggerAuth = {
	/** Credential scheme. */
	type?: string | null;
};

export type GleanPlatformTriggerDelivery = {
	/** HTTPS URL that signed events are delivered to. */
	webhook_url?: string | null;
	auth?: GleanPlatformTriggerAuth | null;
};

/** A content event a trigger can fire on. */
export type GleanPlatformTriggerEvent = {
	event_type?: GleanPlatformTriggerEventType | null;
	/** Datasource the event originated from. */
	datasource?: string | null;
	reason?: GleanPlatformTriggerEventReason | null;
	/** Datasource-specific object type. */
	doc_type?: string | null;
	/** Identifier of the document the event is about. */
	doc_id?: string | null;
	/** Link to the document in its source system. */
	view_url?: string | null;
	/** Title of the document, or the subject for email. */
	title?: string | null;
	/** When the event happened at the source: the document's own change timestamp for a document change, and the scheduled time for a content schedule. Omitted when the source did not supply one. */
	event_time?: string | null;
};

/** Why the event fired. */
export type GleanPlatformTriggerEventReason = string;

export type GleanPlatformTriggerEventSearchResponse = {
	/** Matching events, most recent first. */
	results?: Array<GleanPlatformTriggerEvent> | null;
	/** Whether more events matched than were returned. Raise `page_size` to see more; cursor-based paging is not offered yet. */
	has_more?: boolean | null;
	/** Unique identifier for this request, for support and debugging. */
	request_id?: string | null;
};

/** The kind of event. */
export type GleanPlatformTriggerEventType = string;

export type GleanPlatformTriggerGetResponse = {
	trigger?: GleanPlatformTrigger | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformTriggerListResponse = {
	/** Triggers owned by the caller. */
	results?: Array<GleanPlatformTrigger> | null;
	/** Whether additional results are available. */
	has_more?: boolean | null;
	/** Cursor for the next page, or null when no more results are available. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformTriggerPreset = GleanPlatformTriggerPresetSummary & {
	/** Inputs the caller may supply when creating a trigger from this preset. */
	inputs?: Array<GleanPlatformTriggerPresetInput> | null;
};

export type GleanPlatformTriggerPresetGetResponse = {
	trigger_preset?: GleanPlatformTriggerPreset | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformTriggerPresetInput = {
	/** Identifier of the input, supplied as a key in the trigger's `inputs`. */
	field?: string | null;
	type?: GleanPlatformTriggerPresetInputType | null;
	/** Human-readable name for the input. */
	display_name?: string | null;
	/** Whether the caller must supply a value for this input. */
	is_required?: boolean | null;
	/** Bounded initial set of selectable values for a picklist input. Omitted entirely for free-text inputs. */
	values?: Array<GleanPlatformTriggerPresetInputValue> | null;
	/** Whether additional selectable values were omitted from `values`. When true, use GET /trigger-presets/{preset_id}/input-values with a query to narrow the result set. */
	is_truncated?: boolean | null;
};

/** Type of a preset input. */
export type GleanPlatformTriggerPresetInputType = string;

export type GleanPlatformTriggerPresetInputValue = {
	/** The exact value to send in the trigger's `inputs` for this choice (e.g. a channel name, a user's email, etc). */
	value?: string | null;
	/** Human-readable name for this value. */
	display_name?: string | null;
};

export type GleanPlatformTriggerPresetInputValueListResponse = {
	/** The bounded set of selectable values matching the query. */
	results?: Array<GleanPlatformTriggerPresetInputValue> | null;
	/** Whether additional matches were omitted. When true, refine `query` to narrow the result set. */
	is_truncated?: boolean | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformTriggerPresetListResponse = {
	/** Trigger presets available to the caller. */
	results?: Array<GleanPlatformTriggerPresetSummary> | null;
	/** Whether additional results are available. */
	has_more?: boolean | null;
	/** Cursor for the next page, or null when no more results are available. */
	next_cursor?: string | null;
	/** Platform-generated request ID for support correlation. */
	request_id?: string | null;
};

export type GleanPlatformTriggerPresetSummary = {
	/** ID of the preset. Pass this when creating a trigger. */
	preset_id?: string | null;
	/** Datasource the preset fires on. */
	datasource?: string | null;
	/** Human-readable preset name. */
	display_name?: string | null;
	/** Human-readable description of when the preset fires. */
	description?: string | null;
};

/** Current trigger lifecycle state. */
export type GleanPlatformTriggerStatus = string;

/** Response envelope for an upserted usage limit. */
export type GleanPlatformUpsertUsageLimitResponse = {
	/** The normalized usage limit. */
	usage_limit?: GleanPlatformUsageLimit | null;
	/** Request identifier for correlating this response. */
	request_id?: string | null;
};

/** Current metadata of an agent the caller can read. */
export type GleanPlatformUsageAgentLabel = {
	/** Current agent name. */
	display_name?: string | null;
};

/** Existing clientless AGENT counter usage in the current UTC calendar month, independent of agent/default policies and the selected spend client. This records aggregate attribution, not certified run lineage or exact app usage. Counter failures omit aggregate_usage, never fabricate zero amounts. */
export type GleanPlatformUsageAggregateUsage = {
	/** Existing aggregate counters in USD then CREDITS, including zero amounts. */
	used_by_unit?: Array<GleanPlatformUsageUsedValue> | null;
};

/** Whose counter a reached usage limit measures, relative to the evaluated target. */
export type GleanPlatformUsageBudgetScope = string;

/** Current spend client metadata. */
export type GleanPlatformUsageClientLabel = {
	/** Current application name; Glean for glean. */
	display_name?: string | null;
};

/** Category of limit that reached a soft or hard cap. Identifies what kind of budget is responsible without disclosing its amount, usage, or identity. Treat an unrecognized budget_scope as SHARED and an unrecognized source_type as an opaque population; decision remains authoritative. */
export type GleanPlatformUsageDecisionCause = {
	/** WARNING for a reached soft limit or BLOCKED for a reached hard limit; never AVAILABLE. */
	decision?: GleanPlatformUsageLimitDecision | null;
	/** Whether the reached budget belongs to the evaluated target or is shared with others. */
	budget_scope?: GleanPlatformUsageBudgetScope | null;
	/** Population that supplied the reached policy, such as ORGANIZATION for the organization budget or DEPARTMENT for an inherited department allowance. New shared pool levels add values here rather than new budget scopes. */
	source_type?: GleanPlatformUsageTargetType | null;
};

/** Remaining configured budget in one unit, not a configured cap or runtime admission result. */
export type GleanPlatformUsageHeadroomValue = (
	| {
			/** Finite remaining headroom. */
			mode?: string | null;
			/** Remaining configured budget in decimal units. */
			remaining?: string | null;
	  }
	| {
			/** Unlimited remaining headroom. */
			mode?: string | null;
	  }
) & {
	/** Whether remaining headroom is finite or unlimited. */
	mode?: GleanPlatformAmountMode | null;
	/** Non-negative decimal headroom after accrued usage and approved one-period grants, clamped to zero when the configured limit is reached or exceeded. Required for FINITE; forbidden for UNLIMITED. */
	remaining?: string | null;
	/** Unit of finite headroom; omitted for unlimited headroom. */
	unit?: GleanPlatformUsageUnit | null;
	/** Enforcement configuration of the tightest finite policy; omitted for unlimited headroom. */
	enforcement?: GleanPlatformEnforcement | null;
};

/** A configured usage limit. Ordinary limits require value and their existing allocation mode. Phase 1 exposes the workspace premium policy only at DEFAULT_USER with client_id *. That key forbids value and allocation_mode and requires actions, containing zero or one RESTRICT_MODELS action. Ordinary… */
export type GleanPlatformUsageLimit = (
	| {
			/** Workspace-wide premium model policy. */
			target?: {
				/** All-clients per-user default. */
				type?: string | null;
				/** Reserved all-clients policy key, not an aggregate counter. */
				client_id?: string | null;
			} | null;
			/** Zero or one premium restriction; an empty list clears it. */
			actions?: GleanJsonValue | null;
	  }
	| {
			/** Ordinary policy; * is reserved for the premium policy. */
			target?: {
				/** Concrete spend client. */
				client_id?: GleanJsonValue | null;
			} | null;
	  }
) &
	(
		| {
				/** Actions-only workspace premium policy. */
				target?: {
					/** All-clients per-user default. */
					type?: string | null;
					/** Reserved premium policy key. */
					client_id?: string | null;
				} | null;
		  }
		| {
				/** Organization pool. */
				target?: {
					/** Organization policy. */
					type?: string | null;
				} | null;
				/** Shared organization budget. */
				allocation_mode?: string | null;
		  }
		| {
				/** Per-member default. */
				target?: {
					/** User or agent default. */
					type?: string | null;
					/** Concrete client when present. */
					client_id?: GleanJsonValue | null;
				} | null;
				/** Separate member budgets. */
				allocation_mode?: string | null;
		  }
		| {
				/** Individual policy; actions are unavailable in phase 1. */
				target?: {
					/** User or agent policy. */
					type?: string | null;
				} | null;
		  }
	) &
	(
		| {
				/** Client-scoped policy. */
				target?: {
					/** Client-scoped population. */
					type?: string | null;
				} | null;
		  }
		| {
				/** Aggregate agent policy. */
				target?: {
					/** Aggregate agent population. */
					type?: string | null;
				} | null;
		  }
	) & {
		/** Population and spend client governed by this limit. */
		target?: GleanPlatformUsageTarget | null;
		/** Reset cadence for counted usage. */
		period?: GleanPlatformPeriod | null;
		/** SHARED_POOL for ORGANIZATION and PER_MEMBER for ordinary DEFAULT_USER and DEFAULT_AGENT. Forbidden for USER, AGENT, and DEFAULT_USER/*. */
		allocation_mode?: GleanPlatformAllocationMode | null;
		/** Required for ordinary limits; forbidden for DEFAULT_USER/*. */
		value?: GleanPlatformUsageLimitValue | null;
		/** Ordered threshold actions. Omission preserves existing actions; [] clears them. Phase 1 supports NOTIFY on ordinary ORGANIZATION, DEFAULT_USER, and DEFAULT_AGENT policies, and only a singleton RESTRICT_MODELS action on DEFAULT_USER/*. No other action placements or actions-only rows are supported. */
		actions?: Array<GleanPlatformUsageLimitAction> | null;
	};

/** Phase 1 accepts NOTIFY only on ordinary ORGANIZATION, DEFAULT_USER, and DEFAULT_AGENT policies. Its at_percent must be an integer in (0, 100] and allow must be omitted. RESTRICT_MODELS is accepted only as the single DEFAULT_USER/* action, requires allow, and uses at_percent in [0, 100). BLOCK is… */
export type GleanPlatformUsageLimitAction = {
	/** Action kind; BLOCK cannot be configured. */
	type?: GleanPlatformUsageLimitActionType | null;
	/** Percent that triggers the action. RESTRICT_MODELS uses the resolved limit plus current-period approved increases; NOTIFY uses the resolved base limit, matching the existing notification service. */
	at_percent?: number | null;
	/** Required only for RESTRICT_MODELS; reads preserve legacy model IDs. */
	allow?: GleanPlatformUsageModelFilter | null;
};

/** Threshold action kind. Clients must tolerate unknown response values. */
export type GleanPlatformUsageLimitActionType = string;

/** Configured-budget status for the target, independent of runtime admission switches. */
export type GleanPlatformUsageLimitDecision = string;

/** Value and enforcement configuration for a usage limit. */
export type GleanPlatformUsageLimitValue = {
	/** Whether the limit has a finite cap or is unlimited. */
	mode?: string | null;
} & {
	/** Whether the limit has a finite cap or is unlimited. */
	mode?: GleanPlatformAmountMode | null;
	/** Plain non-negative decimal amount with at most six fractional digits; required when mode is FINITE and forbidden when mode is UNLIMITED. Limits use single-precision (float32) storage: inputs are rounded to that precision, and responses report the stored value rounded to six fractional digits.… */
	amount?: string | null;
	/** Unit for the selected spend domain; must match its billing denomination. Aggregate agent limits use the workspace plan denomination. */
	unit?: GleanPlatformUsageUnit | null;
	/** How the limit is enforced when reached. */
	enforcement?: GleanPlatformEnforcement | null;
};

/** Nonempty allowlist of model IDs. Reads preserve legacy policies, including IDs and list sizes accepted by older writers. Model tiers are deferred. */
export type GleanPlatformUsageModelFilter = {
	/** Distinct model IDs from the stored allowlist. */
	models?: Array<string> | null;
};

/** Current model metadata. */
export type GleanPlatformUsageModelLabel = {
	/** Current display name. */
	display_name?: string | null;
	/** Model creator, when known. */
	creator?: string | null;
};

/** Population that supplied an evaluated policy. IdP groups and departments are response-only sources, not limit-management or direct evaluation targets. */
export type GleanPlatformUsagePolicySourceTarget = (
	| {
			/** Organization or inherited default policy. */
			type?: string | null;
	  }
	| {
			/** User-specific policy. */
			type?: string | null;
	  }
	| {
			/** Agent-specific policy. */
			type?: string | null;
	  }
	| {
			/** Inherited department policy. */
			type?: string | null;
	  }
	| (
			| {
					/** An identified group is not restricted. */
					is_identity_restricted?: boolean | null;
			  }
			| {
					/** An unidentified group has a restricted identity. */
					is_identity_restricted?: boolean | null;
			  }
	  )
) & {
	/** Kind of configured policy source. */
	type?: GleanPlatformUsageTargetType | null;
	/** Opaque spend-client ID of this policy, preserving case and padding; omitted for aggregate agent policies. * identifies only the Phase 1 DEFAULT_USER actions-only premium policy, not a cross-client budget. */
	client_id?: string | null;
	/** Canonical user ID for a user-specific policy. */
	user_id?: string | null;
	/** Directory email of the user for a user-specific policy; omitted when the directory has no email for the user. */
	email?: string | null;
	/** Canonical agent ID for an agent-specific policy. */
	agent_id?: string | null;
	/** The idp_group_id of the IdP group, the same ID that the IdP groups API returns. Returned only by administrative evaluation. */
	idp_group_id?: GleanPlatformIdpGroupId | null;
	/** Department whose per-user policy supplied the limit. */
	department_name?: string | null;
	/** True when non-admin evaluation withholds an IdP-group source identity. */
	is_identity_restricted?: boolean | null;
};

/** Active model restriction. All returned allowlists intersect; decision is unchanged. */
export type GleanPlatformUsageRestriction = {
	/** Restriction kind; currently RESTRICT_MODELS. */
	type?: GleanPlatformUsageLimitActionType | null;
	/** Models admitted by this restriction. */
	allow?: GleanPlatformUsageModelFilter | null;
	/** Configured policy supplying this restriction. */
	source?: GleanPlatformUsagePolicySourceTarget | null;
};

/** One observed period and grouped-dimension combination; empty buckets are omitted. */
export type GleanPlatformUsageSearchBucket = {
	/** Clipped bucket interval; omitted for NONE. */
	period?: GleanPlatformUsageSearchTimeRange | null;
	/** Grouped values for this bucket. */
	dimensions?: GleanPlatformUsageSearchDimensions | null;
	/** Observed spend units only, ordered USD then CREDITS; never combined or converted. */
	used_by_unit?: Array<GleanPlatformUsageUsedValue> | null;
	/** Raw billing events across both units; present only when requested. */
	event_count?: number | null;
};

/** A property is present only when its field is grouped. Absent attribution is an explicit null, not omitted. Raw AGENT scopes use best-effort recorded top-agent/root attribution across same-run AGENT/LLM_CALL events, and USER scopes use the same attribution. Current hierarchy is never used to… */
export type GleanPlatformUsageSearchDimensions = {
	/** Server-owned product taxonomy: ASSISTANT (including LLM_CALL), AGENT, DESKTOP_APP (from GLEAN_DESKTOP_APP), API, MCP, AI_GATEWAY (from LLM_GATEWAY), or OTHER for unknown nonempty event types. Values can be added. */
	product?: string | null;
	/** Server-owned feature taxonomy: ARTIFACT_AUDIO, ARTIFACT_VIDEO, ASSISTANT, DEEP_RESEARCH, DICTATION, ENGRAM_MEMORY, GLEAN_CODE, GLEAN_IN_SLACK, GLEAN_IN_TEAMS, IMAGE_GENERATION, INDEPENDENT_AGENT_MEMORY, MEETING_NOTES (from AUDIO_TRANSCRIPTION), PRESENTATION_GENERATION, PRISM_PAID, REALTIME_VOICE… */
	feature?: string | null;
	/** Recorded model enum ID. */
	model_id?: string | null;
	/** Recorded spend client ID. Usage with no client and Glean Desktop gateway usage are glean. */
	client_id?: string | null;
	/** Recorded top-level agent ID. */
	agent_id?: string | null;
	/** Canonical user ID; admin route only. */
	user_id?: string | null;
	/** Deferred; not returned yet. */
	department_name?: string | null;
	/** Deferred; not returned yet. */
	group_id?: string | null;
};

/** Current visible metadata for grouped IDs on this page, one lookup per field. Missing, deleted, disabled, or hidden resources omit labels, not usage. */
export type GleanPlatformUsageSearchLabels = {
	/** Product value to label. */
	product?: Record<string, GleanPlatformUsageTaxonomyLabel> | null;
	/** Feature value to label. */
	feature?: Record<string, GleanPlatformUsageTaxonomyLabel> | null;
	/** Model ID to label. */
	model_id?: Record<string, GleanPlatformUsageModelLabel> | null;
	/** Spend client ID to label. */
	client_id?: Record<string, GleanPlatformUsageClientLabel> | null;
	/** Agent ID to label. */
	agent_id?: Record<string, GleanPlatformUsageAgentLabel> | null;
	/** User ID to label. */
	user_id?: Record<string, GleanPlatformUsageUserLabel> | null;
};

/** UTC midnight interval, end exclusive. A new search starts no earlier than the UTC day 90 days before the request; an earlier start is 400 invalid_parameter. Cursor pages keep the bound their first page passed. NONE and MONTH allow at most 12 calendar months; DAY and WEEK allow 180 days. USER_ID… */
export type GleanPlatformUsageSearchTimeRange = GleanPlatformTimeRange & {
	/** Inclusive UTC midnight boundary, no earlier than midnight of the UTC day that contains the request time minus 90 days. */
	start?: string | null;
	/** Exclusive UTC midnight boundary, strictly after start. */
	end?: string | null;
};

/** Workspace-wide usage settings. */
export type GleanPlatformUsageSettingsResource = {
	/** Settings for resolving limits across multiple memberships. */
	multiple_membership_resolution?: GleanPlatformMultipleMembershipResolutionSettings | null;
	/** Settings that govern usage limit increase requests. */
	limit_increase_requests?: GleanPlatformLimitIncreaseRequestSettings | null;
	/** How per-user limits group users. Read-only; usage settings updates do not change it. */
	user_grouping?: GleanPlatformUserGroupingSettings | null;
	/** ISO 8601 timestamp of the last settings update. */
	updated_at?: string | null;
};

/** Response envelope for usage settings operations. */
export type GleanPlatformUsageSettingsResponse = {
	/** Current workspace-wide usage settings. */
	usage_settings?: GleanPlatformUsageSettingsResource | null;
	/** Opaque request identifier. */
	request_id?: string | null;
};

/** Population governed by a usage limit. A target identifies policy, not access. Administrative operations require their dedicated scope and billing permissions. Non-admin evaluation accepts the authenticated USER or an AGENT the caller currently has permission to edit. Billing permission does not… */
export type GleanPlatformUsageTarget = {
	/** Kind of governed population. */
	type?: string | null;
} & {
	/** Kind of governed population. */
	type?: GleanPlatformUsageTargetType | null;
	/** Opaque, case-sensitive spend-client ID, such as glean or an external gateway spend-client ID. Case and leading or trailing padding are preserved exactly; this is not inferred from the authenticating OAuth application, prefixed, or normalized. Empty and whitespace-only IDs (including Unicode… */
	client_id?: string | null;
	/** Canonical user ID; valid only when type is USER. A USER target requires user_id, email, or both. */
	user_id?: string | null;
	/** Email address of the user, including a known alias email; valid only when type is USER. Matching is case-insensitive and resolves to the canonical user_id. When user_id is also supplied, both must identify the same user. Email is never part of the stored limit key. Responses include the user's… */
	email?: string | null;
	/** Canonical agent ID; required only when type is AGENT. */
	agent_id?: string | null;
};

/** Kind of governed population or inherited policy source. */
export type GleanPlatformUsageTargetType = string;

/** Display name of a product or feature value. */
export type GleanPlatformUsageTaxonomyLabel = {
	/** Display name. */
	display_name?: string | null;
};

/** Unit used by a usage limit and its counters. */
export type GleanPlatformUsageUnit = string;

/** Accrued usage in one unit, without combining or converting units. */
export type GleanPlatformUsageUsedValue = {
	/** Nonnegative decimal usage with at most six fractional digits. */
	used?: string | null;
	/** Unit of accrued usage. */
	unit?: GleanPlatformUsageUnit | null;
};

/** Current user metadata from the People directory. */
export type GleanPlatformUsageUserLabel = {
	/** Current display name. */
	display_name?: string | null;
	/** User email, when permitted and known. */
	email?: string | null;
};

/** A user in the Glean directory. */
export type GleanPlatformUser = {
	/** Opaque canonical Glean user ID. Other Platform APIs, such as usage limits, accept and return this ID. */
	user_id?: string | null;
	/** The name that Glean shows for the user. */
	display_name?: string | null;
	/** Primary email address. */
	email?: string | null;
	/** The user's other email addresses, sorted, without the primary email. Absent when the user has none or the workspace does not show alias emails. */
	alias_emails?: Array<string> | null;
	/** Employment status or account type. Absent when the workspace hides the employee type attribute. */
	user_type?: GleanPlatformPersonType | null;
	/** Job title. */
	title?: string | null;
	/** The user's department. Absent when the user has no department. */
	department?: GleanPlatformDepartmentReference | null;
	/** The user's direct manager. Absent when the user has no manager or the manager is not in the directory. */
	manager?: GleanPlatformUserManager | null;
	/** Avatar URL. */
	photo_url?: string | null;
	/** The user's accounts in connected apps. Present only when include contains DATASOURCE_PROFILES. Each account appears once, even when more than one connected app instance reports it. */
	datasource_profiles?: Array<GleanPlatformUserDatasourceProfile> | null;
};

/** A user's account in a connected app. */
export type GleanPlatformUserDatasourceProfile = {
	/** Datasource of the account, for example slack or github. */
	datasource?: string | null;
	/** The account's handle or display name in the app. */
	handle?: string | null;
	/** The app's own ID for the account. Present only when Glean knows it, for example the Slack user ID. */
	account_id?: string | null;
	/** Web URL of the account's profile. */
	profile_url?: string | null;
};

/** How per-user limits group users: by department or by identity provider (IdP) group. */
export type GleanPlatformUserGroupingSettings =
	| {
			/** Department grouping. */
			mode?: string | null;
	  }
	| {
			/** IdP group grouping. */
			mode?: string | null;
	  };

/** The user that another user reports to. */
export type GleanPlatformUserManager = {
	/** Opaque canonical Glean user ID of the manager. */
	user_id?: string | null;
	/** The name that Glean shows for the manager. */
	display_name?: string | null;
};

/** Non-blocking warning attached to a successful Platform response. */
export type GleanPlatformWarning = {
	/** Open snake_case warning code. Clients must tolerate unknown values; the set of codes is not a closed enum. */
	code?: string | null;
	/** Human-readable warning message. */
	message?: string | null;
};

export type GleanOperationInputs = {
	'adminAgents.list': {
		/** Maximum number of agents to return. Defaults to 50. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send the same filters that the previous request used. */
		cursor?: string;
		/** JSON-encoded filters that choose which agents are returned. The supported fields are name, description, and is_orphaned, with the operator EQUALS. Multiple values OR within a filter. Multiple filters AND together, and each field can appear in only one filter. For example, to return agents whose… */
		filters?: Array<GleanPlatformAdminAgentFilterInput>;
	};
	'adminIdpGroups.get': {
		/** The idp_group_id from a list IdP groups response or a usage API response. IDs are opaque. Do not parse or build them. */
		idp_group_id: string;
	};
	'adminIdpGroups.list': {
		/** Maximum number of IdP groups to return. Defaults to 50. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send the same filters that the previous request used. */
		cursor?: string;
		/** JSON-encoded filters that choose which IdP groups are returned. The supported fields are provider_instance, provider, and name. The only supported operator is EQUALS. Multiple values OR within a filter. Multiple filters AND together. The name field may appear in only one filter. A value that… */
		filters?: Array<GleanPlatformIdpGroupFilterInput>;
	};
	'adminOauthClients.get': {
		/** The OAuth client_id of the client. */
		client_id: string;
	};
	'adminOauthClients.list': {
		/** Maximum number of clients to return. Defaults to 50. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send the same filters that the previous request used. */
		cursor?: string;
		/** JSON-encoded filters that choose which clients are returned. The supported fields are is_enabled, name, client_id, usage_client_id, has_ai_gateway, and supported_app, with the operator EQUALS. Multiple values OR within a filter. Multiple filters AND together. Each field can appear in only one… */
		filters?: Array<GleanPlatformOAuthClientFilterInput>;
	};
	'adminRequests.create': {
		/** Identifier of the agent whose limit the request concerns. */
		agent_id: string;
		/** Explicit opaque spend-client ID, retained without normalization and not inferred from the authenticating OAuth application. Control characters and the synthetic __deleted_clients__ aggregation ID are not valid spend-client IDs. */
		client_id: string;
		/** Explanation of why the increase is needed. Required, and nonblank, when the workspace's request-more configuration requires an amount and business justification. */
		business_justification?: string;
		/** Desired total agent limit for the current UTC month. Required when the workspace requires an amount and justification. */
		desired_limit_amount?: GleanPlatformDesiredLimitAmountInput;
	};
	'adminRequests.get': {
		/** Opaque request identifier; never an authorization grant. */
		request_id: string;
	};
	'adminRequests.list': {
		/** Maximum page size; defaults to 20 and cannot exceed 100. A page may contain fewer results. */
		page_size?: number;
		/** Opaque cursor bound to filter fields, values, operators, and current authorization context. */
		cursor?: string;
		/** JSON-encoded filters. Only the field status and operator EQUALS are supported. Multiple values OR within a filter. Multiple filters AND together. Cursors bind all filter fields, values, and operators. */
		filters?: Array<GleanPlatformRequestFilterInput>;
	};
	'adminRequests.resolve': {
		/** Opaque request identifier; never an authorization grant. */
		request_id: string;
		/** Approval scope; omission selects PERIOD. ONGOING returns 503 on this API. */
		scope?: GleanPlatformRequestScopeInput;
		/** Approval breadth; USER or ALL only. Required for an ONGOING approval. */
		resolution_target?:
			| (GleanPlatformRequestResolutionTargetInput & 'USER')
			| 'ALL';
		/** Not accepted for new approvals. Stored GROUP and DEPARTMENT records retain their identifiers in administrative request responses. */
		resolution_target_id?: string;
		/** Requested terminal state. */
		status: 'APPROVED' | 'DENIED';
		/** Positive increase amount to record, required only for approval. */
		approved_increase_amount?: GleanPlatformApprovedIncreaseAmountInput;
		/** Optional note recorded when denying the request. */
		resolution_note?: string;
	};
	'adminUsage.search': {
		/** UTC midnight bounds, with an exclusive end. Search requires an explicit range because an implicit default would hide an expensive warehouse scan. */
		time_range: GleanPlatformUsageSearchTimeRangeInput;
		/** Period size; defaults to NONE. */
		granularity?: GleanPlatformUsageSearchGranularityInput;
		/** Up to five unique dimensions, at most one principal dimension; principals require the admin route. */
		group_by?: Array<GleanPlatformUsageDimensionInput>;
		/** Filters AND together; values within each filter OR together. */
		filters?: Array<GleanPlatformUsageSearchFilterInput>;
		/** USED is always returned; EVENT_COUNT sums raw billing events in both units. */
		metrics?: Array<'USED' | 'EVENT_COUNT'>;
		/** When omitted, defaults to PERIOD_START ASC for time series, otherwise USED DESC. When supplied, field and direction are both required. */
		sort?: GleanPlatformUsageSearchSortInput;
		/** Add page-only visible labels or the complete-query bucket count. */
		include?: Array<'DISPLAY_NAMES' | 'TOTAL_COUNT'>;
		/** Maximum buckets per page; defaults to 100, maximum 1,000. */
		page_size?: number;
		/** Opaque cursor from a prior page. Resend the same query and page size; it is bound to the route, caller, tenant, filter-derived scope, and snapshot. Missing retained state or a snapshot older than 24 hours is expired_cursor. */
		cursor?: string;
	};
	'adminUsageLimits.apply': {
		/** Usage limit policies to apply atomically. */
		policies: Array<GleanPlatformUsageLimitWriteInput>;
	};
	'adminUsageLimits.evaluate': {
		/** Concrete organization, user, or agent and spend client to evaluate. */
		target: GleanPlatformUsageTargetInput;
		/** Evaluation period. */
		period: GleanPlatformPeriodInput;
	};
	'adminUsageLimits.list': {
		/** Maximum number of limits to return. Defaults to 20; the maximum allowed is 100. */
		page_size?: number;
		/** Opaque cursor from a previous list response; resend the same filters when continuing. */
		cursor?: string;
		/** JSON-encoded array of filters. Supported fields are client_id and target_type; only EQUALS is supported and is the default operator. Values within a filter are OR'd; filters are AND'd, including repeated fields. Client IDs are opaque, case-sensitive strings, matched exactly without trimming;… */
		filters?: Array<{
			/** Field to match; client_id or target_type. */
			field: 'client_id' | 'target_type';
			/** Nonblank values to match exactly; any value may match. */
			values: Array<string>;
			/** Comparison operator; only EQUALS is supported. */
			operator?: GleanPlatformFilterOperatorInput;
		}>;
	};
	'adminUsageLimits.reset': {
		/** Population and spend client governed by the limit. */
		target: GleanPlatformUsageTargetInput;
		/** Reset cadence for counted usage. */
		period: GleanPlatformPeriodInput;
	};
	'adminUsageLimits.upsert': {
		/** Population and spend client governed by this limit. */
		target: GleanPlatformUsageTargetInput;
		/** At most 20 configured threshold actions per assignment. */
		actions?: Array<{
			type: GleanPlatformUsageLimitActionTypeInput;
			at_percent: number;
			/** Model allowlist with bounds for new assignments. */
			allow?: {
				/** Distinct, nonblank model IDs for a new premium policy. */
				models?: Array<string>;
			};
		}>;
		/** SHARED_POOL for ORGANIZATION and PER_MEMBER for ordinary DEFAULT_USER and DEFAULT_AGENT. Forbidden for USER, AGENT, and DEFAULT_USER/*. */
		allocation_mode?: GleanPlatformAllocationModeInput;
		/** Reset cadence for counted usage. */
		period: GleanPlatformPeriodInput;
		/** Required for ordinary limits; forbidden for DEFAULT_USER/*. */
		value?: GleanPlatformUsageLimitValueInput;
	};
	'agentRuns.cancel': {
		/** ID of the agent that owns the run. */
		agent_id: string;
		/** ID of the run to cancel. Must belong to the agent identified in the path. */
		run_id: string;
	};
	'agentRuns.create': {
		/** ID of the agent to run. */
		agent_id: string;
		/** Input fields for an input-form triggered agent. */
		input?: Record<string, GleanJsonValue>;
		/** Messages to pass to the agent, ordered from oldest to newest, so the last message is the most recent. When provided, the array MUST contain at least one message and each message MUST specify a valid `role` and non-empty `content`. Messages other than `USER` messages cannot be combined with… */
		messages?: Array<GleanPlatformMessageInput>;
		/** Metadata to pass to the agent. Set `chat_session_id` to a value returned in a previous run's `metadata` to continue that conversation; it accepts only `USER` messages and is not supported in DURABLE mode. */
		metadata?: Record<string, GleanJsonValue>;
		stream: false;
		/** REQUEST_BOUND preserves the existing wait/stream behavior. DURABLE starts a fresh, persisted execution with a 30-minute execution timeout and returns immediately. DURABLE requires stream to be false or omitted and does not accept metadata.chat_session_id. It does not bypass tool approval… */
		execution_mode?: 'REQUEST_BOUND' | 'DURABLE';
	};
	'agentRuns.get': {
		/** ID of the agent that owns the run. */
		agent_id: string;
		/** ID of the durable run to retrieve. */
		run_id: string;
	};
	'agentRuns.list': {
		/** ID of the agent whose runs should be listed. */
		agent_id: string;
		/** Maximum number of runs to return. Defaults to 50. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send it with the same agent_id that the previous request used. */
		cursor?: string;
	};
	'agentRuns.respond': {
		/** ID of the agent that owns the run. */
		agent_id: string;
		/** ID of the run whose pending approvals are being answered. Must belong to the agent identified in the path. */
		run_id: string;
		/** One decision per pending interaction. Interaction IDs must be unique. */
		responses: Array<GleanPlatformAgentRunApprovalDecisionInput>;
	};
	'agentVersions.create': {
		/** ID of the agent to save a version of. */
		agent_id: string;
		/** Name of the version. Leading and trailing whitespace is removed. */
		display_name: string;
		/** Complete agent to save in the version, in the same shape as Create agent. Send every field, not only the changed ones; omitted fields are not copied from the agent. For example, omitting `glean_search_config` saves the version with Glean Search off, and omitting `model.auto_upgrade` applies its… */
		agent: GleanPlatformAgentCreateRequestInput;
	};
	'agentVersions.delete': {
		/** ID of the agent. */
		agent_id: string;
		/** Opaque ID of the agent version to delete, as returned by List agent versions. */
		version_id: string;
	};
	'agentVersions.get': {
		/** ID of the agent. */
		agent_id: string;
		/** Opaque ID of the agent version to retrieve, as returned by List agent versions. */
		version_id: string;
	};
	'agentVersions.list': {
		/** ID of the agent whose versions to list. */
		agent_id: string;
		/** Maximum number of versions to return. Defaults to 20. Maximum is 50. */
		page_size?: number;
		/** Opaque pagination cursor returned as next_cursor by the previous page. */
		cursor?: string;
	};
	'agents.create': {
		/** Human-readable name. */
		name: string;
		/** Description of the agent's purpose and behavior. */
		description?: string;
		/** System prompt the agent follows. */
		instructions?: string;
		/** Skills defined inline. */
		skills?: Array<GleanPlatformAgentSkillInput>;
		/** Published artifacts referenced by platform ID. Their content is not inlined in `skills` or `subagents`. */
		dependencies?: Array<GleanPlatformAgentDependencyInput>;
		/** Tool providers and the subset of their tools available to the agent. */
		tools?: Array<GleanPlatformAgentToolsetInput>;
		glean_search_config?: GleanPlatformAgentGleanSearchConfigInput;
		model?: GleanPlatformAgentLlmModelInput;
		/** Service credentials the agent uses to call tools. */
		service_credentials?: Array<GleanPlatformAgentServiceCredentialInput>;
		/** Whether the agent acts with its own identity instead of the invoking user's. Cannot be changed after the agent is created. */
		use_agent_identity?: boolean;
		channels?: GleanPlatformAgentChannelsInput;
		/** Subagents the agent dispatches work to. Subagents cannot contain subagents, and their dependencies may only reference published skills. */
		subagents?: Array<GleanPlatformSubagentInput>;
		trigger?: GleanPlatformAgentTriggerInput;
		/** Whether to save the agent as an unpublished draft instead of publishing it. */
		draft?: boolean;
	};
	'agents.delete': {
		/** The ID of the agent to delete. */
		agent_id: string;
	};
	'agents.get': {
		/** ID of the agent to retrieve. */
		agent_id: string;
		/** Which version of the agent to return, case-insensitive. `DRAFT` returns the working draft if it exists and the caller can edit it, and otherwise the published version. Editors get a never-published agent's draft with either value. Has no effect when the response includes only the agent summary. */
		state?: 'PUBLISHED' | 'DRAFT';
	};
	'agents.getSchemas': {
		/** ID of the agent whose schemas should be retrieved. */
		agent_id: string;
		/** Whether to include tool metadata in the response. */
		include_tools?: boolean;
	};
	'agents.search': {
		/** Case-insensitive substring to match against agent names. If omitted or empty, no name filter is applied. */
		name?: string;
		/** Maximum number of agents to return. Defaults to 100. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send the same name that the previous request used. */
		cursor?: string;
	};
	'agents.update': {
		/** The ID of the agent to update. */
		agent_id: string;
		/** Human-readable name. */
		name?: string;
		/** Description of the agent's purpose and behavior. */
		description?: string;
		/** System prompt the agent follows. */
		instructions?: string;
		/** Skills defined inline. The supplied list replaces the entire saved list. */
		skills?: Array<GleanPlatformAgentSkillInput>;
		/** Published artifacts referenced by platform ID. Their content is not inlined in `skills` or `subagents`. The supplied list replaces the entire saved list. */
		dependencies?: Array<GleanPlatformAgentDependencyInput>;
		/** Tool providers and the subset of their tools available to the agent. The supplied list replaces the entire saved list. */
		tools?: Array<GleanPlatformAgentToolsetInput>;
		/** Glean Search configuration. The supplied object replaces the entire saved configuration, including `datasource_instances` and `urls`, so omitted fields are not kept. Send `null` to turn off Glean Search. */
		glean_search_config?: GleanPlatformAgentGleanSearchConfigInput | null;
		/** Agentic model the agent runs on and its reasoning effort. The supplied object replaces the entire saved model configuration, so omitted fields fall back to defaults. Send `{}` to reset the model to defaults. */
		model?: GleanPlatformAgentLlmModelInput;
		/** Service credentials the agent uses to call tools. The supplied list replaces the entire saved list. */
		service_credentials?: Array<GleanPlatformAgentServiceCredentialInput>;
		/** Messaging channels the agent is deployed to. Requires `use_agent_identity`. The supplied object replaces all saved channel settings, including Slack channel mappings, so omitted channels and fields are removed. Send `{}` to clear all channels. */
		channels?: GleanPlatformAgentChannelsInput;
		/** Subagents the agent dispatches work to. Subagents cannot contain subagents. The supplied list replaces the entire saved list, so saved subagents left out are removed. Keep a saved subagent's `subagent_id` to preserve it, and omit `subagent_id` to add a subagent. */
		subagents?: Array<GleanPlatformSubagentInput>;
		/** How the agent is invoked. Applies to top-level agents only. The supplied object replaces the entire saved trigger, including its input fields, prompts, and content filters, so omitted fields are removed. */
		trigger?: GleanPlatformAgentTriggerInput;
		/** Set true to save the update as a draft or false to publish the update. If omitted, never-published agents stay in draft and previously published agents are published. */
		draft?: boolean;
	};
	'chats.cancel': {
		/** The ID of the chat to cancel. */
		chat_id: string;
	};
	'chats.create': {
		/** Either a plain string (single user turn) or a chronological array of `USER`/`ASSISTANT` messages. The final array message must be `USER`. */
		input: string | Array<GleanPlatformChatInputMessageInput>;
		stream: false;
		/** When true (default), persist the interaction and return a `conversation_id`. When false, run ephemerally with no persistence. */
		store?: boolean;
		/** Continue an existing stored conversation. Incompatible with message-array `input` and with `store: false`. */
		conversation_id?: string;
		/** Model for this turn, matched exactly to an id from GET /api/models. When GET /api/models reports `endpoints.chat` for the model, `POST /api/chat` does not reject this value at `/model`, except across a deployment change. Other request checks still apply. The model is requested, not guaranteed:… */
		model?: GleanPlatformModelIdInput;
		/** Reasoning effort for this turn. Requires `model`. When omitted, the model's default effort applies. When GET /api/models lists this value in `endpoints.chat.reasoning_efforts` for the model, `POST /api/chat` does not reject it at `/reasoning_effort`, except across a deployment change. Other… */
		reasoning_effort?: GleanPlatformReasoningEffortInput;
	};
	'chats.update': {
		/** The ID of the chat to update. */
		chat_id: string;
		/** The new name for the chat. Names longer than 80 Unicode code points are truncated to 80 before storage. */
		name: string;
	};
	'departments.get': {
		/** The department_id from a list departments response or from a user's department. IDs are opaque. Do not parse or build them. */
		department_id: string;
	};
	'departments.list': {
		/** Maximum number of departments to return. Defaults to 50. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send the same filters that the previous request used. */
		cursor?: string;
		/** JSON-encoded filters that choose which departments are returned. The only supported field is name, with the operator EQUALS. Multiple values OR within a filter. The field may appear in only one filter. A value that matches no department returns no departments rather than an error. */
		filters?: Array<GleanPlatformDepartmentFilterInput>;
	};
	'documents.get': {
		/** Indexed Glean store ID. For a Gmail or Outlook citation with a caller-specific ID, try get document by URL instead. */
		document_id: string;
		/** Optional field groups to add to each found document. Each value only adds fields; it does not change which documents are returned. */
		include?: Array<GleanPlatformDocumentIncludeInput>;
	};
	'documents.getByUrl': {
		/** URL of the document to retrieve. */
		url: string;
		/** Optional field groups to add to each found document. Each value only adds fields; it does not change which documents are returned. */
		include?: Array<GleanPlatformDocumentIncludeInput>;
	};
	'documents.getMany': {
		/** Selectors to retrieve. Each item is exactly one of document_id or url. */
		document_specs: Array<
			| GleanPlatformDocumentsBatchSpecByIdInput
			| GleanPlatformDocumentsBatchSpecByUrlInput
		>;
		/** Optional field groups applied to every document in results. CONTENT adds content to every found document. Each value only adds fields; it does not change which documents are returned. */
		include?: Array<GleanPlatformDocumentIncludeInput>;
	};
	'documents.search': {
		/** The search query string. Supports inline operators such as `from:jane type:document app:confluence`. Inline operators are AND'd with structured `filters`. */
		query: string;
		/** Number of results to return per page. */
		page_size?: number;
		/** Opaque pagination token from a previous response's `next_cursor` field. Omit on the first request. */
		cursor?: string | null;
		/** Restrict results to specific datasource identifiers returned by `GET /api/search/filters`. Scopes by datasource type and may include results from multiple instances of that type. */
		datasources?: Array<string>;
		/** Structured filters applied to search results. Multiple values within a filter with `EQUALS` are OR'd; separate filters are AND'd. Conflicting constraints on the same field (for example, `type:document` in `query` and `type:spreadsheet` in a filter) return an empty result set. See `Filter.field`… */
		filters?: Array<GleanPlatformFilterInput>;
		time_range?: GleanPlatformTimeRangeInput;
	};
	'models.list': {
		/** Maximum number of models to return. Defaults to 20. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Cursors do not expire. */
		cursor?: string;
	};
	'requests.create': {
		/** Explicit opaque spend-client ID, retained without normalization and not inferred from the authenticating OAuth application. Control characters and the synthetic __deleted_clients__ aggregation ID are not valid spend-client IDs. */
		client_id: string;
		/** Explanation of why the increase is needed. Required, and nonblank, when the workspace's request-more configuration requires an amount and business justification. */
		business_justification?: string;
		/** Desired total limit for the current UTC month. Required when the workspace requires an amount and justification. */
		desired_limit_amount?: GleanPlatformDesiredLimitAmountInput;
	};
	'requests.get': {
		/** Opaque request identifier; never an authorization grant. */
		request_id: string;
	};
	'requests.list': {
		/** Maximum page size; defaults to 20 and cannot exceed 100. A page may contain fewer results. */
		page_size?: number;
		/** Opaque cursor bound to filter fields, values, operators, and current authorization context. */
		cursor?: string;
		/** JSON-encoded filters. Only the field status and operator EQUALS are supported. Multiple values OR within a filter. Multiple filters AND together. Cursors bind all filter fields, values, and operators. */
		filters?: Array<GleanPlatformRequestFilterInput>;
	};
	'searchFilters.list': {
		/** Restrict metadata to one or more datasource identifiers as returned by this endpoint (for example, `jira`). With a nonblank `query`, exactly one datasource is required. Unknown or inaccessible identifiers return `invalid_datasource`. */
		datasources?: Array<string>;
		/** Optional search query that requests suggested filter values for the selected datasource. Must be nonblank when present. Triggers a search for facet values only; does not return documents. */
		query?: string;
	};
	'skillSources.preview': {
		/** GitHub URL for a skill directory, SKILL.md file, or repository to inspect. */
		source_url: string;
		stream: false;
	};
	'skillVersions.create': {
		/** Glean skill ID. */
		skill_id: string;
		/** SKILL.md, .zip, or .skill bundle to store as a new version. */
		file: FileInput;
	};
	'skillVersions.download': {
		/** Glean skill ID. */
		skill_id: string;
		/** Major version number. */
		version: number;
	};
	'skillVersions.get': {
		/** Glean skill ID. */
		skill_id: string;
		/** Major version number. */
		version: number;
	};
	'skillVersions.list': {
		/** Glean skill ID. */
		skill_id: string;
		/** Maximum number of versions to return. Defaults to 20. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. */
		cursor?: string;
	};
	'skills.create': {
		/** SKILL.md, .zip, or .skill bundle to create. */
		file: FileInput;
	};
	'skills.delete': {
		/** Glean skill ID. */
		skill_id: string;
	};
	'skills.download': {
		/** Glean skill ID. */
		skill_id: string;
	};
	'skills.get': {
		/** Glean skill ID. */
		skill_id: string;
	};
	'skills.import': {
		/** Resolved GitHub skill URLs selected from a source preview. */
		source_urls: Array<string>;
	};
	'skills.list': {
		/** Maximum number of skills to return. Defaults to 20. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. */
		cursor?: string;
	};
	'skills.sync': {
		/** ID of the GitHub-imported skill to sync. */
		skill_id: string;
	};
	'skills.update': {
		/** Glean skill ID. */
		skill_id: string;
		status: GleanPlatformSkillUpdateStatusInput;
	};
	'skills.validate': {
		/** SKILL.md, .zip, or .skill bundle to validate. */
		file: FileInput;
	};
	'triggerEvents.preview': {
		/** ID of the preset to preview. */
		preset_id: string;
		/** Values for the preset's input fields, keyed by field name. */
		inputs?: Record<string, string>;
		/** Maximum number of events to return. */
		page_size?: number;
	};
	'triggerEvents.search': {
		/** ID of the trigger whose events to search. */
		trigger_id: string;
		/** Maximum number of events to return. */
		page_size?: number;
	};
	'triggerInputs.list': {
		/** ID of the preset the input belongs to. */
		preset_id: string;
		/** Field identifier of the input whose values to list. */
		field: string;
		/** Prefix filter over the input's option values, for typeahead. Matching is on the option value, not its display name. */
		query?: string;
	};
	'triggerPresets.get': {
		/** ID of the preset to retrieve. */
		preset_id: string;
	};
	'triggerPresets.list': {
		/** Restrict results to presets for a single datasource (e.g. github). */
		datasource?: string;
		/** Maximum number of presets to return. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. */
		cursor?: string;
	};
	'triggers.delete': {
		/** ID of the trigger to delete. */
		trigger_id: string;
	};
	'triggers.get': {
		/** ID of the trigger to retrieve. */
		trigger_id: string;
	};
	'triggers.list': {
		/** Maximum number of triggers to return. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. */
		cursor?: string;
	};
	'triggers.update': {
		/** ID of the trigger to update. */
		trigger_id: string;
		status?: GleanPlatformTriggerStatusInput;
		/** Optional note describing this trigger. */
		description?: string;
		/** Values for the preset's inputs. */
		inputs?: Record<string, GleanJsonValue>;
		delivery?: GleanPlatformTriggerDeliveryInput;
	};
	'usage.search': {
		/** UTC midnight bounds, with an exclusive end. Search requires an explicit range because an implicit default would hide an expensive warehouse scan. */
		time_range: GleanPlatformUsageSearchTimeRangeInput;
		/** Period size; defaults to NONE. */
		granularity?: GleanPlatformUsageSearchGranularityInput;
		/** Up to five unique dimensions, at most one principal dimension; principals require the admin route. */
		group_by?: Array<GleanPlatformUsageDimensionInput>;
		/** Filters AND together; values within each filter OR together. */
		filters?: Array<GleanPlatformUsageSearchFilterInput>;
		/** USED is always returned; EVENT_COUNT sums raw billing events in both units. */
		metrics?: Array<'USED' | 'EVENT_COUNT'>;
		/** When omitted, defaults to PERIOD_START ASC for time series, otherwise USED DESC. When supplied, field and direction are both required. */
		sort?: GleanPlatformUsageSearchSortInput;
		/** Add page-only visible labels or the complete-query bucket count. */
		include?: Array<'DISPLAY_NAMES' | 'TOTAL_COUNT'>;
		/** Maximum buckets per page; defaults to 100, maximum 1,000. */
		page_size?: number;
		/** Opaque cursor from a prior page. Resend the same query and page size; it is bound to the route, caller, tenant, filter-derived scope, and snapshot. Missing retained state or a snapshot older than 24 hours is expired_cursor. */
		cursor?: string;
	};
	'usageLimits.evaluate': {
		/** Explicit spend-client context. Omit type and identity fields to evaluate the authenticated user. USER may also omit identity fields to select self. */
		target:
			| {
					/** Caller evaluation, including when identity is omitted. */
					type?: 'USER';
					client_id?: string;
			  }
			| {
					/** Aggregate agent evaluation with explicit client context. */
					type: 'AGENT';
					client_id?: string;
			  };
		/** Evaluation period. */
		period: GleanPlatformPeriodInput;
	};
	'usageSettings.get': Record<string, never>;
	'usageSettings.update': {
		/** Settings for resolving limits across multiple memberships. */
		multiple_membership_resolution?: GleanPlatformMultipleMembershipResolutionSettingsInput;
		/** Settings that govern usage limit increase requests. */
		limit_increase_requests?: GleanPlatformLimitIncreaseRequestSettingsInput;
	};
	'users.get': {
		/** Canonical Glean user ID, as the list returns it. */
		user_id: string;
		/** Optional fields to add to the user. Each value only adds fields. */
		include?: Array<GleanPlatformUserIncludeInput>;
	};
	'users.list': {
		/** Maximum number of users to return. Defaults to 50. Maximum is 100. */
		page_size?: number;
		/** Opaque pagination cursor from a previous response. Send the same filters that the previous request used. */
		cursor?: string;
		/** JSON-encoded filters that choose which users are returned. The supported fields are name, email, manager_id, and department_id, each with the operator EQUALS. Multiple values OR within a filter. Multiple filters AND together. Each field may appear in only one filter. A value that matches no… */
		filters?: Array<GleanPlatformUserFilterInput>;
		/** Optional fields to add to each user. Each value only adds fields; it does not change which users are returned. */
		include?: Array<GleanPlatformUserIncludeInput>;
	};
};

type GleanDocumentedOutputs = {
	'adminAgents.list': GleanPlatformListAdminAgentsResponse;
	'adminIdpGroups.get': GleanPlatformGetIdpGroupResponse;
	'adminIdpGroups.list': GleanPlatformListIdpGroupsResponse;
	'adminOauthClients.get': GleanPlatformGetOAuthClientResponse;
	'adminOauthClients.list': GleanPlatformListOAuthClientsResponse;
	'adminRequests.create': GleanPlatformPersonalRequestResponse;
	'adminRequests.get': GleanPlatformAdministrativeRequestResponse;
	'adminRequests.list': GleanPlatformAdministrativeRequestListResponse;
	'adminRequests.resolve': GleanPlatformAdministrativeRequestResponse;
	'adminUsage.search': GleanPlatformSearchUsageResponse;
	'adminUsageLimits.apply': GleanPlatformBatchUsageLimitsResponse;
	'adminUsageLimits.evaluate': GleanPlatformEvaluateUsageLimitResponse;
	'adminUsageLimits.list': GleanPlatformListUsageLimitsResponse;
	'adminUsageLimits.reset': GleanPlatformResetUsageLimitsResponse;
	'adminUsageLimits.upsert': GleanPlatformUpsertUsageLimitResponse;
	'agentRuns.cancel': GleanPlatformAgentRunResponse;
	'agentRuns.create':
		| GleanPlatformAgentRunWaitResponse
		| GleanPlatformAgentRunResponse;
	'agentRuns.get': GleanPlatformAgentRunResponse;
	'agentRuns.list': GleanPlatformListAgentRunsResponse;
	'agentRuns.respond': GleanPlatformAgentRunResponse;
	'agentVersions.create': GleanPlatformAgentVersionGetResponse;
	'agentVersions.delete': {
		/** Glean accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'agentVersions.get': GleanPlatformAgentVersionGetResponse;
	'agentVersions.list': GleanPlatformAgentVersionsListResponse;
	'agents.create': GleanPlatformAgentGetResponse;
	'agents.delete': {
		/** Glean accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'agents.get': GleanPlatformAgentGetResponse;
	'agents.getSchemas': GleanPlatformAgentSchemasResponse;
	'agents.search': GleanPlatformAgentsSearchResponse;
	'agents.update': GleanPlatformAgentGetResponse;
	'chats.cancel': GleanPlatformChatCancelResponse;
	'chats.create': GleanPlatformChatCompletedResponse;
	'chats.update': GleanPlatformChatUpdateResponse;
	'departments.get': GleanPlatformGetDepartmentResponse;
	'departments.list': GleanPlatformListDepartmentsResponse;
	'documents.get': GleanPlatformDocumentGetResponse;
	'documents.getByUrl': GleanPlatformDocumentGetResponse;
	'documents.getMany': GleanPlatformDocumentsBatchResponse;
	'documents.search': GleanPlatformSearchResponse;
	'models.list': GleanPlatformModelsListResponse;
	'requests.create': GleanPlatformPersonalRequestResponse;
	'requests.get': GleanPlatformPersonalRequestResponse;
	'requests.list': GleanPlatformPersonalRequestListResponse;
	'searchFilters.list': GleanPlatformSearchFiltersResponse;
	'skillSources.preview': GleanPlatformSkillSourcePreviewResponse;
	'skillVersions.create': GleanPlatformSkillVersionCreateResponse;
	'skillVersions.download': FileOutput;
	'skillVersions.get': GleanPlatformSkillVersionGetResponse;
	'skillVersions.list': GleanPlatformSkillVersionsListResponse;
	'skills.create': GleanPlatformSkillCreateResponse;
	'skills.delete': {
		/** Glean accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'skills.download': FileOutput;
	'skills.get': GleanPlatformSkillGetResponse;
	'skills.import': GleanPlatformSkillImportResponse;
	'skills.list': GleanPlatformSkillsListResponse;
	'skills.sync': GleanPlatformSkillSyncResponse;
	'skills.update': GleanPlatformSkillUpdateResponse;
	'skills.validate': GleanPlatformSkillValidationResponse;
	'triggerEvents.preview': GleanPlatformTriggerEventSearchResponse;
	'triggerEvents.search': GleanPlatformTriggerEventSearchResponse;
	'triggerInputs.list': GleanPlatformTriggerPresetInputValueListResponse;
	'triggerPresets.get': GleanPlatformTriggerPresetGetResponse;
	'triggerPresets.list': GleanPlatformTriggerPresetListResponse;
	'triggers.delete': {
		/** Glean accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'triggers.get': GleanPlatformTriggerGetResponse;
	'triggers.list': GleanPlatformTriggerListResponse;
	'triggers.update': GleanPlatformTriggerGetResponse;
	'usage.search': GleanPlatformSearchUsageResponse;
	'usageLimits.evaluate': GleanPlatformEvaluateUsageLimitResponse;
	'usageSettings.get': GleanPlatformUsageSettingsResponse;
	'usageSettings.update': GleanPlatformUsageSettingsResponse;
	'users.get': GleanPlatformGetUserResponse;
	'users.list': GleanPlatformListUsersResponse;
};

export type GleanOperationOutputs = {
	[Id in keyof GleanDocumentedOutputs]:
		| GleanDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
