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

it('does not expose an echoed credential in a validation field or across the diagnostic cutoff', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		Response.json(
			{
				code: 'BAD_REQUEST',
				message: `${'a'.repeat(4092)} ${key}`,
				data: {
					errors: {
						[key]: ['Invalid input'],
						publishAt: ['Invalid date format'],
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
		body: {
			data: {
				errors: {
					'[REDACTED]': ['Invalid input'],
					publishAt: ['Invalid date format'],
				},
			},
		},
		message: expect.not.stringContaining('ordinal'),
	});
});

it('rejects an empty-channel idea before sending and requires approval to archive one', async () => {
	const app = ordinal({ key });
	const fetch = jest.mocked(globalThis.fetch);
	await expect(
		client().ideas.create({ body: { title: 'Launch draft' } }),
	).rejects.toThrow('Select at least one social channel.');
	expect(fetch).not.toHaveBeenCalled();
	expect(app.endpointMeta?.['ideas.archive']?.riskLevel).toBe('destructive');
});

it('retrieves signed Amplify media on the server and returns file content without its URL', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const id = '497f6eca-6276-4993-bfeb-53cbbbba6f08';
	const assetId = '550e8400-e29b-41d4-a716-446655441210';
	const assetUrl =
		'https://storage.tryordinal.com/signed/launch-graphic.png?token=unit-signature';
	const body = {
		id,
		actions: [
			{
				targetPost: {
					linkedInContent: {
						assets: [
							{ id: assetId, name: 'launch-graphic.png', url: assetUrl },
						],
					},
				},
			},
		],
	};
	fetch
		.mockResolvedValueOnce(Response.json(body))
		.mockResolvedValueOnce(Response.json(body))
		.mockResolvedValueOnce(
			new Response(new Uint8Array([137, 80, 78, 71]), {
				headers: { 'Content-Type': 'image/png' },
			}),
		);
	const api = client();
	const details = await api.amplifyLinks.get({ id });
	expect(details).toMatchObject({
		actions: [
			{ targetPost: { linkedInContent: { assets: [{ id: assetId }] } } },
		],
	});
	expect(JSON.stringify(details)).not.toContain('storage.tryordinal.com');
	await expect(
		api.amplifyLinks.downloadAsset({ id, assetId }),
	).resolves.toMatchObject({
		filename: 'launch-graphic.png',
		contentType: 'image/png',
		byteLength: 4,
		contentBase64: 'iVBORw==',
	});
	expect(String(fetch.mock.calls[1]?.[0])).toBe(
		'https://app.tryordinal.com/api/v1/amplify-links/497f6eca-6276-4993-bfeb-53cbbbba6f08',
	);
	expect(String(fetch.mock.calls[2]?.[0])).toBe(assetUrl);
	expect(
		new Headers(fetch.mock.calls[2]?.[1]?.headers).get('Authorization'),
	).toBeNull();
});

it('surfaces an expired Amplify URL as a storage error', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const id = '497f6eca-6276-4993-bfeb-53cbbbba6f08';
	const assetId = '550e8400-e29b-41d4-a716-446655441210';
	fetch
		.mockResolvedValueOnce(
			Response.json({
				id,
				actions: [
					{
						targetPost: {
							linkedInContent: {
								assets: [
									{
										id: assetId,
										url: 'https://storage.tryordinal.com/signed/launch-graphic.png?token=unit-expired',
									},
								],
							},
						},
					},
				],
			}),
		)
		.mockResolvedValueOnce(new Response('Forbidden', { status: 403 }));
	await expect(
		client().amplifyLinks.downloadAsset({ id, assetId }),
	).rejects.toThrow('Ordinal asset storage returned HTTP 403.');
});

it('returns an Amplify file larger than the default inline size to a standalone SDK caller', async () => {
	const fetch = jest.mocked(globalThis.fetch);
	const id = '497f6eca-6276-4993-bfeb-53cbbbba6f08';
	const assetId = '550e8400-e29b-41d4-a716-446655441210';
	const file = Buffer.alloc(700001);
	fetch.mockResolvedValueOnce(
		Response.json({
			id,
			assets: [
				{
					id: assetId,
					name: 'example.png',
					url: 'https://storage.tryordinal.com/signed/example.png?token=unit-only',
				},
			],
		}),
	);
	fetch.mockResolvedValueOnce(
		new Response(file, { headers: { 'Content-Type': 'image/png' } }),
	);
	await expect(
		client().amplifyLinks.downloadAsset({ id, assetId }),
	).resolves.toMatchObject({
		byteLength: file.length,
		contentBase64: file.toString('base64'),
	});
});
