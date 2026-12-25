import { createCorsair } from 'corsair/core';
import { gandi } from './index';

const key = process.env.GANDI_API_KEY;
const environment = process.env.GANDI_ENVIRONMENT;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Gandi live check. Set GANDI_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [gandi({ key, environment })] });
		expect(await app.gandi.api.organizations.getUser({})).toBeDefined();
	},
	65_000,
);
