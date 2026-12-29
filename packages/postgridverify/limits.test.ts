import {
	cleanPostGridVerifyError,
	collectPostGridVerifyInput,
} from './privacy';

it('removes unexpected contacts and numeric and punctuation credentials from errors', () => {
	const sent = new Set<string>();
	const secrets = new Set<string>();
	collectPostGridVerifyInput('account_pin', 782913, sent, secrets);
	collectPostGridVerifyInput('token', '!+!?', sent, secrets);
	const clean = cleanPostGridVerifyError(
		{
			message:
				'Bad credentials 782913 !+!?, alice@example.test (+34 666 666 666)',
		},
		'',
		sent,
		[...secrets],
		undefined,
	);
	expect(clean.message).toMatch(/^Bad credentials /);
	expect(clean.message).not.toMatch(/782913|!\+!\?|alice|666/);
});

it('limits the scan for a long provider error', () => {
	const clean = cleanPostGridVerifyError(
		{ message: 'invalid ' + 'x'.repeat(100_000) },
		'',
		new Set(),
		[],
		undefined,
	);
	expect(clean.message).toHaveLength(480);
});
