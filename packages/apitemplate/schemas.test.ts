import type { z } from 'zod';
import {
	apitemplateEndpointInputSchemas,
	apitemplateEndpointOutputSchemas,
	apitemplateEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.get', () => {
	type Input = z.input<(typeof apitemplateEndpointInputSchemas)['account.get']>;
	const input: Input = {};
	const data = {
		status: 'success',
		api_quota: 1000,
		api_remaining: 900,
		api_used: '100.00',
	};
	expect(apitemplateEndpointSchemas['account.get'].input.parse(input)).toEqual(
		input,
	);
	expect(apitemplateEndpointInputSchemas['account.get'].parse(input)).toEqual(
		input,
	);
	expect(
		apitemplateEndpointSchemas['account.get'].output.parse(data).api_remaining,
	).toBe(900);
	expect(
		apitemplateEndpointOutputSchemas['account.get'].parse(data).api_remaining,
	).toBe(900);
});
