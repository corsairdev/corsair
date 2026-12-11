import { createCorsair } from 'corsair/core';
import { azureblobstorage } from './index';

const options = {
	accountName: process.env.AZUREBLOBSTORAGE_ACCOUNT,
	directoryTenant: process.env.AZUREBLOBSTORAGE_DIRECTORY_TENANT,
	clientId: process.env.AZUREBLOBSTORAGE_CLIENT_ID,
	clientSecret: process.env.AZUREBLOBSTORAGE_CLIENT_SECRET,
};
const enabled =
	process.env.AZUREBLOBSTORAGE_LIVE === '1' &&
	Object.values(options).every(Boolean);

if (!enabled) {
	process.stderr.write(
		'Skipping Azure Blob Storage live tests. Set AZUREBLOBSTORAGE_LIVE=1, AZUREBLOBSTORAGE_ACCOUNT, AZUREBLOBSTORAGE_DIRECTORY_TENANT, AZUREBLOBSTORAGE_CLIENT_ID and AZUREBLOBSTORAGE_CLIENT_SECRET to enable them.\n',
	);
}

(enabled ? describe : describe.skip)('Azure Blob Storage live API', () => {
	it('returns storage account information', async () => {
		const corsair = createCorsair({ plugins: [azureblobstorage(options)] });
		expect(
			await corsair.azureblobstorage.api.account.getInfo({}),
		).toMatchObject({ status: 200, sku: expect.any(String) });
	});
});
