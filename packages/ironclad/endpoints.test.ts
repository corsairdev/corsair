import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { validateIroncladOrigin } from './client';
import { ironcladEndpointsNested } from './endpoints/catalog';
import { ironcladOperations } from './endpoints/manifest';
import type { IroncladContext } from './index';
import { ironclad } from './index';

const token = 'ironclad-mock-access-token';
const id = '611fbd699f4a33b41d9f8295';
const region = 'https://eu1.ironcladapp.com';
const api = createCorsair({
	plugins: [ironclad({ key: token, apiOrigin: region })],
}).ironclad.api;
const pdf = Buffer.from('%PDF-1.4\n%%EOF\n');

function reply(value: unknown, status = 200) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(value === undefined ? null : JSON.stringify(value), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);
}

it('uses the regional CLM base URL, page options and as-user header', async () => {
	const request = reply({ page: 1, pageSize: 20, count: 21, list: [{ id }] });
	await expect(
		api.workflows.list({
			page: 1,
			pageSize: 20,
			asUserEmail: 'reviewer@example.com',
		}),
	).resolves.toMatchObject({ list: [{ id }], page: 1, count: 21 });
	const [target, init] = request.mock.calls[0] ?? [];
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(`${region}/public/api/v1/workflows`);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		pageSize: '20',
	});
	expect(new Headers(init?.headers).get('x-as-user-email')).toBe(
		'reviewer@example.com',
	);
	expect(new Headers(init?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
});

it('sends a record attachment as multipart bytes', async () => {
	const outgoing = reply({});
	await api.recordAttachments.create({
		id,
		key: 'signedCopy',
		attachment: {
			base64: pdf.toString('base64'),
			filename: 'agreement.pdf',
			contentType: 'application/pdf',
		},
		metadata: { filename: 'agreement.pdf' },
	});
	const [target, request] = outgoing.mock.calls[0] ?? [];
	expect(target).toBe(
		`${region}/public/api/v1/records/${id}/attachments/signedCopy`,
	);
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).has('Content-Type')).toBe(false);
	const form = request?.body as FormData;
	expect(form.get('metadata')).toBe(
		JSON.stringify({ filename: 'agreement.pdf' }),
	);
	const attachment = form.get('attachment') as File;
	expect(attachment.name).toBe('agreement.pdf');
	expect(Buffer.from(await attachment.arrayBuffer())).toEqual(pdf);
});

it('returns the document bytes directly from the authenticated workflow resource', async () => {
	const outgoing = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array(pdf), {
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	await expect(
		api.workflowDocuments.download({ id, key: 'agreement' }),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		contentBase64: pdf.toString('base64'),
		byteLength: pdf.length,
	});
	expect(outgoing).toHaveBeenCalledWith(
		`${region}/public/api/v1/workflows/${id}/document/agreement/download`,
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
});

it('returns the public webhook verification key as text', async () => {
	const key =
		'-----BEGIN PUBLIC KEY-----\nPEM-FILE\n-----END PUBLIC KEY-----\n';
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(key, { headers: { 'content-type': 'text/plain' } }),
		);
	await expect(api.webhookSubscriptions.getVerificationKey({})).resolves.toBe(
		key,
	);
	const [target, init] = request.mock.calls[0] ?? [];
	expect(target).toBe(`${region}/public/api/v1/webhooks/verification-key`);
	expect(new Headers(init?.headers).get('accept')).toBe('text/plain');
});

it.each(['', '  ', '!'])(
	'keeps the vendor error reason when search is %j',
	async (search) => {
		reply({ message: 'The supplied pagination parameters are invalid.' }, 400);
		const result = await api.workflows
			.list({ search })
			.catch((error: unknown) => error);
		expect(result).toBeInstanceOf(ApiError);
		expect((result as ApiError).message).toContain(
			'The supplied pagination parameters are invalid.',
		);
	},
);

it('rejects an unexpected origin and conflicting as-user headers before fetch', async () => {
	for (const dangerous of [
		'http://ironcladapp.com',
		'https://ironcladapp.com.invalid',
		'https://ironcladapp.com@external.example',
	]) {
		expect(() => validateIroncladOrigin(dangerous)).toThrow(
			/Ironclad HTTPS origin/,
		);
	}
	await expect(
		api.workflows.list({ asUserEmail: 'reviewer@example.com', asUserId: id }),
	).rejects.toThrow(/either asUserEmail or asUserId/);
});

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = { key: token, options: {}, endpoints: {} } as IroncladContext;
type Endpoint = (
	ctx: IroncladContext,
	args: Record<string, unknown>,
) => Promise<unknown>;
function find(id: string): Endpoint {
	let node: unknown = ironcladEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error(`Missing operation ${id}`);
	return node as Endpoint;
}

it.each(
	ironcladOperations.map((operation) => [operation.id, operation] as const),
)('uses the documented route and auth for %s', async (id, definition) => {
	const body =
		definition.response === 'file'
			? new Uint8Array(pdf)
			: definition.response === 'empty'
				? null
				: definition.response === 'text'
					? 'PEM-FILE'
					: id === 'entityRelationshipTypes.list' ||
							id === 'obligationTypes.list'
						? '[]'
						: '{}';
	const contentType =
		definition.response === 'file'
			? (definition.fileTypes?.[0] ?? 'application/octet-stream')
			: definition.response === 'text'
				? 'text/plain'
				: 'application/json';
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body, {
			status: body === null ? 204 : 200,
			headers: { 'content-type': contentType },
		}),
	);
	const args = docs.apiExamples[id]?.args ?? {};
	await find(id)(ctx, args);
	const [target, request] = sent.mock.calls[0] ?? [];
	const url = new URL(String(target));
	const path = definition.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeURIComponent(String(args[name])),
	);
	expect(url.origin + url.pathname).toBe('https://ironcladapp.com' + path);
	expect(request?.method).toBe(definition.method);
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
});

it('resolves the stored credential and regional origin independently', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { ironclad } = await import('./index');
	const testDb = createTestDatabase();
	let overrideKey = false;
	try {
		await createIntegrationAndAccount(testDb.db, 'ironclad', 'default');
		const corsair = createCorsair({
			plugins: [
				ironclad({
					apiOrigin: 'https://eu1.ironcladapp.com',
					key: 'mock-options-credential',
					hooks: {
						workflows: {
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
			new Response(JSON.stringify({ list: [] }), {
				headers: { 'content-type': 'application/json' },
			});
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.ironclad.api.workflows.list({});
		const keys = corsair.ironclad.keys;
		await keys.issue_new_dek();
		await keys.set_api_key('mock-stored-credential');
		await corsair.ironclad.api.workflows.list({});
		await keys.set_api_origin('https://other.ironcladapp.com');
		await corsair.ironclad.api.workflows.list({});
		overrideKey = true;
		await corsair.ironclad.api.workflows.list({});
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
			'https://eu1.ironcladapp.com',
			'https://eu1.ironcladapp.com',
			'https://other.ironcladapp.com',
			'https://other.ironcladapp.com',
		]);
	} finally {
		testDb.cleanup();
	}
});

it('reads the API origin from a key manager without a database', async () => {
	const request = reply({ page: 0, pageSize: 20, count: 0, list: [] });
	// The fixture supplies only the two getters a storage-free check can use,
	// so it cannot satisfy the full key manager type.
	const keys = {
		get_api_key: async () => token,
		get_api_origin: async () => region,
	} as unknown as IroncladContext['keys'];
	await find('records.list')({ ...ctx, tenantId: 'check', keys }, {});
	expect(new URL(String(request.mock.calls[0]?.[0])).origin).toBe(region);
});
