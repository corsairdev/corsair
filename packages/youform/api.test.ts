import { createCorsair } from 'corsair/core';
import { youform } from './index';

const key = process.env.YOUFORM_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Youform live check. Set YOUFORM_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [youform({ key })] });
		expect(await app.youform.api.account.get({})).toBeDefined();
	},
	65_000,
);
