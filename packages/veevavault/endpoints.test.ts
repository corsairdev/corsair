import { generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { veevavaultOperations } from './endpoints/manifest';
import type { VeevaVaultOperationId } from './endpoints/operation-types';
import { createVeevaVaultOperation } from './endpoints/operations';
import type { VeevaVaultContext } from './index';
import { veevavault } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const options = {
	domain: 'mock-vault.veevavault.com',
	key: 'mock-vault-token',
};
const origin = `https://${options.domain}`;
const kek = '0123456789abcdef0123456789abcdef';
const download = 'Fixture file data';
afterEach(() => jest.restoreAllMocks());

it.each(veevavaultOperations)(
	'sends the documented method and payload for $id',
	async (operation) => {
		const mock = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
			operation.response === 'file'
				? new Response(download, {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: Response.json({ responseStatus: 'SUCCESS', data: [] }),
		);
		const args = docs.apiExamples[operation.id]?.args;
		expect(args).toBeDefined();
		const ctx = {
			key: JSON.stringify({ domain: options.domain, token: options.key }),
			options,
		} as VeevaVaultContext;
		const endpoint = createVeevaVaultOperation(
			operation.id as VeevaVaultOperationId,
		);
		expect(await endpoint(ctx, args as never)).toBeDefined();
		expect(mock).toHaveBeenCalledTimes(1);
		const [target, init] = mock.mock.calls[0] ?? [];
		const url = new URL(String(target));
		const path =
			operation.id === 'query.getPage'
				? String(args?.page)
				: operation.path.replace(/\{(\w+)\}/g, (_, name: string) =>
						encodeURIComponent(String(args?.[name])),
					);
		expect(url.origin).toBe(origin);
		expect(url.pathname).toBe(path);
		expect(init?.method).toBe(operation.method);
		expect(init?.redirect).toBe('manual');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${options.key}`,
		);
		if (operation.request === 'json')
			expect(JSON.parse(String(init?.body))).toEqual(args?.records);
		if (operation.request === 'form' || operation.request === 'multipart') {
			const body = init?.body as FormData | URLSearchParams;
			const fields = operation.input.properties as Record<
				string,
				Record<string, unknown>
			>;
			for (const [name, value] of Object.entries(args ?? {})) {
				if (fields[name]?.['x-corsair-in'] !== 'body') continue;
				if (name === 'file') {
					const part = body.get(name) as File;
					expect(part.name).toBe('agenda.txt');
					expect(await part.text()).toBe('Planning notes\n');
				} else if (name === 'fields' && value && typeof value === 'object') {
					for (const [key, field] of Object.entries(value))
						expect(body.get(key)).toBe(String(field));
				} else expect(body.get(name)).toBe(String(value));
			}
		}
	},
);

it('treats a Vault failure envelope as an error and returns the job polling interval', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				responseStatus: 'FAILURE',
				errors: [
					{ type: 'API_LIMIT_EXCEEDED', message: 'A private Vault value' },
				],
			},
			{
				headers: {
					'X-VaultAPI-ExecutionId': 'mock-exec',
					'X-VaultAPI-BurstLimitRemaining': '1',
				},
			},
		),
	);
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	await expect(
		corsair.veevavault.api.jobs.get({ job_id: 42 }),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 10000,
		message: 'Veeva Vault 429: API_LIMIT_EXCEEDED',
		body: { executionId: 'mock-exec', type: 'API_LIMIT_EXCEEDED' },
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('blocks a foreign pagination URL and duplicate record deletion identifiers', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	await expect(
		corsair.veevavault.api.query.getPage({
			page: 'https://outside.example/api/v26.3/query/malicious',
		}),
	).rejects.toThrow('connected Vault');
	await expect(
		corsair.veevavault.api.records.delete({
			object_name: 'product__v',
			records: [{ id: 'one' }, { id: 'one' }],
		}),
	).rejects.toThrow('unique, nonempty identifier');
	expect(mock).not.toHaveBeenCalled();
});

it('keeps stored token and domain paired and falls back to the complete default pair', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'veevavault', 'default');
		const corsair = createCorsair({
			plugins: [veevavault(options)],
			database: db.db,
			kek,
		});
		const keys = corsair.veevavault.keys;
		await keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ responseStatus: 'SUCCESS' }),
			);
		await corsair.veevavault.api.account.listVersions({});
		expect(String(mock.mock.calls[0]?.[0])).toBe(`${origin}/api/`);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe(`Bearer ${options.key}`);
		await keys.set_vault_domain('other-vault.veevavault.com');
		await expect(
			corsair.veevavault.api.account.listVersions({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mock).toHaveBeenCalledTimes(1);
		await keys.set_api_key('mock-stored-token');
		await corsair.veevavault.api.account.listVersions({});
		expect(String(mock.mock.calls[1]?.[0])).toBe(
			'https://other-vault.veevavault.com/api/',
		);
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer mock-stored-token');
	} finally {
		db.cleanup();
	}
});

it('checks failure status even when the error details are malformed', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ responseStatus: 'FAILURE', errors: null }),
		);
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	await expect(
		corsair.veevavault.api.documents.get({ doc_id: 42 }),
	).rejects.toMatchObject({
		status: 400,
	});
});

it('rejects a missing JSON read and flags an unrecognized accepted write', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('', { status: 200 }))
		.mockResolvedValueOnce(new Response('not JSON', { status: 200 }));
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	await expect(
		corsair.veevavault.api.documents.get({ doc_id: 42 }),
	).rejects.toThrow('invalid response');
	await expect(
		corsair.veevavault.api.documents.delete({ doc_id: 42 }),
	).resolves.toEqual({
		success: true,
		status: 200,
		responseUnrecognized: true,
	});
});

it('validates merged CrossLink fields and sends an unclassified upload with no name', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ responseStatus: 'SUCCESS', id: 42 }),
		);
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	const file = new File(['Planning notes'], 'agenda.txt');
	await expect(
		corsair.veevavault.api.documents.create({
			name__v: 'Agenda',
			type__v: 'document__c',
			lifecycle__v: 'draft__c',
			file,
			fields: { source_document_id__v: 42, source_vault_id__v: 19 },
		}),
	).rejects.toThrow('Choose a file, a template, or a linked source');
	expect(mock).not.toHaveBeenCalled();
	await corsair.veevavault.api.documents.create({
		type__v: 'undefined__v',
		lifecycle__v: 'unclassified__v',
		file,
	});
	const form = mock.mock.calls[0]?.[1]?.body as FormData;
	expect(form.get('name__v')).toBeNull();
	expect(form.get('file')).toHaveProperty('name', 'agenda.txt');
});

it('returns the content of supported downloads above the default inline size', async () => {
	const size = 1024 * 1024;
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array(size), {
			headers: { 'Content-Type': 'application/octet-stream' },
		}),
	);
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	const file = await corsair.veevavault.api.documents.download({ doc_id: 42 });
	expect(Buffer.from(file.contentBase64 ?? '', 'base64')).toHaveLength(size);
});

it('passes a UTC timestamp and zero limit in the deleted records query', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ responseStatus: 'SUCCESS', data: [] }),
		);
	const corsair = createCorsair({ plugins: [veevavault(options)] });
	const start = '2026-12-11T10:00:00Z';
	await corsair.veevavault.api.records.listDeleted({
		object_name: 'product__v',
		start_date: start,
		limit: 0,
	});
	const url = new URL(String(mock.mock.calls[0]?.[0]));
	expect(url.searchParams.get('start_date')).toBe(start);
	expect(url.searchParams.get('limit')).toBe('0');
});

it('rejects an empty token and strips Vault tokens from query results', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			responseStatus: 'SUCCESS',
			data: [{ name__v: 'Agenda', token__sys: 'mock-secret' }],
		}),
	);
	const invalid = createCorsair({
		plugins: [veevavault({ ...options, key: ' ' })],
	});
	await expect(
		invalid.veevavault.api.account.listVersions({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(mock).not.toHaveBeenCalled();
	const valid = createCorsair({ plugins: [veevavault(options)] });
	await expect(
		valid.veevavault.api.query.run({ q: 'SELECT id FROM documents' }),
	).resolves.toEqual({
		responseStatus: 'SUCCESS',
		data: [{ name__v: 'Agenda' }],
	});
});

it('verifies a token-free Spark delivery using the registered Vault and callback URL', async () => {
	const callbackUrl = 'https://example.com/spark?tenantId=default';
	const hooks = { before: jest.fn(), after: jest.fn() };
	const { publicKey, privateKey } = generateKeyPairSync('rsa', {
		modulusLength: 2048,
	});
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(publicKey.export({ type: 'spki', format: 'pem' })),
		);
	const corsair = createCorsair({
		plugins: [
			veevavault({
				...options,
				callbackUrl,
				webhookHooks: { events: { sparkMessage: hooks } },
			}),
		],
	});
	const body = JSON.stringify(
		{
			vault_host_name: options.domain,
			queue_name: 'record_updates__c',
			message_id: 'test-message',
			message: {
				items: ['V01000000000001'],
				attributes: { object: 'product__v' },
			},
		},
		null,
		2,
	);
	const before = new Date(Date.now() - 3_000).toISOString();
	const after = new Date(Date.now() + 60_000).toISOString();
	const signedHeaders = {
		'x-vaultapisignature-certificateid': '00001',
		'x-vaultapisignature-requestnotafter': after,
		'x-vaultapisignature-requestnotbefore': before,
		'x-vaultapisignature-requesttype': 'spark_message',
		'x-vaultapisignature-url': callbackUrl,
	};
	const canonical = Object.entries(signedHeaders)
		.map(([key, value]) => `${key}:${value}\n`)
		.join('');
	const signature = sign(
		'RSA-SHA256',
		Buffer.from(`${canonical}${body}\n${callbackUrl}`),
		privateKey,
	).toString('base64');
	const headers = { ...signedHeaders, 'X-VaultAPI-SignatureV2': signature };
	await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject({
		action: 'events.sparkMessage',
		response: { success: true },
	});
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v26.3/services/certificate/00001`,
	);
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	mock.mockResolvedValueOnce(
		new Response(publicKey.export({ type: 'spki', format: 'pem' })),
	);
	await expect(
		processWebhook(corsair, headers, body + '\n'),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(hooks.after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'veevavault',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.sparkMessage',
		response: { success: true },
	});
	const withSecret = body.replace(
		'"object": "product__v"',
		'"authorization": "mock-session-credential"',
	);
	await expect(
		processWebhook(corsair, headers, withSecret),
	).resolves.toMatchObject({ body: null });
	expect(hooks.after).toHaveBeenCalledTimes(2);
	expect(hooks.before).not.toHaveBeenCalled();
});
