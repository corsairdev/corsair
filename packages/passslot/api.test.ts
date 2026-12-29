import type { PassslotContext } from './context';
import { passslotEndpointsNested as endpoints } from './endpoints';

const key = process.env.PASSSLOT_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn(
		'PASSSLOT_API_KEY is not set. Skipping the live PassSlot API tests.',
	);

const ctx = {
	key,
	$getAccountId: async () => undefined,
} as unknown as PassslotContext;

live('lists wallet templates, pass types and passes', async () => {
	expect(Array.isArray(await endpoints.templates.list(ctx, {}))).toBe(true);
	expect(Array.isArray(await endpoints.passTypes.list(ctx, {}))).toBe(true);
	expect(Array.isArray(await endpoints.passes.list(ctx, {}))).toBe(true);
});
