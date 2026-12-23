import { endpoints } from './endpoints';

const key = process.env.GENESYS_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live Genesys test. Set GENESYS_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)(
	'checks users.current using the supplied live token',
	async () => {
		if (!key) throw new Error('Missing Genesys credential');
		expect(
			await endpoints.users.current(
				{
					key: JSON.stringify({
						token: key,
						region: process.env.GENESYS_REGION ?? 'us_east_1',
					}),
				} as never,
				{},
			),
		).toBeDefined();
	},
);
