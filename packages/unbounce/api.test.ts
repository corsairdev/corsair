import { createCorsair } from 'corsair/core';
import { unbounce } from './index';

const key = process.env.UNBOUNCE_API_KEY;
const live = process.env.UNBOUNCE_LIVE === '1';
if (!live || !key)
	process.stderr.write(
		'Skipping Unbounce accounts read. Set UNBOUNCE_LIVE=1 and UNBOUNCE_API_KEY.\n',
	);
(live && key ? it : it.skip)(
	'lists accounts using a single account key',
	async () => {
		const {
			unbounce: { api },
		} = createCorsair({ plugins: [unbounce({ key })] });
		expect(Array.isArray((await api.accounts.list({})).accounts)).toBe(true);
	},
);
