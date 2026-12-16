import { createCorsair } from 'corsair/core';
import { krea } from './index';

const key = process.env.KREA_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Krea live tests. Set KREA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Krea live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [krea({ key })] });
		const result = await corsair.krea.api.jobs.list({ limit: 10 });
		expect(result.items).toBeDefined();
	});
});
