import { createCorsair } from 'corsair/core';
import { tumblr } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.TUMBLR_CONSUMER_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Tumblr live tests. Set CORSAIR_PLUGIN_LIVE=1 and TUMBLR_CONSUMER_KEY.\n',
	);
(key ? describe : describe.skip)('Tumblr live API', () => {
	it('reads published posts from the Tumblr Staff blog', async () => {
		const { api } = createCorsair({ plugins: [tumblr({ key })] }).tumblr;
		await expect(
			api.posts.list({ 'blog-identifier': 'staff.tumblr.com', limit: 1 }),
		).resolves.toMatchObject({ response: { posts: expect.any(Array) } });
	});
});
