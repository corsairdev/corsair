import { createCorsair } from 'corsair/core';
import { bigmarker } from './index';

const key = process.env.BIGMARKER_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live BigMarker check. Set BIGMARKER_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [bigmarker({ key })] });
	expect(await app.bigmarker.api.channels.list({})).toBeDefined();
});
