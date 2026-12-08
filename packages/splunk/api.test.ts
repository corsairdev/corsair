import { createSplunkOperation } from './endpoints';
import type { SplunkContext } from './index';

const { SPLUNK_URL, SPLUNK_TOKEN } = process.env;
const enabled = Boolean(SPLUNK_URL && SPLUNK_TOKEN);
if (!enabled)
	process.stderr.write(
		'Skipping Splunk live suite. Set SPLUNK_URL and SPLUNK_TOKEN.\n',
	);
const live = enabled ? describe : describe.skip;

live('Splunk Enterprise management API', () => {
	it('reads the deployment information', async () => {
		const ctx = {
			key: SPLUNK_TOKEN,
			options: { instanceUrl: SPLUNK_URL },
			$getAccountId: async () => 'live-smoke',
		} as SplunkContext;
		const result = await createSplunkOperation('server.getInfo')(ctx, {});
		expect(Array.isArray(result.entry)).toBe(true);
	});
});
