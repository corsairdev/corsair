import { smoke } from './smoke';

const api_key = process.env.LANGUAGETOOL_API_KEY;
const username = process.env.LANGUAGETOOL_USERNAME;
const live = process.env.LANGUAGETOOL_LIVE === '1' && api_key && username;
if (!live)
	process.stderr.write(
		'Skipping LanguageTool live check. Set LANGUAGETOOL_LIVE=1 and the test account fields.\n',
	);
(live ? it : it.skip)(
	'reads through a temporary stored account',
	async () => {
		if (!(api_key && username)) throw new Error('Missing test credentials');
		expect(await smoke(api_key, username)).toBeDefined();
	},
	90000,
);
