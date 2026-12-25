import { createCorsair } from 'corsair/core';
import { tawkto } from './index';

const options = { key: process.env.TAWKTO_API_KEY };
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the tawk.to live read. Set TAWKTO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [tawkto(options)] });
		expect(await app.tawkto.api.agents.me({})).toBeDefined();
	},
	65_000,
);
