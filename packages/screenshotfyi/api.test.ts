import type { ScreenshotfyiContext } from './context';
import { screenshotsTake } from './endpoints';

const key = process.env.SCREENSHOTFYI_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn(
		'SCREENSHOTFYI_API_KEY is not set; skipping live screenshot check',
	);

live('takes a screenshot of a public page', async () => {
	const result = await screenshotsTake(
		{ key, $getAccountId: async () => 'live-test' } as ScreenshotfyiContext,
		{
			url: 'https://example.com',
		},
	);
	expect(result.screenshots).toHaveLength(1);
	expect(result.screenshots[0]?.url).toMatch(/^https?:\/\//);
});
