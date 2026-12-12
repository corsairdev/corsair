import { createCorsair } from 'corsair/core';
import { anydb } from './index';

const key = process.env.ANYDB_API_KEY;
const email = process.env.ANYDB_EMAIL;

if (!key || !email)
	process.stderr.write(
		'Skipping AnyDB live tests. Set ANYDB_API_KEY and ANYDB_EMAIL to enable them.\n',
	);

(key && email ? describe : describe.skip)('AnyDB live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [anydb({ key, email })] });
		const result = await corsair.anydb.api.teams.list({});
		expect(result).toHaveProperty('status', 'success');
	});
});
