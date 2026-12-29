import { createCorsair } from 'corsair/core';
import { rocketadmin } from './index';

const key = process.env.ROCKETADMIN_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Rocketadmin API live tests. Set ROCKETADMIN_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Rocketadmin API live', () => {
	it('lists accessible database connections', async () => {
		const corsair = createCorsair({ plugins: [rocketadmin({ key })] });
		const result = await corsair.rocketadmin.api.connections.list({});
		expect(result).toHaveProperty('connections');
	});
});
