import { createCorsair } from 'corsair/core';
import { mattermost } from './index';

const key = process.env.MATTERMOST_API_KEY;
const serverUrl = process.env.MATTERMOST_SERVER_URL;
const live = process.env.MATTERMOST_LIVE === '1' && key && serverUrl;
if (!live)
	process.stderr.write(
		'Skipping Mattermost live tests. Set MATTERMOST_LIVE=1 MATTERMOST_SERVER_URL and MATTERMOST_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Mattermost live API', () => {
	it('calls users.get', async () => {
		const corsair = createCorsair({
			plugins: [mattermost({ key, serverUrl })],
		});
		const result = await corsair.mattermost.api.users.get({ user_id: 'me' });
		expect(result).toBeDefined();
	});
});
