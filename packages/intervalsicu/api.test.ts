import { smoke } from './smoke';

const access_token = process.env.INTERVALSICU_ACCESS_TOKEN;
const live = process.env.INTERVALSICU_LIVE === '1' && access_token;
if (!live)
	process.stderr.write(
		'Skipping IntervalsIcu live check. Set INTERVALSICU_LIVE=1 and the test account fields.\n',
	);
(live ? it : it.skip)(
	'reads through a temporary stored account',
	async () => {
		if (!access_token) throw new Error('Missing test credentials');
		expect(await smoke(access_token)).toBeDefined();
	},
	90000,
);
