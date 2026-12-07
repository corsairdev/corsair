import { randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { zernio } from './index';

const key = process.env.ZERNIO_API_KEY;
if (!key)
	console.warn('Skipping zernio live checks. Set ZERNIO_API_KEY to run them.');
(key ? describe : describe.skip)('zernio live', () => {
	it('reads from the provider through createCorsair', async () => {
		const api = createCorsair({ plugins: [zernio({ key })] }).zernio.api;
		const profiles = await api.profiles.list({});
		expect(Array.isArray(profiles.profiles)).toBe(true);
		const posts = await api.posts.list({ limit: 1 });
		expect(Array.isArray(posts.posts)).toBe(true);
	});
	(process.env.ZERNIO_TEST_DRAFT === '1' ? it : it.skip)(
		'creates, reads and removes a draft with no publishing targets',
		async () => {
			const api = createCorsair({
				plugins: [zernio({ key, permissions: { mode: 'open' } })],
			}).zernio.api;
			const idempotencyKey = randomUUID();
			const response = await api.posts.create({
				isDraft: true,
				content: 'Corsair SDK draft verification ' + idempotencyKey,
				platforms: [],
				idempotencyKey,
			});
			if (!('post' in response) || !response.post?._id)
				throw new Error('Zernio did not return the new draft ID');
			const postId = response.post._id;
			try {
				const saved = await api.posts.get({ postId });
				expect(saved.post?.status).toBe('draft');
				expect(saved.post?._id).toBe(postId);
			} finally {
				await api.posts.delete({ postId });
			}
		},
	);
});
