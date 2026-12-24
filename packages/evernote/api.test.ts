import { smoke } from './smoke';

const client_id = process.env.EVERNOTE_CLIENT_ID;
const access_token = process.env.EVERNOTE_ACCESS_TOKEN;
const live = process.env.EVERNOTE_LIVE === '1' && access_token && client_id;
if (!live)
	process.stderr.write(
		'Skipping Evernote live check. Set EVERNOTE_LIVE=1 and the test account fields.\n',
	);
(live ? it : it.skip)(
	'reads through a temporary stored account',
	async () => {
		if (!(access_token && client_id))
			throw new Error('Missing test credentials');
		expect(await smoke(access_token, client_id)).toBeDefined();
	},
	90000,
);
