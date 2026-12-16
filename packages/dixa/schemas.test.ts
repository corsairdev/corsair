import type { z } from 'zod';
import {
	dixaEndpointInputSchemas,
	dixaEndpointOutputSchemas,
	dixaEndpointSchemas,
} from './index';

it('retains operation-specific schema types for hours.status', () => {
	type Input = z.input<(typeof dixaEndpointInputSchemas)['hours.status']>;
	const input: Input = {
		scheduleId: '99b461a6-89c1-4d4b-8b71-34ba9f812ecc',
		timestamp: '2026-07-01T12:00:00Z',
	};
	const data = { data: { isOpen: true, timestamp: '2026-07-01T12:00:00Z' } };
	expect(dixaEndpointSchemas['hours.status'].input.parse(input)).toEqual(input);
	expect(dixaEndpointInputSchemas['hours.status'].parse(input)).toEqual(input);
	expect(
		dixaEndpointSchemas['hours.status'].output.parse(data).data.isOpen,
	).toBe(true);
	expect(
		dixaEndpointOutputSchemas['hours.status'].parse(data).data.isOpen,
	).toBe(true);
});
