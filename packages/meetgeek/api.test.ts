import { createCorsair } from 'corsair/core';
import { meetgeek } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.MEETGEEK_API_KEY
		: undefined;
const setting = process.env.MEETGEEK_REGION;
const region = setting === 'us' || setting === 'eu' ? setting : 'default';
if (!key)
	process.stderr.write(
		'Skipping MeetGeek live tests. Set CORSAIR_PLUGIN_LIVE=1 and MEETGEEK_API_KEY to enable.\n',
	);
(key ? describe : describe.skip)('MeetGeek live API', () => {
	it('lists meetings', async () => {
		const app = createCorsair({ plugins: [meetgeek({ key, region })] });
		await expect(
			app.meetgeek.api.meetings.list({ limit: 1 }),
		).resolves.toMatchObject({ meetings: expect.any(Array) });
	});
});
