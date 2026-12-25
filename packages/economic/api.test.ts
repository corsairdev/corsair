import { createCorsair } from 'corsair/core';
import { economic } from './index';

const key = process.env.ECONOMIC_API_KEY;
const appSecretToken = process.env.ECONOMIC_APP_SECRET_TOKEN;
const enabled = key && appSecretToken;
if (!enabled)
	process.stderr.write(
		'Skipping the e-conomic live check. Set ECONOMIC_API_KEY, ECONOMIC_APP_SECRET_TOKEN to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [economic({ key, appSecretToken })] });
		expect(await app.economic.api.agreement.get({})).toBeDefined();
	},
	65_000,
);
