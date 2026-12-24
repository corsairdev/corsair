import { endpoints } from './endpoints';

const key = process.env.SONOS_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live Sonos test. Set SONOS_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)(
	'checks households.list using the supplied live token',
	async () => {
		if (!key) throw new Error('Missing Sonos credential');
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		expect(await endpoints.households.list({ key } as never, {})).toBeDefined();
	},
);
