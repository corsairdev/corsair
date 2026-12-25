import { smoke } from './smoke';

const api_key = process.env.HOMEASSISTANT_API_KEY;
const base_url = process.env.HOMEASSISTANT_BASE_URL;
const live = process.env.HOMEASSISTANT_LIVE === '1' && api_key && base_url;
if (!live)
	process.stderr.write(
		'Skipping HomeAssistant live check. Set HOMEASSISTANT_LIVE=1 and the test account fields.\n',
	);
(live ? it : it.skip)(
	'reads through a temporary stored account',
	async () => {
		if (!(api_key && base_url)) throw new Error('Missing test credentials');
		expect(await smoke(api_key, base_url)).toBeDefined();
	},
	90000,
);
