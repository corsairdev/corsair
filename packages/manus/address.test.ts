import { hidden, refuseHidden } from './address';

test.each([
	['https://example.org/hook', 'https://example.org/hook'],
	[
		'https://example.org/a?token=x&y',
		'https://example.org/a?token=[set]&[set]',
	],
	['https://user:pass@example.org/a', 'https://[set]@example.org/a'],
	['https://user:pa@ss@example.org/a@b', 'https://[set]@example.org/a@b'],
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
		{ 'X-Secret': '[set]' },
		['https://example.org', '[set]'],
	])
		expect(() => refuseHidden(undefined, value)).toThrow('stands for a value');
	expect(() =>
		refuseHidden(undefined, 'https://example.org/set?a=[b]'),
	).not.toThrow();
});
