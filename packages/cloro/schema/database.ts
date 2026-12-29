import { z } from 'zod';

// One row per engine, country, area and prompt: the latest answer cloro returned.
// Fields come from the monitor result objects in
// https://cloro.com/docs/api-reference/openapi.json (text, model, sources,
// organicResults, newsResults).
export const CloroSnapshot = z.object({
	id: z.string(),
	engine: z.enum([
		'chatgpt',
		'gemini',
		'aimode',
		'google',
		'googleNews',
		'bing',
		'bingAimode',
		'metaAi',
		// cloro dropped these engines; kept so snapshots saved before still parse.
		'perplexity',
		'copilot',
	]),
	prompt: z.string(),
	country: z.string().optional(),
	// US state for assistants, or the Google location / uule.
	area: z.string().optional(),
	text: z.string().optional(),
	model: z.string().optional(),
	sourceUrls: z.array(z.string()),
	checkedAt: z.coerce.date(),
});

export type CloroSnapshot = z.infer<typeof CloroSnapshot>;
