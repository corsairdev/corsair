import { hidden, refuseHidden } from './address';

test.each([
	['https://example.org', 'https://example.org'],
	['https://example.org:8443/', 'https://example.org:8443/'],
	['https://example.org/hook/TOKEN', 'https://example.org/[set]'],
	['https://example.org/?token=x&y', 'https://example.org/[set]'],
	['https://user:pass@example.org', 'https://example.org/[set]'],
	['https://user:pa@ss@example.org/a@b', 'https://example.org/[set]'],
	['https://example.org/#token', 'https://example.org/[set]'],
	['https://example.org/TOKEN/..', 'https://example.org/[set]'],
	['https://example.org\\TOKEN\\..', 'https://example.org/[set]'],
	['https://example.org?', 'https://example.org/[set]'],
	['example.org/hook/TOKEN', '[set]'],
	['data:text/plain,TOKEN', '[set]'],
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
