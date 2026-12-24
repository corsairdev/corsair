import { smoke } from './smoke';

const api_key = process.env.MATHPIX_API_KEY;
const app_id = process.env.MATHPIX_APP_ID;
const live = process.env.MATHPIX_LIVE === '1' && api_key && app_id;
if (!live)
	process.stderr.write(
		'Skipping Mathpix live check. Set MATHPIX_LIVE=1 and the test account fields.\n',
	);
(live ? it : it.skip)(
	'reads through a temporary stored account',
	async () => {
		if (!(api_key && app_id)) throw new Error('Missing test credentials');
		expect(await smoke(api_key, app_id)).toBeDefined();
	},
	90000,
);
