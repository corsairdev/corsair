import { smoke } from './smoke';

const key = process.env.NYLAS_API_KEY;
const grant = process.env.NYLAS_GRANT_ID;
if (!key || !grant)
	process.stderr.write(
		'Skipping Nylas live test. Set NYLAS_API_KEY and NYLAS_GRANT_ID to enable it.\n',
	);
(key && grant ? describe : describe.skip)('Nylas live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key || !grant) throw new Error('Missing Nylas test key');
		expect(await smoke(key, grant)).toBeDefined();
	}, 65000);
});
