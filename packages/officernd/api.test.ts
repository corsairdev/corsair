import { createCorsair } from 'corsair/core';
import { officernd } from './index';

const clientId = process.env.OFFICERND_CLIENT_ID;
const clientSecret = process.env.OFFICERND_CLIENT_SECRET;
const orgSlug = process.env.OFFICERND_ORG_SLUG;
const enabled = clientId && clientSecret && orgSlug;
if (!enabled)
	process.stderr.write(
		'Skipping the OfficeRnD Flex live check. Set OFFICERND_CLIENT_ID, OFFICERND_CLIENT_SECRET, OFFICERND_ORG_SLUG to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [officernd({ clientId, clientSecret, orgSlug })],
		});
		expect(await app.officernd.api.organization.get({})).toBeDefined();
	},
	65_000,
);
