import type { z } from 'zod';
import {
	data247EndpointInputSchemas,
	data247EndpointOutputSchemas,
	data247EndpointSchemas,
} from './index';

it('retains operation-specific schema types for verification.phone', () => {
	type Input = z.input<
		(typeof data247EndpointInputSchemas)['verification.phone']
	>;
	const input: Input = { phone: '12025550123' };
	const data = {
		response: {
			status: 'OK',
			results: [{ phone: '12025550123', active: 'YES', confidence: 'high' }],
		},
	};
	expect(
		data247EndpointSchemas['verification.phone'].input.parse(input),
	).toEqual(input);
	expect(
		data247EndpointInputSchemas['verification.phone'].parse(input),
	).toEqual(input);
	expect(
		data247EndpointSchemas['verification.phone'].output.parse(data).response
			.results[0]?.active,
	).toBe('YES');
	expect(
		data247EndpointOutputSchemas['verification.phone'].parse(data).response
			.results[0]?.active,
	).toBe('YES');
});
