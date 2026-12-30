import { createAircallOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { AircallContext } from './index';
import {
	aircallEvents,
	aircallWebhooksNested,
	matchAircallWebhook,
} from './webhooks';

const ctx = {
	key: 'fixture-api-id:fixture-token',
	options: {},
	$getAccountId: async () => '',
} as AircallContext;

afterEach(() => jest.restoreAllMocks());

it('pings the Aircall API with the documented Basic credentials', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ ping: 'pong' }));
	expect(await createAircallOperation('connection.ping')(ctx, {})).toEqual({
		ping: 'pong',
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.aircall.io/v1/ping',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Basic Zml4dHVyZS1hcGktaWQ6Zml4dHVyZS10b2tlbg==');
});

it('follows Aircall’s next page link for calls', async () => {
	const first = {
		meta: {
			count: 20,
			total: 2234,
			current_page: 1,
			per_page: 20,
			next_page_link:
				'https://api.aircall.io/v1/calls?order=asc&page=2&per_page=20',
			previous_page_link: null,
		},
		calls: [
			{ id: 812, sid: 'CA1234567890', direction: 'outbound', status: 'done' },
		],
	};
	const next = {
		meta: {
			count: 0,
			total: 2234,
			current_page: 2,
			per_page: 20,
			next_page_link: null,
		},
		calls: [],
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(next));
	const list = createAircallOperation('calls.list');
	expect(await list(ctx, { order: 'asc', per_page: 20 })).toMatchObject(first);
	const page = Number(
		new URL(first.meta.next_page_link).searchParams.get('page'),
	);
	expect(await list(ctx, { order: 'asc', page, per_page: 20 })).toMatchObject(
		next,
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		'https://api.aircall.io/v1/calls?order=asc&per_page=20',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		'https://api.aircall.io/v1/calls?order=asc&page=2&per_page=20',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('creates a contact with Aircall’s phone_numbers objects', async () => {
	const body = {
		first_name: 'Gary',
		last_name: 'Jennings',
		information: 'external_custom_id:87123',
		phone_numbers: [{ label: 'Work', value: '+12025550110' }],
	};
	const response = {
		contact: {
			id: 719,
			first_name: body.first_name,
			last_name: body.last_name,
			company_name: null,
		},
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response, { status: 201 }));
	expect(
		await createAircallOperation('contacts.create')(ctx, body),
	).toMatchObject(response);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.aircall.io/v1/contacts',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it('deletes a contact using the documented JSON content type and a 204 response', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await createAircallOperation('contacts.delete')(ctx, { id: 710 });
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.aircall.io/v1/contacts/710',
		expect.objectContaining({ method: 'DELETE' }),
	);
	const init = fetcher.mock.calls[0]?.[1];
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(init?.body).toBeUndefined();
});

it('maps a missing Aircall contact to a scrubbed not-found error', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ error: 'Not Found' }, { status: 404 }));
	const error = await createAircallOperation('contacts.get')(ctx, {
		id: 710,
	}).catch((failure: unknown) => failure);
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.aircall.io/v1/contacts/710',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(error).toMatchObject({
		status: 404,
		message: 'Not Found (Aircall HTTP 404)',
		body: {},
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
});

it.each(Object.entries(aircallEvents))(
	'verifies %s with the per-subscription token',
	async (name, event) => {
		const eventData = {
			event,
			resource: 'call',
			timestamp: 1585002050,
			data: { id: 812 },
		};
		const payload = { ...eventData, token: 'fixture-webhook-token' };
		const rawBody = JSON.stringify(payload);
		const webhook =
			aircallWebhooksNested.events[name as keyof typeof aircallEvents];
		expect(matchAircallWebhook({ headers: {}, body: rawBody })).toBe(true);
		expect(webhook.match({ headers: {}, body: rawBody })).toBe(true);
		expect(
			await webhook.handler(
				{ ...ctx, key: 'fixture-webhook-token' },
				{ headers: {}, payload, rawBody },
			),
		).toEqual({ success: true, data: eventData });
		expect(
			await webhook.handler(ctx, { headers: {}, payload, rawBody }),
		).toMatchObject({ success: false, statusCode: 401 });
	},
);
