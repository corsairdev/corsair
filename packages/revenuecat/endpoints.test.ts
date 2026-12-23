import { readFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import * as http from 'corsair/http';
import { endpointSchemas, endpoints } from './endpoints';
import { revenuecat } from './index';

// Published v2 Markdown request/response samples, with the OpenAPI path and query examples.
// JSON shapes vary by operation. The table exercises each public validator on its own fixture.
type Case = {
	id: string;
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>;
	path: string;
	method: string;
	status: number;
	headers: Record<string, string>;
	query: string[][];
	// Request and response shapes vary by operation and are checked at runtime.
	response: unknown;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'mock-account';
const api = createCorsair({ plugins: [revenuecat({ key })] }).revenuecat.api;
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	resolveFileInput: jest.fn(
		jest.requireActual('corsair/http').resolveFileInput,
	),
}));
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)('$id follows the v2 reference', async (c) => {
	const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
	const run =
		// The fixture selects a handler dynamically, so its input type is known only at runtime.
		(
			endpoints[group] as Record<
				string,
				// Each operation validates the decoded reply with its own response schema.
				(ctx: never, args: never) => Promise<unknown>
			>
		)[action]!;
	const response =
		c.status === 302
			? new Response(null, {
					status: 302,
					headers: { location: 'https://download.example.com/file' },
				})
			: c.response === null
				? new Response(null, { status: c.status })
				: Response.json(c.response, { status: c.status });
	if (c.status === 302)
		jest
			.mocked(http.resolveFileInput)
			.mockResolvedValueOnce(invoiceFile('%PDF-1.7\n%%EOF', 'application/pdf'));
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response);
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const value = await run({ key } as never, c.args as never);
	if (c.status === 302)
		expect(http.resolveFileInput).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ httpsOnly: true }),
		);
	if (c.status === 302)
		expect(value).toMatchObject({ filename: 'invoice.pdf', byteLength: 14 });
	else if (c.response === null) expect(value).toBeNull();
	else expect(value).toBeDefined();
	expect(spy).toHaveBeenCalledTimes(1);
	const [target, init] = spy.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toEqual(
		'https://api.revenuecat.com' + c.path,
	);
	expect([...url.searchParams]).toEqual(c.query);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		c.status === 302 ? 'application/pdf' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		['POST', 'PATCH'].includes(c.method) ? 'application/json' : null,
	);
	for (const [name, val] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(val);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.args.body,
	);
});
it('preserves user metadata through a read and edit', async () => {
	const metadata = {
		secret: 'name',
		token: 'https://example.com/reset-password/{{token}}?token=abc',
		authorization: 'your verification code is 123456',
		webhook_url: 'private',
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ id: 'off', metadata }));
	const args = { project_id: 'p', offering_id: 'off' };
	const offer = await api.offerings.get(args);
	expect(offer.metadata).toEqual(metadata);
	await api.offerings.update({ ...args, body: { metadata: offer.metadata! } });
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({
		metadata,
	});
});
it('removes only documented secrets from outbound webhook records', async () => {
	const hook = {
		id: 'h',
		authorization_header: 'hidden',
		signing_secret: 'hidden',
		url: 'https://user:pass@example.org/path',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ items: [hook] }));
	expect(await api.webhooks.list({ project_id: 'p' })).toEqual({
		items: [{ id: 'h', url: 'https://user:***@example.org/path' }],
	});
});
it('retains status and backoff but never the error body', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ type: 'rate_limit_error', message: key },
				{ status: 429, headers: { 'Retry-After': '93' } },
			),
		);
	const error = await api.projects.list({}).catch((e: Error) => e);
	expect(error).toMatchObject({ status: 429, retryAfter: 93000 });
	expect(JSON.stringify(error)).not.toContain(key);
});
it('rejects malformed lists and accepts empty projects', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ items: [] }));
	await expect(api.projects.list({})).rejects.toThrow('Invalid or empty');
	await expect(api.projects.list({})).resolves.toEqual({ items: [] });
});
it('never replays an ambiguous change', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error(key));
	await expect(
		api.projects.create({ body: { name: 'Summer' } }),
	).rejects.toThrow('Check the outcome');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('rejects paths, headers and unsafe edits before the network', async () => {
	for (const project_id of ['..', 'a/b', 'a\\b', '\n'])
		await expect(api.apps.list({ project_id })).rejects.toThrow();
	await expect(
		api.offerings.editDetails({
			project_id: 'p',
			offering_id: 'o',
			// Exercise runtime validation with a body outside the declared input type.
			body: { display_name: 'name', is_current: true } as never,
		}),
	).rejects.toThrow();
	await expect(
		createCorsair({
			plugins: [revenuecat({ key: 'bad\nkey' })],
		}).revenuecat.api.projects.list({}),
	).rejects.toThrow('auth-missing');
});
it('passes page controls to apps.listPublicKeys', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.apps.listPublicKeys({ key } as never, {
			project_id: 'proj1ab2c3d4',
			app_id: 'app1ab2c3d4',
			starting_after: 'after-id',
			limit: 10,
		}),
	).rejects.toMatchObject({ status: 403 });
	const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		starting_after: 'after-id',
		limit: '10',
	});
});
it('passes page controls to audiences.list', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.audiences.list({ key } as never, {
			project_id: 'proj1ab2c3d4',
			starting_after: 'after-id',
			limit: 10,
		}),
	).rejects.toMatchObject({ status: 403 });
	const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		starting_after: 'after-id',
		limit: '10',
	});
});
it('passes page controls to customers.listBlocked', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.customers.listBlocked({ key } as never, {
			project_id: 'proj1ab2c3d4',
			starting_after: 'after-id',
			limit: 10,
		}),
	).rejects.toMatchObject({ status: 403 });
	const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		starting_after: 'after-id',
		limit: '10',
	});
});

it('validates resolved asset media before sending and infers known filename types', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'asset' }));
	const file = { filename: 'font.ttf', base64: 'QUJD' };
	await expect(
		api.assets.createMediaAsset({ project_id: 'p', body: { file } }),
	).rejects.toThrow('Unsupported');
	expect(spy).not.toHaveBeenCalled();
	await api.assets.createFont({ project_id: 'p', body: { file } });
	expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body))).toMatchObject({
		content_type: 'font/ttf',
	});
});
it('warns before replaying a mutation after an embedded server error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ object: 'error', type: 'server_error' }),
		);
	await expect(
		api.assets.createFont({
			project_id: 'p',
			body: {
				filename: 'font.ttf',
				content_type: 'font/ttf',
				file_data_base64: 'QUJD',
			},
		}),
	).rejects.toThrow('Check the outcome');
});

function invoiceFile(data: string, contentType: string): http.ResolvedFile {
	return {
		filename: 'invoice.pdf',
		contentType,
		bytes: Buffer.from(data),
		file: new File([data], 'invoice.pdf', { type: contentType }),
	};
}
it.each([
	['application/pdf', '<html>Login</html>'],
	['application/pdf', '%PDF-1.7'],
	['text/html', '%PDF-1.7\n%%EOF'],
	['application/json', '{}'],
	['application/pdf', ''],
])('rejects a false invoice with %s', async (contentType, body) => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://download.example.org/file' },
		}),
	);
	jest
		.mocked(http.resolveFileInput)
		.mockResolvedValueOnce(invoiceFile(body, contentType));
	await expect(
		api.invoices.download({
			project_id: 'p',
			customer_id: 'c',
			invoice_id: 'i',
		}),
	).rejects.toThrow('Invalid RevenueCat invoice PDF');
});
it('selects the app validator by type for single apps and list results', () => {
	const app = { type: 'app_store', app_store: { bundle_id: 42 } };
	expect(endpointSchemas['apps.get'].output.safeParse(app).success).toBe(false);
	expect(
		endpointSchemas['apps.list'].output.safeParse({ items: [app] }).success,
	).toBe(false);
	expect(
		endpointSchemas['apps.get'].output.safeParse({
			type: 'app_store',
			app_store: { bundle_id: 'example.app' },
		}).success,
	).toBe(true);
});
it('reads each blocked customer timestamp and rejects missing records', async () => {
	const object = 'blocked_customer';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ object, abc: { updated_at_ms: 123 } }),
		);
	const result = await api.customers.listBlocked({ project_id: 'p' });
	expect(result.abc?.updated_at_ms).toBe(123);
	for (const abc of [{}, { updated_at_ms: '123' }, null])
		expect(
			endpointSchemas['customers.listBlocked'].output.safeParse({ object, abc })
				.success,
		).toBe(false);
});
