import { cleanFinlightError, protectFinlightWebhook } from './privacy';

it('redacts unsent email addresses and phone numbers', () => {
	const reason = cleanFinlightError(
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
		cleanFinlightError(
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

it('removes a signed link embedded in prose and preserves surrounding article data', () => {
	expect(
		protectFinlightWebhook({
			summary:
				'Read https://example.test/story?token=mock-private for details.',
			link: 'https://example.test/story?code=public',
		}),
	).toEqual({
		summary: 'Read [REDACTED] for details.',
		link: 'https://example.test/story?code=public',
	});
});
