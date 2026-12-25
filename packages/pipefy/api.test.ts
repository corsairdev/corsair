import { createCorsair } from 'corsair/core';
import { pipefy } from './index';

const key = process.env.PIPEFY_API_KEY;
const clientId = process.env.PIPEFY_CLIENT_ID;
const enabled = key && clientId;
if (!enabled)
	process.stderr.write(
		'Skipping the Pipefy live check. Set PIPEFY_API_KEY, PIPEFY_CLIENT_ID to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [pipefy({ key, clientId })] });
		expect(await app.pipefy.api.users.me({})).toBeDefined();
	},
	65_000,
);
