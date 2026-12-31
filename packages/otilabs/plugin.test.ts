import { AuthMissingError } from 'corsair/core';
import type { OtiLabsKeyBuilderContext } from './index';
import { otiLabsAuthConfig, otiLabsEndpointSchemas, otilabs } from './index';

const OPERATIONS = [
	'account.usage',
	'domain.dns',
	'domain.emailSecurity',
	'domain.lookup',
	'domain.ssl',
	'domain.subdomains',
	'domain.whois',
];

describe('otilabs plugin', () => {
	const plugin = otilabs();

	it('has an endpoint, a schema and a description for each operation', () => {
		const endpoints = Object.entries(plugin.endpoints ?? {}).flatMap(
			([group, members]) =>
				Object.keys(members).map((name) => `${group}.${name}`),
		);
		expect(endpoints.sort()).toEqual(OPERATIONS);
		expect(Object.keys(otiLabsEndpointSchemas).sort()).toEqual(OPERATIONS);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(OPERATIONS);
	});

	it('only reads', () => {
		for (const meta of Object.values(plugin.endpointMeta ?? {}))
			expect(meta.riskLevel).toBe('read');
	});

	it('takes an API key and nothing else', () => {
		expect(otiLabsAuthConfig).toEqual({ api_key: { account: [] } });
		expect(plugin.options?.authType).toBe('api_key');
	});
});

describe('key', () => {
	/** `stored` is the key saved for this login. undefined: no database, so no key manager. */
	const keyFor = (
		plugin: ReturnType<typeof otilabs>,
		stored: string | null | undefined,
		login: { tenantId?: string; hasExplicitAccount?: boolean } = {},
	) =>
		plugin.keyBuilder?.(
			// unknown: the real context also carries a database, which the key
			// builder never reads.
			{
				authType: 'api_key',
				tenantId: 'default',
				hasExplicitAccount: false,
				...login,
				keys:
					stored === undefined
						? undefined
						: { get_api_key: async () => stored },
			} as unknown as OtiLabsKeyBuilderContext,
			'endpoint',
		);

	it('uses the configured key first on the default login', async () => {
		await expect(
			keyFor(otilabs({ key: 'oti_option' }), 'oti_stored'),
		).resolves.toBe('oti_option');
		await expect(keyFor(otilabs(), 'oti_stored')).resolves.toBe('oti_stored');
	});

	it.each([
		['another tenant', { tenantId: 'acme' }],
		['an account named in the call', { hasExplicitAccount: true }],
	])('never lends the configured key to %s', async (_who, login) => {
		const plugin = otilabs({ key: 'oti_option' });
		await expect(keyFor(plugin, 'oti_theirs', login)).resolves.toBe(
			'oti_theirs',
		);
		await expect(keyFor(plugin, null, login)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it.each([null, '', undefined])(
		'stops before any call when the stored key is %p',
		async (stored) => {
			await expect(keyFor(otilabs(), stored)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		},
	);

	it('works without a database when a key is configured', async () => {
		await expect(
			keyFor(otilabs({ key: 'oti_option' }), undefined),
		).resolves.toBe('oti_option');
	});
});
