import { createCorsair } from 'corsair/core';
import { hubrise } from './index';

const accessToken =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.HUBRISE_ACCESS_TOKEN
		: undefined;
if (!accessToken)
	process.stderr.write(
		'Skipping HubRise live tests. Set CORSAIR_PLUGIN_LIVE=1 and HUBRISE_ACCESS_TOKEN.\n',
	);
(accessToken ? describe : describe.skip)('HubRise live API', () => {
	it('reads the connected location', async () => {
		await expect(
			createCorsair({
				plugins: [hubrise({ accessToken })],
			}).hubrise.api.locations.current({}),
		).resolves.toHaveProperty('id');
	});
});
