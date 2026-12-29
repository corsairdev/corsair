// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { hackerone } from './index';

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

const multipart = new Set<string>([
	'programs.uploadPolicyAttachments',
	'assets.importCsv',
	'assets.attachScreenshot',
	'reports.uploadAttachments',
]);
const binaryDownloads = new Set<string>(['reports.generatePdf']);
const binaryUploads = new Set<string>([]);
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = hackerone({
	key,
	username: 'example-team',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).hackerone.api;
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
		mock.mockResolvedValueOnce(
			binaryDownloads.has(c.id)
				? new Response('test', {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.hackerone.com/v1' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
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
		if (multipart.has(c.id)) {
			const form = init?.body;
			if (!(form instanceof FormData))
				throw new Error('Missing multipart body');
			const expected = c.args.body as Record<string, unknown>;
			for (const [name, input] of Object.entries(expected)) {
				const values = form.getAll(name);
				const items = Array.isArray(input) ? input : [input];
				expect(values).toHaveLength(items.length);
				for (const [idx, v] of values.entries()) {
					const item = items[idx];
					if (typeof v === 'string')
						expect(v).toBe(
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					else if (item && typeof item === 'object' && 'base64' in item)
						expect(Buffer.from(await v.arrayBuffer()).toString('base64')).toBe(
							item.base64,
						);
					else
						expect({
							fileName: v.name,
							contentType: v.type,
							contentBase64: Buffer.from(await v.arrayBuffer()).toString(
								'base64',
							),
						}).toEqual(item);
				}
			}
		} else if (binaryUploads.has(c.id)) {
			expect(Buffer.isBuffer(init?.body)).toBe(true);
			expect(String(init?.body)).toBe('test');
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.args.body,
			);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe(
			'Basic ' + Buffer.from('example-team:' + key).toString('base64'),
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(
			new Response(binaryDownloads.has(c.id) ? '' : 'invalid JSON'),
		);
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));

			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'programs.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_username: async () => null,
			}),
		),
	).toEqual({ key: saved, username: 'example-team' });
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
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'hackerone');
		const { hackerone: account } = createCorsair({
			plugins: [hackerone()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_username('example-team');
		const result = await account.api.programs.list({ 'page[size]': 1 });
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('encodes custom field predicates and retains scope and report content', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [
				{
					id: '1',
					type: 'report',
					attributes: {
						impact: 'limited',
						vulnerability_information: 'description',
					},
					relationships: { structured_scopes: { data: [] } },
				},
			],
		}),
	);
	const data = await api.reports.list({
		'filter[custom_fields][]': [{ id__eq: '1', value__eq: 'A B' }],
	});
	expect(data.data[0]).toMatchObject({
		attributes: { impact: 'limited', vulnerability_information: 'description' },
		relationships: { structured_scopes: { data: [] } },
	});
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.get(
			'filter[custom_fields][][value__eq]',
		),
	).toBe('A B');
});
it.each(['programs.awardBounty', 'reports.awardBounty'] as const)(
	'accepts decimal amounts on %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		const args = JSON.parse(JSON.stringify(c.args));
		const target = args.body.data.attributes ?? args.body.data;
		target.amount = 23.5;
		expect(endpointSchemas[id].input.safeParse(args).success).toBe(true);
	},
);
it('gates targeted messages while retaining internal suggestions as writes', () => {
	expect(endpointMeta['reports.updateAssignee'].riskLevel).toBe('destructive');
	expect(endpointMeta['reports.updateReference'].riskLevel).toBe('destructive');
	expect(endpointMeta['reports.createBountySuggestion'].riskLevel).toBe(
		'write',
	);
});
it('requires approval for scheduled campaigns and inbox replacement', () => {
	for (const k of [
		'programs.createCampaign',
		'programs.updateCampaign',
		'reports.updateInboxes',
	] as const)
		expect(endpointMeta[k].riskLevel).toBe('destructive');
});
it('marks swag sent with the documented empty object and no caller body', async () => {
	const c = cases.find((x) => x.id === 'programs.markSwagAsSent')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { program_id: '1', id: '2' });
	expect(mock.mock.calls[0]?.[1]?.body).toBe('{}');
});
it.each([
	'programs.deleteScopeExclusion',
	'reports.deleteAttachments',
	'assets.deletePort',
] as const)('accepts an empty success on %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await call(id, c.args)).toBeNull();
});

it('requires approval to replace the full report tag set', () => {
	expect(endpointMeta['reports.updateTags'].riskLevel).toBe('destructive');
});
it('preserves links and example codes when reusing report text in a private note', async () => {
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const data = {
		type: 'report',
		id: '1',
		attributes: { vulnerability_information: text },
	};
	mock.mockResolvedValueOnce(Response.json({ data }));
	const result = await api.reports.get({ id: '1' });
	expect(result).toMatchObject({ data });
	const c = cases.find((v) => v.id === 'reports.createComment')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	const entry = result.data?.attributes as {
		vulnerability_information: string;
	};
	await call(c.id, {
		id: '1',
		body: {
			data: {
				type: 'comment',
				attributes: {
					message: entry.vulnerability_information,
					internal: true,
				},
			},
		},
	});
	expect(
		JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).data.attributes.message,
	).toEqual(text);
});
// Successful list shapes follow https://api.hackerone.com/customer-resources/
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'organizations.list',
		'organizations.listEligibilitySettings',
		'organizations.listInboxes',
		'organizations.listGroups',
		'organizations.listMembers',
		'organizations.listPrograms',
		'programs.list',
		'programs.listAllowedReporters',
		'programs.listCampaigns',
		'programs.listCommonResponses',
		'programs.listMembers',
		'programs.listReporters',
		'programs.listSwag',
		'programs.listThanks',
		'programs.listTriageReviews',
		'reports.list',
		'activities.query',
		'programs.listCveRequests',
		'assets.listTagCategories',
		'assets.listTags',
		'assets.listPorts',
		'assets.list',
		'automations.list',
		'automations.listRuns',
		'findings.listWorkboards',
		'findings.listViews',
		'reports.listBountySuggestions',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['programs.awardBounty', 'programs.list'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'programs.awardBounty',
		);
	}
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'organizations.list')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_token: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'programs.deleteScopeExclusion')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'users.getByUsername')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, username: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [hackerone({ key: invalid, username: 'example-team' })],
	}).hackerone;
	const error = await client.api.programs
		.list({ 'page[size]': 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'programs.list')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			api_token: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'programs.list')!;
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
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find(
		(c) => c.id === 'organizations.listEligibilitySettings',
	)!;
	const error = await call(c.id, {
		...c.args,
		['organization_id']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('organization_id');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
