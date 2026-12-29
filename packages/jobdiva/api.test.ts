import { createCorsair } from 'corsair/core';
import { jobdiva } from './index';

const key = process.env.JOBDIVA_API_KEY;
const clientId = Number(process.env.JOBDIVA_CLIENT_ID);
const userName = process.env.JOBDIVA_USER_NAME;

if (!key || !userName || !Number.isSafeInteger(clientId) || clientId <= 0) {
	process.stderr.write(
		'Skipping JobDiva live tests. Set JOBDIVA_API_KEY, JOBDIVA_CLIENT_ID and JOBDIVA_USER_NAME to enable them.\n',
	);
}

(key && userName && Number.isSafeInteger(clientId) && clientId > 0
	? describe
	: describe.skip)('JobDiva live API', () => {
	it('returns the configured divisions', async () => {
		const corsair = createCorsair({
			plugins: [jobdiva({ key, clientId, userName })],
		});
		await expect(
			corsair.jobdiva.api.divisions.getDivisions({}),
		).resolves.toBeDefined();
	});
});
