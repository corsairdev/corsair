import { makeSmugMugRequest } from './client';
import { SmugMugApiResponseSchema } from './endpoints/types';

const apiKey = process.env.SMUGMUG_API_KEY;
const nickname = process.env.SMUGMUG_TEST_NICKNAME;
const liveEnabled = Boolean(apiKey && nickname);

if (!liveEnabled) {
	console.warn(
		'Skipping SmugMug live smoke test; set SMUGMUG_API_KEY and SMUGMUG_TEST_NICKNAME to enable it.',
	);
}

describe('SmugMug live API smoke', () => {
	(liveEnabled ? it : it.skip)(
		'reads a user resource with OAuth 1.0a',
		async () => {
			const response = await makeSmugMugRequest(apiKey ?? '', {
				method: 'GET',
				path: `/api/v2/user/${encodeURIComponent(nickname ?? '')}`,
			});
			expect(SmugMugApiResponseSchema.parse(response).Code).toBe(200);
		},
	);
});
