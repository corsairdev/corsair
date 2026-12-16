import type { z } from 'zod';
import {
	icons8EndpointInputSchemas,
	icons8EndpointOutputSchemas,
	icons8EndpointSchemas,
} from './index';

it('retains operation-specific schema types for icons.metadata', () => {
	type Input = z.input<(typeof icons8EndpointInputSchemas)['icons.metadata']>;
	const input: Input = { id: '9671', language: 'en-US' };
	const data = {
		success: true,
		icon: {
			id: '9671',
			name: 'Cart',
			platform: 'ios7',
			category: 'shopping',
			isAnimated: false,
		},
	};
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: // Only the top type detects a schema widened to accept every value.
			unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof icons8EndpointOutputSchemas)['icons.metadata']>
	> = true;
	expect(typed).toBe(true);
	expect(icons8EndpointSchemas['icons.metadata'].input.parse(input)).toEqual(
		input,
	);
	expect(icons8EndpointInputSchemas['icons.metadata'].parse(input)).toEqual(
		input,
	);
	expect(
		icons8EndpointSchemas['icons.metadata'].output.parse(data).icon.id,
	).toBe('9671');
	expect(
		icons8EndpointOutputSchemas['icons.metadata'].parse(data).icon.id,
	).toBe('9671');
});
