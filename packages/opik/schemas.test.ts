import type { z } from 'zod';
import {
	opikEndpointInputSchemas,
	opikEndpointOutputSchemas,
	opikEndpointSchemas,
} from './index';

it('retains operation-specific schema types for projects.list', () => {
	type Input = z.input<(typeof opikEndpointInputSchemas)['projects.list']>;
	const input: Input = { page: 1, size: 10 };
	const data = {
		content: [
			{ name: 'Evaluation', id: '12345678-1234-4123-8123-123456789012' },
		],
		page: 1,
		size: 1,
		total: 1,
	};
	expect(opikEndpointSchemas['projects.list'].input.parse(input)).toEqual(
		input,
	);
	expect(opikEndpointInputSchemas['projects.list'].parse(input)).toEqual(input);
	expect(
		opikEndpointSchemas['projects.list'].output.parse(data).content[0]?.name,
	).toBe('Evaluation');
	expect(
		opikEndpointOutputSchemas['projects.list'].parse(data).content[0]?.name,
	).toBe('Evaluation');
});
