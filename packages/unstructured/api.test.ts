import { createCorsair } from 'corsair/core';
import { unstructured } from './index';

const enabled =
	process.env.UNSTRUCTURED_LIVE === '1' && process.env.UNSTRUCTURED_API_KEY;
if (!enabled)
	process.stderr.write(
		'Skipping Unstructured live reads. Set UNSTRUCTURED_LIVE=1 and UNSTRUCTURED_API_KEY.\n',
	);
(enabled ? it : it.skip)(
	'reads the connected Unstructured account',
	async () => {
		const {
			unstructured: { api },
		} = createCorsair({
			plugins: [unstructured({ key: process.env.UNSTRUCTURED_API_KEY })],
		});
		const { jobs } = await api.jobs.list({ limit: 1 });
		expect(Array.isArray(jobs)).toBe(true);
		if (jobs[0])
			expect(
				(await api.jobs.get({ jobId: jobs[0].id })).id === jobs[0].id,
			).toBe(true);
	},
	60000,
);
