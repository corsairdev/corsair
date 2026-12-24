import { smoke } from './smoke';

const api_key = process.env.GOVEE_API_KEY;
const live = process.env.GOVEE_LIVE === '1' && api_key;
if (!live)
	process.stderr.write(
		'Skipping Govee live check. Set GOVEE_LIVE=1 and the test account fields.\n',
	);
(live ? it : it.skip)(
	'reads through a temporary stored account',
	async () => {
		if (!api_key) throw new Error('Missing test credentials');
		expect(await smoke(api_key)).toBeDefined();
	},
	90000,
);
