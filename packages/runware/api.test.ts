import { createCorsair } from 'corsair/core';
import { runware } from './index';

const key = process.env.RUNWARE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Runware live check. Set RUNWARE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [runware({ key })] });
		expect(await app.runware.api.models.search({"limit": 1})).toBeDefined();
	},
	65_000,
);
