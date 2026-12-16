import type { z } from 'zod';
import {
	activepiecesEndpointInputSchemas,
	activepiecesEndpointOutputSchemas,
	activepiecesEndpointSchemas,
} from './index';

it('retains operation-specific schema types for projects.list', () => {
	type Input = z.input<
		(typeof activepiecesEndpointInputSchemas)['projects.list']
	>;
	const input: Input = { limit: 10 };
	const data = {
		data: [
			{ id: 'aaaaaaaaaaaaaaaaaaaaa', displayName: 'Example', type: 'TEAM' },
		],
		next: null,
	};
	expect(
		activepiecesEndpointSchemas['projects.list'].input.parse(input),
	).toEqual(input);
	expect(
		activepiecesEndpointInputSchemas['projects.list'].parse(input),
	).toEqual(input);
	expect(
		activepiecesEndpointSchemas['projects.list'].output.parse(data).data[0]
			?.displayName,
	).toBe('Example');
	expect(
		activepiecesEndpointOutputSchemas['projects.list'].parse(data).data[0]
			?.displayName,
	).toBe('Example');
});
