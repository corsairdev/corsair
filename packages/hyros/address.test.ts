import { hidden } from './address';

test.each([
	['https://bob:pw123@host.example/hook', 'https://host.example/[set]'],
	['https://bob:pw@12/3@host.example/hook', 'https://0.0.0.12/[set]'],
	['https://host.example/hook/s3cr3t', 'https://host.example/[set]'],
	['https://host.example/?token=s3cr3t', 'https://host.example/[set]'],
	['https://host.example/#s3cr3t', 'https://host.example/[set]'],
	// Read as an address, the key in these is gone before anyone looks for it.
	['https://host.example/s3cr3t/..', 'https://host.example/[set]'],
	['https://host.example/s3cr3t/%2e%2e/', 'https://host.example/[set]'],
	['https://host.example\\s3cr3t\\..', 'https://host.example/[set]'],
	['https://host.example/', 'https://host.example/'],
	['https://host.example', 'https://host.example'],
	['s3cr3t', '[set]'],
	['', ''],
	[null, null],
])('shows %s as %s', (saved, shown) => {
	expect(hidden(saved)).toBe(shown);
});
