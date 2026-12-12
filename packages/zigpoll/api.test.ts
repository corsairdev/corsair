import { createCorsair } from 'corsair/core';
import { zigpoll } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.ZIGPOLL_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Zigpoll live tests. Set CORSAIR_PLUGIN_LIVE=1 and ZIGPOLL_API_KEY to enable.\n',
	);

(key ? describe : describe.skip)('Zigpoll live API', () => {
	it('lists accounts for the dashboard key', async () => {
		const app = createCorsair({ plugins: [zigpoll({ key })] });
		expect(await app.zigpoll.api.accounts.list({})).toEqual(expect.any(Array));
	});
});
