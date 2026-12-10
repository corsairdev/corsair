// Generated from LiveChat's OpenAPI spec (https://www.text.com/docs/api/agent-chat/v3.6/openapi.json + configuration/v3.6/openapi.json + reports/v3.6/openapi.json, version 3.6,
// fetched 2026-12-10); livechat-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

export type LiveChatJsonValue =
	| null
	| boolean
	| number
	| string
	| LiveChatJsonValue[]
	| { [key: string]: LiveChatJsonValue | undefined };

export const LIVE_CHAT_OPERATION_IDS = [
	'agent.listChats',
	'agent.listThreads',
	'agent.getChat',
	'agent.getThreadTranscript',
	'agent.listArchives',
	'agent.startChat',
	'agent.resumeChat',
	'agent.deactivateChat',
	'agent.followChat',
	'agent.unfollowChat',
	'agent.transferChat',
	'agent.addUserToChat',
	'agent.removeUserFromChat',
	'agent.sendEventPreview',
	'agent.sendEvent',
	'agent.sendRichMessagePostback',
	'agent.updateChatProperties',
	'agent.deleteChatProperties',
	'agent.updateThreadProperties',
	'agent.deleteThreadProperties',
	'agent.updateEventProperties',
	'agent.deleteEventProperties',
	'agent.tagThread',
	'agent.untagThread',
	'agent.getCustomer',
	'agent.updateCustomer',
	'agent.banCustomer',
	'agent.setRoutingStatus',
	'agent.listRoutingStatuses',
	'agent.markEventsAsSeen',
	'agent.sendThinkingIndicator',
	'agent.sendTypingIndicator',
	'agent.multicast',
	'agent.listAgentsForTransfer',
	'agent.requestThreadSummary',
	'configuration.createAgent',
	'configuration.getAgent',
	'configuration.listAgents',
	'configuration.updateAgent',
	'configuration.deleteAgent',
	'configuration.suspendAgent',
	'configuration.unsuspendAgent',
	'configuration.requestAgentUnsuspension',
	'configuration.approveAgent',
	'configuration.addAutoAccess',
	'configuration.listAutoAccesses',
	'configuration.deleteAutoAccess',
	'configuration.updateAutoAccess',
	'configuration.createBotTemplate',
	'configuration.createBot',
	'configuration.deleteBotTemplate',
	'configuration.deleteBot',
	'configuration.updateBotTemplate',
	'configuration.updateBot',
	'configuration.listBotTemplates',
	'configuration.listBots',
	'configuration.getBot',
	'configuration.issueBotToken',
	'configuration.resetBotTemplateSecret',
	'configuration.resetBotSecret',
	'configuration.listCustomerBans',
	'configuration.unbanCustomer',
	'configuration.createGreeting',
	'configuration.updateGreeting',
	'configuration.deleteGreeting',
	'configuration.listGreetings',
	'configuration.getGreeting',
	'configuration.createGroup',
	'configuration.updateGroup',
	'configuration.deleteGroup',
	'configuration.listGroups',
	'configuration.getGroup',
	'configuration.registerProperty',
	'configuration.unregisterProperty',
	'configuration.publishProperty',
	'configuration.listProperties',
	'configuration.updateLicenseProperties',
	'configuration.listLicenseProperties',
	'configuration.deleteLicenseProperties',
	'configuration.updateGroupProperties',
	'configuration.listGroupsProperties',
	'configuration.deleteGroupProperties',
	'configuration.createTag',
	'configuration.deleteTag',
	'configuration.listTags',
	'configuration.updateTag',
	'configuration.registerWebhook',
	'configuration.listWebhooks',
	'configuration.unregisterWebhook',
	'configuration.listWebhookNames',
	'configuration.enableLicenseWebhooks',
	'configuration.disableLicenseWebhooks',
	'configuration.getLicenseWebhooksState',
	'configuration.createCannedResponse',
	'configuration.updateCannedResponse',
	'configuration.listCannedResponses',
	'configuration.deleteCannedResponse',
	'configuration.listChannels',
	'configuration.checkProductLimitsForPlan',
	'configuration.getProductSource',
	'configuration.reactivateEmail',
	'configuration.updateCompanyDetails',
	'reports.chatsDuration',
	'reports.chatsTags',
	'reports.chatsTotalChats',
	'reports.chatsRatings',
	'reports.chatsRanking',
	'reports.chatsEngagement',
	'reports.chatsGreetingsConversion',
	'reports.chatsForms',
	'reports.chatsResponseTime',
	'reports.chatsFirstResponseTime',
	'reports.chatsGroups',
	'reports.agentsAvailability',
	'reports.agentsPerformance',
	'reports.customersUniqueVisitors',
	'reports.chatsQueuedVisitors',
	'reports.chatsQueuedVisitorsLeft',
	'reports.tagsChatUsage',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type LiveChatNoData = { noData: true; status?: number; reason?: string };

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type LiveChatOrNoData<T> = T extends readonly unknown[]
	? T | LiveChatNoData
	:
			| T
			| (LiveChatNoData & {
					[K in Exclude<keyof T, keyof LiveChatNoData>]?: undefined;
			  });

/**
 * A write LiveChat accepted (2xx) whose answer isn't the documented shape: no
 * body, a body on a route documented without one, or a body the output schema
 * refused (`schemaMismatch` says how). The write still happened (Y90).
 */
export type LiveChatLandedWrite =
	| { success: true; status: number; body?: LiveChatJsonValue }
	| { status: number; body: LiveChatJsonValue; schemaMismatch: string };

export type LiveChatOperationId = (typeof LIVE_CHAT_OPERATION_IDS)[number];

/** [Access object](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#access) defining which groups can access the chat or thread. */
export type LiveChatAccessInput = {
	/** Array of group IDs with access. `0` means all groups. */
	group_ids?: Array<number>;
};

/** Additional agent fields to include in the response. `work_scheduler` — The work scheduler object for the agent. `groups` — The groups the agent belongs to. `email_subscriptions` — The list of the agent's active email subscriptions. `notifications` — The list of the agent's enabled notifications.… */
export type LiveChatAgentFieldsInput = Array<
	| 'work_scheduler'
	| 'groups'
	| 'email_subscriptions'
	| 'notifications'
	| 'job_title'
	| 'mobile'
	| 'max_chats_count'
	| 'suspended'
	| 'awaiting_approval'
	| 'last_logout'
>;

/** A group the agent belongs to, with their routing priority in it. */
export type LiveChatAgentGroupMembershipInput = {
	/** The group ID. */
	id: number;
	priority?: LiveChatAgentPriorityInput;
};

/** The agent's chat routing priority in a group. `first` — the highest chat routing priority. Agents with the `first` priority get chats before others from the same group. `normal` — the medium chat routing priority. Agents with the `normal` priority get chats before those with the `last` priority,… */
export type LiveChatAgentPriorityInput =
	| 'first'
	| 'normal'
	| 'last'
	| 'supervisor';

/** A filter for agent responses. */
export type LiveChatAgentResponseFilterInput = {
	/** Filters by whether an agent response exists. */
	exists?: boolean;
	/** A modifier that makes the other `agent_response` filters operate exclusively on the agent's first response. */
	first?: boolean;
	agents?: LiveChatStringFilterTypeInput;
	groups?: LiveChatIntegerFilterTypeInput;
};

/** Filters for agents reports. If none provided, the report spans the last seven days. If filters are provided, they must contain exactly one time-based filter (`from`/`to`). */
export type LiveChatAgentsFiltersInput = {
	/** The start of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	from?: string;
	/** The end of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	to?: string;
	agents?: LiveChatStringFilterTypeInput;
	/** A group filter. */
	groups?: {
		/** An array of group IDs. */
		values?: Array<number>;
	};
};

export type LiveChatAutoAccessAccessInput = {
	/** The destination group IDs. */
	groups: Array<number>;
};

export type LiveChatAutoAccessConditionsInput = {
	/** The condition that matches on `customer_page.url` from Login or `url` from Update Customer Page. */
	url?: LiveChatUrlConditionInput;
	/** The condition that matches on the domain of the customer URL. */
	domain?: LiveChatUrlConditionInput;
	/** The condition that matches on the customer's geolocation. */
	geolocation?: LiveChatGeolocationConditionInput;
};

/** Additional bot fields to include in the response. `groups` — The groups a bot belongs to. `work_scheduler` — The work scheduler object for a bot. `job_title` — The bot's job title. `max_chats_count` — The bot's maximum number of concurrent chats. `timezone` — The time zone in which the bot's… */
export type LiveChatBotFieldsInput = Array<
	'groups' | 'work_scheduler' | 'job_title' | 'max_chats_count' | 'timezone'
>;

export type LiveChatBotGroupInput = {
	/** The group ID. Required when `groups` is provided. */
	id: number;
	/** The bot's priority in a group. Required when `groups` is provided. `first` — The highest chat routing priority. bots get chats before others from the same group. Corresponds to the bot priority option in the Text app. `normal` — The medium chat routing priority. bots get chats before… */
	priority: 'first' | 'normal' | 'last' | 'supervisor';
};

/** Filters for chats reports. If none provided, the report spans the last seven days. If filters are provided, they must contain exactly one pair of time-based filters (`from`/`to`, `greetings.from`/`to`, or `surveys.from`/`to`). */
export type LiveChatChatsFiltersInput = {
	/** The start of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	from?: string;
	/** The end of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	to?: string;
	properties?: LiveChatPropertiesFilterInput;
	/** Agent filter. If `exists` is set to `false`, the API returns unassigned chats. */
	agents?: LiveChatStringFilterTypeInput;
	tags?: LiveChatStringFilterTypeInput;
	sales?: LiveChatIntegerFilterTypeInput;
	goals?: LiveChatIntegerFilterTypeInput;
	/** Form filters. */
	forms?: Array<LiveChatFormFilterInput>;
	event_types?: LiveChatEventTypeFilterTypeInput;
	/** A group filter. An array of group IDs. */
	groups?: LiveChatIntegerFilterTypeInput;
	greetings?: LiveChatGreetingsFilterInput;
	agent_response?: LiveChatAgentResponseFilterInput;
	/** Customer country filter. Country codes must follow the ISO 3166-1 Alpha-2 format. */
	customer_countries?: LiveChatStringFilterTypeInput;
};

/** Filters for customer reports. If none provided, the report spans the last seven days. If filters are provided, they must contain exactly one time-based filter (`from`/`to`). */
export type LiveChatCustomerFiltersInput = {
	/** The start of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	from?: string;
	/** The end of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	to?: string;
};

/** An event to send: one of the event types, named by `type`. */
export type LiveChatEventRequestInput =
	| LiveChatEventRequestFileInput
	| LiveChatEventRequestFormInput
	| LiveChatEventRequestFilledFormInput
	| LiveChatEventRequestMessageInput
	| LiveChatEventRequestRichMessageInput
	| LiveChatEventRequestCustomInput
	| LiveChatEventRequestSystemMessageInput;

/** A custom event. */
export type LiveChatEventRequestCustomInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The event type. Must be `custom`. */
	type: 'custom';
	/** The custom JSON content. */
	content?: Record<string, LiveChatJsonValue>;
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	properties?: LiveChatPropertiesInput;
};

/** A file event. */
export type LiveChatEventRequestFileInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The event type. Must be `file`. */
	type: 'file';
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	properties?: LiveChatPropertiesInput;
	/** The file URL. It must point to the Text CDN. Use the URL returned by [`upload_file`](https://www.text.com/docs/api/agent-chat/v3.6/events/upload-file). */
	url: string;
	/** The alternative text for an image. */
	alternative_text?: string;
};

/** A filled form event. */
export type LiveChatEventRequestFilledFormInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The event type. Must be `filled_form`. */
	type: 'filled_form';
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	properties?: LiveChatPropertiesInput;
	/** The form ID. */
	form_id: string;
	/** The completed form fields. See Filled form fields. */
	fields: Array<Record<string, LiveChatJsonValue>>;
};

/** A form event. */
export type LiveChatEventRequestFormInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The event type. Must be `form`. */
	type: 'form';
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	properties?: LiveChatPropertiesInput;
	/** The form ID. */
	form_id: string;
	/** The fields in the form. See Form fields. */
	fields: Array<Record<string, LiveChatJsonValue>>;
};

/** A message event. */
export type LiveChatEventRequestMessageInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The message text. The raw text can be up to 16 KB. A single UTF-8 character can use up to 4 bytes. Split longer text into multiple messages. */
	text: string;
	/** The event type. Must be `message`. */
	type: 'message';
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	properties?: LiveChatPropertiesInput;
	/** The postback that generated the message in response to a rich message. */
	postback?: Record<string, LiveChatJsonValue>;
};

/** A rich message event. */
export type LiveChatEventRequestRichMessageInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The event type. Must be `rich_message`. */
	type: 'rich_message';
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	properties?: LiveChatPropertiesInput;
	/** The template that determines how the rich message is displayed. Possible values: `cards`, `sticker`, `quick_replies`, `ecommerce`. */
	template_id: string;
	/** An array of up to 10 rich message elements. */
	elements?: Array<LiveChatRichMessageElementInput>;
};

/** A system message event. */
export type LiveChatEventRequestSystemMessageInput = {
	/** The custom event ID. */
	custom_id?: string;
	/** The event type. Must be `system_message`. */
	type: 'system_message';
	/** The text displayed to recipients. */
	text?: string;
	/** The system message type. See [System message types](https://www.text.com/docs/api/events-and-properties/system-activities.md#system-messages). */
	system_message_type: string;
	/** The event visibility. Possible values: `all`, `agents`. */
	visibility?: 'all' | 'agents';
	/** The variables substituted into the system message text. */
	text_vars?: Record<string, LiveChatJsonValue>;
};

/** A filter type for event types. You can pass only one of the following at a time: `values` or `exclude_values`. */
export type LiveChatEventTypeFilterTypeInput = {
	/** An array of [Event](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#events) type values to include. Duplicates are ignored. */
	values?: Array<string>;
	/** An array of [Event](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#events) type values to exclude. Duplicates are ignored. */
	exclude_values?: Array<string>;
	/** If `true`: returns only chats that have all elements passed in `values` or `exclude_values`. */
	require_every_value?: boolean;
};

/** A form filter object. */
export type LiveChatFormFilterInput = {
	/** The form type. */
	type?: 'pre_chat' | 'post_chat';
	/** An array of answer IDs to include. */
	values?: Array<string>;
	/** An array of answer IDs to exclude. */
	exclude_values?: Array<string>;
	/** The start of the form submission time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	from?: string;
	/** The end of the form submission time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	to?: string;
	/** If `true`: returns only surveys that have a `survey_id`. */
	exists?: boolean;
	groups?: LiveChatIntegerFilterTypeInput;
};

export type LiveChatGeolocationConditionInput = {
	/** An array of geolocation objects. Matches when at least one subcondition matches. Each subcondition is fulfilled only when all of its specified fields match. */
	values: Array<LiveChatGeolocationObjectInput>;
};

export type LiveChatGeolocationObjectInput = {
	/** The country name. For example, `"United States"`. */
	country?: string;
	/** The ISO 3166-1 alpha-2 country code. For example, `"US"`. */
	country_code?: string;
	/** The region or state name. For example, `"California"`. */
	region?: string;
	/** The city name. For example, `"Mountain View"`. */
	city?: string;
};

export type LiveChatGreetingRuleInput = {
	/** The logical condition for the rule. `and` — match all conditions. `or` — match one of the conditions. */
	condition: 'and' | 'or';
	/** The type of the rule condition. `visit_time_site` — seconds spent on the entire website; requires `value` and `operator`. `visit_time_page` — seconds spent on the current page; requires `value` and `operator`. `url_current` — current page URL to match; requires `value` and `operator`.… */
	type:
		| 'visit_time_site'
		| 'visit_time_page'
		| 'url_current'
		| 'url_visited'
		| 'url_funnel'
		| 'pages_view_number'
		| 'url_referrer'
		| 'geolocation'
		| 'visits_number'
		| 'search_keyword'
		| 'custom_variable'
		| 'ads_traffic'
		| 'url_match_page_view_number';
	/** The comparison operator for the rule. Not required for `url_funnel`, `custom_variable`, and `ads_traffic` types. */
	operator?:
		| 'equals'
		| 'doesnt_equal'
		| 'lower_than'
		| 'lower_or_equal'
		| 'greater_than'
		| 'greater_or_equal'
		| 'contains'
		| 'doesnt_contain';
	/** The value to compare against, based on the selected `operator`. Required for most rule types. */
	value?: string;
	/** An array of URL objects. Required only for the `url_funnel` and `url_match_page_view_number` types objects. */
	urls?: Array<LiveChatGreetingRuleUrlInput>;
	/** The key-value pairs. Required for `custom_variable` and `ads_traffic` types — exactly one element. */
	session_field?: Record<string, string>;
};

export type LiveChatGreetingRuleUrlInput = {
	/** The URL for the `url_funnel` and `url_match_page_view_number` rules. Required when the `urls` array is used. */
	url: string;
	/** The operator for the URL comparison. Required when the `urls` array is used. */
	operator:
		| 'equals'
		| 'doesnt_equal'
		| 'lower_than'
		| 'lower_or_equal'
		| 'greater_than'
		| 'greater_or_equal'
		| 'contains'
		| 'doesnt_contain';
};

/** A filter for chats started from greetings. */
export type LiveChatGreetingsFilterInput = {
	/** The start of the greeting time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	from?: string;
	/** The end of the greeting time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	to?: string;
	/** If `true`: the filter requires the greeting to exist. */
	exists?: boolean;
	/** An array of greeting IDs to include. */
	values?: Array<number>;
	/** An array of greeting IDs to exclude. */
	exclude_values?: Array<number>;
	groups?: LiveChatIntegerFilterTypeInput;
};

/** The additional fields to include in the response. `agent_priorities` — an object containing agents belonging to a group, along with their priorities. `routing_status` — the routing status of a group. */
export type LiveChatGroupFieldsInput = Array<
	'agent_priorities' | 'routing_status'
>;

/** A filter type for integer values. You can pass only one of the following at a time: `exists`, `values`, or `exclude_values`. */
export type LiveChatIntegerFilterTypeInput = {
	/** If `true`: the filter requires the field to exist. */
	exists?: boolean;
	/** An array of integer values to include. */
	values?: Array<number>;
	/** An array of integer values to exclude. */
	exclude_values?: Array<number>;
	/** If `true`: returns only chats that have all elements passed in `values` or `exclude_values`. */
	require_every_value?: boolean;
};

export type LiveChatMatchObjectInput = {
	/** A value to match. */
	value: string;
	/** If set to `true`: the value must match the customer URL or domain exactly. If set to `false`: the value is matched as a substring of the customer URL or domain. */
	exact_match?: boolean;
};

/** Custom properties organized by namespace, then property name. */
export type LiveChatPropertiesInput = Record<
	string,
	Record<string, LiveChatJsonValue>
>;

/** Filters chats by thread-level [properties](https://www.text.com/docs/api/events-and-properties/properties-overview). You can use [default properties](https://www.text.com/docs/api/events-and-properties/default-properties) and properties that you registered. Properties are keyed by namespace.… */
export type LiveChatPropertiesFilterInput = Record<
	string,
	Record<string, LiveChatPropertyFilterTypeInput>
>;

/** An object with location keys (`chat`, `thread`, `event`, `license`, `group`) and their access configuration. */
export type LiveChatPropertyAccessInput = {
	chat?: LiveChatPropertyLocationAccessInput;
	thread?: LiveChatPropertyLocationAccessInput;
	event?: LiveChatPropertyLocationAccessInput;
	license?: LiveChatPropertyLocationAccessInput;
	group?: LiveChatPropertyLocationAccessInput;
};

/** The access levels. Possible values: `read`, `write`. */
export type LiveChatPropertyAccessLevelInput = Array<'read' | 'write'>;

/** A filter type for chat properties. Only one value is allowed for a single property. You can pass only one of the following at a time: `exists`, `values`, or `exclude_values`. */
export type LiveChatPropertyFilterTypeInput = {
	/** If `true`: the filter requires the property to exist. */
	exists?: boolean;
	/** An array of property values to include. The array item type matches the property type (`string`, `int`, or `bool`). */
	values?: Array<LiveChatJsonValue>;
	/** An array of property values to exclude. The array item type matches the property type (`string`, `int`, or `bool`). */
	exclude_values?: Array<LiveChatJsonValue>;
};

/** An object defining which users can access the property within a location. */
export type LiveChatPropertyLocationAccessInput = {
	agent?: LiveChatPropertyAccessLevelInput;
	customer?: LiveChatPropertyAccessLevelInput;
};

/** An object with namespaces as keys and property objects as values. */
export type LiveChatPropertyNamespaceMapInput = Record<
	string,
	LiveChatPropertyNamespaceValuesInput
>;

/** An object with namespaces as keys and arrays of property names as values. */
export type LiveChatPropertyNamespaceNamesMapInput = Record<
	string,
	Array<string>
>;

/** An object with property names as keys and their values. */
export type LiveChatPropertyNamespaceValuesInput = Record<
	string,
	LiveChatJsonValue
>;

/** A range of values that the property can be set to. Works only for numeric types. */
export type LiveChatPropertyRangeInput = {
	/** The lower bound of the range. Only values equal to or greater than this are matched. */
	from?: number;
	/** The upper bound of the range. Only values equal to or lower than this are matched. */
	to?: number;
};

export type LiveChatRichMessageInput = {
	/** The template ID that defines how every rich message will be presented. */
	template_id: 'cards' | 'sticker' | 'quick_replies';
	/** The rich message elements element objects. */
	elements?: Array<LiveChatRichMessageElementInput>;
};

export type LiveChatRichMessageButtonInput = {
	/** The button text. */
	text: string;
	/** The behavior after a user clicks the button. Should be used together with `value`. */
	type: 'webview' | 'message' | 'url' | 'phone';
	/** The value associated with `type`. For the `webview` type, you can use this field to give the rich message a custom title. */
	value: string;
	/** Unique identifier for this button, sent in postback events. */
	postback_id: string;
	/** A button identifier. Automatically generated if not provided. */
	button_id?: string;
	/** The button role. */
	role?: 'default' | 'primary' | 'danger';
};

export type LiveChatRichMessageElementInput = {
	/** The title text displayed on the rich message. */
	title: string;
	/** The subtitle text displayed on the rich message. */
	subtitle: string;
	/** The image displayed on the rich message. */
	image: {
		/** The image URL. */
		url: string;
		/** The image file name. */
		name?: string;
		/** The MIME content type of the image. */
		content_type?: string;
		/** The image file size in bytes. */
		size?: number;
		/** The image width in pixels. */
		width?: number;
		/** The image height in pixels. */
		height?: number;
		/** The alternative text for the image. */
		alternative_text?: string;
	};
	/** Buttons displayed on the rich message button objects. */
	buttons?: Array<LiveChatRichMessageButtonInput>;
};

/** A filter type for string values. You can pass only one of the following at a time: `exists`, `values`, or `exclude_values`. */
export type LiveChatStringFilterTypeInput = {
	/** If `true`: the filter requires the field to exist. Available only for Chats parameters. */
	exists?: boolean;
	/** An array of string values to include. */
	values?: Array<string>;
	/** An array of string values to exclude. */
	exclude_values?: Array<string>;
	/** If `true`: returns only chats that have all elements passed in `values` or `exclude_values`. */
	require_every_value?: boolean;
};

/** Filters for the Chat Usage report. If none provided, the report spans the last seven days. */
export type LiveChatTagsFiltersInput = {
	/** The start of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	from?: string;
	/** The end of the time range. Date and time format compatible with RFC3339 with optional microsecond resolution: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
	to?: string;
	/** A group filter. */
	groups?: {
		/** An array of group IDs. */
		values?: Array<number>;
	};
};

export type LiveChatUrlConditionInput = {
	/** The positive match objects. May not be used together with `exclude_values`. */
	values?: Array<LiveChatMatchObjectInput>;
	/** The negative match objects. */
	exclude_values?: Array<LiveChatMatchObjectInput>;
};

/** The filters to check if a webhook should be triggered based on user's presence in the chat. */
export type LiveChatWebhookChatPresenceFilterInput = {
	user_ids?: LiveChatWebhookChatPresenceUserIdsInput;
	/** If set to `true`: if any bot owned by `owner_client_id` is in the chat, the webhook will be triggered. */
	my_bots?: boolean;
};

/** Only one filter (`values` or `exclude_values`) is allowed. Supports every user type (agent, customer). */
export type LiveChatWebhookChatPresenceUserIdsInput = {
	/** An array of user IDs. If any specified user is in the chat, the webhook will be triggered. */
	values?: Array<string>;
	/** An array of user IDs. If any specified user is in the chat, the webhook will not be triggered. */
	exclude_values?: Array<string>;
};

/** The filters to check if a webhook should be triggered. */
export type LiveChatWebhookFiltersInput = {
	author_type?: LiveChatWebhookFiltersAuthorTypeInput;
	/** If set to `true`: triggers webhooks only for chats with the property `source.client_id` set to my `client_id`. */
	only_my_chats?: boolean;
	chat_presence?: LiveChatWebhookChatPresenceFilterInput;
	/** An array of source types. If the source which triggered the webhook matches the filter, the webhook will be sent. `my_client` — client ID of your app. `other_clients` — client IDs other than your app's. `system` — no client ID. */
	source_type?: Array<string>;
};

/** The author type filter. Allowed only for the `incoming_event` and `event_updated` actions. */
export type LiveChatWebhookFiltersAuthorTypeInput = 'customer' | 'agent';

export type LiveChatWorkScheduleDayInput = {
	/** The day for which the working hours are set. */
	day:
		| 'sunday'
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday';
	/** If set to `true`: the given set of working hours is enabled. */
	enabled: boolean;
	/** The time when the working hours start. */
	start: string;
	/** The time when the working hours end. */
	end: string;
};

export type LiveChatWorkSchedulerInput = {
	/** The timezone for the work scheduler. Falls back to the agent's timezone if empty. Required when `schedule` is not empty. */
	timezone: string;
	/** The list of agent's working hours. */
	schedule: Array<LiveChatWorkScheduleDayInput>;
};

/** [Access object](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#access) defining which groups can access the chat or thread. */
export type LiveChatAccess = {
	/** Array of group IDs with access. `0` means all groups. */
	group_ids?: Array<number> | null;
};

export type LiveChatAddAutoAccessResponse = {
	/** Unique identifier of the created auto access. */
	id?: string | null;
};

export type LiveChatAgent = {
	/** The agent ID. */
	id?: string | null;
	/** Unique identifier of the agent's account. */
	account_id?: string | null;
	/** The agent name. */
	name?: string | null;
	/** The URL of the agent's avatar. */
	avatar?: string | null;
	/** The agent role. */
	role?: string | null;
	/** The agent's current login status. */
	login_status?: string | null;
	/** The agent's job title. */
	job_title?: string | null;
	/** The agent's mobile number. */
	mobile?: string | null;
	/** The agent's maximum number of concurrent chats. */
	max_chats_count?: number | null;
	/** If `true`: the agent is suspended. */
	suspended?: boolean | null;
	/** If `true`: the agent is awaiting approval. */
	awaiting_approval?: boolean | null;
	/** The RFC 3339 date-time of the agent's last logout. Omitted when no logout occurred. */
	last_logout?: string | null;
	/** Agent notifications that are turned on. */
	notifications?: Array<string> | null;
	/** Subscriptions sent to the agent via email. */
	email_subscriptions?: Array<string> | null;
	/** Groups the agent belongs to. */
	groups?: Array<LiveChatGroup> | null;
	work_scheduler?: LiveChatWorkScheduler | null;
};

export type LiveChatAgentForTransfer = {
	/** The agent ID. */
	agent_id?: string | null;
	/** The total number of active chats the agent currently has. */
	total_active_chats?: number | null;
};

export type LiveChatAgentListItem = {
	/** The agent ID. */
	id?: string | null;
	/** Unique identifier of the agent's account. */
	account_id?: string | null;
	/** The agent name. */
	name?: string | null;
	/** The path to the agent's avatar. */
	avatar_path?: string | null;
	/** The agent role. */
	role?: string | null;
	/** The agent's current login status. */
	login_status?: string | null;
	/** The agent's job title. */
	job_title?: string | null;
	/** The agent's mobile number. */
	mobile?: string | null;
	/** The agent's maximum number of concurrent chats. */
	max_chats_count?: number | null;
	/** Email summary subscriptions active for the agent. */
	summaries?: Array<string> | null;
	/** If `true`: the agent is suspended. */
	suspended?: boolean | null;
	/** If `true`: the agent is awaiting approval. */
	awaiting_approval?: boolean | null;
	/** The RFC 3339 date-time of the agent's last logout. Omitted when no logout occurred. */
	last_logout?: string | null;
	/** Agent notifications that are turned on. */
	notifications?: Array<string> | null;
	/** Subscriptions sent to the agent via email. */
	email_subscriptions?: Array<string> | null;
	/** Groups the agent belongs to. */
	groups?: Array<LiveChatGroup> | null;
	work_scheduler?: LiveChatWorkScheduler | null;
};

/** The agent's chat routing priority in a group. `first` — the highest chat routing priority. Agents with the `first` priority get chats before others from the same group. `normal` — the medium chat routing priority. Agents with the `normal` priority get chats before those with the `last` priority,… */
export type LiveChatAgentPriority = string;

export type LiveChatAutoAccess = {
	/** Unique identifier of the auto access. */
	id?: string | null;
	/** The description of the auto access. */
	description?: string | null;
	/** The destination access. */
	access?: LiveChatAutoAccessAccess | null;
	/** The conditions to check. At least one of `url`, `domain`, or `geolocation` must be set. */
	conditions?: LiveChatAutoAccessConditions | null;
	/** The ID of the next auto access in the ordered list. Empty for the last element in the list. */
	next_id?: string | null;
};

export type LiveChatAutoAccessAccess = {
	/** The destination group IDs. */
	groups?: Array<number> | null;
};

export type LiveChatAutoAccessConditions = {
	/** The condition that matches on `customer_page.url` from Login or `url` from Update Customer Page. */
	url?: LiveChatUrlCondition | null;
	/** The condition that matches on the domain of the customer URL. */
	domain?: LiveChatUrlCondition | null;
	/** The condition that matches on the customer's geolocation. */
	geolocation?: LiveChatGeolocationCondition | null;
};

export type LiveChatAvailabilityResponse = {
	/** The total time the chat was available in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of hours the chat was available. Only for the `day` distribution. */
			hours?: number | null;
			/** The total number of minutes the chat was available. Only for the `hour` distribution. */
			minutes?: number | null;
		}
	> | null;
};

export type LiveChatBot = {
	/** The bot ID. */
	id?: string | null;
	/** The display name. */
	name?: string | null;
	/** The URL of the bot's avatar. */
	avatar_path?: string | null;
	/** The default routing priority for a group without a defined priority. */
	default_group_priority?: string | null;
	/** The Client ID that owns the bot. */
	owner_client_id?: string | null;
	/** The maximum number of incoming chats that can be routed to the bot. */
	max_chats_count?: number | null;
	/** The bot's job title. */
	job_title?: string | null;
	/** A custom value used to categorize or identify the bot. */
	type?: string | null;
	/** Groups the bot belongs to. */
	groups?: Array<LiveChatBotGroup> | null;
	work_scheduler?: LiveChatWorkScheduler | null;
};

export type LiveChatBotGroup = {
	/** The group ID. Required when `groups` is provided. */
	id?: number | null;
	/** The bot's priority in a group. Required when `groups` is provided. `first` — The highest chat routing priority. bots get chats before others from the same group. Corresponds to the bot priority option in the Text app. `normal` — The medium chat routing priority. bots get chats before… */
	priority?: string | null;
};

export type LiveChatBotListItem = {
	/** The bot ID. */
	id?: string | null;
	/** The display name. */
	name?: string | null;
	/** The URL of the bot's avatar. */
	avatar_path?: string | null;
};

export type LiveChatBotSecretResponse = {
	/** Unique identifier of the created bot or bot template. */
	id?: string | null;
	/** The secret used to issue bot tokens via the Issue Bot Token method. */
	secret?: string | null;
};

export type LiveChatCannedResponse = {
	/** The canned response ID. */
	id?: number | null;
	/** The canned response text content. */
	text?: string | null;
	/** An array of tags that agents type to insert the canned response in a chat. In the Text app, this field is labeled Shortcuts. */
	tags?: Array<string> | null;
	/** The ID of the group the canned response belongs to. */
	group_id?: number | null;
	/** Specifies whether the canned response is private. */
	is_private?: boolean | null;
	/** The ID of the agent who last edited the canned response. */
	author_id?: string | null;
	/** The date and time when the canned response was created. */
	created_at?: string | null;
	/** The date and time when the canned response was last updated. */
	updated_at?: string | null;
};

export type LiveChatChannel = {
	/** The channel type. */
	channel_type?: string | null;
	/** An empty string for `code` and `direct_link`; the Client ID for `integration`. */
	channel_subtype?: string | null;
	/** The timestamp in RFC 3339 date-time format indicating when the channel was first used. */
	first_activity_timestamp?: string | null;
};

/** Full chat object. For full field details, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
export type LiveChatChat = {
	/** Chat ID. */
	id?: string | null;
	/** Chat users. */
	users?: Array<LiveChatUser> | null;
	thread?: LiveChatThread | null;
	properties?: LiveChatProperties | null;
	access?: LiveChatAccess | null;
	/** Whether the requester follows the chat. */
	is_followed?: boolean | null;
};

/** Chat summary object. For full field details, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
export type LiveChatChatSummary = {
	/** Chat ID. */
	id?: string | null;
	/** Chat users. */
	users?: Array<LiveChatUser> | null;
	/** Map of the last event per event type. */
	last_event_per_type?: Record<string, LiveChatJsonValue> | null;
	last_thread_summary?: LiveChatThread | null;
	properties?: LiveChatProperties | null;
	access?: LiveChatAccess | null;
	/** Whether the requester follows the chat. */
	is_followed?: boolean | null;
	/** Order of the chat in the list. */
	order?: number | null;
};

export type LiveChatChatUsageResponse = {
	/** Contains `:` pairs. */
	records?: Record<string, number> | null;
};

/** Information about the customer field or property update associated with a segment condition. */
export type LiveChatConditionProvenance = {
	/** The date and time when the customer field or property evaluated by the condition was last updated. */
	last_updated_at?: string | null;
	/** The account ID of the agent who updated the customer field or property. The field is omitted when the update is not attributed to an agent. */
	agent_account_id?: string | null;
	/** The client ID identifies the API client associated with the access token used for the update. Updates made through the Text app also include this value. The field is omitted when no client ID was recorded for the update. */
	agent_client_id?: string | null;
};

export type LiveChatCreateAgentResponse = {
	/** Unique identifier of the created agent. */
	id?: string | null;
};

export type LiveChatCreateCannedResponseResponse = {
	/** The ID of the created canned response. */
	id?: number | null;
};

export type LiveChatCreateGreetingResponse = {
	/** The ID of the newly created greeting. */
	id?: number | null;
};

export type LiveChatCustomer = {
	/** The customer ID. */
	id?: string | null;
	/** The customer type. Always `customer`. */
	type?: string | null;
	/** The customer's name. Returned only if set. */
	name?: string | null;
	/** The customer's email. Returned only if set. */
	email?: string | null;
	/** The email address suggested for the customer based on tracked activity, such as a form submission. The customer has not confirmed this address. This field is independent of `email` and is not used for identity merging or segment membership, including built-in lead segments. Returned only if set. */
	suggested_email?: string | null;
	/** The phone number suggested for the customer based on tracked activity, such as a form submission. The customer has not confirmed this number. This field is independent of `phone_number` and is not used for identity merging or segment membership, including built-in lead segments. Returned only if… */
	suggested_phone_number?: string | null;
	/** The customer's avatar. Returned only if set. */
	avatar?: string | null;
	/** The customer's phone number. Returned only if set. */
	phone_number?: string | null;
	/** The date and time when the customer's identity was created. */
	created_at?: string | null;
	/** An array of custom object-enclosed key-value pairs. Returned only if set. Available for the session duration. */
	session_fields?: Array<Record<string, LiveChatJsonValue>> | null;
	/** Counters for started threads, opened pages, etc. */
	statistics?: Record<string, LiveChatJsonValue> | null;
	/** Geolocation and opened pages from the customer's most recent online visit. Returned only if the customer logged in at least once. */
	visit?: Record<string, LiveChatJsonValue> | null;
	/** The IDs of the customer's chats. Returned only if the customer had at least one chat. */
	chat_ids?: Array<string> | null;
	omnichannel?: LiveChatOmnichannel | null;
	/** The customer's address data. Returned only if set. */
	address?: Record<string, LiveChatJsonValue> | null;
	/** An object where the keys are the IDs of the customer's properties and the values are their data. */
	customer_properties?: Record<string, LiveChatCustomerProperty> | null;
	/** The date and time of the last event created by an agent in this customer's chats. */
	agent_last_event_created_at?: string | null;
	/** The date and time of the last event created by the customer. */
	customer_last_event_created_at?: string | null;
	/** The customer's relationship level. Returned only if set. */
	relationship_level?: string | null;
	/** The ID shared by the customer records that the Customer Data Platform [merges into a single customer](https://www.text.com/docs/api/customer-data-platform#customer-identities-and-merged-customers). For every customer record in the resulting group, the value is the master customer's `id`. A… */
	cluster_id?: string | null;
	/** The customer's segment memberships. Returned only if set. */
	segment_memberships?: Array<LiveChatSegmentMembership> | null;
};

export type LiveChatCustomerBan = {
	/** The banned IP address. */
	ip?: string | null;
	/** Unique identifier of the banned customer. */
	customer_id?: string | null;
	/** The ID of the agent who issued the ban. */
	agent_id?: string | null;
	/** The ID of the thread associated with the ban. */
	thread_id?: string | null;
	/** The RFC 3339 date-time when the ban was created. */
	created_at?: string | null;
	/** The RFC 3339 date-time when the ban expires. */
	expires_at?: string | null;
};

export type LiveChatCustomerProperty = {
	/** The current value of the property. Its type is determined by the property definition's `CustomerPropertyType`. */
	value?: LiveChatJsonValue | null;
	/** The RFC 3339 datetime the value was last updated. */
	last_updated_at?: string | null;
	/** The account ID of the agent that last set this value. */
	last_updated_agent_account_id?: string | null;
	/** The client ID of the application that last set this value. */
	last_updated_agent_client_id?: string | null;
};

export type LiveChatDurationResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of chats agents had. */
			count?: number | null;
			/** The average chat duration agents had. */
			agents_chatting_duration?: number | null;
			/** The average chat duration. */
			duration?: number | null;
		}
	> | null;
};

export type LiveChatEngagementResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of chats. */
			total?: number | null;
			/** The number of chats from greetings (also known as targeted messages). */
			started_by_customer_from_greeting?: number | null;
			/** The number of chats started by a customer. */
			started_by_customer_without_greeting?: number | null;
			/** The number of chats started by an agent. */
			started_by_agent?: number | null;
		}
	> | null;
};

/** Event object. Event types include `message`, `file`, `form`, `filled_form`, `rich_message`, `custom`, `system_message`, and `system`. For full field details per type, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
export type LiveChatEvent = {
	/** Event ID. */
	id?: string | null;
	/** Event type. */
	type?: string | null;
	/** Event creation timestamp (RFC3339 with microseconds). */
	created_at?: string | null;
	/** ID of the event author. */
	author_id?: string | null;
	/** Event visibility. */
	visibility?: string | null;
	properties?: LiveChatProperties | null;
};

export type LiveChatFirstResponseTimeResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of chats. */
			count?: number | null;
			/** The average chat first response time. */
			first_response_time?: number | null;
		}
	> | null;
};

export type LiveChatFormsAnswer = {
	/** The answer ID. */
	answer_id?: string | null;
	/** The text label of the answer. */
	label?: string | null;
	/** The number of times this answer was selected for this field. */
	count?: number | null;
};

export type LiveChatFormsField = {
	/** The field ID. */
	field_id?: string | null;
	/** The text label of the form field. */
	label?: string | null;
	/** A list of answer objects. */
	answers?: Array<LiveChatFormsAnswer> | null;
};

export type LiveChatFormsRecord = {
	/** The form ID. */
	form_id?: string | null;
	/** The number of times this form was filled. */
	count?: number | null;
	/** The group ID in which this form is. */
	group_id?: number | null;
	/** Contains field objects. */
	fields?: Array<LiveChatFormsField> | null;
};

export type LiveChatFormsResponse = {
	/** Contains form objects. */
	records?: Array<LiveChatFormsRecord> | null;
};

export type LiveChatGeolocationCondition = {
	/** An array of geolocation objects. Matches when at least one subcondition matches. Each subcondition is fulfilled only when all of its specified fields match. */
	values?: Array<LiveChatGeolocationObject> | null;
};

export type LiveChatGeolocationObject = {
	/** The country name. For example, `"United States"`. */
	country?: string | null;
	/** The ISO 3166-1 alpha-2 country code. For example, `"US"`. */
	country_code?: string | null;
	/** The region or state name. For example, `"California"`. */
	region?: string | null;
	/** The city name. For example, `"Mountain View"`. */
	city?: string | null;
};

export type LiveChatGetChatResponse = {
	/** Chat ID. */
	id?: string | null;
	/** Array of [user objects](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#users) (agents and customers). */
	users?: Array<LiveChatUser> | null;
	thread?: LiveChatThread | null;
	properties?: LiveChatProperties | null;
	access?: LiveChatAccess | null;
	/** Whether the chat is followed by the requester. */
	is_followed?: boolean | null;
};

export type LiveChatGetLicenseWebhooksStateResponse = {
	/** If `true`: the license webhooks are enabled. */
	license_webhooks_enabled?: boolean | null;
};

export type LiveChatGetProductSourceResponse = {
	/** The source ID parameter passed when activating the Text product. */
	source_id?: string | null;
	/** The source type parameter passed when activating the Text product. */
	source_type?: string | null;
	/** The source URL parameter passed when activating the Text product. */
	source_url?: string | null;
};

export type LiveChatGetThreadTranscriptResponse = {
	/** The chat ID. */
	chat_id?: string | null;
	/** The thread ID. */
	thread_id?: string | null;
	/** The plain-text thread transcript. */
	transcript?: string | null;
};

export type LiveChatGreeting = {
	/** The greeting ID. */
	id?: number | null;
	/** The greeting type. `normal` — displayed on every visit. `announcement` — displayed once per visitor. */
	type?: string | null;
	/** True when the greeting is active. */
	active?: boolean | null;
	/** The ISO 8601 date-time when the greeting becomes active (if set). */
	active_from?: string | null;
	/** The ISO 8601 date-time when the greeting stops being active (if set). */
	active_until?: string | null;
	/** The greeting name. */
	name?: string | null;
	/** The ID of the group the greeting is assigned to. */
	group?: number | null;
	/** An array of rule objects that define when the greeting should be triggered. */
	rules?: Array<LiveChatGreetingRule> | null;
	/** The additional properties for the greeting as key-value pairs. */
	properties?: Record<string, string> | null;
	/** The rich message content of the greeting. */
	rich_message?: LiveChatRichMessage | null;
};

export type LiveChatGreetingRule = {
	/** The logical condition for the rule. `and` — match all conditions. `or` — match one of the conditions. */
	condition?: string | null;
	/** The type of the rule condition. `visit_time_site` — seconds spent on the entire website; requires `value` and `operator`. `visit_time_page` — seconds spent on the current page; requires `value` and `operator`. `url_current` — current page URL to match; requires `value` and `operator`.… */
	type?: string | null;
	/** The comparison operator for the rule. Not required for `url_funnel`, `custom_variable`, and `ads_traffic` types. */
	operator?: string | null;
	/** The value to compare against, based on the selected `operator`. Required for most rule types. */
	value?: string | null;
	/** An array of URL objects. Required only for the `url_funnel` and `url_match_page_view_number` types objects. */
	urls?: Array<LiveChatGreetingRuleUrl> | null;
	/** The key-value pairs. Required for `custom_variable` and `ads_traffic` types — exactly one element. */
	session_field?: Record<string, string> | null;
};

export type LiveChatGreetingRuleUrl = {
	/** The URL for the `url_funnel` and `url_match_page_view_number` rules. Required when the `urls` array is used. */
	url?: string | null;
	/** The operator for the URL comparison. Required when the `urls` array is used. */
	operator?: string | null;
};

export type LiveChatGreetingsConversionResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects (for example, `day`). Each period contains objects keyed by `greeting_id`. */
	records?: Record<
		string,
		Record<
			string,
			{
				/** The number of chats started as a result of accepting a greeting. */
				accepted?: number | null;
				/** The number of greetings customers dismissed. */
				canceled?: number | null;
				/** The number of greetings displayed. */
				displayed?: number | null;
				/** The number of goals that resulted from greetings. */
				goals?: number | null;
			}
		>
	> | null;
};

export type LiveChatGroup = {
	/** The group ID. */
	id?: number | null;
	/** The group name. */
	name?: string | null;
	/** The code of the group language. */
	language_code?: string | null;
	/** The agents' priorities in the group as a map in the `"": ""` format. Returned only when `agent_priorities` is passed in the `fields` parameter. */
	agent_priorities?: Record<string, LiveChatAgentPriority> | null;
	/** The routing status of the group. Returned only when `routing_status` is passed in the `fields` parameter. */
	routing_status?: string | null;
};

export type LiveChatGroupChatsResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<string, Record<string, number>> | null;
};

export type LiveChatGroupIdResponse = {
	/** The ID of the newly created group. */
	id?: number | null;
};

/** A group with its associated properties. */
export type LiveChatGroupPropertiesItem = {
	/** The group ID. */
	id?: number | null;
	properties?: LiveChatPropertyNamespaceMap | null;
};

export type LiveChatIssueBotTokenResponse = {
	/** A JWT bot token valid for 24 hours. */
	token?: string | null;
};

export type LiveChatListArchivesResponse = {
	/** Array of [chat objects](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#chats). */
	chats?: Array<LiveChatChat> | null;
	/** Total number of found chats. */
	found_chats?: number | null;
	/** Pagination token for the next page. */
	next_page_id?: string | null;
	/** Pagination token for the previous page. */
	previous_page_id?: string | null;
};

export type LiveChatListCannedResponsesResponse = {
	/** An array of canned response objects. */
	canned_responses?: Array<LiveChatCannedResponse> | null;
	/** The total number of canned responses found. */
	found_canned_responses?: number | null;
	/** The page ID for the next page, if it exists. */
	next_page_id?: string | null;
};

export type LiveChatListChatsResponse = {
	/** Array of [chat summary objects](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#chat-summaries). */
	chats_summary?: Array<LiveChatChatSummary> | null;
	/** Estimated number of found chats. */
	found_chats?: number | null;
	/** Pagination token for the next page. */
	next_page_id?: string | null;
	/** Pagination token for the previous page. */
	previous_page_id?: string | null;
};

export type LiveChatListGreetingsResponse = {
	/** An array of greeting objects. */
	greetings?: Array<LiveChatGreeting> | null;
	/** The total number of greetings. */
	found_greetings?: number | null;
	/** The page ID for the next page of results. Returned only if more results are available. */
	next_page_id?: string | null;
};

export type LiveChatListGroupsPropertiesResponse =
	Array<LiveChatGroupPropertiesItem>;

/** A map of namespaces to property name-value pairs. */
export type LiveChatListLicensePropertiesResponse = Record<
	string,
	LiveChatPropertyNamespaceValues
>;

/** A map of property names to their definitions. */
export type LiveChatListPropertiesResponse = Record<
	string,
	LiveChatPropertyDefinition
>;

export type LiveChatListThreadsResponse = {
	/** Array of [thread objects](https://www.text.com/docs/api/agent-chat/v3.6/data-structures#threads). */
	threads?: Array<LiveChatThread> | null;
	/** Total number of found threads. */
	found_threads?: number | null;
	/** Pagination token for the next page. */
	next_page_id?: string | null;
	/** Pagination token for the previous page. */
	previous_page_id?: string | null;
};

export type LiveChatMatchObject = {
	/** A value to match. */
	value?: string | null;
	/** If set to `true`: the value must match the customer URL or domain exactly. If set to `false`: the value is matched as a substring of the customer URL or domain. */
	exact_match?: boolean | null;
};

/** The customer's identities on supported messaging channels. */
export type LiveChatOmnichannel = {
	fbmessenger?: Array<LiveChatOmnichannelFBMessenger> | null;
	twilio?: Array<LiveChatOmnichannelTwilio> | null;
	whatsapp?: Array<LiveChatOmnichannelWhatsApp> | null;
	instagram?: Array<LiveChatOmnichannelInstagram> | null;
	telegram?: Array<LiveChatOmnichannelTelegram> | null;
	sms?: Array<LiveChatOmnichannelSms> | null;
};

export type LiveChatOmnichannelFBMessenger = {
	/** The Facebook Messenger ID. */
	id?: string | null;
	/** The Facebook Messenger display name. */
	name?: string | null;
	/** The customer's first name. */
	first_name?: string | null;
	/** The customer's last name. */
	last_name?: string | null;
	/** The URL of the customer's profile picture. */
	profile_pic?: string | null;
	/** The customer's gender. */
	gender?: string | null;
	/** The customer's locale. */
	locale?: string | null;
	/** Specifies whether the customer is a verified Facebook user. */
	is_verified_user?: boolean | null;
};

export type LiveChatOmnichannelInstagram = {
	/** The Instagram user ID. */
	ig_user_id?: string | null;
	/** The Instagram username. */
	username?: string | null;
	/** The Instagram display name. */
	name?: string | null;
	/** The URL of the Instagram profile picture. */
	profile_pic?: string | null;
	/** The number of the account's followers. */
	follower_count?: number | null;
	/** Specifies whether the Instagram account is verified. */
	is_verified_user?: boolean | null;
	/** Specifies whether the customer follows the business account. */
	is_user_follow_business?: boolean | null;
	/** Specifies whether the business account follows the customer. */
	is_business_follow_user?: boolean | null;
};

export type LiveChatOmnichannelSms = {
	/** The SMS phone number in E.164 format. */
	phone_number?: string | null;
};

export type LiveChatOmnichannelTelegram = {
	/** The Telegram user ID. */
	telegram_user_id?: number | null;
	/** The customer's first name. */
	first_name?: string | null;
	/** The customer's last name. */
	last_name?: string | null;
	/** The Telegram username. */
	username?: string | null;
	/** The language configured in the customer's Telegram client. */
	language_code?: string | null;
	/** The Telegram display name. */
	display_name?: string | null;
	/** Specifies whether the customer has a Telegram Premium subscription. */
	is_premium?: boolean | null;
};

export type LiveChatOmnichannelTwilio = {
	/** The Twilio phone number in E.164 format. */
	phone_number?: string | null;
};

export type LiveChatOmnichannelWhatsApp = {
	/** The WhatsApp ID. */
	id?: string | null;
	/** The WhatsApp display name. */
	name?: string | null;
	/** The WhatsApp phone number in E.164 format. */
	phone_number?: string | null;
};

export type LiveChatPerformanceRecord = {
	/** The total number of chats the agent had in the specified period. */
	chats_count?: number | null;
	/** The number of the agent's chats rated `good`. */
	chats_rated_good?: number | null;
	/** The number of the agent's chats rated `bad`. */
	chats_rated_bad?: number | null;
	/** The number of chats where the agent replied to the first message sent by the customer. */
	first_response_chats_count?: number | null;
	/** The average time (in seconds) the agent took to send a first reply to the customers' messages. */
	first_response_time?: number | null;
	/** The time (in seconds) during which the agent had the `accepting_chats` status set. */
	accepting_chats_time?: number | null;
	/** The time (in seconds) during which the agent was chatting. */
	chatting_time?: number | null;
	/** The time (in seconds) during which the agent was logged in. */
	logged_in_time?: number | null;
	/** The time (in seconds) during which the agent had the `not_accepting_chats` status set. */
	not_accepting_chats_time?: number | null;
};

export type LiveChatPerformanceResponse = {
	summary?: LiveChatPerformanceSummary | null;
	/** Contains agent objects keyed by agent identifier. */
	records?: Record<string, LiveChatPerformanceRecord> | null;
};

/** A summary for all agents. */
export type LiveChatPerformanceSummary = {
	/** The total number of chats the agents had in the specified period. */
	chats_count?: number | null;
	/** The number of chats rated `good`. */
	chats_rated_good?: number | null;
	/** The number of chats rated `bad`. */
	chats_rated_bad?: number | null;
	/** The total number of chats in which the agents replied to the first message sent by the customers. */
	first_response_chats_count?: number | null;
	/** The average time (in seconds) the agents took to send a first reply to the customers' messages. */
	first_response_time?: number | null;
};

export type LiveChatPrechatSurveyField = {
	/** The pre-chat survey field key. */
	key?: string | null;
	/** The pre-chat survey field value. */
	value?: string | null;
	/** The pre-chat survey field ID. */
	id?: string | null;
	/** The pre-chat survey field type. */
	type?: string | null;
};

export type LiveChatProductLimitItem = {
	/** The resource name that exceeded the plan limit. `agents` — the number of active agents, including bots, that exceeded the limit. `groups` — the number of groups that exceeded the limit. `banned` — the number of banned visitors that exceeded the limit. `queue` — the number of chats waiting in the… */
	resource?: string | null;
	/** The number by which the current usage exceeds the plan limit. */
	limit_balance?: number | null;
	/** The ID of the specific resource instance that exceeded the limit (e.g. agent ID or group ID). Returned only when applicable. */
	id?: string | null;
};

/** Custom properties organized by namespace, then property name. */
export type LiveChatProperties = Record<
	string,
	Record<string, LiveChatJsonValue>
>;

/** An object with location keys (`chat`, `thread`, `event`, `license`, `group`) and their access configuration. */
export type LiveChatPropertyAccess = {
	chat?: LiveChatPropertyLocationAccess | null;
	thread?: LiveChatPropertyLocationAccess | null;
	event?: LiveChatPropertyLocationAccess | null;
	license?: LiveChatPropertyLocationAccess | null;
	group?: LiveChatPropertyLocationAccess | null;
};

/** The access levels. Possible values: `read`, `write`. */
export type LiveChatPropertyAccessLevel = Array<string>;

/** The definition of a registered property. */
export type LiveChatPropertyDefinition = {
	/** The property type. */
	type?: string | null;
	/** The property description. */
	description?: string | null;
	access?: LiveChatPropertyAccess | null;
	/** The public access level of the property. Present only for published properties. */
	public_access?: Array<string> | null;
};

/** An object defining which users can access the property within a location. */
export type LiveChatPropertyLocationAccess = {
	agent?: LiveChatPropertyAccessLevel | null;
	customer?: LiveChatPropertyAccessLevel | null;
};

/** An object with namespaces as keys and property objects as values. */
export type LiveChatPropertyNamespaceMap = Record<
	string,
	LiveChatPropertyNamespaceValues
>;

/** An object with property names as keys and their values. */
export type LiveChatPropertyNamespaceValues = Record<string, LiveChatJsonValue>;

export type LiveChatQueueCustomVariable = {
	/** The custom variable key. */
	key?: string | null;
	/** The decoded custom variable value. */
	value?: string | null;
};

export type LiveChatQueueStats = {
	/** The visitor count. */
	count?: number | null;
	/** The minimum time (in seconds) spent in the queue. */
	min?: number | null;
	/** The maximum time (in seconds) spent in the queue. */
	max?: number | null;
	/** The average time (in seconds) spent in the queue. */
	avg?: number | null;
};

export type LiveChatQueuedVisitorRecord = {
	/** An array of pre-chat survey fields. */
	prechat_survey?: Array<LiveChatPrechatSurveyField> | null;
	/** Customer details. */
	visitor?: {
		/** The customer ID. */
		id?: string | null;
		/** The customer name set in the pre-chat survey. */
		name?: string | null;
		/** The customer email set in the pre-chat survey. */
		email?: string | null;
		/** The customer IP. */
		ip?: string | null;
		/** An array of custom variables in key-value format. */
		visitor_custom_variables?: Array<LiveChatQueueCustomVariable> | null;
	} | null;
	/** The queue data. */
	queue?: {
		/** The queue duration (in seconds). */
		duration?: number | null;
		/** The URL where the queue occurred. */
		url?: string | null;
		/** The group to which the chat was routed. */
		group?: number | null;
		/** The queue start date. */
		start_date?: string | null;
	} | null;
	/** An array of integration variables in key-value format. */
	integration_variables?: Array<LiveChatQueueCustomVariable> | null;
};

export type LiveChatQueuedVisitorsLeftResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** A report summary. */
	summary?: {
		/** The number of customers with identifying data. */
		left_without_details?: number | null;
		/** The total number of returned pages. */
		total_pages?: number | null;
	} | null;
	/** A map of records keyed by chat ID. Each value contains information about visitors who abandoned the queue. */
	records?: Record<string, LiveChatQueuedVisitorRecord> | null;
};

export type LiveChatQueuedVisitorsResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** Visitors who left the queue without starting a chat. */
			left_queue?: LiveChatQueueStats | null;
			/** Visitors who waited in the queue and entered a chat. */
			queued?: LiveChatQueueStats | null;
		}
	> | null;
};

export type LiveChatRankingResponse = {
	/** Contains agent objects keyed by agent identifier. */
	records?: Record<
		string,
		{
			/** The total number of chats the agent had in the specified period. */
			total?: number | null;
			/** The number of the agent's chats rated `good`. */
			good?: number | null;
			/** The number of the agent's chats rated `bad`. */
			bad?: number | null;
			/** The agent's score. */
			score?: number | null;
		}
	> | null;
};

export type LiveChatRatingsResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of chats. */
			chats?: number | null;
			/** The number of chats rated `bad`. */
			bad?: number | null;
			/** The number of chats rated `good`. */
			good?: number | null;
		}
	> | null;
};

export type LiveChatRegisterWebhookResponse = {
	/** Unique ID of the registered webhook. */
	id?: string | null;
};

export type LiveChatResetBotSecretResponse = {
	/** The new bot secret. */
	secret?: string | null;
};

export type LiveChatResponseTimeResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of chats. */
			count?: number | null;
			/** The average chat response time. */
			response_time?: number | null;
		}
	> | null;
};

export type LiveChatResumeChatResponse = {
	/** The ID of the created thread. */
	thread_id?: string | null;
	/** IDs of user-generated events. Returned only when the chat was resumed with initial events. Server-side generated events are excluded. */
	event_ids?: Array<string> | null;
};

export type LiveChatRichMessage = {
	/** The template ID that defines how every rich message will be presented. */
	template_id?: string | null;
	/** The rich message elements element objects. */
	elements?: Array<LiveChatRichMessageElement> | null;
};

export type LiveChatRichMessageButton = {
	/** The button text. */
	text?: string | null;
	/** The behavior after a user clicks the button. Should be used together with `value`. */
	type?: string | null;
	/** The value associated with `type`. For the `webview` type, you can use this field to give the rich message a custom title. */
	value?: string | null;
	/** Unique identifier for this button, sent in postback events. */
	postback_id?: string | null;
	/** A button identifier. Automatically generated if not provided. */
	button_id?: string | null;
	/** The button role. */
	role?: string | null;
};

export type LiveChatRichMessageElement = {
	/** The title text displayed on the rich message. */
	title?: string | null;
	/** The subtitle text displayed on the rich message. */
	subtitle?: string | null;
	/** The image displayed on the rich message. */
	image?: {
		/** The image URL. */
		url?: string | null;
		/** The image file name. */
		name?: string | null;
		/** The MIME content type of the image. */
		content_type?: string | null;
		/** The image file size in bytes. */
		size?: number | null;
		/** The image width in pixels. */
		width?: number | null;
		/** The image height in pixels. */
		height?: number | null;
		/** The alternative text for the image. */
		alternative_text?: string | null;
	} | null;
	/** Buttons displayed on the rich message button objects. */
	buttons?: Array<LiveChatRichMessageButton> | null;
};

export type LiveChatRoutingStatus = {
	/** The agent ID. */
	agent_id?: string | null;
	/** The agent's current routing status. */
	status?: string | null;
};

/** The customer's membership state for a segment. */
export type LiveChatSegmentMembership = {
	/** The segment definition ID. */
	segment_id?: number | null;
	/** If `true`: the customer meets all conditions of the segment. */
	is_member?: boolean | null;
	/** The date and time when `is_member` last changed. Returned only if the customer belonged to the segment at least once. */
	membership_last_updated_at?: string | null;
	/** Account IDs of agents credited with the customer joining the segment. Returned only when an agent's change added the customer to the segment. */
	membership_attribution?: Array<string> | null;
	/** A map of met condition names to their provenance. A met condition is returned even if the customer does not belong to the segment. */
	conditions_provenance?: Record<string, LiveChatConditionProvenance> | null;
};

export type LiveChatSendEventResponse = {
	/** The ID of the sent event. */
	event_id?: string | null;
};

export type LiveChatStartChatResponse = {
	/** The ID of the created chat. */
	chat_id?: string | null;
	/** The ID of the created thread. */
	thread_id?: string | null;
	/** IDs of user-generated events. Returned only when the chat was started with initial events. Server-side generated events are excluded. */
	event_ids?: Array<string> | null;
};

export type LiveChatTag = {
	/** The tag name. */
	name?: string | null;
	/** An array of group IDs the tag is assigned to. */
	group_ids?: Array<number> | null;
	/** The ID of the agent who created the tag. */
	author_id?: string | null;
	/** The timestamp in RFC 3339 date-time format indicating when the tag was created. */
	created_at?: string | null;
};

export type LiveChatTagsReportResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects. Each key is a period (for example, `day`) and the value is an object of `:` pairs. */
	records?: Record<string, Record<string, number>> | null;
};

/** Thread object. For full field details, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
export type LiveChatThread = {
	/** Thread ID. */
	id?: string | null;
	/** Chat ID. */
	chat_id?: string | null;
	/** Whether the thread is active. */
	active?: boolean | null;
	/** IDs of users present in the thread. */
	user_ids?: Array<string> | null;
	/** Thread events. */
	events?: Array<LiveChatEvent> | null;
	/** An AI-generated summary of the thread. Present only for inactive threads, and only when the [`auto_summary_enabled`](https://www.text.com/docs/api/events-and-properties/default-properties#auto_summary_enabled) chat property is enabled, or when `agent.requestThreadSummary` was called for the… */
	summary?: {
		/** The status of the summary generation process. */
		status?: string | null;
		/** The summary format version. A missing `version` indicates the legacy format, which has a `text` field instead of `content`. */
		version?: number | null;
		/** The summary content. */
		content?: {
			/** A short title describing the thread. */
			title?: string | null;
			/** Key points summarizing the thread. */
			summary_bullets?: Array<string> | null;
		} | null;
		/** The text summary of the thread, with bullet points included in a single string. Present only in the legacy format, when `version` is missing. */
		text?: string | null;
		/** Summary update timestamp (RFC3339 with microseconds). */
		updated_at?: string | null;
	} | null;
	properties?: LiveChatProperties | null;
	access?: LiveChatAccess | null;
	/** Thread creation timestamp (RFC3339 with microseconds). */
	created_at?: string | null;
	/** ID of the previous thread in the chat (if exists). */
	previous_thread_id?: string | null;
	/** ID of the next thread in the chat (if exists). */
	next_thread_id?: string | null;
};

export type LiveChatTotalChatsResponse = {
	/** The total number of chats in the specified date range. */
	total?: number | null;
	/** Contains distribution objects, for example, `day`. */
	records?: Record<
		string,
		{
			/** The total number of chats. */
			total?: number | null;
			/** The number of continuous chats. */
			continuous?: number | null;
		}
	> | null;
};

export type LiveChatUniqueVisitorsResponse = {
	/** A report summary. */
	summary?: {
		/** The number of unique visitors. */
		unique_visitors?: number | null;
		/** The number of page views. */
		page_views?: number | null;
	} | null;
};

export type LiveChatUrlCondition = {
	/** The positive match objects. May not be used together with `exclude_values`. */
	values?: Array<LiveChatMatchObject> | null;
	/** The negative match objects. */
	exclude_values?: Array<LiveChatMatchObject> | null;
};

/** User object (agent or customer). For full field details, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
export type LiveChatUser = {
	/** User ID. */
	id?: string | null;
	/** User type. */
	type?: string | null;
	/** User's display name. */
	name?: string | null;
	/** User's email address (agents only). */
	email?: string | null;
	/** Whether the user is currently present in the chat. */
	present?: boolean | null;
};

export type LiveChatWebhook = {
	/** Unique ID of the webhook. */
	id?: string | null;
	/** The destination URL for the webhook. */
	url?: string | null;
	/** The webhook description. */
	description?: string | null;
	/** The action that triggers sending the webhook. */
	action?: string | null;
	/** The secret key sent in webhooks to verify the source. */
	secret_key?: string | null;
	/** Additional data arriving with the webhook. */
	additional_data?: Array<string> | null;
	filters?: LiveChatWebhookFilters | null;
	/** The Client ID that owns the webhook. */
	owner_client_id?: string | null;
	/** The webhook type. */
	type?: string | null;
};

/** The filters to check if a webhook should be triggered based on user's presence in the chat. */
export type LiveChatWebhookChatPresenceFilter = {
	user_ids?: LiveChatWebhookChatPresenceUserIds | null;
	/** If set to `true`: if any bot owned by `owner_client_id` is in the chat, the webhook will be triggered. */
	my_bots?: boolean | null;
};

/** Only one filter (`values` or `exclude_values`) is allowed. Supports every user type (agent, customer). */
export type LiveChatWebhookChatPresenceUserIds = {
	/** An array of user IDs. If any specified user is in the chat, the webhook will be triggered. */
	values?: Array<string> | null;
	/** An array of user IDs. If any specified user is in the chat, the webhook will not be triggered. */
	exclude_values?: Array<string> | null;
};

/** The filters to check if a webhook should be triggered. */
export type LiveChatWebhookFilters = {
	author_type?: LiveChatWebhookFiltersAuthorType | null;
	/** If set to `true`: triggers webhooks only for chats with the property `source.client_id` set to my `client_id`. */
	only_my_chats?: boolean | null;
	chat_presence?: LiveChatWebhookChatPresenceFilter | null;
	/** An array of source types. If the source which triggered the webhook matches the filter, the webhook will be sent. `my_client` — client ID of your app. `other_clients` — client IDs other than your app's. `system` — no client ID. */
	source_type?: Array<string> | null;
};

/** The author type filter. Allowed only for the `incoming_event` and `event_updated` actions. */
export type LiveChatWebhookFiltersAuthorType = string;

export type LiveChatWebhookNameItem = {
	/** The webhook action name. */
	action?: string | null;
	/** Available filter names for this action. */
	filters?: Array<string> | null;
	/** Available additional data fields for this action. */
	additional_data?: Array<string> | null;
};

export type LiveChatWorkScheduleDay = {
	/** The day for which the working hours are set. */
	day?: string | null;
	/** If set to `true`: the given set of working hours is enabled. */
	enabled?: boolean | null;
	/** The time when the working hours start. */
	start?: string | null;
	/** The time when the working hours end. */
	end?: string | null;
};

export type LiveChatWorkScheduler = {
	/** The timezone for the work scheduler. Falls back to the agent's timezone if empty. Required when `schedule` is not empty. */
	timezone?: string | null;
	/** The list of agent's working hours. */
	schedule?: Array<LiveChatWorkScheduleDay> | null;
};

export type LiveChatOperationInputs = {
	'agent.listChats': {
		/** When paginating, filters provided in the first request are remembered for subsequent pages. Providing a new `filters` object will result in a `validation` error. To reset filters, start paginating with a new set. */
		filters?: {
			/** If `true`: returns active chats only. If `false`: returns inactive chats only. If not provided: returns both. */
			active?: boolean;
			/** If `true`: includes chats without any threads. */
			include_chats_without_threads?: boolean;
			/** Array of group IDs. */
			group_ids?: Array<number>;
			/** Filters chats by chat-level [properties](https://www.text.com/docs/api/events-and-properties/properties-overview). You can use [default properties](https://www.text.com/docs/api/events-and-properties/default-properties) and properties that you registered, if your token has read access to them on… */
			properties?: Record<string, LiveChatJsonValue>;
		};
		/** `asc` for oldest chats first, `desc` for newest chats first. */
		sort_order?: 'asc' | 'desc';
		/** Maximum number of records per page. */
		limit?: number;
		/** Pagination token. */
		page_id?: string;
	};
	'agent.listThreads': {
		/** The chat ID. */
		chat_id: string;
		/** `asc` for oldest threads first, `desc` for newest threads first. */
		sort_order?: 'asc' | 'desc';
		/** Maximum number of records per page. Cannot be used together with `min_events_count`. */
		limit?: number;
		/** Pagination token. Cannot be used together with `min_events_count`. */
		page_id?: string;
		/** Minimum number of events to return across threads. Returns as many latest threads as needed to meet this condition. Cannot be used together with `limit`, `page_id`, or `filters`. */
		min_events_count?: number;
		/** Thread filters. Cannot be used together with `min_events_count`. */
		filters?: {
			/** Start date in RFC3339 format with microseconds: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
			from?: string;
			/** End date in RFC3339 format with microseconds: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
			to?: string;
		};
	};
	'agent.getChat': {
		/** The chat ID. */
		chat_id: string;
		/** The thread ID. Default: the latest thread (if exists). */
		thread_id?: string;
	};
	'agent.getThreadTranscript': {
		/** The chat ID. */
		chat_id: string;
		/** The thread ID. */
		thread_id: string;
	};
	'agent.listArchives': {
		/** Archive filters. */
		filters?: {
			/** Full-text search query. */
			query?: string;
			/** Start date in RFC3339 format: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
			from?: string;
			/** End date in RFC3339 format: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. */
			to?: string;
			/** Array of chat IDs. */
			chat_ids?: Array<string>;
			/** Array of thread IDs. Cannot be used with other filters or pagination. */
			thread_ids?: Array<string>;
			/** Array of group IDs. */
			group_ids?: Array<number>;
			/** Filters archived chats by thread-level [properties](https://www.text.com/docs/api/events-and-properties/properties-overview). You can use [default properties](https://www.text.com/docs/api/events-and-properties/default-properties) and properties that you registered, if your token has read access… */
			properties?: Record<string, LiveChatJsonValue>;
			/** Agent filters. If `exists` is `false`: returns unassigned chats. If `true`: returns assigned ones. Use the format `filters.agents.`. `` can be one of: `exists` (`bool`). `values` (`string[]`) — an array of values to match. `exclude_values` (`string[]`) — an array of values to exclude.… */
			agents?: Record<string, LiveChatJsonValue>;
			/** Tag filters. Use the format `filters.tags.`. `` can be one of: `exists` (`bool`). `values` (`string[]`) — an array of values to match. `exclude_values` (`string[]`) — an array of values to exclude. `require_every_value` (`bool`) — if `true`, returns only chats that have all elements passed in… */
			tags?: Record<string, LiveChatJsonValue>;
			/** Sales filters. Use the format `filters.sales.`. `` can be one of: `exists` (`bool`). `values` (`string[]`) — an array of values to match. `exclude_values` (`string[]`) — an array of values to exclude. `require_every_value` (`bool`) — if `true`, returns only chats that have all elements passed in… */
			sales?: Record<string, LiveChatJsonValue>;
			/** Goals filters. Use the format `filters.goals.`. `` can be one of: `exists` (`bool`). `values` (`string[]`) — an array of values to match. `exclude_values` (`string[]`) — an array of values to exclude. `require_every_value` (`bool`) — if `true`, returns only chats that have all elements passed in… */
			goals?: Record<string, LiveChatJsonValue>;
			/** Form filters. Each item in the array can include the following fields: `from` (`string`) — start date in RFC3339 format with microseconds: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. `to` (`string`) — end date in RFC3339 format with microseconds: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. `exists` (`bool`) —… */
			forms?: Array<Record<string, LiveChatJsonValue>>;
			/** Event type filters. Use the format `filters.event_types.`. `` can be one of: `values` (`string[]`) — an array of event types; duplicates are ignored. `exclude_values` (`string[]`) — an array of event types to exclude; duplicates are ignored. `require_every_value` (`bool`) — if `true`, returns… */
			event_types?: Record<string, LiveChatJsonValue>;
			/** Greeting filters. Use the format `filters.greetings.`. `` can be one of: `from` (`string`) — start date in RFC3339 format with microseconds: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. `to` (`string`) — end date in RFC3339 format with microseconds: `YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM`. `exists` (`bool`).… */
			greetings?: Record<string, LiveChatJsonValue>;
			/** Agent response filters. Use the format `filters.agent_response.`. `` can be one of: `exists` (`bool`). `first` (`bool`) — modifier that makes the other `agent_response` filters operate only on agents' first response. `agents.values` (`string[]`) — an array of agent IDs. `agents.exclude_values`… */
			agent_response?: Record<string, LiveChatJsonValue>;
			/** Agent type filters. Use the format `filters.agent_types.`. `` can be one of: `all_values` (`string[]`) — an array of agent type values. `any_values` (`string[]`) — an array of agent type values. `exclude_values` (`string[]`) — an array of agent type values. Allowed agent type values: `human`,… */
			agent_types?: Record<string, LiveChatJsonValue>;
			/** Ecommerce sales filters. Use the format `filters.ecommerce_sales.`. `` can be one of: `all_values` (`string[]`) — an array of ecommerce sales type values. `any_values` (`string[]`) — an array of ecommerce sales type values. `exclude_values` (`string[]`) — an array of ecommerce sales type values.… */
			ecommerce_sales?: Record<string, LiveChatJsonValue>;
			/** Customer country filters. Supports country codes in `ISO 3166-1 Alpha-2` format. */
			customer_countries?: Record<string, LiveChatJsonValue>;
			/** Customer ID to filter by. */
			customer_id?: string;
			/** Customer email to filter by. */
			customer_email?: string;
		};
		/** Highlight configuration for search query matches. */
		highlights?: {
			/** Opening HTML tag for highlighted matches. */
			pre_tag?: string;
			/** Closing HTML tag for highlighted matches. */
			post_tag?: string;
		};
		/** `asc` for oldest chats first, `desc` for newest chats first. */
		sort_order?: 'asc' | 'desc';
		/** Maximum number of records per page. */
		limit?: number;
		/** Pagination token. */
		page_id?: string;
	};
	'agent.startChat': {
		/** Initial chat configuration. */
		chat?: {
			properties?: LiveChatPropertiesInput;
			access?: LiveChatAccessInput;
			/** Users to add to the chat. Up to 4 additional agents (other than the requester) and 1 customer allowed. */
			users?: Array<{
				/** User ID. */
				id: string;
				/** User type. */
				type: 'agent' | 'customer';
			}>;
			/** Initial thread configuration. */
			thread?: {
				/** Initial events for the thread. Does not support `form` type in the Text app. */
				events?: Array<LiveChatEventRequestInput>;
				properties?: LiveChatPropertiesInput;
			};
		};
		/** If `false`: creates an inactive thread. */
		active?: boolean;
		/** If `true`: starts chat as continuous (online group not required). */
		continuous?: boolean;
	};
	'agent.resumeChat': {
		/** Chat to resume. */
		chat: {
			/** ID of the chat to resume. */
			id: string;
			access?: LiveChatAccessInput;
			properties?: LiveChatPropertiesInput;
			/** Users to add to the chat. Up to 4 additional agents (other than the requester) and 1 customer allowed. */
			users?: Array<{
				/** User ID. */
				id: string;
				/** User type. */
				type: 'agent' | 'customer';
			}>;
			/** Initial thread configuration. */
			thread?: {
				/** Initial events for the thread. */
				events?: Array<LiveChatEventRequestInput>;
				properties?: LiveChatPropertiesInput;
			};
		};
		/** If `false`: creates an inactive thread. */
		active?: boolean;
		/** If `true`: sets chat to continuous mode. If not set: leaves the current mode unchanged. */
		continuous?: boolean;
	};
	'agent.deactivateChat': {
		/** Chat ID. */
		id: string;
		/** If `true`: the requester doesn't need to be present on the chat users list. */
		ignore_requester_presence?: boolean;
	};
	'agent.followChat': {
		/** Chat ID. */
		id: string;
	};
	'agent.unfollowChat': {
		/** Chat ID. */
		id: string;
	};
	'agent.transferChat': {
		/** The chat ID. */
		id: string;
		/** Transfer target. If not provided, the chat will be transferred within the current group. */
		target?: {
			/** The type of transfer target. */
			type: 'group' | 'agent';
			/** An array of group or agent IDs to transfer the chat to. */
			ids: Array<string>;
		};
		/** If `true`: allows the chat to be enqueued after the transfer. If `false`: fails when unable to immediately assign any agent from the requested groups. */
		ignore_agents_availability?: boolean;
		/** If `true`: the requester doesn't need to be present on the list of chat users. */
		ignore_requester_presence?: boolean;
	};
	'agent.addUserToChat': {
		/** The chat ID. */
		chat_id: string;
		/** The user ID. */
		user_id: string;
		/** The user type. */
		user_type: 'agent' | 'customer';
		/** Visibility of the user in the chat. `customer` must be added with `all`. */
		visibility: 'all' | 'agents';
		/** If `true`: the requester doesn't need to be present on the list of chat users. */
		ignore_requester_presence?: boolean;
	};
	'agent.removeUserFromChat': {
		/** The chat ID. */
		chat_id: string;
		/** The user ID. */
		user_id: string;
		/** The user type. Only `agent` can be removed; customers cannot be removed from the chat. */
		user_type: 'agent';
		/** If `true`: the requester doesn't need to be present on the list of chat users. */
		ignore_requester_presence?: boolean;
	};
	'agent.sendEventPreview': {
		/** The ID of the chat to send the preview to. */
		chat_id: string;
		/** An event object. Only the `message` type is supported. For field details, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
		event: {
			type?: 'message';
			/** The message text. */
			text?: string;
			/** Must be `all` or left out. */
			visibility?: 'all';
			/** The custom event ID. */
			custom_id?: string;
		};
	};
	'agent.sendEvent': {
		/** The ID of the chat to send the event to. */
		chat_id: string;
		/** An event object. Does not support the `form` type in the Text app. For field details, see the [Agent Chat API data structures reference](https://www.text.com/docs/api/agent-chat/v3.6/data-structures). */
		event: LiveChatEventRequestInput;
	};
	'agent.sendRichMessagePostback': {
		/** The chat ID. */
		chat_id: string;
		/** The thread ID. */
		thread_id: string;
		/** The ID of the rich message event. */
		event_id: string;
		/** The postback object. */
		postback: {
			/** The postback name of the button. */
			id: string;
			/** If `true`: the postback button is toggled on. If `false`: it is toggled off. */
			toggled: boolean;
			/** The button type. */
			button_type?: string;
			/** The button value. */
			button_value?: string;
			/** E-commerce postback data. */
			ecommerce?: {
				/** The product ID. */
				product_id: string;
				/** The option ID. */
				option_id?: string;
				/** The quantity. */
				quantity?: number;
			};
		};
	};
	'agent.updateChatProperties': {
		/** The ID of the chat to update properties for. */
		id: string;
		/** Properties to set. Use the format `{"": {"": }}`. See the [storing custom data](https://www.text.com/docs/api/events-and-properties/properties-overview) guide for details on the properties format. */
		properties: Record<string, LiveChatJsonValue>;
	};
	'agent.deleteChatProperties': {
		/** The ID of the chat to delete properties from. */
		id: string;
		/** Properties to delete. Use the format `{"": [""]}`. See the [storing custom data](https://www.text.com/docs/api/events-and-properties/properties-overview) guide for details on the properties format. */
		properties: Record<string, LiveChatJsonValue>;
	};
	'agent.updateThreadProperties': {
		/** The chat ID. */
		chat_id: string;
		/** The ID of the thread to update properties for. */
		thread_id: string;
		/** Properties to set. Use the format `{"": {"": }}`. See the [storing custom data](https://www.text.com/docs/api/events-and-properties/properties-overview) guide for details on the properties format. */
		properties: Record<string, LiveChatJsonValue>;
	};
	'agent.deleteThreadProperties': {
		/** The chat ID. */
		chat_id: string;
		/** The ID of the thread to delete properties from. */
		thread_id: string;
		/** Properties to delete. Use the format `{"": [""]}`. See the [storing custom data](https://www.text.com/docs/api/events-and-properties/properties-overview) guide for details on the properties format. */
		properties: Record<string, LiveChatJsonValue>;
	};
	'agent.updateEventProperties': {
		/** The chat ID. */
		chat_id: string;
		/** The thread ID. */
		thread_id: string;
		/** The ID of the event to update properties for. */
		event_id: string;
		/** Properties to set. Use the format `{"": {"": }}`. See the [storing custom data](https://www.text.com/docs/api/events-and-properties/properties-overview) guide for details on the properties format. */
		properties: Record<string, LiveChatJsonValue>;
	};
	'agent.deleteEventProperties': {
		/** The chat ID. */
		chat_id: string;
		/** The thread ID. */
		thread_id: string;
		/** The ID of the event to delete properties from. */
		event_id: string;
		/** Properties to delete. Use the format `{"": [""]}`. See the [storing custom data](https://www.text.com/docs/api/events-and-properties/properties-overview) guide for details on the properties format. */
		properties: Record<string, LiveChatJsonValue>;
	};
	'agent.tagThread': {
		/** The ID of the chat containing the thread to tag. */
		chat_id: string;
		/** The ID of the thread to tag. */
		thread_id: string;
		/** The tag name. It's case sensitive. */
		tag: string;
	};
	'agent.untagThread': {
		/** The ID of the chat containing the thread to untag. */
		chat_id: string;
		/** The ID of the thread to untag. */
		thread_id: string;
		/** The tag name. It's case sensitive. */
		tag: string;
	};
	'agent.getCustomer': {
		/** The customer ID. */
		id: string;
	};
	'agent.updateCustomer': {
		/** The customer ID. The UUID v4 format is required. */
		id: string;
		/** The customer's name. */
		name?: string;
		/** The customer's email. */
		email?: string;
		/** The email address suggested for the customer based on tracked activity, such as a form submission. The customer has not confirmed this address. This field is independent of `email`. An empty value clears only the suggestion. */
		suggested_email?: string | null;
		/** The phone number suggested for the customer based on tracked activity, such as a form submission, in E.164 format. The customer has not confirmed this number. This field is independent of `phone_number`. An empty value clears only the suggestion. */
		suggested_phone_number?: string | null;
		/** The URL of the customer's avatar. */
		avatar?: string;
		/** The customer's phone number in E.164 format. */
		phone_number?: string;
		/** An array of custom object-enclosed key-value pairs. Respects the order of items. */
		session_fields?: Array<Record<string, LiveChatJsonValue>>;
		/** The customer's omnichannel data. */
		omnichannel?: {
			fbmessenger?: {
				/** The Facebook Messenger ID. */
				id: string;
				/** The Facebook Messenger display name. */
				name?: string;
				/** The customer's first name. */
				first_name?: string;
				/** The customer's last name. */
				last_name?: string;
				/** The URL of the customer's profile picture. */
				profile_pic?: string;
				/** The customer's gender. */
				gender?: string;
				/** The customer's locale. */
				locale?: string;
				/** If set to `true`: the customer is a verified Facebook user. */
				is_verified_user?: boolean;
			};
			twilio?: {
				/** The Twilio phone number. */
				phone_number: string;
			};
			whatsapp?: {
				/** The WhatsApp ID. */
				id: string;
				/** The WhatsApp display name. */
				name?: string;
				/** The WhatsApp phone number, in E.164 format. */
				phone_number: string;
			};
			instagram?: {
				/** The Instagram user ID. */
				ig_user_id: string;
				/** The Instagram username. */
				username?: string;
				/** The Instagram display name. */
				name?: string;
				/** The URL of the Instagram profile picture. */
				profile_pic?: string;
				/** The number of the account's followers. */
				follower_count?: number;
				/** If `true`, the Instagram account is verified. */
				is_verified_user?: boolean;
				/** If `true`, the customer follows the business account. */
				is_user_follow_business?: boolean;
				/** If `true`, the business account follows the customer. */
				is_business_follow_user?: boolean;
			};
			telegram?: {
				/** The Telegram user ID. */
				telegram_user_id: number;
				/** The customer's first name. */
				first_name?: string;
				/** The customer's last name. */
				last_name?: string;
				/** The Telegram username. */
				username?: string;
				/** The language configured in the customer's Telegram client. */
				language_code?: string;
				/** The Telegram display name. */
				display_name?: string;
				/** If `true`, the customer has a Telegram Premium subscription. */
				is_premium?: boolean | null;
			};
			sms?: {
				/** The SMS phone number, in E.164 format. */
				phone_number: string;
			};
		};
		/** The customer's address. */
		address?: {
			/** The street address. */
			address?: string;
			/** The city name. */
			city?: string;
			/** The country name. */
			country?: string;
			/** The state name. */
			state?: string;
			/** The postal code. */
			postal_code?: string;
		};
	};
	'agent.banCustomer': {
		/** The customer ID. */
		id: string;
		/** The ban details. */
		ban: {
			/** The number of days for the ban. */
			days: number;
		};
	};
	'agent.setRoutingStatus': {
		/** The routing status to set. For agents: `accepting_chats` or `not_accepting_chats`. For bot agents: `accepting_chats`, `not_accepting_chats`, or `offline`. */
		status: string;
		/** The agent ID. If not specified, the requester's status will be updated. */
		agent_id?: string;
	};
	'agent.listRoutingStatuses': {
		/** Filters for the routing statuses list. */
		filters?: {
			/** Group IDs to filter agents by. */
			group_ids?: Array<number>;
		};
	};
	'agent.markEventsAsSeen': {
		/** The chat ID. */
		chat_id: string;
		/** The date and time up to which events are marked as seen, in RFC 3339 format. */
		seen_up_to: string;
	};
	'agent.sendThinkingIndicator': {
		/** The ID of the chat to send the thinking indicator to. */
		chat_id: string;
		/** The title of the thinking indicator. */
		title?: string;
		/** The description of the thinking indicator. */
		description?: string;
		/** The visibility of the thinking indicator. */
		visibility?: 'all' | 'agents';
		/** A custom ID for the thinking indicator. */
		custom_id?: string;
	};
	'agent.sendTypingIndicator': {
		/** The ID of the chat to send the typing indicator to. */
		chat_id: string;
		/** The visibility of the typing indicator. */
		visibility?: 'all' | 'agents';
		/** If set to `true`: the typing indicator is shown. If set to `false`: the typing indicator is hidden. */
		is_typing: boolean;
	};
	'agent.multicast': {
		/** The recipients of the multicast message. At least one of `recipients.agents.all`, `recipients.agents.ids`, or `recipients.agents.groups` is required. */
		recipients: {
			agents?: {
				/** If set to `true`: the message is sent to all agents. */
				all?: boolean;
				/** An array of agent IDs to send the message to. */
				ids?: Array<string>;
				/** An array of group IDs to send the message to. */
				groups?: Array<number>;
			};
		};
		/** A JSON message to be sent. */
		content: LiveChatJsonValue;
		/** The multicast message type. */
		type?: string;
	};
	'agent.listAgentsForTransfer': {
		/** The ID of the chat you want to transfer. */
		chat_id: string;
	};
	'agent.requestThreadSummary': {
		/** The chat ID. */
		chat_id: string;
		/** The thread ID. */
		thread_id: string;
	};
	'configuration.createAgent': {
		/** The agent ID. */
		id: string;
		/** The agent name. */
		name: string;
		/** The agent role. */
		role?: 'viceowner' | 'administrator' | 'normal';
		/** The agent's default status right after login. */
		login_status?: 'accepting chats' | 'not accepting chats';
		/** The agent's job title. */
		job_title?: string;
		/** The agent's mobile number. */
		mobile?: string;
		/** The agent's maximum number of concurrent chats. */
		max_chats_count?: number;
		/** If set to `true`: the agent will be awaiting approval after creation. Only a requester with the `subscription.lc:rw` scope can set this value to `false`. */
		awaiting_approval?: boolean;
		/** Groups the agent belongs to. */
		groups?: Array<LiveChatAgentGroupMembershipInput>;
		/** Agent notifications that are turned on. */
		notifications?: Array<
			| 'new_visitor'
			| 'incoming_chat'
			| 'returning_visitor'
			| 'queued_visitor'
			| 'visitor_is_typing'
			| 'new_goal'
			| 'unassigned_chats'
			| 'unassigned_chat_messages'
			| 'ticket'
			| 'inactive_notifications'
			| 'mute_all_sounds'
			| 'repeat_sound_notifications'
			| 'ticket_notifications'
			| 'incoming_message_for_focused_chat'
		>;
		/** Subscriptions that will be sent to the agent via email. */
		email_subscriptions?: Array<'daily_summary' | 'weekly_summary'>;
		/** The work scheduler options to set for the new agent. */
		work_scheduler?: LiveChatWorkSchedulerInput;
	};
	'configuration.getAgent': {
		/** The agent ID. */
		id: string;
		fields?: LiveChatAgentFieldsInput;
	};
	'configuration.listAgents': {
		/** The filters to apply to the agent list. */
		filters?: {
			/** The IDs of the groups from which to list agents. Returns only agents from the specified groups. */
			group_ids?: Array<number>;
			/** If provided: returns only agents whose `suspended` field matches the given value. */
			suspended?: boolean;
		};
		fields?: LiveChatAgentFieldsInput;
	};
	'configuration.updateAgent': {
		/** The agent ID. */
		id: string;
		/** The agent role. */
		role?: 'viceowner' | 'administrator' | 'normal';
		/** The agent's default status right after login. */
		login_status?: 'accepting chats' | 'not accepting chats';
		/** The agent's job title. */
		job_title?: string;
		/** The agent's mobile number. */
		mobile?: string;
		/** The agent's maximum number of concurrent chats. */
		max_chats_count?: number;
		/** Groups the agent belongs to. */
		groups?: Array<LiveChatAgentGroupMembershipInput>;
		/** Agent notifications that are turned on. */
		notifications?: Array<
			| 'new_visitor'
			| 'incoming_chat'
			| 'returning_visitor'
			| 'queued_visitor'
			| 'visitor_is_typing'
			| 'new_goal'
			| 'unassigned_chats'
			| 'unassigned_chat_messages'
			| 'ticket'
			| 'inactive_notifications'
			| 'mute_all_sounds'
			| 'repeat_sound_notifications'
			| 'ticket_notifications'
			| 'incoming_message_for_focused_chat'
		>;
		/** Subscriptions that will be sent to the agent via email. */
		email_subscriptions?: Array<'daily_summary' | 'weekly_summary'>;
		/** The work scheduler options to set for the agent. */
		work_scheduler?: LiveChatWorkSchedulerInput;
	};
	'configuration.deleteAgent': {
		/** The agent ID. */
		id: string;
	};
	'configuration.suspendAgent': {
		/** The agent ID. */
		id: string;
	};
	'configuration.unsuspendAgent': {
		/** The agent ID. */
		id: string;
	};
	'configuration.requestAgentUnsuspension': Record<string, never>;
	'configuration.approveAgent': {
		/** The agent ID. */
		id: string;
	};
	'configuration.addAutoAccess': {
		/** The destination access. Required. */
		access: LiveChatAutoAccessAccessInput;
		/** The conditions to check. At least one of `url`, `domain`, or `geolocation` must be set. */
		conditions: LiveChatAutoAccessConditionsInput;
		/** The description of the auto access. */
		description?: string;
		/** The ID of an existing auto access. Leave empty if the new auto access should be the last one in the list. */
		next_id?: string;
	};
	'configuration.listAutoAccesses': Record<string, never>;
	'configuration.deleteAutoAccess': {
		/** The auto access ID. */
		id: string;
	};
	'configuration.updateAutoAccess': {
		/** The ID of the auto access to modify. */
		id: string;
		/** The destination access. */
		access?: LiveChatAutoAccessAccessInput;
		/** The conditions to check. At least one of `url`, `domain`, or `geolocation` must be set. */
		conditions?: LiveChatAutoAccessConditionsInput;
		/** The description of the auto access. */
		description?: string;
		/** The ID of an existing auto access. Including this field moves the current auto access before the auto access specified by `next_id`. If set to an empty string, the auto access is placed at the end of the list. Omit this field entirely if no reordering is needed. */
		next_id?: string;
	};
	'configuration.createBotTemplate': {
		/** The display name. */
		name: string;
		/** The avatar URL. */
		avatar?: string;
		/** The maximum number of incoming chats that can be routed to the bot. */
		max_chats_count?: number;
		/** The default routing priority for a group without a defined priority. `first` — The highest chat routing priority. bots get chats before others from the same group. Corresponds to the bot priority option in the Text app. `normal` — The medium chat routing priority. bots get chats before… */
		default_group_priority?: 'first' | 'normal' | 'last' | 'supervisor';
		/** The bot's job title. */
		job_title?: string;
		/** The Client ID that will own the bot template. Must be owned by your organization. */
		owner_client_id: string;
		/** If set to `true`: a bot based on this template will be created on all licenses that have the given application installed. If set to `false`: only new installations will trigger bot creation. */
		affect_existing_installations?: boolean;
	};
	'configuration.createBot': {
		/** The display name. */
		name: string;
		/** The avatar URL. */
		avatar?: string;
		/** The maximum number of incoming chats that can be routed to the bot. */
		max_chats_count?: number;
		/** The default routing priority for a group without a defined priority. `first` — The highest chat routing priority. bots get chats before others from the same group. Corresponds to the bot priority option in the Text app. `normal` — The medium chat routing priority. bots get chats before… */
		default_group_priority?: 'first' | 'normal' | 'last' | 'supervisor';
		/** The bot's job title. */
		job_title?: string;
		/** Groups the bot belongs to. */
		groups?: Array<LiveChatBotGroupInput>;
		/** A custom value to categorize or identify the bot. */
		type?: string;
		/** The work scheduler options to set for the new bot. */
		work_scheduler?: LiveChatWorkSchedulerInput;
		/** The Client ID that will own the bot. Required only when authorizing via Personal Access Tokens. When provided with a Bearer Token, the `client_id` associated with the Bearer Token will be ignored. */
		owner_client_id?: string;
	};
	'configuration.deleteBotTemplate': {
		/** The bot template ID. */
		id: string;
		/** The Client ID that owns the bot template. Must be owned by your organization. */
		owner_client_id: string;
		/** If set to `true`: a bot based on this template will be deleted from all licenses that have the given application installed. */
		affect_existing_installations?: boolean;
	};
	'configuration.deleteBot': {
		/** The bot ID. */
		id: string;
	};
	'configuration.updateBotTemplate': {
		/** The bot template ID. */
		id: string;
		/** The display name. */
		name?: string;
		/** The avatar URL. */
		avatar?: string;
		/** The maximum incoming chats that can be routed to the bot. */
		max_chats_count?: number;
		/** The default routing priority for a group without a defined priority. `first` — The highest chat routing priority. bots get chats before others from the same group. Corresponds to the bot priority option in the Text app. `normal` — The medium chat routing priority. bots get chats before… */
		default_group_priority?: 'first' | 'normal' | 'last' | 'supervisor';
		/** The bot's job title. */
		job_title?: string;
		/** The Client ID that owns the bot template. Must be owned by your organization. */
		owner_client_id: string;
		/** If set to `true`: bots based on this template will be updated on all licenses that have the given application installed. */
		affect_existing_installations?: boolean;
	};
	'configuration.updateBot': {
		/** The bot ID. */
		id: string;
		/** The display name. */
		name?: string;
		/** The avatar URL. */
		avatar?: string;
		/** The maximum incoming chats that can be routed to the bot. */
		max_chats_count?: number;
		/** Groups the bot belongs to. */
		groups?: Array<LiveChatBotGroupInput>;
		/** The default routing priority for a group without a defined priority. `first` — The highest chat routing priority. bots get chats before others from the same group. Corresponds to the bot priority option in the Text app. `normal` — The medium chat routing priority. bots get chats before… */
		default_group_priority?: 'first' | 'normal' | 'last' | 'supervisor';
		/** The bot's job title. */
		job_title?: string;
		/** A custom value to categorize or identify the bot. */
		type?: string;
		/** The work scheduler options to set for the bot. */
		work_scheduler?: LiveChatWorkSchedulerInput;
	};
	'configuration.listBotTemplates': {
		/** The Client ID that owns the bot templates to list. Must be owned by your organization. */
		owner_client_id: string;
	};
	'configuration.listBots': {
		/** If set to `true`: returns all bots within the license. If set to `false`: returns only the requester's bots. */
		all?: boolean;
		fields?: LiveChatBotFieldsInput;
	};
	'configuration.getBot': {
		/** The bot ID. */
		id: string;
		fields?: LiveChatBotFieldsInput;
	};
	'configuration.issueBotToken': {
		/** The bot ID. */
		bot_id: string;
		/** The client ID. */
		client_id: string;
		/** The bot secret. */
		bot_secret: string;
		/** The organization ID. */
		organization_id: string;
	};
	'configuration.resetBotTemplateSecret': {
		/** The bot template ID. */
		id: string;
		/** The Client ID that owns the bot template. Must be owned by your organization. */
		owner_client_id: string;
		/** If set to `true`: the new secret is set for all existing bots based on this template. */
		affect_existing_installations?: boolean;
	};
	'configuration.resetBotSecret': {
		/** The bot ID. */
		id: string;
		/** The Client ID that owns the bot. Required only when authorizing via Personal Access Tokens. When provided with a Bearer Token, the `client_id` associated with the Bearer Token will be ignored. */
		owner_client_id?: string;
	};
	'configuration.listCustomerBans': Record<string, never>;
	'configuration.unbanCustomer': {
		/** The IP address to unban. Exactly one of `ip` and `customer_id` is required. */
		ip?: string;
		/** Unique identifier of the customer to unban. Exactly one of `ip` and `customer_id` is required. */
		customer_id?: string;
	};
	'configuration.createGreeting': {
		/** The greeting type. `normal` — displayed on every visit. `announcement` — displayed once per visitor. */
		type: 'normal' | 'announcement';
		/** The greeting status. If set to `true`: the greeting is active. */
		active: boolean;
		/** The RFC 3339 date-time format indicating when the greeting becomes active. */
		active_from?: string;
		/** The RFC 3339 date-time format indicating when the greeting stops being active. */
		active_until?: string;
		/** The greeting name. */
		name: string;
		/** The group ID the greeting belongs to. */
		group: number | null;
		/** An array of action rules that define when the greeting should be triggered rules. */
		rules: Array<LiveChatGreetingRuleInput>;
		/** The additional properties for the greeting as key-value pairs. Possible keys: `addon` — the addon-related property. `is_exit_intent` — the exit intent detection flag. `greeting-message_text` — the plain text message content. `greeting-message_json_key` — the JSON key for message content.… */
		properties?: Record<string, string>;
		/** The rich message content of the greeting. */
		rich_message?: LiveChatRichMessageInput;
	};
	'configuration.updateGreeting': {
		/** The ID of the greeting to update. */
		id: number;
		/** The greeting type. `normal` — displayed on every visit. `announcement` — displayed once per visitor. */
		type?: 'normal' | 'announcement';
		/** The greeting status. If set to `true`: the greeting is active. */
		active?: boolean;
		/** The RFC 3339 date-time format indicating when the greeting becomes active. */
		active_from?: string;
		/** The RFC 3339 date-time format indicating when the greeting stops being active. */
		active_until?: string;
		/** The greeting name. */
		name?: string;
		/** An array of action rules. See Create Greeting for detailed structure and validation. */
		rules?: Array<LiveChatGreetingRuleInput>;
		/** The additional properties. See Create Greeting for allowed keys. */
		properties?: Record<string, string>;
		/** The rich message content. See Create Greeting for complete structure. */
		rich_message?: LiveChatRichMessageInput;
	};
	'configuration.deleteGreeting': {
		/** The greeting ID. */
		id: number;
	};
	'configuration.listGreetings': {
		/** An array of group IDs to filter greetings. Defaults to all accessible groups. Cannot be used with `page_id`. */
		groups?: Array<number>;
		/** The page ID for pagination. When provided, `groups` and `limit` parameters are ignored as they are encoded in the page ID. Cannot be used with `groups` or `limit`. */
		page_id?: string;
		/** The number of greetings per page. Cannot be used with `page_id`. */
		limit?: number;
	};
	'configuration.getGreeting': {
		/** The greeting ID. */
		id: number;
	};
	'configuration.createGroup': {
		/** The group name. */
		name: string;
		/** The code of the group language. */
		language_code?: string;
		/** The agents' priorities in a group as a map in the `"": ""` format. */
		agent_priorities: Record<string, LiveChatAgentPriorityInput>;
	};
	'configuration.updateGroup': {
		/** The group ID. */
		id: number;
		/** The group name. */
		name?: string;
		/** The code of the group language. */
		language_code?: string;
		/** The agents' priorities in a group as a map in the `"": ""` format. */
		agent_priorities?: Record<string, LiveChatAgentPriorityInput>;
	};
	'configuration.deleteGroup': {
		/** The group ID. */
		id: number;
	};
	'configuration.listGroups': {
		fields?: LiveChatGroupFieldsInput;
	};
	'configuration.getGroup': {
		/** The group ID. */
		id: number;
		fields?: LiveChatGroupFieldsInput;
	};
	'configuration.registerProperty': {
		/** The property name. */
		name: string;
		/** The Client Id that will own the property. Must be owned by your organization. */
		owner_client_id: string;
		/** The property type. */
		type: 'int' | 'string' | 'bool' | 'tokenized_string';
		access: LiveChatPropertyAccessInput;
		/** The property description. */
		description?: string;
		/** An array of values that the property can be set to. Only one of `domain` and `range` can be set for a single property. */
		domain?: Array<LiveChatJsonValue>;
		range?: LiveChatPropertyRangeInput;
		/** The default value of the property. Validated by `domain` or `range`, if one exists. Registering a property with `default_value` is possible only if `access.` is set to `license` or to `group`. */
		default_value?: LiveChatJsonValue;
	};
	'configuration.unregisterProperty': {
		/** The property name. */
		name: string;
		/** The Client Id that owns the property. Must be owned by your organization. */
		owner_client_id: string;
	};
	'configuration.publishProperty': {
		/** The property name. */
		name: string;
		/** The Client Id that owns the property. Must be owned by your organization. */
		owner_client_id: string;
		/** The access level for Client Ids other than `owner_client_id`. */
		access_type: Array<'read' | 'write'>;
	};
	'configuration.listProperties': {
		/** The Client Id that owns the properties. Must be owned by your organization. */
		owner_client_id: string;
	};
	'configuration.updateLicenseProperties': {
		properties: LiveChatPropertyNamespaceMapInput;
	};
	'configuration.listLicenseProperties': {
		/** The properties namespace. */
		namespace?: string;
		/** The properties name prefix. */
		name_prefix?: string;
	};
	'configuration.deleteLicenseProperties': {
		properties: LiveChatPropertyNamespaceNamesMapInput;
	};
	'configuration.updateGroupProperties': {
		/** The ID of the group you set the properties for. */
		group_id: number;
		properties: LiveChatPropertyNamespaceMapInput;
	};
	'configuration.listGroupsProperties': {
		/** The IDs of the groups you retrieve properties from. Properties from all groups will be returned if an empty array is provided. */
		group_ids: Array<number>;
		/** The properties namespace. */
		namespace?: string;
		/** The properties name prefix. */
		name_prefix?: string;
	};
	'configuration.deleteGroupProperties': {
		/** The ID of the group you delete properties from. */
		id: number;
		properties: LiveChatPropertyNamespaceNamesMapInput;
	};
	'configuration.createTag': {
		/** The tag name. Matching the name of an existing tag is case insensitive. */
		name: string;
		/** An array of group IDs to assign the tag to. Can be empty. */
		group_ids?: Array<number>;
	};
	'configuration.deleteTag': {
		/** The tag name. Matching the name of an existing tag is case sensitive. */
		name: string;
	};
	'configuration.listTags': {
		/** The possible request filters. */
		filters?: {
			/** The IDs of the groups from which you want to list tags. */
			group_ids?: Array<number>;
		};
	};
	'configuration.updateTag': {
		/** The tag name. Matching the name of an existing tag is case sensitive. */
		name: string;
		/** An array of group IDs to assign the tag to. Can be empty. */
		group_ids?: Array<number>;
	};
	'configuration.registerWebhook': {
		/** The action that triggers sending a webhook. Possible values include `incoming_chat`, `chat_deactivated`, `chat_access_updated`, `chat_transferred`, `user_added_to_chat`, `user_removed_from_chat`, `incoming_event`, `event_deleted`, `event_updated`, `incoming_rich_message_postback`,… */
		action: string;
		/** The secret key sent in webhooks to verify the source of a webhook. */
		secret_key: string;
		/** The destination URL for the webhook. */
		url: string;
		/** Additional data arriving with the webhook. Possible values: `chat_properties`, `chat_presence_user_ids` (all actions except for `agent_status_changed`, `agent_deleted`). */
		additional_data?: Array<string>;
		/** The webhook description. */
		description?: string;
		filters?: LiveChatWebhookFiltersInput;
		/** The Client ID that will own the webhook. Must be owned by your organization. */
		owner_client_id: string;
		/** The webhook type. */
		type: 'bot' | 'license';
	};
	'configuration.listWebhooks': {
		/** The webhook owner (the Client ID for which the webhook is registered). */
		owner_client_id: string;
	};
	'configuration.unregisterWebhook': {
		/** The webhook ID. */
		id: string;
		/** The webhook owner (the Client ID for which the webhook is registered). */
		owner_client_id: string;
	};
	'configuration.listWebhookNames': {
		/** The API version. Default: the current stable API version. */
		version?: string;
	};
	'configuration.enableLicenseWebhooks': Record<string, never>;
	'configuration.disableLicenseWebhooks': Record<string, never>;
	'configuration.getLicenseWebhooksState': Record<string, never>;
	'configuration.createCannedResponse': {
		/** The canned response text content. The API sanitizes the text on creation and rejects the request as invalid if sanitization removes all content. */
		text: string;
		/** An array of tags that agents type to insert the canned response in a chat. In the Text app, this field is labeled Shortcuts. */
		tags: Array<string>;
		/** The ID of the group the canned response belongs to. */
		group_id: number;
		/** If set to `true`: makes the canned response private. If set to `false`: makes it public. */
		is_private?: boolean;
	};
	'configuration.updateCannedResponse': {
		/** The ID of the canned response to update. */
		id: number;
		/** The updated canned response text. The API sanitizes the text and rejects the request as invalid if sanitization removes all content. */
		text?: string;
		/** An array of tags that agents type to insert the canned response in a chat. In the Text app, this field is labeled Shortcuts. */
		tags?: Array<string>;
		/** The updated group ID for the canned response. */
		group_id?: number;
		/** If set to `true`: makes the canned response private. If set to `false`: makes it public. */
		is_private?: boolean;
	};
	'configuration.listCannedResponses': {
		/** The group IDs to filter by. If omitted, the API uses groups you have access to. */
		group_ids?: Array<number>;
		/** If set to `true`: includes private canned responses. */
		include_private?: boolean;
		/** If set to `true`: includes all private canned responses. Requires the `canned_responses--all:ro` scope. */
		include_all_private?: boolean;
		/** The number of results per page. */
		limit?: number;
		/** The page ID for pagination. */
		page_id?: string;
	};
	'configuration.deleteCannedResponse': {
		/** The ID of the canned response to delete. */
		id: number;
	};
	'configuration.listChannels': Record<string, never>;
	'configuration.checkProductLimitsForPlan': {
		/** The plan to check limits against. */
		plan: 'starter' | 'team' | 'enterprise' | 'enterpriseplus';
	};
	'configuration.getProductSource': Record<string, never>;
	'configuration.reactivateEmail': {
		/** The agent ID. */
		agent_id: string;
	};
	'configuration.updateCompanyDetails': {
		/** If set to `true`: the system will attempt to automatically fill empty fields by searching for the company's domain. If set to `false`: no enrichment is performed. */
		enrich?: boolean;
		/** The audience. */
		audience?: string;
		/** The chat purpose. */
		chat_purpose?: string;
		/** The city. */
		city?: string;
		/** The company. */
		company?: string;
		/** The company size. */
		company_size?: string;
		/** The country. */
		country?: string;
		/** The invoice email. */
		invoice_email?: string;
		/** The invoice name. */
		invoice_name?: string;
		/** The Employer Identification Number. */
		nip?: string;
		/** The postal code. */
		postal_code?: string;
		/** The state. */
		state?: string;
		/** The street. */
		street?: string;
		/** The phone. */
		phone?: string;
		/** The province. */
		province?: string;
		/** The URL. */
		url?: string;
	};
	'reports.chatsDuration': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsTags': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsTotalChats': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsRatings': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsRanking': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsEngagement': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsGreetingsConversion': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsForms': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsResponseTime': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsFirstResponseTime': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsGroups': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.agentsAvailability': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatAgentsFiltersInput;
	};
	'reports.agentsPerformance': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatAgentsFiltersInput;
	};
	'reports.customersUniqueVisitors': {
		filters?: LiveChatCustomerFiltersInput;
	};
	'reports.chatsQueuedVisitors': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
	};
	'reports.chatsQueuedVisitorsLeft': {
		/** The time distribution of results. */
		distribution?: 'hour' | 'day' | 'day-hours' | 'month' | 'year';
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatChatsFiltersInput;
		/** A non-negative integer for result pagination. */
		page?: number;
	};
	'reports.tagsChatUsage': {
		/** The IANA Time Zone identifier (for example, `America/Phoenix`). By default, the timezone is taken from the request. If not provided, it's taken from the agent's timezone. When the agent's timezone cannot be determined, `filters.from` is used to derive it. */
		timezone?: string;
		filters?: LiveChatTagsFiltersInput;
	};
};

export type LiveChatOperationOutputs = {
	'agent.listChats': LiveChatOrNoData<LiveChatListChatsResponse>;
	'agent.listThreads': LiveChatOrNoData<LiveChatListThreadsResponse>;
	'agent.getChat': LiveChatOrNoData<LiveChatGetChatResponse>;
	'agent.getThreadTranscript': LiveChatOrNoData<LiveChatGetThreadTranscriptResponse>;
	'agent.listArchives': LiveChatOrNoData<LiveChatListArchivesResponse>;
	'agent.startChat':
		| LiveChatOrNoData<LiveChatStartChatResponse>
		| LiveChatLandedWrite;
	'agent.resumeChat':
		| LiveChatOrNoData<LiveChatResumeChatResponse>
		| LiveChatLandedWrite;
	'agent.deactivateChat':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.followChat':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.unfollowChat':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.transferChat':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.addUserToChat':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.removeUserFromChat':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.sendEventPreview':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.sendEvent':
		| LiveChatOrNoData<LiveChatSendEventResponse>
		| LiveChatLandedWrite;
	'agent.sendRichMessagePostback':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.updateChatProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.deleteChatProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.updateThreadProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.deleteThreadProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.updateEventProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.deleteEventProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.tagThread':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.untagThread':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.getCustomer': LiveChatOrNoData<LiveChatCustomer>;
	'agent.updateCustomer':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.banCustomer':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.setRoutingStatus':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.listRoutingStatuses': LiveChatOrNoData<Array<LiveChatRoutingStatus>>;
	'agent.markEventsAsSeen':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.sendThinkingIndicator':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.sendTypingIndicator':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.multicast':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'agent.listAgentsForTransfer': LiveChatOrNoData<
		Array<LiveChatAgentForTransfer>
	>;
	'agent.requestThreadSummary':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.createAgent':
		| LiveChatOrNoData<LiveChatCreateAgentResponse>
		| LiveChatLandedWrite;
	'configuration.getAgent': LiveChatOrNoData<LiveChatAgent>;
	'configuration.listAgents': LiveChatOrNoData<Array<LiveChatAgentListItem>>;
	'configuration.updateAgent':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.deleteAgent':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.suspendAgent':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.unsuspendAgent':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.requestAgentUnsuspension':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.approveAgent':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.addAutoAccess':
		| LiveChatOrNoData<LiveChatAddAutoAccessResponse>
		| LiveChatLandedWrite;
	'configuration.listAutoAccesses': LiveChatOrNoData<Array<LiveChatAutoAccess>>;
	'configuration.deleteAutoAccess':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.updateAutoAccess':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.createBotTemplate':
		| LiveChatOrNoData<LiveChatBotSecretResponse>
		| LiveChatLandedWrite;
	'configuration.createBot':
		| LiveChatOrNoData<LiveChatBotSecretResponse>
		| LiveChatLandedWrite;
	'configuration.deleteBotTemplate':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.deleteBot':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.updateBotTemplate':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.updateBot':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listBotTemplates': LiveChatOrNoData<
		Array<LiveChatBotListItem>
	>;
	'configuration.listBots': LiveChatOrNoData<Array<LiveChatBotListItem>>;
	'configuration.getBot': LiveChatOrNoData<LiveChatBot>;
	'configuration.issueBotToken':
		| LiveChatOrNoData<LiveChatIssueBotTokenResponse>
		| LiveChatLandedWrite;
	'configuration.resetBotTemplateSecret':
		| LiveChatOrNoData<LiveChatResetBotSecretResponse>
		| LiveChatLandedWrite;
	'configuration.resetBotSecret':
		| LiveChatOrNoData<LiveChatResetBotSecretResponse>
		| LiveChatLandedWrite;
	'configuration.listCustomerBans': LiveChatOrNoData<
		Array<LiveChatCustomerBan>
	>;
	'configuration.unbanCustomer':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.createGreeting':
		| LiveChatOrNoData<LiveChatCreateGreetingResponse>
		| LiveChatLandedWrite;
	'configuration.updateGreeting':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.deleteGreeting':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listGreetings': LiveChatOrNoData<LiveChatListGreetingsResponse>;
	'configuration.getGreeting': LiveChatOrNoData<LiveChatGreeting>;
	'configuration.createGroup':
		| LiveChatOrNoData<LiveChatGroupIdResponse>
		| LiveChatLandedWrite;
	'configuration.updateGroup':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.deleteGroup':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listGroups': LiveChatOrNoData<Array<LiveChatGroup>>;
	'configuration.getGroup': LiveChatOrNoData<LiveChatGroup>;
	'configuration.registerProperty':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.unregisterProperty':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.publishProperty':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listProperties': LiveChatOrNoData<LiveChatListPropertiesResponse>;
	'configuration.updateLicenseProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listLicenseProperties': LiveChatOrNoData<LiveChatListLicensePropertiesResponse>;
	'configuration.deleteLicenseProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.updateGroupProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listGroupsProperties': LiveChatOrNoData<LiveChatListGroupsPropertiesResponse>;
	'configuration.deleteGroupProperties':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.createTag':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.deleteTag':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listTags': LiveChatOrNoData<Array<LiveChatTag>>;
	'configuration.updateTag':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.registerWebhook':
		| LiveChatOrNoData<LiveChatRegisterWebhookResponse>
		| LiveChatLandedWrite;
	'configuration.listWebhooks': LiveChatOrNoData<Array<LiveChatWebhook>>;
	'configuration.unregisterWebhook':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listWebhookNames': LiveChatOrNoData<
		Array<LiveChatWebhookNameItem>
	>;
	'configuration.enableLicenseWebhooks':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.disableLicenseWebhooks':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.getLicenseWebhooksState': LiveChatOrNoData<LiveChatGetLicenseWebhooksStateResponse>;
	'configuration.createCannedResponse':
		| LiveChatOrNoData<LiveChatCreateCannedResponseResponse>
		| LiveChatLandedWrite;
	'configuration.updateCannedResponse':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listCannedResponses': LiveChatOrNoData<LiveChatListCannedResponsesResponse>;
	'configuration.deleteCannedResponse':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.listChannels': LiveChatOrNoData<Array<LiveChatChannel>>;
	'configuration.checkProductLimitsForPlan': LiveChatOrNoData<
		Array<LiveChatProductLimitItem>
	>;
	'configuration.getProductSource': LiveChatOrNoData<LiveChatGetProductSourceResponse>;
	'configuration.reactivateEmail':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'configuration.updateCompanyDetails':
		| {
				/** LiveChat accepted the call; it answered with no body. */
				success: true;
		  }
		| LiveChatLandedWrite;
	'reports.chatsDuration': LiveChatOrNoData<LiveChatDurationResponse>;
	'reports.chatsTags': LiveChatOrNoData<LiveChatTagsReportResponse>;
	'reports.chatsTotalChats': LiveChatOrNoData<LiveChatTotalChatsResponse>;
	'reports.chatsRatings': LiveChatOrNoData<LiveChatRatingsResponse>;
	'reports.chatsRanking': LiveChatOrNoData<LiveChatRankingResponse>;
	'reports.chatsEngagement': LiveChatOrNoData<LiveChatEngagementResponse>;
	'reports.chatsGreetingsConversion': LiveChatOrNoData<LiveChatGreetingsConversionResponse>;
	'reports.chatsForms': LiveChatOrNoData<LiveChatFormsResponse>;
	'reports.chatsResponseTime': LiveChatOrNoData<LiveChatResponseTimeResponse>;
	'reports.chatsFirstResponseTime': LiveChatOrNoData<LiveChatFirstResponseTimeResponse>;
	'reports.chatsGroups': LiveChatOrNoData<LiveChatGroupChatsResponse>;
	'reports.agentsAvailability': LiveChatOrNoData<LiveChatAvailabilityResponse>;
	'reports.agentsPerformance': LiveChatOrNoData<LiveChatPerformanceResponse>;
	'reports.customersUniqueVisitors': LiveChatOrNoData<LiveChatUniqueVisitorsResponse>;
	'reports.chatsQueuedVisitors': LiveChatOrNoData<LiveChatQueuedVisitorsResponse>;
	'reports.chatsQueuedVisitorsLeft': LiveChatOrNoData<LiveChatQueuedVisitorsLeftResponse>;
	'reports.tagsChatUsage': LiveChatOrNoData<LiveChatChatUsageResponse>;
};
