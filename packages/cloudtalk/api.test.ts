import { createCorsair } from 'corsair/core';
import { cloudtalk } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.CLOUDTALK_API_KEY : undefined;
const secret = enabled ? process.env.CLOUDTALK_API_SECRET : undefined;
if (!key || !secret)
	process.stderr.write(
		'Skipping CloudTalk live tests. Set CORSAIR_PLUGIN_LIVE=1, CLOUDTALK_API_KEY and CLOUDTALK_API_SECRET to enable.\n',
	);

(key && secret ? describe : describe.skip)('CloudTalk live API', () => {
	it('lists contacts with authorization', async () => {
		const app = createCorsair({ plugins: [cloudtalk({ key, secret })] });
		await expect(app.cloudtalk.api.contacts.list({})).resolves.toBeDefined();
	});
});
