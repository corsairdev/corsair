import { AuthMissingError } from 'corsair/core';
import { helpdesk } from './index';

/**
 * The plugin's public keyBuilder type takes `never` for its context: core
 * widens every plugin to a shared shape, so the per-plugin context type does
 * not survive on `helpdesk().keyBuilder`. The input below is still type-checked,
 * and keyBuilder reads only tenantId, hasExplicitAccount and keys.get_api_key,
 * so this one assertion is safe; building a full context (database, options,
 * Hub handles) would add nothing these tests use.
 */
const context = (partial: {
	tenantId?: string;
	hasExplicitAccount?: boolean;
	keys?: { get_api_key: () => Promise<string> };
}): never => partial as never;

const key = '1001:pat_secret';

describe('helpdesk key builder', () => {
	it('uses the option key', async () => {
		await expect(
			helpdesk({ key: `  ${key}  ` }).keyBuilder?.(
				context({ tenantId: 'default', hasExplicitAccount: false }),
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			helpdesk().keyBuilder?.(
				context({
					keys: { get_api_key: async () => key },
				}),
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			helpdesk({ key }).keyBuilder?.(context({}), 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			helpdesk().keyBuilder?.(
				context({ tenantId: 'default', hasExplicitAccount: false }),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it.each([
		['default', true],
		['tenant-b', false],
	] as const)(
		'isolates scoped credentials for %s',
		async (tenantId, hasExplicitAccount) => {
			const plugin = helpdesk({ key });
			const scope = { tenantId, hasExplicitAccount };
			await expect(
				plugin.keyBuilder?.(context(scope), 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
			await expect(
				plugin.keyBuilder?.(
					context({
						...scope,
						keys: { get_api_key: async () => 'selected' },
					}),
					'endpoint',
				),
			).resolves.toBe('selected');
		},
	);
});
