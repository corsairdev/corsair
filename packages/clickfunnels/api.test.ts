import { createCorsair } from 'corsair/core';
import { clickfunnels } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.CLICKFUNNELS_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping ClickFunnels live API tests. Set CORSAIR_PLUGIN_LIVE=1 and CLICKFUNNELS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('ClickFunnels live API', () => {
	it('lists teams', async () => {
		const client = createCorsair({ plugins: [clickfunnels({ key })] });
		expect(await client.clickfunnels.api.team.list({})).toEqual(
			expect.objectContaining({ data: expect.any(Array) }),
		);
	});
});
