import { createCorsair } from 'corsair/core';
import { motherduck } from './index';

const key = process.env.MOTHERDUCK_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping MotherDuck live tests. Set MOTHERDUCK_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('MotherDuck live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [motherduck({ key })] });
		const result = await corsair.motherduck.api.users.list({ limit: 1 });
		expect(result).toHaveProperty('users');
	});
});
