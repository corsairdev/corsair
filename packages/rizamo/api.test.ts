import type { RizamoContext } from './index';
import { rizamo, rizamoEndpointSchemas } from './index';

/**
 * Reads from the real API, with `pnpm --filter @corsair-dev/rizamo test:live`
 * and RIZAMO_API_KEY set. Nothing here creates, changes or publishes. Make a key
 * in Rizamo under Developers: read permissions are enough.
 */
const key = process.env.RIZAMO_API_KEY;
if (!key) {
	console.warn(
		'RIZAMO_API_KEY is not set: skipping the tests on the real API.',
	);
}
const live = key ? describe : describe.skip;

live('Rizamo API', () => {
	const { profiles, accounts, posts, analytics } = rizamo().endpoints!;
	// unknown: the endpoints read only the key and the store, and this one keeps nothing.
	const ctx = {
		key,
		options: {},
		db: {},
		$getAccountId: async () => 'live',
	} as unknown as RizamoContext;

	const fits = (
		operation: keyof typeof rizamoEndpointSchemas,
		// unknown: what the live API sent, checked against the schema here.
		answer: unknown,
	) =>
		expect(
			rizamoEndpointSchemas[operation].output.safeParse(answer).error,
		).toBeUndefined();

	it('lists the profiles, and reads the queue of one', async () => {
		const answer = await profiles.list(ctx, {});
		fits('profiles.list', answer);
		const [first] = answer.items;
		if (first) {
			fits(
				'profiles.getQueue',
				await profiles.getQueue(ctx, { id: first.id, count: 3 }),
			);
		}
	});

	it('lists the accounts', async () => {
		fits('accounts.list', await accounts.list(ctx, { limit: 5 }));
	});

	it('lists posts, and reads one', async () => {
		const answer = await posts.list(ctx, { limit: 5 });
		fits('posts.list', answer);
		const [first] = answer.items;
		if (first) fits('posts.get', await posts.get(ctx, { id: first.id }));
	});

	it('reads the results of the last 30 days', async () => {
		fits(
			'analytics.getOverview',
			await analytics.getOverview(ctx, { days: 30 }),
		);
		fits(
			'analytics.listPosts',
			await analytics.listPosts(ctx, { days: 30, limit: 5 }),
		);
	});
});
