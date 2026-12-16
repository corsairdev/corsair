import type { z } from 'zod';
import {
	eledopdfEndpointInputSchemas,
	eledopdfEndpointOutputSchemas,
	eledopdfEndpointSchemas,
} from './index';

it('retains operation-specific schema types for templates.list', () => {
	type Input = z.input<(typeof eledopdfEndpointInputSchemas)['templates.list']>;
	const input: Input = { scope: 'Mine', page: 1, limit: 10 };
	const data = {
		templates: [{ id: 'invoice', name: 'Invoice', version: 1 }],
		total: 1,
	};
	expect(eledopdfEndpointSchemas['templates.list'].input.parse(input)).toEqual(
		input,
	);
	expect(eledopdfEndpointInputSchemas['templates.list'].parse(input)).toEqual(
		input,
	);
	expect(
		eledopdfEndpointSchemas['templates.list'].output.parse(data).total,
	).toBe(1);
	expect(
		eledopdfEndpointOutputSchemas['templates.list'].parse(data).total,
	).toBe(1);
});
