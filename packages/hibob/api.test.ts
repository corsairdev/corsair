import { createHiBobOperation } from './endpoints';
import type { HiBobContext } from './index';

const serviceUser = process.env.HIBOB_SERVICE_USER_ID;
const token = process.env.HIBOB_SERVICE_USER_TOKEN;
const key = serviceUser && token ? [serviceUser, token].join(':') : undefined;

if (!key) {
	console.warn(
		'Skipping HiBob live test. Set HIBOB_SERVICE_USER_ID and HIBOB_SERVICE_USER_TOKEN.',
	);
}

(key ? it : it.skip)('lists Bob profiles', async () => {
	const result = await createHiBobOperation('profiles.list')(
		{ key, options: {} } as HiBobContext,
		{},
	);
	expect(result).toBeDefined();
});
