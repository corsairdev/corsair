import { deploymentSchema } from './endpoints/types';
import { LOVABLE_PUBLISH_JOB, lovable } from './index';

const plugin = lovable();
const job = plugin.endpointMeta?.['deployments.publish']?.job;

describe('publish job', () => {
	it('polls deployments.get until completed or error', () => {
		expect(job).toEqual(LOVABLE_PUBLISH_JOB);
		expect(job?.status.done).toEqual(['completed']);
		expect(job?.status.failed).toEqual(['error']);
		const terminal = new Set([
			...(job?.status.done ?? []),
			...(job?.status.failed ?? []),
		]);
		expect(terminal.has('running')).toBe(false);
		expect(terminal.has('unknown')).toBe(false);
	});

	it('accepts a status Lovable has not documented yet', () => {
		for (const status of [
			'running',
			'completed',
			'error',
			'unknown',
			'queued',
		]) {
			expect(
				deploymentSchema.safeParse({
					id: 'dep_1',
					status,
					url: null,
					error_message: null,
					error_class: null,
				}).success,
			).toBe(true);
		}
	});
});
