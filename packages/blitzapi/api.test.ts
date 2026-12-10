import { blitzapiEndpointsNested } from './endpoints/catalog';
import type { BlitzApiContext } from './index';

const key = process.env.BLITZ_API_KEY;
const live = key ? it : it.skip;
live('reads BlitzAPI plan limits using a test account key', async () => {
	const context = { key, options: {} } as BlitzApiContext;
	const plan = await blitzapiEndpointsNested.account.getKeyInfo(context, {});
	expect(plan).toMatchObject({ valid: true });
});
