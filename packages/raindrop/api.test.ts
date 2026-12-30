import { createRaindropOperation } from './endpoints';
import type { RaindropContext } from './index';

// A Raindrop.io test token (App Management Console > your app > Test token) or an OAuth access token.
const key = process.env.RAINDROP_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Raindrop live test. Set RAINDROP_API_KEY to a Raindrop.io test token.\n',
	);

(key ? it : it.skip)(
	'reads the signed-in user, the root collections and one page of raindrops',
	async () => {
		const ctx = {
			key,
			options: {},
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
			// `unknown` because a test context fills only the fields endpoints read.
		} as unknown as RaindropContext;
		const me = await createRaindropOperation('user.get')(ctx, {});
		expect(me.user?._id).toEqual(expect.any(Number));
		const roots = await createRaindropOperation('collections.listRoot')(
			ctx,
			{},
		);
		expect(Array.isArray(roots.items)).toBe(true);
		const page = await createRaindropOperation('raindrops.list')(ctx, {
			collectionId: 0,
			perpage: 1,
		});
		expect(page.count).toEqual(expect.any(Number));
	},
	30_000,
);
