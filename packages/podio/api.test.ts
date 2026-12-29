// Live Podio reads. Needs an app's PODIO_APP_ID and PODIO_APP_TOKEN (the app's Developer
// settings) and an API key's PODIO_CLIENT_ID and PODIO_CLIENT_SECRET
// (podio.com/settings/api); skips with a warning without them. Reads only: nothing is
// sent or changed.
import { createPodioOperation } from './endpoints';
import type { PodioContext } from './index';
import { podio } from './index';

const appId = process.env.PODIO_APP_ID;
const appToken = process.env.PODIO_APP_TOKEN;
const clientId = process.env.PODIO_CLIENT_ID;
const clientSecret = process.env.PODIO_CLIENT_SECRET;
const configured = Boolean(appId && appToken && clientId && clientSecret);

if (!configured) {
	process.stderr.write(
		'Skipping live Podio integration test. Set PODIO_APP_ID, PODIO_APP_TOKEN, PODIO_CLIENT_ID and PODIO_CLIENT_SECRET.\n',
	);
}

const live = configured ? it : it.skip;

let token: Promise<string> | undefined;

/** One token for the whole run: Podio asks clients to reuse tokens. */
function accessToken(): Promise<string> {
	if (!token) {
		// `unknown` because the key builder is read off the plugin object without its generics.
		const build = podio({ appId, appToken, clientId, clientSecret })
			.keyBuilder as unknown as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		token = build({ authType: 'api_key', keys: {} }, 'endpoint');
	}
	return token;
}

async function context(): Promise<PodioContext> {
	return {
		key: await accessToken(),
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as PodioContext;
}

live('reads the app the token belongs to, without its token', async () => {
	const app = (await createPodioOperation('apps.get')(await context(), {
		app_id: Number(appId),
	})) as Record<string, unknown>;
	expect(app.app_id).toBe(Number(appId));
	expect(app).not.toHaveProperty('token');
});

live('filters the first item of the app (a POST that only reads)', async () => {
	const page = (await createPodioOperation('items.filter')(await context(), {
		app_id: Number(appId),
		limit: 1,
	})) as { items?: unknown[] };
	expect(Array.isArray(page.items)).toBe(true);
});
