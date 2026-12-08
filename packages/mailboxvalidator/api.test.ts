import { createCorsair } from 'corsair/core';
import { mailboxvalidator } from './index';

const key = process.env.MAILBOXVALIDATOR_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping MailboxValidator live tests. Set MAILBOXVALIDATOR_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('MailboxValidator live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [mailboxvalidator({ key })] });
		const result = await corsair.mailboxvalidator.api.emails.checkFree({
			email: 'johndoe@example.com',
		});
		expect(result.is_free).toBeDefined();
	});
});
