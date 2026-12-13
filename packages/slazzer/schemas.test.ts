import type { z } from 'zod';
import {
	slazzerEndpointInputSchemas,
	slazzerEndpointOutputSchemas,
	slazzerEndpointSchemas,
} from './index';

it('retains operation-specific schema types for images.upscale', () => {
	type Input = z.input<(typeof slazzerEndpointInputSchemas)['images.upscale']>;
	const input: Input = {
		base64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		scale: 4,
	};
	const data = {
		base64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
		mediaType: 'image/png',
	};
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof slazzerEndpointOutputSchemas)['images.upscale']>
	> = true;
	expect(typed).toBe(true);
	expect(slazzerEndpointSchemas['images.upscale'].input.parse(input)).toEqual(
		input,
	);
	expect(slazzerEndpointInputSchemas['images.upscale'].parse(input)).toEqual(
		input,
	);
	expect(
		slazzerEndpointSchemas['images.upscale'].output.parse(data).mediaType,
	).toBe('image/png');
	expect(
		slazzerEndpointOutputSchemas['images.upscale'].parse(data).mediaType,
	).toBe('image/png');
});
