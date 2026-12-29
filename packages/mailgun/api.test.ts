import { createMailgunOperation } from './endpoints';
import type { MailgunContext, MailgunPluginOptions } from './index';

const key = process.env.MAILGUN_API_KEY;
const region = (process.env.MAILGUN_REGION ??
	'us') as MailgunPluginOptions['region'];
if (!key)
	process.stderr.write(
		'Skipping Mailgun live suite. Set MAILGUN_API_KEY and optionally MAILGUN_REGION.\n',
	);
const live = key ? describe : describe.skip;

live('Mailgun read-only live smoke', () => {
	it('lists up to one sending domain', async () => {
		const context = {
			$getAccountId: async () => 'test-account',
			key,
			options: { region },
		} as MailgunContext;
		expect(
			await createMailgunOperation('domains.list')(context, { limit: 1 }),
		).toBeDefined();
	});
});
