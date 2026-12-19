import { call } from './client';
import { jiraservicemanagementEndpointSchemas as contracts } from './index';

const enabled =
	process.env.JIRASERVICEMANAGEMENT_LIVE === '1' &&
	!!(
		process.env.JIRASERVICEMANAGEMENT_ACCESS_TOKEN &&
		process.env.JIRASERVICEMANAGEMENT_CLOUD_ID
	);
if (!enabled)
	process.stderr.write(
		'Skipping Jira Service Management read. Set JIRASERVICEMANAGEMENT_LIVE=1 with a cloud ID and a fresh OAuth access token.\n',
	);
(enabled ? it : it.skip)(
	'reads one service desk with an existing grant',
	async () => {
		const key = JSON.stringify({
			token: process.env.JIRASERVICEMANAGEMENT_ACCESS_TOKEN,
			cloudId: process.env.JIRASERVICEMANAGEMENT_CLOUD_ID,
		});
		const result = await call({ key }, '/servicedesk', { query: { limit: 1 } });
		expect(contracts['desks.list'].output.safeParse(result).success).toBe(true);
	},
	35000,
);
