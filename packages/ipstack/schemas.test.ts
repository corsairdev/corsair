import type { z } from 'zod';
import {
	ipstackEndpointInputSchemas,
	ipstackEndpointOutputSchemas,
	ipstackEndpointSchemas,
} from './index';

it('keeps the public schema maps specific to addresses.bulk', () => {
	type Input = z.input<(typeof ipstackEndpointInputSchemas)['addresses.bulk']>;
	// @ts-expect-error This operation requires arguments even though other operations accept {}.
	const missing: Input = {};
	expect(
		ipstackEndpointSchemas['addresses.bulk'].input.safeParse(missing).success,
	).toBe(false);
	const input: Input = { ips: ['192.0.2.1', '2001:db8::1'], hostname: 0 };
	const data = [
		{
			ip: '192.0.2.1',
			type: 'ipv4',
			city: null,
			latitude: null,
			longitude: null,
		},
		{ ip: '2001:db8::1', type: 'ipv6', currency: null },
	];
	expect(ipstackEndpointInputSchemas['addresses.bulk'].parse(input)).toEqual(
		input,
	);
	expect(ipstackEndpointSchemas['addresses.bulk'].input.parse(input)).toEqual(
		input,
	);
	expect(
		ipstackEndpointOutputSchemas['addresses.bulk'].parse(data).length,
	).toBe(2);
	expect(
		ipstackEndpointSchemas['addresses.bulk'].output.parse(data).length,
	).toBe(2);
});
