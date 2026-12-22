import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { pulumi } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	reply: string;
	encoding: string;
	query: Record<string, string>;
	form: boolean;
	location: string | null;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = {};
const plugin = pulumi({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).pulumi.api;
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

function reply(c: Case) {
	return new Response(
		['empty', 'created'].includes(c.reply) || c.location
			? null
			: ['text', 'textFile'].includes(c.reply)
				? String(c.response)
				: c.reply === 'binary'
					? 'file'
					: JSON.stringify(c.response),
		{ status: c.status, headers: c.location ? { Location: c.location } : {} },
	);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)('$id checks wire format, risk and response', async (c) => {
	const lease = randomBytes(20).toString('hex');
	const leased =
		/\/(?:journalentries|complete|log)$/.test(c.path) &&
		c.path.includes('/api/stacks/') &&
		c.args.updateID !== undefined;
	async function begin() {
		const start = cases.find((x) => x.id === 'stacks.beginUpdate')!;
		mock.mockResolvedValueOnce(
			Response.json({
				token: lease,
				updateID: c.args.updateID,
				version: 1,
				tokenExpiration: Math.floor(Date.now() / 1000) + 60,
			}),
		);
		const value = await call(start.id, start.args);
		expect(JSON.stringify(value)).not.toContain(lease);
	}
	if (leased) await begin();
	mock.mockResolvedValueOnce(reply(c));
	const uploads = Object.keys(c.args.artifacts ?? {});
	for (const _name of uploads)
		mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1 - uploads.length)!;
	if (uploads.length) {
		expect(JSON.stringify(result)).not.toContain('Signature');
		for (const [address, put] of mock.mock.calls.slice(-uploads.length)) {
			expect(new URL(String(address)).host).toBe('storage.googleapis.com');
			expect(put).toMatchObject({ method: 'PUT', redirect: 'manual' });
			expect(new Headers(put?.headers).has('Authorization')).toBe(false);
			expect(await (put?.body as File).text()).toBe('file');
		}
	}
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.pulumi.com' + c.path);
	expect([...new Set(url.searchParams.keys())].sort()).toEqual(
		Object.keys(c.query).sort(),
	);
	for (const [k, v] of Object.entries(c.query))
		expect(url.searchParams.getAll(k)).toEqual(Array.isArray(v) ? v : [v]);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(
		init?.body
			? ['xml', 'text', 'yaml'].includes(c.encoding)
				? init.body
				: c.form
					? Object.fromEntries(new URLSearchParams(String(init.body)))
					: JSON.parse(String(init.body))
			: undefined,
	).toEqual(
		c.form
			? Object.fromEntries(
					Object.entries(c.args.body as object).map(([k, v]) => [k, String(v)]),
				)
			: c.args.body,
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		leased ? 'update-token ' + lease : 'token ' + key,
	);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

	if (leased && c.path.endsWith('/complete')) await begin();
	mock.mockResolvedValueOnce(
		new Response(
			c.reply === 'text'
				? '<html>login</html>'
				: ['textFile', 'binary'].includes(c.reply)
					? null
					: 'broken',
		),
	);
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = { get_api_key: async () => saved };
	expect(JSON.parse(await resolve(scope, keys))).toMatchObject({
		...settings,
		key: saved,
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
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i and hides the error body',
	async (status) => {
		const c = cases.find((c) => c.risk === 'destructive') ?? cases[0]!;

		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const err = await call(c.id, c.args).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(err)).not.toContain(key);
		expect(
			mock.mock.calls.filter(([target]) => String(target).includes(c.path)),
		).toHaveLength(1);
	},
);

const published: { id: Id; value: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
it.each(published)(
	'$id parses the published example',
	async ({ id, value }) => {
		expect(endpointSchemas[id].output.safeParse(value).success).toBe(true);
		const c = cases.find((x) => x.id === id)!;

		mock.mockResolvedValueOnce(reply({ ...c, response: value }));
		expect(await call(id, c.args)).toBeDefined();
	},
);

it('reads through a temporary stored account and fills missing default fields independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'pulumi');
		const account = createCorsair({
			plugins: [pulumi({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).pulumi;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.account.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('token ' + key);
	} finally {
		cleanup();
	}
});

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [pulumi({ ...settings, key: malformed })],
	}).pulumi;
	const error = await account.api.account.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts a documented empty response on a different 2xx status', async () => {
	const c = cases.find((x) => x.reply === 'empty')!;

	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('keeps customer content and filters vendor secrets at the transport boundary', async () => {
	const c = cases[0]!;
	const sample = {
		link: 'https://example.org/file?X-Amz-Signature=customer-text',
		message: 'review',
		metadata: { secret: 'label' },
		description: 'notes',
		password: key,
	};
	const wire = Array.isArray(c.response)
		? [sample]
		: { ...(c.response as object), ...sample };

	mock.mockResolvedValueOnce(reply({ ...c, response: wire }));
	const value = await call(c.id, c.args);
	expect(Array.isArray(value) ? value[0] : value).toMatchObject({
		message: 'review',
		metadata: { secret: 'label' },
		description: 'notes',
	});
	expect(JSON.stringify(value)).not.toContain(key);
});
it('encodes URNs with slashes as one segment and preserves template maps', async () => {
	const c = cases.find((x) => x.id === 'stacks.getLatestStackResource')!;
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, {
		...c.args,
		urn: 'urn:pulumi:dev::app::aws:s3/bucket:Bucket::my-bucket',
	});
	expect(String(mock.mock.calls[0]![0])).toContain('s3%2Fbucket');
	const read = cases.find((x) => x.id === 'organizations.getOrgTemplates')!;
	const template = {
		name: 'sandbox',
		repoSlug: 'acme/templates',
		runtime: 'go',
		sourceName: 'origin',
		sourceURL: 'https://example.org/templates',
		vendor: 'github',
		metadata: { owner: 'engineering' },
	};
	mock.mockResolvedValueOnce(
		Response.json({
			templates: {
				origin: [
					{
						...template,
						config: { password: { secret: true, default: key } },
						downloadURL: 'https://example.org/artifact',
					},
				],
			},
		}),
	);
	expect(await call(read.id, read.args)).toEqual({
		templates: { origin: [template] },
	});
});
it('accepts the documented empty usage summary', async () => {
	const c = cases.find(
		(x) => x.id === 'organizations.getUsageSummaryDeployCompute',
	)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(c.id, c.args)).toBeNull();
});

it.each([
	'organizations.getUsageSummaryDeployCompute',
	'organizations.getUsageSummaryDiscoveredResourceHours',
	'organizations.getUsageSummaryResourceHours',
	'insightsScans.getUsageSummaryInsightsScans',
	'neo.getUsageCap',
	'user.getLatestPendingEmailChange',
] as Id[])('%s accepts documented empty success', async (id) => {
	const c = cases.find((x) => x.id === id)!;

	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(id, c.args)).toBeNull();
});
it('routes privileged settings away from stacks.create', () => {
	const c = cases.find((x) => x.id === 'stacks.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['teams']: true },
		}).success,
	).toBe(false);
});

it('renews a private update lease and stops on completion', async () => {
	jest.useFakeTimers();
	try {
		const start = cases.find((c) => c.id === 'stacks.beginUpdate')!;
		const finish = cases.find((c) => c.id === 'stacks.completeUpdateUpdate')!;
		const first = randomBytes(12).toString('hex'),
			second = randomBytes(12).toString('hex');
		mock.mockResolvedValueOnce(
			Response.json({
				updateID: finish.args.updateID,
				token: first,
				tokenExpiration: Math.floor(Date.now() / 1000) + 25,
			}),
		);
		await call(start.id, start.args);
		mock.mockResolvedValueOnce(
			Response.json({
				token: second,
				tokenExpiration: Math.floor(Date.now() / 1000) + 300,
			}),
		);
		await jest.advanceTimersByTimeAsync(12000);
		expect(String(mock.mock.calls[1]![0])).toContain('/renew_lease');
		expect(
			new Headers(mock.mock.calls[1]![1]?.headers).get('Authorization'),
		).toBe('update-token ' + first);
		mock.mockResolvedValueOnce(reply(finish));
		await call(finish.id, finish.args);
		expect(
			new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('update-token ' + second);
		await jest.advanceTimersByTimeAsync(301000);
		expect(mock).toHaveBeenCalledTimes(3);
	} finally {
		jest.useRealTimers();
	}
});

it('keeps a provider error code and status without echoing its message', async () => {
	const c = cases[0]!;

	mock.mockResolvedValueOnce(
		Response.json({ code: 'INVALID_ARGUMENT', message: key }, { status: 400 }),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(error).toMatchObject({ status: 400, code: 'INVALID_ARGUMENT' });
	expect(String(error)).not.toContain(key);
	expect(String(error)).not.toContain('Check the outcome');
});
it('recognizes sign-in errors sent inside successful HTTP responses', async () => {
	const c = cases[0]!;

	mock.mockResolvedValueOnce(
		Response.json({
			ok: false,
			error: { code: 'invalid_token', message: key },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({
		status: 401,
		code: 'invalid_token',
	});
});

it('preserves customer text and only masks the password in named callback URLs', async () => {
	const c = cases[0]!;
	const message =
		'your verification code is 123456 https://example.com/reset-password/{{token}}?token=abc';
	const fields = {
		description: message,
		link: 'https://example.org/?code=abc',
		callbackUrl: 'https://name:pass@example.org/hook',
	};
	const secured = {
		...fields,
		kube_config: key,
		kubeconfig: key,
		connectionString: key,
		connection_uri: key,
	};
	const data = Array.isArray(c.response)
		? [secured]
		: { ...(c.response as object), ...secured };

	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;
	expect(JSON.stringify(item)).not.toContain(key);
	expect(item).toMatchObject({
		...fields,
		callbackUrl: 'https://name:***@example.org/hook',
	});

	const save = cases.find((x) => x.id === 'changeRequests.addComment')!;
	const body = { ...(save.args.body as object), comment: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('comment') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'changes.listRequests')!;
	const error = await call(c.id, {
		...c.args,
		orgName: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('orgName');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'stacks.list')!;

	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('warns before retrying a disconnected write', async () => {
	const c = cases.find((v) => v.risk === 'destructive')!;

	mock.mockRejectedValueOnce(new Error('Socket disconnected'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
});

it('clears the default deployment role with an empty string', () => {
	const input = { orgName: 'acme', body: { setDefaultDeploymentRoleId: '' } };
	expect(
		endpointSchemas['orgs.updateOrganizationSettings'].input.parse(input),
	).toEqual(input);
});

it('sends the continuation value from the previous response unchanged', async () => {
	const c = cases.find((x) => x.id === 'stacks.list')!;
	const marker = 'page+A/B==';
	mock.mockResolvedValueOnce(
		Response.json({ stacks: [], continuationToken: marker }),
	);
	const previous = (await call(c.id, c.args)) as { continuationToken: string };
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, {
		...c.args,
		continuationToken: previous.continuationToken,
	});
	expect(
		new URL(String(mock.mock.calls.at(-1)![0])).searchParams.get(
			'continuationToken',
		),
	).toBe(marker);
});
