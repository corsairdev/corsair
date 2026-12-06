// Apify runs any Actor in its store through one action. This lists the most
// used Actors for scripts/refresh-plugin-catalogs.mjs (see plugin-catalogs/anyapi.mjs).

/** @type {import('../scripts/plugin-catalogs.mjs').CatalogSource} */
export default {
	via: 'acts.runActorSyncGetDatasetItems',
	hint: "An Apify Actor runs as corsair.apify.api.acts.runActorSyncGetDatasetItems({ actorId, ... }) with the Actor's own input; its README on apify.com/<actorId> lists that input.",
	// Public. The store holds 130k Actors, most barely used: the 1,000 most
	// popular cover what people run, and keep the catalog small.
	read: async ({ get }) =>
		(
			(await get('https://api.apify.com/v2/store?limit=1000&sortBy=popularity'))
				.data?.items ?? []
		)
			.filter((a) => a.username && a.name)
			.map((a) => ({
				args: { actorId: `${a.username}~${a.name}` },
				description: [a.title, a.description].filter(Boolean).join(': '),
			})),
};
