import { createCorsair } from 'corsair/core';
import { practicebetter } from './index';

const clientId = process.env.PRACTICEBETTER_CLIENT_ID;
const clientSecret = process.env.PRACTICEBETTER_CLIENT_SECRET;
const enabled = clientId && clientSecret;
if (!enabled)
	process.stderr.write(
		'Skipping the Practice Better live check. Set PRACTICEBETTER_CLIENT_ID, PRACTICEBETTER_CLIENT_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [practicebetter({ clientId, clientSecret })],
		});
		expect(
			await app.practicebetter.api.reference.listTimeZones({}),
		).toBeDefined();
	},
	65_000,
);
