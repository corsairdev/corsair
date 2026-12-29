import type { z } from 'zod';
import {
	tidycalEndpointInputSchemas,
	tidycalEndpointOutputSchemas,
	tidycalEndpointSchemas,
} from './index';

it('retains operation-specific schema types for bookingTypes.get', () => {
	type Input = z.input<
		(typeof tidycalEndpointInputSchemas)['bookingTypes.get']
	>;
	const input: Input = { bookingType: 7 };
	const data = { data: { id: 7, title: 'Check-in', duration_minutes: 30 } };
	expect(tidycalEndpointSchemas['bookingTypes.get'].input.parse(input)).toEqual(
		input,
	);
	expect(tidycalEndpointInputSchemas['bookingTypes.get'].parse(input)).toEqual(
		input,
	);
	expect(
		tidycalEndpointSchemas['bookingTypes.get'].output.parse(data).data
			.duration_minutes,
	).toBe(30);
	expect(
		tidycalEndpointOutputSchemas['bookingTypes.get'].parse(data).data
			.duration_minutes,
	).toBe(30);
});
