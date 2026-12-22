import { smoke } from './smoke';

const clientId = process.env.SHOPWARE_CLIENT_ID;
const shopUrl = process.env.SHOPWARE_SHOP_URL;
const key = process.env.SHOPWARE_API_KEY;
if (!key || !clientId || !shopUrl)
	process.stderr.write(
		'Skipping Shopware live test. Set SHOPWARE_API_KEY and SHOPWARE_CLIENT_ID, SHOPWARE_SHOP_URL to enable it.\n',
	);
(key && clientId && shopUrl ? it : it.skip)(
	'reads from Shopware with a temporary stored account',
	async () => {
		if (!key || !clientId || !shopUrl) throw new Error('Missing Shopware key');
		await expect(smoke(key, clientId, shopUrl)).resolves.toBeUndefined();
	},
	40000,
);
