import { ScreenshotfyiSchema } from './schema';
import { ScreenshotEntity } from './schema/database';

describe('ScreenshotfyiSchema', () => {
	it('stores the screenshot id only', () => {
		expect(Object.keys(ScreenshotfyiSchema.entities)).toEqual(['screenshots']);
		expect(ScreenshotEntity.safeParse({ id: 's1' }).success).toBe(true);
		expect(
			ScreenshotEntity.safeParse({ url: 'https://cdn.screenshot.fyi/a.png' })
				.success,
		).toBe(false);
	});
});
