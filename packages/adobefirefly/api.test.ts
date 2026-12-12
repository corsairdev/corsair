import { createCorsair } from 'corsair/core';
import { adobefirefly } from './index';

const clientId = process.env.ADOBEFIREFLY_CLIENT_ID;
const clientSecret = process.env.ADOBEFIREFLY_CLIENT_SECRET;
if (!clientId || !clientSecret)
	process.stderr.write(
		'Skipping Adobe Firefly live tests. Set ADOBEFIREFLY_CLIENT_ID and ADOBEFIREFLY_CLIENT_SECRET to enable them.\n',
	);

(clientId && clientSecret ? describe : describe.skip)(
	'Adobe Firefly live API',
	() => {
		it('lists models available to the project', async () => {
			const corsair = createCorsair({
				plugins: [adobefirefly({ clientId, clientSecret })],
			});
			await expect(
				corsair.adobefirefly.api.models.list({}),
			).resolves.toHaveProperty('custom_models');
		});
	},
);
