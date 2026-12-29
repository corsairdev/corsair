import type { SauceLabsContext } from './index';
import { createSauceLabsOperation } from './index';

// The key is the Sauce Labs username and access key joined with a colon.
const apiKey = process.env.SAUCELABS_API_KEY;
const region = process.env.SAUCELABS_REGION;

if (!apiKey) {
	process.stderr.write(
		'Skipping Sauce Labs live test. Set SAUCELABS_API_KEY (username:access_key).\n',
	);
}

(apiKey ? describe : describe.skip)('Sauce Labs live API', () => {
	it("reads the account, the service status and the account's recent jobs", async () => {
		const ctx = {
			key: apiKey,
			options: region ? { region } : {},
			$getAccountId: async () => 'test-account',
		} as unknown as SauceLabsContext;
		const status = await createSauceLabsOperation('platform.getStatus')(
			ctx,
			{},
		);
		expect(typeof status.service_operational).toBe('boolean');
		const me = await createSauceLabsOperation('identity.get')(ctx, {});
		expect(typeof me.username).toBe('string');
		const jobs = await createSauceLabsOperation('jobs.list')(ctx, {
			username: String(me.username),
			limit: 5,
		});
		expect(Array.isArray(jobs)).toBe(true);
	});
});
