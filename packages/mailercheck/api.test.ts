import { smoke } from './smoke';

const key = process.env.MAILERCHECK_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MailerCheck live test. Set MAILERCHECK_API_KEY to enable it.\n',
	);
(key ? it : it.skip)(
	'checks the stored MailerCheck connection',
	async () => {
		if (!key) throw new Error('Missing MailerCheck credentials');
		await expect(smoke(key)).resolves.toBeDefined();
	},
	210000,
);
