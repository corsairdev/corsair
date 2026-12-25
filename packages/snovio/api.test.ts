import { createCorsair } from 'corsair/core';
import { snovio } from './index';

const clientId = process.env.SNOVIO_CLIENT_ID;
const clientSecret = process.env.SNOVIO_CLIENT_SECRET;
const enabled = clientId && clientSecret;
if (!enabled)
	process.stderr.write(
		'Skipping the Snov.io live check. Set SNOVIO_CLIENT_ID, SNOVIO_CLIENT_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [snovio({ clientId, clientSecret })],
		});
		expect(await app.snovio.api.account.getBalance({})).toBeDefined();
	},
	65_000,
);
