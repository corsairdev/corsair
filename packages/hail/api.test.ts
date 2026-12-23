import { createCorsair } from 'corsair/core';
import { hail } from './index';

const key = process.env.HAIL_API_KEY;
const live = process.env.HAIL_LIVE === '1' && key;

if (!live)
	process.stderr.write(
		'Skipping Hail live tests. Set HAIL_LIVE=1 and HAIL_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Hail live API', () => {
	it('reads the authenticated workspace', async () => {
		const corsair = createCorsair({ plugins: [hail({ key })] });
		const response = await corsair.hail.api.account.get({});
		expect(response).toEqual(
			expect.objectContaining({ organization_id: expect.any(String) }),
		);
	});
});
