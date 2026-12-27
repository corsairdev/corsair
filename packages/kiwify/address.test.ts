import { hidden, refuseExample, refuseHidden, refusePrinted } from './address';

test.each([
	['https://bob:pw123@host.example/hook', 'https://host.example/[set]'],
	['https://bob:pw@123@host.example/hook', 'https://host.example/[set]'],
	['https://bob:pw@12/3@host.example/hook', 'https://0.0.0.12/[set]'],
	['https://host.example/hook/s3cr3t', 'https://host.example/[set]'],
	['https://host.example/?token=s3cr3t', 'https://host.example/[set]'],
	['https://host.example/#s3cr3t', 'https://host.example/[set]'],
	['https://host.example', 'https://host.example'],
	['https://host.example/', 'https://host.example/'],
	['https://host.example/s3cr3t/..', 'https://host.example/[set]'],
	['https://host.example/./s3cr3t/../', 'https://host.example/[set]'],
	['https:\\\\host.example\\s3cr3t\\..', 'https://host.example/[set]'],
	['s3cr3t', '[set]'],
	['', ''],
	[null, null],
])('shows %s as %s', (saved, shown) => {
	expect(hidden(saved)).toBe(shown);
});

test('refuses to save the mark, also encoded', () => {
	for (const value of [
		'https://host.example/[set]',
		'https://a.example/%5Bset%5D',
		'https://a.example/%255Bset%255D',
	])
		expect(() => refuseHidden(value)).toThrow('Give the whole value');
	expect(() =>
		refuseHidden(undefined, 'https://host.example/hook'),
	).not.toThrow();
});

test('stops early on an address that would take long to decode', () => {
	for (const value of [
		'%'.repeat(9000) + '3'.repeat(9001),
		'%'.repeat(20) + '3'.repeat(21),
		`https://a.acme.test/${'x'.repeat(20_000)}`,
	]) {
		const start = Date.now();
		expect(() => refuseHidden(value)).toThrow(
			'too long, or encoded too many times',
		);
		expect(Date.now() - start).toBeLessThan(500);
	}
	expect(() =>
		refuseHidden(`https://a.acme.test/${'x'.repeat(2000)}`),
	).not.toThrow();
});

test('refuses what stands in the examples', () => {
	for (const value of [
		'https://example.com/hook',
		'https://hooks.example.org',
		'https://EXAMPLE.com./a',
		'jane@example.com',
		'https://bob:pw@example.net/x',
	])
		expect(() => refuseExample(value)).toThrow('only for examples');
	for (const value of [
		undefined,
		'https://hooks.acme.test/example.com',
		'https://myexample.com',
		'jane@acme.test',
		'example',
	])
		expect(() => refuseExample(value)).not.toThrow();
});

test('refuses the printed secret and takes any other', () => {
	expect(() => refusePrinted('use-a-long-random-text')).toThrow(
		'Take one of your own',
	);
	for (const secret of [undefined, 'my-signing-secret.example.com'])
		expect(() => refusePrinted(secret)).not.toThrow();
});
