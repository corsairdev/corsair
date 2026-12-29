import type { z } from 'zod';
import {
	exceptionlessEndpointInputSchemas,
	exceptionlessEndpointOutputSchemas,
	exceptionlessEndpointSchemas,
} from './index';

it('retains operation-specific schema types for projects.list', () => {
	type Input = z.input<
		(typeof exceptionlessEndpointInputSchemas)['projects.list']
	>;
	const input: Input = { page: 1, limit: 10 };
	const data = [
		{
			id: 'bbbbbbbbbbbbbbbbbbbbbbbb',
			name: 'Example',
			organization_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
			event_count: 5,
		},
	];
	expect(
		exceptionlessEndpointSchemas['projects.list'].input.parse(input),
	).toEqual(input);
	expect(
		exceptionlessEndpointInputSchemas['projects.list'].parse(input),
	).toEqual(input);
	expect(
		exceptionlessEndpointSchemas['projects.list'].output.parse(data)[0]
			?.event_count,
	).toBe(5);
	expect(
		exceptionlessEndpointOutputSchemas['projects.list'].parse(data)[0]
			?.event_count,
	).toBe(5);
});
