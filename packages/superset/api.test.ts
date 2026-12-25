import { createCorsair } from 'corsair/core';
import { superset } from './index';

const {
	SUPERSET_LIVE_TEST,
	SUPERSET_SERVER_URL: serverUrl,
	SUPERSET_TOKEN: key,
} = process.env;
const live = SUPERSET_LIVE_TEST === '1' && key && serverUrl;
if (!live)
	process.stderr.write(
		'Skipping Superset live read. Set SUPERSET_LIVE_TEST=1, SUPERSET_SERVER_URL and SUPERSET_TOKEN.\n',
	);
(live ? it : it.skip)(
	'reads the current Superset profile',
	async () => {
		const account = createCorsair({
			plugins: [superset({ serverUrl, key })],
		}).superset;
		expect((await account.api.profile.get({})).result).toBeDefined();
	},
	35000,
);
