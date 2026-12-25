import { createCorsair } from 'corsair/core';
import { portainer } from './index';

const baseUrl = process.env.PORTAINER_BASE_URL;
const key = process.env.PORTAINER_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Portainer live check. Set PORTAINER_BASE_URL, PORTAINER_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [portainer({ baseUrl, key })] });
		expect(await app.portainer.api.users.getMe({})).toBeDefined();
	},
	65_000,
);
