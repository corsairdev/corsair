// Live Fabric reads. Needs FABRIC_DIRECTORY_ID, FABRIC_CLIENT_ID and FABRIC_CLIENT_SECRET
// of a service principal the tenant lets call Fabric APIs, with a role on at least one
// workspace; skips with a warning without them. Reads only.
import { createMicrosoftFabricOperation } from './endpoints';
import type { MicrosoftFabricContext } from './index';
import { microsoftfabric } from './index';

const directoryId = process.env.FABRIC_DIRECTORY_ID;
const clientId = process.env.FABRIC_CLIENT_ID;
const clientSecret = process.env.FABRIC_CLIENT_SECRET;
const configured = Boolean(directoryId && clientId && clientSecret);

if (!configured) {
	process.stderr.write(
		'Skipping live Microsoft Fabric integration test. Set FABRIC_DIRECTORY_ID, FABRIC_CLIENT_ID and FABRIC_CLIENT_SECRET.\n',
	);
}

const live = configured ? it : it.skip;

async function context(): Promise<MicrosoftFabricContext> {
	// `unknown` because the key builder is read off the plugin object without its generics.
	const build = microsoftfabric({ directoryId, clientId, clientSecret })
		.keyBuilder as unknown as (ctx: unknown, source: string) => Promise<string>;
	const key = await build({ authType: 'api_key', keys: {} }, 'endpoint');
	return {
		key,
		tenantId: 'default',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MicrosoftFabricContext;
}

describe('Microsoft Fabric live', () => {
	live(
		'lists workspaces and capacities',
		async () => {
			const ctx = await context();
			const workspaces = await createMicrosoftFabricOperation(
				'workspaces.list',
			)(ctx, {} as never);
			expect(Array.isArray((workspaces as { value?: unknown[] }).value)).toBe(
				true,
			);
			const capacities = await createMicrosoftFabricOperation(
				'capacities.list',
			)(ctx, {} as never);
			expect(Array.isArray((capacities as { value?: unknown[] }).value)).toBe(
				true,
			);
		},
		60_000,
	);
});
