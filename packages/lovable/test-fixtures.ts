export const API_KEY = 'lov_test_secret_value_0123456789';

export const workspaceId = 'workspace_01jw3k9m2xq8r5v0c7d4e6f2gh';
export const projectId = 'prj_01jw3k9m2xq8r5v0c7d4e6f2gh';
export const deploymentId = 'c3d4e5f6-a7b8-9012-cdef-345678901234';

export const projectSummary = {
	id: projectId,
	workspace_id: workspaceId,
	owner_id: '404666c6-b533-5d2c-9768-c425bf40559b',
	name: 'Acme Landing Page',
	description: 'A landing page for Acme.',
	visibility: 'workspace_edit',
	folder_id: null,
	latest_screenshot_url: null,
	is_published: false,
	publish_audience: null,
	created_at: '2026-01-15T09:30:00Z',
	last_edited_at: '2026-01-15T09:30:00Z',
};

export const project = {
	...projectSummary,
	latest_commit_sha: null,
	is_remix: false,
	preview_url: 'https://id-preview--fa8b85cf.lovable.app',
	publish_audience_targets: [],
};

export const projectPage = {
	data: [projectSummary],
	pagination: { next_cursor: 'cursor-2', has_more: true },
};

export const workspaceSummary = {
	id: workspaceId,
	name: 'Acme Inc',
	description: null,
	image_url: null,
	plan: 'business',
	num_projects: 12,
	created_at: '2026-01-15T09:30:00Z',
	updated_at: '2026-01-15T09:30:00Z',
};

export const workspace = {
	...workspaceSummary,
	default_project_visibility: 'workspace_edit',
	publishing_policy: null,
	enforce_sso: false,
	enable_pii: true,
	num_seats: 25,
	default_monthly_member_credit_limit: 500,
	billing_period_starts_at: '2026-01-01T00:00:00Z',
	billing_period_ends_at: null,
};

export const workspacePage = {
	data: [workspaceSummary],
	pagination: { next_cursor: null, has_more: false },
};

export const deploymentRunning = {
	id: deploymentId,
	status: 'running',
	url: null,
	error_message: null,
	error_class: null,
};

export const collaborator = {
	user_id: '404666c6-b533-5d2c-9768-c425bf40559b',
	name: 'Jane Cooper',
	email: 'jane.cooper@acme.com',
	access_level: 'admin',
	is_workspace_member: true,
	is_internal: true,
	invited_at: '2026-01-15T09:30:00Z',
	accepted_at: null,
	invited_by_user_id: null,
	last_accessed_at: null,
};

export const token = {
	type: 'api_key',
	scopes: ['projects:read', 'workspaces:read'],
	owner: {
		type: 'user',
		id: '404666c6-b533-5d2c-9768-c425bf40559b',
		email: 'jane.cooper@acme.com',
		name: 'Jane Cooper',
	},
};

export function errorBody(
	status: number,
	type: string,
	extra: Record<string, unknown> = {},
) {
	return {
		type,
		title: type,
		status,
		request_id: '4bf92f3577b34da6a3ce929d0e0e4736',
		detail: null,
		props: null,
		errors: null,
		...extra,
	};
}

export const userId = '404666c6-b533-5d2c-9768-c425bf40559b';
export const scanId = 'scan_01jw3k9m2xq8r5v0c7d4e6f2gh';

const emptyPage = { next_cursor: null, has_more: false };

export const folderPage = {
	data: [
		{
			id: 'fld_01',
			name: 'Marketing',
			parent_id: null,
			created_at: '2026-01-15T09:30:00Z',
			updated_at: '2026-01-15T09:30:00Z',
		},
	],
	pagination: emptyPage,
};

export const groupPage = {
	data: [
		{
			id: 'grp_01',
			workspace_id: workspaceId,
			name: 'Design',
			description: null,
			scim_external_id: null,
			member_count: 4,
			created_at: '2026-01-15T09:30:00Z',
			updated_at: '2026-01-15T09:30:00Z',
		},
	],
	pagination: emptyPage,
};

export const member = {
	user_id: userId,
	type: 'user',
	name: 'Jane Cooper',
	email: 'jane.cooper@acme.com',
	role: 'workspace_admin',
	joined_at: '2026-01-15T09:30:00Z',
};

export const memberPage = {
	data: [member],
	pagination: { next_cursor: 'cursor-2', has_more: true },
};

export const workspaceMember = {
	workspace_id: workspaceId,
	user_id: userId,
	type: 'user',
	name: 'Jane Cooper',
	email: 'jane.cooper@acme.com',
	role: 'workspace_editor',
};

export const piiQuote = 'jane.cooper@acme.com';

export const piiPage = {
	data: [
		{
			id: 'pii_01',
			source: 'chat',
			quote: piiQuote,
			found_at: '2026-01-15T09:30:00Z',
			status: 'open',
		},
	],
	pagination: emptyPage,
};

export const securityScan = {
	id: scanId,
	status: 'completed',
	requested_scanners: ['rls', 'secrets'],
	commit_sha: 'a1b2c3d',
	started_at: '2026-01-15T09:30:00Z',
	finished_at: '2026-01-15T09:32:00Z',
};

export const findingPage = {
	data: [
		{
			id: 'fnd_01',
			scanner_name: 'rls',
			status: 'open',
			level: 'error',
			category: 'database',
			name: 'Table readable by anyone',
			description: null,
			created_at: '2026-01-15T09:30:00Z',
			updated_at: '2026-01-15T09:30:00Z',
		},
	],
	pagination: emptyPage,
};

const metric = { value: 12, delta_30d: 3, delta_window: '30 days' };

export const findingType = {
	id: 'public_app_security_errors',
	review_priority: 'needs_review',
	category: 'security',
	title: 'Public apps with security errors',
	description: 'Published publicly with open error-level findings.',
	project_count: 2,
};

export const securityInsights = {
	as_of: '2026-01-15T09:30:00Z',
	summary: {
		total_projects: metric,
		externally_published: metric,
		risk: { needs_review: 2, review_recommended: 3, no_review_needed: 7 },
		workspace_members: metric,
	},
	findings: [findingType],
};

const reason = {
	id: 'public_pii_exposure',
	category: 'data',
	review_priority: 'needs_review',
	label: 'Public PII exposure',
	detail: 'A public table exposes personal data to anonymous callers.',
	values: {
		error_count: 2,
		warning_count: null,
		info_count: null,
		open_pii_finding_count: 3,
		secret_count: null,
		connector_count: null,
		shared_user_count: null,
		edge_function_count: null,
	},
};

export const insightProjectPage = {
	total: 1,
	as_of: '2026-01-15T09:30:00Z',
	activity_as_of: { edits_as_of: '2026-01-15T09:30:00Z', visitors_as_of: null },
	applied_finding: findingType,
	data: [
		{
			id: projectId,
			name: 'Acme Landing Page',
			description: null,
			url: 'https://acme.lovable.app',
			owner: { display_name: 'Jane Cooper' },
			folder_id: null,
			visibility: 'workspace_edit',
			is_published: true,
			publish_audience: 'public',
			last_edited_at: '2026-01-15T09:30:00Z',
			activity_group: 'last_14_days',
			edit_count: 40,
			edits_24h: 1,
			edits_7d: 5,
			edits_30d: 12,
			visitors_24h: 10,
			visitors_7d: 70,
			visitors_30d: 300,
			message_count: 18,
			review_priority: 'needs_review',
			review_priority_explanation: [reason],
			connectors: ['supabase'],
			edge_functions: [{ name: 'send-welcome-email' }],
			last_security_scan_at: '2026-01-15T09:30:00Z',
			matched_reason: reason,
		},
	],
	pagination: emptyPage,
};

function series(label: string, total: number) {
	return {
		label,
		total,
		data: [{ timestamp: '2026-04-01T00:00:00Z', value: total }],
	};
}

export const analytics = {
	time_series: {
		visitors: series('visitors', 1280),
		pageviews: series('pageviews', 3400),
		pageviews_per_visit: series('pageviews_per_visit', 2.6),
		session_duration: series('session_duration', 74.5),
		bounce_rate: series('bounce_rate', 0.41),
	},
};

export const breakdowns = {
	pages: [{ label: '/', visitors: 900 }],
	sources: [{ label: 'Direct', visitors: 600 }],
	devices: [{ label: 'desktop', visitors: 700 }],
	countries: [{ label: 'United States', visitors: 400 }],
};

export const realtime = {
	buckets: [{ timestamp: '2026-04-01T12:00:00Z', visitors: 3 }],
	current_visitors: 2,
};
