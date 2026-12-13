import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { createKeyBuilder } from './auth';
import { slazzer, slazzerEndpointInputSchemas } from './index';
import { smoke } from './smoke';

// Promise rejection values can be arbitrary. Assert the public error shape
// in each test before relying on its fields.
function rejection(reason: unknown) {
	return reason;
}
const key = 'stored+/?&';
const fixture = {
	base64:
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	mediaType: 'image/png',
};
const api = createCorsair({
	plugins: [slazzer({ key, permissions: { mode: 'open' } })],
}).slazzer.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(Buffer.from(fixture.base64, 'base64'), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	expect(await smoke(key, 'https://example.com/image.png')).toMatchObject(
		fixture,
	);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'slazzer');
			const plugin = slazzer({
				key: 'configured',
				permissions: { mode: 'open' },
			});
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				new Response(Buffer.from(fixture.base64, 'base64'), {
					headers: { 'content-type': 'image/png' },
				}),
			);
			const account = client.withTenant('default', {
				accounts: { slazzer: 'slazzer-account' },
				connectLinks: false,
			}).slazzer;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.images.removeBackground({
					source_image_url: 'https://example.com/image.png',
					preview: true,
					crop: true,
				}),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.images.removeBackground({
						source_image_url: 'https://example.com/image.png',
						preview: true,
						crop: true,
					}),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('API-KEY')).toBe('' + key);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const build = createKeyBuilder(key);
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
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({
			plugins: [slazzer({ key: secret, permissions: { mode: 'open' } })],
		}).slazzer.api;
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
		const error = await api.images
			.removeBackground({
				source_image_url: 'https://example.com/image.png',
				preview: true,
				crop: true,
			})
			.catch(rejection);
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
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(
		api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.images.removeBackground({
				source_image_url: 'https://example.com/image.png',
				preview: true,
				crop: true,
			}),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.images.colorize({ base64: fixture.base64, render_factor: 41 }),
	).rejects.toThrow(/Invalid/);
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
	const error = await api.images
		.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		})
		.catch(rejection);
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
	await expect(
		api.images.removeBackground({
			source_image_url: 'https://example.com/image.png',
			preview: true,
			crop: true,
		}),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const build = createKeyBuilder(key);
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
it('rejects non-image bytes and conflicting backgrounds before billing', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.images.enhance({ base64: 'YWJjZGVmZ2hp' })).rejects.toThrow(
		/Invalid/,
	);
	await expect(
		api.images.removeBackground({
			base64: fixture.base64,
			bg_color_code: '#FFFFFF',
			bg_image_url: 'https://example.org/bg.png',
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('sends an upload as the only source and preserves alpha requests', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(Buffer.from(fixture.base64, 'base64')));
	expect(
		await api.images.removeBackground({
			base64: fixture.base64,
			channel: 'alpha',
		}),
	).toEqual(fixture);
	const data = wire.mock.calls[0]?.[1]?.body;
	if (!(data instanceof FormData))
		throw new Error('Expected multipart request');
	expect(data.has('source_image_url')).toBe(false);
	expect(data.get('source_image_file')).toBeInstanceOf(Blob);
	expect(data.get('channel')).toBe('alpha');
});

it('rejects malformed URLs without exposing input or contacting the provider', async () => {
	const url = 'https://[private-input';
	const wire = jest.spyOn(globalThis, 'fetch');
	const error = await api.images
		.removeBackground({ source_image_url: url })
		.catch(rejection);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).toContain('Invalid');
	expect(String(error) + JSON.stringify(error)).not.toContain('private-input');
	expect(wire).not.toHaveBeenCalled();
});

it.each(['url', 'upload'])(
	'omits cleared Studio fields when switching to %s',
	async (choice) => {
		const url = 'https://example.org/image.png';
		const upload = choice === 'upload';
		const input = slazzerEndpointInputSchemas['images.removeBackground'].parse({
			source_image_url: upload ? '' : url,
			base64: upload ? fixture.base64 : '',
			bg_image_url: '',
			bg_color_code: '',
		});
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(Buffer.from(fixture.base64, 'base64')),
			);
		await api.images.removeBackground(input);
		expect(wire).toHaveBeenCalledTimes(1);
		const form = wire.mock.calls[0]?.[1]?.body;
		if (!(form instanceof FormData))
			throw new Error('Expected multipart request');
		expect([...form.keys()]).toEqual([
			upload ? 'source_image_file' : 'source_image_url',
		]);
		if (upload) expect(form.get('source_image_file')).toBeInstanceOf(Blob);
		else expect(form.get('source_image_url')).toBe(url);
	},
);
it('rejects a cleared pair or invalid nonempty alternative', () => {
	const schema = slazzerEndpointInputSchemas['images.removeBackground'];
	expect(schema.safeParse({ source_image_url: '', base64: '' }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({
			source_image_url: 'https://example.org/image.png',
			base64: ' ',
		}).success,
	).toBe(false);
	expect(
		schema.safeParse({ source_image_url: 'bad url', base64: fixture.base64 })
			.success,
	).toBe(false);
});
