import { ScreenshotEntity } from './database';

export const ScreenshotfyiSchema = {
	version: '1.0.0',
	entities: { screenshots: ScreenshotEntity },
} as const;
