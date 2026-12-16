import { createCorsair } from 'corsair/core';
import { leadmagic } from './index';

const key = process.env.LEADMAGIC_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping LeadMagic live tests. Set LEADMAGIC_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('LeadMagic live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [leadmagic({ key })] });
		const result = await corsair.leadmagic.api.credits.get({});
		expect(result.credits).toBeDefined();
	});
});
