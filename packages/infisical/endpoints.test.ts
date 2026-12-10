import { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';
import { infisical, infisicalEndpointSchemas } from './index';

const ctx = {
	key: 'fixture-bearer',
	options: { siteUrl: 'https://eu.infisical.com' },
};
const id = 'abc';
const scope = { projectId: id, environment: 'dev' };
const secret = {
	id,
	secretKey: 'A+B',
	secretValue: 'fixture-value',
	environment: 'dev',
	version: 1,
};
const folder = { id, name: 'billing' };
const secretImport = {
	id,
	importPath: '/shared',
	position: 1,
	importEnv: { id, name: 'Development', slug: 'dev' },
};
const message = 'ok';
const named = { ...scope, secretName: secret.secretKey };
const folders = '/api/v2/folders';
const imports = '/api/v2/secret-imports';
const secrets = '/api/v4/secrets';
const cases = [
	[
		'secrets.list',
		'GET',
		secrets,
		() => endpoints.secrets.list(ctx, scope),
		{ secrets: [] },
		{ ...scope, viewSecretValue: 'false' },
	],
	[
		'secrets.get',
		'GET',
		secrets + '/A%2BB',
		() => endpoints.secrets.get(ctx, named),
		{ secret },
		scope,
	],
	[
		'secrets.getById',
		'GET',
		secrets + '/id/abc',
		() => endpoints.secrets.getById(ctx, { secretId: id }),
		{ secret },
		{},
	],
	[
		'secrets.create',
		'POST',
		secrets + '/A%2BB',
		() => endpoints.secrets.create(ctx, { ...named, secretValue: 'value' }),
		{ secret },
		{ ...scope, secretValue: 'value' },
	],
	[
		'secrets.update',
		'PATCH',
		secrets + '/A%2BB',
		() => endpoints.secrets.update(ctx, { ...named, secretValue: '' }),
		{ approval: { id } },
		{ ...scope, secretValue: '' },
	],
	[
		'secrets.delete',
		'DELETE',
		secrets + '/A%2BB',
		() => endpoints.secrets.delete(ctx, named),
		{ secret },
		scope,
	],
	[
		'folders.list',
		'GET',
		folders,
		() => endpoints.folders.list(ctx, scope),
		{ folders: [] },
		{ ...scope, path: '/' },
	],
	[
		'folders.get',
		'GET',
		folders + '/abc',
		() => endpoints.folders.get(ctx, { folderId: id }),
		{ folder },
		{},
	],
	[
		'folders.create',
		'POST',
		folders,
		() => endpoints.folders.create(ctx, { ...scope, name: 'billing' }),
		{ folder },
		{ ...scope, name: 'billing' },
	],
	[
		'folders.update',
		'PATCH',
		folders + '/abc',
		() =>
			endpoints.folders.update(ctx, { ...scope, folderId: id, name: 'new' }),
		{ folder },
		{ ...scope, name: 'new' },
	],
	[
		'folders.delete',
		'DELETE',
		folders + '/abc',
		() => endpoints.folders.delete(ctx, { ...scope, folderIdOrName: id }),
		{ folder },
		scope,
	],
	[
		'imports.list',
		'GET',
		imports,
		() => endpoints.imports.list(ctx, scope),
		{ secretImports: [], message },
		scope,
	],
	[
		'imports.get',
		'GET',
		imports + '/abc',
		() => endpoints.imports.get(ctx, { secretImportId: id }),
		{ secretImport },
		{},
	],
	[
		'imports.create',
		'POST',
		imports,
		() =>
			endpoints.imports.create(ctx, {
				...scope,
				import: { environment: 'dev', path: '/shared' },
			}),
		{ secretImport, message },
		{ ...scope, import: { environment: 'dev', path: '/shared' } },
	],
	[
		'imports.update',
		'PATCH',
		imports + '/abc',
		() =>
			endpoints.imports.update(ctx, {
				...scope,
				secretImportId: id,
				import: { position: 1 },
			}),
		{ secretImport, message },
		{ ...scope, import: { position: 1 } },
	],
	[
		'imports.delete',
		'DELETE',
		imports + '/abc',
		() => endpoints.imports.delete(ctx, { ...scope, secretImportId: id }),
		{ secretImport, message },
		scope,
	],
] as const;

afterEach(() => jest.restoreAllMocks());

it.each(cases)(
	'%s validates the response and sends the documented request',
	async (_name, method, path, run, response, params) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(response));
		expect(await run()).toEqual(response);
		const [url, init] = fetch.mock.calls[0]!;
		const target = new URL(String(url));
		expect(target.origin + target.pathname).toBe(ctx.options.siteUrl + path);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fixture-bearer',
		);
		expect(
			method === 'GET'
				? Object.fromEntries(target.searchParams)
				: JSON.parse(String(init?.body)),
		).toEqual(params);
	},
);

it.each(['create', 'update'] as const)(
	'preserves metadata and reminders in secrets.%s requests',
	async (method) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ secret }));
		const shared = {
			secretMetadata: [
				{ key: 'owner', value: 'billing', isEncrypted: false },
				{ key: 'empty' },
			],
			secretReminderNote: 'Check this secret',
			secretReminderRepeatDays: 30,
		};
		const update = {
			...shared,
			secretReminderRecipients: [],
			metadata: { service: 'billing' },
			secretReminderNote: null,
			secretReminderRepeatDays: null,
		};
		if (method === 'create') {
			await endpoints.secrets.create(ctx, {
				...named,
				secretValue: '',
				...shared,
			});
		} else {
			await endpoints.secrets.update(ctx, { ...named, ...update });
		}
		const expected =
			method === 'create' ? { secretValue: '', ...shared } : update;
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			...scope,
			...expected,
		});
	},
);

it('validates single-secret metadata with the same constraints as bulk writes', () => {
	const invalid = [{ key: '', value: 'billing' }];
	expect(
		infisicalEndpointSchemas['secrets.create'].input.safeParse({
			...named,
			secretValue: '',
			secretMetadata: invalid,
		}).success,
	).toBe(false);
	expect(
		infisicalEndpointSchemas['secrets.update'].input.safeParse({
			...named,
			secretMetadata: Array(51).fill({ key: 'service' }),
		}).success,
	).toBe(false);
	expect(
		infisicalEndpointSchemas['secrets.update'].input.safeParse({
			...named,
			secretMetadata: [],
		}).success,
	).toBe(true);
});

it('keeps plaintext out of errors, even when the provider echoes it back', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ message: secret.secretValue }, { status: 400 }),
		);
	const error = await endpoints.secrets
		.create(ctx, { ...named, secretValue: secret.secretValue })
		.catch((e) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(400);
	expect([JSON.stringify(error), error.message].join(' ')).not.toContain(
		secret.secretValue,
	);
});

it('validates path segments and rejects malformed provider responses', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	await expect(
		endpoints.secrets.get(ctx, { ...named, secretName: '..' }),
	).rejects.toThrow();
	expect(fetch).not.toHaveBeenCalled();
	await expect(endpoints.secrets.get(ctx, named)).rejects.toThrow();
});

it('uses the same origin for PKCE authorization, token exchange and API requests', () => {
	const plugin = infisical({
		authType: 'oauth_2',
		siteUrl: ctx.options.siteUrl,
	});
	expect(plugin.oauthConfig).toMatchObject({
		pkce: true,
		scopes: ['secrets:read'],
		authUrl: ctx.options.siteUrl + '/api/v1/oauth/authorize',
		tokenUrl: ctx.options.siteUrl + '/api/v1/oauth/token',
	});
	expect(() => infisical({ siteUrl: 'http://example.org' })).toThrow();
	expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(
		Object.keys(infisicalEndpointSchemas).sort(),
	);
});

it.each([
	'http://localhost:8080',
	'http://127.0.0.1:8080',
	'http://[::1]:8080',
])(
	'limits loopback HTTP to bearer-token connections at %s',
	async (siteUrl) => {
		expect(() => infisical({ authType: 'oauth_2', siteUrl })).toThrow(
			'OAuth requires an HTTPS siteUrl',
		);
		const plugin = infisical({ siteUrl });
		expect(plugin.oauthConfig).toBeUndefined();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ folders: [] }));
		await endpoints.folders.list(
			{ key: 'fixture', options: { siteUrl } },
			scope,
		);
		expect(new URL(String(fetch.mock.calls[0]?.[0])).origin).toBe(siteUrl);
		expect(
			infisical({
				authType: 'oauth_2',
				siteUrl: siteUrl.replace('http:', 'https:'),
			}).oauthConfig?.tokenUrl,
		).toBe(siteUrl.replace('http:', 'https:') + '/api/v1/oauth/token');
	},
);
