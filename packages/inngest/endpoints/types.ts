import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
// JavaScript rounds whole numbers above 2^53, and a rounded ID is the ID of something else. Those have to come as text.
const identifier = z.union([z.string().min(1), z.number().int()]);
// An ID is one part of the address. It is checked here and encoded once, so nothing in it can lead to another address.
const safePart = (value: string | number) =>
	!/^\.{1,2}$|[/\\%?#]|[^\S ]|^ | $|[\x00-\x1f\x7f]/.test(String(value));
const segment = identifier.refine(
	(value) => safePart(value) && !String(value).includes(' '),
);
// A name the customer chose can hold a space.
const ownKey = identifier.refine(safePart);
// This one can hold a slash, which goes out encoded.
const pathKey = z
	.string()
	.min(1)
	.refine((value) => value.split('/').every(safePart));
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
const dateTime = z.iso.datetime({ offset: true });

const v2AccountRecord = z.looseObject({
	createdAt: z.string().nullish(),
	email: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const v2TimeRangeRecord = z.looseObject({
	from: z.string().nullish(),
	until: z.string().nullish(),
});
const v2ResponseMetadataRecord = z.looseObject({
	cachedUntil: z.string().nullish(),
	fetchedAt: z.string().nullish(),
	timeRange: v2TimeRangeRecord.nullish(),
});
const v2AccountUsageExecutionCapRecord = z.looseObject({
	enforced: z.boolean().nullish(),
	limit: z.string().nullish(),
});
const v2AccountUsageLimitsRecord = z.looseObject({
	concurrentSteps: z.string().nullish(),
	workers: z.string().nullish(),
});
const v2AccountUsageSeatsRecord = z.looseObject({
	limit: z.string().nullish(),
	used: z.string().nullish(),
});
const v2AccountUsageRecord = z.looseObject({
	executionCap: v2AccountUsageExecutionCapRecord.nullish(),
	executions: z.string().nullish(),
	executionsLimit: z.string().nullish(),
	limits: v2AccountUsageLimitsRecord.nullish(),
	periodEnd: z.string().nullish(),
	periodStart: z.string().nullish(),
	seats: v2AccountUsageSeatsRecord.nullish(),
});
const v2AppSyncRecord = z.looseObject({
	appVersion: z.string().nullish(),
	error: z.string().nullish(),
	framework: z.string().nullish(),
	sdkLanguage: z.string().nullish(),
	sdkVersion: z.string().nullish(),
	status: z.string().nullish(),
	syncedAt: z.string().nullish(),
	url: z.string().nullish(),
});
const v2AppRecord = z.looseObject({
	appVersion: z.string().nullish(),
	archivedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	functionCount: z.union([z.number(), z.string()]).nullish(),
	id: anyId.nullish(),
	isArchived: z.boolean().nullish(),
	latestSync: v2AppSyncRecord.nullish(),
	method: z.string().nullish(),
	name: z.string().nullish(),
});
const v2PageRecord = z.looseObject({
	cursor: z.string().nullish(),
	hasMore: z.boolean().nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
});
const v2SyncAppErrorRecord = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const v2SyncRecord = z.looseObject({
	appId: anyId.nullish(),
	appVersion: z.string().nullish(),
	createdAt: z.string().nullish(),
	error: v2SyncAppErrorRecord.nullish(),
	framework: z.string().nullish(),
	id: anyId.nullish(),
	sdkLanguage: z.string().nullish(),
	sdkVersion: z.string().nullish(),
	status: z.string().nullish(),
	url: z.string().nullish(),
});
const v2SyncAppDataRecord = z.looseObject({
	appId: anyId.nullish(),
	error: v2SyncAppErrorRecord.nullish(),
	id: anyId.nullish(),
	status: z.string().nullish(),
});
const v2FunctionAppRecord = z.looseObject({ id: anyId.nullish() });
const v2FunctionCancellationConfigurationRecord = z.looseObject({
	condition: z.string().nullish(),
	event: z.string().nullish(),
	timeout: z.string().nullish(),
});
const v2FunctionConcurrencyLimitConfigurationRecord = z.looseObject({
	isPlanLimit: z.boolean().nullish(),
	value: z.union([z.number(), z.string()]).nullish(),
});
const v2FunctionConcurrencyConfigurationRecord = z.looseObject({
	key: z.string().nullish(),
	limit: v2FunctionConcurrencyLimitConfigurationRecord.nullish(),
	scope: z.string().nullish(),
});
const v2FunctionDebounceConfigurationRecord = z.looseObject({
	key: z.string().nullish(),
	period: z.string().nullish(),
});
const v2FunctionEventsBatchConfigurationRecord = z.looseObject({
	key: z.string().nullish(),
	maxSize: z.union([z.number(), z.string()]).nullish(),
	timeout: z.string().nullish(),
});
const v2FunctionRateLimitConfigurationRecord = z.looseObject({
	key: z.string().nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
	period: z.string().nullish(),
});
const v2FunctionRetryConfigurationRecord = z.looseObject({
	isDefault: z.boolean().nullish(),
	value: z.union([z.number(), z.string()]).nullish(),
});
const v2FunctionSingletonConfigurationRecord = z.looseObject({
	key: z.string().nullish(),
	mode: z.string().nullish(),
});
const v2FunctionThrottleConfigurationRecord = z.looseObject({
	burst: z.union([z.number(), z.string()]).nullish(),
	key: z.string().nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
	period: z.string().nullish(),
});
const v2FunctionConfigurationRecord = z.looseObject({
	cancellations: z.array(v2FunctionCancellationConfigurationRecord).nullish(),
	concurrency: z.array(v2FunctionConcurrencyConfigurationRecord).nullish(),
	debounce: v2FunctionDebounceConfigurationRecord.nullish(),
	eventsBatch: v2FunctionEventsBatchConfigurationRecord.nullish(),
	priority: z.string().nullish(),
	rateLimit: v2FunctionRateLimitConfigurationRecord.nullish(),
	retries: v2FunctionRetryConfigurationRecord.nullish(),
	singleton: v2FunctionSingletonConfigurationRecord.nullish(),
	throttle: v2FunctionThrottleConfigurationRecord.nullish(),
});
const v2FunctionFailureHandlerRecord = z.looseObject({
	name: z.string().nullish(),
	slug: z.string().nullish(),
});
const v2FunctionTriggerRecord = z.looseObject({
	if: z.string().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
});
// Open JSON in metadata: the API leaves the shape to the customer or does not document it.
const v2FunctionRecord = z.looseObject({
	app: v2FunctionAppRecord.nullish(),
	configuration: v2FunctionConfigurationRecord.nullish(),
	failureHandler: v2FunctionFailureHandlerRecord.nullish(),
	id: anyId.nullish(),
	isArchived: z.boolean().nullish(),
	isPaused: z.boolean().nullish(),
	metadata: z.record(z.string(), z.json()).nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	triggers: z.array(v2FunctionTriggerRecord).nullish(),
});
const v2InvokeFunctionDataRecord = z.looseObject({
	completedAt: z.string().nullish(),
	error: z.string().nullish(),
	queuedAt: z.string().nullish(),
	result: z.string().nullish(),
	runId: anyId.nullish(),
	startedAt: z.string().nullish(),
});
const v2ErrorRecord = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const v2FunctionPauseResultRecord = z.looseObject({
	error: v2ErrorRecord.nullish(),
	function: v2FunctionRecord.nullish(),
	functionId: anyId.nullish(),
});
// Open JSON in state: the API leaves the shape to the customer or does not document it.
const v2ObjectStateRecord = z.looseObject({
	state: z.json().nullish(),
	unchanged: z.boolean().nullish(),
	version: z.string().nullish(),
});
// Open JSON in event: the API leaves the shape to the customer or does not document it.
const v2ObjectInboxEventRecord = z.looseObject({
	event: z.record(z.string(), z.json()).nullish(),
	id: anyId.nullish(),
});
const v2AppRefRecord = z.looseObject({ id: anyId.nullish() });
const v2RunDeferredFromRecord = z.looseObject({
	functionName: z.string().nullish(),
	functionSlug: z.string().nullish(),
});
const v2FunctionRefRecord = z.looseObject({
	app: v2AppRefRecord.nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
});
const v2RunTriggerRecord = z.looseObject({
	batchId: anyId.nullish(),
	cronSchedule: z.string().nullish(),
	eventIds: z.array(z.string().nullable()).nullish(),
	eventName: z.string().nullish(),
	isBatch: z.boolean().nullish(),
});
// Open JSON in output: the API leaves the shape to the customer or does not document it.
const v2FunctionRunRecord = z.looseObject({
	app: v2AppRefRecord.nullish(),
	deferredFrom: v2RunDeferredFromRecord.nullish(),
	durationMs: z.string().nullish(),
	endedAt: z.string().nullish(),
	function: v2FunctionRefRecord.nullish(),
	id: anyId.nullish(),
	isDeferred: z.boolean().nullish(),
	output: z.record(z.string(), z.json()).nullish(),
	queuedAt: z.string().nullish(),
	startedAt: z.string().nullish(),
	status: z.string().nullish(),
	trigger: v2RunTriggerRecord.nullish(),
});
const v2TraceSpanMetadataRecord = z.looseObject({
	isUser: z.boolean().nullish(),
	kind: z.string().nullish(),
	scope: z.string().nullish(),
	updatedAt: z.string().nullish(),
	values: z.record(z.string(), z.string()).nullish(),
});
// Open JSON in input, output: the API leaves the shape to the customer or does not document it.
const traceSpan = z.looseObject({
	durationMs: z.string().nullish(),
	endedAt: z.string().nullish(),
	groupKind: z.string().nullish(),
	id: anyId.nullish(),
	input: z.record(z.string(), z.json()).nullish(),
	metadata: z.array(v2TraceSpanMetadataRecord).nullish(),
	name: z.string().nullish(),
	origin: z.string().nullish(),
	output: z.record(z.string(), z.json()).nullish(),
	queuedAt: z.string().nullish(),
	startedAt: z.string().nullish(),
	status: z.string().nullish(),
	stepId: anyId.nullish(),
	stepOp: z.string().nullish(),
	stepType: z.string().nullish(),
});
type TraceSpan = z.infer<typeof traceSpan> & { children?: TraceSpan[] | null };
const v2TraceSpanRecord: z.ZodType<TraceSpan> = traceSpan.extend({
	children: z.array(z.lazy(() => v2TraceSpanRecord)).nullish(),
});
const v2FunctionTraceRecord = z.looseObject({
	rootSpan: v2TraceSpanRecord.nullish(),
	runId: anyId.nullish(),
});
const v2CancelRunDataRecord = z.looseObject({ runId: anyId.nullish() });
// Open JSON in input: the API leaves the shape to the customer or does not document it.
const v2RerunFromStepInput = z.strictObject({
	input: z
		.array(z.record(z.string(), z.json()))
		.optional()
		.describe('Optional replacement step input as a JSON array'),
	stepId: identifier.describe('User-defined step name to rerun from'),
});
const v2RerunDataRecord = z.looseObject({ runId: anyId.nullish() });
const v2ScoreExperimentInput = z.strictObject({
	id: identifier.optional().describe('Experiment ID'),
	variant: z.string().optional().describe('Experiment variant'),
});
// Open JSON in value: the API leaves the shape to the customer or does not document it.
const v2CreateScoreInputInput = z.strictObject({
	experiment: v2ScoreExperimentInput.optional(),
	name: z
		.string()
		.min(1)
		.describe('Score name; must be at most 128 UTF-8 bytes'),
	stepId: identifier
		.optional()
		.describe(
			'Optional SDK step ID; attaches the score to a specific step instead of the run. Step targets are recorded best-effort and are not validated before writing.',
		),
	value: z.json().describe('Score value; must be a finite number or a boolean'),
});
const v2ScoreExperimentRecord = z.looseObject({
	id: anyId.nullish(),
	variant: z.string().nullish(),
});
// Open JSON in value: the API leaves the shape to the customer or does not document it.
const v2ScoreRecord = z.looseObject({
	experiment: v2ScoreExperimentRecord.nullish(),
	name: z.string().nullish(),
	runId: anyId.nullish(),
	stepId: anyId.nullish(),
	value: z.json().nullish(),
});
const v2CancellationRecord = z.looseObject({
	appId: anyId.nullish(),
	createdAt: z.string().nullish(),
	from: z.string().nullish(),
	functionId: anyId.nullish(),
	id: anyId.nullish(),
	if: z.string().nullish(),
	name: z.string().nullish(),
	until: z.string().nullish(),
});
const v2ReplayRecord = z.looseObject({
	createdAt: z.string().nullish(),
	from: z.string().nullish(),
	functionId: anyId.nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	statuses: z.array(z.string().nullable()).nullish(),
	until: z.string().nullish(),
});
const v2EventSourceRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
});
// Open JSON in payload: the API leaves the shape to the customer or does not document it.
const v2EventRecord = z.looseObject({
	id: anyId.nullish(),
	idempotencyKey: z.string().nullish(),
	name: z.string().nullish(),
	occurredAt: z.string().nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	receivedAt: z.string().nullish(),
	source: v2EventSourceRecord.nullish(),
	version: z.string().nullish(),
});
const v2SendEventDataRecord = z.looseObject({ eventId: anyId.nullish() });
// Open JSON in schema: the API leaves the shape to the customer or does not document it.
const v2InsightsEventSchemaRecord = z.looseObject({
	name: z.string().nullish(),
	schema: z.record(z.string(), z.json()).nullish(),
});
const v2InsightsTableColumnRecord = z.looseObject({
	description: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const v2InsightsTableRecord = z.looseObject({
	columns: z.array(v2InsightsTableColumnRecord).nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
});
const v2InsightsPathSegmentRecord = z.looseObject({
	key: z.string().nullish(),
	wildcard: z.boolean().nullish(),
});
const v2InsightsPathHintRecord = z.looseObject({
	hint: z.string().nullish(),
	path: z.array(v2InsightsPathSegmentRecord).nullish(),
});
const v2InsightsOutputColumnRecord = z.looseObject({
	name: z.string().nullish(),
	pathHints: z.array(v2InsightsPathHintRecord).nullish(),
	type: z.string().nullish(),
});
const v2InsightsDiagnosticPositionRecord = z.looseObject({
	context: z.string().nullish(),
	end: z.union([z.number(), z.string()]).nullish(),
	start: z.union([z.number(), z.string()]).nullish(),
});
const v2InsightsDiagnosticRecord = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
	position: v2InsightsDiagnosticPositionRecord.nullish(),
	severity: z.string().nullish(),
});
const v2InsightsQueryInfoRecord = z.looseObject({
	limited: z.boolean().nullish(),
	primaryTable: z.string().nullish(),
	tables: z.array(z.string().nullable()).nullish(),
});
// Open JSON in values: the API leaves the shape to the customer or does not document it.
const v2InsightsRowRecord = z.looseObject({
	values: z.array(z.json()).nullish(),
});
const v2QueryInsightsDataRecord = z.looseObject({
	columns: z.array(v2InsightsOutputColumnRecord).nullish(),
	diagnostics: z.array(v2InsightsDiagnosticRecord).nullish(),
	info: v2InsightsQueryInfoRecord.nullish(),
	rows: z.array(v2InsightsRowRecord).nullish(),
});
const v2ExperimentRecord = z.looseObject({
	firstSeen: z.string().nullish(),
	function: v2FunctionRefRecord.nullish(),
	id: anyId.nullish(),
	lastSeen: z.string().nullish(),
	selectionStrategy: z.string().nullish(),
	totalRuns: z.union([z.number(), z.string()]).nullish(),
	variantCount: z.union([z.number(), z.string()]).nullish(),
	variants: z.array(z.string().nullable()).nullish(),
});
const v2ExperimentVariantWeightRecord = z.looseObject({
	variantName: z.string().nullish(),
	weight: z.union([z.number(), z.string()]).nullish(),
});
const v2ExperimentVariantMetricRecord = z.looseObject({
	avg: z.union([z.number(), z.string()]).nullish(),
	key: z.string().nullish(),
	max: z.union([z.number(), z.string()]).nullish(),
	min: z.union([z.number(), z.string()]).nullish(),
});
const v2ExperimentVariantMetricsRecord = z.looseObject({
	metrics: z.array(v2ExperimentVariantMetricRecord).nullish(),
	runCount: z.union([z.number(), z.string()]).nullish(),
	variantName: z.string().nullish(),
});
const v2ExperimentDetailRecord = z.looseObject({
	firstSeen: z.string().nullish(),
	id: anyId.nullish(),
	lastSeen: z.string().nullish(),
	selectionStrategy: z.string().nullish(),
	variantWeights: z.array(v2ExperimentVariantWeightRecord).nullish(),
	variants: z.array(v2ExperimentVariantMetricsRecord).nullish(),
});
const v2SessionKeyRecord = z.looseObject({
	createdAt: z.string().nullish(),
	id: anyId.nullish(),
});
const v2SessionGroupRecord = z.looseObject({
	failedRunCount: z.union([z.number(), z.string()]).nullish(),
	failureRate: z.union([z.number(), z.string()]).nullish(),
	functions: z.array(v2FunctionRefRecord).nullish(),
	id: anyId.nullish(),
	lastActiveAt: z.string().nullish(),
	runCount: z.union([z.number(), z.string()]).nullish(),
});
const v2SessionRunRecord = z.looseObject({
	endedAt: z.string().nullish(),
	eventName: z.string().nullish(),
	function: v2FunctionRefRecord.nullish(),
	id: anyId.nullish(),
	queuedAt: z.string().nullish(),
	startedAt: z.string().nullish(),
	status: z.string().nullish(),
});
const v2EnvRecord = z.looseObject({
	createdAt: z.string().nullish(),
	id: anyId.nullish(),
	isArchived: z.boolean().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const v2EventFilterRecord = z.looseObject({
	events: z.array(z.string().nullable()).nullish(),
	filter: z.string().nullish(),
});
const v2WebhookRecord = z.looseObject({
	createdAt: z.string().nullish(),
	environment: z.string().nullish(),
	eventFilter: v2EventFilterRecord.nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	response: z.string().nullish(),
	transform: z.string().nullish(),
	updatedAt: z.string().nullish(),
	url: z.string().nullish(),
});
const v2EventFilterInput = z.strictObject({
	events: z
		.array(z.string())
		.optional()
		.describe(
			"Allow or deny specific events, e.g. 'orders/payment.created', or 'orders/*' for all orders. Only events in this list will be either allowed or denied.",
		),
	filter: z.enum(['ALLOW', 'DENY']).optional(),
});
const v2EventKeyRecord = z.looseObject({
	createdAt: z.string().nullish(),
	environment: z.string().nullish(),
	id: anyId.nullish(),
	key: z.string().nullish(),
	name: z.string().nullish(),
});
const v2SigningKeyRecord = z.looseObject({
	createdAt: z.string().nullish(),
	environment: z.string().nullish(),
	id: anyId.nullish(),
	key: z.string().nullish(),
	name: z.string().nullish(),
});
const v2ComputeLogLineRecord = z.looseObject({
	body: z.string().nullish(),
	instanceId: anyId.nullish(),
	kind: z.string().nullish(),
	partial: z.boolean().nullish(),
	stream: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const v2BuildRecord = z.looseObject({
	architecture: z.string().nullish(),
	artifactDigest: z.string().nullish(),
	createdAt: z.string().nullish(),
	error: z.string().nullish(),
	finishedAt: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	tag: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const v2DeploySyncRecord = z.looseObject({
	error: z.string().nullish(),
	status: z.string().nullish(),
	url: z.string().nullish(),
});
const v2DeployRecord = z.looseObject({
	architecture: z.string().nullish(),
	artifactDigest: z.string().nullish(),
	createdAt: z.string().nullish(),
	error: z.string().nullish(),
	finishedAt: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	sync: v2DeploySyncRecord.nullish(),
	tag: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const v2SandboxResourceSpecRecord = z.looseObject({
	memoryMb: z.union([z.number(), z.string()]).nullish(),
	vcpu: z.union([z.number(), z.string()]).nullish(),
});
const v2SandboxRecord = z.looseObject({
	createdAt: z.string().nullish(),
	endedAt: z.string().nullish(),
	error: z.string().nullish(),
	id: anyId.nullish(),
	imageDigest: z.string().nullish(),
	imageRef: z.string().nullish(),
	name: z.string().nullish(),
	resources: v2SandboxResourceSpecRecord.nullish(),
	startedAt: z.string().nullish(),
	status: z.string().nullish(),
	vpcId: anyId.nullish(),
});
const v2SandboxResponseMetadataRecord = z.looseObject({
	fetchedAt: z.string().nullish(),
});
const v2SandboxPageRecord = z.looseObject({
	cursor: z.string().nullish(),
	hasMore: z.boolean().nullish(),
	limit: z.union([z.number(), z.string()]).nullish(),
});
const v2ExecSandboxDataRecord = z.looseObject({
	encoding: z.string().nullish(),
	exitCode: z.union([z.number(), z.string()]).nullish(),
	stderr: z.string().nullish(),
	stdout: z.string().nullish(),
});
const protobufAnyInput = z.strictObject({
	'@type': z
		.string()
		.optional()
		.describe(
			'A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL\'s path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). However, for URLs which use the scheme `http`, `https`, or no scheme, one can optionally set up a type server that maps type URLs to message definitions as follows: * If no scheme is provided, `https` is assumed.',
		),
});
const v2WriteSandboxFileDataRecord = z.looseObject({
	bytesWritten: z.union([z.number(), z.string()]).nullish(),
	path: z.string().nullish(),
});
const v2SandboxProcessRecord = z.looseObject({
	command: z.array(z.string().nullable()).nullish(),
	endedAt: z.string().nullish(),
	exitCode: z.union([z.number(), z.string()]).nullish(),
	id: anyId.nullish(),
	pid: z.union([z.number(), z.string()]).nullish(),
	startedAt: z.string().nullish(),
	state: z.string().nullish(),
	terminationSignal: z.union([z.number(), z.string()]).nullish(),
});
const v2SandboxLogChunkRecord = z.looseObject({
	at: z.string().nullish(),
	data: z.string().nullish(),
	encoding: z.string().nullish(),
	stream: z.string().nullish(),
});
const v2GetSandboxProcessOutputDataRecord = z.looseObject({
	chunks: z.array(v2SandboxLogChunkRecord).nullish(),
});
const v2SandboxSnapshotRecord = z.looseObject({
	compatibilityId: anyId.nullish(),
	createdAt: z.string().nullish(),
	diskPackCount: z.union([z.number(), z.string()]).nullish(),
	error: z.string().nullish(),
	expiresAt: z.string().nullish(),
	id: anyId.nullish(),
	memoryPackCount: z.union([z.number(), z.string()]).nullish(),
	name: z.string().nullish(),
	resources: v2SandboxResourceSpecRecord.nullish(),
	sourceImageId: anyId.nullish(),
	status: z.string().nullish(),
	storedBytes: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
export const inngestEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.getUsage': z.strictObject({}),
	'apps.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of apps to return per page (min: 1, max: 100). Default 20.',
			),
		archived: z
			.boolean()
			.optional()
			.describe('Whether to return archived apps instead of active apps'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'apps.get': z.strictObject({
		appId: pathKey.describe('The user-defined app ID'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'apps.remove': z.strictObject({
		appId: pathKey.describe('The user-defined app ID'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'apps.listSyncs': z.strictObject({
		appId: pathKey.describe('The user-defined app ID'),
		cursor: z
			.string()
			.optional()
			.describe(
				'Pagination cursor from previous response: the UUID of the last returned sync',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of syncs to return per page: 1-100; 0 or omitted uses 20. Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'apps.getSync': z.strictObject({
		appId: pathKey.describe('The user-defined app ID'),
		syncId: segment.describe('Sync UUID'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'apps.sync': z.strictObject({
		appId: pathKey.describe('App ID'),
		body: z.strictObject({
			url: z.string().describe('URL for the Inngest endpoint in the app'),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'Pagination cursor from previous response. Reuse the same metadataType and archived on subsequent pages.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of functions to return per page (min: 1, max: 100). Default 20.',
			),
		metadataType: z
			.string()
			.optional()
			.describe(
				'Only return functions whose metadata.type equals this value, for example agent. Up to 256 characters with no control characters.',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Whether to return archived functions instead of active functions',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.listByApp': z.strictObject({
		appId: pathKey,
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of functions to return per page (min: 1, max: 100). Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.get': z.strictObject({
		appId: pathKey,
		functionId: pathKey,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'functions.invoke': z.strictObject({
		appId: pathKey.describe('The ID of the app containing the function'),
		functionId: pathKey.describe('The ID of the function to invoke'),
		body: z.strictObject({
			data: z
				.record(z.string(), z.json())
				.optional()
				.describe('JSON object containing the input data for the function'),
			idempotencyKey: z
				.string()
				.optional()
				.describe(
					'Optional idempotency key to handle duplicate requests within a given idempotency period.',
				),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.pause': z.strictObject({
		appId: pathKey.describe('App ID.'),
		functionId: pathKey.describe('Function ID.'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.resume': z.strictObject({
		appId: pathKey.describe('App ID.'),
		functionId: pathKey.describe('Function ID.'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.pauseMany': z.strictObject({
		appId: pathKey,
		body: z.strictObject({
			functionIds: z
				.array(z.string())
				.min(1)
				.max(500)
				.describe(
					'Function IDs in the app. 1 to 500 unique strings, at most 256 bytes each. Send IDs as plain strings, not URL-encoded.',
				),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.resumeMany': z.strictObject({
		appId: pathKey,
		body: z.strictObject({
			functionIds: z
				.array(z.string())
				.min(1)
				.max(500)
				.describe(
					'Function IDs in the app. 1 to 500 unique strings, at most 256 bytes each. Send IDs as plain strings, not URL-encoded.',
				),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.archive': z.strictObject({
		appId: pathKey,
		functionId: pathKey,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.unarchive': z.strictObject({
		appId: pathKey,
		functionId: pathKey,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'functions.getObjectState': z.strictObject({
		appId: pathKey.describe('App ID defined in user code'),
		functionId: pathKey.describe('User-defined ID of the object function'),
		key: z.string().describe('Key of the object instance'),
		version: z
			.string()
			.optional()
			.describe(
				'Version the caller already has, as an earlier read returned it. When it is the current version, the state is left out and unchanged is true',
			),
		scope: z
			.string()
			.optional()
			.describe(
				'Scope of the object instance, for an object function that sets a scope expression. Leave it out for an unscoped object',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.listInboxEvents': z.strictObject({
		runId: segment.describe('ULID of the object run'),
		inbox: ownKey.describe('Subscribed inbox name'),
		limit: z
			.number()
			.int()
			.optional()
			.describe('Maximum number of events to return'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of runs to return per page (min: 1, max: 100). Default 20.',
			),
		from: dateTime.optional().describe('Inclusive start of the run time range'),
		until: dateTime.optional().describe('Inclusive end of the run time range'),
		timeField: z
			.string()
			.optional()
			.describe(
				'Run timestamp field used for filtering and ordering. Accepts queuedAt, startedAt, or endedAt. Snake case aliases such as QUEUED_AT, STARTED_AT, and ENDED_AT are also accepted.',
			),
		status: z
			.array(z.string())
			.optional()
			.describe(
				'Statuses to include, using response status values such as COMPLETED, FAILED, RUNNING, QUEUED, CANCELLED, SKIPPED, or PAUSED',
			),
		appId: z.array(identifier).optional().describe('App IDs to include'),
		functionId: z
			.array(identifier)
			.optional()
			.describe('Function IDs to include'),
		isDeferred: z
			.boolean()
			.optional()
			.describe('Whether to include only deferred or non-deferred runs'),
		order: z
			.string()
			.optional()
			.describe('Sort direction. Accepts ASC or DESC.'),
		query: z
			.string()
			.optional()
			.describe(
				'CEL expression used to filter runs by event, output, or error data',
			),
		include: z
			.array(z.enum(['output', 'deferredFrom']))
			.optional()
			.describe(
				'Optional run expansions selected by their lowerCamelCase API names.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.listByFunction': z.strictObject({
		appId: pathKey,
		functionId: pathKey,
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of runs to return per page (min: 1, max: 100). Default 20.',
			),
		from: dateTime.optional().describe('Inclusive start of the run time range'),
		until: dateTime.optional().describe('Inclusive end of the run time range'),
		timeField: z
			.string()
			.optional()
			.describe(
				'Run timestamp field used for filtering and ordering. Accepts queuedAt, startedAt, or endedAt. Snake case aliases such as QUEUED_AT, STARTED_AT, and ENDED_AT are also accepted.',
			),
		status: z
			.array(z.string())
			.optional()
			.describe(
				'Statuses to include, using response status values such as COMPLETED, FAILED, RUNNING, QUEUED, CANCELLED, SKIPPED, or PAUSED',
			),
		isDeferred: z
			.boolean()
			.optional()
			.describe('Whether to include only deferred or non-deferred runs'),
		order: z
			.string()
			.optional()
			.describe('Sort direction. Accepts ASC or DESC.'),
		query: z
			.string()
			.optional()
			.describe(
				'CEL expression used to filter runs by event, output, or error data',
			),
		include: z
			.array(z.enum(['output', 'deferredFrom']))
			.optional()
			.describe(
				'Optional run expansions selected by their lowerCamelCase API names.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.get': z.strictObject({
		runId: segment,
		include: z
			.array(z.enum(['output']))
			.optional()
			.describe(
				'Optional run expansions selected by their lowerCamelCase API names.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.getTrace': z.strictObject({
		runId: segment,
		include: z
			.array(z.enum(['output']))
			.optional()
			.describe(
				'Optional trace expansions selected by their lowerCamelCase API names.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.cancel': z.strictObject({
		runId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.rerun': z.strictObject({
		runId: segment,
		body: z.strictObject({ fromStep: v2RerunFromStepInput.optional() }),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.addScores': z.strictObject({
		runId: segment.describe('Run ID (ULID) of the function run to score'),
		body: z.array(v2CreateScoreInputInput),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.cancelMany': z.strictObject({
		appId: pathKey.describe('SDK app ID containing the function'),
		functionId: pathKey.describe(
			'SDK function ID within the app. Legacy app-prefixed function IDs are also accepted (at most 256 bytes).',
		),
		body: z.strictObject({
			from: dateTime.describe(
				'Inclusive lower bound on run queued time, with millisecond precision. No limit on range width.',
			),
			if: z
				.string()
				.min(1)
				.optional()
				.describe(
					'CEL expression over event, the triggering event. Maximum 1024 characters; macros and non-logical functions are restricted.',
				),
			name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Optional name, trimmed of surrounding whitespace. Must contain 1 to 255 characters when provided.',
				),
			until: dateTime.describe(
				'Inclusive upper bound on run queued time, with millisecond precision. May be up to now plus five seconds.',
			),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'runs.replay': z.strictObject({
		appId: pathKey.describe('SDK app ID containing the function'),
		functionId: pathKey.describe(
			'SDK function ID within the app. Legacy app-prefixed function IDs are also accepted (at most 256 bytes).',
		),
		body: z.strictObject({
			from: dateTime.describe('Inclusive start of the queued-at time range'),
			name: z.string().describe('Replay name, between 3 and 64 characters'),
			statuses: z
				.array(
					z.enum(['ALL', 'COMPLETED', 'FAILED', 'CANCELLED', 'SKIPPED_PAUSED']),
				)
				.min(1)
				.describe(
					'Run statuses to replay. Accepts ALL, COMPLETED, FAILED, CANCELLED, or SKIPPED_PAUSED. ALL cannot be combined with another status. Between 1 and 5 values are required, including duplicates; exceeding this limit returns HTTP 400.',
				),
			until: dateTime.describe(
				'Inclusive end of the queued-at time range. May equal from. Values up to 5 seconds in the future are accepted for clock skew and clamped to the current server time; later values return HTTP 400.',
			),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'events.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'ID of the last returned event from the previous response. Reuse the same filters and metadata.timeRange on subsequent pages.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of events per page (min: 1, max: 50). With include=payload the maximum and default are 5; otherwise the default is 40. Zero uses the default. Events can be up to 5 MiB in Cloud (less on lower plans).',
			),
		from: dateTime
			.optional()
			.describe(
				'Inclusive received-time lower bound. Defaults to one hour before until, or one hour before the current time if until is omitted. Must not be after until. The effective window is returned in metadata.timeRange.',
			),
		until: dateTime
			.optional()
			.describe(
				'Inclusive received-time upper bound. Defaults to the current time. When from is omitted, it defaults to one hour before this bound. The effective window is returned in metadata.timeRange.',
			),
		name: z
			.array(z.string())
			.optional()
			.describe(
				'Exact event names to include. Repeat to match any of up to 20 names, with up to 256 characters each and no backslashes or control characters.',
			),
		include: z
			.array(z.enum(['payload']))
			.optional()
			.describe(
				'Optional event expansions. Use payload to return the stored event JSON. Payloads can contain personal data and be large, so request them only when needed. Default CLI and MCP OAuth scopes include events:read:*, so agents can read payloads.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'events.get': z.strictObject({
		eventId: segment.describe(
			'Internal event ULID, also used by GetEventRuns.',
		),
		include: z
			.array(z.enum(['payload']))
			.optional()
			.describe(
				'Optional event expansions. Use payload to return the stored event JSON. Payloads can contain personal data and be large, so request them only when needed. Default CLI and MCP OAuth scopes include events:read:*, so agents can read payloads. Events can be up to 5 MiB in Cloud (less on lower plans).',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'events.listRuns': z.strictObject({
		eventId: segment,
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of runs to return per page (min: 1, max: 40). Default 20.',
			),
		include: z
			.array(z.enum(['output']))
			.optional()
			.describe(
				'Optional run expansions selected by their lowerCamelCase API names.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	// Open JSON in data: the API leaves the shape to the customer or does not document it.
	'events.send': z.strictObject({
		body: z.strictObject({
			data: z
				.record(z.string(), z.json())
				.optional()
				.describe('JSON object containing event data'),
			id: identifier
				.optional()
				.describe(
					'Optional event ID used for idempotency when scheduling function runs',
				),
			name: z.string().min(1).describe('Event name'),
			ts: z
				.union([z.number().int().min(1e12), z.string().regex(/^\d{13}$/)])
				.optional()
				.describe(
					'When it happened, as Unix time in milliseconds, such as 1754496000000. Now when you leave it out.',
				),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'insights.listEventSchemas': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of event schemas to return per page (min: 1, max: 100). Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'insights.listTables': z.strictObject({
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'insights.query': z.strictObject({
		body: z.strictObject({
			query: z
				.string()
				.min(1)
				.describe(
					'The insights query to execute, written in modified ClickHouse SQL',
				),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'experiments.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of experiments to return per page (min: 1, max: 100). Default 20.',
			),
		appId: identifier.optional(),
		functionId: identifier.optional(),
		from: dateTime.optional(),
		until: dateTime.optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'experiments.listByFunction': z.strictObject({
		appId: pathKey,
		functionId: pathKey,
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of experiments to return per page (min: 1, max: 100). Default 20.',
			),
		from: dateTime.optional(),
		until: dateTime.optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'experiments.get': z.strictObject({
		appId: pathKey,
		functionId: pathKey,
		experimentId: ownKey,
		variant: z
			.string()
			.optional()
			.describe('Optional variant name to restrict the aggregate response.'),
		from: dateTime.optional(),
		until: dateTime.optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sessions.listKeys': z.strictObject({
		search: z.string().optional(),
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of sessions to return per page (min: 1, max: 100). Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sessions.list': z.strictObject({
		sessionKey: ownKey,
		search: z.string().optional(),
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of sessions to return per page (min: 1, max: 100). Default 20.',
			),
		from: dateTime.optional(),
		until: dateTime.optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sessions.listRuns': z.strictObject({
		sessionKey: ownKey,
		sessionId: ownKey,
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of session runs to return per page (min: 1, max: 100). Default 20.',
			),
		from: dateTime.optional(),
		until: dateTime.optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'envs.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of environments to return per page (min: 1, max: 250). Default 50.',
			),
	}),
	'envs.create': z.strictObject({
		body: z.strictObject({
			id: identifier.optional(),
			name: z.string().min(1),
		}),
	}),
	'envs.setArchived': z.strictObject({
		id: segment.describe('The ID of the environment to update'),
		body: z.strictObject({
			isArchived: z
				.boolean()
				.describe(
					'Updates the archived status of the environment. Set to true to archive the environment or false to unarchive it.',
				),
		}),
	}),
	'webhooks.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of webhooks to return per page (min: 1, max: 100). Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.describe(
				'The environment or branch name, such as production or staging.',
			),
	}),
	'webhooks.create': z.strictObject({
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.describe(
				'The environment or branch name, such as production or staging.',
			),
		body: z.strictObject({
			eventFilter: v2EventFilterInput.optional(),
			name: z
				.string()
				.describe('Descriptive name for the webhook (max 128 characters)'),
			response: z
				.string()
				.optional()
				.describe(
					'Optional inline JS function which is called to respond to GET and POST requests',
				),
			transform: z
				.string()
				.optional()
				.describe('The inline JS transform function for incoming events'),
		}),
	}),
	'webhooks.update': z.strictObject({
		id: segment.describe('The ID of the webhook to update'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.describe(
				'The environment or branch name, such as production or staging.',
			),
		body: z
			.strictObject({
				name: z
					.string()
					.optional()
					.describe('New name for the webhook (max 128 characters)'),
				response: z
					.string()
					.optional()
					.describe(
						'New inline JS response function for GET and POST requests. Pass an empty string to remove the custom response.',
					),
				transform: z
					.string()
					.optional()
					.describe('New inline JS transform function for incoming events'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'keys.listEventKeys': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of event keys to return per page (min: 1, max: 100). Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'keys.listSigningKeys': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Pagination cursor from previous response'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of signing keys to return per page (min: 1, max: 100). Default 20.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'compute.listLogs': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'page.cursor from the previous response. Reuse the same filters.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of lines per page (min: 1, max: 1000). Zero uses the default. Default 200.',
			),
		from: dateTime.describe(
			'Inclusive lower bound on the line timestamp. At most 7 days before until.',
		),
		until: dateTime
			.optional()
			.describe(
				'Exclusive upper bound on the line timestamp. Defaults to the current time. The effective window is returned in metadata.timeRange.',
			),
		kind: z
			.array(z.string())
			.optional()
			.describe(
				'Only lines of these kinds, using response kind values: APP, BUILD, DEPLOY, or SANDBOX. Repeat to match any of them. Omit to read every kind.',
			),
		stream: z
			.string()
			.optional()
			.describe(
				'Only lines from this stream, using response stream values: STDOUT or STDERR.',
			),
		instanceId: identifier
			.optional()
			.describe('Only lines from this workload, a UUID from instanceId.'),
		buildId: identifier
			.optional()
			.describe(
				'Only lines from the workloads of this build: its builder (BUILD), its sync (DEPLOY), and the app instances that ran it (APP).',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Only lines that contain this text, ignoring case. Slow on wide windows.',
			),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'builds.list': z.strictObject({
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'builds.get': z.strictObject({
		buildId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'builds.cancel': z.strictObject({
		buildId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'deploys.list': z.strictObject({
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'deploys.get': z.strictObject({
		deployId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'deploys.cancel': z.strictObject({
		deployId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.list': z.strictObject({
		cursor: z.string().optional(),
		limit: z.number().int().optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.get': z.strictObject({
		sandboxId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.create': z.strictObject({
		body: z.strictObject({
			environment: z.record(z.string(), z.string()).optional(),
			image: z
				.string()
				.optional()
				.describe(
					'An already-published image accessible to this workspace: name[:tag], name@sha256:<hex>, or sha256:<hex>. Omitted tags mean latest. Omit image to use the default base image. Cannot be supplied with snapshot_id. Resolves once for a new sandbox; name-idempotent retries keep the original artifact even when a tag moves. Does not build or upload an image.',
				),
			memoryMb: z.number().int().optional(),
			name: z.string().optional(),
			secrets: z
				.array(z.string())
				.optional()
				.describe(
					'Exact workspace secret names, each injected under that same environment variable name. Names must be unique, valid environment keys, and must not overlap with environment. Names resolve to UUID bindings when creating the workload; create recovery retains those bindings even if a secret is archived and its name reused. Values are fetched at launch and may remain in the guest and its snapshots.',
				),
			snapshotId: identifier.optional(),
			vcpu: z.number().int().optional(),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.remove': z.strictObject({
		sandboxId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.pause': z.strictObject({
		sandboxId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.resume': z.strictObject({
		sandboxId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.exec': z.strictObject({
		sandboxId: segment,
		body: z.strictObject({
			command: z
				.array(z.string())
				.min(1)
				.describe(
					'The program and its arguments, one per entry, such as ["python","report.py"].',
				),
			cwd: z.string().optional(),
			environment: z.record(z.string(), z.string()).optional(),
			timeout: z
				.string()
				.regex(/^(?:\d+(?:\.\d+)?(?:ms|s|m))+$/)
				.optional()
				.describe('How long to wait, such as 20s or 5m. 5 minutes at most.'),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.readFile': z.strictObject({
		sandboxId: segment,
		path: z.string(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'sandboxes.writeFile': z.strictObject({
		sandboxId: segment,
		path: z.string(),
		mode: z.string().optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
		file: FileInputSchema,
	}),
	'processes.list': z.strictObject({
		sandboxId: segment,
		cursor: z.string().optional(),
		limit: z.number().int().optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'processes.get': z.strictObject({
		sandboxId: segment,
		processId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'processes.start': z.strictObject({
		sandboxId: segment,
		body: z.strictObject({
			command: z
				.array(z.string())
				.min(1)
				.describe(
					'The program and its arguments, one per entry, such as ["python","report.py"].',
				),
			cwd: z.string().optional(),
			environment: z.record(z.string(), z.string()).optional(),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'processes.getOutput': z.strictObject({
		sandboxId: segment,
		processId: segment,
		tailBytes: z.number().int().optional(),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'processes.signal': z.strictObject({
		sandboxId: segment,
		processId: segment,
		body: z.strictObject({
			includeChildren: z.boolean().optional(),
			signal: z
				.number()
				.int()
				.describe('The signal number: 15 asks the process to end, 9 kills it.'),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'processes.wait': z.strictObject({
		sandboxId: segment,
		processId: segment,
		timeout: z
			.string()
			.regex(/^(?:\d+(?:\.\d+)?(?:ms|s|m))+$/)
			.optional()
			.describe('How long to wait, such as 20s or 5m. 5 minutes at most.'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'snapshots.list': z.strictObject({
		cursor: z.string().optional(),
		limit: z.number().int().optional(),
		name: z
			.string()
			.optional()
			.describe('Only snapshots with exactly this name, newest first.'),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'snapshots.get': z.strictObject({
		snapshotId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'snapshots.create': z.strictObject({
		sandboxId: segment,
		body: z.strictObject({
			name: z
				.string()
				.optional()
				.describe(
					"Unique in the environment among snapshots that are creating, or ready and not expired. A name held by such a snapshot is rejected with sandbox_snapshot_name_taken; any other snapshot's name can be reused.",
				),
		}),
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
	'snapshots.remove': z.strictObject({
		snapshotId: segment,
		env: z
			.string()
			.regex(/^[!-~](?:[ -~]*[!-~])?$/)
			.optional()
			.describe(
				'The environment or branch name, such as production or staging. When you leave it out: production, or the own environment of a signing key.',
			),
	}),
};
export const inngestEndpointOutputSchemas = {
	'account.get': z.looseObject({
		data: v2AccountRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'account.getUsage': z.looseObject({
		data: v2AccountUsageRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'apps.list': z.looseObject({
		data: z.array(v2AppRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'apps.get': z.looseObject({
		data: v2AppRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'apps.remove': z.looseObject({
		data: v2AppRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'apps.listSyncs': z.looseObject({
		data: z.array(v2SyncRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'apps.getSync': z.looseObject({
		data: v2SyncRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'apps.sync': z.looseObject({
		data: v2SyncAppDataRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.list': z.looseObject({
		data: z.array(v2FunctionRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'functions.listByApp': z.looseObject({
		data: z.array(v2FunctionRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'functions.get': z.looseObject({
		data: v2FunctionRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.invoke': z
		.looseObject({
			data: v2InvokeFunctionDataRecord.nullish(),
			metadata: v2ResponseMetadataRecord.nullish(),
		})
		.refine((reply) => Boolean(reply.data?.runId), {
			message: 'No runId in the reply',
		}),
	'functions.pause': z.looseObject({
		data: v2FunctionRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.resume': z.looseObject({
		data: v2FunctionRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.pauseMany': z.looseObject({
		data: z.array(v2FunctionPauseResultRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.resumeMany': z.looseObject({
		data: z.array(v2FunctionPauseResultRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.archive': z.looseObject({
		data: v2FunctionRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.unarchive': z.looseObject({
		data: v2FunctionRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'functions.getObjectState': z.looseObject({
		data: v2ObjectStateRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.listInboxEvents': z.looseObject({
		data: z.array(v2ObjectInboxEventRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.list': z.looseObject({
		data: z.array(v2FunctionRunRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'runs.listByFunction': z.looseObject({
		data: z.array(v2FunctionRunRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'runs.get': z.looseObject({
		data: v2FunctionRunRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.getTrace': z.looseObject({
		data: v2FunctionTraceRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.cancel': z.looseObject({
		data: v2CancelRunDataRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.rerun': z
		.looseObject({
			data: v2RerunDataRecord.nullish(),
			metadata: v2ResponseMetadataRecord.nullish(),
		})
		.refine((reply) => Boolean(reply.data?.runId), {
			message: 'No runId in the reply',
		}),
	'runs.addScores': z.looseObject({
		data: z.array(v2ScoreRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.cancelMany': z.looseObject({
		data: v2CancellationRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'runs.replay': z.looseObject({
		data: v2ReplayRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'events.list': z.looseObject({
		data: z.array(v2EventRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'events.get': z.looseObject({
		data: v2EventRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'events.listRuns': z.looseObject({
		data: z.array(v2FunctionRunRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'events.send': z
		.looseObject({
			data: v2SendEventDataRecord.nullish(),
			metadata: v2ResponseMetadataRecord.nullish(),
		})
		.refine((reply) => Boolean(reply.data?.eventId), {
			message: 'No eventId in the reply',
		}),
	'insights.listEventSchemas': z.looseObject({
		data: z.array(v2InsightsEventSchemaRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'insights.listTables': z.looseObject({
		data: z.array(v2InsightsTableRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'insights.query': z.looseObject({
		data: v2QueryInsightsDataRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'experiments.list': z.looseObject({
		data: z.array(v2ExperimentRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'experiments.listByFunction': z.looseObject({
		data: z.array(v2ExperimentRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'experiments.get': z.looseObject({
		data: v2ExperimentDetailRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'sessions.listKeys': z.looseObject({
		data: z.array(v2SessionKeyRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'sessions.list': z.looseObject({
		data: z.array(v2SessionGroupRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'sessions.listRuns': z.looseObject({
		data: z.array(v2SessionRunRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'envs.list': z.looseObject({
		data: z.array(v2EnvRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'envs.create': z.looseObject({
		data: v2EnvRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'envs.setArchived': z.looseObject({
		data: v2EnvRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'webhooks.list': z.looseObject({
		data: z.array(v2WebhookRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'webhooks.create': z
		.looseObject({
			data: v2WebhookRecord.nullish(),
			metadata: v2ResponseMetadataRecord.nullish(),
		})
		.refine((reply) => Boolean(reply.data?.url), {
			message: 'No url in the reply',
		}),
	'webhooks.update': z.looseObject({
		data: v2WebhookRecord.nullish(),
		metadata: v2ResponseMetadataRecord.nullish(),
	}),
	'keys.listEventKeys': z.looseObject({
		data: z.array(v2EventKeyRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'keys.listSigningKeys': z.looseObject({
		data: z.array(v2SigningKeyRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'compute.listLogs': z.looseObject({
		data: z.array(v2ComputeLogLineRecord),
		metadata: v2ResponseMetadataRecord.nullish(),
		page: v2PageRecord.nullish(),
	}),
	'builds.list': z.looseObject({ data: z.array(v2BuildRecord) }),
	'builds.get': z.looseObject({ data: v2BuildRecord.nullish() }),
	'builds.cancel': z.looseObject({ data: v2BuildRecord.nullish() }),
	'deploys.list': z.looseObject({ data: z.array(v2DeployRecord) }),
	'deploys.get': z.looseObject({ data: v2DeployRecord.nullish() }),
	'deploys.cancel': z.looseObject({ data: v2DeployRecord.nullish() }),
	'sandboxes.list': z.looseObject({
		data: z.array(v2SandboxRecord),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
		page: v2SandboxPageRecord.nullish(),
	}),
	'sandboxes.get': z.looseObject({
		data: v2SandboxRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'sandboxes.create': z.looseObject({
		data: v2SandboxRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'sandboxes.remove': z.looseObject({
		data: v2SandboxRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'sandboxes.pause': z.looseObject({
		data: v2SandboxRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'sandboxes.resume': z.looseObject({
		data: v2SandboxRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'sandboxes.exec': z.looseObject({
		data: v2ExecSandboxDataRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'sandboxes.readFile': FileOutputSchema,
	'sandboxes.writeFile': z.looseObject({
		data: v2WriteSandboxFileDataRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'processes.list': z.looseObject({
		data: z.array(v2SandboxProcessRecord),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
		page: v2SandboxPageRecord.nullish(),
	}),
	'processes.get': z.looseObject({
		data: v2SandboxProcessRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'processes.start': z.looseObject({
		data: v2SandboxProcessRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'processes.getOutput': z.looseObject({
		data: v2GetSandboxProcessOutputDataRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'processes.signal': z.record(z.string(), z.json()),
	'processes.wait': z.looseObject({
		data: v2SandboxProcessRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'snapshots.list': z.looseObject({
		data: z.array(v2SandboxSnapshotRecord),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
		page: v2SandboxPageRecord.nullish(),
	}),
	'snapshots.get': z.looseObject({
		data: v2SandboxSnapshotRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	'snapshots.create': z.looseObject({
		data: v2SandboxSnapshotRecord.nullish(),
		metadata: v2SandboxResponseMetadataRecord.nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'snapshots.remove': z.record(z.string(), z.json()),
};
