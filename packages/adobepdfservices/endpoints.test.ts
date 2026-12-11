import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ADOBEPDFSERVICES_API_BASE } from './client';
import { adobepdfservicesOperations } from './endpoints/manifest';
import type { AdobePdfServicesOperationId } from './endpoints/operation-types';
import { createAdobePdfServicesOperation } from './endpoints/operations';
import type { AdobePdfServicesContext } from './index';
import { adobepdfservices } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const options = { clientId: 'mock-client', key: 'mock-client-secret' };
const asset = 'urn:aaid:AS:UE1:00000000-0000-4000-8000-000000000021';
const id = '00000000-0000-4000-8000-000000000034';
const document = Buffer.from(
	(docs.apiExamples['assets.upload']?.args.file as { base64: string }).base64,
	'base64',
).toString('ascii');
const storage =
	'https://dcplatformstorageservice-prod-us-east-1.s3-accelerate.amazonaws.com/document?X-Amz-Signature=mock-signature';
const kek = '0123456789abcdef0123456789abcdef';
afterEach(() => jest.restoreAllMocks());

function fakeAdobe(
	assetData: ConstructorParameters<typeof Response>[0] = document,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const url = new URL(String(input));
			if (url.pathname === '/token') {
				return Response.json({
					access_token: 'mock-adobe-token',
					expires_in: '3600',
				});
			}
			if (url.hostname.endsWith('.amazonaws.com')) {
				if (init?.method === 'PUT') return new Response(null, { status: 200 });
				return new Response(assetData, {
					headers: { 'Content-Type': 'application/pdf' },
				});
			}
			if (url.pathname.startsWith('/operation/') && init?.method === 'POST') {
				return new Response(null, {
					status: 201,
					headers: { location: `${url.origin}${url.pathname}/${id}/status` },
				});
			}
			if (url.pathname.endsWith('/status'))
				return Response.json({ status: 'in progress' });
			if (init?.method === 'DELETE') return new Response(null, { status: 204 });
			if (init?.method === 'POST')
				return Response.json({ assetID: asset, uploadUri: storage });
			return Response.json({
				downloadUri: storage,
				type: 'application/pdf',
				size:
					assetData instanceof Uint8Array
						? assetData.byteLength
						: document.length,
			});
		});
}

it.each(adobepdfservicesOperations)(
	'sends $id to its documented method and route',
	async (operation) => {
		const mock = fakeAdobe();
		const args = docs.apiExamples[operation.id]?.args;
		expect(args).toBeDefined();
		const context = {
			options: {},
			key: JSON.stringify({
				clientId: options.clientId,
				clientSecret: options.key,
				region: 'ue1',
			}),
		} as AdobePdfServicesContext;
		const output = await createAdobePdfServicesOperation(
			operation.id as AdobePdfServicesOperationId,
		)(context, args as never);
		expect(output).toBeDefined();
		const url = new URL(String(mock.mock.calls[1]?.[0]));
		const request = mock.mock.calls[1]?.[1];
		const route = operation.path
			.replace(/\{(\w+)\}/g, (_, name: string) =>
				encodeURIComponent(String(args?.[name])),
			)
			.replace(/\/download$/, '');
		expect(url.origin).toBe(ADOBEPDFSERVICES_API_BASE);
		expect(url.pathname).toBe(route);
		expect(request?.method).toBe(operation.method);
		expect(request?.redirect).toBe('manual');
		expect(new Headers(request?.headers).get('X-API-Key')).toBe(
			options.clientId,
		);
		expect(new Headers(request?.headers).get('Authorization')).toBe(
			'Bearer mock-adobe-token',
		);
		if (operation.id.endsWith('.submit')) {
			expect(JSON.parse(String(request?.body))).toEqual(args?.job);
			expect(output).toEqual({ jobID: id, status: 201 });
		}
		if (
			operation.id === 'assets.download' ||
			operation.id === 'assets.upload'
		) {
			const storeRequest = mock.mock.calls[2]?.[1];
			expect(String(mock.mock.calls[2]?.[0])).toBe(storage);
			expect(new Headers(storeRequest?.headers).get('X-API-Key')).toBeNull();
			expect(
				new Headers(storeRequest?.headers).get('Authorization'),
			).toBeNull();
			if (operation.id === 'assets.upload') {
				expect(await (storeRequest?.body as Blob).text()).toBe(document);
				expect(new Headers(storeRequest?.headers).get('Content-Type')).toBe(
					'application/pdf',
				);
			}
		}
	},
);

it('caches tokens per credentials and region and never follows a foreign job location', async () => {
	const mock = fakeAdobe();
	const corsair = createCorsair({
		plugins: [adobepdfservices({ ...options, region: 'ew1' })],
	});
	await corsair.adobepdfservices.api.compressPdf.submit({
		job: { assetID: asset },
	});
	await corsair.adobepdfservices.api.compressPdf.getStatus({ jobID: id });
	expect(mock.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual(
		['/token', '/operation/compresspdf', `/operation/compresspdf/${id}/status`],
	);
	for (const [url] of mock.mock.calls)
		expect(new URL(String(url)).hostname).toBe('pdf-services-ew1.adobe.io');
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 201,
			headers: {
				Location: `https://outside.example/operation/compresspdf/${id}/status`,
			},
		}),
	);
	await expect(
		corsair.adobepdfservices.api.compressPdf.submit({
			job: { assetID: asset },
		}),
	).resolves.toEqual({ status: 201, responseUnrecognized: true });
	expect(mock).toHaveBeenCalledTimes(4);
});

it('returns the content of a supported large direct SDK download', async () => {
	const size = 1024 * 1024;
	fakeAdobe(new Uint8Array(size));
	const corsair = createCorsair({ plugins: [adobepdfservices(options)] });
	const file = await corsair.adobepdfservices.api.assets.download({
		assetId: asset,
	});
	expect(file.byteLength).toBe(size);
	expect(Buffer.from(file.contentBase64 ?? '', 'base64')).toHaveLength(size);
});

it('counts the HTML inputs that will be serialized', async () => {
	const mock = fakeAdobe();
	const corsair = createCorsair({ plugins: [adobepdfservices(options)] });
	await expect(
		corsair.adobepdfservices.api.htmlToPdf.submit({
			job: { assetID: undefined },
		}),
	).rejects.toThrow('exactly one HTML asset ID or URL');
	expect(mock).not.toHaveBeenCalled();
	await corsair.adobepdfservices.api.htmlToPdf.submit({
		job: { assetID: asset, inputUrl: undefined },
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		assetID: asset,
	});
});

it('rejects a JSON read containing an empty or malformed body', async () => {
	const mock = fakeAdobe();
	const corsair = createCorsair({ plugins: [adobepdfservices(options)] });
	await corsair.adobepdfservices.api.assets.getMetadata({ assetId: asset });
	for (const body of ['', '{"type":']) {
		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		await expect(
			corsair.adobepdfservices.api.assets.getMetadata({ assetId: asset }),
		).rejects.toThrow('response did not match');
	}
});

it('prefers the stored client ID and region and falls back to the default secret independently', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'adobepdfservices', 'default');
		const corsair = createCorsair({
			plugins: [adobepdfservices(options)],
			database: db.db,
			kek,
		});
		const keys = corsair.adobepdfservices.keys;
		await keys.issue_new_dek();
		await keys.set_client_id('mock-stored-id');
		await keys.set_region('ew1');
		const mock = fakeAdobe();
		await corsair.adobepdfservices.api.assets.get({ assetId: asset });
		const [token, call] = mock.mock.calls;
		expect(String(token?.[0])).toBe('https://pdf-services-ew1.adobe.io/token');
		expect(
			new URLSearchParams(String(token?.[1]?.body)).get('client_secret'),
		).toBe(options.key);
		expect(new Headers(call?.[1]?.headers).get('X-API-Key')).toBe(
			'mock-stored-id',
		);
	} finally {
		db.cleanup();
	}
});

it('keeps quota failures and signed URLs out of the retry and error paths', async () => {
	const mock = fakeAdobe();
	const corsair = createCorsair({ plugins: [adobepdfservices(options)] });
	const result = await corsair.adobepdfservices.api.assets.get({
		assetId: asset,
	});
	expect(result).toEqual({ type: 'application/pdf', size: document.length });
	mock.mockResolvedValueOnce(
		Response.json(
			{
				code: 'QUOTA_EXCEEDED',
				message: `Invalid input ${storage}`,
			},
			{ status: 429, headers: { 'Retry-After': '3600' } },
		),
	);
	await expect(
		corsair.adobepdfservices.api.compressPdf.submit({
			job: { assetID: asset },
		}),
	).rejects.toMatchObject({
		message: 'Adobe PDF Services HTTP 429 (QUOTA_EXCEEDED)',
		retryAfter: 3_600_000,
	});
	expect(mock).toHaveBeenCalledTimes(3);
});

it('does not mint a token for empty credentials or send a malformed job', async () => {
	const mock = fakeAdobe();
	const invalid = createCorsair({
		plugins: [adobepdfservices({ ...options, key: ' ' })],
	});
	await expect(
		invalid.adobepdfservices.api.assets.get({ assetId: asset }),
	).rejects.toBeInstanceOf(AuthMissingError);
	const valid = createCorsair({ plugins: [adobepdfservices(options)] });
	await expect(
		valid.adobepdfservices.api.compressPdf.submit({ job: {} } as never),
	).rejects.toThrow(/Invalid input/);
	expect(mock).not.toHaveBeenCalled();
});

it('authenticates job callbacks and acknowledges host-verified retries', async () => {
	const secret = 'mock-callback-secret';
	const hooks = { before: jest.fn(), after: jest.fn() };
	const corsair = createCorsair({
		plugins: [
			adobepdfservices({
				webhookSecret: secret,
				webhookHooks: { events: { jobDone: hooks } },
			}),
		],
	});
	const body = JSON.stringify({
		jobID: id,
		statusResponse: {
			status: 'done',
			asset: { assetID: asset, downloadUri: storage },
		},
	});
	await expect(
		processWebhook(corsair, { 'X-Adobe-Webhook-Secret': secret }, body),
	).resolves.toMatchObject({
		action: 'events.jobDone',
		returnToSender: { ack: 'done' },
	});
	await expect(
		processWebhook(corsair, { 'X-Adobe-Webhook-Secret': 'other' }, body),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	expect(hooks.after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'adobepdfservices',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.jobDone',
		response: { success: true },
	});
	expect(hooks.after).toHaveBeenCalledTimes(2);
	expect(hooks.before).not.toHaveBeenCalled();
});
