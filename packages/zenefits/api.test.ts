import { createCorsair } from 'corsair/core';
import { zenefits } from './index';

const { ZENEFITS_LIVE, ZENEFITS_API_KEY } = process.env;
const live = ZENEFITS_LIVE === '1' && ZENEFITS_API_KEY;
if (!live)
	process.stderr.write(
		'TriNet HR Platform live test skipped. Set ZENEFITS_LIVE=1 and ZENEFITS_API_KEY to run it.\n',
	);

(live ? describe : describe.skip)('TriNet HR Platform live API', () => {
	it('lists the connected companies', async () => {
		const corsair = createCorsair({
			plugins: [zenefits({ key: ZENEFITS_API_KEY })],
		});
		expect(
			await corsair.zenefits.api.companies.list({ limit: 20 }),
		).toMatchObject({ data: { data: expect.any(Array) } });
	});
});
