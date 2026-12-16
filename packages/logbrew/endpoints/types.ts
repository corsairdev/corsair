import { z } from 'zod';

// ── Shared pieces ────────────────────────────────────────────────────────────

const Severity = z.enum(['info', 'warning', 'error', 'critical']);

// unknown: attributes are whatever the application attached to the signal.
const Attributes = z.record(z.string(), z.unknown());

/** The read LogBrew suggests next, such as `inspect_trace` → `trace_summary`. */
const NextAction = z.object({ code: z.string(), target: z.string() });

const Triage = z.object({
	effective_severity: Severity,
	ignored: z.boolean(),
	rule_applied: z.boolean(),
});

/**
 * `since` takes a compact duration (`30m`, `24h`, `7d`) or an RFC3339
 * timestamp; `until` is an RFC3339 timestamp and is exclusive.
 */
const TimeRange = {
	since: z
		.string()
		.min(1)
		.optional()
		.describe('Start: a duration such as 24h or 7d, or an RFC3339 time'),
	until: z
		.string()
		.min(1)
		.optional()
		.describe('Exclusive end as an RFC3339 time'),
};

/**
 * One project, or an exact set of 2 to 50. Leave both out to read every
 * project the token can read.
 */
const ProjectScope = {
	project_id: z.string().min(1).optional().describe('Read 1 project'),
	project_ids: z
		.array(z.string().min(1))
		.min(2)
		.max(50)
		.optional()
		.describe('Read an exact set of 2 to 50 projects'),
};

/** Exact values the SDK sends. */
const SignalFilters = {
	service_name: z.string().min(1).optional(),
	release: z.string().min(1).optional(),
	environment: z.string().min(1).optional(),
};

const Limit = (max: number) => z.number().int().min(1).max(max).optional();

/** Pass `next_cursor` from the previous page; `null` means the last page. */
const TimeIdCursor = z.object({ time: z.string(), id: z.string() });
const TraceCursor = z.object({ time: z.string(), trace_id: z.string() });
const ReleaseCursor = z.object({
	time: z.string(),
	project_id: z.string(),
	release: z.string(),
	environment: z.string(),
	service_name: z.string(),
});

function withScopeRule<T extends z.ZodObject>(schema: T) {
	return schema.refine(
		(value) => !(value.project_id && value.project_ids),
		'Send project_id or project_ids, not both',
	);
}

// ── Projects ─────────────────────────────────────────────────────────────────

const ProjectsListInputSchema = z.object({});

const ProjectSchema = z.object({
	id: z.string(),
	name: z.string(),
	provider: z.string().nullish(),
	provider_project_id: z.string().nullish(),
	provider_project_slug: z.string().nullish(),
	is_active: z.boolean().nullish(),
	access: z
		.object({
			kind: z.string(),
			organization_id: z.string().nullable(),
			role_id: z.string().nullish(),
			role_name: z.string().nullish(),
			permissions: z.array(z.string()),
		})
		.nullish(),
	language: z.string().nullish(),
	setup_status: z.string().nullish(),
	setup_started_at: z.string().nullish(),
	first_telemetry_seen_at: z.string().nullish(),
	last_seen_at: z.string().nullish(),
	last_release: z.string().nullish(),
	last_environment: z.string().nullish(),
	created_at: z.string(),
});

const ProjectsListResponseSchema = z.array(ProjectSchema);

// ── Issues ───────────────────────────────────────────────────────────────────

const IssueStatus = z.enum(['unresolved', 'resolved', 'archived']);

const IssuesListInputSchema = withScopeRule(
	z.object({
		...ProjectScope,
		...SignalFilters,
		...TimeRange,
		status: IssueStatus.optional(),
		severity: Severity.optional(),
		priority: z.enum(['high', 'medium', 'low']).optional(),
		assignee: z
			.string()
			.min(1)
			.optional()
			.describe('me, none, my_teams, a user ID, or team:<team_id>'),
		limit: Limit(500),
		cursor: TimeIdCursor.nullish(),
	}),
);

const IssueAssigneeSchema = z.discriminatedUnion('type', [
	z.object({
		type: z.literal('user'),
		user_id: z.string(),
		name: z.string().nullable(),
		email: z.string(),
	}),
	z.object({
		type: z.literal('team'),
		team_id: z.string(),
		slug: z.string(),
		name: z.string(),
	}),
]);

/** An issue in response version 4: status, priority and a typed assignee. */
const IssueSchema = z.object({
	id: z.string(),
	project_id: z.string(),
	fingerprint: z.string(),
	severity: Severity,
	triage: Triage,
	title: z.string(),
	message: z.string().nullish(),
	stack_trace: z.string().nullish(),
	attributes: Attributes,
	environment: z.string().nullish(),
	release: z.string().nullish(),
	service_name: z.string().nullish(),
	trace_id: z.string().nullish(),
	span_id: z.string().nullish(),
	next_action: NextAction.nullish(),
	status: IssueStatus,
	occurrence_count: z.number(),
	first_seen_at: z.string(),
	last_seen_at: z.string(),
	priority: z.enum(['high', 'medium', 'low']),
	priority_source: z.enum(['manual', 'derived']),
	assignee: IssueAssigneeSchema.nullable(),
	// unknown: present only when the latest occurrence has exception data or a
	// release-artifact identity; see LogBrew's issue response reference.
	diagnostics: z.record(z.string(), z.unknown()).optional(),
	symbolication: z.record(z.string(), z.unknown()).optional(),
});

const IssuesListResponseSchema = z.object({
	issues: z.array(IssueSchema),
	next_cursor: TimeIdCursor.nullable(),
});

const IssuesGetInputSchema = z.object({ issue_id: z.string().min(1) });
const IssuesGetResponseSchema = IssueSchema;

const IssuesListEventsInputSchema = z.object({
	issue_id: z.string().min(1),
	limit: Limit(100),
	cursor: TimeIdCursor.nullish(),
});

const IssueEventSchema = z.object({
	id: z.string(),
	issue_id: z.string(),
	project_id: z.string(),
	severity: Severity,
	title: z.string(),
	message: z.string().nullish(),
	stack_trace: z.string().nullish(),
	attributes: Attributes,
	// unknown: exception type and breadcrumbs, when the SDK sent them.
	diagnostics: z.record(z.string(), z.unknown()).optional(),
	environment: z.string().nullish(),
	release: z.string().nullish(),
	service_name: z.string().nullish(),
	trace_id: z.string().nullish(),
	span_id: z.string().nullish(),
	occurred_at: z.string(),
	sdk_name: z.string().nullish(),
	sdk_version: z.string().nullish(),
});

const IssuesListEventsResponseSchema = z.object({
	issue_id: z.string(),
	events: z.array(IssueEventSchema),
	next_cursor: TimeIdCursor.nullable(),
});

// ── Logs ─────────────────────────────────────────────────────────────────────

const LogsListInputSchema = withScopeRule(
	z.object({
		...ProjectScope,
		...SignalFilters,
		...TimeRange,
		severity: Severity.optional(),
		status: z
			.enum(['active', 'ignored', 'all'])
			.optional()
			.describe('active (default) hides logs that a log rule ignores'),
		search: z.string().min(1).optional().describe('Text in the log message'),
		trace_id: z.string().min(1).optional(),
		limit: Limit(500),
		cursor: TimeIdCursor.nullish(),
	}),
);

const LogSchema = z.object({
	id: z.string(),
	project_id: z.string(),
	level: Severity,
	severity: Severity,
	triage: Triage,
	source: z.string().nullish(),
	message: z.string(),
	attributes: Attributes,
	occurred_at: z.string(),
	environment: z.string().nullish(),
	release: z.string().nullish(),
	trace_id: z.string().nullable(),
	span_id: z.string().nullable(),
	service_name: z.string().nullish(),
	sdk_name: z.string().nullish(),
	sdk_version: z.string().nullish(),
	next_action: NextAction.nullish(),
});

const LogsListResponseSchema = z.object({
	logs: z.array(LogSchema),
	next_cursor: TimeIdCursor.nullable(),
});

// ── Traces ───────────────────────────────────────────────────────────────────

const TracesListInputSchema = withScopeRule(
	z.object({
		...ProjectScope,
		...SignalFilters,
		...TimeRange,
		status: z
			.enum(['error', 'ok'])
			.optional()
			.describe('error: traces with at least 1 error span'),
		min_duration_ms: z.number().int().min(0).optional(),
		limit: Limit(500),
		cursor: TraceCursor.nullish(),
	}),
);

const TraceRowSchema = z.object({
	trace_id: z.string(),
	project_ids: z.array(z.string()),
	root_span_name: z.string().nullish(),
	root_service_name: z.string().nullish(),
	root_operation: z.string().nullish(),
	span_count: z.number(),
	error_span_count: z.number(),
	service_count: z.number(),
	started_at: z.string(),
	duration_ms: z.number(),
	services: z.array(z.string()),
	releases: z.array(z.string()),
	environments: z.array(z.string()),
	next_action: NextAction.nullish(),
});

const TracesListResponseSchema = z.object({
	traces: z.array(TraceRowSchema),
	next_cursor: TraceCursor.nullable(),
	/** Covers the returned page only, not the whole account. */
	naming_quality: z
		.object({
			evaluated_traces: z.number(),
			meaningful_name_traces: z.number(),
			generic_name_traces: z.number(),
			unmatched_route_traces: z.number(),
			generic_operation_traces: z.number(),
			truncated: z.boolean(),
			next_action: NextAction.nullable(),
		})
		.nullish(),
});

/** Trace detail and summary accept only these filters; list filters do not carry over. */
const TraceDetailInputSchema = z.object({
	trace_id: z.string().min(1),
	project_id: z.string().min(1).optional(),
	release: z.string().min(1).optional(),
	environment: z.string().min(1).optional(),
});

const SpanSchema = z.object({
	id: z.string(),
	project_id: z.string(),
	trace_id: z.string(),
	span_id: z.string(),
	parent_span_id: z.string().nullable(),
	name: z.string(),
	operation: z.string().nullish(),
	status: z.string().nullable(),
	started_at: z.string(),
	duration_ms: z.number(),
	attributes: Attributes,
	environment: z.string().nullish(),
	release: z.string().nullish(),
	service_name: z.string().nullish(),
	sdk_name: z.string().nullish(),
	sdk_version: z.string().nullish(),
});

const TracesGetResponseSchema = z.array(SpanSchema);

const SpanSummarySchema = z.object({
	span_id: z.string(),
	parent_span_id: z.string().nullable(),
	name: z.string(),
	operation: z.string().nullish(),
	status: z.string().nullable(),
	started_at: z.string(),
	duration_ms: z.number(),
	service_name: z.string().nullish(),
});

const TracesGetSummaryResponseSchema = z.object({
	trace_id: z.string(),
	span_count: z.number(),
	error_span_count: z.number(),
	service_count: z.number(),
	project_count: z.number(),
	started_at: z.string(),
	duration_ms: z.number(),
	root_span: SpanSummarySchema.nullable(),
	slowest_child_span: SpanSummarySchema.nullable(),
	slowest_path: z.array(SpanSummarySchema),
	error_spans: z.array(SpanSummarySchema),
	services: z.array(
		z.object({
			service_name: z.string().nullable(),
			span_count: z.number(),
			error_span_count: z.number(),
			max_duration_ms: z.number(),
		}),
	),
	releases: z.array(z.string()),
	environments: z.array(z.string()),
});

// ── Releases ─────────────────────────────────────────────────────────────────

const ReleasesListInputSchema = withScopeRule(
	z.object({
		...ProjectScope,
		...SignalFilters,
		...TimeRange,
		limit: Limit(500),
		cursor: ReleaseCursor.nullish(),
	}),
);

const ReleaseSchema = z.object({
	project_id: z.string(),
	release: z.string(),
	environment: z.string().nullish(),
	service_name: z.string().nullish(),
	issue_count: z.number(),
	log_count: z.number(),
	trace_span_count: z.number(),
	action_count: z.number(),
	metric_count: z.number(),
	first_seen_at: z.string(),
	last_seen_at: z.string(),
	trace_health: z.object({
		status: z.enum(['unknown', 'no_errors_observed', 'errors_observed']),
		trace_count: z.number(),
		error_trace_count: z.number(),
		error_rate_basis_points: z.number(),
	}),
	next_action: NextAction.nullish(),
});

const ReleasesListResponseSchema = z.object({
	releases: z.array(ReleaseSchema),
	next_cursor: ReleaseCursor.nullable(),
});

// ── Exports ──────────────────────────────────────────────────────────────────

export type ProjectsListInput = z.input<typeof ProjectsListInputSchema>;
export type ProjectsListResponse = z.infer<typeof ProjectsListResponseSchema>;
export type LogBrewProject = z.infer<typeof ProjectSchema>;
export type IssuesListInput = z.input<typeof IssuesListInputSchema>;
export type IssuesListResponse = z.infer<typeof IssuesListResponseSchema>;
export type IssuesGetInput = z.input<typeof IssuesGetInputSchema>;
export type IssuesGetResponse = z.infer<typeof IssuesGetResponseSchema>;
export type LogBrewIssue = z.infer<typeof IssueSchema>;
export type IssuesListEventsInput = z.input<typeof IssuesListEventsInputSchema>;
export type IssuesListEventsResponse = z.infer<
	typeof IssuesListEventsResponseSchema
>;
export type LogsListInput = z.input<typeof LogsListInputSchema>;
export type LogsListResponse = z.infer<typeof LogsListResponseSchema>;
export type TracesListInput = z.input<typeof TracesListInputSchema>;
export type TracesListResponse = z.infer<typeof TracesListResponseSchema>;
export type TracesGetInput = z.input<typeof TraceDetailInputSchema>;
export type TracesGetResponse = z.infer<typeof TracesGetResponseSchema>;
export type TracesGetSummaryInput = z.input<typeof TraceDetailInputSchema>;
export type TracesGetSummaryResponse = z.infer<
	typeof TracesGetSummaryResponseSchema
>;
export type ReleasesListInput = z.input<typeof ReleasesListInputSchema>;
export type ReleasesListResponse = z.infer<typeof ReleasesListResponseSchema>;

export type LogBrewEndpointInputs = {
	projectsList: ProjectsListInput;
	issuesList: IssuesListInput;
	issuesGet: IssuesGetInput;
	issuesListEvents: IssuesListEventsInput;
	logsList: LogsListInput;
	tracesList: TracesListInput;
	tracesGet: TracesGetInput;
	tracesGetSummary: TracesGetSummaryInput;
	releasesList: ReleasesListInput;
};

export type LogBrewEndpointOutputs = {
	projectsList: ProjectsListResponse;
	issuesList: IssuesListResponse;
	issuesGet: IssuesGetResponse;
	issuesListEvents: IssuesListEventsResponse;
	logsList: LogsListResponse;
	tracesList: TracesListResponse;
	tracesGet: TracesGetResponse;
	tracesGetSummary: TracesGetSummaryResponse;
	releasesList: ReleasesListResponse;
};

export const LogBrewEndpointInputSchemas = {
	projectsList: ProjectsListInputSchema,
	issuesList: IssuesListInputSchema,
	issuesGet: IssuesGetInputSchema,
	issuesListEvents: IssuesListEventsInputSchema,
	logsList: LogsListInputSchema,
	tracesList: TracesListInputSchema,
	tracesGet: TraceDetailInputSchema,
	tracesGetSummary: TraceDetailInputSchema,
	releasesList: ReleasesListInputSchema,
} as const;

export const LogBrewEndpointOutputSchemas = {
	projectsList: ProjectsListResponseSchema,
	issuesList: IssuesListResponseSchema,
	issuesGet: IssuesGetResponseSchema,
	issuesListEvents: IssuesListEventsResponseSchema,
	logsList: LogsListResponseSchema,
	tracesList: TracesListResponseSchema,
	tracesGet: TracesGetResponseSchema,
	tracesGetSummary: TracesGetSummaryResponseSchema,
	releasesList: ReleasesListResponseSchema,
} as const;
