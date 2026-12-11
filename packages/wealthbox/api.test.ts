import { createCorsair } from 'corsair/core';
import { wealthbox } from './index';

const key = process.env.WEALTHBOX_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Wealthbox live tests. Set WEALTHBOX_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Wealthbox live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [wealthbox({ key })] });
		const result = await corsair.wealthbox.api.profile.get({});
		expect(result.id).toBeDefined();
	});
});
