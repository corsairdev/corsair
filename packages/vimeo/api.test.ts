import { createCorsair } from 'corsair/core';
import { vimeo } from './index';

const key = process.env.VIMEO_ACCESS_TOKEN;
if (!key)
	console.warn(
		'Skipping Vimeo live tests. Set VIMEO_ACCESS_TOKEN to run them.',
	);

(key ? describe : describe.skip)('Vimeo live', () => {
	it('reads a public video', async () => {
		const api = createCorsair({ plugins: [vimeo({ key })] }).vimeo.api;
		await expect(
			api.videos.getVideo({ video_id: 258684937 }),
		).resolves.toMatchObject({
			uri: '/videos/258684937',
		});
	});
});
