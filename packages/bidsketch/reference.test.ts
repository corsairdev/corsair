import { createCorsair } from 'corsair/core';
import { bidsketchEndpointsNested } from './endpoints/catalog';
import { getBidsketchOutputSchema } from './endpoints/openapi-schema';
import type { BidsketchContext } from './index';
import { bidsketch } from './index';
import responses from './response-fixtures.json';
import recipes from './wire-fixtures.json';

const origin = 'https://bidsketch.com';
const key = 'mock-bidsketch-token';
const client = createCorsair({ plugins: [bidsketch({ key })] });

function response(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = bidsketchEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	expect(typeof candidate).toBe('function');
	return candidate as (
		ctx: BidsketchContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(recipes)(
	'$id sends the method, JSON and resource in the vendor reference',
	async (entry) => {
		const transport = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response(
					entry.status === 204 ? undefined : entry.response,
					entry.status,
				),
			);
		await expect(
			endpoint(entry.id)({ key, options: {} } as BidsketchContext, entry.args),
		).resolves.toBeDefined();
		expect(transport).toHaveBeenCalledTimes(1);
		const [input, init] = transport.mock.calls[0] ?? [];
		const url = new URL(String(input));
		expect(url.origin).toBe(origin);
		expect(url.pathname).toBe(entry.route);
		expect(Object.fromEntries(url.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(entry.query).map(([key, value]) => [key, String(value)]),
			),
		);
		expect(init?.method).toBe(entry.method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			`Token token="${key}"`,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			entry.body,
		);
	},
);

it.each(Object.entries(responses))(
	'parses documented successful responses for %s',
	(id, examples) => {
		expect(examples.length).toBeGreaterThan(0);
		for (const item of examples)
			expect(getBidsketchOutputSchema(id).safeParse(item).success).toBe(true);
	},
);

it('reads successive pages and sends the quoted authorization token', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response([{ id: 4815162342 }]))
		.mockResolvedValueOnce(response([]));
	await client.bidsketch.api.clients.list({ page: 1, per_page: 1 });
	await client.bidsketch.api.clients.list({ page: 2, per_page: 1 });
	expect(String(transport.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v1/clients.json?page=1&per_page=1`,
	);
	expect(String(transport.mock.calls[1]?.[0])).toBe(
		`${origin}/api/v1/clients.json?page=2&per_page=1`,
	);
	expect(
		new Headers(transport.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe(`Token token="${key}"`);
});

it('creates a client with the documented flat body then deletes by ID', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response(
				{ id: 4815162342, first_name: 'Ferris', last_name: 'Bueller' },
				201,
			),
		)
		.mockResolvedValueOnce(response(undefined, 204));
	const clientBody = {
		first_name: 'Ferris',
		last_name: 'Bueller',
		email: 'ferris@example.com',
	};
	await client.bidsketch.api.clients.create(clientBody);
	const result = await client.bidsketch.api.clients.delete({
		client_id: 4815162342,
	});
	expect(result.ok).toBe(true);
	expect(result.status).toBe(204);
	expect(String(transport.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v1/clients.json`,
	);
	expect(transport.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual(
		clientBody,
	);
	expect(String(transport.mock.calls[1]?.[0])).toBe(
		`${origin}/api/v1/clients/4815162342.json`,
	);
	expect(transport.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it('preserves the documented list of provider validation errors', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				errors: [
					'email cannot be blank',
					'first_name is far too silly',
					'last_name matches first_name. Who has two first names?',
				],
			},
			422,
		),
	);
	await expect(
		client.bidsketch.api.clients.create({
			first_name: 'Ferris',
			last_name: 'Bueller',
			email: 'ferris@example.com',
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'Bidsketch HTTP 422: email cannot be blank; first_name is far too silly; last_name matches first_name. Who has two first names?',
	});
});

it.each(['', '---'])(
	'preserves the vendor reason when a sent name is empty or punctuation',
	async (first_name) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			response(
				{
					errors: [
						'first_name cannot be blank. Use a name, or leave it unchanged.',
					],
				},
				422,
			),
		);
		await expect(
			client.bidsketch.api.clients.update({
				client_id: 4815162342,
				first_name,
			}),
		).rejects.toThrow(
			'first_name cannot be blank. Use a name, or leave it unchanged.',
		);
	},
);

it('prefers stored account keys and isolates the default option', async () => {
	const builder = bidsketch({ key }).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		builder(
			{ tenantId: 'default', keys: { get_api_key: async () => 'mock-stored' } },
			'endpoint',
		),
	).resolves.toBe('mock-stored');
	await expect(
		builder(
			{ tenantId: 'default', keys: { get_api_key: async () => null } },
			'endpoint',
		),
	).resolves.toBe(key);
	await expect(
		builder(
			{ tenantId: 'separate', keys: { get_api_key: async () => null } },
			'endpoint',
		),
	).rejects.toThrow();
});

it('does not retry a 429 whose wait exceeds the request budget', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ errors: ['Too Many Requests'] }, 429, { 'retry-after': '90' }),
		);
	await expect(client.bidsketch.api.clients.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 90_000,
	});
	expect(transport).toHaveBeenCalledTimes(1);
});

it('accepts an empty collection and rejects an empty response body on reads', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response([]))
		.mockResolvedValueOnce(response(undefined));
	await expect(client.bidsketch.api.clients.list({})).resolves.toEqual([]);
	await expect(client.bidsketch.api.clients.list({})).rejects.toThrow(
		'returned no documented JSON response',
	);
});

it('preserves fractional proposal totals from the API', async () => {
	const proposal = { ...responses['proposals.get'][0], total: 7385.47 };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response(proposal));
	await expect(
		client.bidsketch.api.proposals.get({ proposal_id: 11051955 }),
	).resolves.toEqual(proposal);
});

it('does not acknowledge a delete when its successful response is unreadable', async () => {
	const unreadable = new ReadableStream({
		start(controller) {
			controller.error(new Error('stream closed'));
		},
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(unreadable));
	await expect(
		client.bidsketch.api.clients.delete({ client_id: 4815162342 }),
	).rejects.toThrow('returned an unreadable response');
});

it('rejects a malformed client creation response without issuing another write', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ id: 'invalid' }, 201));
	await expect(
		client.bidsketch.api.clients.create({
			first_name: 'Ferris',
			last_name: 'Bueller',
			email: 'ferris@example.com',
		}),
	).rejects.toThrow('response did not match its documented schema');
	expect(transport).toHaveBeenCalledTimes(1);
});

it('masks a numeric token echoed as a number in a successful record', async () => {
	const client = createCorsair({ plugins: [bidsketch({ key: '792101' })] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response([{ id: 123, echo: 792101 }]));
	await expect(client.bidsketch.api.clients.list({})).resolves.toMatchObject([
		{ id: 123, echo: '[REDACTED]' },
	]);
});
