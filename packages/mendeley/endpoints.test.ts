// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mendeley, mendeleyEndpointSchemas } from './index';

type Example = {
	method: string;
	path: string;
	args: object;
	risk: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	// Captured bodies can be JSON, multipart entries, raw bytes or an empty request.
	body: unknown;
	raw: boolean;
	// The mock also serves file bytes and responses with no body.
	reply: unknown;
	code: number;
	responseHeaders?: Record<string, string>;
	// Each operation validates its own result before comparison with this fixture.
	expected?: unknown;
};
// The table combines responses from every resource. Their schemas are checked below.
const cases = require('./wire.json') as Record<string, Example>;
const plugin = mendeley();
const { db, cleanup } = createTestDatabase();
const sdk = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 4).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'mendeley', 'default');
	await sdk.keys.mendeley.issue_new_dek();
	await sdk.keys.mendeley.set_client_id('example');
	await sdk.keys.mendeley.set_client_secret('sample');
	await sdk.mendeley.keys.issue_new_dek();
	await sdk.mendeley.keys.set_access_token('example');
});
afterAll(cleanup);
const api = sdk.mendeley.api;
const invoke = (name: string, args: object) => {
	const [g, m] = name.split('.');
	// Fixture names are resolved at runtime. The endpoint's schema checks the arguments.
	const group = Reflect.get(api, g!);
	const action = Reflect.get(group, m!);
	if (typeof action !== 'function')
		throw new Error('Missing fixture operation');
	// The operation is chosen from the fixture, so its result type varies by row.
	return action(args) as Promise<unknown>;
};
afterEach(() => jest.restoreAllMocks());
it('covers every registered operation', () =>
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(mendeleyEndpointSchemas).sort(),
	));
it.each(Object.entries(cases))('%s', async (name, c) => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(
				c.reply === null
					? null
					: c.raw
						? String(c.reply)
						: JSON.stringify(c.reply),
				{
					status: c.code,
					headers: c.responseHeaders ?? {
						'content-type': c.raw
							? 'application/octet-stream'
							: 'application/json',
					},
				},
			),
	);
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe('https://api.mendeley.com' + c.path);
	expect([...url.searchParams.entries()].sort()).toEqual(
		Object.entries(c.query)
			.flatMap(([k, v]) => (Array.isArray(v) ? v.map((x) => [k, x]) : [[k, v]]))
			.sort(),
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(Object.fromEntries(headers)).toEqual(c.headers);
	// Normalization below replaces the fetch body with its decoded representation.
	let body: unknown = init?.body ?? null;
	if (body instanceof FormData) {
		const parts: Record<
			string,
			string | { filename: string; content: string }
		> = {};
		for (const [k, v] of body)
			parts[k] =
				typeof v === 'string'
					? v
					: { filename: v.name, content: await v.text() };
		body = parts;
	} else if (body instanceof URLSearchParams) body = Object.fromEntries(body);
	else if (body instanceof Blob) body = await body.text();
	else if (body instanceof Uint8Array) body = Buffer.from(body).toString();
	else if (
		typeof body === 'string' &&
		headers.get('content-type')?.includes('json')
	)
		body = JSON.parse(body);
	expect(body).toEqual(c.body);
	expect(
		// The set equality test ensures this fixture name exists on the plugin.
		plugin.endpointMeta?.[name as keyof typeof mendeleyEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'profiles.me';
it('preserves rate limits without exposing the response', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('private content', {
				status: 429,
				headers: { 'retry-after': '61' },
			}),
	);
	const err = await invoke(check, cases[check]!.args).catch((e: Error) => e);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({ status: 429, retryAfter: 61000 });
	expect(JSON.stringify(err)).not.toContain('private content');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('warns about an uncertain change without repeating it', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('private content'));
	const [name, c] = Object.entries(cases).find(
		([, item]) => item.risk === 'destructive',
	)!;
	await expect(invoke(name, c.args)).rejects.toThrow(/check the outcome/i);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('rejects malformed replies', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	await expect(invoke(check, cases[check]!.args)).rejects.toThrow();
});
