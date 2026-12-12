import { createCorsair } from 'corsair/core';
import { stackby } from './index';

const key = process.env.STACKBY_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Stackby live tests. Set STACKBY_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Stackby live API', () => {
	it('lists the current user’s workspaces', async () => {
		const corsair = createCorsair({ plugins: [stackby({ key })] });
		const result = await corsair.stackby.api.workspaces.list({});
		expect('data' in result && Array.isArray(result.data)).toBe(true);
	});
});
