import { send } from './client';
import { lofty } from './index';

const token = process.env.LOFTY_ACCESS_TOKEN;
if (!token)
	process.stderr.write(
		'Skipping Lofty live read. Set LOFTY_ACCESS_TOKEN to run it.\n',
	);
(token ? it : it.skip)(
	'reads the signed-in person',
	async () => {
		expect(lofty().endpointSchemas).toBeDefined();
		expect(
			await send(JSON.stringify({ token }), 'users.current', {}),
		).toBeDefined();
	},
	65000,
);
