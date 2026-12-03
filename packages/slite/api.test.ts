import type { SliteContext } from './context';
import { notesList } from './endpoints';

const key = process.env.SLITE_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('SLITE_API_KEY is not set; skipping live check');
}

live('calls notes.list', async () => {
	const result = await notesList({ key } as SliteContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
