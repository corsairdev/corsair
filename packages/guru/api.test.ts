import { createCorsair } from 'corsair/core';
import { guru } from './index';

const username = process.env.GURU_USERNAME;
const key = username && process.env.GURU_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Guru live tests. Set GURU_USERNAME and GURU_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Guru live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [guru({ key, username })] });
		const result = await corsair.guru.api.teams.list({});
		expect('data' in result && Array.isArray(result.data)).toBe(true);
	});
});
