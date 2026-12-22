import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { validatePendoOrigin } from './client';
import { pendoEndpointsNested } from './endpoints/catalog';
import type { PendoOpenApiSchema } from './endpoints/manifest';
import { pendoOperations } from './endpoints/manifest';
import type { PendoContext } from './index';
import { pendo } from './index';

const key = 'mock-pendo-integration-key';
const eventsKey = 'mock-pendo-track-event-secret';
const region = 'https://app.eu.pendo.io';
const api = createCorsair({
	plugins: [pendo({ key, apiOrigin: region, trackEventSecret: eventsKey })],
}).pendo.api;

function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

it('sends a comma-separated resource selection and public app header to the selected region', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json([{ id: 'mock-page' }]));
	await expect(
		api.pages.list({
			id: ['first', 'second'],
			appId: 10,
			applicationApiKey: 'mock-app-selector',
		}),
	).resolves.toEqual([{ id: 'mock-page' }]);
	const [target, init] = sent.mock.calls[0] ?? [];
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(region + '/api/v1/page');
	expect(url.searchParams.getAll('id')).toEqual(['first,second']);
	expect(url.searchParams.get('appId')).toBe('10');
	expect(new Headers(init?.headers).get('X-Pendo-Application-Api-Key')).toBe(
		'mock-app-selector',
	);
	expect(new Headers(init?.headers).get('x-pendo-integration-key')).toBe(key);
});

it('uses the Track Event Shared Secret only on the matching regional ingestion origin', async () => {
	const event = {
		type: 'track' as const,
		event: 'Registration',
		visitorId: 'mock-visitor',
		timestamp: 1789905600000,
	};
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(api.events.track(event)).resolves.toEqual({
		success: true,
		status: 200,
	});
	const [target, init] = sent.mock.calls[0] ?? [];
	expect(target).toBe('https://data.eu.pendo.io/data/track');
	expect(new Headers(init?.headers).get('x-pendo-integration-key')).toBe(
		eventsKey,
	);
	expect(JSON.parse(String(init?.body))).toEqual(event);
	expect(init?.redirect).toBe('manual');
});

it('does not send the integration credential to the ingestion host if the separate key is missing', async () => {
	const outgoing = jest.spyOn(globalThis, 'fetch');
	const noTrack = createCorsair({ plugins: [pendo({ key })] }).pendo.api;
	await expect(
		noTrack.events.track({
			type: 'track',
			event: 'Registration',
			visitorId: 'mock-visitor',
			timestamp: 1789905600000,
		}),
	).rejects.toThrow(/Track Event Shared Secret/);
	expect(outgoing).not.toHaveBeenCalled();
});

it('posts a bare JSON metadata array, retaining a false or empty custom field value', async () => {
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ total: 1, failed: 0 }));
	const entries = [
		{ visitorId: 'mock-visitor', values: { optIn: false, label: '' } },
	];
	await api.metadata.setValues({
		kind: 'visitor',
		group: 'custom',
		create: true,
		entries,
	});
	const [target, init] = sent.mock.calls[0] ?? [];
	expect(target).toBe(
		region + '/api/v1/metadata/visitor/custom/value?create=true',
	);
	expect(JSON.parse(String(init?.body))).toEqual(entries);
});

it('routes encoded visitor IDs and preserves the documented starttime query spelling', async () => {
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json([]));
	await api.visitors.getHistory({
		visitorId: 'b64_dmlzaXRvcg',
		base64Encoded: true,
		startTime: 1789905600000,
	});
	const [target, init] = sent.mock.calls[0] ?? [];
	expect(target).toBe(
		region + '/api/v1/visitor/b64_dmlzaXRvcg/history?starttime=1789905600000',
	);
	expect(new Headers(init?.headers).get('x-pendo-base64-encoded-params')).toBe(
		'true',
	);
});

it('sends and receives XLIFF XML without JSON encoding', async () => {
	const xliff = '<xliff version="1.2"><file original="mock-guide"/></xliff>';
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(xliff, {
			status: 207,
			headers: { 'content-type': 'application/xml' },
		}),
	);
	await expect(
		api.guideTranslations.importXliff({ xliff }),
	).resolves.toMatchObject({
		contentType: 'application/xml',
		text: xliff,
	});
	const [target, init] = sent.mock.calls[0] ?? [];
	expect(target).toBe(region + '/api/v1/guide/localization/import');
	expect(init?.body).toBe(xliff);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/xml; charset=UTF-8',
	);
});

it.each(['', '  ', '?'])(
	'keeps the vendor error when guide segment ID is %j',
	async (segmentId) => {
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({ message: 'This guide cannot change segments.' }, 400),
			);
		const error = await api.guides
			.updateSegment({ guideId: 'mock-guide', segmentId })
			.catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'This guide cannot change segments.',
		);
		expect(JSON.parse(String(sent.mock.calls[0]?.[1]?.body))).toEqual({
			segmentId,
		});
	},
);

it('refuses an empty deletion target, unknown update keys and mismatched bulk metadata IDs', async () => {
	const outgoing = jest.spyOn(globalThis, 'fetch');
	await expect(api.privacy.deleteVisitors({ visitors: [] })).rejects.toThrow(
		/Invalid input/,
	);
	await expect(
		api.guides.updateSegment({
			guideId: 'mock-guide',
			segmentId: 'mock-segment',
			typo: true,
		} as never),
	).rejects.toThrow(/unknown field/);
	await expect(
		api.metadata.setValues({
			kind: 'visitor',
			group: 'custom',
			entries: [{ accountId: 'mock-account', values: {} }],
		}),
	).rejects.toThrow(/ID field/);
	expect(outgoing).not.toHaveBeenCalled();
});

it('masks unexpected write response credentials and reports empty successful reads', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ token: 'mock-credential', valid: false, id: 42 }, 201),
		)
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(
		api.feedback.create({
			title: 'Export request',
			accountId: 'mock-account',
			appIds: [1],
			importance: 1,
		}),
	).resolves.toEqual({
		success: true,
		status: 201,
		body: { valid: false, id: 42 },
	});
	await expect(api.pages.list({})).resolves.toEqual({
		success: true,
		status: 200,
	});
});

it.each([
	'https://app.pendo.io.external.example',
	'https://app.pendo.io@external.example',
	'http://app.pendo.io',
])('refuses an invalid API origin %s', (value) =>
	expect(() => validatePendoOrigin(value)).toThrow(/Pendo HTTPS API origin/),
);

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = {
	key,
	options: { apiOrigin: region, trackEventSecret: eventsKey },
	endpoints: {},
} as PendoContext;
type Endpoint = (
	ctx: PendoContext,
	args: Record<string, unknown>,
) => Promise<unknown>;

function find(id: string): Endpoint {
	let node: unknown = pendoEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error(`Missing operation ${id}`);
	return node as Endpoint;
}

function fixture(schema: PendoOpenApiSchema = {}): unknown {
	const alternatives = schema.oneOf ?? schema.anyOf;
	if (Array.isArray(alternatives))
		return fixture(alternatives[0] as PendoOpenApiSchema);
	switch (schema.type) {
		case 'array':
			return [];
		case 'string':
			return 'mock-value';
		case 'integer':
		case 'number':
			return 1;
		case 'boolean':
			return false;
		default:
			return {};
	}
}

it.each(pendoOperations.map((operation) => [operation.id, operation] as const))(
	'uses the documented authenticated route for %s',
	async (id, definition) => {
		const sample =
			definition.response === 'file'
				? new Response('id\nmock-value', {
						headers: {
							'content-type': definition.fileTypes?.[0] ?? 'text/csv',
						},
					})
				: definition.response === 'empty'
					? new Response(null, { status: 204 })
					: definition.response === 'text'
						? new Response('completed')
						: json(fixture(definition.output));
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(sample);
		const args = docs.apiExamples[id]?.args ?? {};
		await find(id)(ctx, args);
		const [target, request] = outgoing.mock.calls[0] ?? [];
		const url = new URL(String(target));
		const path = definition.path.replace(/\{(\w+)\}/g, (_, name: string) =>
			encodeURIComponent(String(args[name === 'flagname' ? 'flagName' : name])),
		);
		const ingestion = path.startsWith('/data/');
		expect(url.origin + url.pathname).toBe(
			(ingestion ? 'https://data.eu.pendo.io' : region) + path,
		);
		expect(request?.method).toBe(definition.method);
		expect(new Headers(request?.headers).get('x-pendo-integration-key')).toBe(
			ingestion ? eventsKey : key,
		);
		expect(request?.redirect).toBe('manual');
	},
);

it('resolves the stored credential and regional origin independently', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { pendo } = await import('./index');
	const testDb = createTestDatabase();
	let overrideKey = false;
	try {
		await createIntegrationAndAccount(testDb.db, 'pendo', 'default');
		const corsair = createCorsair({
			plugins: [
				pendo({
					apiOrigin: 'https://app.eu.pendo.io',
					key: 'mock-options-credential',
					hooks: {
						integrationKeys: {
							verify: {
								before: (ctx, args) => ({
									ctx: {
										...ctx,
										key: overrideKey ? 'mock-hook-credential' : ctx.key,
									},
									args,
									continue: true,
								}),
							},
						},
					},
				}),
			],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const response = () =>
			new Response(JSON.stringify({ valid: true }), {
				headers: { 'content-type': 'application/json' },
			});
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.pendo.api.integrationKeys.verify({});
		const keys = corsair.pendo.keys;
		await keys.issue_new_dek();
		await keys.set_api_key('mock-stored-credential');
		await corsair.pendo.api.integrationKeys.verify({});
		await keys.set_api_origin('https://app.jpn.pendo.io');
		await corsair.pendo.api.integrationKeys.verify({});
		overrideKey = true;
		await corsair.pendo.api.integrationKeys.verify({});
		const expected = (kind: 'options' | 'stored' | 'hook') =>
			'mock-' + kind + '-credential';
		expect(
			outgoing.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('x-pendo-integration-key'),
			),
		).toEqual([
			expected('options'),
			expected('stored'),
			expected('stored'),
			expected('hook'),
		]);
		expect(
			outgoing.mock.calls.map(([target]) => new URL(String(target)).origin),
		).toEqual([
			'https://app.eu.pendo.io',
			'https://app.eu.pendo.io',
			'https://app.jpn.pendo.io',
			'https://app.jpn.pendo.io',
		]);
	} finally {
		testDb.cleanup();
	}
});

it('falls back to the configured ingestion secret with a database and empty vault', async () => {
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'pendo', 'default');
		const client = createCorsair({
			plugins: [pendo({ key, apiOrigin: region, trackEventSecret: eventsKey })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		const args = {
			type: 'track' as const,
			event: 'Signup',
			visitorId: 'mock-visitor',
			timestamp: 1789905600000,
		};
		await client.pendo.api.events.track(args);
		const keys = client.pendo.keys;
		await keys.issue_new_dek();
		await keys.set_track_event_secret('mock-stored-ingestion-secret');
		await client.pendo.api.events.track(args);
		await keys.set_api_origin('https://app.jpn.pendo.io');
		await client.pendo.api.events.track(args);
		expect(
			sent.mock.calls.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('x-pendo-integration-key'),
			]),
		).toEqual([
			['https://data.eu.pendo.io/data/track', eventsKey],
			['https://data.eu.pendo.io/data/track', 'mock-stored-ingestion-secret'],
			['https://data.jpn.pendo.io/data/track', 'mock-stored-ingestion-secret'],
		]);
	} finally {
		testDb.cleanup();
	}
});

it('sends an object when setting a Pendo metadata value', async () => {
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json({}));
	const value = { plan: 'trial', nested: { quantity: 3 } };
	await api.metadata.setValue({
		kind: 'visitor',
		group: 'custom',
		id: 'visitor-1',
		fieldName: 'details',
		value,
	});
	expect(JSON.parse(String(sent.mock.calls[0]?.[1]?.body))).toEqual(value);
});

it('returns the export status text and content type', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('Complete', {
			headers: { 'Content-Type': 'text/plain' },
		}),
	);
	await expect(
		api.segmentExports.getStatus({ segmentId: 'segment-1', jobId: 'job-1' }),
	).resolves.toEqual({ text: 'Complete', contentType: 'text/plain' });
});

it('uses the documented CSV type when the report omits a header, and requires a file body', async () => {
	const encoded = new TextEncoder().encode('id,name\n1,Sample');
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(encoded))
		.mockResolvedValueOnce(new Response(null))
		.mockResolvedValueOnce(json({ message: 'unexpected' }));
	await expect(
		api.reports.downloadCsv({ reportId: 'report-1' }),
	).resolves.toMatchObject({ contentType: 'text/csv' });
	await expect(
		api.reports.downloadCsv({ reportId: 'report-1' }),
	).rejects.toThrow(/without a file/);
	await expect(
		api.reports.downloadCsv({ reportId: 'report-1' }),
	).rejects.toThrow(/unexpected document content type/);
});

it('reads the API origin from a key manager without a database', async () => {
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json([]));
	// The fixture supplies only the two getters a storage-free check can use,
	// so it cannot satisfy the full key manager type.
	const keys = {
		get_api_key: async () => key,
		get_api_origin: async () => region,
	} as unknown as PendoContext['keys'];
	const stored = { ...ctx, options: {}, tenantId: 'check', keys };
	await find('pages.list')(stored, {});
	expect(new URL(String(sent.mock.calls[0]?.[0])).origin).toBe(region);
});
