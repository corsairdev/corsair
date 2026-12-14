import { blitzapiEndpointsNested } from './endpoints/catalog';
import type { BlitzApiContext } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.BLITZ_API_KEY
		: undefined;
const live = key ? it : it.skip;
if (!key)
	process.stderr.write('Skipping BlitzAPI live test: BLITZ_API_KEY is unset\n');
live('reads BlitzAPI plan limits using a test account key', async () => {
	const context = { key, options: {} } as BlitzApiContext;
	const plan = await blitzapiEndpointsNested.account.getKeyInfo(context, {});
	expect(plan).toMatchObject({ valid: true });
});
