import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { dromo } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Fixtures span multiple endpoint shapes, including malformed inputs and responses.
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
const plugin = dromo({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).dromo.api;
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
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		if (c.id === 'imports.upload') {
			mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
			expect(await call(c.id, c.args)).toEqual({ ok: true });
			const [destination, init] = mock.mock.calls[0]!;
			expect(destination).toBe(c.args.upload_url);
			expect(init).toMatchObject({
				method: 'PUT',
				credentials: 'omit',
				redirect: 'manual',
			});
			const storageHeaders = new Headers(init?.headers);
			expect(storageHeaders.has('x-dromo-license-key')).toBe(false);
			expect(storageHeaders.has('accept')).toBe(false);
			expect(storageHeaders.has('content-type')).toBe(false);
			expect(Buffer.from(init?.body as Uint8Array).toString()).toBe('test');
			expect(init?.signal).toBeDefined();
			expect(endpointMeta[c.id].riskLevel).toBe('destructive');
			return;
		}
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://app.dromo.io' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const flat = [
			'schemas.create',
			'schemas.update',
			'imports.create',
		].includes(c.id);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (flat || name === 'body' || value == null || pathNames.has(name))
				continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			flat
				? Object.fromEntries(
						Object.entries(c.args).filter(([name]) => !pathNames.has(name)),
					)
				: c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('accept')).toBe('application/json');
		expect(h.get('content-type')).toBe(
			flat || c.args.body !== undefined ? 'application/json' : null,
		);
		expect(h.get('X-Dromo-License-Key')).toBe('' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'schemas.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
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

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json([
			{
				name: 'Contacts',
				fields: [
					{
						key: 'birthday',
						type: ['date', { format: 'yyyy-MM-dd' }],
						label: 'Birthday',
					},
				],
				settings: { importIdentifier: 'contacts' },
				id: '0631f213-ca91-41e0-9a88-7430c7d0ca28',
			},
		]),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'dromo');
		const { dromo: account } = createCorsair({
			plugins: [dromo()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.schemas.list({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

// https://developer.dromo.io/api-reference/headless/create-a-new-headless-import
it('refuses off-bucket, credentialed, unsigned and non-HTTPS upload destinations before fetch', async () => {
	const host = 'dromo-headless-imports-prod.s3.us-west-2.amazonaws.com';
	for (const url of [
		'https://127.0.0.1',
		'http://' + host,
		'https://' + host + '.example.org',
		'https://user@' + host,
		'https://' + host + ':444',
	]) {
		await expect(
			api.imports.upload({
				upload_url: url + '/file?X-Amz-Signature=example',
				content_base64: 'dGVzdA==',
			}),
		).rejects.toThrow('upload URL');
	}
	await expect(
		api.imports.upload({
			upload_url: 'https://' + host + '/file',
			content_base64: 'dGVzdA==',
		}),
	).rejects.toThrow('upload URL');
	expect(mock).not.toHaveBeenCalled();
});
it.each([307, 429, 503])(
	'keeps storage status %i and retry timing without exposing the signed link',
	async (status) => {
		const c = cases.find((c) => c.id === 'imports.upload')!;
		mock.mockResolvedValueOnce(
			new Response('private', {
				status,
				headers: { 'Retry-After': '120', Location: 'https://example.org' },
			}),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain('X-Amz-Signature');
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
// https://developer.dromo.io/api-reference/import-schemas/get-an-import-schema
it('preserves parameterized types across schema reads and edits', async () => {
	const c = cases.find((c) => c.id === 'schemas.get')!;
	const reply = c.response as { id: string; fields: Array<{ type: unknown }> };
	mock.mockResolvedValueOnce(Response.json(reply));
	const row = await api.schemas.get({ id: reply.id });
	expect(row.fields[0]?.type).toEqual(['date', { format: 'yyyy-MM-dd' }]);
	mock.mockResolvedValueOnce(Response.json(reply));
	await api.schemas.update({
		id: row.id,
		fields: row.fields,
		name: row.name,
		settings: row.settings ?? {},
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).fields).toEqual(
		row.fields,
	);
});
it('masks webhook passwords on reads and rejects the placeholder on save', async () => {
	const c = cases.find((x) => x.id === 'schemas.get')!;
	mock.mockResolvedValueOnce(
		Response.json({
			...(c.response as object),
			settings: { webhookUrl: 'https://user:private@example.org/hook' },
		}),
	);
	const saved = await api.schemas.get({ id: String(c.args.id) });
	expect(saved.settings?.webhookUrl).toBe('https://user:***@example.org/hook');
	await expect(call('schemas.update', saved)).rejects.toThrow('webhookUrl');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('warns about an uncertain write outcome after a dropped connection', async () => {
	const write = cases.find((c) => c.risk !== 'read')!;
	mock.mockRejectedValueOnce(new TypeError('fetch failed'));
	await expect(call(write.id, write.args)).rejects.toThrow(
		'Check the outcome before retrying.',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'schemas.delete')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({ plugins: [dromo({ key: invalid })] }).dromo;
	const error = await client.api.schemas.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'schemas.list')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});

it('rejects an echoed key inside a longer provider code', async () => {
	const c = cases.find((c) => c.risk === 'read')!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'error_' + key + '_invalid' }, { status: 400 }),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(String(error)).not.toContain(key);
});

it('does not retry a GET after quota exhaustion even without a retry header', async () => {
	const c = cases.find((c) => c.risk === 'read')!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'daily_quota_exceeded' }, { status: 429 }),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(1);
});

// https://developer.dromo.io/api-reference/openapi.json — ImportSchema
it('reads the published Dromo schema example without flattening validators and settings', async () => {
	const sample = {
		id: '0631f213-ca91-41e0-9a88-7430c7d0ca28',
		name: 'Contacts',
		fields: [
			{
				key: 'lastName',
				type: 'string',
				label: 'Last Name',
				validators: [{ validate: 'required' }],
			},
			{
				key: 'email',
				type: 'email',
				label: 'Email',
				validators: [{ validate: 'required' }],
			},
			{
				key: 'status',
				type: 'select',
				label: 'Status',
				selectOptions: [
					{ label: 'Active', value: 'active' },
					{
						label: 'Inactive',
						value: 'inactive',
						alternateMatches: ['disabled'],
					},
				],
			},
		],
		settings: {
			importIdentifier: 'Contacts',
			invalidDataBehavior: 'REMOVE_INVALID_ROWS',
			backendSyncMode: 'FULL_DATA',
			autoMapHeaders: true,
			matchingStep: { fuzzyMatchHeaders: true },
			reviewStep: { enableUserTransformations: true },
		},
		hooks: {
			rowHooks: [
				'(record) => { record.row.email.value = record.row.email.value.toLowerCase(); return record; }',
			],
			stepHooks: [
				{
					type: 'REVIEW_STEP_PRE_SUBMIT',
					callback: '(instance, data) => { console.log(data.fields); }',
				},
			],
		},
	};
	mock.mockResolvedValueOnce(Response.json(sample));
	expect(await api.schemas.get({ id: sample.id })).toEqual(sample);
});

it('preserves application-owned import metadata exactly as returned', async () => {
	const id = '94187d21-9820-420f-b08c-a80cbbf52604';
	const import_metadata = {
		password: 'column label',
		token: 'a customer field',
		nested: { api_key: 'column' },
	};
	mock.mockResolvedValueOnce(Response.json({ id, import_metadata }));
	expect(await api.imports.get({ id })).toEqual({ id, import_metadata });
});

const customerFields = {
	password: 'label',
	api_key: 'custom',
	access_token: 'alias',
	secret: 'customer',
	token: 'name',
	authorization: 'class',
	webhook_url: 'https://example.org/hook',
};

// https://developer.dromo.io/api-reference/openapi.json
it('round trips null callbacks and customer-defined initial data through an edit', async () => {
	const c = cases.find((c) => c.id === 'schemas.get')!;
	const schema = {
		...(c.response as object),
		settings: {
			webhookUrl: null,
			needsReviewWebhookUrl: null,
			initialData: [customerFields],
		},
	};
	mock.mockResolvedValueOnce(Response.json(schema));
	const result = await api.schemas.get({ id: String(c.args.id) });
	const edited = { ...result, name: 'Edited' };
	mock.mockResolvedValueOnce(Response.json(edited));
	await call('schemas.update', edited);
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toMatchObject({
		name: 'Edited',
		settings: schema.settings,
	});
	const { id, ...create } = edited;
	expect(
		endpointSchemas['schemas.create'].input.safeParse(create).success,
	).toBe(true);
	const inline = {
		schema_id: id,
		settings: result.settings,
		original_filename: null,
		initial_data: [customerFields],
	};
	const upload = {
		schema_id: id,
		settings: result.settings,
		original_filename: 'data.csv',
		initial_data: null,
	};
	for (const input of [inline, upload])
		expect(
			endpointSchemas['imports.create'].input.safeParse(input).success,
		).toBe(true);
	expect(
		endpointSchemas['imports.createBatch'].input.safeParse({
			body: { imports: [inline, upload] },
		}).success,
	).toBe(true);
});
it.each(['sftpConnectors.create', 'sftpConnectors.update'] as const)(
	'accepts a null file_regex for %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(Response.json(c.response));
		await call(id, {
			...c.args,
			body: { ...(c.args.body as object), file_regex: null },
		});
		expect(
			JSON.parse(String(mock.mock.calls[0]?.[1]?.body)).file_regex,
		).toBeNull();
	},
);
it('masks only the configured callback passwords on list results', async () => {
	const c = cases.find((c) => c.id === 'schemas.get')!;
	const settings = {
		webhookUrl: 'https://name:private@example.org/webhook',
		needsReviewWebhookUrl: 'https://name:private@example.org/review',
		initialData: [customerFields],
	};
	mock.mockResolvedValueOnce(
		Response.json([{ ...(c.response as object), settings }]),
	);
	expect((await api.schemas.list({})).schemas[0]?.settings).toEqual({
		...settings,
		webhookUrl: 'https://name:***@example.org/webhook',
		needsReviewWebhookUrl: 'https://name:***@example.org/review',
	});
});

// https://developer.dromo.io/api-reference/headless/retrieve-headless-import
it('keeps storage write grants exclusive to new imports', async () => {
	const job = {
		id: '94187d21-9820-420f-b08c-a80cbbf52604',
		status: 'AWAITING_UPLOAD',
		result_metadata: { upload: 'customer column' },
	};
	const created = { ...job, upload: 'https://example.org/temporary-slot' };
	for (const id of [
		'imports.get',
		'imports.list',
		'imports.create',
		'imports.createBatch',
	] as const) {
		const c = cases.find((v) => v.id === id)!;
		const raw =
			id === 'imports.list'
				? { results: [created] }
				: id === 'imports.createBatch'
					? { imports: [created] }
					: created;
		mock.mockResolvedValueOnce(Response.json(raw, { status: c.status }));
		const expected =
			id === 'imports.list'
				? { results: [job] }
				: id === 'imports.get'
					? job
					: raw;
		expect(await call(id, c.args)).toEqual(expected);
	}
});
