import type { PassslotContext } from './context';
import { templatesList } from './endpoints';

const key = process.env.PASSSLOT_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('PASSSLOT_API_KEY is not set; skipping live template check');

live('lists templates with the configured key', async () => {
	const result = await templatesList({ key } as PassslotContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
