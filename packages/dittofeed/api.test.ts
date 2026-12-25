import { createCorsair } from 'corsair/core';
import { dittofeed } from './index';

const baseUrl = process.env.DITTOFEED_BASE_URL;
const workspaceId = process.env.DITTOFEED_WORKSPACE_ID;
const key = process.env.DITTOFEED_API_KEY;
const enabled = baseUrl && workspaceId && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Dittofeed live check. Set DITTOFEED_BASE_URL, DITTOFEED_WORKSPACE_ID, DITTOFEED_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({
			plugins: [dittofeed({ baseUrl, workspaceId, key })],
		});
		expect(await app.dittofeed.api.userProperties.list({})).toBeDefined();
	},
	65_000,
);
