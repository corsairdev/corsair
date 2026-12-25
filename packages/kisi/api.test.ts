import { createCorsair } from 'corsair/core';
import { kisi } from './index';

const key = process.env.KISI_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Kisi live check. Set KISI_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [kisi({ key })] });
		expect(await app.kisi.api.account.get({})).toBeDefined();
	},
	65_000,
);
