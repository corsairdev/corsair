import { createCorsair } from 'corsair/core';
import { chatwoot } from './index';

const key = process.env.CHATWOOT_API_KEY;
const baseUrl = process.env.CHATWOOT_BASE_URL;
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Chatwoot live read. Set CHATWOOT_API_KEY, CHATWOOT_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [chatwoot({ key, baseUrl })] });
		expect(await app.chatwoot.api.profile.get({})).toBeDefined();
	},
	65000,
);
