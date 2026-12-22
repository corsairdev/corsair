import type { z } from 'zod';
import {
	terraformEndpointInputSchemas,
	terraformEndpointOutputSchemas,
	terraformEndpointSchemas,
} from './index';

it('retains operation-specific schema types for plans.get', () => {
	type Input = z.input<(typeof terraformEndpointInputSchemas)['plans.get']>;
	const input: Input = { planId: 'plan-example' };
	const data = {
		data: {
			type: 'plans',
			id: 'plan-example',
			attributes: {
				status: 'finished',
				'resource-additions': 1,
				'has-changes': true,
			},
		},
	};
	expect(terraformEndpointSchemas['plans.get'].input.parse(input)).toEqual(
		input,
	);
	expect(terraformEndpointInputSchemas['plans.get'].parse(input)).toEqual(
		input,
	);
	expect(
		terraformEndpointSchemas['plans.get'].output.parse(data).data.attributes[
			'resource-additions'
		],
	).toBe(1);
	expect(
		terraformEndpointOutputSchemas['plans.get'].parse(data).data.attributes[
			'resource-additions'
		],
	).toBe(1);
});
