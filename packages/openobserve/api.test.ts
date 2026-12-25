import { createCorsair } from 'corsair/core';
import { openobserve } from './index';

const baseUrl = process.env.OPENOBSERVE_BASE_URL;
const organization = process.env.OPENOBSERVE_ORGANIZATION;
const email = process.env.OPENOBSERVE_EMAIL;
const key = process.env.OPENOBSERVE_API_KEY;
const enabled = baseUrl && organization && email && key;
if (!enabled)
	process.stderr.write(
		'Skipping the OpenObserve live check. Set OPENOBSERVE_BASE_URL, OPENOBSERVE_ORGANIZATION, OPENOBSERVE_EMAIL, OPENOBSERVE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [openobserve({ baseUrl, organization, email, key })],
		});
		expect(
			await app.openobserve.api.organizations.getSummary({}),
		).toBeDefined();
	},
	65_000,
);
