import { isPublicAddress } from './public-address';

it.each([
	{ address: '127.0.0.1', family: 4 },
	{ address: '10.1.0.1', family: 4 },
	{ address: '169.254.1.1', family: 4 },
	{ address: '100.64.0.2', family: 4 },
	{ address: '::1', family: 6 },
	{ address: '::ffff:192.168.0.1', family: 6 },
	{ address: 'fe80::5', family: 6 },
	{ address: 'fc00::5', family: 6 },
])('rejects reserved addresses supplied by DNS: $address', (entry) => {
	expect(isPublicAddress(entry)).toBe(false);
});

it.each([
	{ address: '8.8.8.8', family: 4 },
	{ address: '2606:4700:4700::1111', family: 6 },
])('allows public addresses supplied by DNS: $address', (entry) => {
	expect(isPublicAddress(entry)).toBe(true);
});
