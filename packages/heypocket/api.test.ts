import { createCorsair } from 'corsair';
import { heypocket } from './index';

const key = process.env.HEYPOCKET_API_KEY;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

function client(key: string | undefined) {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [heypocket({ key })],
	}).heypocket.api;
}

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and HEYPOCKET_API_KEY to run the authenticated Pocket test.',
	);
}

const publicTest = runLive ? it : it.skip;
const authenticatedTest = runLive && key ? it : it.skip;

publicTest('recognizes the live Pocket authentication boundary', async () => {
	await expect(
		client('pk_corsair_invalid_test_key').recordings.list({ limit: 1 }),
	).rejects.toMatchObject({ status: 401 });
});

authenticatedTest('lists recordings through the live Pocket API', async () => {
	const result = await client(key).recordings.list({ limit: 1 });
	expect(result.success).toBe(true);
	expect(result.data.length).toBeLessThanOrEqual(1);
});
