import { createCorsair } from 'corsair/core';
import { plane } from './index';

const key = process.env.PLANE_API_KEY;
const baseUrl = process.env.PLANE_BASE_URL;
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping Plane live read. Set PLANE_API_KEY, PLANE_BASE_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [plane({ key, baseUrl })] });
		expect(await app.plane.api.users.getCurrent({})).toBeDefined();
	},
	65000,
);
