import { createCorsair } from 'corsair/core';
import { circleback } from './index';

const key = process.env.CIRCLEBACK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Circleback live tests. Set CIRCLEBACK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Circleback live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [circleback({ key })] });
		const result = await corsair.circleback.api.meetings.list({});
		expect(result.items).toBeDefined();
	});
});
