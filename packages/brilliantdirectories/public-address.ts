import type { LookupAddress } from 'node:dns';
import { lookup } from 'node:dns';
import type { LookupFunction } from 'node:net';
import { BlockList } from 'node:net';

const reserved = new BlockList();
const globalV6 = new BlockList();
globalV6.addSubnet('2000::', 3, 'ipv6');

for (const [address, prefix] of [
	['0.0.0.0', 8],
	['10.0.0.0', 8],
	['100.64.0.0', 10],
	['127.0.0.0', 8],
	['169.254.0.0', 16],
	['172.16.0.0', 12],
	['192.0.0.0', 24],
	['192.0.2.0', 24],
	['192.88.99.0', 24],
	['192.168.0.0', 16],
	['198.18.0.0', 15],
	['198.51.100.0', 24],
	['203.0.113.0', 24],
	['224.0.0.0', 3],
] as const)
	reserved.addSubnet(address, prefix, 'ipv4');

for (const [address, prefix] of [
	['2001::', 23],
	['2001:db8::', 32],
	['2002::', 16],
	['3fff::', 20],
] as const)
	reserved.addSubnet(address, prefix, 'ipv6');

export function isPublicAddress({ address, family }: LookupAddress): boolean {
	return family === 4
		? !reserved.check(address, 'ipv4')
		: family === 6 &&
				globalV6.check(address, 'ipv6') &&
				!reserved.check(address, 'ipv6');
}

/** Undici uses these exact resolved addresses for the TLS connection. */
export const lookupPublicAddresses: LookupFunction = (
	hostname,
	options,
	callback,
) => {
	lookup(
		hostname,
		{ all: true, family: options.family },
		(error, addresses) => {
			if (error) return callback(error, '', 0);
			const first = addresses[0];
			if (!first || addresses.some((entry) => !isPublicAddress(entry))) {
				return callback(
					Object.assign(
						new Error('Directory site resolved to a non-public address'),
						{ code: 'EACCES' },
					),
					'',
					0,
				);
			}
			if (options.all) callback(null, addresses);
			else callback(null, first.address, first.family);
		},
	);
};
