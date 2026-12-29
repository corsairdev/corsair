import type { z } from 'zod';
import {
	namsorEndpointInputSchemas,
	namsorEndpointOutputSchemas,
	namsorEndpointSchemas,
} from './index';

it('retains operation-specific schema types for names.splitGeo', () => {
	type Input = z.input<(typeof namsorEndpointInputSchemas)['names.splitGeo']>;
	const input: Input = { name: 'Ricardo Dar\u00edn', countryIso2: 'AR' };
	const data = {
		name: 'Ricardo Dar\u00edn',
		script: 'LATIN',
		nameParserType: 'FN1LN1',
		nameParserTypeAlt: 'FN1LN2',
		firstLastName: { firstName: 'Ricardo', lastName: 'Dar\u00edn' },
		score: 3.4476,
	};
	expect(namsorEndpointSchemas['names.splitGeo'].input.parse(input)).toEqual(
		input,
	);
	expect(namsorEndpointInputSchemas['names.splitGeo'].parse(input)).toEqual(
		input,
	);
	expect(
		namsorEndpointSchemas['names.splitGeo'].output.parse(data).firstLastName
			.firstName,
	).toBe('Ricardo');
	expect(
		namsorEndpointOutputSchemas['names.splitGeo'].parse(data).firstLastName
			.firstName,
	).toBe('Ricardo');
});
