import { createCorsair } from 'corsair/core';
import { addressfinder } from './index';

const key = process.env.ADDRESSFINDER_API_KEY;
const apiSecret = process.env.ADDRESSFINDER_API_SECRET;

if (!key || !apiSecret)
	process.stderr.write(
		'Skipping Addressfinder live tests. Set ADDRESSFINDER_API_KEY and ADDRESSFINDER_API_SECRET to enable them.\n',
	);

(key && apiSecret ? describe : describe.skip)('Addressfinder live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [addressfinder({ key, apiSecret })],
		});
		const result = await corsair.addressfinder.api.nzAddresses.autocomplete({
			q: '184 will',
		});
		expect(result.completions).toBeDefined();
	});
});
