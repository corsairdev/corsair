// Live Microsoft Sentinel reads. Needs SENTINEL_DIRECTORY_ID, SENTINEL_CLIENT_ID and
// SENTINEL_CLIENT_SECRET of a service principal with Microsoft Sentinel Reader on the
// workspace, and SENTINEL_SUBSCRIPTION_ID, SENTINEL_RESOURCE_GROUP and SENTINEL_WORKSPACE;
// skips with a warning without them. Reads only.
import { createMicrosoftSentinelOperation } from './endpoints';
import type { MicrosoftSentinelContext } from './index';
import { microsoftsentinel } from './index';

const directoryId = process.env.SENTINEL_DIRECTORY_ID;
const clientId = process.env.SENTINEL_CLIENT_ID;
const clientSecret = process.env.SENTINEL_CLIENT_SECRET;
const subscriptionId = process.env.SENTINEL_SUBSCRIPTION_ID;
const resourceGroup = process.env.SENTINEL_RESOURCE_GROUP;
const workspaceName = process.env.SENTINEL_WORKSPACE;
const configured = Boolean(
	directoryId &&
		clientId &&
		clientSecret &&
		subscriptionId &&
		resourceGroup &&
		workspaceName,
);

if (!configured) {
	process.stderr.write(
		'Skipping live Microsoft Sentinel integration test. Set SENTINEL_DIRECTORY_ID, SENTINEL_CLIENT_ID, SENTINEL_CLIENT_SECRET, SENTINEL_SUBSCRIPTION_ID, SENTINEL_RESOURCE_GROUP and SENTINEL_WORKSPACE.\n',
	);
}

const live = configured ? it : it.skip;

async function context(): Promise<MicrosoftSentinelContext> {
	const options = {
		directoryId,
		clientId,
		clientSecret,
		subscriptionId,
		resourceGroup,
		workspaceName,
	};
	// `unknown` because the key builder is read off the plugin object without its generics.
	const build = microsoftsentinel(options).keyBuilder as unknown as (
		ctx: unknown,
		source: string,
	) => Promise<string>;
	const key = await build({ authType: 'api_key', keys: {} }, 'endpoint');
	return {
		key,
		tenantId: 'default',
		options,
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MicrosoftSentinelContext;
}

describe('Microsoft Sentinel live', () => {
	live(
		'lists incidents and analytics rules',
		async () => {
			const ctx = await context();
			const incidents = await createMicrosoftSentinelOperation(
				'incidents.list',
			)(ctx, { top: 5 });
			expect(Array.isArray((incidents as { value?: unknown[] }).value)).toBe(
				true,
			);
			const rules = await createMicrosoftSentinelOperation('alertRules.list')(
				ctx,
				{},
			);
			expect(Array.isArray((rules as { value?: unknown[] }).value)).toBe(true);
		},
		60_000,
	);
});
