import type { z } from 'zod';
import {
	mediastackEndpointInputSchemas,
	mediastackEndpointOutputSchemas,
	mediastackEndpointSchemas,
} from './index';

it('keeps the public schema maps specific to sources.search', () => {
	type Input = z.input<
		(typeof mediastackEndpointInputSchemas)['sources.search']
	>;
	// @ts-expect-error This operation requires arguments even though other operations accept {}.
	const missing: Input = {};
	expect(
		mediastackEndpointSchemas['sources.search'].input.safeParse(missing)
			.success,
	).toBe(false);
	const input: Input = {
		search: 'example',
		languages: 'en',
		limit: 5,
		offset: 10,
	};
	const data = {
		pagination: { limit: 5, offset: 10, count: 1, total: 42 },
		data: [{ id: 'example', name: 'Example News', url: 'https://example.org' }],
	};
	expect(mediastackEndpointInputSchemas['sources.search'].parse(input)).toEqual(
		input,
	);
	expect(
		mediastackEndpointSchemas['sources.search'].input.parse(input),
	).toEqual(input);
	expect(
		mediastackEndpointOutputSchemas['sources.search'].parse(data).data[0]?.name,
	).toBe('Example News');
	expect(
		mediastackEndpointSchemas['sources.search'].output.parse(data).data[0]
			?.name,
	).toBe('Example News');
});
