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

import { signalwire } from './index';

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

const projectId = '12345678-abcd-4321-8abc-123456789abc';
const space = 'https://demo.signalwire.com/dashboard';
const plugin = signalwire({
	key,
	projectId,
	space,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).signalwire.api;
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
		const files: Record<string, string> = {
			'recordings.download': 'audio/mpeg',
		};
		const mime = files[c.id];
		mock.mockResolvedValueOnce(
			mime
				? new Response(new Uint8Array([1, 2, 3]), {
						headers: { 'Content-Type': mime },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		if (mime)
			expect(result).toMatchObject({
				contentBase64: 'AQID',
				contentType: mime,
				byteLength: 3,
			});
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://demo.signalwire.com' + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe(
			'Basic ' + Buffer.from(projectId + ':' + key).toString('base64'),
		);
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
		mock.mockResolvedValueOnce(new Response(mime ? null : 'invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'phoneNumbers.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_project_id: async () => null,
		get_space: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, projectId, space });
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
it('accepts a phone identifier and checks the message redaction and template components', () => {
	const field = endpointSchemas['fabric.createPhoneNumberAddress'].input;
	expect(
		field.safeParse({ body: { resource_id: 'a', handler_type: 'calling' } })
			.success,
	).toBe(false);
	expect(
		endpointSchemas['messaging.updateMessage'].input.safeParse({
			message_id: 'a',
			body: { body: '' },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['messaging.updateMessage'].input.safeParse({
			message_id: 'a',
			body: { body: 'invalid' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['messaging.updateWhatsappTemplate'].input.safeParse({
			id: 'a',
			body: { components: [{ type: 'BODY', text: 'Hello' }] },
		}).success,
	).toBe(true);
});
it('allows a second page and retains workflow variables', async () => {
	const c = cases.find((x) => x.id === 'fabric.listResources')!;
	const variables = { password: 'label', token: 'counter' };
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), variables }, 200),
	);
	expect(
		await call(c.id, { page_number: 1, page_token: 'next' }),
	).toMatchObject({ variables });
	expect(
		new URL(String(mock.mock.calls[0]?.[0])).searchParams.get('page_token'),
	).toBe('next');
});
it('keeps customer metadata separate from room settings', () => {
	expect(
		endpointSchemas['video.createRoom'].input.safeParse({
			body: { meta: { record_on_start: false } },
		}).success,
	).toBe(true);
});
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'phoneNumbers.list')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { signing_key: true },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...content, signing_key: key }, 200),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'datasphere.listDocumentChunks')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, documentId: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it('accepts an empty 200 on a no-content operation', async () => {
	const c = cases.find((x) => x.status === 204)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'signalwire');
		const account = createCorsair({
			plugins: [signalwire()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).signalwire;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_project_id(projectId);
		await account.keys.set_space(space);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.phoneNumbers.list({ page_size: 1 })).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [signalwire({ key: bad, projectId, space })],
	}).signalwire;
	const error = await account.api.phoneNumbers
		.list({ page_size: 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('omits signed links and one-time codes in vendor text', async () => {
	const c = cases.find((c) => c.id === 'phoneNumbers.list')!;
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
