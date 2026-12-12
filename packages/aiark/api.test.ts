import { createCorsair } from 'corsair/core';
import { aiark } from './index';

const key = process.env.AIARK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping AI Ark live tests. Set AIARK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('AI Ark live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [aiark({ key })] });
		const result = await corsair.aiark.api.credits.getBalance({});
		expect(result.total).toBeDefined();
	});
});
