import { createCorsair } from 'corsair/core';
import { doorloop } from './index';

const key = process.env.DOORLOOP_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live DoorLoop check. Set DOORLOOP_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [doorloop({ key })] });
	expect(await app.doorloop.api.users.getCurrent({})).toBeDefined();
});
