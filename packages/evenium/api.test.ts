import { createCorsair } from 'corsair/core';
import { evenium } from './index';

const key = process.env.EVENIUM_API_KEY;
const live = process.env.EVENIUM_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping Evenium live tests. Set EVENIUM_LIVE=1 and EVENIUM_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Evenium live API', () => {
	it('calls events.list', async () => {
		const corsair = createCorsair({ plugins: [evenium({ key })] });
		const result = await corsair.evenium.api.events.list({});
		expect(result).toBeDefined();
	});
});
