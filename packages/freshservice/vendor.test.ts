import { createFreshserviceOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { FreshserviceContext } from './index';

const ctx = {
	key: 'fixture-key',
	options: { companyDomain: 'example-company' },
	$getAccountId: async () => '',
} as FreshserviceContext;
const base = 'https://example-company.freshservice.com';
it('reads the object in a single-location response', async () => {
	const payload = { locations: { id: 1, name: 'Head Office' } };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(payload));
	await expect(
		createFreshserviceOperation('locations.get')(ctx, { id: 1 }),
	).resolves.toEqual(payload);
	expect(String(fetcher.mock.calls[0]?.[0])).toMatch(
		/\/api\/v2\/locations\/1$/,
	);
});

afterEach(() => jest.restoreAllMocks());

it('requests two numbered ticket pages with the documented Basic authorization', async () => {
	const first = {
		tickets: [{ id: 266, subject: 'Ticket Title', status: 2, priority: 3 }],
	};
	const next = { tickets: [] };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(next));
	const list = createFreshserviceOperation('tickets.list');
	expect(await list(ctx, { per_page: 1, page: 1 })).toEqual(first);
	expect(await list(ctx, { per_page: 1, page: 2 })).toEqual(next);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		`${base}/api/v2/tickets?per_page=1&page=1`,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		`${base}/api/v2/tickets?per_page=1&page=2`,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Basic Zml4dHVyZS1rZXk6WA==');
});

it('reads an individual ticket by its display ID', async () => {
	const response = {
		ticket: { id: 266, subject: 'Ticket Title', status: 2, priority: 3 },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	expect(
		await createFreshserviceOperation('tickets.get')(ctx, { id: 266 }),
	).toEqual(response);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/v2/tickets/266`,
		expect.objectContaining({ method: 'GET' }),
	);
});

it('sends the ticket subject, requester, status and priority as JSON', async () => {
	const input = {
		subject: 'Support Needed...',
		description: 'Details about the issue...',
		email: 'requester@example.test',
		priority: 1,
		status: 2,
	};
	const response = {
		ticket: { id: 265, subject: input.subject, status: 2, priority: 1 },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response, { status: 201 }));
	expect(
		await createFreshserviceOperation('tickets.create')(ctx, input),
	).toEqual(response);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/v2/tickets`,
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('deletes a ticket and accepts the vendor’s empty HTTP 204 response', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	expect(
		await createFreshserviceOperation('tickets.delete')(ctx, { id: 58 }),
	).toEqual({ success: true });
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/v2/tickets/58`,
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('maps the documented validation error without leaking customer fields', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				description: 'Validation failed',
				errors: [
					{
						field: 'email',
						message: 'It should be a valid email.',
						code: 'invalid_value',
					},
				],
			},
			{ status: 400 },
		),
	);
	const input = {
		subject: 'Support Needed...',
		description: 'Details',
		email: 'invalid',
		priority: 1,
		status: 2,
	};
	const failure = await createFreshserviceOperation('tickets.create')(
		ctx,
		input,
	).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/v2/tickets`,
		expect.objectContaining({ method: 'POST' }),
	);
	expect(failure).toMatchObject({
		status: 400,
		message: 'Validation failed (Freshservice HTTP 400)',
		body: {},
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(failure as Error)).toBe(true);
});
