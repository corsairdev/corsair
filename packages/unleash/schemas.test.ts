import type { z } from 'zod';
import {
	unleashEndpointInputSchemas,
	unleashEndpointOutputSchemas,
	unleashEndpointSchemas,
} from './index';

it('retains operation-specific schema types for projects.list', () => {
	type Input = z.input<(typeof unleashEndpointInputSchemas)['projects.list']>;
	const input: Input = { archived: false };
	const data = {
		version: 1,
		projects: [{ name: 'Search', id: 'search', featureCount: 5 }],
	};
	expect(unleashEndpointSchemas['projects.list'].input.parse(input)).toEqual(
		input,
	);
	expect(unleashEndpointInputSchemas['projects.list'].parse(input)).toEqual(
		input,
	);
	expect(
		unleashEndpointSchemas['projects.list'].output.parse(data).projects[0]
			?.name,
	).toBe('Search');
	expect(
		unleashEndpointOutputSchemas['projects.list'].parse(data).projects[0]?.name,
	).toBe('Search');
});
