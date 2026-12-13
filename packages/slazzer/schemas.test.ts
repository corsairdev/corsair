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
		: // A schema accepting arbitrary output would make this type check vacuous.
			unknown extends T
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

it('offers both optional source controls while requiring exactly one', () => {
	const schema = slazzerEndpointInputSchemas['images.removeBackground'];
	expect(schema).toHaveProperty('shape.source_image_url');
	expect(schema).toHaveProperty('shape.base64');
	const base64 =
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
	const source_image_url = 'https://example.org/logo.png';
	expect(schema.safeParse({ base64 }).success).toBe(true);
	expect(schema.safeParse({ source_image_url }).success).toBe(true);
	expect(schema.safeParse({ base64, source_image_url }).success).toBe(false);
	expect(schema.safeParse({}).success).toBe(false);
});

it('keeps the source choice exclusive in the SDK', () => {
	type Input = z.input<
		(typeof slazzerEndpointInputSchemas)['images.removeBackground']
	>;
	type Both = { source_image_url: string; base64: string };
	const missing: {} extends Input ? true : false = false;
	const duplicate: Both extends Input ? true : false = false;
	expect([missing, duplicate]).toEqual([false, false]);
});
