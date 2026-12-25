import { createCorsair } from 'corsair/core';
import { webinargeek } from './index';

const key = process.env.WEBINARGEEK_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the WebinarGeek live check. Set WEBINARGEEK_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [webinargeek({ key })] });
		expect(await app.webinargeek.api.account.get({})).toBeDefined();
	},
	65_000,
);
