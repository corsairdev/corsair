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

import { sinch } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	service: string;
	scheme: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');

const expectedOrigins = {
	sms: 'https://us.sms.api.sinch.com',
	numbers: 'https://numbers.api.sinch.com',
	fax: 'https://fax.api.sinch.com',
	voice: 'https://calling.api.sinch.com',
	verification: 'https://verification.api.sinch.com',
} as const;

const clientId = randomBytes(12).toString('hex');
const projectId = '01H8MBH185PVNAHSQBR0000000';
const region = 'us';
const planId = 'plan-1';
const smsToken = randomBytes(12).toString('hex');
const applicationId = 'app-1';
const applicationSecret = randomBytes(12).toString('hex');
const plugin = sinch({
	key,
	clientId,
	projectId,
	region,
	planId,
	smsToken,
	applicationId,
	applicationSecret,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).sinch.api;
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
		const files: Record<string, string> = { 'fax.download': 'application/pdf' };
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
			(c.service === 'primary'
				? 'https://us.conversation.api.sinch.com/v1/projects/' + projectId
				: expectedOrigins[c.service as keyof typeof expectedOrigins]) +
				c.path.replace('~project~', projectId).replace('~plan~', planId),
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		if (c.scheme === 'sms')
			expect(h.get('Authorization')).toBe('Bearer ' + smsToken);
		else if (c.scheme === 'application')
			expect(h.get('Authorization')).toBe(
				'Basic ' +
					Buffer.from(applicationId + ':' + applicationSecret).toString(
						'base64',
					),
			);
		else
			expect(h.get('Authorization')).toBe(
				'Basic ' + Buffer.from(clientId + ':' + key).toString('base64'),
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
	const resolve = (s: object, keys?: object, op = 'apps.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_client_id: async () => null,
		get_project_id: async () => null,
		get_region: async () => null,
		get_plan_id: async () => null,
		get_sms_token: async () => null,
		get_application_id: async () => null,
		get_application_secret: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({
		key: saved,
		clientId,
		projectId,
		region,
		planId,
		smsToken,
		applicationId,
		applicationSecret,
	});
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
it('encodes an update mask as a single comma-separated query value', async () => {
	const c = cases.find((x) => x.id === 'contacts.update')!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, { ...c.args, update_mask: ['display_name', 'metadata'] });
	expect(
		new URL(String(mock.mock.calls[0]?.[0])).searchParams.getAll('update_mask'),
	).toEqual(['display_name,metadata']);
});
it('allows the documented empty display name', () => {
	expect(
		endpointSchemas['contacts.update'].input.safeParse({
			contact_id: 'contact',
			body: { display_name: '' },
		}).success,
	).toBe(true);
});
it('encodes non-exploded SMS filters once', async () => {
	const c = cases.find((e) => e.id === 'sms.getDeliveryReports')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { status: ['Queued', 'Delivered'] });
	expect(
		new URL(String(mock.mock.calls[0]?.[0])).searchParams.getAll('status'),
	).toEqual(['Queued,Delivered']);
});
it('returns the requested CSV fax export without decoding JSON', async () => {
	mock.mockResolvedValueOnce(
		new Response('id,name', { headers: { 'Content-Type': 'text/csv' } }),
	);
	expect(await call('fax.list', { format: 'csv' })).toMatchObject({
		contentType: 'text/csv',
		text: 'id,name',
	});
});
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'apps.list')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { client_credentials: true },
	};
	mock.mockResolvedValueOnce(
		reply(
			{ ...(c.response as object), ...content, client_credentials: key },
			200,
		),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'apps.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, app_id: 'part%?#' });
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
		await createIntegrationAndAccount(db, 'sinch');
		const account = createCorsair({
			plugins: [sinch()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).sinch;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id(clientId);
		await account.keys.set_project_id(projectId);
		await account.keys.set_region(region);
		await account.keys.set_plan_id(planId);
		await account.keys.set_sms_token(smsToken);
		await account.keys.set_application_id(applicationId);
		await account.keys.set_application_secret(applicationSecret);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.apps.list({})).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [
			sinch({
				key: bad,
				clientId,
				projectId,
				region,
				planId,
				smsToken,
				applicationId,
				applicationSecret,
			}),
		],
	}).sinch;
	const error = await account.api.apps.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it.each([200, 401])(
	'refreshes a rejected project token once, final status %i',
	async (status) => {
		const account = createCorsair({
			plugins: [
				sinch({
					projectAuth: 'oauth',
					key: randomBytes(20).toString('hex'),
					clientId,
					projectId,
					region,
				}),
			],
		}).sinch;
		const grant = () =>
			reply(
				{ access_token: randomBytes(12).toString('hex'), expires_in: 3600 },
				200,
			);
		mock
			.mockResolvedValueOnce(grant())
			.mockResolvedValueOnce(reply({}, 401))
			.mockResolvedValueOnce(grant())
			.mockResolvedValueOnce(reply({ apps: [] }, status));
		const request = account.api.apps.list({});
		if (status === 200) await expect(request).resolves.toEqual({ apps: [] });
		else await expect(request).rejects.toMatchObject({ status: 401 });
		expect(mock).toHaveBeenCalledTimes(4);
		expect(mock.mock.calls[0]![0]).toBe('https://auth.sinch.com/oauth2/token');
	},
);
it('shares concurrent cold grants', async () => {
	const account = createCorsair({
		plugins: [
			sinch({
				projectAuth: 'oauth',
				key: randomBytes(20).toString('hex'),
				clientId,
				projectId,
				region,
			}),
		],
	}).sinch;
	mock.mockImplementation(async (target) =>
		new URL(String(target)).hostname === 'auth.sinch.com'
			? reply({ access_token: key, expires_in: 3600 }, 200)
			: reply({ apps: [] }, 200),
	);
	await Promise.all([account.api.apps.list({}), account.api.apps.list({})]);
	expect(
		mock.mock.calls.filter(
			([url]) => new URL(String(url)).hostname === 'auth.sinch.com',
		),
	).toHaveLength(1);
});
it('omits signed links and one-time codes in vendor text', async () => {
	const c = cases.find((c) => c.id === 'apps.list')!;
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
it('omits callback HMAC secrets and keeps public fields', async () => {
	const c = cases.find((x) => x.id === 'numbers.getCallbackConfiguration')!;
	mock.mockResolvedValueOnce(reply({ projectId, hmacSecret: key }, 200));
	expect(await call(c.id, c.args)).toEqual({ projectId });
});
it('returns a PDF above the default inline threshold when there is no host sink', async () => {
	const bytes = new Uint8Array(710000);
	bytes[0] = 255;
	mock.mockResolvedValueOnce(
		new Response(bytes, { headers: { 'Content-Type': 'application/pdf' } }),
	);
	const file = await api.fax.download({ id: '1' });
	expect(file.byteLength).toBe(bytes.length);
	expect(file.contentBase64).toBe(Buffer.from(bytes).toString('base64'));
});
