import { createCorsair } from 'corsair/core';
import { windmill } from './index';

const baseUrl = process.env.WINDMILL_BASE_URL;
const workspace = process.env.WINDMILL_WORKSPACE;
const key = process.env.WINDMILL_API_KEY;
const enabled = baseUrl && workspace && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Windmill live check. Set WINDMILL_BASE_URL, WINDMILL_WORKSPACE, WINDMILL_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [windmill({ baseUrl, workspace, key })],
		});
		expect(await app.windmill.api.users.whoami({})).toBeDefined();
	},
	65_000,
);
