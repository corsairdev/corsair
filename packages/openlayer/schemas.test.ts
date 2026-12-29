import type { z } from 'zod';
import {
	openlayerEndpointInputSchemas,
	openlayerEndpointOutputSchemas,
	openlayerEndpointSchemas,
} from './index';

it('retains operation-specific schema types for projects.list', () => {
	type Input = z.input<(typeof openlayerEndpointInputSchemas)['projects.list']>;
	const input: Input = { page: 1, perPage: 10 };
	const data = {
		items: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				workspaceId: '12345678-1234-4123-8123-123456789012',
				name: 'Demo',
				taskType: 'llm-base',
			},
		],
	};
	expect(openlayerEndpointSchemas['projects.list'].input.parse(input)).toEqual(
		input,
	);
	expect(openlayerEndpointInputSchemas['projects.list'].parse(input)).toEqual(
		input,
	);
	expect(
		openlayerEndpointSchemas['projects.list'].output.parse(data).items[0]?.name,
	).toBe('Demo');
	expect(
		openlayerEndpointOutputSchemas['projects.list'].parse(data).items[0]?.name,
	).toBe('Demo');
});
