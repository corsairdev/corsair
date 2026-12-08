// Generated from Trigger.dev's OpenAPI spec (https://trigger.dev/docs/v3-openapi.yaml,
// fetched 2026-12-08); triggerdev-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type TriggerDevJsonValue =
	| null
	| boolean
	| number
	| string
	| TriggerDevJsonValue[]
	| { [key: string]: TriggerDevJsonValue | undefined };

export const TRIGGERDEV_OPERATION_IDS = [
	'batches.getBatch',
	'batches.getBatchResults',
	'bulkActions.abortBulkAction',
	'bulkActions.createBulkAction',
	'bulkActions.getBulkAction',
	'bulkActions.listBulkActions',
	'concurrencyLimits.getConcurrencyLimit',
	'concurrencyLimits.listConcurrencyLimits',
	'concurrencyLimits.overrideConcurrencyLimit',
	'concurrencyLimits.pauseConcurrencyLimit',
	'concurrencyLimits.resetConcurrencyLimit',
	'dashboardWidgets.add',
	'dashboardWidgets.delete',
	'dashboardWidgets.update',
	'dashboards.create',
	'dashboards.delete',
	'dashboards.get',
	'dashboards.list',
	'dashboards.replace',
	'dashboards.update',
	'deployments.clearSkewThreshold',
	'deployments.get',
	'deployments.getLatest',
	'deployments.getSkewThreshold',
	'deployments.list',
	'deployments.promote',
	'deployments.setSkewThreshold',
	'envVars.create',
	'envVars.delete',
	'envVars.get',
	'envVars.import',
	'envVars.list',
	'envVars.update',
	'errors.get',
	'errors.ignore',
	'errors.list',
	'errors.resolve',
	'errors.unresolve',
	'queries.execute',
	'queries.getSchema',
	'queues.get',
	'queues.list',
	'queues.overrideConcurrency',
	'queues.pause',
	'queues.resetConcurrency',
	'runs.addTags',
	'runs.cancel',
	'runs.get',
	'runs.getEvents',
	'runs.getResult',
	'runs.getTrace',
	'runs.list',
	'runs.listByProject',
	'runs.replay',
	'runs.reschedule',
	'runs.updateMetadata',
	'schedules.activate',
	'schedules.create',
	'schedules.deactivate',
	'schedules.delete',
	'schedules.get',
	'schedules.list',
	'schedules.listTimezones',
	'schedules.update',
	'sessions.close',
	'sessions.create',
	'sessions.get',
	'sessions.list',
	'sessions.update',
	'tasks.trigger',
	'tasks.triggerBatch',
	'tasks.triggerBatchForTask',
	'waitpoints.complete',
	'waitpoints.create',
	'waitpoints.get',
	'waitpoints.list',
	'webhookDeliveries.get',
	'webhookDeliveries.list',
	'webhookDeliveries.replay',
	'webhookEndpoints.disable',
	'webhookEndpoints.enable',
	'webhookEndpoints.get',
	'webhookEndpoints.list',
	'webhookEndpoints.rotateSecret',
	'webhookEndpoints.setSecret',
	'webhookWaiters.cancel',
	'webhookWaiters.create',
] as const;

export type TriggerDevOperationId = (typeof TRIGGERDEV_OPERATION_IDS)[number];

export type TriggerDevBatchTriggerTaskRequestBodyItemInput =
	TriggerDevTriggerTaskRequestBodyInput & {
		/** The task identifier to trigger. This is the `id` set in your `task()` functions. */
		task: string;
	};

/** Selects runs using SDK-style run-list filter fields, excluding pagination fields. In HTTP requests these fields are sent as JSON body properties, so time fields are top-level (`from`, `to`, `period`) instead of nested under `createdAt`. Provide at least one property. */
export type TriggerDevBulkActionFilterInput = {
	status?:
		| 'PENDING_VERSION'
		| 'QUEUED'
		| 'EXECUTING'
		| 'REATTEMPTING'
		| 'FROZEN'
		| 'COMPLETED'
		| 'CANCELED'
		| 'FAILED'
		| 'CRASHED'
		| 'INTERRUPTED'
		| 'SYSTEM_FAILURE'
		| Array<
				| 'PENDING_VERSION'
				| 'QUEUED'
				| 'EXECUTING'
				| 'REATTEMPTING'
				| 'FROZEN'
				| 'COMPLETED'
				| 'CANCELED'
				| 'FAILED'
				| 'CRASHED'
				| 'INTERRUPTED'
				| 'SYSTEM_FAILURE'
		  >;
	/** The identifier of the task that was run. */
	taskIdentifier?: string | Array<string>;
	/** The worker version that executed the run. */
	version?: string | Array<string>;
	/** Start of the time range as an ISO date string or Unix timestamp in milliseconds. */
	from?: string | number;
	/** End of the time range as an ISO date string or Unix timestamp in milliseconds. */
	to?: string | number;
	/** Relative time period to select, such as `24h` or `30d`. */
	period?: string;
	/** Select runs that were processed by another bulk action. */
	bulkAction?: string;
	/** Select runs with one or more tags. */
	tag?: string | Array<string>;
	/** Select runs created by a schedule. */
	schedule?: string;
	/** Select test or non-test runs. */
	isTest?: boolean;
	/** Select runs in a batch. */
	batch?: string;
	queue?: TriggerDevQueueTypeNameInput | Array<TriggerDevQueueTypeNameInput>;
	/** Select runs by machine preset. */
	machine?: string | Array<string>;
	/** Select runs by region. */
	region?: string | Array<string>;
};

export type TriggerDevCommonRunsFilterInput = {
	/** Without `period`, `from` or `to`, only runs created in the last 7 days are listed. The response's `appliedFilters.createdAt` says which window was used. */
	createdAt?: {
		/** The start date to filter the runs by */
		from?: string;
		/** The end date to filter the runs by */
		to?: string;
		/** The period to filter the runs by */
		period?: string;
	};
	status?: Array<
		| 'PENDING_VERSION'
		| 'QUEUED'
		| 'EXECUTING'
		| 'REATTEMPTING'
		| 'FROZEN'
		| 'COMPLETED'
		| 'CANCELED'
		| 'FAILED'
		| 'CRASHED'
		| 'INTERRUPTED'
		| 'SYSTEM_FAILURE'
	>;
	/** The identifier of the task that was run */
	taskIdentifier?: Array<string>;
	/** The version of the worker that executed the run */
	version?: Array<string>;
	/** The bulk action ID to filter the runs by */
	bulkAction?: string;
	/** The schedule ID to filter the runs by */
	schedule?: string;
	/** Whether the run is a test run or not */
	isTest?: boolean;
	/** The tags that are attached to the run */
	tag?: Array<string>;
	/** An error group ID (starts with `error_`). Lists the runs behind that error group. */
	error?: string;
};

/** The `revision` from the dashboard you last read. Send it to reject the write with a 409 if someone else changed the dashboard in the meantime. */
export type TriggerDevDashboardRevisionInput = string;

/** How the widget renders its query results. */
export type TriggerDevDashboardWidgetDisplayInput =
	| {
			type: 'table';
			prettyFormatting?: boolean;
			sorting?: Array<{
				id?: string;
				desc?: boolean;
			}>;
	  }
	| {
			type: 'chart';
			chartType: 'bar' | 'line';
			xAxisColumn: string | null;
			yAxisColumns: Array<string>;
			groupByColumn: string | null;
			stacked: boolean;
			sortByColumn: string | null;
			sortDirection: 'asc' | 'desc';
			aggregation: 'sum' | 'avg' | 'count' | 'min' | 'max';
			seriesColors?: { [key: string]: string };
	  }
	| {
			type: 'bignumber';
			column: string;
			aggregation: 'sum' | 'avg' | 'count' | 'min' | 'max' | 'first' | 'last';
			sortDirection?: 'asc' | 'desc';
			abbreviate?: boolean;
			prefix?: string;
			suffix?: string;
	  }
	| {
			type: 'title';
	  };

export type TriggerDevDashboardWidgetInputInput = {
	/** Omit to generate one. Letters, numbers, `_` and `-`, unique within the dashboard. */
	id?: string;
	title: string;
	/** A TRQL query. Required unless the display type is `title`. */
	query?: string;
	display: TriggerDevDashboardWidgetDisplayInput;
	/** Fill empty time buckets, carrying gauges forward and zero-filling counters. */
	fillGaps?: boolean;
	position?: TriggerDevDashboardWidgetPositionInput;
};

/** A position on the dashboard's 12-column grid. */
export type TriggerDevDashboardWidgetPositionInput = {
	x: number;
	y: number;
	w: number;
	h: number;
};

/** The delay before the task is executed. This can be a Date object, a string like `1h` or a date-time string. * "1h" - 1 hour * "30d" - 30 days * "15m" - 15 minutes * "2w" - 2 weeks * "60s" - 60 seconds * new Date("2025-01-01T00:00:00Z") */
export type TriggerDevDelayInput = string;

export type TriggerDevEnvFilterInput = {
	env?: Array<'dev' | 'staging' | 'prod'>;
};

export type TriggerDevEnvVarInput = {
	name: string;
	value: string;
};

export type TriggerDevErrorsFilterInput = {
	/** The identifier of the task the error belongs to */
	taskIdentifier?: Array<string>;
	/** The worker version the error occurred in */
	version?: Array<string>;
	/** The lifecycle status of the error group */
	status?: Array<'unresolved' | 'resolved' | 'ignored'>;
	/** Free-text search across the error type and message */
	search?: string;
	/** The start of the time range to count occurrences within */
	from?: string;
	/** The end of the time range to count occurrences within */
	to?: string;
	/** A relative time range to count occurrences within */
	period?: string;
};

export type TriggerDevQueueOptionsInput = {
	/** You can define a shared queue and then pass the name in to your task. */
	name?: string;
	/** An optional property that specifies the maximum number of concurrent run executions. If this property is omitted, the task can potentially use up the full concurrency of an environment. */
	concurrencyLimit?: number;
};

export type TriggerDevQueueTypeNameInput = {
	type: 'task' | 'custom';
	name: string;
};

/** A single run tag. Must be less than 128 characters. */
export type TriggerDevRunTagInput = string;

/** One or more tags to attach to a run. Runs can have a maximum of 10 tags. */
export type TriggerDevRunTagsInput =
	| TriggerDevRunTagInput
	| Array<TriggerDevRunTagInput>;

/** Trigger options applied to every run a session schedules. `basePayload` is the wire payload merged into each run; the remaining fields map onto the standard trigger options. */
export type TriggerDevSessionTriggerConfigInput = {
	/** Base payload passed to every run this session triggers. For `chat.agent` this carries `{ chatId, ...clientData }`. */
	basePayload: Record<string, TriggerDevJsonValue>;
	/** Machine preset for each run, e.g. `small-1x`. */
	machine?: string;
	/** Queue to schedule runs on. */
	queue?: string;
	/** Tags applied to every run this session triggers. */
	tags?: Array<string>;
	/** Maximum retry attempts per run. */
	maxAttempts?: number;
	/** Per-run wall-clock cap in seconds. */
	maxDuration?: number;
	/** Pin every run to a specific worker version. */
	lockToVersion?: string;
	/** Region to schedule runs in. */
	region?: string;
	/** Idle timeout surfaced to `chat.agent` via the wire payload. */
	idleTimeoutInSeconds?: number;
};

export type TriggerDevSessionsFilterInput = {
	/** The session type(s) to filter by. */
	type?: Array<string>;
	/** The tags to filter by. */
	tags?: Array<string>;
	/** The task identifier(s) to filter by. */
	taskIdentifier?: Array<string>;
	/** Exact match on your `externalId`. */
	externalId?: string;
	/** The lifecycle status(es) to filter by. */
	status?: Array<'ACTIVE' | 'CLOSED' | 'EXPIRED'>;
	createdAt?: {
		/** The start date to filter the sessions by. */
		from?: string;
		/** The end date to filter the sessions by. */
		to?: string;
		/** The period to filter the sessions by. */
		period?: string;
	};
};

/** The time-to-live for this run. If the run is not executed within this time, it will be removed from the queue and never execute. You can use a string in this format: `1h`, `1m`, `1h42m` or a number of seconds (min. 1). */
export type TriggerDevTTLInput = string | number;

export type TriggerDevTriggerTaskRequestBodyInput = {
	/** The payload can include any valid JSON */
	payload?: TriggerDevJsonValue;
	/** The context can include any valid JSON */
	context?: TriggerDevJsonValue;
	options?: {
		queue?: TriggerDevQueueOptionsInput;
		/** Scope the concurrency limit to a specific key. */
		concurrencyKey?: string;
		/** An optional property that specifies the idempotency key used to prevent creating duplicate runs. If you provide an existing idempotency key, we will return the existing run ID. */
		idempotencyKey?: string;
		ttl?: TriggerDevTTLInput;
		delay?: TriggerDevDelayInput;
		/** Tags to attach to the run. Tags can be used to filter runs in the dashboard and using the SDK. You can set up to 10 tags per run, each must be less than 128 characters. We recommend prefixing tags with a namespace using an underscore or colon, like `user_1234567` or `org:9876543`. Stripe uses… */
		tags?: TriggerDevRunTagsInput;
		/** The machine preset to use for this run. This will override the task's machine preset and any defaults. */
		machine?:
			| 'micro'
			| 'small-1x'
			| 'small-2x'
			| 'medium-1x'
			| 'medium-2x'
			| 'large-1x'
			| 'large-2x';
	};
};

/** How long, in seconds, the secret being replaced keeps verifying deliveries (at most 7 days). Omit it or pass 0 to replace the secret immediately, for example when it leaked. */
export type TriggerDevWebhookPreviousSecretTtlSecondsInput = number;

export type TriggerDevAbortBulkActionResponse = {
	id?: string | null;
};

export type TriggerDevBatchTriggerTaskResponse = {
	/** The ID of the batch that was triggered */
	batchId?: string | null;
	/** An array of run IDs that were triggered */
	runs?: Array<string> | null;
};

export type TriggerDevBulkActionObject = {
	/** The bulk action ID, prefixed with `bulk_`. */
	id?: string | null;
	/** The name provided when the bulk action was created. */
	name?: string | null;
	type?: string | null;
	status?: string | null;
	counts?: {
		/** The number of runs selected when the bulk action was created. */
		total?: number | null;
		/** The number of runs processed successfully. */
		success?: number | null;
		/** The number of runs that could not be processed. */
		failure?: number | null;
	} | null;
	createdAt?: string | null;
	completedAt?: string | null;
};

export type TriggerDevCancelWebhookWaiterResponse = {
	cancelled?: boolean | null;
	/** Present when `cancelled` is `false`. A delivery already claimed the waiter. */
	reason?: string | null;
	/** With `too_late`, the delivery that resumed the run. */
	deliveryId?: string | null;
};

export type TriggerDevCommonRunObject = {
	/** The unique ID of the run, prefixed with `run_` */
	id?: string | null;
	/** The status of the run */
	status?: string | null;
	/** The identifier of the task that was run */
	taskIdentifier?: string | null;
	/** The version of the worker that executed the run */
	version?: string | null;
	/** The idempotency key used to prevent creating duplicate runs, if provided */
	idempotencyKey?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Whether the run is a test run or not */
	isTest?: boolean | null;
	/** The time the run started */
	startedAt?: string | null;
	/** The time the run finished */
	finishedAt?: string | null;
	/** If the run was triggered with a delay, this will be the time the run will be enqueued to execute */
	delayedUntil?: string | null;
	ttl?: TriggerDevTTL | null;
	/** If the run had a TTL and that time has passed, when the run "expired". */
	expiredAt?: string | null;
	/** Tags can be attached to a run to make it easy to find runs (in the dashboard or using SDK functions like `runs.list`) */
	tags?: Array<string> | null;
	/** The metadata of the run. See [Metadata](/runs/metadata) for more information. */
	metadata?: Record<string, TriggerDevJsonValue> | null;
	/** The compute cost of the run (so far) in cents. This cost does not apply to DEV runs. */
	costInCents?: number | null;
	/** The invocation cost of the run in cents. This cost does not apply to DEV runs. */
	baseCostInCents?: number | null;
	/** The duration of compute (so far) in milliseconds. This does not include waits. */
	durationMs?: number | null;
	/** The depth of the run in the task run hierarchy. The root run has a depth of 0. */
	depth?: number | null;
	/** The ID of the batch that this run belongs to */
	batchId?: string | null;
	/** The name of the function that triggered the run */
	triggerFunction?: string | null;
};

export type TriggerDevCompleteWaitpointTokenResponse = {
	/** Always `true` when the request succeeds. */
	success?: boolean | null;
};

/** A limit's view for one concurrencyKey, returned when a request names a concurrencyKey. */
export type TriggerDevConcurrencyLimitKeyObject = {
	/** The limit's name, as declared with `concurrencyLimit()` */
	name?: string | null;
	/** The concurrencyKey this view is for */
	concurrencyKey?: string | null;
	/** The per-key bound for this key */
	perKey?: {
		/** Enforced right now for this key (the override when one is in force, else the limit's perKey), clamped to the environment concurrency limit */
		current?: number | null;
		/** The limit's own perKey as enforced */
		base?: number | null;
		/** The key's temporary override, when one is in force */
		override?: number | null;
		/** When the key's override lapses; null when there is none */
		expiresAt?: string | null;
	} | null;
	/** Runs executing for this key that hold this limit */
	running?: number | null;
	/** Whether the limit is paused. A paused limit admits no runs, override or not. */
	paused?: boolean | null;
};

export type TriggerDevConcurrencyLimitObject = {
	/** The limit's id, starting with `climit_` */
	id?: string | null;
	/** The limit's name, as declared with `concurrencyLimit()` */
	name?: string | null;
	/** Caps each concurrencyKey pool; runs without a key share one pool */
	perKey?: {
		/** Enforced right now (null = no per-key bound). Enforcement clamps it to the environment concurrency limit at admit time. */
		current?: number | null;
		/** The declared value an override reverts to on reset */
		base?: number | null;
		/** The overridden value, when an override is active */
		override?: number | null;
		/** When the override was applied */
		overriddenAt?: string | null;
	} | null;
	/** Caps every run holding this limit, keys or not */
	total?: {
		/** Enforced right now (null = no total bound). Enforcement clamps it to the environment concurrency limit at admit time. */
		current?: number | null;
		/** The declared value an override reverts to on reset */
		base?: number | null;
		/** The overridden value, when an override is active */
		override?: number | null;
		/** When the override was applied */
		overriddenAt?: string | null;
	} | null;
	/** Runs executing that hold this limit */
	running?: number | null;
	/** Runs that are queued and must clear this limit to execute */
	queued?: number | null;
	/** Whether the limit is paused. A paused limit admits no runs until resumed; its configured bounds are kept. */
	paused?: boolean | null;
};

export type TriggerDevCreateBulkActionResponse = {
	id?: string | null;
};

export type TriggerDevCreateWaitpointTokenResponse = {
	/** The unique ID of the waitpoint token. */
	id?: string | null;
	/** `true` if an existing token was returned because the same `idempotencyKey` was used within its TTL window. */
	isCached?: boolean | null;
	/** An HTTP callback URL. A POST request to this URL (with an optional JSON body) will complete the waitpoint without needing an API key. */
	url?: string | null;
};

export type TriggerDevCreateWebhookWaiterResponse = {
	/** The waiter's id, which is also its waitpoint id. Wait on it with `webhooks.waiter.wait()` or `wait.forToken()`. */
	id?: string | null;
	/** Only for a waiter created without `match`: the URL to give the provider as its per-request webhook. A delivery to it is verified with the endpoint's source and resumes only this waiter. */
	url?: string | null;
	/** When the waiter times out. */
	expiresAt?: string | null;
	/** `true` if an existing waiter was returned for the same `idempotencyKey`. */
	isCached?: boolean | null;
};

export type TriggerDevCreatedSessionResponseBody = TriggerDevSessionObject & {
	/** Friendly ID of the first run triggered alongside the session. */
	runId?: string | null;
	/** Session-scoped public access token carrying `read:sessions:{key}` and `write:sessions:{key}`. Default TTL is 1 hour. Safe to pass to frontend clients. */
	publicAccessToken?: string | null;
	/** `true` if an open session already existed for this `externalId` (idempotent upsert), `false` if newly created. */
	isCached?: boolean | null;
};

export type TriggerDevDashboardObject = {
	/** The dashboard id, starting with `dashboard_` */
	id?: string | null;
	title?: string | null;
	description?: string | null;
	revision?: TriggerDevDashboardRevision | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** Widgets in grid order, top to bottom then left to right. */
	widgets?: Array<{
		id?: string | null;
		title?: string | null;
		query?: string | null;
		display?: TriggerDevDashboardWidgetDisplay | null;
		fillGaps?: boolean | null;
		position?: TriggerDevDashboardWidgetPosition | null;
	}> | null;
};

/** The `revision` from the dashboard you last read. Send it to reject the write with a 409 if someone else changed the dashboard in the meantime. */
export type TriggerDevDashboardRevision = string;

/** How the widget renders its query results. */
export type TriggerDevDashboardWidgetDisplay =
	| {
			type?: string | null;
			prettyFormatting?: boolean | null;
			sorting?: Array<{
				id?: string | null;
				desc?: boolean | null;
			}> | null;
	  }
	| {
			type?: string | null;
			chartType?: string | null;
			xAxisColumn?: string | null;
			yAxisColumns?: Array<string> | null;
			groupByColumn?: string | null;
			stacked?: boolean | null;
			sortByColumn?: string | null;
			sortDirection?: string | null;
			aggregation?: string | null;
			seriesColors?: { [key: string]: string } | null;
	  }
	| {
			type?: string | null;
			column?: string | null;
			aggregation?: string | null;
			sortDirection?: string | null;
			abbreviate?: boolean | null;
			prefix?: string | null;
			suffix?: string | null;
	  }
	| {
			type?: string | null;
	  };

/** A position on the dashboard's 12-column grid. */
export type TriggerDevDashboardWidgetPosition = {
	x?: number | null;
	y?: number | null;
	w?: number | null;
	h?: number | null;
};

export type TriggerDevEnvVar = {
	name?: string | null;
	value?: string | null;
};

export type TriggerDevEnvVarValue = {
	/** The value to store. An empty string is valid and is stored as-is, not treated as a deletion. */
	value?: string | null;
};

export type TriggerDevErrorListItem = {
	/** The unique ID of the error group, prefixed with `error_` */
	id?: string | null;
	/** The raw fingerprint the error is grouped by */
	fingerprint?: string | null;
	/** The identifier of the task the error belongs to */
	taskIdentifier?: string | null;
	/** The error type or name (e.g. `TypeError`) */
	errorType?: string | null;
	/** The normalized error message */
	errorMessage?: string | null;
	status?: string | null;
	/** The number of occurrences within the requested time range */
	count?: number | null;
	/** When the error group was first seen (global) */
	firstSeen?: string | null;
	/** When the error group was last seen (global) */
	lastSeen?: string | null;
	resolvedAt?: string | null;
	ignoredUntil?: string | null;
};

export type TriggerDevErrorObject = {
	/** The unique ID of the error group, prefixed with `error_` */
	id?: string | null;
	/** The raw fingerprint the error is grouped by */
	fingerprint?: string | null;
	/** The identifier of the task the error belongs to */
	taskIdentifier?: string | null;
	/** The error type or name (e.g. `TypeError`) */
	errorType?: string | null;
	/** The normalized error message */
	errorMessage?: string | null;
	/** The total number of occurrences of this error group */
	count?: number | null;
	firstSeen?: string | null;
	lastSeen?: string | null;
	/** The most recent worker versions the error has occurred in (up to five) */
	affectedVersions?: Array<string> | null;
	status?: string | null;
	resolvedAt?: string | null;
	resolvedInVersion?: string | null;
	/** The ID of the user who resolved the error, when attributable */
	resolvedBy?: string | null;
	ignoredAt?: string | null;
	ignoredUntil?: string | null;
	ignoredReason?: string | null;
	ignoredByUserId?: string | null;
	ignoredUntilOccurrenceRate?: number | null;
	ignoredUntilTotalOccurrences?: number | null;
};

export type TriggerDevExecuteQueryResponse =
	| {
			format?: string | null;
			/** Array of result rows */
			results?: Array<Record<string, TriggerDevJsonValue>> | null;
	  }
	| {
			format?: string | null;
			/** CSV-formatted results */
			results?: string | null;
	  };

export type TriggerDevGetTimezonesResult = {
	timezones?: Array<string> | null;
};

export type TriggerDevListBulkActionsResult = {
	data?: Array<TriggerDevBulkActionObject> | null;
	pagination?: {
		/** Pass this cursor as `page[after]` to retrieve the next page. */
		next?: string | null;
		/** Pass this cursor as `page[before]` to retrieve the previous page. */
		previous?: string | null;
	} | null;
};

export type TriggerDevListEnvironmentVariablesResponse =
	Array<TriggerDevEnvVar>;

export type TriggerDevListErrorsResult = {
	data?: Array<TriggerDevErrorListItem> | null;
	pagination?: {
		/** The error ID to start the next page after. Pass it as `page[after]`. */
		next?: string | null;
		/** The error ID to start the previous page before. Pass it as `page[before]`. */
		previous?: string | null;
	} | null;
};

export type TriggerDevListQueuesResult = {
	/** An array of queue objects */
	data?: Array<TriggerDevQueueObject> | null;
	pagination?: {
		/** The current page number */
		currentPage?: number | null;
		/** The total number of pages */
		totalPages?: number | null;
		/** The total number of queues */
		count?: number | null;
	} | null;
};

export type TriggerDevListRunItem = {
	/** The unique ID of the run, prefixed with `run_` */
	id?: string | null;
	/** The status of the run */
	status?: string | null;
	/** The identifier of the task that was run */
	taskIdentifier?: string | null;
	/** The version of the worker that executed the run */
	version?: string | null;
	/** The environment of the run */
	env?: {
		/** The unique ID of the environment */
		id?: string | null;
		/** The name of the environment */
		name?: string | null;
		/** If this is a dev environment, the username of the user represented by this environment */
		user?: string | null;
	} | null;
	/** The idempotency key used to prevent creating duplicate runs, if provided */
	idempotencyKey?: string | null;
	/** Whether the run is a test run or not */
	isTest?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	/** The time the run started */
	startedAt?: string | null;
	/** The time the run finished */
	finishedAt?: string | null;
	/** If the run was triggered with a delay, this will be the time the run will be enqueued to execute */
	delayedUntil?: string | null;
	ttl?: TriggerDevTTL | null;
	/** If the run had a TTL and that time has passed, when the run "expired". */
	expiredAt?: string | null;
	/** Tags can be attached to a run to make it easy to find runs (in the dashboard or using SDK functions like `runs.list`) */
	tags?: Array<string> | null;
	/** The compute cost of the run (so far) in cents. This cost does not apply to DEV runs. */
	costInCents?: number | null;
	/** The invocation cost of the run in cents. This cost does not apply to DEV runs. */
	baseCostInCents?: number | null;
	/** The duration of compute (so far) in milliseconds. This does not include waits. */
	durationMs?: number | null;
};

export type TriggerDevListRunsResult = {
	data?: Array<TriggerDevListRunItem> | null;
	pagination?: {
		/** The run ID to start the next page after. This should be used as the `page[after]` parameter in the next request. */
		next?: string | null;
		/** The run ID to start the previous page before. This should be used as the `page[before]` parameter in the next request. */
		previous?: string | null;
	} | null;
	/** The filters the list was run with, including defaults the request didn't set. */
	appliedFilters?: {
		/** The creation-time window the list used. */
		createdAt?: {
			/** The period, when the list used one. */
			period?: string | null;
			/** The start of the window, when the request set `filter[createdAt][from]`. */
			from?: string | null;
			/** The end of the window, when the request set `filter[createdAt][to]`. */
			to?: string | null;
			/** True when the request set no period, from or to, so the default 7-day period applied. */
			isDefault?: boolean | null;
		} | null;
	} | null;
};

export type TriggerDevListSchedulesResult = {
	data?: Array<TriggerDevScheduleObject> | null;
	pagination?: {
		currentPage?: number | null;
		totalPages?: number | null;
		count?: number | null;
	} | null;
};

export type TriggerDevListSessionsResult = {
	data?: Array<TriggerDevSessionObject> | null;
	pagination?: {
		/** The session ID to start the next page after. Pass it as the `page[after]` parameter on the next request. */
		next?: string | null;
		/** The session ID to start the previous page before. Pass it as the `page[before]` parameter on the next request. */
		previous?: string | null;
	} | null;
};

export type TriggerDevListWaitpointTokensResult = {
	/** An array of waitpoint token objects. */
	data?: Array<TriggerDevWaitpointTokenObject> | null;
	pagination?: {
		/** Cursor for the next page. Pass as `page[after]` in the next request. */
		next?: string | null;
		/** Cursor for the previous page. Pass as `page[before]` in the next request. */
		previous?: string | null;
	} | null;
};

export type TriggerDevListWebhookDeliveriesResult = {
	data?: Array<TriggerDevWebhookDeliveryListItem> | null;
	pagination?: {
		/** Pass as `page[after]` to get the next, older page. */
		next?: string | null;
		/** Pass as `page[before]` to get the previous, newer page. */
		previous?: string | null;
	} | null;
};

export type TriggerDevListWebhookEndpointsResult = {
	data?: Array<TriggerDevWebhookEndpointObject> | null;
};

export type TriggerDevQueueObject = {
	/** The queue ID, e.g., `queue_1234` */
	id?: string | null;
	/** The queue name. For task queues, this is the task ID. For custom queues, this is the name you specified. */
	name?: string | null;
	/** The type of queue: - `task`: Created automatically for each task - `custom`: Created explicitly in your code using `queue()` */
	type?: string | null;
	/** Discriminates the shape: - `V1`: the queue carries its own `concurrencyLimit` (applied per key when runs pass a `concurrencyKey`, to the whole queue when they don't) and its `concurrency` override state - `V2`: the queue is only the line runs wait in; concurrency is declared with the task… */
	version?: string | null;
	/** The number of runs currently executing */
	running?: number | null;
	/** The number of runs currently queued */
	queued?: number | null;
	/** Whether the queue is paused. When paused, no new runs will start. */
	paused?: boolean | null;
	/** The queue's own concurrency limit. Meaningful on V1 queues; always null on V2 queues. */
	concurrencyLimit?: number | null;
	/** Detailed concurrency information. V1 queues only. */
	concurrency?: {
		/** The effective/current concurrency limit */
		current?: number | null;
		/** The base concurrency limit defined in code */
		base?: number | null;
		/** The override concurrency limit (if set) */
		override?: number | null;
		/** When the concurrency limit was overridden */
		overriddenAt?: string | null;
		/** Who overrode the concurrency limit (null if via API) */
		overriddenBy?: string | null;
	} | null;
};

export type TriggerDevReplayWebhookDeliveryResponse = {
	/** The new delivery. Retrieve it once it's processed to see the runs it started. */
	deliveryId?: string | null;
	/** The delivery that was replayed. */
	replayedFrom?: string | null;
};

export type TriggerDevRetrieveRunResponse = TriggerDevCommonRunObject & {
	/** The payload that was sent to the task. Will be omitted if the request was made with a Public API key */
	payload?: Record<string, TriggerDevJsonValue> | null;
	/** The presigned URL to download the payload. Will only be included if the payload is too large to be included in the response. Expires in 5 minutes. */
	payloadPresignedUrl?: string | null;
	/** The output of the run. Will be omitted if the request was made with a Public API key */
	output?: Record<string, TriggerDevJsonValue> | null;
	/** The presigned URL to download the output. Will only be included if the output is too large to be included in the response. Expires in 5 minutes. */
	outputPresignedUrl?: string | null;
	relatedRuns?: {
		/** The root run of the run hierarchy. Will be omitted if the run is the root run */
		root?: TriggerDevCommonRunObject | null;
		/** The parent run of the run. Will be omitted if the run is the root run */
		parent?: TriggerDevCommonRunObject | null;
		/** The immediate children of the run. Will be omitted if the run has no children */
		children?: Array<TriggerDevCommonRunObject> | null;
	} | null;
	/** The schedule that triggered the run. Will be omitted if the run was not triggered by a schedule */
	schedule?: {
		/** The unique ID of the schedule, prefixed with `sched_` */
		id?: string | null;
		/** The external ID of the schedule. Can be anything that is useful to you (e.g., user ID, org ID, etc.) */
		externalId?: string | null;
		/** The deduplication key used to prevent creating duplicate schedules */
		deduplicationKey?: string | null;
		generator?: {
			type?: string | null;
			/** The cron expression used to generate the schedule */
			expression?: string | null;
			/** The description of the generator in plain english */
			description?: string | null;
		} | null;
	} | null;
	attempts?: Array<{
		/** The unique ID of the attempt, prefixed with `attempt_` */
		id?: string | null;
		status?: string | null;
		error?: TriggerDevSerializedError | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		startedAt?: string | null;
		completedAt?: string | null;
	}> | null;
};

export type TriggerDevRotateWebhookEndpointSecretResponse = {
	/** The endpoint's `wh_` id. */
	id?: string | null;
	secretSet?: boolean | null;
	/** The new signing secret. It is returned only in this response and can't be read again. */
	secret?: string | null;
	/** When the replaced secret stops verifying deliveries. Absent when it was replaced immediately. */
	previousSecretExpiresAt?: string | null;
};

export type TriggerDevScheduleEnvironment = {
	id?: string | null;
	type?: string | null;
	userName?: string | null;
};

export type TriggerDevScheduleObject = {
	/** The unique ID of the schedule, prefixed with 'sched_' */
	id?: string | null;
	/** The id of the scheduled task that will be triggered by this schedule */
	task?: string | null;
	/** The type of schedule, `DECLARATIVE` or `IMPERATIVE`. Declarative schedules are declared in your code by setting the `cron` property on a `schedules.task`. Imperative schedules are created in the dashboard or by using the imperative SDK functions like `schedules.create()`. */
	type?: string | null;
	/** Whether the schedule is active or not */
	active?: boolean | null;
	/** The deduplication key used to prevent creating duplicate schedules */
	deduplicationKey?: string | null;
	/** The external ID of the schedule. Can be anything that is useful to you (e.g., user ID, org ID, etc.) */
	externalId?: string | null;
	generator?: {
		type?: string | null;
		/** The cron expression used to generate the schedule */
		expression?: string | null;
		/** The description of the generator in plain english */
		description?: string | null;
	} | null;
	/** Defaults to UTC. In IANA format, if set then it will trigger at the CRON frequency in that timezone and respect daylight savings time. */
	timezone?: string | null;
	/** The next time the schedule will run */
	nextRun?: string | null;
	environments?: Array<TriggerDevScheduleEnvironment> | null;
};

export type TriggerDevSerializedError = {
	message?: string | null;
	name?: string | null;
	stackTrace?: string | null;
};

/** A session row. */
export type TriggerDevSessionObject = {
	/** The session's friendly ID, prefixed with `session_`. */
	id?: string | null;
	/** Your stable identity for the session, if one was set. */
	externalId?: string | null;
	/** The session type discriminator. */
	type?: string | null;
	/** The task this session triggers runs against. */
	taskIdentifier?: string | null;
	triggerConfig?: TriggerDevSessionTriggerConfig | null;
	/** Friendly ID of the live run for this session, if any. Prefixed with `run_`. Omitted on list rows. */
	currentRunId?: string | null;
	/** Tags on the session row. */
	tags?: Array<string> | null;
	/** Arbitrary JSON metadata, or `null` if unset. */
	metadata?: Record<string, TriggerDevJsonValue> | null;
	/** When the session was closed, or `null` if open. */
	closedAt?: string | null;
	/** The optional reason recorded when the session was closed. */
	closedReason?: string | null;
	/** The session's retention deadline, or `null` if none. */
	expiresAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Trigger options applied to every run a session schedules. `basePayload` is the wire payload merged into each run; the remaining fields map onto the standard trigger options. */
export type TriggerDevSessionTriggerConfig = {
	/** Base payload passed to every run this session triggers. For `chat.agent` this carries `{ chatId, ...clientData }`. */
	basePayload?: Record<string, TriggerDevJsonValue> | null;
	/** Machine preset for each run, e.g. `small-1x`. */
	machine?: string | null;
	/** Queue to schedule runs on. */
	queue?: string | null;
	/** Tags applied to every run this session triggers. */
	tags?: Array<string> | null;
	/** Maximum retry attempts per run. */
	maxAttempts?: number | null;
	/** Per-run wall-clock cap in seconds. */
	maxDuration?: number | null;
	/** Pin every run to a specific worker version. */
	lockToVersion?: string | null;
	/** Region to schedule runs in. */
	region?: string | null;
	/** Idle timeout surfaced to `chat.agent` via the wire payload. */
	idleTimeoutInSeconds?: number | null;
};

export type TriggerDevSetWebhookEndpointSecretResponse = {
	/** The endpoint's `wh_` id. */
	id?: string | null;
	secretSet?: boolean | null;
	/** When the replaced secret stops verifying deliveries. Absent when it was replaced immediately. */
	previousSecretExpiresAt?: string | null;
};

export type TriggerDevSkewProtectionThreshold = {
	version?: string | null;
	/** The ID of the deployment with this version. */
	deploymentId?: string | null;
	setAt?: string | null;
	setBy?: {
		/** `user` from the dashboard, `api` through this API, `migrated` when Trigger.dev set it for you. */
		type?: string | null;
	} | null;
};

export type TriggerDevSkewProtectionThresholdState = {
	/** The current deployment's version, or null when nothing is current. */
	currentVersion?: string | null;
	/** The environment's skew protection threshold, or null when none is set. */
	threshold?: TriggerDevSkewProtectionThreshold | null;
	/** Each task's own skew protection threshold, by task id. Empty when no task has one. */
	tasks?: { [key: string]: TriggerDevSkewProtectionThreshold } | null;
};

export type TriggerDevSpanDetailedSummary = {
	/** The span ID. */
	id?: string | null;
	/** The parent span ID, if any. */
	parentId?: string | null;
	/** The run ID this span belongs to. */
	runId?: string | null;
	data?: {
		/** The span message. */
		message?: string | null;
		/** The task identifier, if applicable. */
		taskSlug?: string | null;
		/** The start time of the span. */
		startTime?: string | null;
		/** The duration of the span in nanoseconds. */
		duration?: number | null;
		isError?: boolean | null;
		isPartial?: boolean | null;
		isCancelled?: boolean | null;
		level?: string | null;
		attemptNumber?: number | null;
		/** Arbitrary OTel attributes attached to the span. */
		properties?: Record<string, TriggerDevJsonValue> | null;
		/** Span events (e.g. exceptions, cancellations) that occurred during this span. */
		events?: Array<{
			/** The event name (e.g. "exception", "cancellation", "attempt_failed"). */
			name?: string | null;
			/** The time the event occurred. */
			time?: string | null;
			/** Event-specific properties. */
			properties?: Record<string, TriggerDevJsonValue> | null;
		}> | null;
	} | null;
	/** Nested child spans. Each child has the same structure as the parent span. */
	children?: Array<TriggerDevSpanDetailedSummary> | null;
};

export type TriggerDevSucceedResponse = {
	success?: boolean | null;
};

/** The time-to-live for this run. If the run is not executed within this time, it will be removed from the queue and never execute. You can use a string in this format: `1h`, `1m`, `1h42m` or a number of seconds (min. 1). */
export type TriggerDevTTL = string | number;

export type TriggerDevTriggerTaskResponse = {
	/** The ID of the run that was triggered. */
	id?: string | null;
};

export type TriggerDevWaitpointTokenObject = {
	/** The unique ID of the waitpoint token. */
	id?: string | null;
	/** An HTTP callback URL. A POST request to this URL (with an optional JSON body) will complete the waitpoint without needing an API key. */
	url?: string | null;
	/** The current status of the waitpoint token. */
	status?: string | null;
	/** The idempotency key used when creating the token, if any. */
	idempotencyKey?: string | null;
	/** When the idempotency key expires. */
	idempotencyKeyExpiresAt?: string | null;
	/** When the token will time out, if a timeout was set. */
	timeoutAt?: string | null;
	/** When the token was completed, if it has been completed. */
	completedAt?: string | null;
	/** The serialized output data passed when completing the token. Only present when `status` is `COMPLETED`. */
	output?: string | null;
	/** The content type of the output (e.g. `"application/json"`). */
	outputType?: string | null;
	/** Whether the output represents an error (e.g. a timeout). */
	outputIsError?: boolean | null;
	/** Tags attached to the waitpoint. */
	tags?: Array<string> | null;
	/** When the waitpoint token was created. */
	createdAt?: string | null;
};

export type TriggerDevWebhookDeliveryListItem = {
	/** The delivery's id. */
	id?: string | null;
	/** The endpoint the delivery arrived on, or `null` if it has since been removed. */
	endpoint?: {
		id?: string | null;
		declaredId?: string | null;
	} | null;
	status?: TriggerDevWebhookDeliveryStatus | null;
	/** The provider's id for the delivery, such as a Stripe event id or GitHub's `X-GitHub-Delivery` header. */
	externalDeliveryId?: string | null;
	/** Whether the request carried an `x-trigger-test` header, as test sends from the dashboard do. */
	isTest?: boolean | null;
	createdAt?: string | null;
	processedAt?: string | null;
};

export type TriggerDevWebhookDeliveryObject =
	TriggerDevWebhookDeliveryListItem & {
		/** The key the delivery was deduplicated on. */
		idempotencyKey?: string | null;
		/** The verified event body, capped in size. */
		event?: TriggerDevJsonValue | null;
		/** The request headers, with credentials such as signatures removed. */
		headers?: { [key: string]: string } | null;
		/** A hash of the raw request body. */
		rawBodyHash?: string | null;
		/** For a `failed` delivery, the error and the subscriber it came from. */
		error?: string | null;
		/** For a `filtered` delivery, why no subscriber took it. */
		filterReason?: string | null;
		/** One entry per subscriber, plus a `waiter` entry when the delivery matched waiting runs. */
		targets?: Array<TriggerDevWebhookDeliveryTarget> | null;
		updatedAt?: string | null;
	};

/** `pending` is waiting to be routed (including after a retryable error), `processing` is being routed, `succeeded` reached at least one subscriber or waiting run with nothing failed, `failed` means a subscriber failed after its retries, `filtered` means no subscriber's filter took it, and… */
export type TriggerDevWebhookDeliveryStatus = string;

export type TriggerDevWebhookDeliveryTarget = {
	/** The subscriber id, or `waiters` for the waiting-runs summary. */
	id?: string | null;
	type?: string | null;
	status?: string | null;
	/** For a `filtered` target, the filter clause that failed and the value it saw. */
	reason?: string | null;
	error?: string | null;
	/** The run the subscriber started. */
	runId?: string | null;
	/** The session the event was routed into, for a `session` subscriber. */
	sessionId?: string | null;
	/** For the `waiter` summary, how many waiting runs matched, were resumed, and failed to resume. */
	waiters?: {
		matched?: number | null;
		resumed?: number | null;
		failed?: number | null;
	} | null;
};

export type TriggerDevWebhookEndpointDetailObject =
	TriggerDevWebhookEndpointObject & {
		/** The tasks and agents that receive the endpoint's deliveries. */
		subscribers?: Array<{
			/** The subscriber id, used as `targetId` when replaying: a `webhook()` task's id, or `agentId:eventId` for an agent's `chat.event` or channel. */
			id?: string | null;
			/** `task` triggers a run. `session` routes the event into an agent's session. */
			type?: string | null;
			/** The subscribing task, or the agent for a `session` subscriber. */
			taskId?: string | null;
			/** The filter that decides which events the subscriber takes. `null` takes every event. */
			filter?: string | null;
		}> | null;
		/** Instructions for an AI coding agent to register the endpoint with its provider and set up the signing secret. */
		setupPrompt?: string | null;
	};

export type TriggerDevWebhookEndpointObject = {
	/** The endpoint's id. */
	id?: string | null;
	/** The `id` the endpoint is declared with in code (`webhooks.endpoint.define({ id })`). */
	declaredId?: string | null;
	/** The provider source that verifies and types the endpoint's events. */
	source?: string | null;
	/** `active` accepts deliveries. `inactive` was disabled, or is no longer in the current deployment, and its URL responds with `404`. */
	status?: string | null;
	/** Who supplies the signing secret: `provider` issues it (store it with the set secret endpoint), `integrator` means you choose it (generate one), and `either` accepts both. */
	secretProvisioning?: string | null;
	/** Whether a signing secret or public key is set. Every delivery is rejected until it is. */
	secretSet?: boolean | null;
	/** Reserved for dynamic endpoints. `null` for a declared endpoint. */
	tenantId?: string | null;
	/** Reserved for dynamic endpoints. `null` for a declared endpoint. */
	externalRef?: string | null;
	/** The webhook URL to register with the provider. */
	url?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type TriggerDevOperationInputs = {
	'batches.getBatch': {
		/** The ID of the batch, starts with `batch_`. */
		batchId: string;
	};
	'batches.getBatchResults': {
		/** The ID of the batch, starts with `batch_`. */
		batchId: string;
	};
	'bulkActions.abortBulkAction': {
		/** The ID of a bulk action, starts with `bulk_`. */
		bulkActionId: string;
	};
	'bulkActions.createBulkAction': {
		action: 'cancel' | 'replay';
		filter?: TriggerDevBulkActionFilterInput;
		name?: string;
		runIds?: Array<string>;
		/** Region identifier to replay runs in. When omitted, each replay keeps the original run's region. */
		targetRegion?: string;
	};
	'bulkActions.getBulkAction': {
		/** The ID of a bulk action, starts with `bulk_`. */
		bulkActionId: string;
	};
	'bulkActions.listBulkActions': {
		/** Use this parameter to paginate bulk actions. Pass `page[after]` or `page[before]` using the cursor returned in the previous response. */
		page?: {
			/** Number of bulk actions per page. Maximum is 100. */
			size?: number;
			/** The cursor to start the page after. */
			after?: string;
			/** The cursor to start the page before. */
			before?: string;
		};
	};
	'concurrencyLimits.getConcurrencyLimit': {
		/** The limit's name, as declared with `concurrencyLimit()` */
		name: string;
		/** Return the view for this concurrencyKey instead of the limit itself. */
		concurrencyKey?: string;
	};
	'concurrencyLimits.listConcurrencyLimits': {
		page?: number;
		perPage?: number;
	};
	'concurrencyLimits.overrideConcurrencyLimit': {
		/** The limit's name */
		name: string;
		perKey?: number;
		/** Caps every run holding this limit, keys or not. May not exceed the environment concurrency limit. */
		total?: number;
		/** The concurrencyKey whose cap is overridden. */
		concurrencyKey?: string;
		/** How long the override lasts, as a duration such as "7d" or a number of seconds. Default 7 days, maximum 30 days. */
		ttl?: string | number;
	};
	'concurrencyLimits.pauseConcurrencyLimit': {
		/** The limit's name */
		name: string;
		/** Whether to pause or resume the limit */
		action: 'pause' | 'resume';
	};
	'concurrencyLimits.resetConcurrencyLimit': {
		/** The limit's name */
		name: string;
		/** Clear the per-key override for this concurrencyKey only. */
		concurrencyKey?: string;
	};
	'dashboardWidgets.add': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
		/** Omit to generate one. Letters, numbers, `_` and `-`, unique within the dashboard. */
		id?: string;
		title: string;
		/** A TRQL query. Required unless the display type is `title`. */
		query?: string;
		display: TriggerDevDashboardWidgetDisplayInput;
		/** Fill empty time buckets, carrying gauges forward and zero-filling counters. */
		fillGaps?: boolean;
		position?: TriggerDevDashboardWidgetPositionInput;
		revision?: TriggerDevDashboardRevisionInput;
	};
	'dashboardWidgets.delete': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
		/** The widget id */
		widgetId: string;
		/** The revision you last read. The delete fails with a 409 if the dashboard changed since. */
		revision?: string;
	};
	'dashboardWidgets.update': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
		/** The widget id */
		widgetId: string;
		title?: string;
		query?: string;
		display?: TriggerDevDashboardWidgetDisplayInput;
		fillGaps?: boolean;
		position?: TriggerDevDashboardWidgetPositionInput;
		revision?: TriggerDevDashboardRevisionInput;
	};
	'dashboards.create': {
		title: string;
		description?: string;
		/** Widgets without a position are stacked full width below the positioned ones, in order. */
		widgets?: Array<TriggerDevDashboardWidgetInputInput>;
	};
	'dashboards.delete': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
	};
	'dashboards.get': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
	};
	'dashboards.list': Record<string, never>;
	'dashboards.replace': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
		title?: string;
		description?: string;
		widgets: Array<TriggerDevDashboardWidgetInputInput>;
		revision?: TriggerDevDashboardRevisionInput;
	};
	'dashboards.update': {
		/** The custom dashboard id, starting with `dashboard_` */
		dashboardId: string;
		title?: string;
		description?: string;
		revision?: TriggerDevDashboardRevisionInput;
	};
	'deployments.clearSkewThreshold': {
		/** A task id. Clears that task's own threshold and leaves the environment's. Leave it out to clear the environment's threshold and leave each task's. */
		task?: string;
	};
	'deployments.get': {
		/** The deployment ID. */
		deploymentId: string;
	};
	'deployments.getLatest': Record<string, never>;
	'deployments.getSkewThreshold': Record<string, never>;
	'deployments.list': {
		/** The deployment ID to start the search from, to get the next page. */
		'page[after]'?: string;
		/** The number of deployments to return (default 20, min 5, max 100). */
		'page[size]'?: number;
		/** Filter deployments by status. */
		status?:
			| 'PENDING'
			| 'BUILDING'
			| 'DEPLOYING'
			| 'DEPLOYED'
			| 'FAILED'
			| 'CANCELED'
			| 'TIMED_OUT';
		/** Filter deployments created within this period (e.g. 1d, 7d, 3h). */
		period?: string;
		/** Filter deployments created on or after this date (ISO 8601). */
		from?: string;
		/** Filter deployments created on or before this date (ISO 8601). Only applied when `from` is also provided. */
		to?: string;
	};
	'deployments.promote': {
		/** The deployment version to promote (e.g., "20250228.1"). */
		version: string;
	};
	'deployments.setSkewThreshold': {
		/** A deployed version in this environment, at or below the current deployment (e.g. "20261109.22"). */
		version: string;
		/** A task id. The threshold then covers only that task's sessions, and the task must exist in the current deployment. Leave it out to cover every session in the environment. */
		task?: string;
	};
	'envVars.create': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** The environment of the project to list variables for. */
		env: 'dev' | 'staging' | 'prod';
		name: string;
		value: string;
	};
	'envVars.delete': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** The environment of the project to list variables for. */
		env: 'dev' | 'staging' | 'prod';
		/** The name of the environment variable. */
		name: string;
	};
	'envVars.get': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** The environment of the project to list variables for. */
		env: 'dev' | 'staging' | 'prod';
		/** The name of the environment variable. */
		name: string;
	};
	'envVars.import': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** The environment of the project to list variables for. */
		env: 'dev' | 'staging' | 'prod';
		variables: Array<TriggerDevEnvVarInput>;
		/** Whether to override existing variables or not */
		override?: boolean;
	};
	'envVars.list': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** The environment of the project to list variables for. */
		env: 'dev' | 'staging' | 'prod';
	};
	'envVars.update': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** The environment of the project to list variables for. */
		env: 'dev' | 'staging' | 'prod';
		/** The name of the environment variable. */
		name: string;
		/** The value to store. An empty string is valid and is stored as-is, not treated as a deletion. */
		value: string;
	};
	'errors.get': {
		/** The ID of an error group, starts with `error_`. */
		errorId: string;
	};
	'errors.ignore': {
		/** The ID of an error group, starts with `error_`. */
		errorId: string;
		/** How long to ignore the error for, in milliseconds. */
		duration?: number;
		/** Re-surface the error if its occurrence rate exceeds this many occurrences per minute. */
		occurrenceRate?: number;
		/** Re-surface the error once it accrues this many new occurrences after being ignored. */
		totalOccurrences?: number;
		/** An optional human-readable reason for ignoring the error. */
		reason?: string;
	};
	'errors.list': {
		/** Paginate the results. Specify the number of errors per page, and the ID of the error to start the page after or before. For object fields like `page`, use the "form" encoding style. For example, to get the next page, use `page[after]=error_1234`. */
		page?: {
			/** Number of errors per page. Maximum is 100. */
			size?: number;
			/** The ID of the error to start the page after. Sets the pagination direction to forward. */
			after?: string;
			/** The ID of the error to start the page before. Sets the pagination direction to backward. */
			before?: string;
		};
		/** Filter the error groups. Filter by task identifier, version, status, search text, and time range. For array fields, provide multiple values as a comma-separated list. For example, to get unresolved and ignored errors, use `filter[status]=unresolved,ignored`. For the time range, use… */
		filter?: TriggerDevErrorsFilterInput;
	};
	'errors.resolve': {
		/** The ID of an error group, starts with `error_`. */
		errorId: string;
		/** The worker version the error was resolved in. */
		resolvedInVersion?: string;
	};
	'errors.unresolve': {
		/** The ID of an error group, starts with `error_`. */
		errorId: string;
	};
	'queries.execute': {
		/** The TRQL query to execute */
		query: string;
		/** The scope of data to query. With an API key, every scope reads the key's own environment. Project and organization wide queries are available on the dashboard's Query page. */
		scope?: 'environment' | 'project' | 'organization';
		/** Time period shorthand (e.g., "7d", "30d", "1h"). Cannot be used with from/to. */
		period?: string | null;
		/** Start of time range as ISO 8601 timestamp. Must be used with 'to'. */
		from?: string | null;
		/** End of time range as ISO 8601 timestamp. Must be used with 'from'. */
		to?: string | null;
		/** Response format - "json" returns structured data (default), "csv" returns CSV string */
		format?: 'json' | 'csv';
	};
	'queries.getSchema': Record<string, never>;
	'queues.get': {
		/** The queue ID (e.g., `queue_1234`), or the name of the queue when using the `type` query parameter. */
		queueParam: string;
		/** How to interpret the `queueParam` path parameter: - `id`: Treat as a queue ID (default) - `task`: Treat as a task ID to get the task's default queue - `custom`: Treat as a custom queue name */
		type?: 'id' | 'task' | 'custom';
	};
	'queues.list': {
		/** Page number of the queue listing (1-based) */
		page?: number;
		/** Number of queues per page */
		perPage?: number;
	};
	'queues.overrideConcurrency': {
		/** The queue ID (e.g., `queue_1234`), or the name of the queue when using the `type` body parameter. */
		queueParam: string;
		/** How to interpret the `queueParam` path parameter: - `id`: Treat as a queue ID (default) - `task`: Treat as a task ID to get the task's default queue - `custom`: Treat as a custom queue name */
		type?: 'id' | 'task' | 'custom';
		/** The new concurrency limit to set for the queue. It may not exceed your environment's maximum concurrency limit: a higher value is rejected with a 400, not capped to the maximum. */
		concurrencyLimit: number;
	};
	'queues.pause': {
		/** The queue ID (e.g., `queue_1234`), or the name of the queue when using the `type` body parameter. */
		queueParam: string;
		/** How to interpret the `queueParam` path parameter: - `id`: Treat as a queue ID (default) - `task`: Treat as a task ID to get the task's default queue - `custom`: Treat as a custom queue name */
		type?: 'id' | 'task' | 'custom';
		/** Whether to pause or resume the queue */
		action: 'pause' | 'resume';
	};
	'queues.resetConcurrency': {
		/** The queue ID (e.g., `queue_1234`), or the name of the queue when using the `type` body parameter. */
		queueParam: string;
		/** How to interpret the `queueParam` path parameter: - `id`: Treat as a queue ID (default) - `task`: Treat as a task ID to get the task's default queue - `custom`: Treat as a custom queue name */
		type?: 'id' | 'task' | 'custom';
	};
	'runs.addTags': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
		tags: TriggerDevRunTagsInput;
	};
	'runs.cancel': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
	};
	'runs.get': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
	};
	'runs.getEvents': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
	};
	'runs.getResult': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
	};
	'runs.getTrace': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
		/** Turns on paging. Spans per page; values are clamped to 1,000–10,000. Defaults to 10,000 when only `page[after]` is sent. */
		'page[size]'?: number;
		/** Turns on paging. The `pagination.next` cursor from the previous page, passed back unchanged. Omit it for the first page. */
		'page[after]'?: string;
	};
	'runs.list': {
		/** Use this parameter to paginate the results. You can specify the number of runs per page, and the ID of the run to start the page after or before. For object fields like `page`, you should use the "form" encoding style. For example, to get the next page of runs, you can use `page[after]=run_1234`. */
		page?: {
			/** Number of runs per page. Maximum is 100. */
			size?: number;
			/** The ID of the run to start the page after. This will set the direction of the pagination to forward. */
			after?: string;
			/** The ID of the run to start the page before. This will set the direction of the pagination to backward. */
			before?: string;
		};
		/** Use this parameter to filter the runs. You can filter by created at, status, task identifier, and version. For array fields, you can provide multiple values to filter by using a comma-separated list. For example, to get QUEUED and EXECUTING runs, you can use `filter[status]=QUEUED,EXECUTING`.… */
		filter?: TriggerDevCommonRunsFilterInput;
	};
	'runs.listByProject': {
		/** The external ref of the project. You can find this in the project settings. Starts with `proj_`. */
		projectRef: string;
		/** Use this parameter to paginate the results. You can specify the number of runs per page, and the ID of the run to start the page after or before. For object fields like `page`, you should use the "form" encoding style. For example, to get the next page of runs, you can use `page[after]=run_1234`. */
		page?: {
			/** Number of runs per page. Maximum is 100. */
			size?: number;
			/** The ID of the run to start the page after. This will set the direction of the pagination to forward. */
			after?: string;
			/** The ID of the run to start the page before. This will set the direction of the pagination to backward. */
			before?: string;
		};
		/** Use this parameter to filter the runs. You can filter by created at, environment, status, task identifier, and version. For array fields, you can provide multiple values to filter by using a comma-separated list. For example, to get QUEUED and EXECUTING runs, you can use… */
		filter?: TriggerDevCommonRunsFilterInput & TriggerDevEnvFilterInput;
	};
	'runs.replay': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
		/** The payload for the new run. Omit it to reuse the original run's payload. */
		payload?: TriggerDevJsonValue;
		/** How `payload` is encoded. Defaults to `application/json`. With `application/super+json`, `payload` must be a SuperJSON string, which keeps types like `Date` and `BigInt`. The SDK sends this automatically. */
		payloadType?: 'application/json' | 'application/super+json';
		/** Metadata for the new run. Omit it to reuse the original run's metadata. */
		metadata?: Record<string, TriggerDevJsonValue>;
		/** Tags for the new run. Replaces the original run's tags. */
		tags?: TriggerDevRunTagsInput;
		/** The name of an existing queue in the environment to run on. */
		queue?: string;
		/** The concurrency key for the new run. */
		concurrencyKey?: string;
		/** The machine preset for the new run. */
		machine?:
			| 'micro'
			| 'small-1x'
			| 'small-2x'
			| 'medium-1x'
			| 'medium-2x'
			| 'large-1x'
			| 'large-2x';
		/** Lock the new run to this deployed version, for example `20250101.1`. Defaults to the current version. */
		version?: string;
		/** The region to run in. Defaults to the original run's region. */
		region?: string;
		/** Delay the new run, as a duration (`1h30m`) or an ISO 8601 date. */
		delay?: string;
		/** How long the new run can stay queued before it expires, as a duration string (`10m`) or a number of seconds. */
		ttl?: string | number;
		/** An idempotency key for the new run. A repeated request with the same key returns the same run. */
		idempotencyKey?: string;
		/** How long the idempotency key is valid, as a duration (`1h`). */
		idempotencyKeyTTL?: string;
		/** The maximum number of attempts for the new run. */
		maxAttempts?: number;
		/** The maximum duration of the new run in seconds. */
		maxDuration?: number;
		/** Priority offset in seconds. Higher values are dequeued sooner. */
		priority?: number;
	};
	'runs.reschedule': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
		delay?: string;
	};
	'runs.updateMetadata': {
		/** The ID of an run, starts with `run_`. The run ID will be returned when you trigger a run on a task. */
		runId: string;
		/** The new metadata to set on the run. */
		metadata?: Record<string, TriggerDevJsonValue>;
	};
	'schedules.activate': {
		/** The ID of the schedule. */
		schedule_id: string;
	};
	'schedules.create': {
		task: string;
		cron: string;
		deduplicationKey: string;
		externalId?: string;
		/** Defaults to "UTC". In IANA format ("America/New_York"). If set then it will trigger at the CRON frequency in that timezone and respect daylight savings time. */
		timezone?: string;
	};
	'schedules.deactivate': {
		/** The ID of the schedule. */
		schedule_id: string;
	};
	'schedules.delete': {
		/** The ID of the schedule. */
		schedule_id: string;
	};
	'schedules.get': {
		/** The ID of the schedule. */
		schedule_id: string;
	};
	'schedules.list': {
		/** Page number of the schedule listing */
		page?: number;
		/** Number of schedules per page */
		perPage?: number;
	};
	'schedules.listTimezones': {
		/** Defaults to false. Whether to include UTC in the results or not. */
		excludeUtc?: boolean;
	};
	'schedules.update': {
		/** The ID of the schedule. */
		schedule_id: string;
		task: string;
		cron: string;
		externalId?: string;
		/** Defaults to "UTC". In IANA format ("America/New_York"). If set then it will trigger at the CRON frequency in that timezone and respect daylight savings time. */
		timezone?: string;
	};
	'sessions.close': {
		/** The session's friendly ID (`session_…`) or your `externalId`. The server disambiguates by the `session_` prefix. */
		session: string;
		/** Optional reason recorded on the session row. */
		reason?: string;
	};
	'sessions.create': {
		/** Free-form discriminator for the session, e.g. `chat.agent`. Not validated against an enum. */
		type: string;
		/** The task this session triggers runs against. */
		taskIdentifier: string;
		triggerConfig: TriggerDevSessionTriggerConfigInput;
		/** Your stable identity for the session, unique per environment. Cannot start with the reserved `session_` prefix. Reusing an `externalId` makes create idempotent; reusing one whose session is closed or expired returns `409`. */
		externalId?: string;
		/** Up to 10 tags on the session row, for dashboard filtering. */
		tags?: Array<string>;
		/** Arbitrary JSON metadata. */
		metadata?: Record<string, TriggerDevJsonValue>;
		/** Absolute expiry timestamp for retention. */
		expiresAt?: string;
	};
	'sessions.get': {
		/** The session's friendly ID (`session_…`) or your `externalId`. The server disambiguates by the `session_` prefix. */
		session: string;
	};
	'sessions.list': {
		/** Paginate the results. Specify the number of sessions per page, and the ID of the session to start the page after or before. For object fields like `page`, use the "form" encoding style. For example, to get the next page, use `page[after]=session_1234`. */
		page?: {
			/** Number of sessions per page. Maximum is 100. */
			size?: number;
			/** The ID of the session to start the page after. Sets the pagination direction to forward. */
			after?: string;
			/** The ID of the session to start the page before. Sets the pagination direction to backward. */
			before?: string;
		};
		/** Use this parameter to filter the sessions. You can filter by type, tags, task identifier, external id, status, and created at. For array fields, you can provide multiple values to filter by using a comma-separated list. For example, to get ACTIVE and CLOSED sessions, you can use… */
		filter?: TriggerDevSessionsFilterInput;
	};
	'sessions.update': {
		/** The session's friendly ID (`session_…`) or your `externalId`. The server disambiguates by the `session_` prefix. */
		session: string;
		/** Replaces the tags on the session row. */
		tags?: Array<string>;
		/** Replaces the metadata. Pass `null` to clear it. */
		metadata?: Record<string, TriggerDevJsonValue> | null;
		/** Read-only after create: cannot be changed or cleared. Sending a value different from the current one (including `null` when one is set) returns `422`; sending the same value is idempotent. */
		externalId?: string | null;
	};
	'tasks.trigger': {
		/** The id of a task. If the id contains characters that are reserved in a URL path, such as a slash (`/`), percent-encode it when building the request path (e.g. `types/zod` becomes `types%2Fzod`). */
		taskIdentifier: string;
		/** The payload can include any valid JSON */
		payload?: TriggerDevJsonValue;
		/** The context can include any valid JSON */
		context?: TriggerDevJsonValue;
		options?: {
			queue?: TriggerDevQueueOptionsInput;
			/** Scope the concurrency limit to a specific key. */
			concurrencyKey?: string;
			/** An optional property that specifies the idempotency key used to prevent creating duplicate runs. If you provide an existing idempotency key, we will return the existing run ID. */
			idempotencyKey?: string;
			ttl?: TriggerDevTTLInput;
			delay?: TriggerDevDelayInput;
			/** Tags to attach to the run. Tags can be used to filter runs in the dashboard and using the SDK. You can set up to 10 tags per run, each must be less than 128 characters. We recommend prefixing tags with a namespace using an underscore or colon, like `user_1234567` or `org:9876543`. Stripe uses… */
			tags?: TriggerDevRunTagsInput;
			/** The machine preset to use for this run. This will override the task's machine preset and any defaults. */
			machine?:
				| 'micro'
				| 'small-1x'
				| 'small-2x'
				| 'medium-1x'
				| 'medium-2x'
				| 'large-1x'
				| 'large-2x';
		};
	};
	'tasks.triggerBatch': {
		/** An array of payloads to trigger the task with */
		items: Array<TriggerDevBatchTriggerTaskRequestBodyItemInput>;
	};
	'tasks.triggerBatchForTask': {
		/** The id of a task. If the id contains characters that are reserved in a URL path, such as a slash (`/`), percent-encode it when building the request path (e.g. `types/zod` becomes `types%2Fzod`). */
		taskIdentifier: string;
		/** An array of payloads to trigger the task with (max 1,000 items). */
		items: Array<TriggerDevTriggerTaskRequestBodyInput>;
	};
	'waitpoints.complete': {
		/** The ID of the waitpoint token to complete. */
		waitpointId: string;
		/** Any JSON-serializable value to pass back to the run waiting on this token. The data will be returned from `wait.forToken()` as the result payload. */
		data?: TriggerDevJsonValue;
	};
	'waitpoints.create': {
		/** An optional idempotency key. If you pass the same key twice before it expires, you will receive the original token back. The returned token may already be completed, in which case `wait.forToken()` will continue immediately. */
		idempotencyKey?: string;
		/** How long the idempotency key is valid, after which passing the same key creates a new waitpoint. Accepts durations like "30s", "1m", "2h", "3d". */
		idempotencyKeyTTL?: string;
		/** How long to wait before the token times out. When a run is waiting for a timed-out token, `wait.forToken()` returns with `ok: false`. Accepts an ISO 8601 date string or duration shorthand like "30s", "1m", "2h", "3d", "4w". */
		timeout?: string;
		/** Tags to attach to the waitpoint. You can set up to 10 tags, each under 128 characters. We recommend namespacing tags with a prefix like `user:1234567` or `org_9876543`. */
		tags?: string | Array<string>;
	};
	'waitpoints.get': {
		/** The ID of the waitpoint token. */
		waitpointId: string;
	};
	'waitpoints.list': {
		/** Number of tokens to return per page (1–100). */
		'page[size]'?: number;
		/** Return tokens after this cursor (from `pagination.next` in a previous response). */
		'page[after]'?: string;
		/** Return tokens before this cursor (from `pagination.previous` in a previous response). */
		'page[before]'?: string;
		/** Comma-separated list of statuses to filter by. Allowed values: `WAITING`, `COMPLETED`, `TIMED_OUT`. */
		'filter[status]'?: string;
		/** Filter by idempotency key. */
		'filter[idempotencyKey]'?: string;
		/** Comma-separated list of tags to filter by. */
		'filter[tags]'?: string;
		/** Shorthand time period to filter by creation date (e.g. `1h`, `24h`, `7d`). Cannot be combined with `filter[createdAt][from]` or `filter[createdAt][to]`. */
		'filter[createdAt][period]'?: string;
		/** Filter tokens created at or after this ISO 8601 timestamp. */
		'filter[createdAt][from]'?: string;
		/** Filter tokens created at or before this ISO 8601 timestamp. */
		'filter[createdAt][to]'?: string;
	};
	'webhookDeliveries.get': {
		/** The delivery's id, starts with `whd_`. */
		deliveryId: string;
	};
	'webhookDeliveries.list': {
		/** Number of deliveries to return per page (1 to 100). */
		'page[size]'?: number;
		/** Return older deliveries, after this cursor (from `pagination.next` in a previous response). */
		'page[after]'?: string;
		/** Return newer deliveries, before this cursor (from `pagination.previous` in a previous response). */
		'page[before]'?: string;
		/** Comma-separated endpoints, each a declared id or a `wh_` id. */
		'filter[endpoint]'?: string;
		/** Comma-separated statuses. Allowed values: `pending`, `processing`, `succeeded`, `failed`, `filtered`, `unmatched`. */
		'filter[status]'?: string;
		/** A duration back from now, such as `1h` or `7d`. */
		'filter[period]'?: string;
		/** Only deliveries created at or after this ISO 8601 timestamp. */
		'filter[from]'?: string;
		/** Only deliveries created at or before this ISO 8601 timestamp. */
		'filter[to]'?: string;
	};
	'webhookDeliveries.replay': {
		/** The delivery's id, starts with `whd_`. */
		deliveryId: string;
		/** The subscriber to replay to: a `webhook()` task's id, or `agentId:eventId` for an agent's `chat.event` or channel. Listed in the endpoint's `subscribers`. */
		targetId?: string;
	};
	'webhookEndpoints.disable': {
		/** The endpoint's declared id (the `id` passed to `webhooks.endpoint.define`) or its `wh_` id. A value starting with `wh_` is always a generated id, since declared ids can't start with `wh_`. A declared id names the endpoint's declared instance in the key's environment. */
		endpointId: string;
	};
	'webhookEndpoints.enable': {
		/** The endpoint's declared id (the `id` passed to `webhooks.endpoint.define`) or its `wh_` id. A value starting with `wh_` is always a generated id, since declared ids can't start with `wh_`. A declared id names the endpoint's declared instance in the key's environment. */
		endpointId: string;
	};
	'webhookEndpoints.get': {
		/** The endpoint's declared id (the `id` passed to `webhooks.endpoint.define`) or its `wh_` id. A value starting with `wh_` is always a generated id, since declared ids can't start with `wh_`. A declared id names the endpoint's declared instance in the key's environment. */
		endpointId: string;
	};
	'webhookEndpoints.list': {
		/** Comma-separated declared endpoint ids to return. */
		'filter[webhook]'?: string;
	};
	'webhookEndpoints.rotateSecret': {
		/** The endpoint's declared id (the `id` passed to `webhooks.endpoint.define`) or its `wh_` id. A value starting with `wh_` is always a generated id, since declared ids can't start with `wh_`. A declared id names the endpoint's declared instance in the key's environment. */
		endpointId: string;
		previousSecretTtlSeconds?: TriggerDevWebhookPreviousSecretTtlSecondsInput;
	};
	'webhookEndpoints.setSecret': {
		/** The endpoint's declared id (the `id` passed to `webhooks.endpoint.define`) or its `wh_` id. A value starting with `wh_` is always a generated id, since declared ids can't start with `wh_`. A declared id names the endpoint's declared instance in the key's environment. */
		endpointId: string;
		/** The signing secret or public key. Leading and trailing whitespace is trimmed. */
		secret: string;
		previousSecretTtlSeconds?: TriggerDevWebhookPreviousSecretTtlSecondsInput;
	};
	'webhookWaiters.cancel': {
		/** The waiter's id, which is also its waitpoint id. */
		waiterId: string;
	};
	'webhookWaiters.create': {
		/** The endpoint's declared id (the `id` passed to `webhooks.endpoint.define`) or its `wh_` id. A value starting with `wh_` is always a generated id, since declared ids can't start with `wh_`. A declared id names the endpoint's declared instance in the key's environment. */
		endpointId: string;
		/** Up to five paths, each mapped to the value it must equal. `event.*` reads the event body, `header.*` a request header (case-insensitive) and `webhook.*` the endpoint (`id`, `source`, `externalRef`, `tenantId` or `deliveryId`). Omit it to create a waiter with its own `url`. */
		match?: { [key: string]: string | number | boolean };
		/** A [filter](/webhooks/filters) the event must also pass, checked after `match`. */
		filter?: string;
		/** A duration such as `30m` or `1h`, or an ISO 8601 date. Defaults to 24 hours, up to 90 days. */
		timeout?: string;
		/** Up to 10 tags, added to the `webhook:<endpoint id>` tag every waiter gets. */
		tags?: string | Array<string>;
		/** A create with a key already used in the environment returns the original waiter with `isCached: true`, even if it has completed. */
		idempotencyKey?: string;
		/** How long the idempotency key lasts, such as `1h` or `30d`. */
		idempotencyKeyTTL?: string;
	};
};

export type TriggerDevOperationOutputs = {
	'batches.getBatch': {
		/** The batch ID. */
		id?: string | null;
		/** The current status of the batch. */
		status?: string | null;
		/** The idempotency key provided when triggering, if any. */
		idempotencyKey?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		/** The total number of runs in the batch. */
		runCount?: number | null;
		/** Array of run IDs in the batch. */
		runs?: Array<string> | null;
		/** Number of successful runs (populated after completion). */
		successfulRunCount?: number | null;
		/** Number of failed runs (populated after completion). */
		failedRunCount?: number | null;
		/** Error details for failed items (present for PARTIAL_FAILED batches). */
		errors?: Array<{
			/** The index of the failed item. */
			index?: number | null;
			/** The task identifier of the failed item. */
			taskIdentifier?: string | null;
			/** The error details. */
			error?: Record<string, TriggerDevJsonValue> | null;
			/** An optional error code. */
			errorCode?: string | null;
		}> | null;
	};
	'batches.getBatchResults': {
		/** The batch ID. */
		id?: string | null;
		/** Execution results for each run in the batch. */
		items?: Array<{
			/** Whether this run completed successfully. */
			ok?: boolean | null;
			/** The run ID. */
			id?: string | null;
			/** The serialized output as a string (present when ok is true). Use outputType to determine how to parse it — for "application/json" use JSON.parse(). */
			output?: string | null;
			/** The content type of the serialized output, e.g. "application/json". */
			outputType?: string | null;
			/** Error details (present when ok is false). */
			error?: Record<string, TriggerDevJsonValue> | null;
			usage?: {
				/** Duration of the run in milliseconds. */
				durationMs?: number | null;
			} | null;
			/** The task identifier. */
			taskIdentifier?: string | null;
		}> | null;
	};
	'bulkActions.abortBulkAction': TriggerDevAbortBulkActionResponse;
	'bulkActions.createBulkAction': TriggerDevCreateBulkActionResponse;
	'bulkActions.getBulkAction': TriggerDevBulkActionObject;
	'bulkActions.listBulkActions': TriggerDevListBulkActionsResult;
	'concurrencyLimits.getConcurrencyLimit':
		| TriggerDevConcurrencyLimitObject
		| TriggerDevConcurrencyLimitKeyObject;
	'concurrencyLimits.listConcurrencyLimits': {
		data?: Array<TriggerDevConcurrencyLimitObject> | null;
		pagination?: {
			currentPage?: number | null;
			totalPages?: number | null;
			count?: number | null;
		} | null;
	};
	'concurrencyLimits.overrideConcurrencyLimit':
		| TriggerDevConcurrencyLimitObject
		| TriggerDevConcurrencyLimitKeyObject;
	'concurrencyLimits.pauseConcurrencyLimit': TriggerDevConcurrencyLimitObject;
	'concurrencyLimits.resetConcurrencyLimit':
		| TriggerDevConcurrencyLimitObject
		| TriggerDevConcurrencyLimitKeyObject;
	'dashboardWidgets.add': {
		widgetId?: string | null;
		dashboard?: TriggerDevDashboardObject | null;
	};
	'dashboardWidgets.delete': TriggerDevDashboardObject;
	'dashboardWidgets.update': TriggerDevDashboardObject;
	'dashboards.create': TriggerDevDashboardObject;
	'dashboards.delete': {
		id?: string | null;
	};
	'dashboards.get': TriggerDevDashboardObject;
	'dashboards.list': {
		dashboards?: Array<{
			/** Dashboard identifier. Built-in dashboards use a key like "overview" or "llm"; custom dashboards use their id. */
			key?: string | null;
			/** Dashboard display title */
			title?: string | null;
			/** Built-in dashboards are read-only. Custom dashboards can be changed with the endpoints below. */
			type?: string | null;
			/** The dashboard description (custom dashboards only) */
			description?: string | null;
			widgets?: Array<{
				/** Widget identifier */
				id?: string | null;
				/** Widget display title */
				title?: string | null;
				/** The TRQL query this widget executes */
				query?: string | null;
				/** Widget display type */
				type?: string | null;
			}> | null;
		}> | null;
	};
	'dashboards.replace': TriggerDevDashboardObject;
	'dashboards.update': TriggerDevDashboardObject;
	'deployments.clearSkewThreshold': TriggerDevSkewProtectionThresholdState;
	'deployments.get': {
		/** The deployment ID */
		id?: string | null;
		/** The current status of the deployment */
		status?: string | null;
		/** Hash of the deployment content */
		contentHash?: string | null;
		/** The short code for the deployment */
		shortCode?: string | null;
		/** The deployment version (e.g., "20250228.1") */
		version?: string | null;
		/** Reference to the deployment image */
		imageReference?: string | null;
		/** Platform of the deployment image */
		imagePlatform?: string | null;
		/** The external deployment id this deployment was deployed under (`--external-id`), used by version skew protection to pin runs. Absent if the deployment was deployed without one */
		externalId?: string | null;
		/** External build data if applicable */
		externalBuildData?: Record<string, TriggerDevJsonValue> | null;
		/** Error data if the deployment failed */
		errorData?: Record<string, TriggerDevJsonValue> | null;
		/** Worker information if available */
		worker?: {
			id?: string | null;
			version?: string | null;
			tasks?: Array<{
				id?: string | null;
				slug?: string | null;
				filePath?: string | null;
				exportName?: string | null;
			}> | null;
		} | null;
	};
	'deployments.getLatest': {
		/** The deployment ID */
		id?: string | null;
		/** The current status of the deployment */
		status?: string | null;
		/** Hash of the deployment content */
		contentHash?: string | null;
		/** The short code for the deployment */
		shortCode?: string | null;
		/** The deployment version (e.g., "20250228.1") */
		version?: string | null;
		/** Reference to the deployment image */
		imageReference?: string | null;
		/** Error data if the deployment failed */
		errorData?: Record<string, TriggerDevJsonValue> | null;
	};
	'deployments.getSkewThreshold': TriggerDevSkewProtectionThresholdState;
	'deployments.list': {
		data?: Array<{
			/** The deployment ID */
			id?: string | null;
			/** When the deployment was created */
			createdAt?: string | null;
			/** The short code for the deployment */
			shortCode?: string | null;
			/** The deployment version (e.g., "20250228.1") */
			version?: string | null;
			/** The runtime used (e.g., "node") */
			runtime?: string | null;
			/** The runtime version */
			runtimeVersion?: string | null;
			/** The current status of the deployment */
			status?: string | null;
			/** When the deployment was promoted to DEPLOYED */
			deployedAt?: string | null;
			/** Git metadata associated with the deployment */
			git?: Record<string, TriggerDevJsonValue> | null;
			/** Error data if the deployment failed */
			error?: Record<string, TriggerDevJsonValue> | null;
			/** The external deployment id this deployment was deployed under (`--external-id`), used by version skew protection to pin runs. Absent if the deployment was deployed without one */
			externalId?: string | null;
		}> | null;
		pagination?: {
			/** Cursor for the next page. Pass as `page[after]` to get the next page. Omitted if there are no more results. */
			next?: string | null;
		} | null;
	};
	'deployments.promote': {
		/** The deployment ID */
		id?: string | null;
		/** The deployment version (e.g., "20250228.1") */
		version?: string | null;
		/** The short code for the deployment */
		shortCode?: string | null;
		/** Present when the promoted version is below a skew protection threshold (the environment's, or a task's own), which the promote cleared. */
		skewProtectionThresholdCleared?: {
			/** The environment's threshold, when it was cleared; null when only task thresholds were. */
			threshold?: {
				/** The threshold's version before it was cleared */
				version?: string | null;
			} | null;
			/** Each task threshold that was cleared, by task id. */
			tasks?: {
				[key: string]: {
					/** The task threshold's version before it was cleared */
					version?: string | null;
				};
			} | null;
		} | null;
	};
	'deployments.setSkewThreshold': TriggerDevSkewProtectionThresholdState;
	'envVars.create': TriggerDevSucceedResponse;
	'envVars.delete': TriggerDevSucceedResponse;
	'envVars.get': TriggerDevEnvVarValue;
	'envVars.import': TriggerDevSucceedResponse;
	'envVars.list': TriggerDevListEnvironmentVariablesResponse;
	'envVars.update': TriggerDevSucceedResponse;
	'errors.get': TriggerDevErrorObject;
	'errors.ignore': TriggerDevErrorObject;
	'errors.list': TriggerDevListErrorsResult;
	'errors.resolve': TriggerDevErrorObject;
	'errors.unresolve': TriggerDevErrorObject;
	'queries.execute': TriggerDevExecuteQueryResponse;
	'queries.getSchema': {
		tables?: Array<{
			/** Table name used in TRQL queries */
			name?: string | null;
			/** Description of the table */
			description?: string | null;
			/** The primary time column for this table */
			timeColumn?: string | null;
			columns?: Array<{
				/** Column name */
				name?: string | null;
				/** ClickHouse data type */
				type?: string | null;
				/** Column description */
				description?: string | null;
				/** Example value */
				example?: string | null;
				/** Allowed values for enum-like columns */
				allowedValues?: Array<string> | null;
				/** Whether this is a core column included in default queries */
				coreColumn?: boolean | null;
			}> | null;
		}> | null;
	};
	'queues.get': TriggerDevQueueObject;
	'queues.list': TriggerDevListQueuesResult;
	'queues.overrideConcurrency': TriggerDevQueueObject;
	'queues.pause': TriggerDevQueueObject;
	'queues.resetConcurrency': TriggerDevQueueObject;
	'runs.addTags': {
		message?: string | null;
	};
	'runs.cancel': {
		/** The ID of the run that was canceled. */
		id?: string | null;
	};
	'runs.get': TriggerDevRetrieveRunResponse;
	'runs.getEvents': {
		events?: Array<{
			/** The span ID of the event. */
			spanId?: string | null;
			/** The parent span ID, if any. */
			parentId?: string | null;
			/** The run ID associated with this event. */
			runId?: string | null;
			/** The event message. */
			message?: string | null;
			/** The start time of the event as a bigint string (nanoseconds since epoch). */
			startTime?: string | null;
			/** The duration of the event in nanoseconds. */
			duration?: number | null;
			/** Whether this event represents an error. */
			isError?: boolean | null;
			/** Whether this event is partial (still in progress). */
			isPartial?: boolean | null;
			/** Whether this event was cancelled. */
			isCancelled?: boolean | null;
			/** The log level of the event. */
			level?: string | null;
			/** The kind of span event. */
			kind?: string | null;
			/** The attempt number this event belongs to. */
			attemptNumber?: number | null;
			/** The task identifier. */
			taskSlug?: string | null;
			/** Span events (e.g. exceptions, cancellations) that occurred during this event. */
			events?: Array<{
				/** The event name (e.g. "exception", "cancellation", "attempt_failed"). */
				name?: string | null;
				/** The time the event occurred. */
				time?: string | null;
				/** Event-specific properties. */
				properties?: Record<string, TriggerDevJsonValue> | null;
			}> | null;
			/** Display style metadata for the event. */
			style?: {
				/** Icon identifier for display. */
				icon?: string | null;
				/** Visual variant (e.g. "success", "failure"). */
				variant?: string | null;
				/** Accessory display element. */
				accessory?: {
					text?: string | null;
					style?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'runs.getResult': {
		/** Whether the run completed successfully. */
		ok?: boolean | null;
		/** The run ID. */
		id?: string | null;
		/** The serialized output as a string (present when ok is true). Use outputType to determine how to parse it — for "application/json" use JSON.parse(). */
		output?: string | null;
		/** The content type of the serialized output, e.g. "application/json". */
		outputType?: string | null;
		/** Error details (present when ok is false). */
		error?: Record<string, TriggerDevJsonValue> | null;
		/** Execution usage stats. */
		usage?: {
			/** Duration of the run in milliseconds. */
			durationMs?: number | null;
		} | null;
		/** The task identifier. */
		taskIdentifier?: string | null;
	};
	'runs.getTrace':
		| {
				trace?: {
					/** The OTel trace ID. */
					traceId?: string | null;
					/** The requested run's span, with nested descendant spans as `children`. Not necessarily the trace-wide root span. */
					rootSpan?: TriggerDevSpanDetailedSummary | null;
				} | null;
		  }
		| {
				/** Spans on this page, in start-time order. A span can appear on two pages (in progress, then finished); keep the finished one. */
				data?: Array<{
					id?: string | null;
					parentId?: string | null;
					runId?: string | null;
					message?: string | null;
					startTime?: string | null;
					/** Duration in nanoseconds. */
					duration?: number | null;
					isError?: boolean | null;
					/** Still in progress. */
					isPartial?: boolean | null;
					isCancelled?: boolean | null;
					level?: string | null;
					attemptNumber?: number | null;
				}> | null;
				/** Failed-attempt records on this page. A span still in progress under a failed attempt of its run counts as errored. */
				attemptFailures?: Array<{
					spanId?: string | null;
					attemptNumber?: number | null;
					runId?: string | null;
				}> | null;
				pagination?: {
					/** Cursor for the next page. Absent on the last page. */
					next?: string | null;
					/** Some spans or records were left out. Either paging stopped early (for example while an emergency span limit is in place) or a span had more records than one read allows; `next` is still returned in that case. */
					truncated?: boolean | null;
				} | null;
		  };
	'runs.list': TriggerDevListRunsResult;
	'runs.listByProject': TriggerDevListRunsResult;
	'runs.replay': {
		/** The ID of the new run. */
		id?: string | null;
	};
	'runs.reschedule': TriggerDevRetrieveRunResponse;
	'runs.updateMetadata': {
		/** The updated metadata of the run. */
		metadata?: Record<string, TriggerDevJsonValue> | null;
	};
	'schedules.activate': TriggerDevScheduleObject;
	'schedules.create': TriggerDevScheduleObject;
	'schedules.deactivate': TriggerDevScheduleObject;
	'schedules.delete': {
		/** Trigger.dev accepted the call; it answered with no body. */
		success: true;
	};
	'schedules.get': TriggerDevScheduleObject;
	'schedules.list': TriggerDevListSchedulesResult;
	'schedules.listTimezones': TriggerDevGetTimezonesResult;
	'schedules.update': TriggerDevScheduleObject;
	'sessions.close': TriggerDevSessionObject;
	'sessions.create': TriggerDevCreatedSessionResponseBody;
	'sessions.get': TriggerDevSessionObject;
	'sessions.list': TriggerDevListSessionsResult;
	'sessions.update': TriggerDevSessionObject;
	'tasks.trigger': TriggerDevTriggerTaskResponse;
	'tasks.triggerBatch': TriggerDevBatchTriggerTaskResponse;
	'tasks.triggerBatchForTask': TriggerDevBatchTriggerTaskResponse;
	'waitpoints.complete': TriggerDevCompleteWaitpointTokenResponse;
	'waitpoints.create': TriggerDevCreateWaitpointTokenResponse;
	'waitpoints.get': TriggerDevWaitpointTokenObject;
	'waitpoints.list': TriggerDevListWaitpointTokensResult;
	'webhookDeliveries.get': TriggerDevWebhookDeliveryObject;
	'webhookDeliveries.list': TriggerDevListWebhookDeliveriesResult;
	'webhookDeliveries.replay': TriggerDevReplayWebhookDeliveryResponse;
	'webhookEndpoints.disable': TriggerDevWebhookEndpointDetailObject;
	'webhookEndpoints.enable': TriggerDevWebhookEndpointDetailObject;
	'webhookEndpoints.get': TriggerDevWebhookEndpointDetailObject;
	'webhookEndpoints.list': TriggerDevListWebhookEndpointsResult;
	'webhookEndpoints.rotateSecret': TriggerDevRotateWebhookEndpointSecretResponse;
	'webhookEndpoints.setSecret': TriggerDevSetWebhookEndpointSecretResponse;
	'webhookWaiters.cancel': TriggerDevCancelWebhookWaiterResponse;
	'webhookWaiters.create': TriggerDevCreateWebhookWaiterResponse;
};
