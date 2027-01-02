/**
 * Live tests against loopling. They run when LOOPLING_API_KEY is set (CI has
 * none, so they skip), and only read, which is free. LOOPLING_LIVE_GENERATE=1
 * also makes one 2-second 480p video, about $0.08.
 */
import { createCorsair } from 'corsair/core';
import { loopling } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

const key = process.env.LOOPLING_API_KEY ?? '';
if (!key) console.warn('LOOPLING_API_KEY is not set: skipping the live tests.');
const describeLive = key ? describe : describe.skip;
const itGenerate = process.env.LOOPLING_LIVE_GENERATE === '1' ? it : it.skip;

// The API's own deadline ends a video within the hour.
const LONGEST_VIDEO_MS = 65 * 60_000;

describeLive('loopling, live', () => {
	const { api } = createCorsair({ plugins: [loopling({ key })] }).loopling;

	it('reads the account and the models on sale', async () => {
		expect((await api.account.get({})).ink.balance).toBeGreaterThanOrEqual(0);
		expect((await api.models.list({})).data.length).toBeGreaterThan(0);
	});

	itGenerate(
		'makes a video and downloads it',
		async () => {
			const { id } = await api.videos.create({
				model: 'happywan',
				prompt: 'A paper boat drifts across a calm pond at sunrise',
				resolution: '480p',
				duration: 2,
				max_price_usd: 0.2,
			});
			let video = await api.videos.get({ id });
			while (video.status === 'queued' || video.status === 'running') {
				const seconds = Math.max(5, (video.estimated_seconds ?? 0) / 10);
				await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
				video = await api.videos.get({ id });
			}

			console.log(id, video.status, video.usd_payg_charged, video.error);
			expect(video.status).toBe('succeeded');
			expect(video.usd_payg_charged).toBeGreaterThan(0);
			const file = await fetch(video.video?.url ?? '');
			expect(file.headers.get('content-type')).toBe('video/mp4');
			expect((await file.arrayBuffer()).byteLength).toBeGreaterThan(10_000);
		},
		LONGEST_VIDEO_MS,
	);
});
