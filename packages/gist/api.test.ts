import type { GistContext } from './context';
import { gistsList } from './endpoints';

const key = process.env.GIST_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('GIST_API_KEY is not set; skipping live check');
}

live('calls gists.list', async () => {
	const result = await gistsList({ key } as GistContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
