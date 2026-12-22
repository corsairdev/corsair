import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { deployment } from './client';
import { endpointMeta, endpointSchemas } from './endpoints';

import { sumologic } from './index';

type Id = keyof typeof endpointMeta;
// Fixtures span multiple operations and include malformed input. Each operation validates its own values.
type Case = {
	accept: string;
	contentType: string | null;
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
const settings = { accessId: 'operator', region: 'us2' };
const plugin = sumologic({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).sumologic.api;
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
	mock.mockResolvedValueOnce(reply(c));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);

	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us2.sumologic.com/api' + c.path,
	);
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
	if (c.args.isAdminMode !== undefined)
		expect(new Headers(init?.headers).get('isAdminMode')).toBe(
			String(c.args.isAdminMode),
		);
	expect(new Headers(init?.headers).get('Accept')).toBe(c.accept);
	expect(new Headers(init?.headers).get('Content-Type')).toBe(c.contentType);
	expect(
		init?.body
			? ['xml', 'text'].includes(c.encoding)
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
		'Basic ' + Buffer.from(settings.accessId + ':' + key).toString('base64'),
	);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

	mock.mockResolvedValueOnce(
		new Response(
			['textFile', 'binary'].includes(c.reply)
				? null
				: ['logs', 'text'].includes(c.reply)
					? null
					: 'broken',
		),
	);
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_access_id: async () => null,
		get_region: async () => null,
	};
	expect(JSON.parse(await resolve(scope, keys))).toEqual({
		...settings,
		key: saved,
		oauth: false,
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
it('uses the selected OAuth credentials and deployment', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sumologic');
		const oauth = sumologic({
			authType: 'oauth_2',
			region: 'https://service.eu.sumologic.com/home',
			key,
		});
		expect(oauth.oauthConfig?.authUrl).toBe(
			'https://service.eu.sumologic.com/oauth2/authorize',
		);
		const app = createCorsair({
			plugins: [oauth],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.sumologic.issue_new_dek();
		await app.keys.sumologic.set_client_id('reporting');
		await app.keys.sumologic.set_client_secret(randomBytes(20).toString('hex'));
		const account = app.sumologic;
		await account.keys.issue_new_dek();
		const token = randomBytes(20).toString('hex');
		await account.keys.set_access_token(token);
		await account.keys.set_refresh_token(randomBytes(20).toString('hex'));
		const fresh = randomBytes(20).toString('hex');
		mock
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: fresh,
					refresh_token: randomBytes(20).toString('hex'),
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(reply(cases[0]!));
		await account.api.account.status({});
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://service.eu.sumologic.com/oauth2/token',
		);
		expect(mock.mock.calls[2]![0]).toBe(mock.mock.calls[0]![0]);
		expect(
			new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + fresh);
		expect(mock.mock.calls[0]![0]).toBe(
			'https://api.eu.sumologic.com/api/v1/account/status',
		);
		expect(
			new Headers(mock.mock.calls[0]![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + token);
	} finally {
		cleanup();
	}
});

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

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [sumologic({ ...settings, key: malformed })],
	}).sumologic;
	const error = await account.api.account.status({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts a documented empty response on a different 2xx status', async () => {
	const c = cases.find((x) => x.reply === 'empty')!;

	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('accepts ESC deployments and preserves saved search pagination', async () => {
	expect(deployment('https://service.esc.sumologic.com/home?x=1')).toBe('esc');
	expect(deployment('esc')).toBe('esc');
	const c = cases.find((x) => x.id === 'logSearches.list')!;
	mock.mockResolvedValueOnce(
		Response.json({ logSearches: [], token: 'page2' }),
	);
	expect(await call(c.id, c.args)).toMatchObject({ token: 'page2' });
});

it('reports oversized files without reading the stream', async () => {
	const c = cases.find((v) =>
		['logs', 'binary', 'textFile'].includes(v.reply),
	)!;
	mock.mockResolvedValueOnce(
		new Response('file', {
			headers: { 'Content-Length': String(300 * 1024 * 1024) },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/i);
});

it('routes privileged settings away from logSearches.createLogSearch', () => {
	const c = cases.find((x) => x.id === 'logSearches.createLogSearch')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['schedule']: true },
		}).success,
	).toBe(false);
});

it('preserves the scheduled alert when editing a log search', async () => {
	const saved = {
		name: 'Errors',
		queryString: '_sourceCategory=api',
		description: 'old',
		timeRange: {
			type: 'BeginBoundedTimeRange',
			from: { type: 'RelativeTimeRangeBoundary', relativeTime: '-1h' },
		},
		schedule: { cronExpression: '0 0 * * * ?', timeZone: 'UTC' },
	};
	const value = (await receive('logSearches.getLogSearch', saved)) as object;
	const changed = { ...value, description: 'new' };
	expect(await saveBody('logSearches.updateLogSearch', changed)).toEqual({
		...saved,
		description: 'new',
	});
	expect(endpointMeta['logSearches.updateLogSearch'].riskLevel).toBe(
		'destructive',
	);
});

it('routes privileged settings away from dashboards.create', () => {
	const c = cases.find((x) => x.id === 'dashboards.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['refreshInterval']: true },
		}).success,
	).toBe(false);
});

it('routes privileged settings away from dashboards.update', () => {
	const c = cases.find((x) => x.id === 'dashboards.update')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['refreshInterval']: true },
		}).success,
	).toBe(false);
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

it('preserves customer text and URLs outside connection settings', async () => {
	const c = cases[0]!;
	const message =
		'your verification code is 123456 https://example.com/reset-password/{{token}}?token=abc';
	const fields = {
		description: message,
		link: 'https://example.org/?code=abc',
		webhookUrl: 'https://name:pass@example.org/hook',
	};
	const data = Array.isArray(c.response)
		? [fields]
		: { ...(c.response as object), ...fields };

	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;
	expect(item).toMatchObject(fields);

	const save = cases.find((x) => x.id === 'connections.create')!;
	const body = { ...(save.args.body as object), description: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('description') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'apps.get')!;
	const error = await call(c.id, { ...c.args, uuid: { sensitive: key } }).catch(
		(e: unknown) => e,
	);
	expect(String(error)).toContain('uuid');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'apps.list')!;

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

it('sends the continuation value from the previous response unchanged', async () => {
	const c = cases.find((x) => x.id === 'scheduledViews.list')!;
	const marker = 'page+A/B==';
	mock.mockResolvedValueOnce(Response.json({ data: [], next: marker }));
	const previous = (await call(c.id, c.args)) as { next: string };
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, { ...c.args, token: previous.next });
	expect(
		new URL(String(mock.mock.calls.at(-1)![0])).searchParams.get('token'),
	).toBe(marker);
});

it.each([
	'apps.list',
	'scheduledViews.list',
	'partitions.list',
	'logSearches.list',
	'extractionRules.list',
	'dynamicParsingRules.list',
	'fields.listCustomFields',
	'fields.listDroppedFields',
	'fields.listBuiltInFields',
	'ingestBudgets.list',
	'users.list',
	'users.get',
	'roles.list',
	'healthEvents.listAllHealthEvents',
	'archive.listJobsCountPerSource',
	'dashboards.list',
	'dashboards.listReportSchedules',
	'tracing.getTraceQueryStatus',
	'tracing.getTraceQueryResult',
	'tracing.getMetrics',
	'tracing.getTraceQueryFieldValues',
	'tracing.getCriticalPath',
	'tracing.getCriticalPathServiceBreakdown',
	'tracing.getSpanQueryStatus',
	'tracing.getSpanQueryResult',
	'tracing.getSpanQueryFacets',
	'tracing.getSpanQueryFieldValues',
	'tracing.getServiceMap',
	'threatIntel.datastoreGet',
	'otCollectors.getOtCollectorsByNames',
	'monitors.getLibraryRoot',
	'monitors.getFullPath',
	'monitors.readPermissions',
	'monitors.readPermissionSummariesBySubject',
	'slos.getLibraryRoot',
	'slos.getFullPath',
	'connections.list',
	'connections.getIncidentTemplates',
	'content.getGlobalFolderAsyncResult',
	'content.getPermissions',
	'content.getItemByPath',
	'healthEvents.listAllHealthEventsForResources',
	'logSearches.getLogSearchEstimatedUsageByTier',
	'logSearches.getLogSearchEstimatedUsageByMeteringType',
	'logSearches.estimatedUsageByView',
	'metricsSearches.list',
	'tracing.getTraceQueryFields',
	'tracing.createSpanQuery',
	'tracing.getSpanQueryFields',
	'pipelines.listDataPipelineMetrics',
	'multiAccountManagement.contentSyncResult',
	'multiAccountManagement.contentSyncJobInfo',
	'search.getJobPaginatedMessages',
	'search.getJobPaginatedRecords',
	'dataDeletionRules.listDeletionRules',
	'dataMaskingRules.list',
	'dataMaskingRules.evaluateDataMaskingPattern',
	'transformationRules.get',
	'organizations.getChildUsages',
	'serviceAllowlist.listAllowlistedCidrs',
	'archive.listJobsBySourceId',
	'parsers.getLibraryRoot',
	'parsers.getFullPath',
	'serviceAccounts.list',
	'serviceAccounts.get',
	'scim.getScimUser',
	'threatIndicators.listIndicators',
	'threatIndicators.getIndicatorTypes',
	'otCollectors.getPaginatedOtCollectors',
	'sourceTemplates.get',
	'schemaIdentitiesGrouped.get',
	'eventExtractionRules.get',
	'budgets.get',
	'budgets.getUsages',
	'pipelines.listDataPipelines',
	'pipelines.validateDataPipeline',
	'pipelines.getDataPipeline',
	'pipelines.sampleTestDataPipeline',
	'mutingSchedules.getLibraryRoot',
	'oauth.listOAuthScopes',
	'mutingSchedules.getFullPath',
] as const)('%s rejects a reply missing required collections', (id) => {
	expect(endpointSchemas[id].output.safeParse({}).success).toBe(false);
});

const requests: { id: Id; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)(
	'$id accepts the provider request example',
	({ id, body }) => {
		const sample = cases.find((c) => c.id === id)!;
		expect(
			endpointSchemas[id].input.parse({ ...sample.args, body }),
		).toBeDefined();
	},
);

const customerFields = {
	secret: 'secret-label',
	token: 'template',
	authorization: 'label',
	webhook_url: 'https://example.org/endpoint',
};
function fixture(id: Id) {
	return cases.find((c) => c.id === id)!;
}
async function receive(id: Id, value: unknown, args?: object) {
	mock.mockResolvedValueOnce(Response.json(value));
	return call(id, args ?? fixture(id).args);
}
async function saveBody(id: Id, body: object) {
	const c = fixture(id);

	mock.mockResolvedValueOnce(reply(c));
	await call(id, { ...c.args, body });
	return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
}

it.each([
	'search.getJobPaginatedRecords',
	'search.getJobPaginatedMessages',
] as const)('keeps fields parsed by %s', async (id) => {
	const field = id.endsWith('Records') ? 'records' : 'messages';
	const page = {
		...(fixture(id).response as object),
		[field]: [{ map: customerFields }],
	};
	expect(await receive(id, page)).toMatchObject({
		[field]: [{ map: customerFields }],
	});
});
it('masks webhook headers and refuses to save the mask', async () => {
	const headers = [{ name: 'Authorization', value: key }];
	const current = (await receive('connections.get', {
		...(fixture('connections.get').response as object),
		headers,
		customHeaders: headers,
	})) as { headers: object[] };
	expect(current).toMatchObject({
		headers: [{ name: 'Authorization', value: '***' }],
		customHeaders: [{ name: 'Authorization', value: '***' }],
	});
	const c = fixture('connections.update');
	await expect(
		call(c.id, {
			...c.args,
			body: { ...(c.args.body as object), headers: current.headers },
		}),
	).rejects.toThrow(/enter the real value/i);
	expect(mock).toHaveBeenCalledTimes(1);
	expect(
		await saveBody(c.id, { ...(c.args.body as object), headers }),
	).toMatchObject({ headers });
});
it('keeps failed job statuses and suppresses AWS forwarding secrets', async () => {
	const c = fixture('search.getJobStatus');
	expect(
		await receive(c.id, { status: 'Failed', error: 'InvalidSearch' }),
	).toMatchObject({ status: 'Failed' });
	const bucket = fixture('logsDataForwarding.getDataForwardingDestination');
	const value = await receive(bucket.id, {
		...(bucket.response as object),
		secretAccessKey: key,
	});
	expect(JSON.stringify(value)).not.toContain(key);
});
it('accepts a company domain or bare service host', async () => {
	const { deployment } = await import('./client');
	expect(deployment('https://acme.us2.sumologic.com')).toBe('us2');
	expect(deployment('service.eu.sumologic.com')).toBe('eu');
});

it('accepts a bare regional host and numeric account owner', async () => {
	const { deployment } = await import('./client');
	expect(deployment('us2.sumologic.com')).toBe('us2');
	expect(await receive('account.getOwner', 42)).toBe(42);
});
it('removes write-only credentials on archive destinations', async () => {
	const id = 'dataarchiving.getDataArchivingDestination';
	const authConfig = {
		accessKeySecret: key,
		password: key,
		token: key,
		accessKeyId: 'id',
	};
	const result = await receive(id, {
		...(fixture(id).response as object),
		authConfig,
	});
	expect(result).toMatchObject({ authConfig: { accessKeyId: 'id' } });
	expect(JSON.stringify(result)).not.toContain(key);
});
it('does not treat a proxy error as a report', async () => {
	const c = cases.find((c) => c.reply === 'binary')!;
	mock.mockResolvedValueOnce(new Response('<html>login</html>'));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('names the invalid schedule field', async () => {
	await expect(
		call('logSearches.updateLogSearch', {
			id: 'id',
			body: { name: 'x', schedule: true },
		}),
	).rejects.toThrow('body.schedule');
});
