// Live Dataverse reads. Needs DATAVERSE_ENVIRONMENT_URL (https://<org>.crm.dynamics.com),
// DATAVERSE_DIRECTORY_ID, DATAVERSE_CLIENT_ID and DATAVERSE_CLIENT_SECRET of an app
// registration that is an application user in that environment with a security role
// that can read accounts; skips with a warning without them. Reads only.
import { createDataverseOperation } from './endpoints';
import type { MicrosoftDataverseContext } from './index';
import { microsoftdataverse } from './index';

const environmentUrl = process.env.DATAVERSE_ENVIRONMENT_URL;
const directoryId = process.env.DATAVERSE_DIRECTORY_ID;
const clientId = process.env.DATAVERSE_CLIENT_ID;
const clientSecret = process.env.DATAVERSE_CLIENT_SECRET;
const configured = Boolean(
	environmentUrl && directoryId && clientId && clientSecret,
);

if (!configured) {
	process.stderr.write(
		'Skipping live Microsoft Dataverse integration test. Set DATAVERSE_ENVIRONMENT_URL, DATAVERSE_DIRECTORY_ID, DATAVERSE_CLIENT_ID and DATAVERSE_CLIENT_SECRET.\n',
	);
}

const live = configured ? it : it.skip;

async function context(): Promise<MicrosoftDataverseContext> {
	// `unknown` because the key builder is read off the plugin object without its generics.
	const build = microsoftdataverse({
		environmentUrl,
		directoryId,
		clientId,
		clientSecret,
	}).keyBuilder as unknown as (ctx: unknown, source: string) => Promise<string>;
	const key = await build({ authType: 'api_key', keys: {} }, 'endpoint');
	return {
		key,
		tenantId: 'default',
		options: { environmentUrl },
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MicrosoftDataverseContext;
}

describe('Microsoft Dataverse live', () => {
	live(
		'reads the application user with WhoAmI',
		async () => {
			const result = await createDataverseOperation('users.getCurrent')(
				await context(),
				{} as never,
			);
			expect(result.OrganizationId).toMatch(/^[0-9a-f-]{36}$/i);
		},
		60_000,
	);

	live(
		'lists one account',
		async () => {
			const result = await createDataverseOperation('records.list')(
				await context(),
				{
					entitySet: 'accounts',
					select: ['name'],
					top: 1,
				},
			);
			expect(Array.isArray(result.value)).toBe(true);
		},
		60_000,
	);
});
