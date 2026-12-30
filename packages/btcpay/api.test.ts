// Live BTCPay Server reads. Needs BTCPAY_SERVER_URL (your server, such as https://btcpay.example.com)
// and BTCPAY_API_KEY (Account > Manage Account > API keys on that server, with
// btcpay.store.canviewstoresettings and btcpay.store.canviewinvoices); skips with a warning
// without them. A testnet or regtest server is enough.
import { createBtcpayOperation } from './endpoints';
import type { BtcpayContext } from './index';

const serverUrl = process.env.BTCPAY_SERVER_URL;
const key = process.env.BTCPAY_API_KEY;
const live = Boolean(serverUrl && key);

if (!live) {
	process.stderr.write(
		'Skipping live BTCPay Server integration test. Set BTCPAY_SERVER_URL and BTCPAY_API_KEY.\n',
	);
}

(live ? it : it.skip)(
	'reads the current key, the stores and the newest invoices of the first store',
	async () => {
		const context = {
			key,
			options: { serverUrl },
			db: {},
			$getAccountId: async () => '',
			// `unknown` because a test context fills only the fields the endpoints read.
		} as unknown as BtcpayContext;
		const current = await createBtcpayOperation('apiKeys.getCurrent')(
			context,
			{},
		);
		expect(current).toEqual(
			expect.objectContaining({ permissions: expect.any(Array) }),
		);
		expect(JSON.stringify(current)).not.toContain(key as string);
		const stores = await createBtcpayOperation('stores.list')(context, {});
		expect(Array.isArray(stores)).toBe(true);
		const first = (stores as { id?: string }[])[0];
		if (!first?.id) return;
		const invoices = await createBtcpayOperation('invoices.list')(context, {
			storeId: first.id,
			take: 5,
		});
		expect(Array.isArray(invoices)).toBe(true);
	},
	30_000,
);
