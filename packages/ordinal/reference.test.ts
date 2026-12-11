import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ordinal } from './index';

const key = 'ordinal-reference-unit';
const postId = '550e8400-e29b-41d4-a716-446655440000';
const nextCursor = '550e8400-e29b-41d4-a716-446655440001';
const workspace = { id: postId, name: 'Acme Inc', slug: 'acme' };
const client = () => createCorsair({ plugins: [ordinal({ key })] }).ordinal.api;

it('follows Ordinal nextCursor and sends comma-separated post ids as a single query value', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch
		.mockResolvedValueOnce(
			Response.json({
				posts: [
					{
						id: postId,
						title: 'Q4 Product Launch Announcement',
						status: 'Scheduled',
					},
				],
				nextCursor,
				hasMore: true,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ posts: [], nextCursor: null, hasMore: false }),
		);
	const api = client();
	const first = await api.posts.list({
		limit: 20,
		ids: [postId, nextCursor],
	});
	expect(first).toMatchObject({ nextCursor, hasMore: true });
	if (!('nextCursor' in first) || typeof first.nextCursor !== 'string')
		throw new Error('Ordinal omitted the documented cursor.');
	expect(
		await api.posts.list({ limit: 20, cursor: first.nextCursor }),
	).toMatchObject({ posts: [], hasMore: false });
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		'https://app.tryordinal.com/api/v1/posts?limit=20&ids=550e8400-e29b-41d4-a716-446655440000%2C550e8400-e29b-41d4-a716-446655440001',
	);
	expect(String(fetch.mock.calls[1]?.[0])).toBe(
		'https://app.tryordinal.com/api/v1/posts?limit=20&cursor=550e8400-e29b-41d4-a716-446655440001',
	);
});

it('creates a scheduled post using the documented nested LinkedIn JSON', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json({
			id: postId,
			title: 'Q4 Product Launch Announcement',
			status: 'Scheduled',
		}),
	);
	const request = {
		title: 'Q4 Product Launch Announcement',
		publishAt: '2026-01-15T14:00:00.000Z',
		status: 'Scheduled' as const,
		linkedIn: {
			profileId: nextCursor,
			copy: 'Excited to announce our new product launch!',
			assets: [{ assetId: '550e8400-e29b-41d4-a716-446655440010' }],
		},
	};
	expect(await client().posts.create({ body: request })).toMatchObject({
		id: postId,
		status: 'Scheduled',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://app.tryordinal.com/api/v1/posts');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer ordinal-reference-unit',
	);
	expect(init?.body).toBe(
		'{"title":"Q4 Product Launch Announcement","publishAt":"2026-01-15T14:00:00.000Z","status":"Scheduled","linkedIn":{"profileId":"550e8400-e29b-41d4-a716-446655440001","copy":"Excited to announce our new product launch!","assets":[{"assetId":"550e8400-e29b-41d4-a716-446655440010"}]}}',
	);
});

it('deletes a webhook subscription by its documented UUID without a request body', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(Response.json({ success: true }));
	expect(
		await client().webhooks.delete({
			id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
		}),
	).toMatchObject({ success: true });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://app.tryordinal.com/api/v1/webhooks/497f6eca-6276-4993-bfeb-53cbbbba6f08',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it('keeps the published 400 code and field reasons', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{
				code: 'BAD_REQUEST',
				message: 'Bad Request',
				data: {
					errors: {
						publishAt: ['Invalid date format'],
						status: ['Invalid enum value'],
					},
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		client().posts.schedule({
			id: postId,
			body: { publishAt: '2026-01-15T14:00:00.000Z' },
		}),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Ordinal HTTP 400: Bad Request (BAD_REQUEST) publishAt: Invalid date format status: Invalid enum value',
	});
});

it('keeps empty, punctuation and enum values from damaging Ordinal error reasons', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	for (const notes of ['', ' ', '-']) {
		fetch.mockResolvedValueOnce(
			Response.json(
				{
					code: 'BAD_REQUEST',
					message:
						'Scheduled is allowed only for future dates. Contact support@tryordinal.com.',
				},
				{ status: 400 },
			),
		);
		await expect(
			client().posts.update({
				id: postId,
				body: { status: 'Scheduled', notes },
			}),
		).rejects.toMatchObject({
			status: 400,
			message:
				'Ordinal HTTP 400: Scheduled is allowed only for future dates. Contact support@tryordinal.com. (BAD_REQUEST)',
		});
	}
});

it('scrubs credential and contact values while preserving the vendor error', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{
				code: 'BAD_REQUEST',
				message:
					'Invite rejected for pending@example.net. Follow up with staff@other.example. Credential ordinal-reference-unit.',
			},
			{ status: 400 },
		),
	);
	await expect(
		client().invites.create({ body: { email: 'pending@example.net' } }),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Ordinal HTTP 400: Invite rejected for [REDACTED]. Follow up with [REDACTED]. Credential [REDACTED]. (BAD_REQUEST)',
	});
});

it('rejects unknown nested inputs before sending a request', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const body = { linkedIn: { copy: 'Launch copy', unrecognizedSetting: true } };
	await expect(client().posts.update({ id: postId, body })).rejects.toThrow(
		/body\.linkedIn.*Unknown fields/,
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('preserves a long Retry-After without waiting beyond the total cap', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{
				code: 'TOO_MANY_REQUESTS',
				message:
					'Rate limit of 100 requests per 60s exceeded. Quota resets in 45 seconds',
			},
			{ status: 429, headers: { 'Retry-After': '61' } },
		),
	);
	await expect(client().posts.list({ limit: 20 })).rejects.toMatchObject({
		status: 429,
		retryAfter: 61_000,
		message:
			'Ordinal HTTP 429: Rate limit of 100 requests per 60s exceeded. Quota resets in 45 seconds (TOO_MANY_REQUESTS)',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('returns empty success and masks a webhook secret even in an unexpected successful write body', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			Response.json([
				{ signingSecret: 'secret-test-value', status: 'created' },
			]),
		);
	const api = client();
	await expect(api.workspace.get({})).resolves.toEqual({
		ok: true,
		status: 204,
	});
	await expect(api.webhooks.delete({ id: postId })).resolves.toEqual({
		ok: true,
		status: 204,
	});
	await expect(
		api.webhooks.create({
			body: {
				name: 'CRM Sync',
				url: 'https://example.com/webhooks/ordinal',
				topics: ['post.published'],
			},
		}),
	).resolves.toEqual({ ok: true, status: 200, body: [{ status: 'created' }] });
});

it('uses the default option when the keys API is present and prefers a stored key after it is set', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'ordinal', 'default');
		const app = createCorsair({
			plugins: [ordinal({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.ordinal.issue_new_dek();
		await app.ordinal.keys.issue_new_dek();
		const fetch = jest.mocked(globalThis.fetch);
		fetch
			.mockResolvedValueOnce(Response.json(workspace))
			.mockResolvedValueOnce(Response.json(workspace));
		await app.ordinal.api.workspace.get({});
		await app.ordinal.keys.set_api_key('ordinal-stored-unit');
		await app.ordinal.api.workspace.get({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer ordinal-reference-unit', 'Bearer ordinal-stored-unit']);
	} finally {
		db.cleanup();
	}
});
