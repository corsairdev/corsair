import { cleanFinmoError } from './privacy';

it('redacts unsent email addresses and phone numbers', () => {
	const reason = cleanFinmoError(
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
		cleanFinmoError(
			{ message: filler + '@' + filler },
			'',
			new Set(),
			[],
			undefined,
		).message,
	).toBe('Finmo returned an oversized error message.');
	expect(performance.now() - start).toBeLessThan(
		process.env.CI ? 10_000 : 2_000,
	);
});
