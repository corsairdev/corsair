import { maskFeatheryOutput, scrubFeatheryError } from './privacy';

it('redacts private links after adjacent URL starts in errors and results', () => {
	const text =
		'https://public.example/?q=1,https://files.example/?token=private-value';
	expect(maskFeatheryOutput(text, 'fixture-key')).toBe('[REDACTED]');
	expect(scrubFeatheryError({ message: text }, [], [])).toEqual({
		message: '[REDACTED]',
	});
});

it('masks numeric and punctuation-only credentials in returned diagnostics', () => {
	expect(
		scrubFeatheryError(
			{ message: 'PIN 7942 and passcode !!! rejected', details: [7942, 521] },
			[],
			[{ PIN: 7942, passcode: '!!!', total: 521 }],
		),
	).toEqual({
		message: 'PIN [REDACTED] and passcode [REDACTED] rejected',
		details: ['[REDACTED]', 521],
	});
});

it('masks digit-only API credentials in string and numeric fields', () => {
	expect(
		scrubFeatheryError(
			{ message: 'rejected 4182', reference: 4182, amount: 41821 },
			['4182'],
			[],
		),
	).toEqual({
		message: 'rejected [REDACTED]',
		reference: '[REDACTED]',
		amount: 41821,
	});
});
