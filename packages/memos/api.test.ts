import { createCorsair } from 'corsair/core';
import { memos } from './index';

const baseUrl = process.env.MEMOS_BASE_URL;
const key = process.env.MEMOS_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Memos live check. Set MEMOS_BASE_URL, MEMOS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [memos({ baseUrl, key })] });
		expect(await app.memos.api.user.get({})).toBeDefined();
	},
	65_000,
);
