import { request } from 'corsair/http';
import type { GranolaContext } from './context';
import * as endpoints from './endpoints';
import { GRANOLA_ROUTES } from './endpoints/operations';
import type { GranolaOperationId } from './endpoints/types';
import { EndpointOutputSchemas } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);

type Store = {
	findByEntityId: jest.Mock;
	upsertByEntityId: jest.Mock;
	deleteByEntityId: jest.Mock;
};

/**
 * The operations read only `key`, `database` and `db` from their context,
 * so a stub with those three stands in for the full plugin context; the
 * one cast below is narrowed to that stub plus the context type.
 */
function context(): GranolaContext & { db: Record<string, Store> } {
	const db: Record<string, Store> = {};
	for (const table of ['folders', 'notes', 'spaces']) {
		db[table] = {
			findByEntityId: jest.fn().mockResolvedValue(null),
			upsertByEntityId: jest.fn().mockResolvedValue(undefined),
			deleteByEntityId: jest.fn().mockResolvedValue(true),
		};
	}
	const stub = { key: 'test_key_123', database: {}, db };
	return stub as unknown as GranolaContext & { db: Record<string, Store> };
}

/** One generated case. `unknown`: the fields and responses of 23 different operations. */
type Case = {
	id: GranolaOperationId;
	fn: keyof typeof endpoints;
	method: string;
	input: Record<string, unknown>;
	path: string;
	query: Record<string, unknown>;
	body: Record<string, unknown> | null;
	response: unknown;
};

/** One case per operation: the documented example response, a sample input and the request it must make. Generated. */
const CASES: Case[] = [
	{
		id: 'workspace.analytics',
		fn: 'workspaceAnalytics',
		method: 'GET',
		input: {
			days: '90',
			include_users: true,
			page_size: 50,
		},
		path: '/v1/analytics',
		query: {
			days: '90',
			include_users: true,
			page_size: 50,
		},
		body: null,
		response: {
			period_days: 30,
			period_start: '2026-12-05T10:00:00.000Z',
			period_end: '2026-12-05T10:00:00.000Z',
			summary: {
				total_workspace_users: 1,
				meetings: {
					count: 1,
					distinct_users: 1,
				},
				chat_messages: {
					count: 1,
					distinct_users: 1,
				},
				mcp_tool_calls: {
					count: 1,
					distinct_users: 1,
				},
				note_views: {
					count: 1,
					distinct_users: 1,
				},
				voice_typing: {
					count: 1,
					distinct_users: 1,
				},
			},
			users: [
				{
					id: 'id_123',
					object: 'user',
					name: 'id_123',
					email: 'id_123',
					role: 'admin',
					member_since: '2026-12-05T10:00:00.000Z',
					meetings: 1,
					chat_messages: 1,
					mcp_tool_calls: 1,
					note_views: 1,
					voice_typing: 1,
				},
			],
			hasMore: true,
			cursor: 'id_123',
		},
	},
	{
		id: 'notes.list',
		fn: 'notesList',
		method: 'GET',
		input: {
			created_after: '2026-01-20',
			folder_id: 'fol_2mKr8fQxLp7Ta3',
			page_size: 10,
			cursor: 'eyJjcmVkZW50aWFsfQ==',
		},
		path: '/v1/notes',
		query: {
			created_after: '2026-01-20',
			folder_id: 'fol_2mKr8fQxLp7Ta3',
			cursor: 'eyJjcmVkZW50aWFsfQ==',
			page_size: 10,
		},
		body: null,
		response: {
			notes: [
				{
					id: 'not_1d3tmYTlCICgjy',
					object: 'note',
					title: 'Quarterly yoghurt budget review',
					owner: {
						name: null,
						email: null,
					},
					created_at: '2026-01-27T15:30:00Z',
					updated_at: '2026-01-27T16:45:00Z',
					deleted_at: null,
				},
			],
			hasMore: true,
			cursor: 'eyJjcmVkZW50aWFsfQ==',
		},
	},
	{
		id: 'notes.get',
		fn: 'notesGet',
		method: 'GET',
		input: {
			note_id: 'not_1d3tmYTlCICgjy',
			include: 'transcript',
		},
		path: '/v1/notes/not_1d3tmYTlCICgjy',
		query: {
			include: 'transcript',
		},
		body: null,
		response: {
			id: 'not_1d3tmYTlCICgjy',
			object: 'note',
			title: 'Quarterly yoghurt budget review',
			owner: {
				name: 'Oat Benson',
				email: 'oat@granola.ai',
			},
			created_at: '2026-01-27T15:30:00Z',
			updated_at: '2026-01-27T16:45:00Z',
			deleted_at: null,
			web_url:
				'https://notes.granola.ai/d/f3e45e0f-24cc-480b-9a6c-8b1f5e3d7a2c',
			calendar_event: {
				event_title: 'Quarterly yoghurt budget review',
				invitees: [],
				organiser: 'oat@granola.ai',
				calendar_event_id: '2su99n6iiik37iiknmb5t4fkfh_20260127T153000Z',
				scheduled_start_time: '2026-01-27T15:30:00Z',
				scheduled_end_time: '2026-01-27T16:30:00Z',
			},
			attachments: [
				{
					id: 'att_4y6LduVdwSKC27',
					object: 'attachment',
					type: 'photo',
					url: 'id_123',
					width: 1,
					height: 1,
					captured_at: '2026-12-05T10:00:00.000Z',
					description: 'id_123',
				},
			],
			attendees: [
				{
					name: 'Oat Benson',
					email: 'oat@granola.ai',
				},
				{
					name: 'Raisin Patel',
					email: 'raisin@granola.ai',
				},
			],
			folder_membership: [
				{
					id: 'fol_4y6LduVdwSKC27',
					object: 'folder',
					name: 'Top secret recipes',
					parent_folder_id: 'fol_a74g2hvl98iUHG',
					space_id: 'spa_8kTq2mWxLp4Rz7',
				},
			],
			space_membership: [
				{
					id: 'spa_8kTq2mWxLp4Rz7',
					object: 'space',
					name: 'Product team',
				},
			],
			summary_text:
				'The quarterly yoghurt budget review was a success. We spent $100,000 on yoghurt and made $150,000 in profit.',
			summary_markdown:
				'## Quarterly Yoghurt Budget Review\n\nThe quarterly yoghurt budget review was a success.\n\n- Spent **$100,000** on yoghu...',
			links: [
				{
					url: 'https://www.notion.so/acme/Yoghurt-budget-2026',
					label: 'Notion - Yoghurt budget 2026',
				},
			],
			private_notes_text:
				'Push back on the dairy forecast. Ask about the almond milk pivot.',
			private_notes_markdown:
				'- Push back on the dairy forecast\n- Ask about the **almond milk** pivot',
			transcript: [
				{
					speaker: {
						source: 'microphone',
						attribution: 'me',
					},
					text: "I'm done pretending. Greek is the only yoghurt that deserves us.",
					start_time: '2026-01-27T15:30:00Z',
					end_time: '2026-01-27T16:30:00Z',
				},
				{
					speaker: {
						source: 'speaker',
						attribution: 'them',
					},
					text: 'Finally. Regular yoghurt is just milk that gave up halfway.',
					start_time: '2026-01-27T15:30:00Z',
					end_time: '2026-01-27T16:30:00Z',
				},
			],
		},
	},
	{
		id: 'notes.delete',
		fn: 'notesDelete',
		method: 'DELETE',
		input: {
			note_id: 'not_1d3tmYTlCICgjy',
			permanent: false,
		},
		path: '/v1/notes/not_1d3tmYTlCICgjy',
		query: {
			permanent: false,
		},
		body: null,
		response: {
			id: 'not_1d3tmYTlCICgjy',
			object: 'note',
			deleted: true,
			permanent: true,
		},
	},
	{
		id: 'transcripts.get',
		fn: 'transcriptsGet',
		method: 'GET',
		input: {
			note_id: 'not_1d3tmYTlCICgjy',
			from_time: '2026-01-27T15:30:00Z',
		},
		path: '/v1/notes/not_1d3tmYTlCICgjy/transcript',
		query: {
			from_time: '2026-01-27T15:30:00Z',
		},
		body: null,
		response: {
			transcript: [
				{
					speaker: {
						source: null,
						attribution: null,
						diarization_label: null,
						name: null,
					},
					text: 'id_123',
					start_time: '2026-12-05T10:00:00.000Z',
					end_time: '2026-12-05T10:00:00.000Z',
				},
			],
			hasMore: true,
			cursor: 'id_123',
		},
	},
	{
		id: 'transcripts.delete',
		fn: 'transcriptsDelete',
		method: 'DELETE',
		input: {
			note_id: 'not_1d3tmYTlCICgjy',
		},
		path: '/v1/notes/not_1d3tmYTlCICgjy/transcript',
		query: {},
		body: null,
		response: {
			id: 'not_1d3tmYTlCICgjy',
			object: 'note',
			transcript_deleted: true,
		},
	},
	{
		id: 'folders.list',
		fn: 'foldersList',
		method: 'GET',
		input: {
			page_size: 30,
		},
		path: '/v1/folders',
		query: {
			page_size: 30,
		},
		body: null,
		response: {
			folders: [
				{
					id: 'fol_4y6LduVdwSKC27',
					object: 'folder',
					name: 'Top secret recipes',
					parent_folder_id: 'fol_a74g2hvl98iUHG',
					space_id: 'spa_8kTq2mWxLp4Rz7',
				},
			],
			hasMore: true,
			cursor: 'eyJjcmVkZW50aWFsfQ==',
		},
	},
	{
		id: 'spaces.list',
		fn: 'spacesList',
		method: 'GET',
		input: {
			page_size: 30,
		},
		path: '/v1/spaces',
		query: {
			page_size: 30,
		},
		body: null,
		response: {
			spaces: [
				{
					id: 'spa_8kTq2mWxLp4Rz7',
					object: 'space',
					name: 'Product team',
				},
			],
			hasMore: true,
			cursor: 'eyJjcmVkZW50aWFsfQ==',
		},
	},
	{
		id: 'workspace.auditEvents',
		fn: 'workspaceAuditEvents',
		method: 'GET',
		input: {
			action: 'workspace',
			occurred_after: '2026-01-01',
		},
		path: '/v1/audit',
		query: {
			action: 'workspace',
			occurred_after: '2026-01-01',
		},
		body: null,
		response: {
			events: [
				{
					id: 'aud_7Kq2mXbT9vRp3L',
					object: 'audit_event',
					action: 'workspace.member_added',
					occurred_at: '2026-01-27T15:30:00.482Z',
					collected_at: '2026-01-27T15:30:04.109733Z',
					actor: {
						object: 'api_key',
						id_suffix: 'aB3dE7hK',
					},
					data: {
						role: 'member',
					},
					context: {
						ip_address: '203.0.113.42',
						user_agent: 'Granola/7.400.0 (macOS 15.3)',
						client_version: '7.400.0',
					},
				},
			],
			hasMore: true,
			cursor: 'eyJjcmVkZW50aWFsfQ==',
		},
	},
	{
		id: 'webhookEndpoints.create',
		fn: 'webhookEndpointsCreate',
		method: 'POST',
		input: {
			url: 'https://example.com/granola-webhooks',
			scopes: ['personal', 'public'],
			events: ['note.generated', 'note.access_granted'],
		},
		path: '/v1/webhook-endpoints',
		query: {},
		body: {
			url: 'https://example.com/granola-webhooks',
			scopes: ['personal', 'public'],
			events: ['note.generated', 'note.access_granted'],
		},
		response: {
			id: 'whe_2mKr8fQxLp7Ta3',
			object: 'webhook_endpoint',
			url: 'https://example.com/granola-webhooks',
			url_redacted: false,
			events: ['note.access_granted', 'note.edited'],
			folder_ids: [],
			scopes: ['personal', 'public'],
			created_by: {
				name: 'Oat Benson',
				email: 'oat@granola.ai',
			},
			enabled: true,
			created_at: '2026-01-27T15:30:00Z',
			signing_secret: 'whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
		},
	},
	{
		id: 'webhookEndpoints.list',
		fn: 'webhookEndpointsList',
		method: 'GET',
		input: {},
		path: '/v1/webhook-endpoints',
		query: {},
		body: null,
		response: {
			webhook_endpoints: [
				{
					id: 'whe_2mKr8fQxLp7Ta3',
					object: 'webhook_endpoint',
					url: 'https://example.com/granola-webhooks',
					url_redacted: false,
					events: ['note.access_granted', 'note.edited'],
					folder_ids: [],
					scopes: ['personal', 'public'],
					created_by: {
						name: 'Oat Benson',
						email: 'oat@granola.ai',
					},
					enabled: true,
					created_at: '2026-01-27T15:30:00Z',
				},
			],
		},
	},
	{
		id: 'webhookEndpoints.update',
		fn: 'webhookEndpointsUpdate',
		method: 'PATCH',
		input: {
			webhook_endpoint_id: 'whe_2mKr8fQxLp7Ta3',
			enabled: false,
		},
		path: '/v1/webhook-endpoints/whe_2mKr8fQxLp7Ta3',
		query: {},
		body: {
			enabled: false,
		},
		response: {
			id: 'whe_2mKr8fQxLp7Ta3',
			object: 'webhook_endpoint',
			url: 'https://example.com/granola-webhooks',
			url_redacted: false,
			events: ['note.access_granted', 'note.edited'],
			folder_ids: [],
			scopes: ['personal', 'public'],
			created_by: {
				name: 'Oat Benson',
				email: 'oat@granola.ai',
			},
			enabled: true,
			created_at: '2026-01-27T15:30:00Z',
		},
	},
	{
		id: 'webhookEndpoints.delete',
		fn: 'webhookEndpointsDelete',
		method: 'DELETE',
		input: {
			webhook_endpoint_id: 'whe_2mKr8fQxLp7Ta3',
		},
		path: '/v1/webhook-endpoints/whe_2mKr8fQxLp7Ta3',
		query: {},
		body: null,
		response: {
			id: 'whe_2mKr8fQxLp7Ta3',
			object: 'webhook_endpoint',
			deleted: true,
		},
	},
	{
		id: 'legalHolds.create',
		fn: 'legalHoldsCreate',
		method: 'POST',
		input: {
			name: 'corsair-plugin-test',
			covers_entire_workspace: false,
		},
		path: '/v1/legal-holds',
		query: {},
		body: {
			name: 'corsair-plugin-test',
			covers_entire_workspace: false,
		},
		response: {
			id: 'lgh_Abc123XyZ456De',
			object: 'legal_hold',
			name: 'X v. Y',
			description: 'Preservation notice 2026-08-12',
			covers_entire_workspace: false,
			custodian_count: 3,
			created_at: '2026-09-21T10:00:00Z',
			released_at: null,
		},
	},
	{
		id: 'legalHolds.list',
		fn: 'legalHoldsList',
		method: 'GET',
		input: {
			page_size: 10,
		},
		path: '/v1/legal-holds',
		query: {
			page_size: 10,
		},
		body: null,
		response: {
			legal_holds: [
				{
					id: 'lgh_Abc123XyZ456De',
					object: 'legal_hold',
					name: 'X v. Y',
					description: 'Preservation notice 2026-08-12',
					covers_entire_workspace: false,
					custodian_count: 3,
					created_at: '2026-09-21T10:00:00Z',
					released_at: null,
				},
			],
			hasMore: false,
			cursor: null,
		},
	},
	{
		id: 'legalHolds.get',
		fn: 'legalHoldsGet',
		method: 'GET',
		input: {
			hold_id: 'lgh_Abc123XyZ456De',
		},
		path: '/v1/legal-holds/lgh_Abc123XyZ456De',
		query: {},
		body: null,
		response: {
			id: 'lgh_Abc123XyZ456De',
			object: 'legal_hold',
			name: 'X v. Y',
			description: 'Preservation notice 2026-08-12',
			covers_entire_workspace: false,
			custodian_count: 3,
			created_at: '2026-09-21T10:00:00Z',
			released_at: null,
		},
	},
	{
		id: 'legalHolds.update',
		fn: 'legalHoldsUpdate',
		method: 'PATCH',
		input: {
			hold_id: 'lgh_Abc123XyZ456De',
			description: 'Updated',
		},
		path: '/v1/legal-holds/lgh_Abc123XyZ456De',
		query: {},
		body: {
			description: 'Updated',
		},
		response: {
			id: 'lgh_Abc123XyZ456De',
			object: 'legal_hold',
			name: 'X v. Y',
			description: 'Preservation notice 2026-08-12',
			covers_entire_workspace: false,
			custodian_count: 3,
			created_at: '2026-09-21T10:00:00Z',
			released_at: null,
		},
	},
	{
		id: 'legalHolds.release',
		fn: 'legalHoldsRelease',
		method: 'DELETE',
		input: {
			hold_id: 'lgh_Abc123XyZ456De',
		},
		path: '/v1/legal-holds/lgh_Abc123XyZ456De',
		query: {},
		body: null,
		response: {
			id: 'id_123',
			object: 'legal_hold',
			released: true,
			released_at: '2026-12-05T10:00:00.000Z',
		},
	},
	{
		id: 'legalHolds.addCustodians',
		fn: 'legalHoldsAddCustodians',
		method: 'POST',
		input: {
			hold_id: 'lgh_Abc123XyZ456De',
			custodians: [
				{
					email: 'person@example.com',
				},
			],
		},
		path: '/v1/legal-holds/lgh_Abc123XyZ456De/custodians',
		query: {},
		body: {
			custodians: [
				{
					email: 'person@example.com',
				},
			],
		},
		response: {
			custodians: [
				{
					id: 'lhc_7Yt3nBv8Wq2Lms',
					object: 'legal_hold_custodian',
					user: {
						object: 'user',
						id: 'usr_9Kd2mPq7Rt4Xyz',
						email: 'person@example.com',
					},
					added_at: '2026-09-21T10:00:00Z',
					removed_at: null,
				},
			],
		},
	},
	{
		id: 'legalHolds.listCustodians',
		fn: 'legalHoldsListCustodians',
		method: 'GET',
		input: {
			hold_id: 'lgh_Abc123XyZ456De',
		},
		path: '/v1/legal-holds/lgh_Abc123XyZ456De/custodians',
		query: {},
		body: null,
		response: {
			custodians: [
				{
					id: 'lhc_7Yt3nBv8Wq2Lms',
					object: 'legal_hold_custodian',
					user: {
						object: 'user',
						id: 'usr_9Kd2mPq7Rt4Xyz',
						email: 'person@example.com',
					},
					added_at: '2026-09-21T10:00:00Z',
					removed_at: null,
				},
			],
			hasMore: false,
			cursor: null,
		},
	},
	{
		id: 'legalHolds.removeCustodian',
		fn: 'legalHoldsRemoveCustodian',
		method: 'DELETE',
		input: {
			hold_id: 'lgh_Abc123XyZ456De',
			custodian_id: 'lhc_7Yt3nBv8Wq2Lms',
		},
		path: '/v1/legal-holds/lgh_Abc123XyZ456De/custodians/lhc_7Yt3nBv8Wq2Lms',
		query: {},
		body: null,
		response: {
			id: 'id_123',
			object: 'legal_hold_custodian',
			removed: true,
			removed_at: '2026-12-05T10:00:00.000Z',
		},
	},
	{
		id: 'notes.search',
		fn: 'notesSearch',
		method: 'POST',
		input: {
			keywords: ['pricing'],
			participant: 'acme.com',
		},
		path: '/v1/notes/search',
		query: {},
		body: {
			keywords: ['pricing'],
			participant: 'acme.com',
		},
		response: {
			notes: [
				{
					id: 'not_1d3tmYTlCICgjy',
					object: 'note',
					title: 'Quarterly yoghurt budget review',
					owner: {
						name: null,
						email: null,
					},
					created_at: '2026-01-27T15:30:00Z',
					updated_at: '2026-01-27T16:45:00Z',
					deleted_at: null,
					meeting_at: '2026-01-27T15:30:00Z',
				},
			],
			hasMore: true,
			cursor: 'id_123',
			completion_status: 'more_available',
		},
	},
	{
		id: 'transcripts.search',
		fn: 'transcriptsSearch',
		method: 'POST',
		input: {
			keywords: ['renewal date'],
			note_ids: ['not_1d3tmYTlCICgjy'],
		},
		path: '/v1/notes/transcripts/search',
		query: {},
		body: {
			keywords: ['renewal date'],
			note_ids: ['not_1d3tmYTlCICgjy'],
		},
		response: {
			notes: [
				{
					id: 'not_1d3tmYTlCICgjy',
					object: 'note',
					title: 'Quarterly yoghurt budget review',
					owner: {
						name: null,
						email: null,
					},
					created_at: '2026-01-27T15:30:00Z',
					updated_at: '2026-01-27T16:45:00Z',
					deleted_at: null,
					meeting_at: '2026-01-27T15:30:00Z',
					passages: [
						{
							text: 'so the pricing for the Greek range goes up in January, and we tell the retailers next week',
							start_time: '2026-01-27T15:42:10Z',
							matched_keywords: ['pricing'],
						},
					],
				},
			],
			hasMore: true,
			cursor: 'id_123',
			completion_status: 'more_available',
		},
	},
];

describe('granola operations', () => {
	beforeEach(() => mockRequest.mockReset());

	it('has one case per route', () => {
		expect(CASES.map((c) => c.id).sort()).toEqual(
			Object.keys(GRANOLA_ROUTES).sort(),
		);
	});

	it.each(CASES.map((c) => [c.id, c] as const))('%s', async (_id, c) => {
		mockRequest.mockResolvedValueOnce(c.response);
		const ctx = context();
		// Each case pairs an operation with its own input, so calling through this one signature is safe.
		const run = endpoints[c.fn] as (
			ctx: GranolaContext,
			input: Record<string, unknown>,
		) => Promise<unknown>;
		const result = await run(ctx, c.input);
		expect(mockRequest).toHaveBeenCalledTimes(1);
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://public-api.granola.ai');
		expect(options).toMatchObject({ method: c.method, url: c.path });
		expect(options?.query ?? {}).toEqual(c.query);
		if (c.body) expect(options?.body).toEqual(c.body);
		else expect(options?.body).toBeUndefined();
		expect(EndpointOutputSchemas[c.id].safeParse(result).success).toBe(true);
		// The parsed result keeps every documented field of the response.
		expect(result).toEqual(c.response);
		expect(JSON.stringify(result)).not.toContain('test_key_123');
	});
});
