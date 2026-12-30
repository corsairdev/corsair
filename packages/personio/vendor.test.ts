import { createHmac } from 'node:crypto';
import { createPersonioTokenResolver } from './auth';
import { createPersonioOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { PersonioContext } from './index';
import {
	matchPersonioTenant,
	matchPersonioWebhook,
	personioEvents,
	personioWebhooksNested,
	verifyPersonioWebhook,
} from './webhooks';

const ctx = {
	key: 'fixture-access',
	options: {},
	$getAccountId: async () => '',
} as PersonioContext;
const webhookSecret = 'fixture-signing-key';
afterEach(() => jest.restoreAllMocks());

it('exchanges client credentials via a form and shares the token by tenant', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			access_token: 'fixture-access',
			expires_in: 86400,
			token_type: 'Bearer',
		}),
	);
	const getToken = createPersonioTokenResolver();
	const credentials = {
		clientId: 'fixture-id',
		clientSecret: 'fixture-secret',
	};
	expect(
		await Promise.all([
			getToken('tenant-a', credentials),
			getToken('tenant-a', credentials),
		]),
	).toEqual(['fixture-access', 'fixture-access']);
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.personio.de/v2/auth/token',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(String(fetcher.mock.calls[0]?.[1]?.body)).toBe(
		'grant_type=client_credentials&client_id=fixture-id&client_secret=fixture-secret',
	);
	await getToken('tenant-b', credentials);
	expect(fetcher).toHaveBeenCalledTimes(2);
});

it('follows the next link of the org unit list', async () => {
	const cursor = 'cur_next_page=';
	const first = {
		_data: [
			{
				id: '231',
				name: 'My Department',
				type: 'department',
				abbreviation: 'MDX',
				description: 'My Department described.',
				resource_uri: 'https://www.personio.de/mdx',
				create_time: '2024-03-27T08:22:04Z',
				parent_id: '123',
				parent_chain: ['123', '45'],
				_meta: {
					links: {
						self: {
							href: 'https://api.personio.de/v2/org-units/231?type=department',
						},
					},
				},
			},
		],
		_meta: {
			links: {
				next: {
					href: 'https://api.personio.de/v2/org-units?type=department&include_parent_chain=true&limit=1&cursor=cur_next_page%3D',
				},
			},
		},
	};
	const last = {
		_data: [],
		_meta: {
			links: {
				self: { href: 'https://api.personio.de/v2/org-units?type=department' },
			},
		},
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const list = createPersonioOperation('orgUnits.list');
	const result = await list(ctx, {
		type: 'department',
		include_parent_chain: true,
		limit: 1,
	});
	expect(result).toEqual(first);
	const next = new URL(result._meta?.links?.next?.href ?? '');
	expect(next.searchParams.get('cursor')).toBe(cursor);
	expect(
		await list(ctx, {
			type: 'department',
			include_parent_chain: true,
			limit: 1,
			cursor,
		}),
	).toEqual(last);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://api.personio.de/v2/org-units?type=department&include_parent_chain=true&limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://api.personio.de/v2/org-units?type=department&include_parent_chain=true&limit=1&cursor=cur_next_page%3D',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer fixture-access');
});

it('keeps the documented cursor validation reason without the trace ID', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				personio_trace_id: '1a9eeaf4-db8f-47a6-b6be-f910e8e63b05',
				timestamp: '2024-03-27T08:22:04Z',
				errors: [
					{ title: 'Invalid request parameter', detail: 'Cursor is not valid' },
				],
			},
			{ status: 400, headers: { 'Content-Type': 'application/problem+json' } },
		),
	);
	const error = await createPersonioOperation('orgUnits.list')(ctx, {
		type: 'department',
		cursor: 'invalid',
	}).catch((failure: unknown) => failure);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.personio.de/v2/org-units?type=department&cursor=invalid',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toMatchObject({
		status: 400,
		message: 'Cursor is not valid (Personio HTTP 400)',
		body: {},
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(error as Error)).toBe(true);
});

it('sends the project creation JSON body', async () => {
	const input = {
		name: 'Project Name',
		status: 'ACTIVE',
		project_code: 'PRJ-1234',
		description: 'Project description',
		cost_center: { id: '1234' },
		assigned_to_all: false,
		parent_project: { id: '1234' },
		start: { date: '2022-01-01' },
		end: { date: '2022-01-01' },
		billable: false,
		client_name: 'ACME Inc.',
		project_type: 'External',
	} as const;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ id: 'some-random-id' }, { status: 201 }),
		);
	expect(
		await createPersonioOperation('projects.create')(ctx, input),
	).toMatchObject({ id: 'some-random-id' });
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.personio.de/v2/projects',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('deletes a project by ID and accepts HTTP 204', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await createPersonioOperation('projects.delete')(ctx, {
		id: 'some-random-id',
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.personio.de/v2/projects/some-random-id',
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

describe('Personio signed deliveries', () => {
	it.each(Object.entries(personioEvents))(
		'preserves %s and rejects tampered bytes',
		async (name, event) => {
			const timestamp = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
			const payload = {
				company_id: '121315',
				occurred_at: '2024-04-05T16:19:56Z',
				event_name: event,
				payload: { id: '4767' },
			};
			const rawBody = JSON.stringify(payload);
			const signature = createHmac('sha256', webhookSecret)
				.update(`${timestamp}.${rawBody}`)
				.digest('hex');
			const headers = {
				'X-Personio-Webhook-Timestamp': timestamp,
				'X-Personio-Webhook-Signature': `${'0'.repeat(64)},${signature}`,
				'X-Personio-Webhook-Signature-Key-Ids': 'old,new',
			};
			const delivery = { headers, rawBody, payload };
			const handler =
				personioWebhooksNested.events[name as keyof typeof personioEvents];
			expect(matchPersonioWebhook({ headers, body: rawBody })).toBe(true);
			expect(matchPersonioTenant({ headers, body: rawBody })).toEqual({
				linkType: 'company_id',
				externalId: '121315',
			});
			expect(handler.match({ headers, body: rawBody })).toBe(true);
			expect(
				await handler.handler({ ...ctx, key: webhookSecret }, delivery),
			).toEqual({ success: true, data: payload });
			expect(
				await handler.handler(
					{ ...ctx, key: webhookSecret },
					{ ...delivery, rawBody: rawBody + ' ' },
				),
			).toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('verifies the published signing vector and rejects it outside the five-minute window', () => {
		const timestamp = '2026-06-24T15:00:00Z';
		const request = {
			headers: {
				'X-Personio-Webhook-Timestamp': timestamp,
				'X-Personio-Webhook-Signature':
					'a8bf1302902ef5eb7e215be6609aa86462adeb7cbc378811801fea691e0f064d',
			},
			rawBody: '{"event":"ping"}',
			payload: { event: 'ping' },
		};
		const fixtureKey =
			'5e54aea2f2746789e0a569d6208f2cf40944b3ba262f344628816bd8ea20dc28';
		expect(
			verifyPersonioWebhook(request, fixtureKey, Date.parse(timestamp)),
		).toBe(true);
		expect(
			verifyPersonioWebhook(
				request,
				fixtureKey,
				Date.parse(timestamp) + 301_000,
			),
		).toBe(false);
	});
});
