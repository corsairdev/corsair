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
