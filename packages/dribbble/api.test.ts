import { createCorsair } from 'corsair/core';
import { dribbble } from './index';

const accessToken =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.DRIBBBLE_ACCESS_TOKEN
		: undefined;
if (!accessToken)
	process.stderr.write(
		'Skipping Dribbble live tests. Set CORSAIR_PLUGIN_LIVE=1 and DRIBBBLE_ACCESS_TOKEN.\n',
	);
(accessToken ? describe : describe.skip)('Dribbble live API', () => {
	it('gets the current user', async () => {
		const { api } = createCorsair({
			plugins: [dribbble({ accessToken })],
		}).dribbble;
		await expect(api.users.getCurrent({})).resolves.toHaveProperty(
			'data.id',
			expect.any(Number),
		);
	});
});
