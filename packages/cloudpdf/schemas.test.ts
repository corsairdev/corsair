import type { z } from 'zod';
import {
	cloudpdfEndpointInputSchemas,
	cloudpdfEndpointOutputSchemas,
	cloudpdfEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.verify', () => {
	type Input = z.input<(typeof cloudpdfEndpointInputSchemas)['account.verify']>;
	const input: Input = {};
	const data = { message: 'Authorized', organizationName: 'Acme' };
	expect(cloudpdfEndpointSchemas['account.verify'].input.parse(input)).toEqual(
		input,
	);
	expect(cloudpdfEndpointInputSchemas['account.verify'].parse(input)).toEqual(
		input,
	);
	expect(
		cloudpdfEndpointSchemas['account.verify'].output.parse(data)
			.organizationName,
	).toBe('Acme');
	expect(
		cloudpdfEndpointOutputSchemas['account.verify'].parse(data)
			.organizationName,
	).toBe('Acme');
});
