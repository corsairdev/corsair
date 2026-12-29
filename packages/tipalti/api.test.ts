// Live Tipalti reads in the sandbox. Needs TIPALTI_CLIENT_ID and TIPALTI_CLIENT_SECRET (an app
// made in the sandbox Developer Hub, developer.sandbox.tipalti.com, with the Client credentials
// flow and the payee, payment and payer-entity read scopes). TIPALTI_ENVIRONMENT=production
// points it at production instead. Skips with a warning without them.
import { createTipaltiOperation } from './endpoints';
import type { TipaltiContext } from './index';
import { tipalti } from './index';

const clientId = process.env.TIPALTI_CLIENT_ID;
const clientSecret = process.env.TIPALTI_CLIENT_SECRET;
const environment =
	process.env.TIPALTI_ENVIRONMENT === 'production' ? 'production' : 'sandbox';

if (!clientId || !clientSecret) {
	process.stderr.write(
		'Skipping live Tipalti integration test. Set TIPALTI_CLIENT_ID and TIPALTI_CLIENT_SECRET.\n',
	);
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

async function context(operation: string): Promise<TipaltiContext> {
	const plugin = tipalti({ clientId, key: clientSecret, environment });
	const key = await (plugin.keyBuilder as unknown as KeyBuilder)(
		{ keys: {}, meteredOperationId: operation },
		'endpoint',
	);
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as TipaltiContext;
}

const live = clientId && clientSecret ? it : it.skip;
/**
 * Each read gets its own test and time: the client allows 60 seconds per HTTP
 * attempt and retries a 429 up to three times.
 */
const READ_TIMEOUT_MS = 150_000;

live(
	'lists one page of payer entities',
	async () => {
		const entities = await createTipaltiOperation('payerEntities.list')(
			await context('payerEntities.list'),
			{ 'page-size': 2 },
		);
		expect(Array.isArray(entities.items)).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	'pages payees with the cursor Tipalti returns',
	async () => {
		const ctx = await context('payees.list');
		const first = await createTipaltiOperation('payees.list')(ctx, {
			'page-size': 1,
		});
		expect(Array.isArray(first.items)).toBe(true);
		const cursor = first.pageInfo?.nextPageCursor;
		if (first.pageInfo?.hasNextPage && cursor) {
			const second = await createTipaltiOperation('payees.list')(ctx, {
				'page-size': 1,
				'page-cursor': cursor,
			});
			// The reference page names the query `page-cursor`; the pagination guide shows
			// `pageCursor`. A cursor the server ignored would return the first page again.
			expect(second.items?.[0]?.id).not.toBe(first.items?.[0]?.id);
		}
	},
	READ_TIMEOUT_MS,
);

live(
	'lists one page of payments',
	async () => {
		const payments = await createTipaltiOperation('payments.list')(
			await context('payments.list'),
			{ 'page-size': 2 },
		);
		expect(Array.isArray(payments.items)).toBe(true);
	},
	READ_TIMEOUT_MS,
);
