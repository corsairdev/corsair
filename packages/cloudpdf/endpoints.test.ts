import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './client';
import { cloudpdf } from './index';
import { smoke } from './smoke';

// A promise can reject with any value. Keep it untyped until the matcher verifies it.
function rejection(reason: unknown) {
	return reason;
}

const key = 'stored+/?&';
const fixture = { message: 'Authorized', organizationName: 'Acme' };
const api = createCorsair({
	plugins: [cloudpdf({ key, permissions: { mode: 'open' } })],
}).cloudpdf.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('X-Authorization')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'cloudpdf');
			const plugin = cloudpdf({ key: 'configured' });
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(fixture));
			const account = client.withTenant('default', {
				accounts: { cloudpdf: 'cloudpdf-account' },
				connectLinks: false,
			}).cloudpdf;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.account.verify({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.account.verify({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('X-Authorization')).toBe(
					'' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([
	undefined,
	{ get_api_key: async () => null },
	{ get_api_key: async () => '' },
])('fails closed on older SDKs and other tenants', async (keys) => {
	const build = createKeyBuilder({ key });
	const scope = { tenantId: 'default', keys };
	for (const ctx of [
		scope,
		{ ...scope, hasExplicitAccount: true },
		{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
	]) {
		await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	}
	await expect(
		build({ ...scope, hasExplicitAccount: false }, 'endpoint'),
	).resolves.toBe(key);
});
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [cloudpdf({ key: secret })] }).cloudpdf
			.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.account.verify({}).catch(rejection);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'40.71281',
			'-74.00602',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('keeps the HTTP reason without echoing provider text', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.account.verify({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.account.verify({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(api.account.verify({})).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(api.account.verify({})).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.files.get({ id: '..', fileId: 'abc' })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.account.verify({}).catch(rejection);
	expect(String(error)).toContain('API response');
	expect(String(error)).not.toContain(key);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(api.account.verify({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = createKeyBuilder({ key });
	await expect(
		build(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			},
			'endpoint',
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('does not replay an ambiguous submission', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.documents.create({
			name: 'sales.pdf',
			tags: ['sales'],
			defaultPermissions: { public: false },
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});

it('limits private upload links to creation responses', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 'item',
			status: 'Completed',
			uploadUrl: 'https://example.org/private',
		}),
	);
	expect(await api.files.get({ id: 'doc', fileId: 'item' })).toEqual({
		id: 'item',
		status: 'Completed',
	});
});

it('requires approval before any destructive request by default', async () => {
	const client = createCorsair({ plugins: [cloudpdf({ key })] }).cloudpdf.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected HTTP request'));
	await expect(
		client.documents.create({
			name: 'sales.pdf',
			tags: ['sales'],
			defaultPermissions: { public: false },
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.documents.update({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			name: 'sales.pdf',
			defaultPermissions: { download: 'NotAllowed', public: false },
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.files.createVersion({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			name: 'sales.pdf',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	await expect(
		client.files.completeUpload({
			id: '5e6665b0-c276-494f-abfc-01e7b1151461',
			fileId: '804ac929-7c46-404f-a166-72c6b3cea049',
			uploadCompleted: true,
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('updates tags without renaming a document or inheriting organization settings', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'doc', name: 'draft.pdf', tags: ['draft'] }),
		);
	const defaultPermissions = { public: false, download: 'NotAllowed' as const };
	await api.documents.update({
		id: 'doc',
		tags: ['draft'],
		defaultPermissions,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(wire.mock.calls[0]![1]?.body))).toEqual({
		tags: ['draft'],
		defaultPermissions,
	});
});

it('does not submit metadata without explicit sharing settings', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ id: 'doc', name: 'draft.pdf' }));
	const update = api.documents.update;
	for (const missing of ['defaultPermissions', 'both', 'public', 'download']) {
		const input: Parameters<typeof update>[0] = {
			id: 'doc',
			tags: ['draft'],
			defaultPermissions: { public: false, download: 'NotAllowed' },
		};
		// Simulate a JSON caller omitting required fields after typed construction.
		if (missing === 'defaultPermissions')
			Reflect.deleteProperty(input, missing);
		else if (missing === 'both') {
			Reflect.deleteProperty(input.defaultPermissions, 'public');
			Reflect.deleteProperty(input.defaultPermissions, 'download');
		} else Reflect.deleteProperty(input.defaultPermissions, missing);
		await expect(update(input)).rejects.toThrow(/Invalid/);
	}
	expect(wire).not.toHaveBeenCalled();
});
