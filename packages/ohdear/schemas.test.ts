import type { z } from 'zod';
import {
	ohdearEndpointInputSchemas,
	ohdearEndpointOutputSchemas,
	ohdearEndpointSchemas,
} from './index';

it('retains operation-specific schema types for monitors.get', () => {
	type Input = z.input<(typeof ohdearEndpointInputSchemas)['monitors.get']>;
	const input: Input = { monitorId: 1 };
	const data = {
		id: 1,
		type: 'http',
		label: 'Demo',
		summarized_check_result: 'succeeded',
		checks: [
			{ id: 10, type: 'uptime', enabled: true, latest_run_result: 'succeeded' },
		],
	};
	expect(ohdearEndpointSchemas['monitors.get'].input.parse(input)).toEqual(
		input,
	);
	expect(ohdearEndpointInputSchemas['monitors.get'].parse(input)).toEqual(
		input,
	);
	expect(
		ohdearEndpointSchemas['monitors.get'].output.parse(data).checks?.[0]
			?.enabled,
	).toBe(true);
	expect(
		ohdearEndpointOutputSchemas['monitors.get'].parse(data).checks?.[0]
			?.enabled,
	).toBe(true);
});
