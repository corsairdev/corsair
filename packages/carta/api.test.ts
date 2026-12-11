// Live Carta reads. Needs CARTA_CLIENT_ID and CARTA_CLIENT_SECRET of an app Carta
// registered for your firm or company (client credentials), and CARTA_SCOPES with the
// scopes it was granted (separated by spaces or commas; read_user_info and
// read_issuer_info at least); skips with a warning without them. Reads only.
import { createCartaOperation } from './endpoints';
import type { CartaContext } from './index';
import { carta } from './index';

const clientId = process.env.CARTA_CLIENT_ID;
const clientSecret = process.env.CARTA_CLIENT_SECRET;
const scopes = process.env.CARTA_SCOPES;
const configured = Boolean(clientId && clientSecret && scopes);

if (!configured) {
	process.stderr.write(
		'Skipping live Carta integration test. Set CARTA_CLIENT_ID, CARTA_CLIENT_SECRET and CARTA_SCOPES.\n',
	);
}

const live = configured ? it : it.skip;

async function context(): Promise<CartaContext> {
	const options = { clientId, clientSecret, scopes };
	// `unknown` because the key builder is read off the plugin object without its generics.
	const build = carta(options).keyBuilder as unknown as (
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
	} as unknown as CartaContext;
}

describe('Carta live', () => {
	live(
		'reads the signed-in user and lists issuers',
		async () => {
			const ctx = await context();
			const user = await createCartaOperation('user.getCurrentUser')(ctx, {});
			expect(typeof user).toBe('object');
			const issuers = await createCartaOperation('issuers.listIssuers')(ctx, {
				pageSize: 5,
			});
			expect(Array.isArray((issuers as { issuers?: unknown[] }).issuers)).toBe(
				true,
			);
		},
		60_000,
	);
});
