import { createCorsair } from 'corsair/core';
import { pinata } from './index';

const key = process.env.PINATA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Pinata live tests. Set PINATA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Pinata live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [pinata({ key })] });
		const result = await corsair.pinata.api.files.list({
			network: 'public',
			limit: 1,
		});
		expect(result.data).toBeDefined();
	});
});
