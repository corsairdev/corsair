import { smoke } from './smoke';

const key = process.env.VERIFIEMAIL_API_KEY;
const address = process.env.VERIFIEMAIL_TEST_EMAIL;
if (!key || !address)
	process.stderr.write(
		'Skipping VerifiEmail live test. Set VERIFIEMAIL_API_KEY and VERIFIEMAIL_TEST_EMAIL to enable it.\n',
	);
(key && address ? it : it.skip)(
	'checks the stored VerifiEmail connection',
	async () => {
		if (!key || !address) throw new Error('Missing VerifiEmail credentials');
		await expect(smoke(key, address)).resolves.toBeDefined();
	},
	210000,
);
