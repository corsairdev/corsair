import { createCorsair } from 'corsair/core';
import { skilljar } from './index';

const key = process.env.SKILLJAR_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Skilljar live check. Set SKILLJAR_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [skilljar({ key })] });
		expect(await app.skilljar.api.domains.list({})).toBeDefined();
	},
	65_000,
);
