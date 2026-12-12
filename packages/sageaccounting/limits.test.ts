import { cleanSageAccountingError } from './privacy';

it('redacts unsent email addresses and phone numbers', () => {
	const reason = cleanSageAccountingError(
		{ message: 'Contact person@outside.test or (415) 555-0100.' },
		'',
		new Set(),
		[],
		undefined,
	);
	expect(reason.message).toBe('Contact [REDACTED] or [REDACTED].');
});

it('bounds work for a large error message', () => {
	const filler = 'a'.repeat(200_000);
	const start = performance.now();
	expect(
		cleanSageAccountingError(
			{ message: filler + '@' + filler },
			'',
			new Set(),
			[],
			undefined,
		).message,
	).toHaveLength(480);
	expect(performance.now() - start).toBeLessThan(
		process.env.CI ? 10_000 : 2_000,
	);
});
