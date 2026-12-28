import { setTimeout as wait } from 'node:timers/promises';
import { createCorsair } from 'corsair/core';
import { uniprot } from './index';

const enabled = process.env.UNIPROT_LIVE === '1';
if (!enabled)
	console.warn(
		'Skipping the live UniProt reads. Set UNIPROT_LIVE=1 to run them.',
	);
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');

(enabled ? describe : describe.skip)('live reads of UniProt', () => {
	const { api } = createCorsair({
		plugins: [uniprot({ permissions: { mode: 'readonly' } })],
	}).uniprot;
	afterEach(() => wait(250));
	let job_id = '';
	it.each(Object.entries(docs.apiExamples))(
		'%s',
		async (id, { args }) => {
			const [group = '', action = ''] = id.split('.');
			// The job in the examples is deleted after a while, so the run's own job is read.
			const input = 'job_id' in args ? { ...args, job_id } : args;
			const reply = await Reflect.get(Reflect.get(api, group), action)(input);
			expect(reply).toBeDefined();
			if (id !== 'idMapping.run') return;
			job_id = reply.jobId;
			// The results can only be read when the job is finished.
			for (let tries = 0; tries < 20; tries++) {
				await wait(2000);
				const { jobStatus } = await api.idMapping.status({ job_id });
				if (jobStatus === 'FINISHED') return;
			}
			throw new Error('The ID mapping did not finish within 40 seconds.');
		},
		60_000,
	);
});
