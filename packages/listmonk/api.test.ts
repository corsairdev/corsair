import { smoke } from './smoke';

const key = process.env.LISTMONK_API_KEY;
const baseUrl = process.env.LISTMONK_BASE_URL;
const secret = process.env.LISTMONK_API_SECRET;
if (!baseUrl || !key || !secret)
	process.stderr.write(
		'Skipping Listmonk live test. Set LISTMONK_API_KEY and LISTMONK_API_SECRET and LISTMONK_BASE_URL to enable it.\n',
	);
(baseUrl && key && secret ? describe : describe.skip)(
	'Listmonk live API',
	() => {
		it('reads through a temporary stored account', async () => {
			if (!baseUrl || !key || !secret)
				throw new Error('Missing Listmonk test key');
			expect(await smoke(key, secret, baseUrl)).toBeDefined();
		}, 65000);
	},
);
