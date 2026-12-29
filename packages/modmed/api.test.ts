import { createCorsair } from 'corsair/core';
import { environmentSchema } from './client';
import { modmed } from './index';

const {
	MODMED_LIVE,
	MODMED_ENVIRONMENT,
	MODMED_FIRM,
	MODMED_API_KEY,
	MODMED_CLIENT_ID,
	MODMED_CLIENT_SECRET,
} = process.env;
const live =
	MODMED_LIVE === '1' &&
	MODMED_ENVIRONMENT &&
	MODMED_FIRM &&
	MODMED_API_KEY &&
	MODMED_CLIENT_ID &&
	MODMED_CLIENT_SECRET;
if (!live)
	process.stderr.write(
		'ModMed live test skipped. Set MODMED_LIVE=1 and the firm, environment and client credential variables to run it.\n',
	);

(live ? describe : describe.skip)('ModMed EMA live API', () => {
	it('reads the configured firm’s capability statement', async () => {
		const corsair = createCorsair({
			plugins: [
				modmed({
					environment: environmentSchema.parse(MODMED_ENVIRONMENT),
					firm: MODMED_FIRM,
					key: MODMED_API_KEY,
					clientId: MODMED_CLIENT_ID,
					clientSecret: MODMED_CLIENT_SECRET,
				}),
			],
		});
		expect(await corsair.modmed.api.metadata.get({})).toMatchObject({
			resourceType: 'CapabilityStatement',
		});
	});
});
