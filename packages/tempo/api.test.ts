import { createCorsair } from 'corsair/core';
import { regionSchema } from './client';
import { tempo } from './index';

const { TEMPO_LIVE, TEMPO_API_KEY, TEMPO_REGION } = process.env;
const live = TEMPO_LIVE === '1' && TEMPO_API_KEY;
if (!live)
	process.stderr.write(
		'Tempo live test skipped. Set TEMPO_LIVE=1 and TEMPO_API_KEY to run it.\n',
	);

(live ? describe : describe.skip)('Tempo Timesheets Cloud live API', () => {
	it('lists worklogs visible to the API integration token', async () => {
		const corsair = createCorsair({
			plugins: [
				tempo({
					key: TEMPO_API_KEY,
					region: regionSchema.parse(TEMPO_REGION ?? 'global'),
				}),
			],
		});
		expect(await corsair.tempo.api.worklogs.list({ limit: 1 })).toMatchObject({
			results: expect.any(Array),
		});
	});
});
