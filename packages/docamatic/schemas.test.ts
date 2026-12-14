import type { z } from 'zod';
import {
	docamaticEndpointInputSchemas,
	docamaticEndpointOutputSchemas,
	docamaticEndpointSchemas,
} from './index';

it('retains operation-specific schema types for credits.get', () => {
	type Input = z.input<(typeof docamaticEndpointInputSchemas)['credits.get']>;
	const input: Input = {};
	const data = {
		production: { limit: 1000, used: 250, remaining: 750 },
		test: { limit: 1000, used: 0, remaining: 1000 },
	};
	expect(docamaticEndpointSchemas['credits.get'].input.parse(input)).toEqual(
		input,
	);
	expect(docamaticEndpointInputSchemas['credits.get'].parse(input)).toEqual(
		input,
	);
	expect(
		docamaticEndpointSchemas['credits.get'].output.parse(data).production
			.remaining,
	).toBe(750);
	expect(
		docamaticEndpointOutputSchemas['credits.get'].parse(data).production
			.remaining,
	).toBe(750);
});
