import type { z } from 'zod';
import {
	deepimageEndpointInputSchemas,
	deepimageEndpointOutputSchemas,
	deepimageEndpointSchemas,
} from './index';

it('retains operation-specific schema types for images.submit', () => {
	type Input = z.input<(typeof deepimageEndpointInputSchemas)['images.submit']>;
	const input: Input = {
		url: 'https://deep-image.ai/api-example.png',
		background: { remove: 'auto' },
		output_format: 'png',
	};
	const data = { job: '44d46e9a-c3d5-11ed-af64-0242ac1f000f' };
	// Only a top type accepts unknown. A concrete fixture alone would also fit a widened schema.
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof deepimageEndpointOutputSchemas)['images.submit']>
	> = true;
	expect(typed).toBe(true);
	expect(deepimageEndpointSchemas['images.submit'].input.parse(input)).toEqual(
		input,
	);
	expect(deepimageEndpointInputSchemas['images.submit'].parse(input)).toEqual(
		input,
	);
	expect(deepimageEndpointSchemas['images.submit'].output.parse(data).job).toBe(
		'44d46e9a-c3d5-11ed-af64-0242ac1f000f',
	);
	expect(deepimageEndpointOutputSchemas['images.submit'].parse(data).job).toBe(
		'44d46e9a-c3d5-11ed-af64-0242ac1f000f',
	);
});
