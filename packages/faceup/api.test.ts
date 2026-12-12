import { createCorsair } from 'corsair/core';
import { faceup } from './index';

const key = process.env.FACEUP_API_KEY;
const region = process.env.FACEUP_REGION;
const live = process.env.FACEUP_LIVE === '1' && key && region;

if (!live)
	process.stderr.write(
		'Skipping FaceUp live tests. Set FACEUP_LIVE=1, FACEUP_API_KEY and FACEUP_REGION to enable them.\n',
	);

(live ? describe : describe.skip)('FaceUp live API', () => {
	it('reads aggregate case counts', async () => {
		const corsair = createCorsair({ plugins: [faceup({ key, region })] });
		const result = await corsair.faceup.api.statistics.get({
			fields: ['reportsCount'],
		});
		expect(typeof result.reportsCount).toBe('number');
	});
});
