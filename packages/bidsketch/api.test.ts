import { createCorsair } from 'corsair/core';
import { bidsketch } from './index';

const key = process.env.BIDSKETCH_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Bidsketch live tests. Set BIDSKETCH_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Bidsketch live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [bidsketch({ key })] });
		const result = await corsair.bidsketch.api.clients.list({
			page: 1,
			per_page: 1,
		});
		expect(Array.isArray(result) && result.length > 0).toBe(true);
	});
});
