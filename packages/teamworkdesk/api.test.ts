import { createCorsair } from 'corsair/core';
import { teamworkdesk } from './index';

const key = process.env.TEAMWORKDESK_API_KEY;
const site = process.env.TEAMWORKDESK_SITE_NAME;
const enabled = key && site;
if (!enabled)
	process.stderr.write(
		'Skipping the Teamwork Desk live check. Set TEAMWORKDESK_API_KEY, TEAMWORKDESK_SITE_NAME to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [teamworkdesk({ key, site })] });
		expect(await app.teamworkdesk.api.users.getMe({})).toBeDefined();
	},
	65_000,
);
