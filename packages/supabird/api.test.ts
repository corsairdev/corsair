import { createCorsair } from 'corsair/core';
import { supabird } from './index';

// Reads only: nothing here saves, schedules or cancels a post.
const key = process.env.SUPABIRD_API_KEY;
if (!key) console.warn('Skipping SupaBird live tests: set SUPABIRD_API_KEY.');
const live = key ? describe : describe.skip;

live('SupaBird API', () => {
	const api = createCorsair({ plugins: [supabird({ key })] }).supabird.api;

	it('reads the account, social sets and lists', async () => {
		expect((await api.account.get({})).social_sets_count).toBeGreaterThan(0);
		expect((await api.socialSets.list({})).data.length).toBeGreaterThan(0);
		expect((await api.posts.listScheduled({ limit: 1 })).data).toBeDefined();
		expect((await api.posts.listPublished({ limit: 1 })).data).toBeDefined();
		expect((await api.drafts.list({ limit: 1 })).data).toBeDefined();
	});
});
