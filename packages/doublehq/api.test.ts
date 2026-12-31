import { createCorsair } from 'corsair/core';
import { doublehq } from './index';

const clientId = process.env.DOUBLEHQ_CLIENT_ID;
const clientSecret = process.env.DOUBLEHQ_CLIENT_SECRET;
const enabled = clientId && clientSecret;
if (!enabled)
	process.stderr.write(
		'Skipping the Double live check. Set DOUBLEHQ_CLIENT_ID, DOUBLEHQ_CLIENT_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [doublehq({ clientId, clientSecret })],
		});
		expect(await app.doublehq.api.clients.count({})).toBeDefined();
	},
	65_000,
);
