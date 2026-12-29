// Live Agile CRM reads. Needs AGILECRM_API_KEY (Admin Settings > Developers & API > API Key),
// AGILECRM_LOGIN_EMAIL (the email of that key's user) and AGILECRM_DOMAIN (`acme` for
// acme.agilecrm.com); skips with a warning without them.
import { createAgileCRMOperation } from './endpoints';
import type { AgileCRMContext } from './index';

const key = process.env.AGILECRM_API_KEY;
const email = process.env.AGILECRM_LOGIN_EMAIL;
const domain = process.env.AGILECRM_DOMAIN;
const live = Boolean(key && email && domain);

if (!live) {
	process.stderr.write(
		'Skipping live Agile CRM integration test. Set AGILECRM_API_KEY, AGILECRM_LOGIN_EMAIL and AGILECRM_DOMAIN.\n',
	);
}

function context(): AgileCRMContext {
	return {
		key: key as string,
		options: { email, domain },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AgileCRMContext;
}

(live ? it : it.skip)(
	'reads the deal tracks and one page of contacts',
	async () => {
		const tracks = await createAgileCRMOperation('tracks.list')(context(), {});
		expect(Array.isArray(tracks) && tracks.length).toBeGreaterThan(0);
		const page = await createAgileCRMOperation('contacts.list')(context(), {
			page_size: 1,
		});
		expect(Array.isArray(page) || (page as { success?: boolean }).success).toBe(
			true,
		);
	},
	30_000,
);
