import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import type { DB } from '@/db';
import { catalogIntegrations } from '@/db/catalog-schema';
import { connectBadge, connectMethodFor } from '@/lib/connect-method';

import {
	fetchCatalogIntegrationById,
	fetchCatalogIntegrationsList,
} from './catalog-integrations';

/** Answers every select with the one app, or with no rows for its operations. */
function dbWith(row: { authTypes: string[]; defaultAuthType: string | null }) {
	const app = {
		id: 'demo',
		displayName: 'Demo',
		description: '',
		npmPackageName: '@corsair-dev/demo',
		apiCount: 0,
		webhooksCount: 0,
		dbCount: 0,
		...row,
	};
	const from = (table: unknown) => {
		const rows = Promise.resolve(table === catalogIntegrations ? [app] : []);
		const query = {
			where: () => query,
			limit: () => rows,
			orderBy: () => rows,
		};
		return query;
	};
	return { select: () => ({ from }) } as unknown as DB;
}

async function authTypesFor(row: Parameters<typeof dbWith>[0]) {
	const page = await fetchCatalogIntegrationById(dbWith(row), 'demo');
	const [listed] = await fetchCatalogIntegrationsList(dbWith(row));
	assert.ok(page && listed);
	assert.deepEqual(page.authTypes, listed.authTypes);
	return page.authTypes;
}

describe('the sign-in types of a catalog app', () => {
	it('stay empty when the app lists none, so the page asks for no key', async () => {
		const authTypes = await authTypesFor({
			authTypes: [],
			defaultAuthType: null,
		});
		assert.deepEqual(authTypes, []);

		const none = new Set<string>();
		const method = connectMethodFor('demo', authTypes, {
			oneClick: none,
			corsairAccount: none,
			free: none,
			noKey: none,
			keyOptional: none,
		});
		assert.equal(
			connectBadge(method, 'Demo'),
			'Nothing to sign in to: connect Demo and use it.',
		);
	});

	it('start with the default, even one missing from the list', async () => {
		assert.deepEqual(
			await authTypesFor({
				authTypes: ['api_key', 'oauth_2'],
				defaultAuthType: 'bot_token',
			}),
			['bot_token', 'api_key', 'oauth_2'],
		);
	});

	it('read a type the site does not know as an API key', async () => {
		assert.deepEqual(
			await authTypesFor({ authTypes: ['basic'], defaultAuthType: null }),
			['api_key'],
		);
	});
});
