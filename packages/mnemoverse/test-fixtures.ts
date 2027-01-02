// Response bodies shaped on https://mnemoverse.com/docs/api/reference, with
// made-up identifiers and text. They were not captured from the live API.

export const ATOM_ID = '3f2b8c1e-5d4a-4e6b-9c7d-1a2b3c4d5e6f';
export const OLD_ATOM_ID = '9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d';

export const written = {
	stored: true,
	atom_id: ATOM_ID,
	importance: 0.82,
	reason: 'stored',
	duplicate_of: null,
	superseded: [],
};

export const refusedDuplicate = {
	stored: false,
	atom_id: null,
	importance: 1,
	reason: 'exact_duplicate',
	duplicate_of: OLD_ATOM_ID,
	superseded: [],
};

export const batchWritten = {
	total_count: 2,
	stored_count: 1,
	results: [
		{
			index: 0,
			stored: true,
			atom_id: ATOM_ID,
			importance: 0.9,
			reason: 'stored',
			error: null,
			duplicate_of: null,
		},
		{
			index: 1,
			stored: false,
			atom_id: null,
			importance: 0.1,
			reason: 'too close to an existing memory',
			error: null,
		},
	],
};

// Optional keys are omitted the way the API omits them: the first item has
// no authorship, timestamps or chain, the second has all of them.
export const readResult = {
	items: [
		{
			atom_id: OLD_ATOM_ID,
			content: 'Billing deploys go out on Mondays.',
			relevance: 0.71,
			similarity: 0.64,
			valence: 0,
			importance: 1,
			source: 'semantic',
			concepts: ['billing', 'deploys'],
			domain: 'project:billing',
			metadata: {},
		},
		{
			atom_id: ATOM_ID,
			content: 'Billing deploys go out on Tuesdays, after the freeze lifts.',
			relevance: 0.93,
			similarity: 0.88,
			valence: 0.4,
			importance: 0.82,
			source: 'hebbian_retrieval',
			concepts: ['billing', 'deploys', 'freeze'],
			domain: 'project:billing',
			metadata: { source: 'standup' },
			provenance: {
				principal: 'user_123',
				agent: null,
				agent_name: null,
				client_env: 'api',
				is_external: false,
			},
			created_at: '2026-12-09T10:30:00Z',
			occurred_at: '2026-12-08T09:00:00Z',
			supersedes: [OLD_ATOM_ID],
		},
	],
	episodic_hit: false,
	query_concepts: ['billing', 'deploy'],
	expanded_concepts: ['billing', 'deploy', 'freeze'],
	search_time_ms: 42.5,
};

export const recentPage = {
	items: [
		{
			atom_id: ATOM_ID,
			content: 'Invoices are issued in EUR.',
			domain: 'project:billing',
			created_at: '2026-12-10T08:00:00Z',
			concepts: ['invoices'],
		},
	],
	next_cursor: 'eyJ0IjoiMjAyNi0xMi0xMFQwODowMDowMFoifQ',
};

export const lastRecentPage = { items: [], next_cursor: null };

export const feedbackResult = {
	updated_count: 1,
	avg_valence: 0.4,
	coactivation_edges: 2,
	feedback_time_ms: 12.5,
};

export const stats = {
	total_atoms: 128,
	episodes: 120,
	prototypes: 6,
	singletons: 2,
	hebbian_edges: 340,
	episodic_fingerprints: 12,
	domains: ['general', 'project:billing'],
	avg_valence: 0.1,
	avg_importance: 0.7,
};

export const invalidKey = {
	code: 'UNAUTHORIZED',
	message: 'This API key is not recognized.',
	requestId: null,
	retryable: false,
	details: {
		reason: 'invalid_key',
		keys_url: 'https://console.mnemoverse.com/dashboard/keys',
	},
};

export const perMinuteLimit = {
	code: 'RATE_LIMITED',
	message: 'Rate limit exceeded (60/min)',
	requestId: 'req_abc123',
	retryable: true,
	details: null,
};

export const dailyQuota = {
	code: 'RATE_LIMITED',
	message: 'Daily query limit reached',
	requestId: 'req_def456',
	retryable: false,
	details: { reset_at: '2026-12-11T00:00:00Z' },
};

export const conflict = {
	code: 'CONFLICT',
	message: 'Atom already superseded',
	requestId: 'req_ghi789',
	retryable: false,
	details: null,
};

export const internal = {
	code: 'INTERNAL',
	message: 'Internal server error',
	requestId: 'req_jkl012',
	retryable: true,
	details: null,
};
