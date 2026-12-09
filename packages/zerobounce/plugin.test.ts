import { AuthMissingError } from 'corsair/core';
import { zeroBounceEndpointSchemas, zerobounce } from './index';

function keyContext(tenantId: string, stored: string | null) {
	return {
		authType: 'api_key' as const,
		options: {},
		tenantId,
		keys: { get_api_key: jest.fn().mockResolvedValue(stored) },
	};
}

function buildKey(
	plugin: ReturnType<typeof zerobounce>,
	ctx: ReturnType<typeof keyContext>,
) {
	// The fake context is not a full KeyBuilderContext.
	return plugin.keyBuilder?.(ctx as never, 'endpoint');
}

// Every operation and the risk it carries. Written out so a change to either
// shows up here.
const RISK = {
	'account.getCredits': 'read',
	'account.getUsage': 'read',
	'validation.validate': 'read',
	'validation.validateBatch': 'read',
	'scoring.score': 'read',
	'activity.get': 'read',
	'emailFinder.find': 'read',
	'domainSearch.search': 'read',
	'filters.list': 'read',
	'filters.add': 'write',
	'filters.delete': 'write',
	'validationFiles.send': 'destructive',
	'validationFiles.getStatus': 'read',
	'validationFiles.download': 'read',
	'validationFiles.delete': 'destructive',
	'scoringFiles.send': 'destructive',
	'scoringFiles.getStatus': 'read',
	'scoringFiles.download': 'read',
	'scoringFiles.delete': 'destructive',
	'emailFinderFiles.send': 'destructive',
	'emailFinderFiles.getStatus': 'read',
	'emailFinderFiles.download': 'read',
	'emailFinderFiles.delete': 'destructive',
	'domainSearchFiles.send': 'destructive',
	'domainSearchFiles.getStatus': 'read',
	'domainSearchFiles.download': 'read',
	'domainSearchFiles.delete': 'destructive',
	'listEvaluator.evaluate': 'destructive',
	'listEvaluator.get': 'read',
	'listEvaluator.sendForValidation': 'destructive',
	'inboxTests.create': 'destructive',
	'inboxTests.get': 'read',
	'inboxTests.list': 'read',
	'inboxTests.delete': 'destructive',
	'inboxTests.listProviders': 'read',
	'inboxTests.listTypes': 'read',
} as const;

const operations = Object.keys(RISK).sort();

describe('zerobounce plugin definition', () => {
	const plugin = zerobounce();

	it('registers as zerobounce with api_key auth and no webhooks', () => {
		expect(plugin.id).toBe('zerobounce');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.webhooks).toEqual({});
		expect(
			plugin.pluginWebhookMatcher?.({ headers: {}, body: {} } as never),
		).toBe(false);
	});

	it('exposes exactly the listed operations, each with schemas', () => {
		const nested = Object.entries(plugin.endpoints ?? {}).flatMap(
			([group, fns]) => Object.keys(fns).map((name) => `${group}.${name}`),
		);
		expect(nested.sort()).toEqual(operations);
		expect(Object.keys(zeroBounceEndpointSchemas).sort()).toEqual(operations);
	});

	it('rates every operation by its side effect', () => {
		const meta = plugin.endpointMeta ?? {};
		expect(
			Object.fromEntries(
				Object.entries(meta).map(([name, entry]) => [name, entry.riskLevel]),
			),
		).toEqual(RISK);
		for (const entry of Object.values(meta)) {
			expect(entry.description?.length).toBeGreaterThan(40);
		}
	});

	it('rates every upload and every delete as destructive', () => {
		const meta = plugin.endpointMeta ?? {};
		const risky = Object.keys(meta).filter(
			(name) =>
				/\.(send|delete|evaluate|sendForValidation|create)$/.test(name) &&
				!name.startsWith('filters.'),
		);
		expect(risky).toHaveLength(12);
		for (const name of risky) {
			expect(meta[name as keyof typeof meta]?.riskLevel).toBe('destructive');
		}
	});
});

describe('zerobounce key builder', () => {
	it('uses the plugin key for the default tenant', async () => {
		const ctx = keyContext('default', 'stored-key');
		await expect(
			buildKey(zerobounce({ key: 'option-key' }), ctx),
		).resolves.toBe('option-key');
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
	});

	it('uses the stored key for any other tenant, even with a plugin key set', async () => {
		const ctx = keyContext('tenant-b', 'tenant-b-key');
		await expect(
			buildKey(zerobounce({ key: 'option-key' }), ctx),
		).resolves.toBe('tenant-b-key');
	});

	it('asks the tenant to connect when no key is stored', async () => {
		await expect(
			buildKey(zerobounce(), keyContext('tenant-b', null)),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('error handler merge', () => {
	it('puts caller handlers first and keeps DEFAULT last', () => {
		const plugin = zerobounce({
			errorHandlers: {
				CUSTOM: {
					match: () => false,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		const names = Object.keys(plugin.errorHandlers ?? {});
		expect(names[0]).toBe('CUSTOM');
		expect(names.at(-1)).toBe('DEFAULT');
	});
});
