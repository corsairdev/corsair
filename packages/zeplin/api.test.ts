import { createCorsair } from 'corsair/core';
import { zeplin } from './index';

const key = process.env.ZEPLIN_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Zeplin live tests. Set ZEPLIN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Zeplin live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [zeplin({ key })] });
		const result = await corsair.zeplin.api.projects.list({ limit: 10 });
		expect(Array.isArray(result)).toBe(true);
	});
});
