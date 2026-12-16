import { AuthMissingError } from 'corsair/core';
import { darkeye, darkeyeEndpointSchemas } from './index';

type KeyContextOptions = {
	operation?: string;
	tenantId?: string;
	hasExplicitAccount?: boolean;
	apiKey?: string | null;
	breachhouseApiKey?: string | null;
};

function keyContext({
	operation,
	tenantId = 'default',
	hasExplicitAccount = false,
	apiKey = null,
	breachhouseApiKey = null,
}: KeyContextOptions = {}) {
	return {
		authType: 'api_key' as const,
		options: {},
		tenantId,
		hasExplicitAccount,
		meteredOperationId: operation,
		keys: {
			get_api_key: jest.fn().mockResolvedValue(apiKey),
			get_breachhouse_api_key: jest.fn().mockResolvedValue(breachhouseApiKey),
		},
	};
}

function buildKey(
	plugin: ReturnType<typeof darkeye>,
	ctx: ReturnType<typeof keyContext>,
) {
	// The fake context is not a full KeyBuilderContext.
	return plugin.keyBuilder?.(ctx as never, 'endpoint');
}

const operations = ['breachhouse.search', 'haveibeenransom.domainLookup'];

describe('darkeye plugin definition', () => {
	const plugin = darkeye();

	it('registers as darkeye with api_key auth and no webhooks', () => {
		expect(plugin.id).toBe('darkeye');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.webhooks).toEqual({});
		expect(
			plugin.pluginWebhookMatcher?.({ headers: {}, body: {} } as never),
		).toBe(false);
	});

	it('declares Breach House as an extra account field on api_key', () => {
		// HaveIBeenRansom is the base `api_key` credential; Breach House rides
		// alongside it, so either product can be connected on its own.
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['breachhouse_api_key'] },
		});
	});

	it('exposes exactly the two catalog operations', () => {
		const nested = Object.entries(plugin.endpoints ?? {}).flatMap(
			([group, fns]) => Object.keys(fns).map((name) => `${group}.${name}`),
		);
		expect(nested.sort()).toEqual(operations);
	});

	it('declares a schema and an output schema for every operation', () => {
		const schemas = plugin.endpointSchemas ?? {};
		expect(Object.keys(schemas).sort()).toEqual(operations);
		for (const operation of operations) {
			const schema = schemas[operation as keyof typeof schemas];
			expect(schema?.input).toBeDefined();
			expect(schema?.output).toBeDefined();
		}
	});

	it('declares metadata with a risk level and description for every operation', () => {
		const meta = plugin.endpointMeta ?? {};
		expect(Object.keys(meta).sort()).toEqual(operations);
		for (const operation of operations) {
			const entry = meta[operation as keyof typeof meta];
			expect(['read', 'write', 'destructive']).toContain(entry?.riskLevel);
			expect((entry?.description ?? '').length).toBeGreaterThan(10);
		}
	});

	it('marks both metered lookups as reads', () => {
		const meta = plugin.endpointMeta ?? {};
		for (const operation of operations) {
			expect(meta[operation as keyof typeof meta]?.riskLevel).toBe('read');
		}
	});

	it('names the product in each operation description', () => {
		const meta = plugin.endpointMeta ?? {};
		expect(meta['haveibeenransom.domainLookup']?.description).toMatch(
			/HaveIBeenRansom/,
		);
		expect(meta['breachhouse.search']?.description).toMatch(/Breach House/);
	});

	it('exports the endpoint schema map for the host', () => {
		expect(
			darkeyeEndpointSchemas['haveibeenransom.domainLookup'].input,
		).toBeDefined();
		expect(Object.keys(darkeyeEndpointSchemas).sort()).toEqual(operations);
	});

	it('caches nothing, since leak and breach exposure changes daily', () => {
		expect(plugin.schema?.entities).toEqual({});
	});
});

describe('darkeye key builder', () => {
	it('resolves the HaveIBeenRansom key for a domain lookup', async () => {
		const plugin = darkeye({ key: 'hibr-from-options' });

		await expect(
			buildKey(
				plugin,
				keyContext({ operation: 'haveibeenransom.domainLookup' }),
			),
		).resolves.toBe('hibr-from-options');
	});

	it('resolves the Breach House key for a search, ignoring the other product', async () => {
		const plugin = darkeye({
			key: 'hibr-from-options',
			breachhouseKey: 'bh-from-options',
		});
		const ctx = keyContext({ operation: 'breachhouse.search' });

		await expect(buildKey(plugin, ctx)).resolves.toBe('bh-from-options');
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
	});

	it('prefers a stored key over the configured one, per product', async () => {
		const plugin = darkeye({
			key: 'hibr-from-options',
			breachhouseKey: 'bh-from-options',
		});

		await expect(
			buildKey(
				plugin,
				keyContext({
					operation: 'haveibeenransom.domainLookup',
					apiKey: 'hibr-stored',
					breachhouseApiKey: 'bh-stored',
				}),
			),
		).resolves.toBe('hibr-stored');
		await expect(
			buildKey(
				plugin,
				keyContext({
					operation: 'breachhouse.search',
					apiKey: 'hibr-stored',
					breachhouseApiKey: 'bh-stored',
				}),
			),
		).resolves.toBe('bh-stored');
	});

	it('fails a Breach House lookup when only the HaveIBeenRansom key exists', async () => {
		const plugin = darkeye({ key: 'hibr-only' });

		await expect(
			buildKey(plugin, keyContext({ operation: 'breachhouse.search' })),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('fails a HaveIBeenRansom lookup when only the Breach House key exists', async () => {
		const plugin = darkeye({ breachhouseKey: 'bh-only' });

		await expect(
			buildKey(
				plugin,
				keyContext({ operation: 'haveibeenransom.domainLookup' }),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps the two products working independently', async () => {
		const plugin = darkeye({ breachhouseKey: 'bh-only' });

		await expect(
			buildKey(plugin, keyContext({ operation: 'breachhouse.search' })),
		).resolves.toBe('bh-only');
		await expect(
			buildKey(
				plugin,
				keyContext({ operation: 'haveibeenransom.domainLookup' }),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it.each(operations)(
		'requires a stored key for an explicit account on the default tenant (%s)',
		async (operation) => {
			const plugin = darkeye({ key: 'fallback', breachhouseKey: 'fallback' });
			const selection = {
				operation,
				tenantId: 'default',
				hasExplicitAccount: true,
			};
			await expect(
				buildKey(plugin, keyContext(selection)),
			).rejects.toBeInstanceOf(AuthMissingError);
			await expect(
				buildKey(
					plugin,
					keyContext({
						...selection,
						apiKey: 'stored',
						breachhouseApiKey: 'stored',
					}),
				),
			).resolves.toBe('stored');
		},
	);

	it('never lends the configured key to a non-default tenant', async () => {
		const plugin = darkeye({
			key: 'hibr-from-options',
			breachhouseKey: 'bh-from-options',
		});

		await expect(
			buildKey(
				plugin,
				keyContext({
					operation: 'haveibeenransom.domainLookup',
					tenantId: 'tenant-a',
				}),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			buildKey(
				plugin,
				keyContext({
					operation: 'breachhouse.search',
					tenantId: 'tenant-a',
					breachhouseApiKey: 'bh-stored-for-tenant',
				}),
			),
		).resolves.toBe('bh-stored-for-tenant');
	});

	it('defaults to the primary product when no operation is named', async () => {
		const plugin = darkeye({ key: 'hibr-from-options' });

		await expect(buildKey(plugin, keyContext())).resolves.toBe(
			'hibr-from-options',
		);
	});

	it('throws AuthMissingError when neither key source has a key', async () => {
		await expect(
			buildKey(
				darkeye(),
				keyContext({ operation: 'haveibeenransom.domainLookup' }),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('treats a no-DEK account as missing, not as a crash', async () => {
		const plugin = darkeye({ key: 'hibr-from-options' });
		const ctx = keyContext({
			operation: 'haveibeenransom.domainLookup',
			tenantId: 'tenant-a',
		});
		ctx.keys.get_api_key.mockRejectedValue(
			new Error('No DEK found for account (tenant: "tenant-a")'),
		);

		await expect(buildKey(plugin, ctx)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('rejects a configured key with whitespace or control characters', async () => {
		await expect(
			buildKey(
				darkeye({ key: 'bad\nkey' }),
				keyContext({ operation: 'haveibeenransom.domainLookup' }),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			buildKey(
				darkeye({ breachhouseKey: '   ' }),
				keyContext({ operation: 'breachhouse.search' }),
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('resolves no key for webhooks, which neither API sends', async () => {
		const plugin = darkeye({ key: 'hibr-from-options' });
		const ctx = keyContext();

		await expect(plugin.keyBuilder?.(ctx as never, 'webhook')).resolves.toBe(
			'',
		);
	});
});
