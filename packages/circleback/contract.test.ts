import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { circleback } from './index';

const key = 'cb_mock_default';
const secret = 'mock-signing-secret';
const kek = '0123456789abcdef0123456789abcdef';

afterEach(() => jest.restoreAllMocks());

it('returns the opaque next-page cursor and applies the same filters on the next call', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('[]', {
				headers: { Link: '</api/meetings?cursor=A%2BB%3D>; rel="next"' },
			}),
		)
		.mockResolvedValueOnce(
			new Response('[]', {
				headers: {
					Link: '<https://outside.example/api/meetings?cursor=wrong>; rel="next"',
				},
			}),
		);
	const corsair = createCorsair({ plugins: [circleback({ key })] });
	const first = await corsair.circleback.api.meetings.list({
		ownership: 'Mine',
	});
	expect(first).toEqual({ items: [], nextCursor: 'A+B=' });
	const second = await corsair.circleback.api.meetings.list({
		ownership: 'Mine',
		cursor: first.nextCursor ?? undefined,
	});
	expect(second.nextCursor).toBeNull();
	expect(String(fetchMock.mock.calls[1]?.[0])).toBe(
		'https://circleback.ai/api/meetings?ownership=Mine&cursor=A%2BB%3D',
	);
	expect(fetchMock.mock.calls[1]?.[1]?.redirect).toBe('manual');
});

it('returns transcript poll metadata until the final transcript is available', async () => {
	const segments = [{ speaker: null, text: 'Discuss planning', timestamp: 0 }];
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(segments, {
				headers: {
					'Circleback-Transcript-Cursor': 'live-1',
					'Retry-After': '3',
				},
			}),
		)
		.mockResolvedValueOnce(Response.json(segments));
	const corsair = createCorsair({ plugins: [circleback({ key })] });
	expect(
		await corsair.circleback.api.meetings.getTranscript({
			meetingId: 'meeting-01',
		}),
	).toEqual({ segments, nextCursor: 'live-1', retryAfterSeconds: 3 });
	expect(
		await corsair.circleback.api.meetings.getTranscript({
			meetingId: 'meeting-01',
			cursor: 'live-1',
		}),
	).toEqual({ segments, nextCursor: null, retryAfterSeconds: null });
	expect(String(mock.mock.calls[1]?.[0])).toContain('?cursor=live-1');
});

it.each(['https://proxy.example/circleback/meetings', '/api/meetings'])(
	'follows the cursor from %s through the configured proxy',
	async (nextPath) => {
		const baseUrl = 'https://proxy.example/circleback';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json([], {
					headers: { Link: `<${nextPath}?cursor=A%2BB%3D>; rel="next"` },
				}),
			)
			.mockResolvedValueOnce(Response.json([]));
		const corsair = createCorsair({ plugins: [circleback({ key, baseUrl })] });
		const first = await corsair.circleback.api.meetings.list({});
		expect(first).toEqual({ items: [], nextCursor: 'A+B=' });
		await corsair.circleback.api.meetings.list({
			cursor: first.nextCursor ?? undefined,
		});
		expect(String(fetch.mock.calls[1]?.[0])).toBe(
			`${baseUrl}/meetings?cursor=A%2BB%3D`,
		);
	},
);

it.each(['', 'x'.repeat(201)])(
	'handles a blank or oversized transcript cursor',
	async (cursor) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json([], {
				headers: { 'Circleback-Transcript-Cursor': cursor },
			}),
		);
		const corsair = createCorsair({ plugins: [circleback({ key })] });
		const result = corsair.circleback.api.meetings.getTranscript({
			meetingId: 'test-meeting',
		});
		if (cursor === '') {
			await expect(result).resolves.toMatchObject({ nextCursor: null });
		} else {
			await expect(result).rejects.toThrow('header that is not a token');
		}
	},
);

it('keeps validation locations and redacts a phone number in a provider error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: [
					{
						loc: ['body', 'name', { toString: null }],
						msg: 'Contact 4155550100',
					},
				],
			},
			{ status: 422 },
		),
	);
	const corsair = createCorsair({ plugins: [circleback({ key })] });
	await expect(corsair.circleback.api.meetings.list({})).rejects.toMatchObject({
		status: 422,
		message: 'Circleback 422: name: Contact [REDACTED]',
	});
});

it('reads the account key and keeps inline credentials scoped to default', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'circleback', 'sandbox');
		const corsair = createCorsair({
			plugins: [circleback({ key })],
			database: db.db,
			multiTenancy: true,
			kek,
		});
		const tenant = corsair.withTenant('sandbox').circleback;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_api_key('cb_mock_account');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json([]));
		await tenant.api.meetings.list({});
		await corsair.withTenant('default').circleback.api.meetings.list({});
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer cb_mock_account');
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe(`Bearer ${key}`);
	} finally {
		db.cleanup();
	}
});

const meeting = {
	id: 'meet-test',
	name: 'Planning',
	createdAt: '2026-01-01T12:00:00Z',
	duration: 12,
	url: null,
	recordingUrl: null,
	tags: [],
	icalUid: null,
	attendees: [],
	notes: 'Discuss planning',
	actionItems: [],
	transcript: [{ speaker: 'Speaker', text: 'Discuss planning', timestamp: 0 }],
	insights: {},
};

function delivery(signingSecret: string) {
	const body = JSON.stringify(meeting, null, 2);
	return {
		body,
		headers: {
			'X-Signature': createHmac('sha256', signingSecret)
				.update(body)
				.digest('hex'),
		},
	};
}

it('runs configured hooks only for a signed or hub-verified notes-only callback', async () => {
	const before = jest.fn();
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			circleback({
				webhookSecret: secret,
				webhookHooks: {
					events: {
						meeting: {
							before: (ctx, args) => {
								before();
								return { ctx, args, continue: true };
							},
							after,
						},
					},
				},
			}),
		],
	});
	const { transcript, ...notesOnly } = meeting;
	expect(transcript).toHaveLength(1);
	const body = JSON.stringify(notesOnly);
	const headers = {
		'X-Signature': createHmac('sha256', secret).update(body).digest('hex'),
	};
	await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject({
		response: { success: true },
		body: notesOnly,
	});
	await expect(
		processWebhook(corsair, headers, body + '\n'),
	).resolves.toMatchObject({
		response: { success: false, statusCode: 401 },
	});
	expect(after).toHaveBeenCalledTimes(1);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: notesOnly,
	});
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'circleback',
			hubVerified: true,
		}),
	).resolves.toMatchObject({ response: { success: true } });
	expect(after).toHaveBeenCalledTimes(2);
	expect(before).toHaveBeenCalledTimes(2);
});

it('verifies raw webhook bytes and rejects a changed body or reused default key', async () => {
	const corsair = createCorsair({
		plugins: [circleback({ webhookSecret: secret })],
		multiTenancy: true,
	});
	const { body, headers } = delivery(secret);
	await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject({
		action: 'events.meeting',
		response: { success: true },
		body: meeting,
	});
	await expect(
		processWebhook(corsair, headers, body + '\n'),
	).resolves.toMatchObject({
		response: { success: false, statusCode: 401 },
	});
	await expect(
		processWebhook(corsair, headers, body, { tenantId: 'sandbox' }),
	).resolves.toMatchObject({
		response: { success: false, statusCode: 401 },
	});
});

it('verifies an explicitly routed tenant using the stored signing secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'circleback', 'sandbox');
		const corsair = createCorsair({
			plugins: [circleback({ webhookSecret: 'other-secret' })],
			database: db.db,
			multiTenancy: true,
			kek,
		});
		const keys = corsair.withTenant('sandbox').circleback.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_signature(secret);
		const { headers, body } = delivery(secret);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'sandbox' }),
		).resolves.toMatchObject({
			action: 'events.meeting',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('accepts a retry marked verified by the host after the provider header is gone', async () => {
	const corsair = createCorsair({ plugins: [circleback()] });
	await expect(
		processWebhook(corsair, {}, JSON.stringify(meeting), undefined, {
			plugin: 'circleback',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.meeting',
		response: { success: true },
	});
});
