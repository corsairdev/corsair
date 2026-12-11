/**
 * Response bodies from LogBrew's API reference (docs.logbrew.co/reference),
 * with the reference's own placeholder IDs.
 */

export const PROJECT_ID = '123e4567-e89b-12d3-a456-426614174000';
export const OTHER_PROJECT_ID = '00000000-0000-4000-8000-000000000002';
export const ISSUE_ID = '9b2b4b3a-bd4e-4f85-a0f6-48118f037c17';
export const TRACE_ID = '6e0c63257de34c92bdb0c8f1e9278a50';

export const PROJECTS = [
	{
		id: PROJECT_ID,
		name: 'checkout-api',
		provider_project_id: PROJECT_ID,
		provider_project_slug: 'checkout-api',
		provider: 'native',
		is_active: true,
		access: {
			kind: 'owner',
			organization_id: null,
			role_id: null,
			role_name: null,
			permissions: ['project_read', 'issue_manage', 'project_access_manage'],
		},
		language: 'node',
		setup_status: 'active',
		setup_started_at: '2026-06-01T11:00:00Z',
		first_telemetry_seen_at: '2026-06-01T11:05:00Z',
		last_seen_at: '2026-06-01T12:00:00Z',
		last_release: 'checkout@1.2.3',
		last_environment: 'production',
		created_at: '2026-06-01T10:00:00Z',
	},
];

const NEXT_ACTION = { code: 'inspect_trace', target: 'trace_summary' };

export const ISSUE = {
	id: ISSUE_ID,
	project_id: PROJECT_ID,
	fingerprint: 'payment-error',
	severity: 'error',
	triage: { effective_severity: 'error', ignored: false, rule_applied: false },
	title: 'PaymentError',
	message: 'payment provider timed out',
	stack_trace: null,
	attributes: {},
	environment: 'production',
	release: 'checkout@1.2.3',
	service_name: 'checkout-api',
	trace_id: '4bf92f3577b34da6a3ce929d0e0e4736',
	span_id: '00f067aa0ba902b7',
	next_action: NEXT_ACTION,
	status: 'unresolved',
	occurrence_count: 2,
	first_seen_at: '2026-07-13T07:00:00Z',
	last_seen_at: '2026-07-13T08:00:00Z',
	priority: 'high',
	priority_source: 'derived',
	assignee: {
		type: 'team',
		team_id: '7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f',
		slug: 'payments',
		name: 'Payments',
	},
};

export const ISSUE_PAGE = {
	issues: [ISSUE],
	next_cursor: { time: '2026-07-13T08:00:00Z', id: ISSUE_ID },
};

export const ISSUE_EVENTS = {
	issue_id: ISSUE_ID,
	events: [
		{
			id: 'db619770-1f7c-4bd5-8310-9f171df8af47',
			issue_id: ISSUE_ID,
			project_id: PROJECT_ID,
			severity: 'error',
			title: 'Checkout failed',
			message: 'Checkout could not complete',
			stack_trace: null,
			attributes: {
				exception: { type: 'CheckoutError' },
			},
			diagnostics: {
				schema_version: 1,
				exception: { type: 'CheckoutError' },
				breadcrumbs: [],
				breadcrumbs_truncated: false,
			},
			environment: 'production',
			release: 'api@1.2.2',
			service_name: 'checkout-api',
			trace_id: null,
			span_id: null,
			occurred_at: '2026-06-01T11:55:00Z',
			sdk_name: '@logbrew/node',
			sdk_version: '0.1.8',
		},
	],
	next_cursor: null,
};

export const LOG_PAGE = {
	logs: [
		{
			id: '150d1288-bec2-49ec-a036-3f7ac55f1b2d',
			project_id: PROJECT_ID,
			level: 'warning',
			severity: 'warning',
			triage: {
				effective_severity: 'warning',
				ignored: false,
				rule_applied: false,
			},
			source: 'runtime',
			message: 'checkout retry scheduled',
			attributes: { route: '/checkout' },
			occurred_at: '2026-06-01T12:00:00Z',
			environment: 'production',
			release: 'api@1.2.3',
			trace_id: '4bf92f3577b34da6a3ce929d0e0e4736',
			span_id: '00f067aa0ba902b7',
			service_name: 'checkout-api',
			sdk_name: '@logbrew/node',
			sdk_version: '0.1.8',
			next_action: NEXT_ACTION,
		},
	],
	next_cursor: {
		time: '2026-06-01T12:00:00Z',
		id: '150d1288-bec2-49ec-a036-3f7ac55f1b2d',
	},
};

export const TRACE_PAGE = {
	traces: [
		{
			trace_id: TRACE_ID,
			project_ids: [PROJECT_ID],
			root_span_name: 'POST /checkout',
			root_service_name: 'checkout-api',
			root_operation: 'http.server',
			span_count: 2,
			error_span_count: 2,
			service_count: 1,
			started_at: '2026-06-01T12:00:00Z',
			duration_ms: 823,
			services: ['checkout-api'],
			releases: ['api@1.2.3'],
			environments: ['production'],
			next_action: NEXT_ACTION,
		},
	],
	next_cursor: { time: '2026-06-01T12:00:00Z', trace_id: TRACE_ID },
	naming_quality: {
		evaluated_traces: 1,
		meaningful_name_traces: 1,
		generic_name_traces: 0,
		unmatched_route_traces: 0,
		generic_operation_traces: 0,
		truncated: true,
		next_action: null,
	},
};

const ROOT_SPAN = {
	span_id: 'b37ac82563149fed',
	parent_span_id: null,
	name: 'POST /checkout',
	operation: 'http.server',
	status: 'error',
	started_at: '2026-06-01T12:00:00Z',
	duration_ms: 823,
	service_name: 'checkout-api',
};

const CHILD_SPAN = {
	span_id: '7a085853722dc6d2',
	parent_span_id: 'b37ac82563149fed',
	name: 'POST /v1/charges',
	operation: 'http.client',
	status: 'error',
	started_at: '2026-06-01T12:00:00.100Z',
	duration_ms: 640,
	service_name: 'checkout-api',
};

const SPAN_DETAIL = {
	project_id: PROJECT_ID,
	trace_id: TRACE_ID,
	attributes: {},
	environment: 'production',
	release: 'api@1.2.3',
	sdk_name: '@logbrew/node',
	sdk_version: '0.1.8',
};

export const SPANS = [
	{ id: 'ed5c960b-e728-4637-bcd4-a27dfb1a0e96', ...SPAN_DETAIL, ...ROOT_SPAN },
	{ id: '0c2f7a51-4e8d-4b6a-9f13-2d7e5c8b1a90', ...SPAN_DETAIL, ...CHILD_SPAN },
];

export const TRACE_SUMMARY = {
	trace_id: TRACE_ID,
	span_count: 2,
	error_span_count: 2,
	service_count: 1,
	project_count: 1,
	started_at: '2026-06-01T12:00:00Z',
	duration_ms: 823,
	root_span: ROOT_SPAN,
	slowest_child_span: CHILD_SPAN,
	slowest_path: [ROOT_SPAN, CHILD_SPAN],
	error_spans: [ROOT_SPAN, CHILD_SPAN],
	services: [
		{
			service_name: 'checkout-api',
			span_count: 2,
			error_span_count: 2,
			max_duration_ms: 823,
		},
	],
	releases: ['api@1.2.3'],
	environments: ['production'],
};

export const RELEASE_CURSOR = {
	time: '2026-06-01T12:15:00Z',
	project_id: PROJECT_ID,
	release: 'api@1.2.3',
	environment: 'production',
	service_name: 'checkout-api',
};

export const RELEASE_PAGE = {
	releases: [
		{
			project_id: PROJECT_ID,
			release: 'api@1.2.3',
			environment: 'production',
			service_name: 'checkout-api',
			issue_count: 3,
			log_count: 824,
			trace_span_count: 421,
			action_count: 19,
			metric_count: 87,
			first_seen_at: '2026-06-01T12:00:00Z',
			last_seen_at: '2026-06-01T12:15:00Z',
			trace_health: {
				status: 'errors_observed',
				trace_count: 42,
				error_trace_count: 3,
				error_rate_basis_points: 714,
			},
			next_action: {
				code: 'inspect_release_issues',
				target: 'telemetry_issues',
			},
		},
	],
	next_cursor: RELEASE_CURSOR,
};

export function errorBody(code: string, error: string) {
	return {
		error,
		code,
		next: 'Correct the request.',
		next_action: { code: 'fix_request', target: 'request' },
	};
}
