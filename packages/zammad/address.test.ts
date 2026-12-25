import { hidden, refuseHidden } from './address';

test.each([
	['https://example.org', 'https://example.org'],
	['https://example.org:8080/', 'https://example.org:8080/'],
	['https://example.org/hook/t0ken', 'https://example.org/[set]'],
	['https://example.org?token=x&y', 'https://example.org/[set]'],
	['https://example.org#token', 'https://example.org/[set]'],
	['https://user:pass@example.org/a', 'https://[set]@example.org/[set]'],
	['https://user:pa@ss@example.org/a@b', 'https://[set]@example.org/[set]'],
	['https://user:pa/ss@example.org', 'https://[set]/[set]'],
	['https:user:pass@example.org/a', 'https:[set]@example.org/[set]'],
	['https:\\\\user:pass@example.org\\a', 'https:\\\\[set]@example.org/[set]'],
	['htt\nps:\t//user:pass@example.org', 'https://[set]@example.org'],
	[
		'awssqs://key:secret@sqs.example.org/1/q',
		'awssqs://[set]@sqs.example.org/[set]',
	],
	['https://[2001:db8::1]:8080/a', 'https://[2001:db8::1]:8080/[set]'],
	['user:pass@example.org', '[set]@example.org'],
	[undefined, undefined],
])('shows %s as %s', (raw, shown) => {
	expect(hidden(raw)).toBe(shown);
});

test('refuses a value that is encoded too often to be checked', () => {
	const deep = `https://example.org/a?token=${'%25'.repeat(11)}%33${'3'.repeat(9)}5Bset%5D`;
	expect(() => refuseHidden(deep)).toThrow('encoded too many times');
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
