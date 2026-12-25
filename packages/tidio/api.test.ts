import { createCorsair } from 'corsair/core';
import { tidio } from './index';

const options = {
	clientId: process.env.TIDIO_CLIENT_ID,
	key: process.env.TIDIO_CLIENT_SECRET,
};
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the Tidio live read. Set TIDIO_CLIENT_ID, TIDIO_CLIENT_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [tidio(options)] });
		expect(await app.tidio.api.project.get({})).toBeDefined();
	},
	65_000,
);
