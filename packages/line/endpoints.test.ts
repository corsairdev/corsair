// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { line } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');

const plugin = line({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).line.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		const binary = [
			'files.content',
			'files.preview',
			'files.richMenuImage',
		].includes(c.id);
		mock.mockResolvedValueOnce(
			binary
				? new Response(new Uint8Array([1, 2, 3]), {
						headers: { 'Content-Type': 'image/png' },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			(c.id.startsWith('files.')
				? 'https://api-data.line.me'
				: 'https://api.line.me') + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		if (c.id === 'files.uploadRichMenu') {
			expect(init?.body).toEqual(Buffer.from([1, 2, 3]));
			expect(h.get('Content-Type')).toBe('image/png');
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.args.body,
			);
		const query = Object.entries(c.args)
			.filter(
				([k]) => k !== 'body' && !routes[c.id].path.includes('{' + k + '}'),
			)
			.flatMap(([k, v]) =>
				(Array.isArray(v) ? v : [v]).map((x) => [k, String(x)]),
			);
		expect([...url.searchParams]).toEqual(query);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response(binary ? null : 'invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'bot.getInfo') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, { get_api_key: async () => saved });
	expect(stored).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
const published: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it.each(published)(
	'accepts the published %s response',
	async (id, response) => {
		expect(endpointSchemas[id].output.parse(response)).toBeDefined();
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(reply(response, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('returns the LINE request ID for progress checks', async () => {
	const c = cases.find((x) => x.id === 'messages.narrowcast')!;
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify(c.response), {
			headers: { 'X-Line-Request-Id': 'req-1' },
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({ requestId: 'req-1' });
});
it.each(['text/plain', 'application/json'])(
	'returns the exact bytes for %s attachments',
	async (contentType) => {
		mock.mockResolvedValueOnce(
			new Response('hello', { headers: { 'content-type': contentType } }),
		);
		expect(await call('files.content', { messageId: '123' })).toMatchObject({
			contentBase64: 'aGVsbG8=',
			contentType,
		});
	},
);
it.each(['{}', ''])(
	'keeps the request ID for an accepted rich menu batch',
	async (body) => {
		const c = cases.find((c) => c.id === 'menus.applyBatch')!;
		mock.mockResolvedValueOnce(
			new Response(body, {
				status: 202,
				headers: { 'X-Line-Request-Id': 'menu-1' },
			}),
		);
		expect(await call(c.id, c.args)).toMatchObject({ requestId: 'menu-1' });
	},
);
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'bot.getInfo')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { channelSecret: true },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...content, channelSecret: key }, 200),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'bot.getProfile')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, userId: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'line');
		const account = createCorsair({
			plugins: [line()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).line;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.bot.getInfo({})).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({ plugins: [line({ key: bad })] }).line;
	const error = await account.api.bot.getInfo({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('keeps a request ID even on an empty accepted narrowcast', async () => {
	const c = cases.find((x) => x.id === 'messages.narrowcast')!;
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 202,
			headers: { 'X-Line-Request-Id': 'accepted' },
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({ requestId: 'accepted' });
});
it('omits signed links and one-time codes in vendor text', async () => {
	const c = cases.find((c) => c.id === 'bot.getInfo')!;
	mock.mockResolvedValueOnce(
		reply(
			{
				...(c.response as object),
				testUrl: 'https://example.org/f?X-Amz-Signature=privatevalue',
				detail: 'Your OTP is 642398',
			},
			200,
		),
	);
	expect(JSON.stringify(await call(c.id, c.args))).not.toMatch(
		/privatevalue|642398/,
	);
});
it('keeps non-UTF-8 attachment bytes intact', async () => {
	const bytes = new Uint8Array([0, 255, 254, 195, 40]);
	mock.mockResolvedValueOnce(
		new Response(bytes, {
			headers: { 'Content-Type': 'application/octet-stream' },
		}),
	);
	expect(await call('files.content', { messageId: '123' })).toMatchObject({
		contentBase64: Buffer.from(bytes).toString('base64'),
	});
});
it('preserves ordinary public links and the rest of a redacted sentence', async () => {
	const c = cases[0]!;
	const publicUrl = 'https://example.org/shop?key=title';
	mock.mockResolvedValueOnce(
		reply(
			{
				...(c.response as object),
				publicUrl,
				note: 'Your OTP is 123456, meet at 7',
			},
			200,
		),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		publicUrl,
		note: 'Your OTP is [private code omitted], meet at 7',
	});
});
