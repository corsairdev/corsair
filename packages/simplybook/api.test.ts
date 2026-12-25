import { createCorsair } from 'corsair/core';
import { simplybook } from './index';

const key = process.env.SIMPLYBOOK_API_KEY;
const companyLogin = process.env.SIMPLYBOOK_COMPANY_LOGIN;
const userLogin = process.env.SIMPLYBOOK_USER_LOGIN;
const baseUrl = process.env.SIMPLYBOOK_BASE_URL;
const webhookSecret = process.env.SIMPLYBOOK_WEBHOOK_SIGNATURE;
const enabled = key && companyLogin && userLogin && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping the SimplyBook.me live check. Set SIMPLYBOOK_API_KEY, SIMPLYBOOK_COMPANY_LOGIN, SIMPLYBOOK_USER_LOGIN, SIMPLYBOOK_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [
				simplybook({ key, companyLogin, userLogin, baseUrl, webhookSecret }),
			],
		});
		expect(await app.simplybook.api.company.get({})).toBeDefined();
	},
	65_000,
);
