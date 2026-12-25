import { hidden, refuseHidden } from './address';

test.each([
	['https://example.org', 'https://example.org'],
	['https://example.org/', 'https://example.org'],
	['https://example.org/private/..', 'https://example.org'],
	['https://example.org/hook', 'https://example.org/[set]'],
	['https://example.org/?token=x', 'https://example.org/[set]'],
	['https://example.org/#x', 'https://example.org/[set]'],
	['https://bob:pw123@example.org/a?b=c', 'https://example.org/[set]'],
	['https://bob:pw123@example.org', 'https://example.org/[set]'],
	['bob:pw123@example.org/a', '[set]'],
	['not an address', '[set]'],
	['', ''],
	[undefined, undefined],
])('shows %s as %s', (raw, shown) => {
	expect(hidden(raw)).toBe(shown);
});

test('refuses the mark as a value, also encoded', () => {
	for (const value of [
		'[set]',
		'https://example.org/a?token=[set]',
		'https://example.org/a?token=%5Bset%5D',
		'https://example.org/a?token=%5bset]',
		'https://example.org/a?token=%255Bset%255D',
		'https://example.org/a?token=%5B%73et%5D',
		'https://example.org/a?token=%25255B%252573e%74]',
		{ 'X-Secret': '[set]' },
		['https://example.org', '[set]'],
	])
		expect(() => refuseHidden(undefined, value)).toThrow('stands for a value');
	expect(() =>
		refuseHidden(undefined, 'https://example.org/set?a=[b]&c=100%&d=%zz'),
	).not.toThrow();
});

test('reads a long address in a moment', () => {
	const started = Date.now();
	refuseHidden(`https://example.org/${'%3'.repeat(50_000)}2`);
	expect(Date.now() - started).toBeLessThan(1000);
});
