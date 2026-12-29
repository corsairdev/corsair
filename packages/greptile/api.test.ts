import { createCorsair } from 'corsair/core';
import { greptile } from './index';

const enabled =
	process.env.GREPTILE_LIVE === '1' && process.env.GREPTILE_API_KEY;
if (!enabled)
	process.stderr.write(
		'Skipping Greptile live reads. Set GREPTILE_LIVE=1 and GREPTILE_API_KEY.\n',
	);
(enabled ? it : it.skip)(
	'reads the connected Greptile account',
	async () => {
		const {
			greptile: { api },
		} = createCorsair({
			plugins: [greptile({ key: process.env.GREPTILE_API_KEY })],
		});
		expect(Array.isArray((await api.account.whoami({})).organizations)).toBe(
			true,
		);
		expect(Array.isArray((await api.reviews.list({ pageSize: 1 })).items)).toBe(
			true,
		);
	},
	60000,
);
