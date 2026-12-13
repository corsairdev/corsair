import type { z } from 'zod';
import {
	holidayapiEndpointInputSchemas,
	holidayapiEndpointOutputSchemas,
	holidayapiEndpointSchemas,
} from './index';

it('retains operation-specific schema types for workdays.offset', () => {
	type Input = z.input<
		(typeof holidayapiEndpointInputSchemas)['workdays.offset']
	>;
	const input: Input = { country: 'US', start: '2025-01-06', days: -1 };
	const data = {
		status: 200,
		workday: { date: '2025-01-03', weekday: { name: 'Friday', numeric: '5' } },
	};
	expect(
		holidayapiEndpointSchemas['workdays.offset'].input.parse(input),
	).toEqual(input);
	expect(
		holidayapiEndpointInputSchemas['workdays.offset'].parse(input),
	).toEqual(input);
	expect(
		holidayapiEndpointSchemas['workdays.offset'].output.parse(data).workday
			.date,
	).toBe('2025-01-03');
	expect(
		holidayapiEndpointOutputSchemas['workdays.offset'].parse(data).workday.date,
	).toBe('2025-01-03');
});
