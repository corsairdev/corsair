import { createCorsair } from 'corsair/core';
import { outbounddev } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.OUTBOUNDDEV_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping outbound.dev live tests. Set CORSAIR_PLUGIN_LIVE=1 and OUTBOUNDDEV_API_KEY to enable.\n',
	);

(key ? describe : describe.skip)('outbound.dev live API', () => {
	it('checks authentication without incurring usage charges', async () => {
		const app = createCorsair({ plugins: [outbounddev({ key })] });
		await expect(app.outbounddev.api.me.get({})).resolves.toMatchObject({
			org: expect.any(Object),
		});
	});
});
