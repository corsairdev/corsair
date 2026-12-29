// Generated from Honeycomb's OpenAPI spec (https://docs.honeycomb.io/api/openapi-public.yaml,
// fetched 2026-12-08); honeycomb-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type HoneycombJsonValue =
	| null
	| boolean
	| number
	| string
	| HoneycombJsonValue[]
	| { [key: string]: HoneycombJsonValue | undefined };

export const HONEYCOMB_OPERATION_IDS = [
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.get',
	'apiKeys.list',
	'apiKeys.update',
	'auth.get',
	'auth.getManagement',
	'boards.create',
	'boards.delete',
	'boards.get',
	'boards.list',
	'boards.replace',
	'boards.views.create',
	'boards.views.delete',
	'boards.views.get',
	'boards.views.list',
	'boards.views.replace',
	'burnAlerts.create',
	'burnAlerts.delete',
	'burnAlerts.get',
	'burnAlerts.list',
	'burnAlerts.replace',
	'columns.create',
	'columns.delete',
	'columns.get',
	'columns.list',
	'columns.replace',
	'datasetDefinitions.list',
	'datasetDefinitions.update',
	'datasets.create',
	'datasets.delete',
	'datasets.get',
	'datasets.list',
	'datasets.replace',
	'derivedColumns.create',
	'derivedColumns.delete',
	'derivedColumns.get',
	'derivedColumns.list',
	'derivedColumns.replace',
	'environments.create',
	'environments.datasets.get',
	'environments.datasets.list',
	'environments.datasets.update',
	'environments.delete',
	'environments.get',
	'environments.list',
	'environments.update',
	'events.create',
	'events.createMany',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.relationshipsDatasets.create',
	'groups.relationshipsDatasets.deleteMany',
	'groups.relationshipsDatasets.list',
	'groups.relationshipsEnvironments.create',
	'groups.relationshipsEnvironments.deleteMany',
	'groups.relationshipsEnvironments.list',
	'groups.relationshipsMembers.create',
	'groups.relationshipsMembers.deleteMany',
	'groups.relationshipsMembers.list',
	'groups.relationshipsMembers.update',
	'groups.update',
	'maps.dependenciesRequests.create',
	'maps.dependenciesRequests.get',
	'markerSettings.create',
	'markerSettings.delete',
	'markerSettings.get',
	'markerSettings.replace',
	'markers.create',
	'markers.delete',
	'markers.list',
	'markers.replace',
	'queries.create',
	'queries.get',
	'queryAnnotations.create',
	'queryAnnotations.delete',
	'queryAnnotations.get',
	'queryAnnotations.list',
	'queryAnnotations.replace',
	'queryResults.create',
	'queryResults.get',
	'recipients.create',
	'recipients.delete',
	'recipients.get',
	'recipients.list',
	'recipients.replace',
	'recipients.triggers.get',
	'reporting.slosHistorical.create',
	'signals.get',
	'signals.historicalAnomalies.list',
	'signals.list',
	'signals.recipientAssignments.create',
	'signals.replace',
	'slos.counts.get',
	'slos.countsHistory.get',
	'slos.create',
	'slos.delete',
	'slos.get',
	'slos.list',
	'slos.replace',
	'slos.resets.create',
	'slos.resets.list',
	'triggers.create',
	'triggers.delete',
	'triggers.get',
	'triggers.list',
	'triggers.replace',
	'users.list',
] as const;

export type HoneycombOperationId = (typeof HONEYCOMB_OPERATION_IDS)[number];

/** The kind of measurement the Signal is trained on. - `error_rate`: The fraction of erroring requests for the service. - `presence`: Whether the service is producing spans. */
export type HoneycombAnomalySignalInput = 'error_rate' | 'presence';

/** How far a measurement must deviate from the trained normal band before the Signal fires. Higher sensitivity narrows the normal band and catches smaller deviations. `sensitivity` is always `null` for `presence` Signals. */
export type HoneycombAnomalySignalSensitivityInput = 'low' | 'medium' | 'high';

export type HoneycombApiKeyAttributesInput =
	| HoneycombIngestKeyAttributesInput
	| HoneycombConfigurationKeyAttributesInput
	| HoneycombManagementKeyAttributesInput;

export type HoneycombBatchEventInput = {
	data?: HoneycombEventInput;
	/** Should be in RFC3339 high precision format (for example, YYYY-MM-DDTHH:MM:SS.mmmZ). May be a Unix epoch (seconds since 1970) with second or greater precision (for example, 1452759330927). Optional. If not set, defaults to the time that the API receives the event. */
	time?: string;
	/** An integer representing the denominator in the fraction 1/n when client-side sampling has been applied. Optional. If not set, defaults to `1`, meaning "not sampled". Refer to [Sampling](https://docs.honeycomb.io/manage-data-volume/sample/sampled-data-in-honeycomb/) for more detail. */
	samplerate?: number;
};

export type HoneycombBoardPanelInput =
	| HoneycombQueryPanelInput
	| HoneycombSLOPanelInput
	| HoneycombTextPanelInput;

/** The position of the panel within the layout. When X and Y coordinates are not specified for any of the panels, the layout will be generated automatically. */
export type HoneycombBoardPanelPositionInput = {
	/** The x-axis origin point for placing the panel within the layout. */
	x_coordinate?: number;
	/** The y-axis origin point for placing the panel within the layout. */
	y_coordinate?: number;
	/** The height of the panel. When not specified or set to 0, the height of the panel is calculated dynamically based on the panel type. */
	height?: number;
	/** The width of the panel. When not specified or set to 0, the width of the panel is calculated dynamically based on the panel type. */
	width?: number;
};

/** A map of values to control the display settings for the Query on the Board. Unspecified boolean values are assumed to be `false`. Unspecified integers are assumed to be `0`, unspecified arrays are assumed to be null and unspecified strings are assumed to be empty. This is incompatible with the… */
export type HoneycombBoardQueryVisualizationSettingsInput = {
	hide_compare?: boolean;
	hide_hovers?: boolean;
	hide_markers?: boolean;
	utc_xaxis?: boolean;
	overlaid_charts?: boolean;
	charts?: Array<{
		chart_index?: number;
		chart_type?:
			| 'default'
			| 'line'
			| 'stacked'
			| 'stat'
			| 'tsbar'
			| 'cbar'
			| 'cpie';
		hide_other?: boolean;
		log_scale?: boolean;
		omit_missing_values?: boolean;
		/** Optional threshold lines to display on this chart. Currently limited to at most 5 entries. */
		thresholds?: Array<HoneycombThresholdInput>;
	}>;
};

/** The type of the board. Only flexible boards are supported. */
export type HoneycombBoardTypeInput = 'flexible';

export type HoneycombBoardViewFilterInput = {
	/** The column name to filter on. */
	column: string;
	/** The filter operation. */
	operation:
		| '='
		| '!='
		| '>'
		| '>='
		| '<'
		| '<='
		| 'starts-with'
		| 'does-not-start-with'
		| 'ends-with'
		| 'does-not-end-with'
		| 'exists'
		| 'does-not-exist'
		| 'contains'
		| 'does-not-contain'
		| 'in'
		| 'not-in';
	/** The value to filter by. */
	value?: HoneycombJsonValue;
};

/** Chooses which Signals to act on. */
export type HoneycombBulkSignalSelectorInput = {
	/** The IDs of the Signals to update. */
	signal_ids: Array<string>;
};

export type HoneycombConfigurationKeyAttributesInput = {
	/** The type of API Key */
	key_type: 'configuration';
	/** A human-readable name for the API Key */
	name: string;
	/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Defaults to an empty string. */
	description?: string;
	/** Whether the API Key is disabled */
	disabled?: boolean;
	/** The permissions granted to this Configuration API Key */
	permissions?: {
		/** Whether this API Key can create new Datasets */
		create_datasets?: boolean;
		/** Whether this API Key can send Events */
		send_events?: boolean;
		/** Whether this API Key can manage Markers */
		manage_markers?: boolean;
		/** Whether this API Key can manage Triggers */
		manage_triggers?: boolean;
		/** Whether this API Key can manage Boards */
		manage_boards?: boolean;
		/** Whether this API Key can run Queries */
		run_queries?: boolean;
		/** Whether this API Key can manage Columns and Queries */
		manage_columns?: boolean;
		/** Whether this API Key can manage SLOs */
		manage_slos?: boolean;
		/** Whether this API Key can manage Recipients */
		manage_recipients?: boolean;
		/** Whether this API Key can manage Signals (Anomaly Detection) */
		manage_signals?: boolean;
		/** Whether this API Key can manage Private Boards */
		manage_privateBoards?: boolean;
		/** Whether this API Key can read Service Maps */
		read_service_maps?: boolean;
		/** Whether this API Key secret can be accessed by members in the Honeycomb dashboard. The user will only see a redacted key if they aren't an owner when this setting is enabled. This parameter has no effect when used through the API since the API never returns the configuration key secret except at… */
		visible_team_members?: boolean;
	};
};

export type HoneycombConfigurationKeyRequestInput = {
	/** The unique identifier of the Configuration Key ID with hcxlk_ prefix */
	id: string;
	type: 'api-keys';
	attributes: {
		/** A human-readable name for the API Key */
		name?: string;
		/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Omit this to leave it unchanged, or send an empty string to clear it. */
		description?: string;
		/** Whether the API Key is enabled */
		disabled?: boolean;
		/** The permissions granted to this Configuration API Key. Values omitted will not be replaced. */
		permissions?: {
			/** Whether this API Key can create new Datasets */
			create_datasets?: boolean;
			/** Whether this API Key can send Events */
			send_events?: boolean;
			/** Whether this API Key can manage Markers */
			manage_markers?: boolean;
			/** Whether this API Key can manage Triggers */
			manage_triggers?: boolean;
			/** Whether this API Key can manage Boards */
			manage_boards?: boolean;
			/** Whether this API Key can run Queries */
			run_queries?: boolean;
			/** Whether this API Key can manage Columns and Queries */
			manage_columns?: boolean;
			/** Whether this API Key can manage SLOs */
			manage_slos?: boolean;
			/** Whether this API Key can manage Recipients */
			manage_recipients?: boolean;
			/** Whether this API Key can manage Private Boards */
			manage_privateBoards?: boolean;
			/** Whether this API Key can read Service Maps */
			read_service_maps?: boolean;
			/** Whether this API Key can be accessed by members. This value is not checked when fetching API keys through the API, there are no permissions check in the API. */
			visible_team_members?: boolean;
		};
	};
};

export type HoneycombDatasetDefinitionInput = {
	/** The name of the Column or of the Calculated Field (also called Derived Column) to map to this Dataset Definition Type. An empty string clears the mapping, potentially reverting to a default mapping. */
	name: string;
} | null;

export type HoneycombEnvironmentColorInput =
	| 'blue'
	| 'green'
	| 'gold'
	| 'red'
	| 'purple'
	| 'lightBlue'
	| 'lightGreen'
	| 'lightGold'
	| 'lightRed'
	| 'lightPurple';

/** The Environment this object is associated with. */
export type HoneycombEnvironmentRelationshipInput = {
	data: {
		/** The ID of the Environment this object is associated with. */
		id: string;
		type: 'environments';
	};
};

export type HoneycombEventInput = { [key: string]: string | number | boolean };

export type HoneycombFilterColumnInput = string | null;

/** Set to "OR" to match ANY filter in the filter list */
export type HoneycombFilterCombinationInput = 'AND' | 'OR';

export type HoneycombFilterOpInput =
	| '='
	| '!='
	| '>'
	| '>='
	| '<'
	| '<='
	| 'starts-with'
	| 'does-not-start-with'
	| 'ends-with'
	| 'does-not-end-with'
	| 'exists'
	| 'does-not-exist'
	| 'contains'
	| 'does-not-contain'
	| 'in'
	| 'not-in';

export type HoneycombFilterValueInput =
	| (number | string | boolean | Array<HoneycombJsonValue>)
	| null;

export type HoneycombGroupDatasetIdentifierInput = {
	type: 'datasets';
	/** The ID of a dataset on the Team. */
	id: string;
};

export type HoneycombGroupEnvironmentIdentifierInput = {
	type: 'environments';
	/** The ID of an Environment on the Team. */
	id: string;
};

export type HoneycombGroupMemberIdentifierInput = {
	type: 'users';
	/** The ID of a user on the Team. */
	id: string;
};

export type HoneycombHavingCalculateOpInput =
	| 'COUNT'
	| 'CONCURRENCY'
	| 'SUM'
	| 'AVG'
	| 'COUNT_DISTINCT'
	| 'MAX'
	| 'MIN'
	| 'P001'
	| 'P01'
	| 'P05'
	| 'P10'
	| 'P20'
	| 'P25'
	| 'P50'
	| 'P75'
	| 'P80'
	| 'P90'
	| 'P95'
	| 'P99'
	| 'P999'
	| 'RATE_AVG'
	| 'RATE_SUM'
	| 'RATE_MAX'
	| 'COUNT_DATAPOINTS'
	| 'HISTOGRAM_COUNT';

export type HoneycombHavingOpInput = '=' | '!=' | '>' | '>=' | '<' | '<=';

export type HoneycombIngestKeyAttributesInput = HoneycombIngestKeyTypeInput & {
	/** The type of API Key */
	key_type: 'ingest';
	/** A human-readable name for the API Key */
	name: string;
	/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Defaults to an empty string. */
	description?: string;
	/** Whether the API Key is disabled */
	disabled?: boolean;
	/** The permissions granted to this Ingest API Key */
	permissions?: {
		/** Whether this API Key can create new Datasets */
		create_datasets?: boolean;
	};
};

export type HoneycombIngestKeyRequestInput = {
	/** The unique identifier of the Ingest Key ID with hcxik_ prefix */
	id: string;
	type: 'api-keys';
	attributes: {
		/** A human-readable name for the Ingest Key */
		name?: string;
		/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Omit this to leave it unchanged, or send an empty string to clear it. */
		description?: string;
		/** Whether the Ingest Key is disabled */
		disabled?: boolean;
	};
};

export type HoneycombIngestKeyTypeInput = {
	/** The type of API Key */
	key_type: 'ingest';
};

/** A Management Key. A team-wide key has no `relationships.environment`. An environment-scoped key is bound to the Environment in `relationships.environment` and can only act inside it. Team-wide Management Keys can be listed and read through this API, but not created, updated or deleted; manage… */
export type HoneycombManagementKeyAttributesInput = {
	/** The type of API Key */
	key_type: 'management';
	/** A human-readable name for the API Key */
	name: string;
	/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Defaults to an empty string. */
	description?: string;
	/** Whether the API Key is disabled */
	disabled?: boolean;
	/** The scopes granted to this API Key, at most one for each resource. A `write` scope includes `read`. The `goal-agents` resource has one scope, `goal-agents:invoke`, which lets the key call the MCP `goal_agent_invoke` and `goal_agent_poll_response` tools when it also holds `mcp:read` and… */
	scopes: Array<string>;
};

export type HoneycombManagementKeyRequestInput = {
	/** The unique identifier of the environment-scoped Management Key */
	id: string;
	type: 'api-keys';
	attributes: {
		/** A human-readable name for the API Key */
		name?: string;
		/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Omit this to leave it unchanged, or send an empty string to clear it. */
		description?: string;
		/** Whether the API Key is disabled */
		disabled?: boolean;
		/** Scopes can't be changed. They are accepted only when they match the key's current scopes, so a client can send back the attributes it read. */
		scopes?: Array<string>;
	};
};

/** A node in the service map (typically a service). */
export type HoneycombMapNodeInput = {
	/** Name of the service or node. */
	name: string;
	/** Type of the node. Currently only "service" is supported. Defaults to "service" if not specified. */
	type?: 'service';
};

export type HoneycombNotificationRecipientInput = {
	id?: string;
	/** One of the allowed Recipient types. Deprecated: Use the Recipients API first, then pass the Recipient ID. */
	type?: HoneycombRecipientTypeInput;
	/** The target of the notification. For example, the specific Slack channel or email address. For Recipients of `type = "webhook"` or `type = "msteams_workflow"`, this will be the Name in the UI and `webhook_name` in the Recipients API. Deprecated: Use the Recipients API first, then pass the… */
	target?: string;
	details?: HoneycombNotificationRecipientDetailsInput;
};

export type HoneycombNotificationRecipientDetailsInput = {
	/** When using a Recipient of `type = "pagerduty"`, the severity of the alert can be specified. */
	pagerduty_severity?: 'critical' | 'error' | 'warning' | 'info';
	/** When using a Recipient of `type = "webhook"`, the alert-level variables can be specified. */
	variables?: Array<{
		name: string;
		value?: string;
	}>;
	/** When `true`, the Recipient is muted for this alert and will not receive notifications. Only applies to Recipients assigned to a Signal via the Anomaly Detection API. */
	muted?: boolean;
};

export type HoneycombPayloadTemplateInput = {
	body?: string;
};

export type HoneycombPresetFilterInput = {
	/** Original name of the column to alias. */
	column: string;
	/** The alias of the preset filter. Maximum length is 50 characters. */
	alias: string;
};

export type HoneycombQueryCalculatedFieldInput = {
	/** The field name. Use it in place of a column name elsewhere in the query, such as in `breakdowns`, `calculations` and `filters`. */
	name: string;
	/** The formula for your Calculated Field. To learn more about syntax and available functions, and to explore some example formulas, visit [Calculated Field Formula Reference](https://docs.honeycomb.io/reference/derived-column-formula/). */
	expression: string;
};

export type HoneycombQueryCalculationInput = {
	op: HoneycombQueryOpInput & HoneycombJsonValue;
	/** The name of the column. Required for every op except `COUNT`, `COUNT_DATAPOINTS` and `CONCURRENCY`. `COUNT` and `COUNT_DATAPOINTS` take an optional column, and in Metrics datasets `COUNT` requires one. `CONCURRENCY` does not take a column. */
	column?: string | null;
	/** The name of the calculation. Must be unique within the query. Required if using calculation filters. Formulas, `havings` and `orders` refer to a named calculation by this name. */
	name?: string | null;
	/** The filters with which to restrict the results of this particular calculation. Does not support relational fields. */
	filters?: Array<HoneycombQueryFilterInput>;
	filter_combination?: HoneycombFilterCombinationInput;
};

export type HoneycombQueryFilterInput = {
	op: HoneycombFilterOpInput;
	column: HoneycombFilterColumnInput;
	value?: HoneycombFilterValueInput;
};

export type HoneycombQueryFormulaInput = {
	/** The name of the formula */
	name: string;
	/** An expression that follows the same syntax as calculated field expressions, but refers to named calculations as `$name` in place of column names, for example `$errors / $total`. */
	expression: string;
};

export type HoneycombQueryHavingInput = {
	/** The op of the calculation to filter on. Omit it when `column` is the name of a calculation or formula. */
	calculate_op?: HoneycombHavingCalculateOpInput;
	/** The name of the column to filter against. This can also be a calculation or formula name. */
	column?: string | null;
	op?: HoneycombHavingOpInput;
	value?: number;
};

/** `COUNT_DATAPOINTS` and `HISTOGRAM_COUNT` are only supported in Metrics datasets. `RATE_AVG`, `RATE_SUM`, `RATE_MAX` and `CONCURRENCY` are not supported in Metrics datasets. */
export type HoneycombQueryOpInput =
	| 'COUNT'
	| 'CONCURRENCY'
	| 'SUM'
	| 'AVG'
	| 'COUNT_DISTINCT'
	| 'HEATMAP'
	| 'MAX'
	| 'MIN'
	| 'P001'
	| 'P01'
	| 'P05'
	| 'P10'
	| 'P20'
	| 'P25'
	| 'P50'
	| 'P75'
	| 'P80'
	| 'P90'
	| 'P95'
	| 'P99'
	| 'P999'
	| 'RATE_AVG'
	| 'RATE_SUM'
	| 'RATE_MAX'
	| 'COUNT_DATAPOINTS'
	| 'HISTOGRAM_COUNT';

export type HoneycombQueryPanelInput = {
	/** The type of the board panel. */
	type: 'query';
	position?: HoneycombBoardPanelPositionInput;
	query_panel: {
		/** The ID of the Query to display on the board. The Query must be in the same environment as the board. */
		query_id: string;
		/** How the query should be displayed on the board. */
		query_style?: 'graph' | 'table' | 'combo';
		/** The ID of a Query Annotation that provides a name and description for the Query. The Query Annotation must apply to the `query_id` or `query` specified. */
		query_annotation_id: string;
		visualization_settings?: HoneycombBoardQueryVisualizationSettingsInput;
	};
};

/** One of the supported Recipient Types */
export type HoneycombRecipientTypeInput =
	| 'pagerduty'
	| 'email'
	| 'slack'
	| 'webhook'
	| 'msteams'
	| 'msteams_workflow';

export type HoneycombSLOPanelInput = {
	/** The type of the board panel. */
	type: 'slo';
	position?: HoneycombBoardPanelPositionInput;
	slo_panel: {
		/** The ID of the SLO to display on the board. The SLO must be in the same environment as the board. */
		slo_id?: string;
	};
};

/** A Recipient assigned to a Signal. */
export type HoneycombSignalRecipientInput = {
	/** The unique identifier of an existing Recipient. Create Recipients via the [Recipients API](/api/recipients/). */
	id: string;
	/** Per-assignment settings for how this Recipient receives notifications for this Signal. */
	details?: {
		/** Severity to use when the assigned Recipient is a PagerDuty Recipient. Rejected for non-PagerDuty Recipients. */
		pagerduty_severity?: 'critical' | 'error' | 'warning' | 'info';
		/** When `true`, the Recipient is muted for this Signal and will not receive notifications. */
		muted?: boolean;
	};
};

export type HoneycombTagInput = {
	/** A key to identify the tag, lowercase letters only. */
	key: string;
	/** A value for the tag, must begin with a lowercase letter, contain only alphanumeric characters (all letters lowercase) and special characters of `/` and `-` allowed. */
	value: string;
};

export type HoneycombTemplateVariableDefinitionInput = {
	name: string;
	default_value?: string;
};

export type HoneycombTextPanelInput = {
	/** The type of the board panel. */
	type: 'text';
	position?: HoneycombBoardPanelPositionInput;
	text_panel: {
		/** The text content to display on the board panel. This field supports Markdown formatting. */
		content: string;
	};
};

/** A threshold line to display on a chart, with optional label and styling. Thresholds allow you to visualize important values or boundaries on your charts. */
export type HoneycombThresholdInput = {
	/** The numeric value where the threshold line should be displayed */
	value: number;
	/** Optional label to display for the threshold (max 35 characters) */
	label?: string;
	/** Color for the threshold line */
	color: 'red' | 'yellow' | 'blue' | 'green' | 'purple';
	/** Threshold operation type: "gt" for greater than, "lt" for less than */
	operation: 'gt' | 'lt';
	/** Line style for the threshold: "filled-solid" for filled area with solid line, "filled-dotted" for filled area with dotted line, "solid" for solid line only, "dotted" for dotted line only */
	line_style: 'filled-solid' | 'filled-dotted' | 'solid' | 'dotted';
};

export type HoneycombTriggerNotificationRecipientInput =
	HoneycombNotificationRecipientInput & {
		/** Route matching trigger groups to this Recipient by group-by column and value. */
		group_filter?: { [key: string]: Array<string> } | null;
		/** Open and resolve one PagerDuty incident per triggered group. */
		pagerduty_per_group_incidents?: boolean | null;
	};

/** An inline query specification that is a strict subset of the standard Query Specification. It does not support `orders`, `limit`, `start_time`, `end_time` or `usage_mode`. Trigger queries order results based on the threshold operator, evaluate every matching result group, and always use a… */
export type HoneycombTriggerQueryInput = {
	/** The columns by which to break events down into groups. The trigger evaluates each group against the threshold. */
	breakdowns?: Array<string>;
	/** The calculations to compare against the threshold. `HEATMAP` and `CONCURRENCY` are not supported. Without `formulas`, only one calculation may be used apart from those that a `havings` clause refers to. With a formula, up to 100 calculations may be used. */
	calculations: Array<HoneycombQueryCalculationInput>;
	/** The filters with which to restrict the considered events. Cannot be combined with `formulas`, named calculations or calculation filters. */
	filters?: Array<HoneycombQueryFilterInput>;
	filter_combination?: HoneycombFilterCombinationInput;
	/** A formula to compare against the threshold, computed from the named calculations. At most one formula is supported. */
	formulas?: Array<HoneycombQueryFormulaInput>;
	/** The time resolution of the query, in seconds. Only supported in Metrics datasets, where it must be between `time_range`/1000 and `time_range`. */
	granularity?: number;
	/** A filter on the results of a calculation or formula. At most one having clause is supported, and it must refer to a result of the query in the same way as the `havings` of a query. */
	havings?: Array<HoneycombQueryHavingInput>;
	/** Computed properties that are calculated by a formula. */
	calculated_fields?: Array<HoneycombQueryCalculatedFieldInput>;
	/** The time range of the query in seconds, ending when the trigger runs. Must be at least the trigger's `frequency` and at most 4 × `frequency` or 86400 (24 hours), whichever is less. Defaults to the trigger's `frequency`. */
	time_range?: number;
};

export type HoneycombWebhookHeaderInput = {
	header: string;
	value?: string;
};

/** The kind of measurement the Signal is trained on. - `error_rate`: The fraction of erroring requests for the service. - `presence`: Whether the service is producing spans. */
export type HoneycombAnomalySignal = string;

/** How far a measurement must deviate from the trained normal band before the Signal fires. Higher sensitivity narrows the normal band and catches smaller deviations. `sensitivity` is always `null` for `presence` Signals. */
export type HoneycombAnomalySignalSensitivity = string;

/** The lifecycle status of the Signal. `ineligible` is returned when the underlying service does not meet the conditions required for training. */
export type HoneycombAnomalySignalStatus = string;

export type HoneycombApiKeyAttributes =
	| HoneycombIngestKeyAttributes
	| HoneycombConfigurationKeyAttributes
	| HoneycombManagementKeyAttributes;

export type HoneycombApiKeyCreateResponse = {
	data?: {
		/** The unique identifier of the API Key */
		id?: string | null;
		type?: string | null;
		attributes?:
			| (HoneycombApiKeyAttributes & {
					/** The API Key secret. This is the only time it will be returned. */
					secret?: string | null;
			  })
			| null;
		relationships?: {
			environment?: HoneycombEnvironmentRelationship | null;
			creator?: HoneycombCreatorRelationship | null;
			editor?: HoneycombEditorRelationship | null;
		} | null;
		links?: {
			/** The URL of this resource */
			self?: string | null;
		} | null;
	} | null;
};

export type HoneycombApiKeyListResponse = {
	data?: Array<HoneycombApiKeyObject> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombApiKeyObject = {
	/** The unique identifier of the API Key. The last two characters of the prefix define the type of key. `ik` for Ingest Keys and `lk` for Configuration Keys. */
	id?: string | null;
	type?: string | null;
	attributes?: HoneycombApiKeyAttributes | null;
	/** The `environment` is absent for team-wide Management Keys. */
	relationships?: {
		environment?: HoneycombEnvironmentRelationship | null;
		creator?: HoneycombCreatorRelationship | null;
		editor?: HoneycombEditorRelationship | null;
	} | null;
	links?: {
		/** The URL of this resource */
		self?: string | null;
	} | null;
};

export type HoneycombApiKeyResponse = {
	data?: HoneycombApiKeyObject | null;
};

export type HoneycombAuth = {
	/** Unique identifier (ID) of the API Key. */
	id?: string | null;
	/** The type of API Key. */
	type?: string | null;
	api_key_access?: {
		events?: boolean | null;
		markers?: boolean | null;
		triggers?: boolean | null;
		boards?: boolean | null;
		queries?: boolean | null;
		columns?: boolean | null;
		createDatasets?: boolean | null;
		slos?: boolean | null;
		recipients?: boolean | null;
		privateBoards?: boolean | null;
	} | null;
	environment?: {
		/** The ID of the Environment in the v2 API. */
		id?: string | null;
		/** The name of the Environment. Will be empty for Classic environments. */
		name?: string | null;
		/** The slug of the Environment. Will be empty for Classic environments. */
		slug?: string | null;
	} | null;
	team?: {
		name?: string | null;
		slug?: string | null;
	} | null;
};

export type HoneycombAuthV2Response = {
	included?: Array<HoneycombIncludedResource> | null;
	data?: {
		/** The unique identifier of the API Key making the request */
		id?: string | null;
		type?: string | null;
		relationships?:
			| (HoneycombTeamRelationship & {
					/** The Environment this API Key is bound to. Only present for environment-scoped Management API Keys, which also add the Environment to `included`. */
					environment?: HoneycombEnvironmentRelationship | null;
			  })
			| null;
		attributes?: {
			/** A human-readable name for the API Key */
			name?: string | null;
			/** The type of API Key */
			key_type?: string | null;
			/** Whether the API Key is disabled */
			disabled?: boolean | null;
			/** The scopes assigned to this API Key */
			scopes?: Array<HoneycombJsonValue> | null;
			timestamps?: {
				/** The ISO8601-formatted time when the API Key was created. */
				created?: string | null;
				/** The ISO8601-formatted time when the API Key was updated. */
				updated?: string | null;
			} | null;
		} | null;
	} | null;
};

export type HoneycombBaseTrigger = {
	/** The unique identifier (ID) for this Trigger. */
	id?: string | null;
	/** The slug of the dataset this trigger belongs to. For environment-wide triggers, this will be "__all__". */
	dataset_slug?: string | null;
	/** A short, human-readable name for this Trigger, which will be displayed in the UI and when the trigger fires. */
	name?: string | null;
	/** A longer description, displayed on the Trigger's detail page. */
	description?: string | null;
	/** A list of key-value pairs to help identify the Trigger. */
	tags?: Array<HoneycombTag> | null;
	/** The threshold over which the trigger will fire, specified as both an operator and a value. */
	threshold?: {
		op?: string | null;
		value?: number | null;
		/** The number of times the threshold must be met before an alert is sent. */
		exceeded_limit?: number | null;
	} | null;
	/** The interval in seconds in which to check the results of the query’s calculation against the threshold. Cannot be more than 4 times the query's duration (i.e. `duration <= frequency*4`). See [A Caveat on… */
	frequency?: number | null;
	/** How often to fire an alert when a trigger threshold is crossed. - `on_change` sends a trigger notification when the result of the specified calculation crosses the threshold. The trigger resolves only when the result of the query no longer satisfies the threshold condition. - `on_true` keeps… */
	alert_type?: string | null;
	/** If true, the trigger will not be evaluated and alerts will not be sent. */
	disabled?: boolean | null;
	/** If true, the trigger has crossed its specified threshold without resolving. */
	triggered?: boolean | null;
	/** A list of [Recipients](/api/recipients/) to notify when the Trigger fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. A Recipient can appear only once; define at most one routing rule per Recipient. */
	recipients?: Array<HoneycombTriggerNotificationRecipient> | null;
	/** The schedule type used by the trigger. The default is frequency, where the trigger runs at the specified frequency. The window type means that the trigger will run at the specified frequency, but only in the time window specified in the evaluation_schedule field. */
	evaluation_schedule_type?: string | null;
	/** A schedule that determines when the trigger is run. When the time is within the scheduled window, the trigger will be run at the specified frequency. Outside of the window, the trigger will not be run. */
	evaluation_schedule?: {
		/** Window start/end times and days of the week are calculated in UTC. If the end time is the same as or earlier than the start time, the end time is treated as being in the following day. */
		window?: {
			days_of_week?: Array<string> | null;
			/** A UTC time in HH:mm format (13:00) */
			start_time?: string | null;
			/** A UTC time in HH:mm format (13:00) */
			end_time?: string | null;
		} | null;
	} | null;
	created_at?: string | null;
	updated_at?: string | null;
	baseline_details?:
		| (
				| {
						/** For a given trigger run, how far back we should look to compare results. Currently only support comparison 1 hour, 24 hours, 7 days, or 28 days in the past. */
						offset_minutes?: number | null;
						/** How to compare the change in the two time periods. Currently supports the difference in values (b-a) or the percentage difference in values (b-a)/b. */
						type?: string | null;
				  }
				| Record<string, HoneycombJsonValue>
		  )
		| null;
};

export type HoneycombBoard = {
	/** The name of the Board. */
	name?: string | null;
	/** A description of the Board. */
	description?: string | null;
	type?: HoneycombBoardType | null;
	links?: {
		board_url?: string | null;
	} | null;
	/** Unique identifier (ID), returned in response bodies. */
	id?: string | null;
	panels?: Array<HoneycombBoardPanel> | null;
	/** The layout generation mode for the board. When set to "auto", the board will be automatically laid out based on the panels. When set to "manual", the board will be laid out manually by the user. */
	layout_generation?: string | null;
	/** A list of key-value pairs to help identify the Trigger. */
	tags?: Array<HoneycombTag> | null;
	/** A list of preset filters to apply to the board. For backwards compatibility, if no preset filters are provided, the existing preset filters will be preserved. If an empty array is provided, all preset filters will be deleted. **Note**: Each board is limited to a maximum of 5 preset filters.… */
	preset_filters?: Array<HoneycombPresetFilter> | null;
};

export type HoneycombBoardPanel =
	| HoneycombQueryPanel
	| HoneycombSLOPanel
	| HoneycombTextPanel;

/** The position of the panel within the layout. When X and Y coordinates are not specified for any of the panels, the layout will be generated automatically. */
export type HoneycombBoardPanelPosition = {
	/** The x-axis origin point for placing the panel within the layout. */
	x_coordinate?: number | null;
	/** The y-axis origin point for placing the panel within the layout. */
	y_coordinate?: number | null;
	/** The height of the panel. When not specified or set to 0, the height of the panel is calculated dynamically based on the panel type. */
	height?: number | null;
	/** The width of the panel. When not specified or set to 0, the width of the panel is calculated dynamically based on the panel type. */
	width?: number | null;
};

/** A map of values to control the display settings for the Query on the Board. Unspecified boolean values are assumed to be `false`. Unspecified integers are assumed to be `0`, unspecified arrays are assumed to be null and unspecified strings are assumed to be empty. This is incompatible with the… */
export type HoneycombBoardQueryVisualizationSettings = {
	hide_compare?: boolean | null;
	hide_hovers?: boolean | null;
	hide_markers?: boolean | null;
	utc_xaxis?: boolean | null;
	overlaid_charts?: boolean | null;
	charts?: Array<{
		chart_index?: number | null;
		chart_type?: string | null;
		hide_other?: boolean | null;
		log_scale?: boolean | null;
		omit_missing_values?: boolean | null;
		/** Optional threshold lines to display on this chart. Currently limited to at most 5 entries. */
		thresholds?: Array<HoneycombThreshold> | null;
	}> | null;
};

/** The type of the board. Only flexible boards are supported. */
export type HoneycombBoardType = string;

export type HoneycombBoardViewFilter = {
	/** The column name to filter on. */
	column?: string | null;
	/** The filter operation. */
	operation?: string | null;
	/** The value to filter by. */
	value?: HoneycombJsonValue | null;
};

export type HoneycombBoardViewResponse = {
	/** Unique identifier for the board view. */
	id?: string | null;
	/** The name of the view. */
	name?: string | null;
	filters?: Array<HoneycombBoardViewFilter> | null;
};

export type HoneycombBudgetRateBurnAlert = HoneycombBurnAlertSharedParams & {
	/** One of the supported alert types: 1. `exhaustion_time`: Notifies when you are about to run out of SLO budget within a specified number of hours. 1. `budget_rate`: Notifies when budget drops by at least a specified percentage within a defined time window. */
	alert_type?: string | null;
	/** Required when `alert_type` is `budget_rate`. Must not be specified when `alert_type` is `exhaustion_time`. Time period (in minutes) over which a budget rate will be calculated. Must be no greater than the associated SLO's time period. */
	budget_rate_window_minutes?: number | null;
	/** Required when `alert_type` is `budget_rate`. Must not be specified when `alert_type` is `exhaustion_time`. The percent the budget has decreased over the budget rate window, represented as a value out of one million. The alert will fire when this budget decrease threshold is reached. See the… */
	budget_rate_decrease_threshold_per_million?: number | null;
};

export type HoneycombBudgetRateBurnAlertDetailResponse =
	HoneycombBudgetRateBurnAlertListResponse & {
		/** A list of [Recipients](/api/recipients/) to notify when an alert fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. */
		recipients?: Array<HoneycombNotificationRecipient> | null;
	};

export type HoneycombBudgetRateBurnAlertListResponse =
	HoneycombBudgetRateBurnAlert & {
		/** Details about the SLO associated with the burn alert. */
		slo?: {
			/** Unique identifier (ID) of a SLO. */
			id?: string | null;
		} | null;
	};

/** One Signal that a bulk Recipient assignment did not update. */
export type HoneycombBulkSignalRecipientAssignmentFailure = {
	/** The Signal ID. */
	signal_id?: string | null;
	/** `not_found` means the ID did not resolve to a Signal visible to your API key. `failed` means the Signal was found but its Recipients could not be written. */
	code?: string | null;
	/** A human-readable explanation of the failure. */
	detail?: string | null;
};

/** The per-Signal outcome of a bulk Recipient assignment. */
export type HoneycombBulkSignalRecipientAssignmentResponse = {
	/** The Signals whose Recipient set was updated. */
	succeeded?: Array<string> | null;
	/** The Signals that already had every requested Recipient. */
	unchanged?: Array<string> | null;
	/** The Signals that were not updated, each with the reason. */
	failed?: Array<HoneycombBulkSignalRecipientAssignmentFailure> | null;
};

export type HoneycombBurnAlertDetailResponse =
	| HoneycombExhaustionTimeBurnAlertDetailResponse
	| HoneycombBudgetRateBurnAlertDetailResponse;

export type HoneycombBurnAlertListResponse =
	| HoneycombExhaustionTimeBurnAlertListResponse
	| HoneycombBudgetRateBurnAlertListResponse;

export type HoneycombBurnAlertSharedParams = {
	/** Unique identifier (ID) of a Burn alert. */
	id?: string | null;
	/** A description of the Burn Alert. */
	description?: string | null;
	/** Indicates if the Burn Alert has been triggered. This field is read-only and is set to `true` when the alert is triggered. */
	triggered?: boolean | null;
	/** The ISO8601-formatted time when the Burn Alert was created. */
	created_at?: string | null;
	/** The ISO8601-formatted time when the Burn Alert was updated. */
	updated_at?: string | null;
};

export type HoneycombCalculatedField = {
	/** Unique identifier (ID), returned in response bodies. */
	id?: string | null;
	/** The human-readable name of the Calculated Field (also called Derived Column), as it will be referenced when building queries. */
	alias?: string | null;
	/** The expression to evaluate to construct this Calculated Field's value. (Calculated Field is also called Derived Column.) Refer to the [Calculated Field Reference](https://docs.honeycomb.io/reference/derived-column-formula/). */
	expression?: string | null;
	/** A human-readable description for the Calculated Field that displays in the UI. */
	description?: string | null;
	/** ISO8601 formatted time when the field was created. */
	created_at?: string | null;
	/** ISO8601 formatted time when the field was updated. */
	updated_at?: string | null;
};

export type HoneycombCalculatedFieldList = Array<HoneycombCalculatedField>;

export type HoneycombColumn = HoneycombCreateColumn & {
	key_name?: HoneycombJsonValue | null;
};

export type HoneycombColumnList = Array<HoneycombColumn>;

export type HoneycombConfigurationKeyAttributes = {
	/** The type of API Key */
	key_type?: string | null;
	/** A human-readable name for the API Key */
	name?: string | null;
	/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Defaults to an empty string. */
	description?: string | null;
	/** Whether the API Key is disabled */
	disabled?: boolean | null;
	/** The permissions granted to this Configuration API Key */
	permissions?: {
		/** Whether this API Key can create new Datasets */
		create_datasets?: boolean | null;
		/** Whether this API Key can send Events */
		send_events?: boolean | null;
		/** Whether this API Key can manage Markers */
		manage_markers?: boolean | null;
		/** Whether this API Key can manage Triggers */
		manage_triggers?: boolean | null;
		/** Whether this API Key can manage Boards */
		manage_boards?: boolean | null;
		/** Whether this API Key can run Queries */
		run_queries?: boolean | null;
		/** Whether this API Key can manage Columns and Queries */
		manage_columns?: boolean | null;
		/** Whether this API Key can manage SLOs */
		manage_slos?: boolean | null;
		/** Whether this API Key can manage Recipients */
		manage_recipients?: boolean | null;
		/** Whether this API Key can manage Signals (Anomaly Detection) */
		manage_signals?: boolean | null;
		/** Whether this API Key can manage Private Boards */
		manage_privateBoards?: boolean | null;
		/** Whether this API Key can read Service Maps */
		read_service_maps?: boolean | null;
		/** Whether this API Key secret can be accessed by members in the Honeycomb dashboard. The user will only see a redacted key if they aren't an owner when this setting is enabled. This parameter has no effect when used through the API since the API never returns the configuration key secret except at… */
		visible_team_members?: boolean | null;
	} | null;
	timestamps?: {
		/** The ISO8601-formatted time when the API Key was created. */
		created?: string | null;
		/** The ISO8601-formatted time when the API Key was updated. */
		updated?: string | null;
	} | null;
};

export type HoneycombCreateColumn = {
	/** Name of the Column. */
	key_name?: string | null;
	/** Type of data that the Column will contain. Histogram is in beta and only works in your Metrics dataset. */
	type?: string | null;
	/** Column description. */
	description?: string | null;
	/** If `true`, the column is excluded from autocomplete and raw data field lists. */
	hidden?: boolean | null;
	/** Unique identifier (ID), returned in response bodies. */
	id?: string | null;
	/** ISO8601 formatted time the column was last written to (received event data). */
	last_written?: string | null;
	/** ISO8601 formatted time the column was created. */
	created_at?: string | null;
	/** ISO8601 formatted time the column was updated. */
	updated_at?: string | null;
};

/** Response for a Map Dependency Request. */
export type HoneycombCreateMapDependenciesResponse = {
	/** Unique identifier for the Map Dependency Request. */
	request_id?: string | null;
	/** Status of the Map Dependency Request. */
	status?: string | null;
};

/** The User who initially created this resource. */
export type HoneycombCreatorRelationship = HoneycombUserRelationship | null;

/** Datasets are a collection of events from a specific source or related source. */
export type HoneycombDataset = {
	/** The name of the dataset. */
	name?: string | null;
	/** A description for the dataset. */
	description?: string | null;
	settings?: {
		/** If true, the dataset cannot be deleted. */
		delete_protected?: boolean | null;
	} | null;
	/** The maximum unpacking depth of nested JSON fields. */
	expand_json_depth?: number | null;
	/** The 'slug' of the dataset to be used in URLs. */
	slug?: string | null;
	/** The ID of the dataset in the v2 API. */
	hcid?: string | null;
	/** The total number of unique fields for this Dataset. The value will be null if the dataset does not contain any fields yet. */
	regular_columns_count?: number | null;
	/** The ISO8601-formatted time when the dataset last received event data. The value will be null if no data has been received yet. */
	last_written_at?: string | null;
	/** The ISO8601-formatted time when the dataset was created. */
	created_at?: string | null;
	/** The type of data contained in the dataset. Only present for time-series metrics datasets. */
	dataset_type?: string | null;
};

export type HoneycombDatasetDefinition = {
	/** The name of the Column or of the Calculated Field (also called Derived Column) to map to this Dataset Definition Type. An empty string clears the mapping, potentially reverting to a default mapping. */
	name?: string | null;
	/** Optional: `column` for regular columns and `derived_column` for Calculated Fields (also called Derived Columns) when setting Dataset Definitions. Honeycomb does not use this field when updating Dataset definitions. */
	column_type?: string | null;
} | null;

/** Dataset Definitions describe the fields with special meaning in the Dataset. */
export type HoneycombDatasetDefinitions = {
	/** The unique identifier (ID) for each span. */
	span_id?: HoneycombDatasetDefinition | null;
	/** The ID of the trace this span belongs to. */
	trace_id?: HoneycombDatasetDefinition | null;
	/** The Parent Span ID - The ID of this span's parent span, the call location the current span was called from. */
	parent_id?: HoneycombDatasetDefinition | null;
	/** The name of the function or method where the span was created. */
	name?: HoneycombDatasetDefinition | null;
	/** The name of the instrumented service. */
	service_name?: HoneycombDatasetDefinition | null;
	/** Span Duration - How much time the span took, in milliseconds. */
	duration_ms?: HoneycombDatasetDefinition | null;
	/** Metadata: Kind - The kind of Span. For example, `client` or `server`. The use of this field to identify Span Events and Links is deprecated. Use the field Metadata: Annotation Type. */
	span_kind?: HoneycombDatasetDefinition | null;
	/** Metadata: Annotation Type - The type of span annotation. For example, `span_event` or `link`. This lets Honeycomb visualize this type of event differently in a trace. Do not use this field for other purposes. */
	annotation_type?: HoneycombDatasetDefinition | null;
	/** Metadata: Link Span ID - Links let you tie traces and spans to one another. The Link Span ID lets you link to a different span (when used with Link Trace ID). */
	link_span_id?: HoneycombDatasetDefinition | null;
	/** Metadata: Link Trace ID - Links let you tie traces and spans to one another. The Link Trace Id lets you link to a different trace or a different span in the same trace (when used with Link Span ID). */
	link_trace_id?: HoneycombDatasetDefinition | null;
	/** Use a Boolean or String to indicate error. */
	error?: HoneycombDatasetDefinition | null;
	/** Indicates the success, failure, or other status of a request. */
	status?: HoneycombDatasetDefinition | null;
	/** The HTTP URL or equivalent route processed by the request. */
	route?: HoneycombDatasetDefinition | null;
	/** The user making the request in the system. */
	user?: HoneycombDatasetDefinition | null;
	/** Severity level of the event (also known as log level). Supported values: trace, debug, info, warn, error, fatal, unspecified. */
	log_severity?: HoneycombDatasetDefinition | null;
	/** A value containing the log event message. Can be a human-readable string message (including multi-line) describing the event in a free form. */
	log_message?: HoneycombDatasetDefinition | null;
};

export type HoneycombDatasetObject = {
	/** The ID of the dataset. */
	id?: string | null;
	type?: string | null;
	attributes?: {
		name?: string | null;
		/** The slug of the dataset. It is unique within its Environment. */
		slug?: string | null;
		description?: string | null;
		/** How many levels of nested JSON fields Honeycomb expands into columns. */
		expand_json_depth?: number | null;
		settings?: {
			/** Whether the dataset is protected from deletion. */
			delete_protected?: boolean | null;
		} | null;
		dataset_type?: string | null;
		/** Whether the dataset is marked restricted. */
		restricted?: boolean | null;
		/** How many columns the dataset has. Calculated fields are not counted. */
		regular_columns_count?: number | null;
		/** When the dataset last received event data. It is null if no data has been received yet. */
		last_written_at?: string | null;
		created_at?: string | null;
	} | null;
	relationships?: {
		environment?: HoneycombEnvironmentRelationship | null;
	} | null;
};

export type HoneycombDatasetObjectListResponse = {
	data?: Array<HoneycombDatasetObject> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombDatasetObjectResponse = {
	data?: HoneycombDatasetObject | null;
};

/** The User who last edited this resource. */
export type HoneycombEditorRelationship = HoneycombUserRelationship | null;

export type HoneycombEmailRecipient = HoneycombRecipientProperties & {
	type?: string | null;
} & {
	/** Specific schema for the Email Recipient Type */
	details?: {
		/** Email address to notify. */
		email_address?: string | null;
	} | null;
};

export type HoneycombEnvironment = {
	id?: string | null;
	type?: string | null;
	links?: {
		self?: string | null;
	} | null;
	attributes?: {
		name?: string | null;
		description?: string | null;
		/** 'classic' color is used only for auto-created Classic environments and cannot be set on any other environment. Classic environments cannot be set to any other color. */
		color?: (HoneycombEnvironmentColor | string) | null;
		slug?: string | null;
		/** This feature is available as part of the [Honeycomb Enterprise plan](https://www.honeycomb.io/pricing/). If true, every dataset in the Environment is restricted. Only Team owners and members of a Group with access can read them. */
		restricted?: boolean | null;
		settings?: {
			/** If true, the environment cannot be deleted. */
			delete_protected?: boolean | null;
		} | null;
		timestamps?: {
			/** The ISO8601-formatted time when the environment was created. */
			created?: string | null;
			/** The ISO8601-formatted time when the environment was updated. */
			updated?: string | null;
		} | null;
	} | null;
};

export type HoneycombEnvironmentColor = string;

export type HoneycombEnvironmentListResponse = {
	data?: Array<HoneycombEnvironment> | null;
	links?: HoneycombPaginationLinks | null;
};

/** The Environment this object is associated with. */
export type HoneycombEnvironmentRelationship = {
	data?: {
		/** The ID of the Environment this object is associated with. */
		id?: string | null;
		type?: string | null;
	} | null;
};

export type HoneycombEnvironmentResponse = {
	data?: HoneycombEnvironment | null;
};

export type HoneycombExhaustionTimeBurnAlert =
	HoneycombBurnAlertSharedParams & {
		/** One of the supported alert types: 1. `exhaustion_time`: Notifies when you are about to run out of SLO budget within a specified number of hours. 1. `budget_rate`: Notifies when budget drops by at least a specified percentage within a defined time window. */
		alert_type?: string | null;
		/** Required when `alert_type` is `exhaustion_time`. Must not be specified when `alert_type` is `budget_rate`. Amount of time (in minutes) left until your projected SLO budget is exhausted. The alert will fire when this exhaustion threshold is reached. */
		exhaustion_minutes?: number | null;
	};

export type HoneycombExhaustionTimeBurnAlertDetailResponse =
	HoneycombExhaustionTimeBurnAlertListResponse & {
		/** A list of [Recipients](/api/recipients/) to notify when an alert fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. */
		recipients?: Array<HoneycombNotificationRecipient> | null;
	};

export type HoneycombExhaustionTimeBurnAlertListResponse =
	HoneycombExhaustionTimeBurnAlert & {
		/** Details about the SLO associated with the burn alert. */
		slo?: {
			/** Unique identifier (ID) of a SLO. */
			id?: string | null;
		} | null;
	};

export type HoneycombFilterColumn = string | null;

/** Set to "OR" to match ANY filter in the filter list */
export type HoneycombFilterCombination = string;

export type HoneycombFilterOp = string;

export type HoneycombFilterValue =
	| (number | string | boolean | Array<HoneycombJsonValue>)
	| null;

/** Response containing map dependencies data. */
export type HoneycombGetMapDependenciesResponse = {
	/** Unique identifier for the Map Dependency Request. */
	request_id?: string | null;
	/** Status of the Map Dependency Request. */
	status?: string | null;
	/** Array of service dependencies. Null when status is "pending" or "error". */
	dependencies?: Array<HoneycombMapDependency> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombGroup = {
	id?: string | null;
	type?: string | null;
	links?: {
		self?: string | null;
	} | null;
	attributes?: {
		name?: string | null;
		description?: string | null;
		/** The number of users in the Group. */
		member_count?: number | null;
		timestamps?: {
			/** The ISO8601-formatted time when the Group was created. */
			created?: string | null;
			/** The ISO8601-formatted time when the Group was updated. */
			updated?: string | null;
		} | null;
	} | null;
	relationships?: {
		members?: {
			links?: {
				self?: string | null;
				/** The Group's members as full user objects. Requires the `users:read` and `groups:read` scopes. */
				related?: string | null;
			} | null;
		} | null;
		datasets?: {
			links?: {
				self?: string | null;
			} | null;
		} | null;
		environments?: {
			links?: {
				/** The Environments that the Group has access to. Requires the `groups:read` and `environments:read` scopes. */
				self?: string | null;
			} | null;
		} | null;
	} | null;
};

export type HoneycombGroupDatasetIdentifier = {
	type?: string | null;
	/** The ID of a dataset on the Team. */
	id?: string | null;
};

export type HoneycombGroupDatasetsResponse = {
	data?: Array<HoneycombGroupDatasetIdentifier> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombGroupEnvironmentIdentifier = {
	type?: string | null;
	/** The ID of an Environment on the Team. */
	id?: string | null;
};

export type HoneycombGroupEnvironmentsResponse = {
	data?: Array<HoneycombGroupEnvironmentIdentifier> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombGroupListResponse = {
	data?: Array<HoneycombGroup> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombGroupMemberIdentifier = {
	type?: string | null;
	/** The ID of a user on the Team. */
	id?: string | null;
};

export type HoneycombGroupMembersResponse = {
	data?: Array<HoneycombGroupMemberIdentifier> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombGroupResponse = {
	data?: HoneycombGroup | null;
};

export type HoneycombHavingCalculateOp = string;

export type HoneycombHavingOp = string;

/** A resolved anomaly that a Signal previously fired for. */
export type HoneycombHistoricalAnomaly = {
	/** A deterministic identifier for the anomaly, derived from the Signal, its measured kind, and the anomaly's start time. */
	id?: string | null;
	/** The time the anomaly started, in seconds since UNIX epoch. */
	started_at?: number | null;
	/** The time the anomaly ended, in seconds since UNIX epoch. */
	ended_at?: number | null;
	/** The measured value that triggered the anomaly. */
	measurement?: number | null;
	/** The trained normal band the measurement exceeded. Always `null` for anomalies on `presence` Signals. */
	normal_range?: HoneycombHistoricalAnomalyNormalRange | null;
};

/** The trained normal band a measurement exceeded. */
export type HoneycombHistoricalAnomalyNormalRange = {
	/** The lower bound of the trained normal band. */
	lower?: number | null;
	/** The upper bound of the trained normal band. */
	upper?: number | null;
};

export type HoneycombIncludedResource = {
	/** The unique identifier of the resource */
	id?: string | null;
	type?: string | null;
	attributes?: Record<string, HoneycombJsonValue> | null;
};

export type HoneycombIngestKeyAttributes = HoneycombIngestKeyType & {
	/** The type of API Key */
	key_type?: string | null;
	/** A human-readable name for the API Key */
	name?: string | null;
	/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Defaults to an empty string. */
	description?: string | null;
	/** Whether the API Key is disabled */
	disabled?: boolean | null;
	/** The permissions granted to this Ingest API Key */
	permissions?: {
		/** Whether this API Key can create new Datasets */
		create_datasets?: boolean | null;
	} | null;
	timestamps?: {
		/** The ISO8601-formatted time when the API Key was created. */
		created?: string | null;
		/** The ISO8601-formatted time when the API Key was updated. */
		updated?: string | null;
	} | null;
};

export type HoneycombIngestKeyType = {
	/** The type of API Key */
	key_type?: string | null;
};

export type HoneycombMSTeamsRecipient = HoneycombRecipientProperties & {
	type?: string | null;
} & {
	/** Specific schema for the MS Teams Recipient Type. Now deprecated, please use the `msteams_workflow` type instead. */
	details?: {
		/** A name for this recipient. */
		webhook_name?: string | null;
		/** Incoming webhook URL of an Teams instance. */
		webhook_url?: string | null;
	} | null;
};

export type HoneycombMSTeamsWorkflowRecipient = HoneycombRecipientProperties & {
	type?: string | null;
} & {
	/** Specific schema for the MS Teams Workflow Recipient Type. */
	details?: {
		/** A name for this recipient. */
		webhook_name?: string | null;
		/** Incoming webhook URL of an Teams instance. */
		webhook_url?: string | null;
	} | null;
};

/** A Management Key. A team-wide key has no `relationships.environment`. An environment-scoped key is bound to the Environment in `relationships.environment` and can only act inside it. Team-wide Management Keys can be listed and read through this API, but not created, updated or deleted; manage… */
export type HoneycombManagementKeyAttributes = {
	/** The type of API Key */
	key_type?: string | null;
	/** A human-readable name for the API Key */
	name?: string | null;
	/** A free-text description of the API Key, such as where it is used or how to rotate it. This is not secret, so do not store secrets in it. Defaults to an empty string. */
	description?: string | null;
	/** Whether the API Key is disabled */
	disabled?: boolean | null;
	/** The scopes granted to this API Key, at most one for each resource. A `write` scope includes `read`. The `goal-agents` resource has one scope, `goal-agents:invoke`, which lets the key call the MCP `goal_agent_invoke` and `goal_agent_poll_response` tools when it also holds `mcp:read` and… */
	scopes?: Array<string> | null;
	timestamps?: {
		/** The ISO8601-formatted time when the API Key was created. */
		created?: string | null;
		/** The ISO8601-formatted time when the API Key was updated. */
		updated?: string | null;
	} | null;
};

/** A dependency relationship between two services. */
export type HoneycombMapDependency = {
	parent_node?: HoneycombMapNode | null;
	child_node?: HoneycombMapNode | null;
	/** Number of calls between the parent and child services. */
	call_count?: number | null;
};

/** A node in the service map (typically a service). */
export type HoneycombMapNode = {
	/** Name of the service or node. */
	name?: string | null;
	/** Type of the node. Currently only "service" is supported. Defaults to "service" if not specified. */
	type?: string | null;
};

export type HoneycombMarker = {
	/** Indicates the time the Marker should be placed. If missing, defaults to the time the request arrives. Expressed in Unix Time. */
	start_time?: number | null;
	/** Specifies end time, and allows a Marker to be recorded as representing a time range, such as a 5 minute deploy. Expressed in Unix Time. */
	end_time?: number | null;
	/** A message to describe this specific Marker. */
	message?: string | null;
	/** Groups similar Markers. For example, `deploys`. All Markers of the same type appear with the same color on the graph. Refer to the [Marker Settings](/api/marker-settings/) API for altering the color of each type. */
	type?: string | null;
	/** A target for the marker. Clicking the marker text will take you to this URL. */
	url?: string | null;
	/** A 6 character hexadecimal string assigned on Marker creation. */
	id?: string | null;
	/** The ISO8601-formatted time when the Marker was created. */
	created_at?: string | null;
	/** The ISO8601-formatted time when the Marker was updated. */
	updated_at?: string | null;
	/** Color can be assigned to Markers using the Marker Settings endpoint. This field will be populated when List All Markers is called. */
	color?: string | null;
};

export type HoneycombMarkerSetting = {
	/** Groups similar Markers. For example, 'deploys'. All Markers of the same type appears with the same color on the graph. */
	type?: string | null;
	/** Color to use for display of this marker type. Specified as hexadecimal RGB. For example, "#F96E11". */
	color?: string | null;
	/** The unique identifier (ID) for the Marker Setting. */
	id?: string | null;
	/** The ISO8601-formatted time when the Marker Setting was created. */
	created_at?: string | null;
	/** The ISO8601-formatted time when the Marker Setting was updated. */
	updated_at?: string | null;
};

export type HoneycombNotificationRecipient = {
	id?: string | null;
	/** One of the allowed Recipient types. Deprecated: Use the Recipients API first, then pass the Recipient ID. */
	type?: HoneycombRecipientType | null;
	/** The target of the notification. For example, the specific Slack channel or email address. For Recipients of `type = "webhook"` or `type = "msteams_workflow"`, this will be the Name in the UI and `webhook_name` in the Recipients API. Deprecated: Use the Recipients API first, then pass the… */
	target?: string | null;
	details?: HoneycombNotificationRecipientDetails | null;
};

export type HoneycombNotificationRecipientDetails = {
	/** When using a Recipient of `type = "pagerduty"`, the severity of the alert can be specified. */
	pagerduty_severity?: string | null;
	/** When using a Recipient of `type = "webhook"`, the alert-level variables can be specified. */
	variables?: Array<{
		name?: string | null;
		value?: string | null;
	}> | null;
	/** When `true`, the Recipient is muted for this alert and will not receive notifications. Only applies to Recipients assigned to a Signal via the Anomaly Detection API. */
	muted?: boolean | null;
};

export type HoneycombPagerDutyRecipient = HoneycombRecipientProperties & {
	type?: string | null;
} & {
	/** Specific schema for the Pagerduty Recipient Type */
	details?: {
		/** A name for this Integration. */
		pagerduty_integration_name?: string | null;
		/** Pagerduty Integration Key. */
		pagerduty_integration_key?: string | null;
	} | null;
};

/** A page of resolved historical anomalies for a Signal. */
export type HoneycombPaginatedHistoricalAnomaliesResponse = {
	/** The anomalies in this page, most recent first. */
	historical_anomalies?: Array<HoneycombHistoricalAnomaly> | null;
	links?: HoneycombPaginationLinks | null;
};

/** A page of Signals. */
export type HoneycombPaginatedSignalsResponse = {
	/** The Signals in this page. */
	signals?: Array<HoneycombSignal> | null;
	links?: HoneycombPaginationLinks | null;
};

/** Links to iterate through the pages of results. */
export type HoneycombPaginationLinks = {
	/** The URL for the next page of results. */
	next?: string | null;
};

export type HoneycombPayloadTemplate = {
	body?: string | null;
};

export type HoneycombPresetFilter = {
	/** Original name of the column to alias. */
	column?: string | null;
	/** The alias of the preset filter. Maximum length is 50 characters. */
	alias?: string | null;
};

export type HoneycombQuery = {
	id?: string | null;
	/** the columns by which to break events down into groups */
	breakdowns?: Array<string> | null;
	/** the calculations to return as a time series and summary table */
	calculations?: Array<HoneycombQueryCalculation> | null;
	/** The filters with which to restrict the considered events */
	filters?: Array<HoneycombQueryFilter> | null;
	filter_combination?: HoneycombFilterCombination | null;
	/** Mathematical formulas to be returned as a time series and summary table. Formulas operate on the results of named calculations and are returned in query results instead of calculations. */
	formulas?: Array<HoneycombQueryFormula> | null;
	/** The time resolution of the query's graph, in seconds. Given a query time range T, valid values (T/1000...T/1). If left blank, granularity may be set to a sub-second value for queries with short time ranges. */
	granularity?: number | null;
	/** The terms on which to order the query results. Each term must appear in the `breakdowns` field, the `calculations` field, or the `formulas` field. Formulas and calculations with name properties can be referenced by putting the name in the column property. */
	orders?: Array<{
		column?: string | null;
		op?: HoneycombQueryOp | null;
		order?: string | null;
	}> | null;
	/** The maximum number of unique groups returned in 'results'. Aggregating many unique groups across a large time range is computationally expensive, and too high a limit with too many unique groups may cause queries to fail completely. Limiting the results to only the needed values can… */
	limit?: number | null;
	/** Absolute start time of query, in seconds since UNIX epoch. Must be <= `end_time`. */
	start_time?: number | null;
	/** Absolute end time of query, in seconds since UNIX epoch. Without `start_time` or `time_range`, must be greater than 7200. */
	end_time?: number | null;
	/** Time range of query in seconds. Can be used with either `start_time` (seconds after `start_time`), `end_time` (seconds before `end_time`), or without either (seconds before now), but not with both. Defaults to 7200 (2 hours) unless both `start_time` and `end_time` are set. */
	time_range?: number | null;
	/** The Having clause allows you to filter on the results table. This operation is distinct from the Where clause, which filters the underlying events. Order By allows you to order the results, and Having filters them. Each having must refer to a result of the query. With formulas, `column` must be… */
	havings?: Array<HoneycombQueryHaving> | null;
	/** Computed properties that are calculated by a formula. */
	calculated_fields?: Array<HoneycombQueryCalculatedField> | null;
	/** When set, offsets the query's time range by this number of seconds into the past, allowing comparison with historical data from an earlier time period. For example, setting this to 86400 (24 hours) will compare current results against data from 24 hours ago. Must be the query's time range in… */
	compare_time_offset_seconds?: number | null;
	/** If `true`, query results will return aggregates without correcting for sample rates. This is useful for understanding the actual volume of data stored rather than the estimated original event counts. By default, aggregates are adjusted to reflect the estimated original event volume based on… */
	usage_mode?: boolean | null;
};

/** A Query Annotation consists of a name and description associated with a query to add context when collaborating. */
export type HoneycombQueryAnnotation = {
	/** A name for the Query. */
	name?: string | null;
	/** A description of the Query. */
	description?: string | null;
	/** The ID of the Query that the annotation describes. **Note**: Once created, it is NOT possible to change the query ID associated with an annotation. It is possible to have multiple annotations associated with a Query. */
	query_id?: string | null;
	/** The unique identifier (ID) of a Query Annotation. */
	id?: string | null;
	/** ISO8601 formatted time when the Query Annotation was created. */
	created_at?: string | null;
	/** ISO8601 formatted time when the Query Annotation was updated. */
	updated_at?: string | null;
	/** The source of the Query Annotation. */
	source?: string | null;
};

export type HoneycombQueryCalculatedField = {
	/** The field name. Use it in place of a column name elsewhere in the query, such as in `breakdowns`, `calculations` and `filters`. */
	name?: string | null;
	/** The formula for your Calculated Field. To learn more about syntax and available functions, and to explore some example formulas, visit [Calculated Field Formula Reference](https://docs.honeycomb.io/reference/derived-column-formula/). */
	expression?: string | null;
};

export type HoneycombQueryCalculation = {
	op?: (HoneycombQueryOp & HoneycombJsonValue) | null;
	/** The name of the column. Required for every op except `COUNT`, `COUNT_DATAPOINTS` and `CONCURRENCY`. `COUNT` and `COUNT_DATAPOINTS` take an optional column, and in Metrics datasets `COUNT` requires one. `CONCURRENCY` does not take a column. */
	column?: string | null;
	/** The name of the calculation. Must be unique within the query. Required if using calculation filters. Formulas, `havings` and `orders` refer to a named calculation by this name. */
	name?: string | null;
	/** The filters with which to restrict the results of this particular calculation. Does not support relational fields. */
	filters?: Array<HoneycombQueryFilter> | null;
	filter_combination?: HoneycombFilterCombination | null;
};

export type HoneycombQueryFilter = {
	op?: HoneycombFilterOp | null;
	column?: HoneycombFilterColumn | null;
	value?: HoneycombFilterValue | null;
};

export type HoneycombQueryFormula = {
	/** The name of the formula */
	name?: string | null;
	/** An expression that follows the same syntax as calculated field expressions, but refers to named calculations as `$name` in place of column names, for example `$errors / $total`. */
	expression?: string | null;
};

export type HoneycombQueryHaving = {
	/** The op of the calculation to filter on. Omit it when `column` is the name of a calculation or formula. */
	calculate_op?: HoneycombHavingCalculateOp | null;
	/** The name of the column to filter against. This can also be a calculation or formula name. */
	column?: string | null;
	op?: HoneycombHavingOp | null;
	value?: number | null;
};

/** `COUNT_DATAPOINTS` and `HISTOGRAM_COUNT` are only supported in Metrics datasets. `RATE_AVG`, `RATE_SUM`, `RATE_MAX` and `CONCURRENCY` are not supported in Metrics datasets. */
export type HoneycombQueryOp = string;

export type HoneycombQueryPanel = {
	/** The type of the board panel. */
	type?: string | null;
	position?: HoneycombBoardPanelPosition | null;
	query_panel?: {
		/** The ID of the Query to display on the board. The Query must be in the same environment as the board. */
		query_id?: string | null;
		/** How the query should be displayed on the board. */
		query_style?: string | null;
		/** The ID of a Query Annotation that provides a name and description for the Query. The Query Annotation must apply to the `query_id` or `query` specified. */
		query_annotation_id?: string | null;
		/** The dataset name to which the query is scoped. Empty for environment-wide queries. */
		dataset?: string | null;
		visualization_settings?: HoneycombBoardQueryVisualizationSettings | null;
	} | null;
};

/** A Query Result is created with the Query ID. */
export type HoneycombQueryResult = {
	query?: HoneycombQuery | null;
	/** The unique identifier (ID) of a Query Result. */
	id?: string | null;
	/** Indicates if the query results are available yet or not. For example, is the query still being processed or complete? */
	complete?: boolean | null;
	/** An object containing UI links to the query result and query result graph */
	links?: {
		query_url?: string | null;
		graph_image_url?: string | null;
	} | null;
};

/** Query Results for the Query ID. The response body will be a JSON object with "complete": true and the results populated once the query is complete. If the query fails to run, the response will still return HTTP 200 with "complete": true, but the "data" field will be replaced by an "error" field… */
export type HoneycombQueryResultDetails = {
	query?: HoneycombQuery | null;
	/** The unique identifier (ID) of a Query Result */
	id?: string | null;
	/** Indicates if the query results are available yet or not. For example, is the query still being processed or complete? */
	complete?: boolean | null;
	/** Only present if the query failed to run. Contains a human-readable message describing the failure. When set, the "data" field is omitted. */
	error?: string | null;
	/** An object containing the query result data */
	data?: {
		/** Timeseries data from the query result (equivalent to the graph data in the Honeycomb UI) */
		series?: Array<HoneycombQueryResultsSeries> | null;
		/** Query results data (equivalent to the Overview in the Honeycomb UI below the graph) */
		results?: Array<HoneycombQueryResultsData> | null;
		/** An object containing each aggregate in the query mapped to its total value across all groups. Aggregate values do not respect any Having clauses included in a query. Only available if query was run with `disable_total_by_aggregate` set to `false`. */
		total_by_aggregate?: HoneycombQueryResultsData | null;
		/** Timeseries data showing the total value of each aggregate returned in `total_by_aggregate` across the time range. Aggregate values returned do not respect any Having clauses included in a query. Only available if both `disable_total_by_aggregate` and `disable_series` are set to `false`. */
		total_by_aggregate_series?: Array<HoneycombQueryResultsSeries> | null;
		/** An object containing each aggregate in the query mapped to its value for the groups not included in the query limit. Aggregate values do not respect any Having clauses included in a query. Only available if query was run with `disable_other_by_aggregate` set to `false`. */
		other_by_aggregate?: HoneycombQueryResultsData | null;
	} | null;
	/** An object containing UI links to the query result and query result graph */
	links?: {
		/** A link to the query result in the Honeycomb UI */
		query_url?: string | null;
		/** A direct link to the graph image from the query result */
		graph_image_url?: string | null;
	} | null;
};

/** Query result details */
export type HoneycombQueryResultsData = {
	data?: { [key: string]: string | boolean | number } | null;
};

export type HoneycombQueryResultsSeries = HoneycombQueryResultsData & {
	time?: string | null;
};

export type HoneycombRecipient =
	| HoneycombPagerDutyRecipient
	| HoneycombEmailRecipient
	| HoneycombSlackRecipient
	| HoneycombWebhookRecipient
	| HoneycombMSTeamsRecipient
	| HoneycombMSTeamsWorkflowRecipient;

export type HoneycombRecipientProperties = {
	id?: string | null;
	/** ISO8601 formatted time the Recipient was created. */
	created_at?: string | null;
	/** ISO8601 formatted time the Recipient was updated. */
	updated_at?: string | null;
	type?: HoneycombRecipientType | null;
};

/** One of the supported Recipient Types */
export type HoneycombRecipientType = string;

export type HoneycombSLO = {
	id?: string | null;
	/** The name of the SLO. */
	name?: string | null;
	/** A nice description of the SLO's intent and context. */
	description?: string | null;
	/** Reference to the [Calculated Field](/api/calculated-fields/) used as the indicator of event success. */
	sli?: {
		/** The alias of the Calculated Field (also called Derived Column). */
		alias?: string | null;
		/** The expression of the Calculated Field. Ignored when creating or updating an SLO. */
		expression?: string | null;
	} | null;
	/** The time period, in days, over which the SLO will be evaluated. */
	time_period_days?: number | null;
	/** The number of events out of one million (1,000,000) that you expected qualified events to succeed. */
	target_per_million?: number | null;
	/** A list of key-value pairs to help identify the SLO. */
	tags?: Array<HoneycombTag> | null;
	/** The ISO8601-formatted time the SLO was last reset. The value will be `null` if the SLO has not yet been reset. */
	reset_at?: string | null;
	/** The ISO8601-formatted time when the SLO was created. */
	created_at?: string | null;
	/** The ISO8601-formatted time when the SLO was updated. */
	updated_at?: string | null;
	/** The dataset(s) the SLO will be evaluated against. Required if using `__all__` in the path. */
	dataset_slugs?: Array<HoneycombJsonValue> | null;
};

export type HoneycombSLOCountWindow = {
	/** Start of the window as a Unix timestamp (seconds). */
	window_start?: number | null;
	/** End of the window as a Unix timestamp (seconds). Always `window_start + 60`. */
	window_end?: number | null;
	/** Total number of events (good + bad) in this window. */
	total_count?: number | null;
	/** Number of failed (bad) events in this window. */
	error_count?: number | null;
	/** When `true`, the data for this window may be incomplete. This occurs in three cases: 1. **No prior anchor**: The first window has no preceding snapshot to delta from, so the value is a raw cumulative total rather than a true per-minute delta. 2. **Settlement window**: The window started within… */
	is_partial?: boolean | null;
};

export type HoneycombSLOCountsResponse = {
	/** The unique identifier of the SLO. */
	slo_id?: string | null;
	/** The width of each window in seconds. Always `60`. */
	resolution_seconds?: number | null;
	/** A hash of the SLO's SLI expression and dataset configuration. This value changes whenever the SLO definition changes in a way that affects count computation (e.g. a derived column expression update). Clients should compare this value across responses: a change means counts have reset under a new… */
	epoch?: string | null;
	/** Unix timestamp of the start of the current accumulation period (the most recent hour boundary). The cumulative totals used to compute deltas reset to zero at this point. Clients should re-baseline their delta computations whenever this value changes between responses. */
	period_start?: number | null;
	/** Ordered list of per-minute count windows within the requested time range. Gaps between windows indicate minutes with no recorded snapshot. An empty array means no data exists for the requested range. */
	windows?: Array<HoneycombSLOCountWindow> | null;
};

export type HoneycombSLOCreate = {
	id?: string | null;
	/** The name of the SLO. */
	name?: string | null;
	/** A nice description of the SLO's intent and context. */
	description?: string | null;
	/** Reference to the [Calculated Field (also called Derived Column)](/api/calculated-fields/) used as the indicator of event success. */
	sli?: {
		/** The alias of the Calculated Field (also called Derived Column). */
		alias?: string | null;
		/** The expression of the Calculated Field. Ignored when creating or updating an SLO. */
		expression?: string | null;
	} | null;
	/** The time period, in days, over which the SLO will be evaluated. */
	time_period_days?: number | null;
	/** The number of events out of one million (1,000,000) that you expected qualified events to succeed. */
	target_per_million?: number | null;
	/** A list of key-value pairs to help identify the SLO. */
	tags?: Array<HoneycombTag> | null;
	/** The ISO8601-formatted time the SLO was last reset. The value will be `null` if the SLO has not yet been reset. */
	reset_at?: string | null;
	/** The ISO8601-formatted time when the SLO was created. */
	created_at?: string | null;
	/** The ISO8601-formatted time when the SLO was updated. */
	updated_at?: string | null;
	/** The dataset(s) the SLO will be evaluated against. Required if using `__all__` in the path. */
	dataset_slugs?: Array<HoneycombJsonValue> | null;
};

export type HoneycombSLODetailedResponse = HoneycombSLO & {
	/** Reporting data to express historical compliance of the SLO. Only included when the `?detailed` query param is passed. */
	compliance?: number | null;
	/** Reporting data to express how much error budget remains for the time period of the SLO. Only included when the `?detailed` query param is passed. */
	budget_remaining?: number | null;
	/** Reporting data to express the status of the SLO. Status can be one of the following: - `normal` : The SLO has no burn alerts triggered. - `triggered`: The SLO has at least one burn alert triggered. - `no_alerts`: The SLO has no burn alerts associated with it. - `no_events`: The SLO has no events… */
	status?: string | null;
	/** Reporting data to express the ratio of actual failures in the SLO to expected failures in the given time window. The time window defaults to 4 hours for the API response. Only included when the `?detailed` query param is passed. */
	burn_rate?: number | null;
};

export type HoneycombSLOHistory = {
	/** The starting Unix timestamp, in seconds since the epoch, for the interval. */
	timestamp?: number | null;
	/** Historical compliance of the SLO in this interval. */
	compliance?: number | null;
	/** How much error budget remains for the SLO in this interval. */
	budget_remaining?: number | null;
};

/** A mapping from SLO IDs (e.g., "2LBq9LckbcA") to their historical data. Each SLO ID maps to an array of compliance and budget intervals. */
export type HoneycombSLOHistoryResponse = {
	[key: string]: Array<HoneycombSLOHistory>;
};

export type HoneycombSLOHourBucket = {
	/** Start of the hour as a Unix timestamp (seconds). */
	start_time?: number | null;
	/** End of the hour as a Unix timestamp (seconds). Always `start_time + 3600`. */
	end_time?: number | null;
	/** Total number of events (good + bad) in this hour. */
	total_count?: number | null;
	/** Number of failed (bad) events in this hour. */
	error_count?: number | null;
	/** When `true`, this bucket covers the current in-progress hour and its counts will increase until the hour completes. Clients should treat `is_partial: true` buckets as provisional. */
	is_partial?: boolean | null;
};

export type HoneycombSLOHourlyCountsResponse = {
	/** The unique identifier of the SLO. */
	slo_id?: string | null;
	/** The width of each bucket in seconds. Always `3600`. */
	resolution_seconds?: number | null;
	/** Ordered list of hourly count buckets within the requested time range. Gaps indicate hours with no recorded data. An empty array means no data exists for the requested range. */
	buckets?: Array<HoneycombSLOHourBucket> | null;
};

export type HoneycombSLOPanel = {
	/** The type of the board panel. */
	type?: string | null;
	position?: HoneycombBoardPanelPosition | null;
	slo_panel?: {
		/** The ID of the SLO to display on the board. The SLO must be in the same environment as the board. */
		slo_id?: string | null;
	} | null;
};

export type HoneycombSLOReset = {
	/** Unique identifier (ID) of the reset. */
	id?: string | null;
	/** Failures before this time do not count against the SLO's budget. */
	reset_at?: string | null;
	/** When the reset was created. The `reset_at` field of an SLO shows this time for its most recent reset. */
	created_at?: string | null;
};

/** A Honeycomb Anomaly Detection Signal. */
export type HoneycombSignal = {
	/** Unique identifier (ID) of the Signal. */
	id?: string | null;
	/** The name of the service the Signal monitors. */
	service_name?: string | null;
	/** The slug of the dataset the Signal's service reports to. */
	dataset_slug?: string | null;
	/** The slug of the environment the Signal belongs to. */
	environment_slug?: string | null;
	/** The kind of measurement the Signal is trained on. */
	measured_signal?: HoneycombAnomalySignal | null;
	/** Whether the Signal is currently enabled. Disabled Signals do not fire. */
	enabled?: boolean | null;
	/** The lifecycle status of the Signal. */
	status?: HoneycombAnomalySignalStatus | null;
	/** How far a measurement must deviate from the trained normal band before the Signal fires. Always `null` for `presence` Signals, and `null` for any Signal that has not yet trained. */
	sensitivity?: HoneycombAnomalySignalSensitivity | null;
	/** When `true`, Honeycomb will automatically start an investigation when this Signal fires. */
	auto_investigate?: boolean | null;
	/** Whether the Signal is currently in an anomalous state. */
	currently_anomalous?: boolean | null;
	/** The start time of the most recent anomaly, in seconds since UNIX epoch. `null` when the Signal has never been anomalous. */
	last_anomaly_started_at?: number | null;
	/** The end time of the most recent anomaly, in seconds since UNIX epoch. `null` when no anomaly has ended yet, or the Signal is currently anomalous. */
	last_anomaly_ended_at?: number | null;
	/** The ISO8601-formatted time when the Signal was created. */
	created_at?: string | null;
	/** The ISO8601-formatted time when the Signal was last updated. */
	updated_at?: string | null;
};

/** A Signal with its assigned Recipients. */
export type HoneycombSignalDetailResponse = HoneycombSignal & {
	/** The Recipients notified when this Signal fires. */
	recipients?: Array<HoneycombNotificationRecipient> | null;
};

export type HoneycombSlackRecipient = HoneycombRecipientProperties & {
	type?: string | null;
} & {
	/** Specific schema for the Slack Recipient Type. */
	details?: {
		/** Slack channel to notify. */
		slack_channel?: string | null;
	} | null;
};

export type HoneycombTag = {
	/** A key to identify the tag, lowercase letters only. */
	key?: string | null;
	/** A value for the tag, must begin with a lowercase letter, contain only alphanumeric characters (all letters lowercase) and special characters of `/` and `-` allowed. */
	value?: string | null;
};

export type HoneycombTeamRelationship = {
	team?: {
		data?: {
			/** The ID of the Team this object is associated with */
			id?: string | null;
			type?: string | null;
		} | null;
	} | null;
};

export type HoneycombTemplateVariableDefinition = {
	name?: string | null;
	default_value?: string | null;
};

export type HoneycombTextPanel = {
	/** The type of the board panel. */
	type?: string | null;
	position?: HoneycombBoardPanelPosition | null;
	text_panel?: {
		/** The text content to display on the board panel. This field supports Markdown formatting. */
		content?: string | null;
	} | null;
};

/** A threshold line to display on a chart, with optional label and styling. Thresholds allow you to visualize important values or boundaries on your charts. */
export type HoneycombThreshold = {
	/** The numeric value where the threshold line should be displayed */
	value?: number | null;
	/** Optional label to display for the threshold (max 35 characters) */
	label?: string | null;
	/** Color for the threshold line */
	color?: string | null;
	/** Threshold operation type: "gt" for greater than, "lt" for less than */
	operation?: string | null;
	/** Line style for the threshold: "filled-solid" for filled area with solid line, "filled-dotted" for filled area with dotted line, "solid" for solid line only, "dotted" for dotted line only */
	line_style?: string | null;
};

export type HoneycombTriggerNotificationRecipient =
	HoneycombNotificationRecipient & {
		/** Route matching trigger groups to this Recipient by group-by column and value. */
		group_filter?: { [key: string]: Array<string> } | null;
		/** Open and resolve one PagerDuty incident per triggered group. */
		pagerduty_per_group_incidents?: boolean | null;
	};

/** An inline query specification that is a strict subset of the standard Query Specification. It does not support `orders`, `limit`, `start_time`, `end_time` or `usage_mode`. Trigger queries order results based on the threshold operator, evaluate every matching result group, and always use a… */
export type HoneycombTriggerQuery = {
	/** The columns by which to break events down into groups. The trigger evaluates each group against the threshold. */
	breakdowns?: Array<string> | null;
	/** The calculations to compare against the threshold. `HEATMAP` and `CONCURRENCY` are not supported. Without `formulas`, only one calculation may be used apart from those that a `havings` clause refers to. With a formula, up to 100 calculations may be used. */
	calculations?: Array<HoneycombQueryCalculation> | null;
	/** The filters with which to restrict the considered events. Cannot be combined with `formulas`, named calculations or calculation filters. */
	filters?: Array<HoneycombQueryFilter> | null;
	filter_combination?: HoneycombFilterCombination | null;
	/** A formula to compare against the threshold, computed from the named calculations. At most one formula is supported. */
	formulas?: Array<HoneycombQueryFormula> | null;
	/** The time resolution of the query, in seconds. Only supported in Metrics datasets, where it must be between `time_range`/1000 and `time_range`. */
	granularity?: number | null;
	/** A filter on the results of a calculation or formula. At most one having clause is supported, and it must refer to a result of the query in the same way as the `havings` of a query. */
	havings?: Array<HoneycombQueryHaving> | null;
	/** Computed properties that are calculated by a formula. */
	calculated_fields?: Array<HoneycombQueryCalculatedField> | null;
	/** The time range of the query in seconds, ending when the trigger runs. Must be at least the trigger's `frequency` and at most 4 × `frequency` or 86400 (24 hours), whichever is less. Defaults to the trigger's `frequency`. */
	time_range?: number | null;
};

export type HoneycombTriggerResponse = HoneycombTriggerWithInlineQuery &
	HoneycombTriggerWithQueryReference;

export type HoneycombTriggerWithInlineQuery = HoneycombBaseTrigger & {
	query?: HoneycombTriggerQuery | null;
};

export type HoneycombTriggerWithQueryReference = HoneycombBaseTrigger & {
	/** The ID of an existing saved Query that meets the trigger query requirements. The referenced query must satisfy the same restrictions as inline trigger queries: - Must have at least one aggregate calculation (not HEATMAP or CONCURRENCY) - Cannot have `orders`, `limit`, `start_time`, `end_time`,… */
	query_id?: string | null;
};

export type HoneycombUser = {
	id?: string | null;
	type?: string | null;
	attributes?: {
		email?: string | null;
		/** The user's role on the Team. */
		role?: string | null;
	} | null;
	relationships?: {
		/** The Groups the user belongs to. Present only when the key also has the `groups:read` scope. */
		groups?: {
			data?: Array<{
				type?: string | null;
				id?: string | null;
			}> | null;
		} | null;
	} | null;
};

export type HoneycombUserListResponse = {
	data?: Array<HoneycombUser> | null;
	links?: HoneycombPaginationLinks | null;
};

export type HoneycombUserRelationship = {
	data?: {
		/** The ID of this user. */
		id?: string | null;
		type?: string | null;
	} | null;
};

export type HoneycombWebhookHeader = {
	header?: string | null;
	value?: string | null;
};

export type HoneycombWebhookRecipient = HoneycombRecipientProperties & {
	type?: string | null;
} & {
	/** Specific schema for the Webhook Recipient Type */
	details?: {
		/** Custom headers for this webhook */
		webhook_headers?: Array<HoneycombWebhookHeader> | null;
		/** A name for this Integration. */
		webhook_name?: string | null;
		/** Webhook URL. */
		webhook_url?: string | null;
		/** Webhook secret. */
		webhook_secret?: string | null;
		/** Specify a custom webhook payload. */
		webhook_payloads?: {
			/** Custom variable definitions for this webhook */
			template_variables?: Array<HoneycombTemplateVariableDefinition> | null;
			payload_templates?: {
				trigger?: HoneycombPayloadTemplate | null;
				budget_rate?: HoneycombPayloadTemplate | null;
				exhaustion_time?: HoneycombPayloadTemplate | null;
				anomaly?: HoneycombPayloadTemplate | null;
			} | null;
		} | null;
	} | null;
};

export type HoneycombOperationInputs = {
	'apiKeys.create': {
		/** The slug of the Team */
		teamSlug: string;
		data: {
			type: 'api-keys';
			attributes: HoneycombApiKeyAttributesInput;
			relationships: {
				environment: HoneycombEnvironmentRelationshipInput;
			};
		};
	};
	'apiKeys.delete': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
	};
	'apiKeys.get': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
	};
	'apiKeys.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
		/** Specifies the type of API key to return. This parameter accepts the following values: - `ingest`: Returns only ingest API keys. - `configuration`: Returns only configuration API keys. - `management`: Returns only Management API keys. The endpoint will default to fetching all API keys regardless… */
		'filter[type]'?: 'configuration' | 'ingest' | 'management';
	};
	'apiKeys.update': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		data:
			| HoneycombIngestKeyRequestInput
			| HoneycombConfigurationKeyRequestInput
			| HoneycombManagementKeyRequestInput;
	};
	'auth.get': Record<string, never>;
	'auth.getManagement': Record<string, never>;
	'boards.create': {
		/** The name of the Board. */
		name: string;
		/** A description of the Board. */
		description?: string;
		type: HoneycombBoardTypeInput;
		panels?: Array<HoneycombBoardPanelInput>;
		/** The layout generation mode for the board. When set to "auto", the board will be automatically laid out based on the panels. When set to "manual", the board will be laid out manually by the user. */
		layout_generation?: 'auto' | 'manual';
		/** A list of key-value pairs to help identify the Trigger. */
		tags?: Array<HoneycombTagInput>;
		/** A list of preset filters to apply to the board. For backwards compatibility, if no preset filters are provided, the existing preset filters will be preserved. If an empty array is provided, all preset filters will be deleted. **Note**: Each board is limited to a maximum of 5 preset filters.… */
		preset_filters?: Array<HoneycombPresetFilterInput>;
	};
	'boards.delete': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
	};
	'boards.get': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
	};
	'boards.list': Record<string, never>;
	'boards.replace': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
		/** The name of the Board. */
		name: string;
		/** A description of the Board. */
		description?: string;
		type: HoneycombBoardTypeInput;
		panels?: Array<HoneycombBoardPanelInput>;
		/** The layout generation mode for the board. When set to "auto", the board will be automatically laid out based on the panels. When set to "manual", the board will be laid out manually by the user. */
		layout_generation?: 'auto' | 'manual';
		/** A list of key-value pairs to help identify the Trigger. */
		tags?: Array<HoneycombTagInput>;
		/** A list of preset filters to apply to the board. For backwards compatibility, if no preset filters are provided, the existing preset filters will be preserved. If an empty array is provided, all preset filters will be deleted. **Note**: Each board is limited to a maximum of 5 preset filters.… */
		preset_filters?: Array<HoneycombPresetFilterInput>;
	};
	'boards.views.create': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
		/** The name of the view. */
		name: string;
		/** The filters to apply to this view. */
		filters: Array<HoneycombBoardViewFilterInput>;
	};
	'boards.views.delete': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
		/** The unique identifier (ID) of a Board View. */
		viewId: string;
	};
	'boards.views.get': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
		/** The unique identifier (ID) of a Board View. */
		viewId: string;
	};
	'boards.views.list': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
	};
	'boards.views.replace': {
		/** The unique identifier (ID) of a Board. */
		boardId: string;
		/** The unique identifier (ID) of a Board View. */
		viewId: string;
		/** Unique identifier for the board view. */
		id?: string;
		/** The name of the view. */
		name: string;
		/** The filters to apply to this view. */
		filters: Array<HoneycombBoardViewFilterInput>;
	};
	'burnAlerts.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		alert_type: string | 'exhaustion_time' | 'budget_rate';
		/** A description of the Burn Alert. */
		description?: string;
		/** Required when `alert_type` is `exhaustion_time`. Must not be specified when `alert_type` is `budget_rate`. Amount of time (in minutes) left until your projected SLO budget is exhausted. The alert will fire when this exhaustion threshold is reached. */
		exhaustion_minutes?: number;
		/** Details about the SLO associated with the burn alert. */
		slo: {
			/** Unique identifier (ID) of a SLO. */
			id: string;
		};
		/** A list of [Recipients](/api/recipients/) to notify when an alert fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. */
		recipients: Array<HoneycombNotificationRecipientInput>;
		/** Required when `alert_type` is `budget_rate`. Must not be specified when `alert_type` is `exhaustion_time`. Time period (in minutes) over which a budget rate will be calculated. Must be no greater than the associated SLO's time period. */
		budget_rate_window_minutes?: number;
		/** Required when `alert_type` is `budget_rate`. Must not be specified when `alert_type` is `exhaustion_time`. The percent the budget has decreased over the budget rate window, represented as a value out of one million. The alert will fire when this budget decrease threshold is reached. See the… */
		budget_rate_decrease_threshold_per_million?: number;
	};
	'burnAlerts.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Burn Alert. */
		burnAlertId: string;
	};
	'burnAlerts.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Burn Alert. */
		burnAlertId: string;
	};
	'burnAlerts.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** For use with the list endpoint to retrieve all burn alerts for a specified SLO. */
		slo_id: string;
	};
	'burnAlerts.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Burn Alert. */
		burnAlertId: string;
		alert_type: string | 'exhaustion_time' | 'budget_rate';
		/** A description of the Burn Alert. */
		description?: string;
		/** Required when `alert_type` is `exhaustion_time`. Must not be specified when `alert_type` is `budget_rate`. Amount of time (in minutes) left until your projected SLO budget is exhausted. The alert will fire when this exhaustion threshold is reached. */
		exhaustion_minutes?: number;
		/** A list of [Recipients](/api/recipients/) to notify when an alert fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. */
		recipients: Array<HoneycombNotificationRecipientInput>;
		/** Required when `alert_type` is `budget_rate`. Must not be specified when `alert_type` is `exhaustion_time`. Time period (in minutes) over which a budget rate will be calculated. Must be no greater than the associated SLO's time period. */
		budget_rate_window_minutes?: number;
		/** Required when `alert_type` is `budget_rate`. Must not be specified when `alert_type` is `exhaustion_time`. The percent the budget has decreased over the budget rate window, represented as a value out of one million. The alert will fire when this budget decrease threshold is reached. See the… */
		budget_rate_decrease_threshold_per_million?: number;
	};
	'columns.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Name of the Column. */
		key_name: string;
		/** Type of data that the Column will contain. Histogram is in beta and only works in your Metrics dataset. */
		type?: 'string' | 'float' | 'integer' | 'boolean' | 'histogram';
		/** Column description. */
		description?: string;
		/** If `true`, the column is excluded from autocomplete and raw data field lists. */
		hidden?: boolean;
	};
	'columns.delete': {
		/** The dataset slug. */
		datasetSlug: string;
		/** Unique identifier (ID) of a column. */
		columnId: string;
	};
	'columns.get': {
		/** The dataset slug. */
		datasetSlug: string;
		/** Unique identifier (ID) of a column. */
		columnId: string;
	};
	'columns.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** the column key name */
		key_name?: string;
	};
	'columns.replace': {
		/** The dataset slug. */
		datasetSlug: string;
		/** Unique identifier (ID) of a column. */
		columnId: string;
		/** Type of data that the Column will contain. Histogram is in beta and only works in your Metrics dataset. */
		type?: 'string' | 'float' | 'integer' | 'boolean' | 'histogram';
		/** Column description. */
		description?: string;
		/** If `true`, the column is excluded from autocomplete and raw data field lists. */
		hidden?: boolean;
	};
	'datasetDefinitions.list': {
		/** The dataset slug. */
		datasetSlug: string;
	};
	'datasetDefinitions.update': {
		/** The dataset slug. */
		datasetSlug: string;
		/** The unique identifier (ID) for each span. */
		span_id?: HoneycombDatasetDefinitionInput;
		/** The ID of the trace this span belongs to. */
		trace_id?: HoneycombDatasetDefinitionInput;
		/** The Parent Span ID - The ID of this span's parent span, the call location the current span was called from. */
		parent_id?: HoneycombDatasetDefinitionInput;
		/** The name of the function or method where the span was created. */
		name?: HoneycombDatasetDefinitionInput;
		/** The name of the instrumented service. */
		service_name?: HoneycombDatasetDefinitionInput;
		/** Span Duration - How much time the span took, in milliseconds. */
		duration_ms?: HoneycombDatasetDefinitionInput;
		/** Metadata: Kind - The kind of Span. For example, `client` or `server`. The use of this field to identify Span Events and Links is deprecated. Use the field Metadata: Annotation Type. */
		span_kind?: HoneycombDatasetDefinitionInput;
		/** Metadata: Annotation Type - The type of span annotation. For example, `span_event` or `link`. This lets Honeycomb visualize this type of event differently in a trace. Do not use this field for other purposes. */
		annotation_type?: HoneycombDatasetDefinitionInput;
		/** Metadata: Link Span ID - Links let you tie traces and spans to one another. The Link Span ID lets you link to a different span (when used with Link Trace ID). */
		link_span_id?: HoneycombDatasetDefinitionInput;
		/** Metadata: Link Trace ID - Links let you tie traces and spans to one another. The Link Trace Id lets you link to a different trace or a different span in the same trace (when used with Link Span ID). */
		link_trace_id?: HoneycombDatasetDefinitionInput;
		/** Use a Boolean or String to indicate error. */
		error?: HoneycombDatasetDefinitionInput;
		/** Indicates the success, failure, or other status of a request. */
		status?: HoneycombDatasetDefinitionInput;
		/** The HTTP URL or equivalent route processed by the request. */
		route?: HoneycombDatasetDefinitionInput;
		/** The user making the request in the system. */
		user?: HoneycombDatasetDefinitionInput;
		/** Severity level of the event (also known as log level). Supported values: trace, debug, info, warn, error, fatal, unspecified. */
		log_severity?: HoneycombDatasetDefinitionInput;
		/** A value containing the log event message. Can be a human-readable string message (including multi-line) describing the event in a free form. */
		log_message?: HoneycombDatasetDefinitionInput;
	};
	'datasets.create': {
		/** The name of the dataset. */
		name: string;
		/** A description for the dataset. */
		description?: string;
		/** The maximum unpacking depth of nested JSON fields. */
		expand_json_depth?: number;
	};
	'datasets.delete': {
		/** The dataset slug. */
		datasetSlug: string;
	};
	'datasets.get': {
		/** The dataset slug. */
		datasetSlug: string;
	};
	'datasets.list': Record<string, never>;
	'datasets.replace': {
		/** The dataset slug. */
		datasetSlug: string;
		/** A description for the dataset. */
		description: string;
		/** The maximum unpacking depth of nested JSON fields. */
		expand_json_depth: number;
		settings?: {
			/** If true, the dataset cannot be deleted. */
			delete_protected?: boolean;
		};
	};
	'derivedColumns.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The human-readable name of the Calculated Field (also called Derived Column), as it will be referenced when building queries. */
		alias: string;
		/** The expression to evaluate to construct this Calculated Field's value. (Calculated Field is also called Derived Column.) Refer to the [Calculated Field Reference](https://docs.honeycomb.io/reference/derived-column-formula/). */
		expression: string;
		/** A human-readable description for the Calculated Field that displays in the UI. */
		description?: string;
	};
	'derivedColumns.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of a Calculated Field (also called a Derived Column). */
		derivedColumnId: string;
	};
	'derivedColumns.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of a Calculated Field (also called a Derived Column). */
		derivedColumnId: string;
	};
	'derivedColumns.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The Calculated Field `alias`. */
		alias?: string;
	};
	'derivedColumns.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of a Calculated Field (also called a Derived Column). */
		derivedColumnId: string;
		/** The human-readable name of the Calculated Field (also called Derived Column), as it will be referenced when building queries. */
		alias: string;
		/** The expression to evaluate to construct this Calculated Field's value. (Calculated Field is also called Derived Column.) Refer to the [Calculated Field Reference](https://docs.honeycomb.io/reference/derived-column-formula/). */
		expression: string;
		/** A human-readable description for the Calculated Field that displays in the UI. */
		description?: string;
	};
	'environments.create': {
		/** The slug of the Team */
		teamSlug: string;
		data: {
			type: 'environments';
			attributes: {
				name: string;
				description?: string;
				color?: HoneycombEnvironmentColorInput;
				/** This feature is available as part of the [Honeycomb Enterprise plan](https://www.honeycomb.io/pricing/). If true, every dataset in the new Environment is restricted. Without a Group that has access to the whole Environment, only Team owners can read its datasets. Defaults to `false`. If dataset… */
				restricted?: boolean;
			};
		};
	};
	'environments.datasets.get': {
		/** The slug of the Team */
		teamSlug: string;
		/** The ID of the Environment. */
		environmentID: string;
		/** A unique identifier */
		ID: string;
	};
	'environments.datasets.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** The ID of the Environment. */
		environmentID: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
		/** Returns only the dataset with this slug. */
		'filter[slug]'?: string;
	};
	'environments.datasets.update': {
		/** The slug of the Team */
		teamSlug: string;
		/** The ID of the Environment. */
		environmentID: string;
		/** A unique identifier */
		ID: string;
		data: {
			/** The dataset ID. Must match the ID in the path. */
			id: string;
			type: 'datasets';
			/** Only the fields you send change. A request with no fields changes nothing and returns the dataset. */
			attributes: {
				restricted?: boolean;
				description?: string;
				expand_json_depth?: number;
				settings?: {
					/** A delete-protected dataset cannot be deleted. */
					delete_protected?: boolean;
				};
			};
		};
	};
	'environments.delete': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
	};
	'environments.get': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
	};
	'environments.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
	};
	'environments.update': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		data: {
			id: string;
			type: 'environments';
			attributes: {
				description?: string;
				color?: HoneycombEnvironmentColorInput;
				/** This feature is available as part of the [Honeycomb Enterprise plan](https://www.honeycomb.io/pricing/). If true, every dataset in the Environment is restricted. Without a Group that has access to the whole Environment, only Team owners can read its datasets. Restricting an Environment clears… */
				restricted?: boolean;
				settings?: {
					/** If true, the environment cannot be deleted. */
					delete_protected?: boolean;
				};
			};
		};
	};
	'events.create': {
		/** The dataset slug. */
		datasetSlug: string;
		/** The Event's timestamp. Optional. Defaults to server time. */
		eventTime?: number;
		/** Optional. Defaults to 1. */
		sampleRate?: number;
		body: Record<string, HoneycombJsonValue>;
	};
	'events.createMany': {
		/** The dataset slug. */
		datasetSlug: string;
		body: Array<HoneycombBatchEventInput>;
	};
	'groups.create': {
		/** The slug of the Team */
		teamSlug: string;
		data: {
			type: 'groups';
			attributes: {
				/** The Group's name, unique within the Team. */
				name: string;
				description?: string;
			};
		};
	};
	'groups.delete': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
	};
	'groups.get': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
	};
	'groups.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
	};
	'groups.relationshipsDatasets.create': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** At most 100 datasets per request. */
		data: Array<HoneycombGroupDatasetIdentifierInput>;
	};
	'groups.relationshipsDatasets.deleteMany': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** At most 100 datasets per request. */
		data: Array<HoneycombGroupDatasetIdentifierInput>;
	};
	'groups.relationshipsDatasets.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
		/** Returns only the datasets in this list that the Group has a grant for. Separate up to 100 dataset IDs with commas. If the Team has no dataset with an ID, the response leaves that ID out, and this is not an error. If an ID is not a dataset ID, the response is a `422`. The response is always one… */
		'filter[id]'?: string;
	};
	'groups.relationshipsEnvironments.create': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** At most 100 Environments per request. */
		data: Array<HoneycombGroupEnvironmentIdentifierInput>;
	};
	'groups.relationshipsEnvironments.deleteMany': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** At most 100 Environments per request. */
		data: Array<HoneycombGroupEnvironmentIdentifierInput>;
	};
	'groups.relationshipsEnvironments.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
		/** Returns only the Environments in this list that the Group has access to. Separate up to 100 Environment IDs with commas. If the Team has no Environment with an ID, the response leaves that ID out, and this is not an error. If an ID is not an Environment ID, the response is a `422`. The response… */
		'filter[id]'?: string;
	};
	'groups.relationshipsMembers.create': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** At most 15,000 users per request. The 100 KB request body limit is usually reached first, at about 1,750 users. */
		data: Array<HoneycombGroupMemberIdentifierInput>;
	};
	'groups.relationshipsMembers.deleteMany': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** At most 15,000 users per request. The 100 KB request body limit is usually reached first, at about 1,750 users. */
		data: Array<HoneycombGroupMemberIdentifierInput>;
	};
	'groups.relationshipsMembers.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
	};
	'groups.relationshipsMembers.update': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		/** The Group's complete list of users. An empty list removes every user. At most 15,000 users; the request body limit for this operation is 2 MB, which fits that many even when the JSON is indented. */
		data: Array<HoneycombGroupMemberIdentifierInput>;
	};
	'groups.update': {
		/** The slug of the Team */
		teamSlug: string;
		/** A unique identifier */
		ID: string;
		data: {
			/** The ID of the Group being updated. Must match the ID in the path. */
			id: string;
			type: 'groups';
			/** At least one of `name` or `description` is required. */
			attributes: {
				/** The Group's name, unique within the Team. */
				name?: string;
				description?: string;
			};
		};
	};
	'maps.dependenciesRequests.create': {
		/** Maximum number of dependencies to return. Default is 10000, maximum is 64000. */
		limit?: number;
		/** Absolute start time to evaluate dependencies, in seconds since UNIX epoch. Must be <= `end_time` (when `time_range` is not provided). */
		start_time?: number;
		/** Absolute end time to evaluate dependencies, in seconds since UNIX epoch. Must be >= `start_time` (when `time_range` is not provided). */
		end_time?: number;
		/** Time range in seconds (minimum 1). Can be used with either `start_time` (seconds after `start_time`), `end_time` (seconds before `end_time`), or without either (seconds before now). */
		time_range?: number;
		/** Optional list of service nodes to filter dependencies by. Only dependencies involving these nodes will be returned. */
		filters?: Array<HoneycombMapNodeInput>;
	};
	'maps.dependenciesRequests.get': {
		/** The unique identifier (ID) of a Map Dependencies Request. */
		requestId: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
	};
	'markerSettings.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Groups similar Markers. For example, 'deploys'. All Markers of the same type appears with the same color on the graph. */
		type: string;
		/** Color to use for display of this marker type. Specified as hexadecimal RGB. For example, "#F96E11". */
		color: string;
	};
	'markerSettings.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a marker setting. */
		markerSettingId: string;
	};
	'markerSettings.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
	};
	'markerSettings.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a marker setting. */
		markerSettingId: string;
		/** Groups similar Markers. For example, 'deploys'. All Markers of the same type appears with the same color on the graph. */
		type: string;
		/** Color to use for display of this marker type. Specified as hexadecimal RGB. For example, "#F96E11". */
		color: string;
	};
	'markers.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Indicates the time the Marker should be placed. If missing, defaults to the time the request arrives. Expressed in Unix Time. */
		start_time?: number;
		/** Specifies end time, and allows a Marker to be recorded as representing a time range, such as a 5 minute deploy. Expressed in Unix Time. */
		end_time?: number;
		/** A message to describe this specific Marker. */
		message?: string;
		/** Groups similar Markers. For example, `deploys`. All Markers of the same type appear with the same color on the graph. Refer to the [Marker Settings](/api/marker-settings/) API for altering the color of each type. */
		type?: string;
		/** A target for the marker. Clicking the marker text will take you to this URL. */
		url?: string;
	};
	'markers.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Marker. */
		markerId: string;
	};
	'markers.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
	};
	'markers.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Marker. */
		markerId: string;
		/** Indicates the time the Marker should be placed. If missing, defaults to the time the request arrives. Expressed in Unix Time. */
		start_time?: number;
		/** Specifies end time, and allows a Marker to be recorded as representing a time range, such as a 5 minute deploy. Expressed in Unix Time. */
		end_time?: number;
		/** A message to describe this specific Marker. */
		message?: string;
		/** Groups similar Markers. For example, `deploys`. All Markers of the same type appear with the same color on the graph. Refer to the [Marker Settings](/api/marker-settings/) API for altering the color of each type. */
		type?: string;
		/** A target for the marker. Clicking the marker text will take you to this URL. */
		url?: string;
	};
	'queries.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** the columns by which to break events down into groups */
		breakdowns?: Array<string>;
		/** the calculations to return as a time series and summary table */
		calculations?: Array<HoneycombQueryCalculationInput>;
		/** The filters with which to restrict the considered events */
		filters?: Array<HoneycombQueryFilterInput>;
		filter_combination?: HoneycombFilterCombinationInput;
		/** Mathematical formulas to be returned as a time series and summary table. Formulas operate on the results of named calculations and are returned in query results instead of calculations. */
		formulas?: Array<HoneycombQueryFormulaInput>;
		/** The time resolution of the query's graph, in seconds. Given a query time range T, valid values (T/1000...T/1). If left blank, granularity may be set to a sub-second value for queries with short time ranges. */
		granularity?: number;
		/** The terms on which to order the query results. Each term must appear in the `breakdowns` field, the `calculations` field, or the `formulas` field. Formulas and calculations with name properties can be referenced by putting the name in the column property. */
		orders?: Array<{
			column?: string;
			op?: HoneycombQueryOpInput;
			order?: 'ascending' | 'descending';
		}>;
		/** The maximum number of unique groups returned in 'results'. Aggregating many unique groups across a large time range is computationally expensive, and too high a limit with too many unique groups may cause queries to fail completely. Limiting the results to only the needed values can… */
		limit?: number;
		/** Absolute start time of query, in seconds since UNIX epoch. Must be <= `end_time`. */
		start_time?: number;
		/** Absolute end time of query, in seconds since UNIX epoch. Without `start_time` or `time_range`, must be greater than 7200. */
		end_time?: number;
		/** Time range of query in seconds. Can be used with either `start_time` (seconds after `start_time`), `end_time` (seconds before `end_time`), or without either (seconds before now), but not with both. Defaults to 7200 (2 hours) unless both `start_time` and `end_time` are set. */
		time_range?: number;
		/** The Having clause allows you to filter on the results table. This operation is distinct from the Where clause, which filters the underlying events. Order By allows you to order the results, and Having filters them. Each having must refer to a result of the query. With formulas, `column` must be… */
		havings?: Array<HoneycombQueryHavingInput>;
		/** Computed properties that are calculated by a formula. */
		calculated_fields?: Array<HoneycombQueryCalculatedFieldInput>;
		/** When set, offsets the query's time range by this number of seconds into the past, allowing comparison with historical data from an earlier time period. For example, setting this to 86400 (24 hours) will compare current results against data from 24 hours ago. Must be the query's time range in… */
		compare_time_offset_seconds?: number;
		/** If `true`, query results will return aggregates without correcting for sample rates. This is useful for understanding the actual volume of data stored rather than the estimated original event counts. By default, aggregates are adjusted to reflect the estimated original event volume based on… */
		usage_mode?: boolean;
	};
	'queries.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a query. */
		queryId: string;
	};
	'queryAnnotations.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** A name for the Query. */
		name: string;
		/** A description of the Query. */
		description?: string;
		/** The ID of the Query that the annotation describes. **Note**: Once created, it is NOT possible to change the query ID associated with an annotation. It is possible to have multiple annotations associated with a Query. */
		query_id: string;
	};
	'queryAnnotations.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of the annotation. */
		queryAnnotationId: string;
	};
	'queryAnnotations.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of the annotation. */
		queryAnnotationId: string;
	};
	'queryAnnotations.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Whether to include Query Annotations that were created from boards. By default, only Query Annotations created directly from queries are returned. */
		include_board_annotations?: boolean;
	};
	'queryAnnotations.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of the annotation. */
		queryAnnotationId: string;
		/** A name for the Query. */
		name: string;
		/** A description of the Query. */
		description?: string;
		/** The ID of the Query that the annotation describes. **Note**: Once created, it is NOT possible to change the query ID associated with an annotation. It is possible to have multiple annotations associated with a Query. */
		query_id: string;
	};
	'queryResults.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The ID of a query returned from the [Queries endpoint](/api/queries/). */
		query_id: string;
		/** If `true`, timeseries data will not be returned in the `series` response field, and only summarized data will be returned in the `results` response field. */
		disable_series?: boolean;
		/** If `true`, data representing each aggregate in the query's total value will not be returned. Ensure `disable_series` is false to return the timeseries data. */
		disable_total_by_aggregate?: boolean;
		/** If true, the "other_by_aggregate" data is excluded from the query result. */
		disable_other_by_aggregate?: boolean;
		/** If `disable_series` is `true`, a limit may be optionally given. The limit will override the default limit of 1_000 results with a maximum available limit of 10_000. If `disable_series` is `false`, this field will be ignored. */
		limit?: number;
	};
	'queryResults.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of the query result. */
		queryResultId: string;
	};
	'recipients.create': {
		type:
			| string
			| 'pagerduty'
			| 'email'
			| 'slack'
			| 'webhook'
			| 'msteams'
			| 'msteams_workflow';
		details?:
			| {
					/** A name for this Integration. */
					pagerduty_integration_name: string;
					/** Pagerduty Integration Key. */
					pagerduty_integration_key: string;
			  }
			| {
					/** Email address to notify. */
					email_address: string;
			  }
			| {
					/** Slack channel to notify. */
					slack_channel: string;
			  }
			| {
					/** Custom headers for this webhook */
					webhook_headers?: Array<HoneycombWebhookHeaderInput>;
					/** A name for this Integration. */
					webhook_name: string;
					/** Webhook URL. */
					webhook_url: string;
					/** Webhook secret. */
					webhook_secret?: string;
					/** Specify a custom webhook payload. */
					webhook_payloads?: {
						/** Custom variable definitions for this webhook */
						template_variables?: Array<HoneycombTemplateVariableDefinitionInput>;
						payload_templates?: {
							trigger?: HoneycombPayloadTemplateInput;
							budget_rate?: HoneycombPayloadTemplateInput;
							exhaustion_time?: HoneycombPayloadTemplateInput;
							anomaly?: HoneycombPayloadTemplateInput;
						};
					};
			  }
			| {
					/** A name for this recipient. */
					webhook_name: string;
					/** Incoming webhook URL of an Teams instance. */
					webhook_url: string;
			  };
	};
	'recipients.delete': {
		/** Unique identifier (ID) of a Recipient. */
		recipientId: string;
	};
	'recipients.get': {
		/** Unique identifier (ID) of a Recipient. */
		recipientId: string;
	};
	'recipients.list': Record<string, never>;
	'recipients.replace': {
		/** Unique identifier (ID) of a Recipient. */
		recipientId: string;
		type:
			| string
			| 'pagerduty'
			| 'email'
			| 'slack'
			| 'webhook'
			| 'msteams'
			| 'msteams_workflow';
		details?:
			| {
					/** A name for this Integration. */
					pagerduty_integration_name: string;
					/** Pagerduty Integration Key. */
					pagerduty_integration_key: string;
			  }
			| {
					/** Email address to notify. */
					email_address: string;
			  }
			| {
					/** Slack channel to notify. */
					slack_channel: string;
			  }
			| {
					/** Custom headers for this webhook */
					webhook_headers?: Array<HoneycombWebhookHeaderInput>;
					/** A name for this Integration. */
					webhook_name: string;
					/** Webhook URL. */
					webhook_url: string;
					/** Webhook secret. */
					webhook_secret?: string;
					/** Specify a custom webhook payload. */
					webhook_payloads?: {
						/** Custom variable definitions for this webhook */
						template_variables?: Array<HoneycombTemplateVariableDefinitionInput>;
						payload_templates?: {
							trigger?: HoneycombPayloadTemplateInput;
							budget_rate?: HoneycombPayloadTemplateInput;
							exhaustion_time?: HoneycombPayloadTemplateInput;
							anomaly?: HoneycombPayloadTemplateInput;
						};
					};
			  }
			| {
					/** A name for this recipient. */
					webhook_name: string;
					/** Incoming webhook URL of an Teams instance. */
					webhook_url: string;
			  };
	};
	'recipients.triggers.get': {
		/** Unique identifier (ID) of a Recipient. */
		recipientId: string;
	};
	'reporting.slosHistorical.create': {
		/** A list of SLO IDs to retrieve history for. Cannot be an empty array or more than 24 in length. */
		ids: Array<HoneycombJsonValue>;
		/** The starting Unix timestamp, in seconds since the epoch, to retrieve historical data for. Cannot be more than a year in the past. */
		start_time: number;
		/** The ending Unix timestamp, in seconds since the epoch, to retrieve historical data for. Must be greater than `start_time`. Cannot be a future timestamp. */
		end_time: number;
	};
	'signals.get': {
		/** The unique identifier (ID) of a Signal. */
		signalId: string;
	};
	'signals.historicalAnomalies.list': {
		/** The unique identifier (ID) of a Signal. */
		signalId: string;
		/** Start of the query window, in seconds since UNIX epoch. */
		start_time: number;
		/** End of the query window, in seconds since UNIX epoch. Must be after `start_time` and within 30 days of it. */
		end_time: number;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
	};
	'signals.list': {
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
		/** Restrict results to Signals for a single service. */
		service_name?: string;
		/** Restrict results to Signals in a single dataset. */
		dataset_slug?: string;
		/** Restrict results to Signals of the given kind. */
		measured_signal?: HoneycombAnomalySignalInput;
		/** Restrict results to Signals in the given status. When `status` is provided, it takes precedence over `currently_anomalous`. */
		status?: 'onboarding' | 'normal' | 'anomalous' | 'ineligible' | 'off';
		/** When `true`, only return Signals that are currently in an anomalous state. This parameter is ignored when `status` is provided (use `status=anomalous` instead). */
		currently_anomalous?: boolean;
	};
	'signals.recipientAssignments.create': {
		selector: HoneycombBulkSignalSelectorInput;
		/** The Recipients to assign to every selected Signal. Each must be referenced by its `id` from the [Recipients API](/api/recipients/). */
		recipients: Array<HoneycombSignalRecipientInput>;
	};
	'signals.replace': {
		/** The unique identifier (ID) of a Signal. */
		signalId: string;
		/** Turn the Signal on (`true`) or off (`false`). */
		enabled?: boolean;
		/** Set the sensitivity bucket for `error_rate` Signals. Cannot be set on `presence` Signals or on Signals that have not yet trained. */
		sensitivity?: HoneycombAnomalySignalSensitivityInput;
		/** Replace the Signal's Recipient set with the given list. An empty array clears all Recipients. Each Recipient must be referenced by its `id` from the [Recipients API](/api/recipients/). Requires the **Manage Recipients** permission in addition to **Manage Signals**. */
		recipients?: Array<HoneycombSignalRecipientInput>;
	};
	'slos.counts.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
		/** Start of the time range as a Unix timestamp (seconds). Must be within the last 24 hours and no later than `end_time`. */
		start_time: number;
		/** End of the time range as a Unix timestamp (seconds). Must be greater than `start_time` and within the same clock hour as `start_time`. Realtime counts accumulate from the start of each hour and reset at hour boundaries; use the [Get SLO Hourly Counts History… */
		end_time: number;
	};
	'slos.countsHistory.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
		/** Start of the time range as a Unix timestamp (seconds). */
		start_time: number;
		/** End of the time range as a Unix timestamp (seconds). Must be greater than `start_time`. */
		end_time: number;
	};
	'slos.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The name of the SLO. */
		name: string;
		/** A nice description of the SLO's intent and context. */
		description?: string;
		/** Reference to the [Calculated Field (also called Derived Column)](/api/calculated-fields/) used as the indicator of event success. */
		sli: {
			/** The alias of the Calculated Field (also called Derived Column). */
			alias: string;
		};
		/** The time period, in days, over which the SLO will be evaluated. */
		time_period_days: number;
		/** The number of events out of one million (1,000,000) that you expected qualified events to succeed. */
		target_per_million: number;
		/** A list of key-value pairs to help identify the SLO. */
		tags?: Array<HoneycombTagInput>;
		/** The dataset(s) the SLO will be evaluated against. Required if using `__all__` in the path. */
		dataset_slugs?: Array<HoneycombJsonValue>;
	};
	'slos.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
	};
	'slos.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
		/** Allows SLO reporting data (`status`, `burn_rate`, `budget_remaining` and `compliance`) to be returned when retrieving a single SLO. This feature is available as part of the [Honeycomb Enterprise plan](https://www.honeycomb.io/pricing/). **Note:** `burn_rate` is calculated based on the last 4… */
		detailed?: boolean;
		/** When `true`, the most recent budget reset is ignored. `compliance` and `budget_remaining` count every failure in the SLO's time period. `burn_rate` keeps its recent time window, but counts the failures in that window from before the reset. This matches the **Ignore budget resets** toggle in the… */
		ignore_resets?: boolean;
	};
	'slos.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
	};
	'slos.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
		/** The name of the SLO. */
		name: string;
		/** A nice description of the SLO's intent and context. */
		description?: string;
		/** Reference to the [Calculated Field](/api/calculated-fields/) used as the indicator of event success. */
		sli: {
			/** The alias of the Calculated Field (also called Derived Column). */
			alias: string;
		};
		/** The time period, in days, over which the SLO will be evaluated. */
		time_period_days: number;
		/** The number of events out of one million (1,000,000) that you expected qualified events to succeed. */
		target_per_million: number;
		/** A list of key-value pairs to help identify the SLO. */
		tags?: Array<HoneycombTagInput>;
	};
	'slos.resets.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
		/** When the reset starts, in UTC: - `current_hour`: the start of the current hour. This is the default. Failures since that time still count. - `next_hour`: the start of the next hour. The reset applies immediately and also ignores failures from the current hour. */
		reset_at?: 'current_hour' | 'next_hour';
	};
	'slos.resets.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** Unique identifier (ID) of the SLO. */
		sloId: string;
	};
	'triggers.create': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** A short, human-readable name for this Trigger, which will be displayed in the UI and when the trigger fires. */
		name?: string;
		/** A longer description, displayed on the Trigger's detail page. */
		description?: string;
		/** A list of key-value pairs to help identify the Trigger. */
		tags?: Array<HoneycombTagInput>;
		/** The threshold over which the trigger will fire, specified as both an operator and a value. */
		threshold?: {
			op: '>' | '>=' | '<' | '<=';
			value: number;
			/** The number of times the threshold must be met before an alert is sent. */
			exceeded_limit?: number;
		};
		/** The interval in seconds in which to check the results of the query’s calculation against the threshold. Cannot be more than 4 times the query's duration (i.e. `duration <= frequency*4`). See [A Caveat on… */
		frequency?: number;
		/** How often to fire an alert when a trigger threshold is crossed. - `on_change` sends a trigger notification when the result of the specified calculation crosses the threshold. The trigger resolves only when the result of the query no longer satisfies the threshold condition. - `on_true` keeps… */
		alert_type?: 'on_change' | 'on_true' | 'on_group_change';
		/** If true, the trigger will not be evaluated and alerts will not be sent. */
		disabled?: boolean;
		/** A list of [Recipients](/api/recipients/) to notify when the Trigger fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. A Recipient can appear only once; define at most one routing rule per Recipient. */
		recipients?: Array<HoneycombTriggerNotificationRecipientInput>;
		/** The schedule type used by the trigger. The default is frequency, where the trigger runs at the specified frequency. The window type means that the trigger will run at the specified frequency, but only in the time window specified in the evaluation_schedule field. */
		evaluation_schedule_type?: 'frequency' | 'window';
		/** A schedule that determines when the trigger is run. When the time is within the scheduled window, the trigger will be run at the specified frequency. Outside of the window, the trigger will not be run. */
		evaluation_schedule?: {
			/** Window start/end times and days of the week are calculated in UTC. If the end time is the same as or earlier than the start time, the end time is treated as being in the following day. */
			window: {
				days_of_week: Array<
					| 'sunday'
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
				>;
				/** A UTC time in HH:mm format (13:00) */
				start_time: string;
				/** A UTC time in HH:mm format (13:00) */
				end_time: string;
			};
		};
		baseline_details?:
			| {
					/** For a given trigger run, how far back we should look to compare results. Currently only support comparison 1 hour, 24 hours, 7 days, or 28 days in the past. */
					offset_minutes: 60 | 1440 | 10080 | 40320;
					/** How to compare the change in the two time periods. Currently supports the difference in values (b-a) or the percentage difference in values (b-a)/b. */
					type: 'percentage' | 'value';
			  }
			| Record<string, HoneycombJsonValue>;
		query?: HoneycombTriggerQueryInput;
		/** The ID of an existing saved Query that meets the trigger query requirements. The referenced query must satisfy the same restrictions as inline trigger queries: - Must have at least one aggregate calculation (not HEATMAP or CONCURRENCY) - Cannot have `orders`, `limit`, `start_time`, `end_time`,… */
		query_id?: string;
	};
	'triggers.delete': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Trigger. */
		triggerId: string;
	};
	'triggers.get': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Trigger. */
		triggerId: string;
	};
	'triggers.list': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
	};
	'triggers.replace': {
		/** The dataset slug or use `__all__` for endpoints that support environment-wide operations. */
		datasetSlug: string;
		/** The unique identifier (ID) of a Trigger. */
		triggerId: string;
		/** A short, human-readable name for this Trigger, which will be displayed in the UI and when the trigger fires. */
		name?: string;
		/** A longer description, displayed on the Trigger's detail page. */
		description?: string;
		/** A list of key-value pairs to help identify the Trigger. */
		tags?: Array<HoneycombTagInput>;
		/** The threshold over which the trigger will fire, specified as both an operator and a value. */
		threshold?: {
			op: '>' | '>=' | '<' | '<=';
			value: number;
			/** The number of times the threshold must be met before an alert is sent. */
			exceeded_limit?: number;
		};
		/** The interval in seconds in which to check the results of the query’s calculation against the threshold. Cannot be more than 4 times the query's duration (i.e. `duration <= frequency*4`). See [A Caveat on… */
		frequency?: number;
		/** How often to fire an alert when a trigger threshold is crossed. - `on_change` sends a trigger notification when the result of the specified calculation crosses the threshold. The trigger resolves only when the result of the query no longer satisfies the threshold condition. - `on_true` keeps… */
		alert_type?: 'on_change' | 'on_true' | 'on_group_change';
		/** If true, the trigger will not be evaluated and alerts will not be sent. */
		disabled?: boolean;
		/** A list of [Recipients](/api/recipients/) to notify when the Trigger fires. Using `type`+`target` is deprecated. First, create the Recipient via the Recipients API, and then specify the ID. A Recipient can appear only once; define at most one routing rule per Recipient. */
		recipients?: Array<HoneycombTriggerNotificationRecipientInput>;
		/** The schedule type used by the trigger. The default is frequency, where the trigger runs at the specified frequency. The window type means that the trigger will run at the specified frequency, but only in the time window specified in the evaluation_schedule field. */
		evaluation_schedule_type?: 'frequency' | 'window';
		/** A schedule that determines when the trigger is run. When the time is within the scheduled window, the trigger will be run at the specified frequency. Outside of the window, the trigger will not be run. */
		evaluation_schedule?: {
			/** Window start/end times and days of the week are calculated in UTC. If the end time is the same as or earlier than the start time, the end time is treated as being in the following day. */
			window: {
				days_of_week: Array<
					| 'sunday'
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
				>;
				/** A UTC time in HH:mm format (13:00) */
				start_time: string;
				/** A UTC time in HH:mm format (13:00) */
				end_time: string;
			};
		};
		baseline_details?:
			| {
					/** For a given trigger run, how far back we should look to compare results. Currently only support comparison 1 hour, 24 hours, 7 days, or 28 days in the past. */
					offset_minutes: 60 | 1440 | 10080 | 40320;
					/** How to compare the change in the two time periods. Currently supports the difference in values (b-a) or the percentage difference in values (b-a)/b. */
					type: 'percentage' | 'value';
			  }
			| Record<string, HoneycombJsonValue>;
		query?: HoneycombTriggerQueryInput;
		/** The ID of an existing saved Query that meets the trigger query requirements. The referenced query must satisfy the same restrictions as inline trigger queries: - Must have at least one aggregate calculation (not HEATMAP or CONCURRENCY) - Cannot have `orders`, `limit`, `start_time`, `end_time`,… */
		query_id?: string;
	};
	'users.list': {
		/** The slug of the Team */
		teamSlug: string;
		/** The string value of the `next` attribute from a previous result page. The cursor value must be empty or omitted for the first request of a cursor-paginated query. */
		pageAfter?: string;
		/** The number of entries to include per response. Maximum value is 100. */
		pageSize?: number;
		/** Returns only the user with this email address. Matching ignores case. */
		'filter[email]'?: string;
		/** Returns only members of the Group with this ID. Requires the `groups:read` scope as well. Returns 404 when the Team has no Group with this ID. */
		'filter[group]'?: string;
	};
};

export type HoneycombOperationOutputs = {
	'apiKeys.create': HoneycombApiKeyCreateResponse;
	'apiKeys.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.get': HoneycombApiKeyResponse;
	'apiKeys.list': HoneycombApiKeyListResponse;
	'apiKeys.update': HoneycombApiKeyResponse;
	'auth.get': HoneycombAuth;
	'auth.getManagement': HoneycombAuthV2Response;
	'boards.create': HoneycombBoard;
	'boards.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'boards.get': HoneycombBoard;
	'boards.list': Array<HoneycombBoard>;
	'boards.replace': HoneycombBoard;
	'boards.views.create': HoneycombBoardViewResponse;
	'boards.views.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'boards.views.get': HoneycombBoardViewResponse;
	'boards.views.list': Array<HoneycombBoardViewResponse>;
	'boards.views.replace': HoneycombBoardViewResponse;
	'burnAlerts.create': HoneycombBurnAlertDetailResponse;
	'burnAlerts.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'burnAlerts.get': HoneycombBurnAlertDetailResponse;
	'burnAlerts.list': Array<HoneycombBurnAlertListResponse>;
	'burnAlerts.replace': HoneycombBurnAlertDetailResponse;
	'columns.create': HoneycombColumn;
	'columns.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'columns.get': HoneycombColumn;
	'columns.list': HoneycombColumnList | HoneycombColumn;
	'columns.replace': HoneycombColumn;
	'datasetDefinitions.list': HoneycombDatasetDefinitions;
	'datasetDefinitions.update': HoneycombDatasetDefinitions;
	'datasets.create': HoneycombDataset;
	'datasets.delete': HoneycombJsonValue;
	'datasets.get': HoneycombDataset;
	'datasets.list': Array<HoneycombDataset>;
	'datasets.replace': HoneycombDataset;
	'derivedColumns.create': HoneycombCalculatedField;
	'derivedColumns.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'derivedColumns.get': HoneycombCalculatedField;
	'derivedColumns.list':
		| HoneycombCalculatedFieldList
		| HoneycombCalculatedField;
	'derivedColumns.replace': HoneycombCalculatedField;
	'environments.create': HoneycombEnvironmentResponse;
	'environments.datasets.get': HoneycombDatasetObjectResponse;
	'environments.datasets.list': HoneycombDatasetObjectListResponse;
	'environments.datasets.update': HoneycombDatasetObjectResponse;
	'environments.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'environments.get': HoneycombEnvironmentResponse;
	'environments.list': HoneycombEnvironmentListResponse;
	'environments.update': HoneycombEnvironmentResponse;
	'events.create': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'events.createMany': Array<{
		status?: number | null;
		error?: string | null;
	}>;
	'groups.create': HoneycombGroupResponse;
	'groups.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': HoneycombGroupResponse;
	'groups.list': HoneycombGroupListResponse;
	'groups.relationshipsDatasets.create': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.relationshipsDatasets.deleteMany': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.relationshipsDatasets.list': HoneycombGroupDatasetsResponse;
	'groups.relationshipsEnvironments.create': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.relationshipsEnvironments.deleteMany': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.relationshipsEnvironments.list': HoneycombGroupEnvironmentsResponse;
	'groups.relationshipsMembers.create': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.relationshipsMembers.deleteMany': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.relationshipsMembers.list': HoneycombGroupMembersResponse;
	'groups.relationshipsMembers.update': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'groups.update': HoneycombGroupResponse;
	'maps.dependenciesRequests.create': HoneycombCreateMapDependenciesResponse;
	'maps.dependenciesRequests.get': HoneycombGetMapDependenciesResponse;
	'markerSettings.create': HoneycombMarkerSetting;
	'markerSettings.delete': HoneycombMarkerSetting;
	'markerSettings.get': Array<HoneycombMarkerSetting>;
	'markerSettings.replace': HoneycombMarkerSetting;
	'markers.create': HoneycombMarker;
	'markers.delete': HoneycombMarker;
	'markers.list': Array<HoneycombMarker>;
	'markers.replace': HoneycombMarker;
	'queries.create': HoneycombQuery;
	'queries.get': HoneycombQuery;
	'queryAnnotations.create': HoneycombQueryAnnotation;
	'queryAnnotations.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'queryAnnotations.get': HoneycombQueryAnnotation;
	'queryAnnotations.list': Array<HoneycombQueryAnnotation>;
	'queryAnnotations.replace': HoneycombQueryAnnotation;
	'queryResults.create': HoneycombQueryResult;
	'queryResults.get': HoneycombQueryResultDetails;
	'recipients.create': HoneycombRecipient;
	'recipients.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'recipients.get': HoneycombRecipient;
	'recipients.list': Array<HoneycombRecipient>;
	'recipients.replace': HoneycombRecipient;
	'recipients.triggers.get': Array<HoneycombTriggerResponse>;
	'reporting.slosHistorical.create': HoneycombSLOHistoryResponse;
	'signals.get': HoneycombSignalDetailResponse;
	'signals.historicalAnomalies.list': HoneycombPaginatedHistoricalAnomaliesResponse;
	'signals.list': HoneycombPaginatedSignalsResponse;
	'signals.recipientAssignments.create': HoneycombBulkSignalRecipientAssignmentResponse;
	'signals.replace': HoneycombSignalDetailResponse;
	'slos.counts.get': HoneycombSLOCountsResponse;
	'slos.countsHistory.get': HoneycombSLOHourlyCountsResponse;
	'slos.create': HoneycombSLOCreate;
	'slos.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'slos.get': HoneycombSLO | HoneycombSLODetailedResponse;
	'slos.list': Array<HoneycombSLO>;
	'slos.replace': HoneycombSLO;
	'slos.resets.create': HoneycombSLOReset;
	'slos.resets.list': Array<HoneycombSLOReset>;
	'triggers.create': HoneycombTriggerResponse;
	'triggers.delete': {
		/** Honeycomb accepted the call; it answered with no body. */
		success: true;
	};
	'triggers.get': HoneycombTriggerResponse;
	'triggers.list': Array<HoneycombTriggerResponse>;
	'triggers.replace': HoneycombTriggerResponse;
	'users.list': HoneycombUserListResponse;
};
