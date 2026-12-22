import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { validateAdobeSignOrigin } from './client';
import { adobesignEndpointsNested } from './endpoints/catalog';
import type { AdobeSignOpenApiSchema } from './endpoints/manifest';
import {
	adobesignDefinitions,
	adobesignOperations,
} from './endpoints/manifest';
import type { AdobeSignContext } from './index';
import { adobesign } from './index';

const token = 'mock-adobesign-integration-key';
const region = 'https://api.eu1.adobesign.com';
const api = createCorsair({
	plugins: [adobesign({ key: token, apiOrigin: region })],
}).adobesign.api;
const pdf = Buffer.from('%PDF-1.4\n%%EOF\n');
const page = { page: {}, userAgreementList: [] };
const upload = {
	base64: pdf.toString('base64'),
	filename: 'draft.pdf',
	contentType: 'application/pdf',
};

function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

it('discovers the API shard and sends the page cursor, user and bearer headers there', async () => {
	const discoveredApi = createCorsair({ plugins: [adobesign({ key: token })] })
		.adobesign.api;
	const outgoing = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({
				apiAccessPoint: region + '/',
				webAccessPoint: 'https://secure.eu1.adobesign.com/',
			}),
		)
		.mockResolvedValueOnce(json(page));
	await expect(
		discoveredApi.agreements.list({
			cursor: 'next+page=',
			pageSize: 10,
			apiUser: 'email:reviewer@example.com',
		}),
	).resolves.toEqual(page);

	const [location, request] = outgoing.mock.calls[0] ?? [];
	expect(location).toBe('https://api.adobesign.com/api/rest/v6/baseUris');
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Bearer ${token}`,
	);
	const [target, init] = outgoing.mock.calls[1] ?? [];
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(region + '/api/rest/v6/agreements');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		cursor: 'next+page=',
		pageSize: '10',
	});
	expect(new Headers(init?.headers).get('X-API-USER')).toBe(
		'email:reviewer@example.com',
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		`Bearer ${token}`,
	);
});

it.each([
	'http://api.adobesign.com',
	'https://api.adobesign.com.invalid',
	'https://api.adobesign.com@other.example',
	'https://api.adobesign.com/path',
])(
	'rejects an untrusted origin %s before sending the token there',
	async (origin) => {
		expect(() => validateAdobeSignOrigin(origin)).toThrow(
			/Acrobat Sign HTTPS origin|AdobeSign HTTPS origin/,
		);
		const discovered = createCorsair({ plugins: [adobesign({ key: token })] })
			.adobesign.api;
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(json({ apiAccessPoint: origin }));
		await expect(discovered.agreements.list({})).rejects.toThrow(
			/HTTPS origin/,
		);
		expect(outgoing).toHaveBeenCalledTimes(1);
	},
);

it('uploads Acrobat Sign’s case-sensitive multipart parts with the original file bytes', async () => {
	const outgoing = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ transientDocumentId: 'mock-document' }));
	await expect(
		api.transientDocuments.upload({
			file: upload,
			fileName: 'draft.pdf',
			mimeType: 'application/pdf',
		}),
	).resolves.toEqual({ transientDocumentId: 'mock-document' });
	const [url, init] = outgoing.mock.calls[0] ?? [];
	expect(url).toBe(region + '/api/rest/v6/transientDocuments');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).has('Content-Type')).toBe(false);
	const form = init?.body as FormData;
	expect(form.get('File-Name')).toBe('draft.pdf');
	expect(form.get('Mime-Type')).toBe('application/pdf');
	expect(Buffer.from(await (form.get('File') as File).arrayBuffer())).toEqual(
		pdf,
	);
});

it('returns PDF bytes directly and handles a conditional 304 for the same document', async () => {
	const outgoing = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(new Uint8Array(pdf), {
				headers: { 'content-type': 'application/pdf' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 304 }));
	const args = { agreementId: 'mock-agreement', ifNoneMatch: '"revision-1"' };
	await expect(
		api.agreements.downloadCombinedDocument(args),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		contentBase64: pdf.toString('base64'),
		byteLength: pdf.length,
	});
	await expect(api.agreements.downloadCombinedDocument(args)).resolves.toEqual({
		notModified: true,
		status: 304,
	});
	expect(
		new Headers(outgoing.mock.calls[1]?.[1]?.headers).get('If-None-Match'),
	).toBe('"revision-1"');
});

it('returns the preparation status and retry interval for a scheduled report', async () => {
	const outgoing = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('{}', {
			status: 202,
			headers: { 'Content-Type': 'application/json', 'Retry-After': '23' },
		}),
	);
	await expect(
		api.reports.downloadLatest({ scheduleId: 'mock-schedule' }),
	).resolves.toEqual({
		pending: true,
		status: 202,
		retryAfterMs: 23_000,
	});
	expect(outgoing).toHaveBeenCalledTimes(1);
});

it.each(['', '  ', '?'])(
	'keeps Adobe’s reason when search is %j',
	async (query) => {
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				json({ reason: 'The search criteria are invalid.' }, 400),
			);
		const args = { query, scope: ['AGREEMENT_ASSETS'] };
		const error = await api.search
			.resources(args)
			.catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'The search criteria are invalid.',
		);
		expect(JSON.parse(String(outgoing.mock.calls[0]?.[1]?.body))).toEqual(args);
	},
);

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = {
	key: token,
	options: { apiOrigin: region },
	endpoints: {},
} as AdobeSignContext;
type Endpoint = (
	ctx: AdobeSignContext,
	args: Record<string, unknown>,
) => Promise<unknown>;

function find(id: string): Endpoint {
	let node: unknown = adobesignEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error(`Missing operation ${id}`);
	return node as Endpoint;
}

function fixture(schema: AdobeSignOpenApiSchema = {}): unknown {
	if (typeof schema.$ref === 'string')
		return fixture(adobesignDefinitions[schema.$ref]);
	if (Array.isArray(schema.enum)) return schema.enum[0];
	switch (schema.type) {
		case 'array':
			return [];
		case 'boolean':
			return false;
		case 'number':
		case 'integer':
			return 1;
		case 'string':
			if (schema.format === 'date') return '2026-09-20';
			if (schema.format === 'date-time') return '2026-09-20T12:00:00Z';
			if (schema.format === 'uri') return 'https://example.com';
			if (schema.format === 'email') return 'reviewer@example.com';
			return 'mock-value';
		default: {
			const props = schema.properties as
				| Record<string, AdobeSignOpenApiSchema>
				| undefined;
			return Object.fromEntries(
				((schema.required as string[] | undefined) ?? []).map((key) => [
					key,
					fixture(props?.[key]),
				]),
			);
		}
	}
}

it.each(
	adobesignOperations.map((operation) => [operation.id, operation] as const),
)('uses the documented authenticated route for %s', async (id, definition) => {
	const outgoing = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		definition.response === 'file'
			? new Response(new Uint8Array(pdf), {
					headers: { 'content-type': 'application/octet-stream' },
				})
			: definition.response === 'empty'
				? new Response(null, { status: 204 })
				: json(fixture(definition.output)),
	);
	const args = docs.apiExamples[id]?.args ?? {};
	await find(id)(ctx, args);
	const [target, request] = outgoing.mock.calls[0] ?? [];
	const url = new URL(String(target));
	const path = definition.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeURIComponent(String(args[name])),
	);
	expect(url.origin + url.pathname).toBe(region + path);
	expect(request?.method).toBe(definition.method);
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
	expect(request?.redirect).toBe('manual');
});

it('reports empty successful read and write responses with their actual status', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.agreements.list({})).resolves.toEqual({
		success: true,
		status: 200,
	});
	await expect(
		api.transientDocuments.upload({ file: upload }),
	).resolves.toEqual({ success: true, status: 204 });
});

it('reports an unexpected successful write after removing credentials from its body', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			{
				accessCode: 'mock-signing-code',
				transientDocumentId: true,
				queued: true,
			},
			201,
		),
	);
	await expect(
		api.transientDocuments.upload({ file: upload }),
	).resolves.toEqual({
		success: true,
		status: 201,
		body: { transientDocumentId: true, queued: true },
	});
});

it('resolves the stored credential and regional origin independently', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { adobesign } = await import('./index');
	const testDb = createTestDatabase();
	let overrideKey = false;
	try {
		await createIntegrationAndAccount(testDb.db, 'adobesign', 'default');
		const corsair = createCorsair({
			plugins: [
				adobesign({
					apiOrigin: 'https://api.na1.adobesign.com',
					key: 'mock-options-credential',
					hooks: {
						agreements: {
							list: {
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
			new Response(JSON.stringify({ page: {}, userAgreementList: [] }), {
				headers: { 'content-type': 'application/json' },
			});
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.adobesign.api.agreements.list({});
		const keys = corsair.adobesign.keys;
		await keys.issue_new_dek();
		await keys.set_api_key('mock-stored-credential');
		await corsair.adobesign.api.agreements.list({});
		await keys.set_api_origin('https://api.eu1.adobesign.com');
		await corsair.adobesign.api.agreements.list({});
		overrideKey = true;
		await corsair.adobesign.api.agreements.list({});
		const expected = (kind: 'options' | 'stored' | 'hook') =>
			'Bearer mock-' + kind + '-credential';
		expect(
			outgoing.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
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
			'https://api.na1.adobesign.com',
			'https://api.na1.adobesign.com',
			'https://api.eu1.adobesign.com',
			'https://api.eu1.adobesign.com',
		]);
	} finally {
		testDb.cleanup();
	}
});

it('sends an Adobe Sign locale and a scheduled reminder timestamp as documented', async () => {
	const client = createCorsair({
		plugins: [
			adobesign({
				key: 'mock-key',
				apiOrigin: 'https://api.eu1.adobesign.com',
			}),
		],
	}).adobesign.api;
	const call = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json('fr_FR'))
		.mockResolvedValueOnce(json({ id: 'reminder-1' }));
	await client.users.updateLocale({ userId: 'user-1', locale: 'fr_FR' });
	const nextSentDate = '2027-01-15T18:46:19Z';
	const reminder = {
		nextSentDate,
		status: 'ACTIVE' as const,
		recipientParticipantIds: ['participant-1'],
	};
	await client.agreements.createReminders({
		agreementId: 'agreement-1',
		...reminder,
	});
	expect(JSON.parse(String(call.mock.calls[0]?.[1]?.body))).toEqual({
		locale: 'fr_FR',
	});
	expect(JSON.parse(String(call.mock.calls[1]?.[1]?.body))).toEqual(reminder);
});

it('negotiates JSON form data and keeps other document downloads strict', async () => {
	const client = createCorsair({
		plugins: [
			adobesign({
				key: 'mock-key',
				apiOrigin: 'https://api.eu1.adobesign.com',
			}),
		],
	}).adobesign.api;
	const sent = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ sample: 'value' }))
		.mockResolvedValueOnce(json({ message: 'unexpected' }))
		.mockResolvedValueOnce(new Response(null));
	const args = { agreementId: 'agreement-1' };
	await expect(client.agreements.downloadFormData(args)).resolves.toMatchObject(
		{
			contentType: 'application/json',
			filename: expect.stringMatching(/\.json$/),
		},
	);
	expect(new Headers(sent.mock.calls[0]?.[1]?.headers).get('accept')).toBe(
		'application/json, text/csv',
	);
	await expect(
		client.agreements.downloadCombinedDocument(args),
	).rejects.toThrow(/unexpected document content type/);
	await expect(
		client.agreements.downloadCombinedDocument(args),
	).rejects.toThrow(/without a file/);
});

it('reads the API origin from a key manager without a database', async () => {
	const outgoing = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json(page));
	// The fixture supplies only the two getters a storage-free check can use,
	// so it cannot satisfy the full key manager type.
	const keys = {
		get_api_key: async () => token,
		get_api_origin: async () => region,
	} as unknown as AdobeSignContext['keys'];
	const stored = { ...ctx, options: {}, tenantId: 'check', keys };
	await find('users.list')(stored, {});
	expect(outgoing).toHaveBeenCalledTimes(1);
	expect(new URL(String(outgoing.mock.calls[0]?.[0])).origin).toBe(region);
});
