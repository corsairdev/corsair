import { createCorsair } from 'corsair/core';
import { vwo } from './index';

const key = process.env.VWO_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the VWO live check. Set VWO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [vwo({ key })] });
		expect(
			await app.vwo.api.workspaces.get({ account_id: 'current' }),
		).toBeDefined();
	},
	65_000,
);
