import { createCorsair } from 'corsair/core';
import { environmentSchema, practiceSchema } from './client';
import { athenahealth } from './index';

const {
	ATHENAHEALTH_LIVE,
	ATHENAHEALTH_CLIENT_ID,
	ATHENAHEALTH_CLIENT_SECRET,
	ATHENAHEALTH_ENVIRONMENT,
	ATHENAHEALTH_PRACTICE_ID,
} = process.env;
const live =
	ATHENAHEALTH_LIVE === '1' &&
	ATHENAHEALTH_CLIENT_ID &&
	ATHENAHEALTH_CLIENT_SECRET &&
	ATHENAHEALTH_ENVIRONMENT &&
	ATHENAHEALTH_PRACTICE_ID;
if (!live)
	process.stderr.write(
		'athenahealth live test skipped. Set ATHENAHEALTH_LIVE=1 and the client, environment and practice variables to run it.\n',
	);

(live ? describe : describe.skip)('athenaOne live API', () => {
	it('lists practice departments', async () => {
		const corsair = createCorsair({
			plugins: [
				athenahealth({
					clientId: ATHENAHEALTH_CLIENT_ID,
					clientSecret: ATHENAHEALTH_CLIENT_SECRET,
					environment: environmentSchema.parse(ATHENAHEALTH_ENVIRONMENT),
					practiceId: practiceSchema.parse(ATHENAHEALTH_PRACTICE_ID),
				}),
			],
		});
		expect(
			await corsair.athenahealth.api.departments.list({ limit: 1 }),
		).toMatchObject({ departments: expect.any(Array) });
	});
});
