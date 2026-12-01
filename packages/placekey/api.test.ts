import type { PlacekeyContext } from './context';
import { placekeyFromCoordinates } from './endpoints';

const key = process.env.PLACEKEY_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('PLACEKEY_API_KEY is not set; skipping live placekey check');

live('reads a placekey for a public coordinate', async () => {
	const result = await placekeyFromCoordinates({ key } as PlacekeyContext, {
		latitude: 37.7371,
		longitude: -122.44283,
	});
	expect(Array.isArray(result.places)).toBe(true);
});
