import { createHmac } from 'node:crypto';
import { createFrontOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { FrontContext } from './index';
import {
	frontEvents,
	frontWebhooksNested,
	matchFrontTenant,
	matchFrontWebhook,
} from './webhooks';

const ctx = {
	key: 'fixture-access',
	options: {},
	$getAccountId: async () => '',
} as FrontContext;
const secret = 'fixture-signing-key';

afterEach(() => jest.restoreAllMocks());

it('uses a Bearer token for Front token details', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ id: 'cmp_abc', name: 'Example' }));
	expect(await createFrontOperation('token.get')(ctx, {})).toMatchObject({
		id: 'cmp_abc',
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api2.frontapp.com/me',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer fixture-access');
});

it('follows a contacts page token from the Front pagination link', async () => {
	const first = {
		_links: { self: 'https://api2.frontapp.com/contacts?limit=1' },
		_pagination: {
			next: 'https://api2.frontapp.com/contacts?limit=1&page_token=next-page',
		},
		_results: [{ id: 'crd_123', name: 'Example' }],
	};
	const last = { _pagination: { next: null }, _results: [] };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createFrontOperation('contacts.list');
	const page = await list(ctx, { limit: 1 });
	expect(page).toEqual(first);
	const token = new URL(page._pagination?.next ?? '').searchParams.get(
		'page_token',
	);
	expect(token).toBe('next-page');
	expect(await list(ctx, { limit: 1, page_token: token ?? undefined })).toEqual(
		last,
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://api2.frontapp.com/contacts?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://api2.frontapp.com/contacts?limit=1&page_token=next-page',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('posts account domains under the documented JSON field', async () => {
	const input = {
		name: 'Example Company',
		description: 'Example account',
		domains: ['example.com'],
	};
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				id: 'acc_123',
				...input,
			},
			{ status: 201 },
		),
	);
	expect(
		await createFrontOperation('accounts.create')(ctx, input),
	).toMatchObject({ id: 'acc_123' });
	expect(fetcher).toHaveBeenCalledWith(
		'https://api2.frontapp.com/accounts',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('deletes a contact with no request body', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await createFrontOperation('contacts.delete')(ctx, { contact_id: 'crd_123' });
	expect(fetcher).toHaveBeenCalledWith(
		'https://api2.frontapp.com/contacts/crd_123',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('retries Front’s documented rate limit response, then preserves its rate metadata', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json(
			{
				_error: {
					status: 429,
					title: 'Too Many Requests',
					message: 'Rate limit exceeded. Please retry in 44148 milliseconds.',
				},
			},
			{
				status: 429,
				headers: { 'Retry-After': '0', 'X-RateLimit-Remaining': '0' },
			},
		),
	);
	const failure = await createFrontOperation('contacts.list')(ctx, {
		limit: 1,
	}).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api2.frontapp.com/contacts?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenCalledTimes(4);
	expect(failure).toMatchObject({
		status: 429,
		message: 'Rate limit exceeded (Front HTTP 429)',
		body: {},
		rateLimitRemaining: 0,
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(failure as Error)).toBe(true);
}, 15_000);

function delivery(type: string, challenge?: string) {
	const payload = {
		type,
		authorization: { id: 'cmp_abc' },
		...(challenge === undefined
			? {
					payload: {
						id: 'evt_example',
						conversation: {
							_meta: { type: 'conversation' },
							data: { id: 'cnv_example' },
						},
					},
				}
			: {}),
	};
	const rawBody = JSON.stringify(payload);
	const timestamp = '1780000000000';
	const headers = {
		'X-Front-Request-Timestamp': timestamp,
		'X-Front-Signature': createHmac('sha256', secret)
			.update(`${timestamp}:${rawBody}`)
			.digest('base64'),
		...(challenge !== undefined ? { 'X-Front-Challenge': challenge } : {}),
	};
	return { headers, payload, rawBody };
}

describe('Front signed application events', () => {
	const webhookContext = { ...ctx, key: secret };
	it.each(Object.entries(frontEvents))(
		'returns the verified %s payload',
		async (name, type) => {
			const request = delivery(type);
			const raw = { headers: request.headers, body: request.rawBody };
			const webhook =
				frontWebhooksNested.events[name as keyof typeof frontEvents];
			expect(matchFrontWebhook(raw)).toBe(true);
			expect(matchFrontTenant(raw)).toEqual({
				linkType: 'company_id',
				externalId: 'cmp_abc',
			});
			expect(webhook.match(raw)).toBe(true);
			expect(await webhook.handler(webhookContext, request)).toEqual({
				success: true,
				data: request.payload,
			});
			expect(
				await webhook.handler(webhookContext, {
					...request,
					rawBody: request.rawBody + ' ',
				}),
			).toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('echoes Front’s setup challenge after verifying the signature', async () => {
		const request = delivery('sync', 'challenge-value');
		expect(
			frontWebhooksNested.registration.challenge.match({
				headers: request.headers,
				body: request.rawBody,
			}),
		).toBe(true);
		expect(
			await frontWebhooksNested.registration.challenge.handler(
				webhookContext,
				request,
			),
		).toEqual({
			success: true,
			statusCode: 200,
			returnToSender: { challenge: 'challenge-value' },
		});
		expect(
			await frontWebhooksNested.registration.challenge.handler(ctx, request),
		).toMatchObject({ success: false, statusCode: 401 });
	});
});
