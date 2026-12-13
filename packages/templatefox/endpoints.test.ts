import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { templatefox, templatefoxEndpointSchemas } from './index';

const key = '123';
const options = { key: 'configured' };
const plugin = templatefox(options);
const { db, cleanup } = createTestDatabase();
const { templatefox: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'templatefox');
	await account.keys.issue_new_dek();
	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof templatefoxEndpointSchemas;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body: unknown;
	response: unknown;
	expected: unknown;
	risk: string;
};
const cases = require('./wire-cases.json') as Fixture[];
function call(c: Fixture) {
	const [group = '', name = ''] = c.id.split('.');
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
	const api = account.api as unknown as Record<
		string,
		Record<string, (input: unknown) => Promise<unknown>>
	>;
	const run = api[group]?.[name];
	if (!run) throw new Error('Unknown operation');
	return run(c.args);
}
function mock(body: unknown) {
	if (body === 'pdf')
		return new Response('%PDF-1.7', {
			headers: { 'content-type': 'application/pdf' },
		});
	if (body === 'image')
		return new Response(Buffer.from('89504e470d0a1a0a', 'hex'), {
			headers: { 'content-type': 'image/png' },
		});
	return Response.json(body);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(templatefoxEndpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the exact request using the stored account',
	async (c) => {
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(mock(c.response));
		await expect(call(c)).resolves.toEqual(c.expected);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, opts] = spy.mock.calls[0] ?? [];
		expect(url).toBe('https://api.templatefox.com' + c.path);
		expect(opts).toMatchObject({
			method: c.method,
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(opts?.headers).toEqual({
			'x-api-key': key,
			...(c.body === null ? {} : { 'Content-Type': 'application/json' }),
		});
		expect(opts?.body ? JSON.parse(String(opts.body)) : null).toEqual(c.body);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	},
);
it.each(cases)('$id rejects malformed success without replay', async (c) => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'private@example.com' }));
	await expect(call(c)).rejects.toThrow(/response/);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('runs the live smoke path with temporary encrypted storage', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(mock(cases[0]?.response));
	await expect(account.api.account.get({})).resolves.toEqual(
		cases[0]?.expected,
	);
	expect(spy).toHaveBeenCalledTimes(1);
});
it.each(['123', '!!!'])(
	'discards untrusted errors, keeps status and retry timing (%#)',
	async (secret) => {
		await account.keys.set_api_key(secret);
		try {
			const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						error: secret + ' private@example.com ' + 'a'.repeat(80000),
						name: 'Jane Doe',
						value: '',
					},
					{
						status: 429,
						statusText: 'Jane Doe',
						headers: { 'Retry-After': '7' },
					},
				),
			);
			const error = await account.api.account.get({}).catch((e: Error) => e);
			expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
			const message = String(error) + JSON.stringify(error);
			expect(message).not.toContain(secret);
			expect(message).not.toMatch(/private@|Jane Doe/);
			expect(spy).toHaveBeenCalledTimes(1);
		} finally {
			await account.keys.set_api_key(key);
		}
	},
);
it.each([200, 302, 503])(
	'fails closed on status %i with no body',
	async (status) => {
		const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(null, {
				status,
				headers: { Location: 'https://example.com' },
			}),
		);
		await expect(account.api.account.get({})).rejects.toThrow();
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it.each([true, false])(
	'isolates explicit and legacy accounts with storage %s',
	async (storage) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		const keys = storage ? { get_api_key: async () => null } : undefined;
		const resolve = (scope: object) =>
			build(
				{ tenantId: 'default', keys, ...scope } as unknown as Parameters<
					typeof build
				>[0],
				'endpoint',
			);
		await expect(resolve({ hasExplicitAccount: false })).resolves.toBe(
			'configured',
		);
		for (const scope of [
			{},
			{ hasExplicitAccount: true },
			{ hasExplicitAccount: false, tenantId: 'other' },
		])
			await expect(resolve(scope)).rejects.toBeInstanceOf(AuthMissingError);
	},
);

const renderImage = (format: 'jpeg' | 'webp' | 'png') =>
	account.api.images.create({ template_id: 'HMQywVpZxqAM', format });
it.each([
	['jpeg', 'ffd8ffe0'],
	['webp', '524946460400000057454250'],
] as const)(
	'preserves %s bytes and checks content type',
	async (format, hex) => {
		const bytes = Buffer.from(hex, 'hex');
		const contentType = 'image/' + format;
		const file = () =>
			new Response(bytes, { headers: { 'content-type': contentType } });
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(file())
			.mockResolvedValueOnce(file());
		await expect(renderImage(format)).resolves.toEqual({
			contentType,
			base64: bytes.toString('base64'),
		});
		await expect(renderImage('png')).rejects.toThrow(/invalid/);
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);
it('accepts exactly 25 MiB and cancels an oversized stream without replay', async () => {
	const limit = 25 * 1024 * 1024;
	const bytes = Buffer.alloc(limit);
	bytes.write('89504e470d0a1a0a', 0, 'hex');
	const headers = { 'content-type': 'image/png' };
	const cancel = jest.fn();
	const tooLarge = new ReadableStream({
		start(controller) {
			controller.enqueue(bytes);
			controller.enqueue(new Uint8Array(1));
		},
		cancel,
	});
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(bytes, { headers }))
		.mockResolvedValueOnce(new Response(tooLarge, { headers }));
	expect((await renderImage('png')).base64.length).toBe(
		Math.ceil(limit / 3) * 4,
	);
	await expect(renderImage('png')).rejects.toThrow(/oversized/);
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('rejects interrupted file reads without exposing the stream error or replaying', async () => {
	const stream = new ReadableStream({
		start(controller) {
			controller.enqueue(Buffer.from('89504e470d0a1a0a', 'hex'));
		},
		pull() {
			throw new Error('private detail');
		},
	});
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(stream, { headers: { 'content-type': 'image/png' } }),
		);
	await expect(renderImage('png')).rejects.toThrow(
		/^TemplateFox .* returned an empty, invalid or oversized response. Verify before retrying\.$/,
	);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
