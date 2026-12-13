import type { z } from 'zod';
import {
	screenshotbaseEndpointInputSchemas,
	screenshotbaseEndpointOutputSchemas,
	screenshotbaseEndpointSchemas,
} from './index';

it('retains operation-specific schema types for jobs.createHosted', () => {
	type Input = z.input<
		(typeof screenshotbaseEndpointInputSchemas)['jobs.createHosted']
	>;
	const input: Input = {
		url: 'https://example.org/',
		format: 'png',
		full_page: true,
		viewport_device: 'iphone-15-pro',
		idempotencyKey: 'catalog-shot-1',
	};
	const data = {
		job_id: '631442883836252160',
		status: 'queued',
		format: 'png',
		sandbox: false,
		quota: { charged: 1, refunded: 0 },
		links: {
			self: 'https://api.screenshotbase.com/v1/jobs/631442883836252160',
			result: null,
		},
	};
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: // A schema accepting arbitrary output would make this type check vacuous.
			unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof screenshotbaseEndpointOutputSchemas)['jobs.createHosted']>
	> = true;
	expect(typed).toBe(true);
	expect(
		screenshotbaseEndpointSchemas['jobs.createHosted'].input.parse(input),
	).toEqual(input);
	expect(
		screenshotbaseEndpointInputSchemas['jobs.createHosted'].parse(input),
	).toEqual(input);
	expect(
		screenshotbaseEndpointSchemas['jobs.createHosted'].output.parse(data)
			.job_id,
	).toBe('631442883836252160');
	expect(
		screenshotbaseEndpointOutputSchemas['jobs.createHosted'].parse(data).job_id,
	).toBe('631442883836252160');
});
