import type { RawgContext } from './context';
import { genresList } from './endpoints';

const key = process.env.RAWG_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('RAWG_API_KEY is not set; skipping live genre list');
}

live('lists genres with the configured key', async () => {
	const result = await genresList({ key } as RawgContext, { page_size: 1 });
	expect(Array.isArray(result.results)).toBe(true);
});
