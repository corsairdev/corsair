import type { z } from 'zod';
import {
	landbotEndpointInputSchemas,
	landbotEndpointOutputSchemas,
	landbotEndpointSchemas,
} from './index';

it('retains operation-specific schema types for channels.list', () => {
	type Input = z.input<(typeof landbotEndpointInputSchemas)['channels.list']>;
	const input: Input = { limit: 10, offset: 0 };
	const data = {
		success: true,
		total: 1,
		channels: [{ id: 42, name: 'Help', type: 'landbot' }],
	};
	expect(landbotEndpointSchemas['channels.list'].input.parse(input)).toEqual(
		input,
	);
	expect(landbotEndpointInputSchemas['channels.list'].parse(input)).toEqual(
		input,
	);
	expect(
		landbotEndpointSchemas['channels.list'].output.parse(data).channels[0]
			?.name,
	).toBe('Help');
	expect(
		landbotEndpointOutputSchemas['channels.list'].parse(data).channels[0]?.name,
	).toBe('Help');
});
