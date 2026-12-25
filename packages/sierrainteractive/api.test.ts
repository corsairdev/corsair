import { createCorsair } from 'corsair/core';
import { sierrainteractive } from './index';

const key = process.env.SIERRAINTERACTIVE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping SierraInteractive live read. Set SIERRAINTERACTIVE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [sierrainteractive({ key })] });
		expect(await app.sierrainteractive.api.users.list({})).toBeDefined();
	},
	65000,
);
