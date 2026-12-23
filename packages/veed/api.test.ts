import { createCorsair } from 'corsair/core';
import { veed } from './index';

const live = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = live ? process.env.VEED_API_KEY : undefined;
const jobId = live ? process.env.VEED_FABRIC_JOB_ID : undefined;
if (!key || !jobId)
	process.stderr.write(
		'Skipping VEED live API tests. Set CORSAIR_PLUGIN_LIVE=1, VEED_API_KEY and VEED_FABRIC_JOB_ID to enable them.\n',
	);

(key && jobId ? describe : describe.skip)('VEED live API', () => {
	it('checks a previously submitted Fabric job', async () => {
		const client = createCorsair({ plugins: [veed({ key })] });
		expect(await client.veed.api.fabric.get({ job_id: jobId! })).toMatchObject({
			data: { job_id: jobId },
		});
	});
});
