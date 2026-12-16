import { createCorsair } from 'corsair/core';
import { web3career } from './index';

const key = process.env.WEB3CAREER_API_KEY;
const live = process.env.WEB3CAREER_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping Web3 Career live tests. Set WEB3CAREER_LIVE=1 and WEB3CAREER_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Web3 Career live API', () => {
	it('calls jobs.search', async () => {
		const corsair = createCorsair({ plugins: [web3career({ key })] });
		const result = await corsair.web3career.api.jobs.search({ limit: 1 });
		expect(result).toBeDefined();
	});
});
