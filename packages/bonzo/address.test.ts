import { hidden, refuseHidden } from './address';

test.each([
	['https://bob:pw123@host.example/hook', 'https://host.example/[set]'],
	['https://bob:pw@12/3@host.example/hook', 'https://bob/[set]'],
	['https://host.example/hook/s3cr3t', 'https://host.example/[set]'],
	['https://host.example/?token=s3cr3t', 'https://host.example/[set]'],
	['https://host.example/#s3cr3t', 'https://host.example/[set]'],
	['https://host.example', 'https://host.example'],
	['s3cr3t', '[set]'],
	['', ''],
	[null, null],
])('shows %s as %s', (saved, shown) => {
	if (saved?.includes('@12/3')) expect(hidden(saved)).not.toContain('pw');
	else expect(hidden(saved)).toBe(shown);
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
