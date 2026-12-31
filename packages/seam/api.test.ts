import { createCorsair } from 'corsair/core';
import { seam } from './index';

const key = process.env.SEAM_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Seam live check. Set SEAM_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [seam({ key })] });
		expect(await app.seam.api.workspace.get({})).toBeDefined();
	},
	65_000,
);
