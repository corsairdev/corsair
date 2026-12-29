// Live Alpaca reads on a paper account. Needs ALPACA_API_KEY_ID and
// ALPACA_API_SECRET_KEY (paper keys from the Alpaca dashboard; the names
// alpaca-py reads); skips with a warning without them. Reads only: no order
// is placed.
import { createAlpacaOperation } from './endpoints';
import type { AlpacaContext } from './index';

const keyId = process.env.ALPACA_API_KEY_ID;
const secret = process.env.ALPACA_API_SECRET_KEY;

if (!keyId || !secret) {
	process.stderr.write(
		'Skipping live Alpaca integration test. Set ALPACA_API_KEY_ID and ALPACA_API_SECRET_KEY (paper keys).\n',
	);
}

function context(): AlpacaContext {
	return {
		key: `${keyId}:${secret}`,
		options: { environment: 'paper' },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AlpacaContext;
}

(keyId && secret ? it : it.skip)(
	'reads the paper account, the clock and a latest quote',
	async () => {
		const account = await createAlpacaOperation('account.get')(context(), {});
		expect(account.status).toBeDefined();
		await createAlpacaOperation('clock.getUs')(context(), {});
		const quotes = await createAlpacaOperation('stocks.latestQuotes')(
			context(),
			{
				symbols: 'AAPL',
				feed: 'iex',
			},
		);
		expect(quotes.quotes).toBeDefined();
	},
	60_000,
);
