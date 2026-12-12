import { createCorsair } from 'corsair/core';
import { namely } from './index';

const { NAMELY_LIVE, NAMELY_COMPANY, NAMELY_API_KEY } = process.env;
const live = NAMELY_LIVE === '1' && NAMELY_COMPANY && NAMELY_API_KEY;
if (!live) {
	process.stderr.write(
		'Namely live test skipped. Set NAMELY_LIVE=1, NAMELY_COMPANY and NAMELY_API_KEY to run it.\n',
	);
}

(live ? describe : describe.skip)('Namely live API', () => {
	it('reads groups for the configured company', async () => {
		const corsair = createCorsair({
			plugins: [namely({ key: NAMELY_API_KEY, company: NAMELY_COMPANY })],
		});
		expect(await corsair.namely.api.groups.list({})).toMatchObject({
			groups: expect.any(Array),
		});
	});
});
