// Live AvaTax reads. Needs AVALARA_ACCOUNT_ID and AVALARA_LICENSE_KEY (an AvaTax sandbox
// account: sign up for a free AvaTax sandbox, then Settings > License and API keys).
// AVALARA_ENVIRONMENT=production points it at production; it defaults to the sandbox.
// Skips with a warning without them. Every call here is a read; none calculates tax.
import { createAvalaraOperation } from './endpoints';
import type { AvalaraContext } from './index';

const accountId = process.env.AVALARA_ACCOUNT_ID;
const licenseKey = process.env.AVALARA_LICENSE_KEY;
const environment =
	process.env.AVALARA_ENVIRONMENT === 'production' ? 'production' : 'sandbox';

if (!accountId || !licenseKey) {
	process.stderr.write(
		'Skipping live AvaTax integration test. Set AVALARA_ACCOUNT_ID and AVALARA_LICENSE_KEY.\n',
	);
}

function context(): AvalaraContext {
	return {
		key: licenseKey,
		keys: {},
		options: { accountId, environment },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AvalaraContext;
}

const live = accountId && licenseKey ? it : it.skip;
/** The client allows 60 seconds per HTTP attempt and retries a 429 up to three times. */
const READ_TIMEOUT_MS = 150_000;

live(
	'authenticates with the account ID and license key',
	async () => {
		const ping = await createAvalaraOperation('utilities.ping')(context(), {});
		expect(ping.authenticated).toBe(true);
		expect(String(ping.authenticatedAccountId)).toBe(accountId);
	},
	READ_TIMEOUT_MS,
);

live(
	'lists one page of companies',
	async () => {
		const companies = await createAvalaraOperation('companies.list')(
			context(),
			{ top: 2 },
		);
		expect(Array.isArray(companies.value ?? [])).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	'lists the tax codes AvaTax defines',
	async () => {
		const codes = await createAvalaraOperation('definitions.listTaxCodes')(
			context(),
			{ top: 2 },
		);
		expect(Array.isArray(codes.value ?? [])).toBe(true);
	},
	READ_TIMEOUT_MS,
);
