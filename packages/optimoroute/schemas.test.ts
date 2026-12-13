import type { z } from 'zod';
import {
	optimorouteEndpointInputSchemas,
	optimorouteEndpointOutputSchemas,
	optimorouteEndpointSchemas,
} from './index';

it('retains operation-specific schema types for routes.list', () => {
	type Input = z.input<(typeof optimorouteEndpointInputSchemas)['routes.list']>;
	const input: Input = { date: '2026-01-02', driverSerial: '011' };
	const data = {
		success: true,
		routes: [
			{ driverSerial: '011', stops: [{ stopNumber: 1, orderNo: 'ORD001' }] },
		],
	};
	expect(optimorouteEndpointSchemas['routes.list'].input.parse(input)).toEqual(
		input,
	);
	expect(optimorouteEndpointInputSchemas['routes.list'].parse(input)).toEqual(
		input,
	);
	expect(
		optimorouteEndpointSchemas['routes.list'].output.parse(data).routes[0]
			?.stops[0]?.orderNo,
	).toBe('ORD001');
	expect(
		optimorouteEndpointOutputSchemas['routes.list'].parse(data).routes[0]
			?.stops[0]?.orderNo,
	).toBe('ORD001');
});
