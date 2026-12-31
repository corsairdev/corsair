import { z } from 'zod';
import { route, SLOW_CALL_TIMEOUT_MS } from './route';
import {
	DeploymentScopedLocationSchema,
	EmptyResponseSchema,
	SafePathSegmentSchema,
} from './types';

/**
 * Calls to one deployment: its admin API (`/api/v1`,
 * https://docs.convex.dev/deployment-api) and its functions (`/api`,
 * https://docs.convex.dev/public-deployment-api), from the OpenAPI files in
 * Convex's `@convex-dev/platform` package.
 * Reply schemas describe what Convex sends. They never refuse a reply.
 */

const deploymentInfoResponseSchema = z.union([
	z.looseObject({
		teamId: z.number().int(),
		projectId: z.number().int(),
		projectName: z.string().nullable().optional(),
		projectSlug: z.string().nullable().optional(),
		id: z.number().int(),
		deploymentType: z.string(),
		reference: z.string().nullable().optional(),
		kind: z.literal('cloud'),
	}),
	z.looseObject({ kind: z.literal('selfHosted') }),
]);

const metricUnitSchema = z.string();

const windowUsageResponseSchema = z.looseObject({
	current_day: z.number(),
	current_month: z.number(),
});

const metricUsageResponseSchema = z.looseObject({
	unit: metricUnitSchema,
	usage: windowUsageResponseSchema,
});

const getCurrentUsageResponseSchema = z.looseObject({
	metrics: z.record(z.string(), metricUsageResponseSchema),
	seedStatus: z.string(),
});

const getCanonicalUrlsResponseSchema = z.looseObject({
	convexCloudUrl: z.string(),
	convexSiteUrl: z.string(),
});

const auditLogActorSchema = z.union([
	z.looseObject({ kind: z.literal('system') }),
	z.looseObject({ member_id: z.number().int(), kind: z.literal('member') }),
	z.looseObject({
		member_id: z.number().int().nullable().optional(),
		token_id: z.number().int(),
		client_id: z.string().nullable().optional(),
		kind: z.literal('token'),
	}),
]);

const deploymentAuditLogEventResponseSchema = z.looseObject({
	actor: auditLogActorSchema,
	action: z.string(),
	createTime: z.number().int(),
	metadata: z.json(),
	clientIp: z.string().nullable().optional(),
	clientUserAgent: z.string().nullable().optional(),
});

const paginationMetadataSchema = z.looseObject({
	hasMore: z.boolean(),
	nextCursor: z.string().nullable().optional(),
});

const listDeploymentAuditLogEventsResponseSchema = z.looseObject({
	items: z.array(deploymentAuditLogEventResponseSchema),
	pagination: paginationMetadataSchema,
});

const envVarResponseSchema = z.looseObject({
	name: z.string(),
	value: z.string().nullable().optional(),
	secret: z.boolean().nullable().optional(),
});

const listAllEnvVarsResponseSchema = z.looseObject({
	items: z.array(envVarResponseSchema),
});

const envVarChangeRequestSchema = z.strictObject({
	name: z.string(),
	value: z.string().nullable().optional(),
	secret: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Whether the variable is a secret: functions can read it, but the dashboard, the CLI and this API can only overwrite or delete it',
		),
});

const envVarStateResponseSchema = z.looseObject({
	secret: z.boolean().nullable(),
	detected: z.boolean().optional(),
});

const updateEnvVarResponseSchema = z.looseObject({
	name: z.string(),
	before: envVarStateResponseSchema.nullable(),
	after: envVarStateResponseSchema.nullable(),
	valueChanged: z.boolean().nullable(),
	detected: z.boolean().optional(),
});

const updateEnvVarsResponseSchema = z.looseObject({
	changes: z.array(updateEnvVarResponseSchema),
});

const usageLimitMetricSchema = z.string();

const usageLimitConfigResponseSchema = z.looseObject({
	id: z.string(),
	metric: usageLimitMetricSchema,
	window: z.string(),
	limitType: z.string(),
	limit: z.number().int(),
	enabled: z.boolean(),
});

const listUsageLimitsResponseSchema = z.looseObject({
	usageLimits: z.array(usageLimitConfigResponseSchema),
});

const usageLimitMetricInputSchema = z.enum([
	'functionCalls',
	'databaseIoGb',
	'dataEgressGb',
	'searchQueryGb',
	'queryMutationComputeGbHours',
	'actionComputeConvexGbHours',
	'actionComputeNodeJsGbHours',
	'actionComputeCpuGbHours',
	'aiGatewayCostDollars',
]);

const usageLimitResponseSchema = z.looseObject({
	usageLimit: usageLimitConfigResponseSchema,
});

const logStreamStatusSchema = z.union([
	z.looseObject({ type: z.literal('pending') }),
	z.looseObject({ type: z.literal('restarting') }),
	z.looseObject({ reason: z.string(), type: z.literal('failed') }),
	z.looseObject({ type: z.literal('active') }),
	z.looseObject({ type: z.literal('deleting') }),
]);

const datadogSiteLocationSchema = z.string();

const logTopicSchema = z.string();

const axiomAttributeSchema = z.looseObject({
	key: z.string(),
	value: z.string(),
});

const tableSelectionSchema = z.union([
	z.object({ _other: z.string() }).catchall(z.string()),
	z.literal('excluded'),
]);

const componentSelectionSchema = z.union([
	z.object({ _other: z.string() }).catchall(tableSelectionSchema),
	z.literal('excluded'),
]);

const selectionSchema = z
	.object({ _other: z.string() })
	.catchall(componentSelectionSchema);

const logStreamConfigSchema = z.union([
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		siteLocation: datadogSiteLocationSchema,
		ddTags: z.array(z.string()),
		service: z.string().nullable().optional(),
		topics: z.array(logTopicSchema).nullable().optional(),
		logStreamType: z.literal('datadog'),
	}),
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		url: z.string(),
		format: z.string(),
		hmacSecret: z.string(),
		topics: z.array(logTopicSchema).nullable().optional(),
		logStreamType: z.literal('webhook'),
	}),
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		datasetName: z.string(),
		attributes: z.array(axiomAttributeSchema),
		ingestUrl: z.string().nullable().optional(),
		topics: z.array(logTopicSchema).nullable().optional(),
		logStreamType: z.literal('axiom'),
	}),
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		tags: z.record(z.string(), z.string()).nullable().optional(),
		logStreamType: z.literal('sentry'),
	}),
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		host: z.string().nullable().optional(),
		serviceName: z.string().nullable().optional(),
		topics: z.array(logTopicSchema).nullable().optional(),
		logStreamType: z.literal('postHogLogs'),
	}),
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		host: z.string().nullable().optional(),
		logStreamType: z.literal('postHogErrorTracking'),
	}),
	z.looseObject({
		id: z.string(),
		status: logStreamStatusSchema,
		bucket: z.string(),
		region: z.string(),
		prefix: z.string().nullable().optional(),
		roleArn: z.string(),
		roleExternalId: z.string(),
		selection: selectionSchema,
		logStreamType: z.literal('s3Export'),
	}),
]);

const datadogSiteLocationInputSchema = z.enum([
	'US1',
	'US3',
	'US5',
	'EU',
	'US1_FED',
	'US2_FED',
	'AP1',
	'AP2',
	'UK1',
]);

const logTopicInputSchema = z.enum([
	'verification',
	'console',
	'function_execution',
	'exception',
	'audit_log',
	'scheduler_stats',
	'scheduled_job_lag',
	'current_storage_usage',
	'concurrency_stats',
	'storage_api_bandwidth',
	'ai_gateway_usage',
	'log_stream_egress',
	'custom_audit',
	's3_export_stats',
]);

const axiomAttributeInputSchema = z.strictObject({
	key: z.string(),
	value: z.string(),
});

const tableSelectionInputSchema = z.union([
	z
		.object({
			_other: z
				.enum(['excluded', 'included'])
				.describe('Whether columns not explicitly listed are exported'),
		})
		.catchall(z.enum(['excluded', 'included'])),
	z.literal('excluded'),
]);

const componentSelectionInputSchema = z.union([
	z
		.object({
			_other: z
				.enum(['excluded', 'included'])
				.describe('Whether tables not explicitly listed are exported'),
		})
		.catchall(tableSelectionInputSchema),
	z.literal('excluded'),
]);

const selectionInputSchema = z
	.object({
		_other: z
			.enum(['excluded', 'included'])
			.describe('Whether components not explicitly listed are exported'),
	})
	.catchall(componentSelectionInputSchema);

const createLogStreamArgsSchema = z.discriminatedUnion('logStreamType', [
	z.strictObject({
		siteLocation: datadogSiteLocationInputSchema.describe(
			'Location of your Datadog deployment',
		),
		ddApiKey: z.string().describe('Datadog API key for authentication'),
		ddTags: z
			.array(z.string())
			.describe('Optional comma-separated list of tags'),
		service: z
			.string()
			.nullable()
			.optional()
			.describe('Service name used as a special tag in Datadog'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('datadog'),
	}),
	z.strictObject({
		url: z.string().describe('URL to send logs to'),
		format: z
			.enum(['json', 'jsonl'])
			.describe('Format for the webhook payload'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('webhook'),
	}),
	z.strictObject({
		apiKey: z.string().describe('Axiom API key for authentication'),
		datasetName: z.string().describe('Name of the dataset in Axiom'),
		attributes: z
			.array(axiomAttributeInputSchema)
			.describe('Optional list of attributes'),
		ingestUrl: z
			.string()
			.nullable()
			.optional()
			.describe('Optional ingest endpoint for Axiom'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('axiom'),
	}),
	z.strictObject({
		dsn: z
			.string()
			.describe('Sentry Data Source Name (DSN) to route exceptions to'),
		tags: z
			.record(z.string(), z.string())
			.nullable()
			.optional()
			.describe('Tags to add to all events routed to Sentry'),
		logStreamType: z.literal('sentry'),
	}),
	z.strictObject({
		apiKey: z.string().describe('PostHog project token'),
		host: z.string().nullable().optional().describe('PostHog host URL'),
		serviceName: z
			.string()
			.nullable()
			.optional()
			.describe('OTLP service.name attribute'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('postHogLogs'),
	}),
	z.strictObject({
		apiKey: z.string().describe('PostHog project token'),
		host: z.string().nullable().optional().describe('PostHog host URL'),
		logStreamType: z.literal('postHogErrorTracking'),
	}),
	z.strictObject({
		bucket: z.string().describe('Name of the S3 bucket to mirror into'),
		region: z.string().describe('AWS region the bucket lives in, e.g'),
		prefix: z
			.string()
			.nullable()
			.optional()
			.describe('Folder in the bucket to put the export under'),
		roleArn: z
			.string()
			.optional()
			.describe('ARN of the IAM role Convex assumes to write'),
		selection: selectionInputSchema.nullable().optional(),
		logStreamType: z.literal('s3Export'),
	}),
]);

const createLogStreamResponseSchema = z.union([
	z.looseObject({
		id: z.string(),
		hmacSecret: z.string(),
		logStreamType: z.literal('webhook'),
	}),
	z.looseObject({ id: z.string(), logStreamType: z.literal('datadog') }),
	z.looseObject({ id: z.string(), logStreamType: z.literal('axiom') }),
	z.looseObject({ id: z.string(), logStreamType: z.literal('sentry') }),
	z.looseObject({ id: z.string(), logStreamType: z.literal('postHogLogs') }),
	z.looseObject({
		id: z.string(),
		logStreamType: z.literal('postHogErrorTracking'),
	}),
	z.looseObject({
		id: z.string(),
		roleExternalId: z.string(),
		logStreamType: z.literal('s3Export'),
	}),
]);

const updateLogStreamArgsSchema = z.discriminatedUnion('logStreamType', [
	z.strictObject({
		siteLocation: datadogSiteLocationInputSchema.nullable().optional(),
		ddApiKey: z
			.string()
			.nullable()
			.optional()
			.describe('Datadog API key for authentication'),
		ddTags: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Optional comma-separated list of tags'),
		service: z
			.string()
			.nullable()
			.optional()
			.describe('Service name used as a special tag in Datadog'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('datadog'),
	}),
	z.strictObject({
		url: z.string().nullable().optional().describe('URL to send logs to'),
		format: z.enum(['json', 'jsonl']).nullable().optional(),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('webhook'),
	}),
	z.strictObject({
		apiKey: z
			.string()
			.nullable()
			.optional()
			.describe('Axiom API key for authentication'),
		datasetName: z
			.string()
			.nullable()
			.optional()
			.describe('Name of the dataset in Axiom'),
		attributes: z
			.array(axiomAttributeInputSchema)
			.nullable()
			.optional()
			.describe('Optional list of attributes'),
		ingestUrl: z
			.string()
			.nullable()
			.optional()
			.describe('Optional ingest endpoint for Axiom'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('axiom'),
	}),
	z.strictObject({
		dsn: z
			.string()
			.nullable()
			.optional()
			.describe('Sentry Data Source Name (DSN) to route exceptions to'),
		tags: z
			.record(z.string(), z.string())
			.nullable()
			.optional()
			.describe('Tags to add to all events routed to Sentry'),
		logStreamType: z.literal('sentry'),
	}),
	z.strictObject({
		apiKey: z.string().nullable().optional().describe('PostHog project token'),
		host: z.string().nullable().optional().describe('PostHog host URL'),
		serviceName: z
			.string()
			.nullable()
			.optional()
			.describe('OTLP service.name attribute'),
		topics: z
			.array(logTopicInputSchema)
			.nullable()
			.optional()
			.describe('The topics this log stream is subscribed to'),
		logStreamType: z.literal('postHogLogs'),
	}),
	z.strictObject({
		apiKey: z.string().nullable().optional().describe('PostHog project token'),
		host: z.string().nullable().optional().describe('PostHog host URL'),
		logStreamType: z.literal('postHogErrorTracking'),
	}),
	z.strictObject({
		roleArn: z
			.string()
			.nullable()
			.optional()
			.describe('ARN of the IAM role Convex assumes to write'),
		selection: selectionInputSchema.nullable().optional(),
		logStreamType: z.literal('s3Export'),
	}),
]);

const rotateLogStreamSecretResponseSchema = z.looseObject({
	hmacSecret: z.string(),
	logStreamType: z.literal('webhook'),
});

const importPlanTableSchema = z.looseObject({
	componentPath: z.string().nullable(),
	tableName: z.string(),
	existingDocuments: z.number().int(),
	documentsToAdd: z.number().int(),
	documentsToDelete: z.number().int(),
});

const importPlanSchema = z.looseObject({
	tables: z.array(importPlanTableSchema),
});

const importProgressSchema = z.looseObject({ message: z.string() });

const importResultSchema = z.looseObject({
	documentsWritten: z.number().int(),
});

const importErrorSchema = z.looseObject({ message: z.string() });

const backupErrorSchema = z.looseObject({ message: z.string() });

const backupSchema = z.union([
	z.looseObject({
		id: z.string(),
		sourceDeploymentName: z.string(),
		includeStorage: z.boolean(),
		requestedTime: z.number().int(),
		expirationTime: z.number().int(),
		state: z.literal('requested'),
	}),
	z.looseObject({
		id: z.string(),
		sourceDeploymentName: z.string(),
		includeStorage: z.boolean(),
		requestedTime: z.number().int(),
		startTime: z.number().int(),
		expirationTime: z.number().int(),
		progressMessage: z.string().nullable(),
		state: z.literal('inProgress'),
	}),
	z.looseObject({
		id: z.string(),
		sourceDeploymentName: z.string(),
		includeStorage: z.boolean(),
		requestedTime: z.number().int(),
		startTime: z.number().int(),
		completedTime: z.number().int(),
		expirationTime: z.number().int(),
		sizeBytes: z.number().int(),
		state: z.literal('complete'),
	}),
	z.looseObject({
		id: z.string(),
		sourceDeploymentName: z.string(),
		includeStorage: z.boolean(),
		requestedTime: z.number().int(),
		startTime: z.number().int(),
		failedTime: z.number().int(),
		error: backupErrorSchema.optional(),
		state: z.literal('failed'),
	}),
	z.looseObject({
		id: z.string(),
		sourceDeploymentName: z.string(),
		includeStorage: z.boolean(),
		requestedTime: z.number().int(),
		startTime: z.number().int().nullable(),
		canceledTime: z.number().int(),
		state: z.literal('canceled'),
	}),
]);

const listBackupsResponseSchema = z.looseObject({
	backups: z.array(backupSchema),
	pagination: paginationMetadataSchema,
});

const restoreBackupResponseSchema = z.looseObject({ importId: z.string() });

const backupScheduleDaySchema = z.string();

const backupScheduleDayInputSchema = z.enum([
	'sunday',
	'monday',
	'tuesday',
	'wednesday',
	'thursday',
	'friday',
	'saturday',
]);

const dataSyncSnapshottingSchema = z.looseObject({
	type: z.literal('snapshotting'),
});

const dataSyncStaleSchema = z.looseObject({
	type: z.literal('stale'),
	snapshotTs: z.number().int(),
});

const dataSyncUpToDateSchema = z.looseObject({
	type: z.literal('upToDate'),
	snapshotTs: z.number().int(),
});

const dataSyncStatusSchema = z.union([
	dataSyncSnapshottingSchema,
	dataSyncStaleSchema,
	dataSyncUpToDateSchema,
]);

const dataSyncTruncateSchema = z.looseObject({
	component: z.string(),
	table: z.string(),
});

const dataSyncValueSchema = z.looseObject({
	component: z.string(),
	table: z.string(),
	ts: z.number().int(),
	deleted: z.boolean(),
	value: z.record(z.string(), z.json()),
});

const dataSyncResponseSchema = z.looseObject({
	status: dataSyncStatusSchema,
	truncates: z.array(dataSyncTruncateSchema),
	values: z.array(dataSyncValueSchema),
	syncId: z.string(),
	pagination: paginationMetadataSchema,
});

const activeDataSyncSnapshottingSchema = z.looseObject({
	type: z.literal('snapshotting'),
	numTablesSynced: z.number().int(),
	totalTables: z.number().int(),
	currentComponent: z.string(),
	currentTable: z.string(),
	numDocumentsInCurrentTable: z.number().int(),
	totalDocumentsInCurrentTable: z.number().int(),
	numDocumentsSynced: z.number().int(),
	totalDocuments: z.number().int(),
});

const activeDataSyncStaleSchema = z.looseObject({
	type: z.literal('stale'),
	totalTables: z.number().int(),
	numDocumentsSynced: z.number().int(),
	syncedTs: z.number().int(),
});

const activeDataSyncUpToDateSchema = z.looseObject({
	type: z.literal('upToDate'),
	totalTables: z.number().int(),
	numDocumentsSynced: z.number().int(),
	syncedTs: z.number().int(),
});

const activeDataSyncStatusSchema = z.union([
	activeDataSyncSnapshottingSchema,
	activeDataSyncStaleSchema,
	activeDataSyncUpToDateSchema,
]);

const activeDataSyncSchema = z.looseObject({
	syncId: z.string(),
	lastUpdated: z.number().int(),
	status: activeDataSyncStatusSchema,
});

const listActiveSyncsResponseSchema = z.looseObject({
	syncs: z.array(activeDataSyncSchema),
	pagination: paginationMetadataSchema,
});

const udfResponseSchema = z.union([
	z.looseObject({
		value: z.json(),
		logLines: z.array(z.string()).optional(),
		status: z.literal('success'),
	}),
	z.looseObject({
		errorMessage: z.string(),
		errorData: z.json().nullable().optional(),
		logLines: z.array(z.string()).optional(),
		status: z.literal('error'),
	}),
]);

export const deploymentRoutes = {
	'deployment.getInfo': route({
		api: 'deployment',
		method: 'GET',
		path: '/deployment_info',
		riskLevel: 'read',
		description: "Get a deployment's project, team and type",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: deploymentInfoResponseSchema,
	}),
	'deployment.getCurrentUsage': route({
		api: 'deployment',
		method: 'GET',
		path: '/get_current_usage',
		riskLevel: 'read',
		description:
			"Get a deployment's usage for today and this month, per metric",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: getCurrentUsageResponseSchema,
	}),
	'deployment.getCanonicalUrls': route({
		api: 'deployment',
		method: 'GET',
		path: '/get_canonical_urls',
		riskLevel: 'read',
		description: 'Get the addresses a deployment uses for itself',
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: getCanonicalUrlsResponseSchema,
	}),
	'deployment.updateCanonicalUrl': route({
		api: 'deployment',
		method: 'POST',
		path: '/update_canonical_url',
		riskLevel: 'write',
		description: 'Set or clear the address a deployment uses for itself',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			requestDestination: z
				.enum(['convexCloud', 'convexSite'])
				.describe(
					'Whether to update the canonical URL for convex.cloud or convex.site',
				),
			url: z.string().nullable().optional().describe('The new canonical URL'),
		}),
		output: EmptyResponseSchema,
	}),
	'deployment.listAuditLogEvents': route({
		api: 'deployment',
		method: 'GET',
		path: '/list_audit_log_events',
		riskLevel: 'read',
		description:
			'List who changed what in a deployment since a time. Needs a paid Convex plan.',
		query: ['from', 'limit', 'cursor'],
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			from: z
				.number()
				.int()
				.describe(
					'Only return events on or after this time, in milliseconds since epoch',
				),
			limit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Maximum number of events to return (defaults to 15, capped at 100)',
				),
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Cursor from a previous response to fetch the next page'),
		}),
		output: listDeploymentAuditLogEventsResponseSchema,
	}),
	'deployment.pause': route({
		api: 'deployment',
		method: 'POST',
		path: '/pause_deployment',
		riskLevel: 'destructive',
		description:
			'Stop a deployment. Its functions return errors until deployment.unpause. No data is deleted',
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: EmptyResponseSchema,
	}),
	'deployment.unpause': route({
		api: 'deployment',
		method: 'POST',
		path: '/unpause_deployment',
		riskLevel: 'write',
		description:
			'Start a paused deployment again. Scheduled jobs that waited run now',
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: EmptyResponseSchema,
	}),
	'environmentVariables.list': route({
		api: 'deployment',
		method: 'GET',
		path: '/environment_variables',
		riskLevel: 'read',
		description:
			"List a deployment's environment variables with their values. A secret is listed without its value",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: listAllEnvVarsResponseSchema,
	}),
	'environmentVariables.update': route({
		api: 'deployment',
		method: 'PATCH',
		path: '/environment_variables',
		riskLevel: 'write',
		description:
			'Set or delete environment variables on a deployment. With dryRun it only says what would change',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			changes: z
				.array(envVarChangeRequestSchema)
				.describe('The changes to apply, unsets first'),
			dryRun: z
				.boolean()
				.optional()
				.describe('Report what the changes would do without applying them'),
		}),
		output: updateEnvVarsResponseSchema,
	}),
	'usageLimits.list': route({
		api: 'deployment',
		method: 'GET',
		path: '/list_usage_limits',
		riskLevel: 'read',
		description: "List a deployment's usage limits",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: listUsageLimitsResponseSchema,
	}),
	'usageLimits.create': route({
		api: 'deployment',
		method: 'POST',
		path: '/create_usage_limit',
		riskLevel: 'write',
		description:
			'Add a usage limit that warns, or disables the deployment, when a metric passes it. Development deployments take only disable',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			metric: usageLimitMetricInputSchema,
			window: z.enum(['day', 'month']),
			limitType: z.enum(['warning', 'disable']),
			limit: z.number().int(),
			enabled: z.boolean(),
		}),
		output: usageLimitResponseSchema,
	}),
	'usageLimits.update': route({
		api: 'deployment',
		method: 'POST',
		path: '/update_usage_limit/{id}',
		riskLevel: 'write',
		description: 'Replace a usage limit',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('id of the usage limit to update'),
			...DeploymentScopedLocationSchema,
			metric: usageLimitMetricInputSchema,
			window: z.enum(['day', 'month']),
			limitType: z.enum(['warning', 'disable']),
			limit: z.number().int(),
			enabled: z.boolean(),
		}),
		output: usageLimitResponseSchema,
	}),
	'usageLimits.delete': route({
		api: 'deployment',
		method: 'POST',
		path: '/delete_usage_limit/{id}',
		riskLevel: 'destructive',
		description: 'Delete a usage limit',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('id of the usage limit to delete'),
			...DeploymentScopedLocationSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'integrations.list': route({
		api: 'deployment',
		method: 'GET',
		path: '/integrations',
		riskLevel: 'read',
		description:
			"List a deployment's log streams, error tracking and S3 export",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: z.array(logStreamConfigSchema),
	}),
	'integrations.get': route({
		api: 'deployment',
		method: 'GET',
		path: '/integrations/{id}',
		riskLevel: 'read',
		description: 'Get one integration of a deployment',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('id of the integration to retrieve'),
			...DeploymentScopedLocationSchema,
		}),
		output: logStreamConfigSchema,
	}),
	'integrations.create': route({
		api: 'deployment',
		method: 'POST',
		path: '/integrations',
		riskLevel: 'write',
		description:
			"Send a deployment's logs or data to Datadog, Axiom, Sentry, PostHog, S3 or a webhook. Needs a paid Convex plan.",
		bodyField: 'integration',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			integration: createLogStreamArgsSchema,
		}),
		output: createLogStreamResponseSchema,
	}),
	'integrations.update': route({
		api: 'deployment',
		method: 'PATCH',
		path: '/integrations/{id}',
		riskLevel: 'write',
		description: 'Change an integration. A field you leave out stays as it is',
		bodyField: 'integration',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('id of the integration to update'),
			...DeploymentScopedLocationSchema,
			integration: updateLogStreamArgsSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'integrations.delete': route({
		api: 'deployment',
		method: 'DELETE',
		path: '/integrations/{id}',
		riskLevel: 'destructive',
		description: 'Delete an integration',
		irreversible: true,
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('id of the integration to delete'),
			...DeploymentScopedLocationSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'integrations.rotateWebhookSecret': route({
		api: 'deployment',
		method: 'POST',
		path: '/integrations/{id}/rotate_webhook_secret',
		riskLevel: 'destructive',
		description:
			"Replace a webhook integration's signing secret. The old secret stops working",
		irreversible: true,
		input: z.strictObject({
			id: SafePathSegmentSchema.describe(
				'id of the webhook integration for which to rotate the secret',
			),
			...DeploymentScopedLocationSchema,
		}),
		output: rotateLogStreamSecretResponseSchema,
	}),
	'imports.get': route({
		api: 'deployment',
		method: 'GET',
		path: '/imports/{id}',
		riskLevel: 'read',
		description:
			"Get an import's state, and its plan while it waits for imports.confirm",
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Import job ID'),
			...DeploymentScopedLocationSchema,
		}),
		output: z.union([
			z.looseObject({
				state: z.literal('uploading'),
				importId: z.string(),
				createdAt: z.string(),
			}),
			z.looseObject({
				state: z.literal('preparing'),
				importId: z.string(),
				createdAt: z.string(),
			}),
			z.looseObject({
				plan: importPlanSchema.optional(),
				state: z.literal('awaiting_confirmation'),
				importId: z.string(),
				createdAt: z.string(),
			}),
			z.looseObject({
				progress: importProgressSchema,
				state: z.literal('running'),
				importId: z.string(),
				createdAt: z.string(),
			}),
			z.looseObject({
				result: importResultSchema,
				state: z.literal('completed'),
				importId: z.string(),
				createdAt: z.string(),
			}),
			z.looseObject({
				error: importErrorSchema,
				state: z.literal('failed'),
				importId: z.string(),
				createdAt: z.string(),
			}),
		]),
	}),
	'imports.completeUpload': route({
		api: 'deployment',
		method: 'POST',
		path: '/imports/{id}/complete_upload',
		riskLevel: 'write',
		description: 'Say that every part of an import file is uploaded',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Import job ID'),
			...DeploymentScopedLocationSchema,
			partCount: z.number().int(),
			totalBytes: z
				.number()
				.int()
				.describe('Combined size of all parts in bytes'),
		}),
		output: EmptyResponseSchema,
	}),
	'imports.confirm': route({
		api: 'deployment',
		method: 'POST',
		path: '/imports/{id}/confirm',
		riskLevel: 'destructive',
		description:
			'Run an import after its plan was reviewed. Depending on its mode it adds to or replaces tables',
		irreversible: true,
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Import job ID'),
			...DeploymentScopedLocationSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'imports.cancel': route({
		api: 'deployment',
		method: 'POST',
		path: '/imports/{id}/cancel',
		riskLevel: 'write',
		description: 'Cancel an import that has not finished',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Import job ID'),
			...DeploymentScopedLocationSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'backups.list': route({
		api: 'deployment',
		method: 'GET',
		path: '/backups',
		riskLevel: 'read',
		description: "List a deployment's backups, newest first",
		query: ['limit', 'cursor'],
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			limit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Maximum number of backups to return'),
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Cursor from a previous response to fetch the next page'),
		}),
		output: listBackupsResponseSchema,
	}),
	'backups.get': route({
		api: 'deployment',
		method: 'GET',
		path: '/backups/{id}',
		riskLevel: 'read',
		description: 'Get one backup and its state',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Backup ID'),
			...DeploymentScopedLocationSchema,
		}),
		output: backupSchema,
	}),
	'backups.request': route({
		api: 'deployment',
		method: 'POST',
		path: '/backups/request',
		riskLevel: 'write',
		description: 'Start a backup of a deployment. Follow it with backups.get',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			includeStorage: z
				.boolean()
				.optional()
				.describe('Whether to include file storage'),
		}),
		output: backupSchema,
	}),
	'backups.cancel': route({
		api: 'deployment',
		method: 'POST',
		path: '/backups/{id}/cancel',
		riskLevel: 'write',
		description: 'Cancel a backup that has not finished',
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Backup ID'),
			...DeploymentScopedLocationSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'backups.delete': route({
		api: 'deployment',
		method: 'DELETE',
		path: '/backups/{id}',
		riskLevel: 'destructive',
		description: 'Delete a completed backup',
		irreversible: true,
		input: z.strictObject({
			id: SafePathSegmentSchema.describe('Backup ID'),
			...DeploymentScopedLocationSchema,
		}),
		output: EmptyResponseSchema,
	}),
	'backups.restore': route({
		api: 'deployment',
		method: 'POST',
		path: '/backups/restore',
		riskLevel: 'write',
		description:
			"Prepare to replace all of a deployment's tables with a backup. Nothing changes until imports.confirm",
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			backupId: z.string().describe('The ID of a completed, unexpired backup'),
			sourceDeploymentName: z
				.string()
				.optional()
				.describe('If provided, restore from this deployment'),
		}),
		output: restoreBackupResponseSchema,
	}),
	'backups.getSchedule': route({
		api: 'deployment',
		method: 'GET',
		path: '/backups/schedule',
		riskLevel: 'read',
		description: "Get a deployment's backup schedule, or null when it has none",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: z
			.union([
				z.looseObject({
					frequency: z.literal('daily'),
					hourUtc: z.number().int(),
					minuteUtc: z.number().int(),
					expirationDeltaSecs: z.number().int(),
					includeStorage: z.boolean(),
					nextRun: z.number().int(),
				}),
				z.looseObject({
					dayOfWeek: backupScheduleDaySchema,
					frequency: z.literal('weekly'),
					hourUtc: z.number().int(),
					minuteUtc: z.number().int(),
					expirationDeltaSecs: z.number().int(),
					includeStorage: z.boolean(),
					nextRun: z.number().int(),
				}),
			])
			.nullable(),
	}),
	'backups.setSchedule': route({
		api: 'deployment',
		method: 'PUT',
		path: '/backups/schedule',
		riskLevel: 'write',
		description:
			'Back up a deployment every day or every week. Needs a paid Convex plan.',
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			frequency: z.enum(['daily', 'weekly']),
			dayOfWeek: backupScheduleDayInputSchema
				.optional()
				.describe('The day, for a weekly schedule'),
			hourUtc: z.number().int().describe('Hour of the day in UTC'),
			minuteUtc: z.number().int().describe('Minute of the hour in UTC'),
			expirationDeltaSecs: z
				.number()
				.int()
				.optional()
				.describe('How long to keep each backup, in seconds'),
			includeStorage: z
				.boolean()
				.optional()
				.describe('Whether to include file storage in each backup'),
		}),
		output: z.union([
			z.looseObject({
				frequency: z.literal('daily'),
				hourUtc: z.number().int(),
				minuteUtc: z.number().int(),
				expirationDeltaSecs: z.number().int(),
				includeStorage: z.boolean(),
				nextRun: z.number().int(),
			}),
			z.looseObject({
				dayOfWeek: backupScheduleDaySchema,
				frequency: z.literal('weekly'),
				hourUtc: z.number().int(),
				minuteUtc: z.number().int(),
				expirationDeltaSecs: z.number().int(),
				includeStorage: z.boolean(),
				nextRun: z.number().int(),
			}),
		]),
	}),
	'backups.deleteSchedule': route({
		api: 'deployment',
		method: 'DELETE',
		path: '/backups/schedule',
		riskLevel: 'destructive',
		description: "Stop a deployment's scheduled backups",
		input: z.strictObject({ ...DeploymentScopedLocationSchema }),
		output: EmptyResponseSchema,
	}),
	'data.sync': route({
		api: 'deployment',
		method: 'POST',
		path: '/data/sync',
		riskLevel: 'read',
		description:
			'Export documents page by page: everything first, then only what changed since the last cursor. Needs a paid Convex plan.',
		repeatable: true,
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Opaque cursor returned by a previous call'),
			selection: selectionInputSchema
				.optional()
				.describe('When set, only sync the selected subset of the data'),
		}),
		output: dataSyncResponseSchema,
	}),
	'data.listActiveSyncs': route({
		api: 'deployment',
		method: 'GET',
		path: '/data/list_active_syncs',
		riskLevel: 'read',
		description:
			'List the data syncs of the last 3 days and how far each one is. Needs a paid Convex plan.',
		query: ['limit', 'cursor'],
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			limit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Maximum number of syncs to return (defaults to 50, capped at 100)',
				),
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Cursor from a previous response to fetch the next page'),
		}),
		output: listActiveSyncsResponseSchema,
	}),
	'data.getActiveSync': route({
		api: 'deployment',
		method: 'GET',
		path: '/data/sync/{sync_id}',
		riskLevel: 'read',
		description: 'Get how far one data sync is. Needs a paid Convex plan.',
		input: z.strictObject({
			sync_id: SafePathSegmentSchema.describe(
				'`syncId` of the sync, as returned by /data/sync',
			),
			...DeploymentScopedLocationSchema,
		}),
		output: activeDataSyncSchema,
	}),
	'functions.query': route({
		api: 'functions',
		method: 'POST',
		path: '/query',
		riskLevel: 'read',
		description: "Run one of the app's query functions",
		repeatable: true,
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			path: z.string(),
			args: z
				.record(z.string(), z.json())
				.default({})
				.describe("The function's arguments"),
			format: z.string().nullable().optional(),
		}),
		output: udfResponseSchema,
	}),
	'functions.queryAtTimestamp': route({
		api: 'functions',
		method: 'POST',
		path: '/query_at_ts',
		riskLevel: 'read',
		description:
			'Run a query function as of a timestamp from deployment.getQueryTimestamp',
		repeatable: true,
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			path: z.string(),
			args: z
				.record(z.string(), z.json())
				.default({})
				.describe("The function's arguments"),
			ts: z.string(),
			format: z.string().nullable().optional(),
		}),
		output: udfResponseSchema,
	}),
	'functions.mutation': route({
		api: 'functions',
		method: 'POST',
		path: '/mutation',
		riskLevel: 'write',
		description:
			"Run one of the app's mutation functions, which can change or delete data",
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			path: z.string(),
			args: z
				.record(z.string(), z.json())
				.default({})
				.describe("The function's arguments"),
			format: z.string().nullable().optional(),
		}),
		output: udfResponseSchema,
	}),
	'functions.action': route({
		api: 'functions',
		method: 'POST',
		path: '/action',
		riskLevel: 'write',
		description:
			"Run one of the app's action functions, which can call other services",
		timeoutMs: SLOW_CALL_TIMEOUT_MS,
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			path: z.string(),
			args: z
				.record(z.string(), z.json())
				.default({})
				.describe("The function's arguments"),
			format: z.string().nullable().optional(),
		}),
		output: udfResponseSchema,
	}),
	'functions.run': route({
		api: 'functions',
		method: 'POST',
		path: '/function',
		riskLevel: 'write',
		description:
			'Run a function by name when you do not know if it is a query, a mutation or an action',
		timeoutMs: SLOW_CALL_TIMEOUT_MS,
		input: z.strictObject({
			...DeploymentScopedLocationSchema,
			componentPath: z.string().nullable().optional(),
			path: z.string(),
			args: z
				.record(z.string(), z.json())
				.default({})
				.describe("The function's arguments"),
			format: z.string().nullable().optional(),
		}),
		output: udfResponseSchema,
	}),
} as const;
