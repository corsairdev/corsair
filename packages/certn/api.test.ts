import { createCorsair } from 'corsair/core';
import { regionSchema } from './client';
import { certn } from './index';

const { CERTN_LIVE, CERTN_API_KEY, CERTN_REGION } = process.env;
const live = CERTN_LIVE === '1' && CERTN_API_KEY && CERTN_REGION;
if (!live)
	process.stderr.write(
		'Certn live test skipped. Set CERTN_LIVE=1, CERTN_API_KEY, and CERTN_REGION to run it.\n',
	);

(live ? describe : describe.skip)('CertnCentric live API', () => {
	it('lists screening cases visible to the API key', async () => {
		const corsair = createCorsair({
			plugins: [
				certn({ key: CERTN_API_KEY, region: regionSchema.parse(CERTN_REGION) }),
			],
		});
		expect(await corsair.certn.api.cases.list({ pageSize: 1 })).toMatchObject({
			results: expect.any(Array),
		});
	});
});
