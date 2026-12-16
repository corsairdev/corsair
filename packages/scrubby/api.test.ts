import { createCorsair } from 'corsair/core';
import { scrubby } from './index';

const key = process.env.SCRUBBY_API_KEY;
const identifier = process.env.SCRUBBY_TEST_IDENTIFIER;

if (!key || !identifier) {
	process.stderr.write(
		'Skipping Scrubby live tests. Set SCRUBBY_API_KEY and SCRUBBY_TEST_IDENTIFIER to enable them.\n',
	);
}

(key && identifier ? describe : describe.skip)('Scrubby live API', () => {
	it('reads a previously submitted quick verification batch', async () => {
		if (!key || !identifier)
			throw new Error('Live test credentials are missing');
		const client = createCorsair({ plugins: [scrubby({ key })] });
		const batch = await client.scrubby.api.batches.getResults({ identifier });
		expect(batch.status).toBeDefined();
	});
});
