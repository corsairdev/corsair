import { createCorsair } from 'corsair/core';
import { matrix } from './index';

const options = {
	key: process.env.MATRIX_ACCESS_TOKEN,
	baseUrl: process.env.MATRIX_HOMESERVER,
};
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the Matrix live read. Set MATRIX_ACCESS_TOKEN, MATRIX_HOMESERVER to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [matrix(options)] });
		expect(await app.matrix.api.me.get({})).toBeDefined();
	},
	65_000,
);
