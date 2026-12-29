import type { z } from 'zod';
import {
	statuspalEndpointInputSchemas,
	statuspalEndpointOutputSchemas,
	statuspalEndpointSchemas,
} from './index';

it('retains operation-specific schema types for pages.list', () => {
	type Input = z.input<(typeof statuspalEndpointInputSchemas)['pages.list']>;
	const input: Input = { page: 1, per_page: 10 };
	const data = {
		data: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Demo',
				subdomain: 'demo',
			},
		],
	};
	expect(statuspalEndpointSchemas['pages.list'].input.parse(input)).toEqual(
		input,
	);
	expect(statuspalEndpointInputSchemas['pages.list'].parse(input)).toEqual(
		input,
	);
	expect(
		statuspalEndpointSchemas['pages.list'].output.parse(data).data[0]?.name,
	).toBe('Demo');
	expect(
		statuspalEndpointOutputSchemas['pages.list'].parse(data).data[0]?.name,
	).toBe('Demo');
});
