import { createCorsair } from 'corsair/core';
import { youtrack } from './index';

const key = process.env.YOUTRACK_API_KEY;
const baseUrl = process.env.YOUTRACK_BASE_URL;
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping YouTrack live read. Set YOUTRACK_API_KEY, YOUTRACK_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [youtrack({ key, baseUrl })] });
		expect(await app.youtrack.api.users.me({})).toBeDefined();
	},
	65000,
);
