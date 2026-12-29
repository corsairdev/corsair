import {
	callAccount,
	callUsesDefault,
	rememberCallAccount,
	withCallAccounts,
} from '../core/call-accounts';

describe('per-call accounts', () => {
	const dbA = {};
	const dbB = {};

	test('a call reuses the account it resolved, per database', async () => {
		await withCallAccounts(async () => {
			rememberCallAccount(dbA, 't1', 'gmail', 'acct-a');
			expect(callAccount(dbA, 't1', 'gmail')).toBe('acct-a');
			// A nested call into another Corsair with its own database looks up its own.
			await withCallAccounts(async () => {
				expect(callAccount(dbB, 't1', 'gmail')).toBeUndefined();
				rememberCallAccount(dbB, 't1', 'gmail', 'acct-b');
			});
			expect(callAccount(dbA, 't1', 'gmail')).toBe('acct-a');
			expect(callAccount(dbB, 't1', 'gmail')).toBe('acct-b');
		});
	});

	test('the next call starts empty, and outside a call nothing is kept', async () => {
		await withCallAccounts(async () => {
			rememberCallAccount(dbA, 't1', 'gmail', 'acct-a');
		});
		await withCallAccounts(async () => {
			expect(callAccount(dbA, 't1', 'gmail')).toBeUndefined();
		});
		rememberCallAccount(dbA, 't1', 'gmail', 'acct-a');
		expect(callAccount(dbA, 't1', 'gmail')).toBeUndefined();
	});

	test('only a call that may change something uses a default; a nested call keeps the outer rule', async () => {
		expect(callUsesDefault()).toBe(true);
		await withCallAccounts(
			async () => {
				expect(callUsesDefault()).toBe(false);
				await withCallAccounts(
					async () => expect(callUsesDefault()).toBe(false),
					{
						useDefault: true,
					},
				);
			},
			{ useDefault: false },
		);
	});
});
