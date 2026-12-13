import type { z } from 'zod';
import {
	photoroomEndpointInputSchemas,
	photoroomEndpointOutputSchemas,
	photoroomEndpointSchemas,
} from './index';

it('retains operation-specific schema types for images.edit', () => {
	type Input = z.input<(typeof photoroomEndpointInputSchemas)['images.edit']>;
	const input: Input = {
		imageUrl: 'https://example.org/item.png',
		removeBackground: true,
		'background.color': 'FFFFFF',
		padding: 0.1,
		outputSize: '800x800',
	};
	const data = {
		pngBase64:
			'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	};
	// Only a top type accepts unknown. A concrete fixture alone would also fit a widened schema.
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof photoroomEndpointOutputSchemas)['images.edit']>
	> = true;
	expect(typed).toBe(true);
	expect(photoroomEndpointSchemas['images.edit'].input.parse(input)).toEqual(
		input,
	);
	expect(photoroomEndpointInputSchemas['images.edit'].parse(input)).toEqual(
		input,
	);
	expect(
		photoroomEndpointSchemas['images.edit'].output.parse(data).pngBase64,
	).toBe(
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	);
	expect(
		photoroomEndpointOutputSchemas['images.edit'].parse(data).pngBase64,
	).toBe(
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	);
});
