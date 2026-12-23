import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { hostaway, hostawayEndpointSchemas } from './index';

const wire: {
	id: string;
	args: object;
	method: string;
	path: string;
	query: string[][];
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	body: unknown;
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const examples: unknown = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = { key: 'fixture', ...{ accountId: '123456' } };
const plugin = hostaway({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.hostaway.api as unknown as Record<
	string,
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The fixture harness exercises heterogeneous operation types and malformed payloads.
function call(id: string, args: unknown) {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
}
const mock = jest.spyOn(globalThis, 'fetch');
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method $path', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: c.accept === 'text/csv'
					? 'column\nvalue'
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe('https://api.hostaway.com' + c.path);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({ Authorization: 'Bearer authorized' }))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	if (c.contentType === 'multipart/form-data') {
		expect((init?.body as FormData).get('format')).toBe('csv');
		expect((init?.body as FormData).get('listingMapIds[0]')).toBe('12');
		return;
	}
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof hostawayEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof hostawayEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const selected = hostawayEndpointSchemas[v.id] as {
			input: import('zod').ZodType;
			output: import('zod').ZodType;
		};
		const parsed = selected[io].safeParse(v[io]);
		if (!parsed.success)
			throw new Error(
				v.id + ' ' + io + ' ' + parsed.error.issues[0]?.path.join('.'),
			);
		expect(parsed.success).toBe(true);
	}
});
const build = async (ctx: object) =>
	plugin.keyBuilder!(
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);
it('resolves stored fields independently and isolates accounts', async () => {
	const saved = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(saved)).toMatchObject({ ...options, key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	await expect(
		build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'bad\nkey' },
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps HTTP status without provider text', async () => {
	const c = wire.find((v) => v.id === 'listings.list')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
// The authorization response is separate from the normal status/result envelope.
const grant = (access_token: string) =>
	Response.json({ token_type: 'Bearer', access_token, expires_in: 15897600 });
const listing = () =>
	Response.json({
		status: 'success',
		result: [
			{
				id: 12,
				name: 'Cottage',
				doorSecurityCode: 'private',
				wifiPassword: 'private',
			},
		],
	});
beforeAll(async () => {
	mock
		.mockResolvedValueOnce(grant('authorized'))
		.mockResolvedValueOnce(listing())
		.mockResolvedValueOnce(listing());
	const pair = await Promise.all([
		call('listings.list', {}),
		call('listings.list', {}),
	]);
	expect(pair[0]).toMatchObject({ result: [{ id: 12, name: 'Cottage' }] });
	expect(JSON.stringify(pair)).not.toContain('private');
	expect(mock).toHaveBeenCalledTimes(3);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe('https://api.hostaway.com/v1/accessTokens');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('error');
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		grant_type: 'client_credentials',
		scope: 'general',
		client_id: '123456',
		client_secret: 'fixture',
	});
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
it('retains customer messages and removes saved receiver passwords', async () => {
	const body = 'Reset https://example.org/reset?token=abc';
	mock.mockResolvedValueOnce(
		Response.json({ status: 'success', result: [{ id: 1, body }] }),
	);
	expect(await call('messages.list', { conversationId: 5 })).toMatchObject({
		result: [{ id: 1, body }],
	});
	mock.mockResolvedValueOnce(
		Response.json({
			status: 'success',
			result: [{ id: 1, password: 'private', login: 'hidden' }],
		}),
	);
	expect(await call('webhooks.list', {})).toEqual({
		status: 'success',
		result: [{ id: 1 }],
	});
});
it('shares a renewed token and retries an expired grant only once', async () => {
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(grant('renewed'))
		.mockResolvedValueOnce(listing());
	await call('listings.list', {});
	expect(mock).toHaveBeenCalledTimes(3);
	expect(
		new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
	).toBe('Bearer renewed');
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(grant('second'))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(call('listings.list', {})).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(6);
});
it('does not replay bookings or leak provider messages on a connection loss', async () => {
	mock.mockRejectedValueOnce(new Error('private value'));
	const booking = wire.find((c) => c.id === 'reservations.create')!;
	await expect(call(booking.id, booking.args)).rejects.toThrow(
		'Check the outcome',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('renews only an expired 403, keeps channel refusals and handles absolute cooldowns', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'You already responded to this review.' },
			{ status: 403 },
		),
	);
	await expect(
		call('reviews.respond', {
			reviewId: 1,
			body: { revieweeResponse: 'Thanks' },
		}),
	).rejects.toThrow('review_already_answered');
	expect(mock).toHaveBeenCalledTimes(1);
	mock
		.mockResolvedValueOnce(
			Response.json(
				{
					message:
						'The resource owner or authorization server denied the request.',
				},
				{ status: 403 },
			),
		)
		.mockResolvedValueOnce(grant('renewed-again'))
		.mockResolvedValueOnce(listing());
	await call('listings.list', {});
	expect(mock).toHaveBeenCalledTimes(4);
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: {
				'X-RateLimit-Retry-After': String(Math.floor(Date.now() / 1000) + 120),
			},
		}),
	);
	await expect(call('listings.list', {})).rejects.toMatchObject({
		retryAfter: expect.any(Number),
	});
	expect(mock).toHaveBeenCalledTimes(5);
});
it('removes private access details from related resources without filtering custom fields', async () => {
	const row = {
		doorCode: 'private',
		doorCodeInstruction: 'private',
		guestPortalUrl: 'private',
		Listing: {
			wifiUsername: 'private',
			wifiPassword: 'private',
			doorSecurityCode: 'private',
		},
		customFields: { doorCode: 'own' },
	};
	for (const [op, args, result] of [
		[
			'calendar.get',
			{ listingId: 1, includeResources: 1 },
			[{ reservations: [row] }],
		],
		[
			'conversations.get',
			{ conversationId: 1, includeResources: 1 },
			{ Reservation: row },
		],
	] as const) {
		mock.mockResolvedValueOnce(Response.json({ status: 'success', result }));
		const reply = JSON.stringify(await call(op, args));
		expect(reply).not.toContain('private');
		expect(reply).toContain('own');
	}
	expect(
		hostawayEndpointSchemas['listings.update'].input.safeParse({
			listingId: 1,
			body: { listingImages: [] },
		}).success,
	).toBe(false);
	expect(
		hostawayEndpointSchemas['reservations.update'].input.safeParse({
			reservationId: 1,
			body: { ccNumber: 'refuse' },
		}).success,
	).toBe(false);
	expect(
		hostawayEndpointSchemas['messages.send'].input.parse({
			conversationId: 1,
			body: { body: 'Hi' },
		}).body.communicationType,
	).toBe('email');
});

it.each([
	['', 'text/csv'],
	['   ', 'text/csv'],
	['<html>login</html>', 'text/csv'],
	['login', 'text/html'],
])('rejects invalid report content %s', async (body, type) => {
	mock.mockResolvedValueOnce(
		new Response(body, { headers: { 'content-type': type } }),
	);
	await expect(
		call('reports.downloadStandard', { body: { format: 'csv' } }),
	).rejects.toThrow();
});
it('requires an explicit visibility choice and exactly one collection to clear', () => {
	expect(
		hostawayEndpointSchemas['customFields.changeVisibility'].input.safeParse({
			id: 2,
			body: { name: 'Details' },
		}).success,
	).toBe(false);
	expect(
		hostawayEndpointSchemas['listings.clearCollection'].input.safeParse({
			listingId: 2,
			body: { listingImages: [], listingBedTypes: [] },
		}).success,
	).toBe(false);
});
