import type { z } from 'zod';
import {
	weatherstackEndpointInputSchemas,
	weatherstackEndpointOutputSchemas,
	weatherstackEndpointSchemas,
} from './index';

it('keeps the public schema maps specific to marine.forecast', () => {
	type Input = z.input<
		(typeof weatherstackEndpointInputSchemas)['marine.forecast']
	>;
	const input: Input = {
		latitude: 50.4,
		longitude: -1.3,
		tide: 'yes',
		hourly: 1,
	};
	const data = {
		forecast: [
			{
				date: '2025-01-01',
				tides: [
					{ tideTime: '05:00 AM', tideHeight_mt: '3.2', tide_type: 'HIGH' },
				],
				hourly: [{ time: '0', water_temp: 8 }],
			},
		],
	};
	expect(
		weatherstackEndpointInputSchemas['marine.forecast'].parse(input),
	).toEqual(input);
	expect(
		weatherstackEndpointSchemas['marine.forecast'].input.parse(input),
	).toEqual(input);
	expect(
		weatherstackEndpointOutputSchemas['marine.forecast'].parse(data).forecast[0]
			?.date,
	).toBe('2025-01-01');
	expect(
		weatherstackEndpointSchemas['marine.forecast'].output.parse(data)
			.forecast[0]?.date,
	).toBe('2025-01-01');
});
