import { createCorsair } from 'corsair/core';
import { helloasso } from './index';

const clientId = process.env.HELLOASSO_CLIENT_ID;
const clientSecret = process.env.HELLOASSO_CLIENT_SECRET;
const environment = process.env.HELLOASSO_ENVIRONMENT;
const enabled = clientId && clientSecret;
if (!enabled)
	process.stderr.write(
		'Skipping the HelloAsso live check. Set HELLOASSO_CLIENT_ID, HELLOASSO_CLIENT_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [helloasso({ clientId, clientSecret, environment })],
		});
		expect(await app.helloasso.api.organizations.listMine({})).toBeDefined();
	},
	65_000,
);
