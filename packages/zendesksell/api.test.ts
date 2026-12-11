import { createCorsair } from 'corsair/core';
import { zendesksell } from './index';

const key = process.env.ZENDESKSELL_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Zendesk Sell live tests. Set ZENDESKSELL_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Zendesk Sell live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [zendesksell({ key })] });
		const result = await corsair.zendesksell.api.account.get({});
		expect(result).toHaveProperty('data.id');
	});
});
