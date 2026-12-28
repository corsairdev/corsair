import { createCorsair } from 'corsair/core';
import { instapage } from './index';

const key = process.env.INSTAPAGE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Instapage live check. Set INSTAPAGE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [instapage({ key })] });
		expect(await app.instapage.api.workspaces.list({})).toBeDefined();
	},
	65_000,
);
