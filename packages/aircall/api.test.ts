import { createAircallOperation } from './endpoints';
import type { AircallContext } from './index';

const apiId = process.env.AIRCALL_API_ID;
const token = process.env.AIRCALL_API_TOKEN;
const key = apiId && token ? [apiId, token].join(':') : undefined;
if (!key)
	process.stderr.write(
		'Skipping Aircall live test. Set AIRCALL_API_ID and AIRCALL_API_TOKEN.\n',
	);

(key ? it : it.skip)('pings Aircall with customer credentials', async () => {
	const response = await createAircallOperation('connection.ping')(
		{ key, options: {} } as AircallContext,
		{},
	);
	expect(response).toEqual({ ping: 'pong' });
});
