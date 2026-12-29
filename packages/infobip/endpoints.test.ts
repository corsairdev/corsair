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

import { infobip } from './index';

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

const baseUrl = 'https://demo.api.infobip.com/';
const plugin = infobip({
	key,
	baseUrl,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).infobip.api;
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
			'whatsapp.downloadMedia': 'image/png',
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
			'https://demo.api.infobip.com' + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('App ' + key);
		if (
			[
				'email.sendMultipart',
				'email.createTemplate',
				'email.updateTemplate',
				'email.replaceTemplate',
			].includes(c.id)
		) {
			const form = init?.body as FormData;
			expect([...form.entries()].sort()).toEqual(
				Object.entries(c.args.body as object)
					.flatMap(([k, v]) =>
						(Array.isArray(v) ? v : [v]).map((x) => [k, String(x)]),
					)
					.sort(),
			);
			expect(url.search).toBe('');
		} else if (c.id === 'email.uploadContent') {
			expect(h.get('X-Content-Id')).toBe('inline_1');
			expect(init?.body).toEqual(
				Buffer.from((c.args.body as { base64: string }).base64, 'base64'),
			);
			expect(
				Buffer.from(init?.body as Buffer)
					.subarray(-8, -4)
					.toString(),
			).toBe('IEND');
			expect(url.search).toBe('');
		} else {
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
		}
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(
			new Response(mime ? null : 'invalid JSON', {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'sms.listLogs') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_base_url: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, baseUrl });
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
it('validates SMS destinations and nonempty arrays', () => {
	for (const id of ['sms.send', 'sms.sendText', 'sms.sendBinary'] as const) {
		const schema = endpointSchemas[id].input;
		expect(schema.safeParse({ body: { messages: [] } }).success).toBe(false);
		const source = cases.find((c) => c.id === id)!.args.body as {
			messages: Record<string, unknown>[];
		};
		const parse = (destinations: unknown[]) =>
			schema.safeParse({
				body: {
					...source,
					messages: [{ ...source.messages[0], destinations }],
				},
			}).success;
		expect(parse([{ to: '12025550101' }])).toBe(true);
		for (const bad of [[], [{}], [{ to: 123 }]]) expect(parse(bad)).toBe(false);
	}
});
it('requires the subscription channel', () => {
	expect(
		endpointSchemas['subscriptions.getSubscriptions'].input.safeParse({})
			.success,
	).toBe(false);
});
it('retains arbitrary People and Voice values', async () => {
	const c = cases[0]!;
	const fields = {
		customAttributes: { secret: 'label' },
		customData: { password: 'label' },
		objectSchema: { apiKey: 'label' },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...fields }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject(fields);
});
const vendorCases: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'vendor-samples.json'), 'utf8'),
);
it.each(vendorCases)(
	'checks the documented %s shape through transport',
	async (id, value) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(reply(value, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('round trips the SMS log cursor', async () => {
	const cursor = 'next+/page=';
	const c = cases[0]!;
	mock
		.mockResolvedValueOnce(
			reply({ results: [], cursor: { nextCursor: cursor } }, 200),
		)
		.mockResolvedValueOnce(reply(c.response, 200));
	const page = await api.sms.listLogs({ useCursor: true });
	await api.sms.listLogs({
		useCursor: true,
		cursor: page.cursor?.nextCursor ?? undefined,
	});
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('cursor'),
	).toBe(cursor);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'sms.logEndTag')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, messageId: 'part%?#' });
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
		await createIntegrationAndAccount(db, 'infobip');
		const account = createCorsair({
			plugins: [infobip()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).infobip;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(baseUrl);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.sms.listLogs({ limit: 1 })).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [infobip({ key: bad, baseUrl })],
	}).infobip;
	const error = await account.api.sms
		.listLogs({ limit: 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'sms.listLogs')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});
it('preserves caller-owned list names and item fields at the People lists endpoint', async () => {
	const c = cases.find((x) => x.id === 'people.getLists')!;
	const data = {
		'my list': [{ secret: 'column value' }],
		secret: [{ password: 'label' }],
	};
	mock.mockResolvedValueOnce(reply(data, 200));
	expect(await call(c.id, c.args)).toEqual(data);
});

it.each([
	'numbers.updateBrand',
	'numbers.updateBrandVet',
	'whatsapp.editTemplate',
	'people.updatePersonRecord',
	'people.updateSegment',
] as const)('R7 protects %s', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('destructive'),
);
it('R7 uses the pasted regional origin only', async () => {
	const app = createCorsair({
		plugins: [
			infobip({
				key,
				baseUrl: 'https://abc12.api-us.infobip.com/sms/3/messages?tab=1#panel',
			}),
		],
	}).infobip;
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await app.api.sms.listLogs({ limit: 1 });
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://abc12.api-us.infobip.com/sms/3/logs?limit=1',
	);
});
it('R7 accepts text and empty deletion receipts', async () => {
	const c = cases.find((c) => c.id === 'people.deleteTag')!;
	for (const data of [null, 'deleted']) {
		mock.mockResolvedValueOnce(new Response(data));
		expect(await call(c.id, c.args)).toBe(data);
	}
});

it('reports the first invalid input path without echoing its value', async () => {
	const c = cases.find((x) =>
		Object.keys(x.args).some(
			(k) =>
				typeof x.args[k] === 'string' &&
				routes[x.id].path.includes('{' + k + '}'),
		),
	);
	if (!c) return;
	const field = Object.keys(c.args).find((k) =>
		routes[c.id].path.includes('{' + k + '}'),
	)!;
	const error = String(
		await call(c.id, { ...c.args, [field]: { label: 'hidden-value' } }).catch(
			(err: unknown) => err,
		),
	);
	expect(error).toContain(field);
	expect(error).not.toContain('hidden-value');
	expect(mock).not.toHaveBeenCalled();
});
const customerFields = {
	secret: 'spring',
	token: 'ticket',
	authorization: 'approved',
	webhook_url: 'https://customer.example.org',
};
it('retains customer-defined names in data maps', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'read' &&
			x.response &&
			typeof x.response === 'object' &&
			!Array.isArray(x.response) &&
			!x.id.includes('download'),
	)!;
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), metadata: customerFields }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ metadata: customerFields });
});
it('requires approval to replace template HTML', () =>
	expect(endpointMeta['email.replaceTemplate'].riskLevel).toBe('destructive'));
it.each(['people.replaceList', 'people.updateList'] as const)(
	'keeps customer columns on %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		const rows = [{ ...customerFields, pin: 'A' }];
		mock.mockResolvedValueOnce(reply(rows, 200));
		expect(await call(id, { ...c.args, body: rows })).toEqual(rows);
		expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(rows);
	},
);
it('keeps segment and company maps separate from security settings', async () => {
	const c = cases.find((x) => x.id === 'people.getSegment')!;
	mock.mockResolvedValueOnce(
		reply(
			{
				...(c.response as object),
				query: { pin: 1 },
				computedAttributes: customerFields,
				additionalData: customerFields,
				serviceData: customerFields,
			},
			200,
		),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		query: { pin: 1 },
		computedAttributes: customerFields,
		additionalData: customerFields,
		serviceData: customerFields,
	});
	expect(
		endpointSchemas['people.updateCompany'].input.safeParse({
			body: { customAttributes: { schedule: 'weekly' } },
		}).success,
	).toBe(true);
});
it('accepts either form of a multi-status receipt', async () => {
	const c = cases.find((x) => x.id === 'people.createPeople')!;
	for (const results of [{ status: 'OK' }, [{ status: 'OK' }]]) {
		mock.mockResolvedValueOnce(reply({ results, errors: results }, 207));
		expect(await call(c.id, c.args)).toEqual({ results, errors: results });
	}
});
it('hides only provider security credentials', async () => {
	const c = cases.find((x) => x.id === 'subscriptions.getSecuritySetting')!;
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), credentials: { password: key } }, 200),
	);
	expect(await call(c.id, c.args)).not.toHaveProperty('credentials');
});

// Provider JSON examples supply the body. The route fixture supplies path and query arguments.
const requests: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)('accepts the documented %s request %#', (id, body) => {
	const c = cases.find((x) => x.id === id)!;
	expect(endpointSchemas[id].input.parse({ ...c.args, body })).toBeDefined();
});
