import { createCorsair } from 'corsair/core';
import { ownerrez } from './index';

const key = process.env.OWNERREZ_API_KEY;
const email = process.env.OWNERREZ_EMAIL;
const enabled = key && email;
if (!enabled)
	process.stderr.write(
		'Skipping the OwnerRez live check. Set OWNERREZ_API_KEY, OWNERREZ_EMAIL to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [ownerrez({ key, email })] });
		expect(await app.ownerrez.api.account.get({})).toBeDefined();
	},
	65_000,
);
