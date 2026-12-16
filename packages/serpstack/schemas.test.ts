import type { z } from 'zod';
import {
	serpstackEndpointInputSchemas,
	serpstackEndpointOutputSchemas,
	serpstackEndpointSchemas,
} from './index';

it('retains operation-specific schema types for search.images', () => {
	type Input = z.input<(typeof serpstackEndpointInputSchemas)['search.images']>;
	const input: Input = { query: 'example', type: 'images', images_page: 2 };
	const data = {
		request: { success: true, total_time_taken: 1.23 },
		image_results: [
			{
				position: 1,
				title: 'Example',
				url: 'https://example.org',
				image_url: 'https://example.org/image.jpg',
			},
		],
	};
	expect(serpstackEndpointSchemas['search.images'].input.parse(input)).toEqual(
		input,
	);
	expect(serpstackEndpointInputSchemas['search.images'].parse(input)).toEqual(
		input,
	);
	expect(
		serpstackEndpointSchemas['search.images'].output.parse(data)
			.image_results?.[0]?.image_url,
	).toBe('https://example.org/image.jpg');
	expect(
		serpstackEndpointOutputSchemas['search.images'].parse(data)
			.image_results?.[0]?.image_url,
	).toBe('https://example.org/image.jpg');
});
