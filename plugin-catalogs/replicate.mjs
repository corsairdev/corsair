// Replicate runs any model by name (official ones) or version. This lists the
// models in its curated collections for scripts/refresh-plugin-catalogs.mjs
// (see plugin-catalogs/anyapi.mjs); its full list is tens of thousands.

/** @type {import('../scripts/plugin-catalogs.mjs').CatalogSource} */
export default {
	via: 'models.predictionsCreate',
	needs: 'REPLICATE_API_TOKEN',
	hint: 'A Replicate model runs as corsair.replicate.api.models.predictionsCreate({ owner, name, input }) when official, or corsair.replicate.api.predictions.create({ version, input }); corsair.replicate.api.models.get({ owner, name }) gives its input.',
	read: async ({ get, env }) => {
		const auth = { Authorization: `Bearer ${env.REPLICATE_API_TOKEN}` };
		const collections = 'https://api.replicate.com/v1/collections';
		const results = [];
		const visited = new Set();
		let next = collections;
		while (next) {
			const url = new URL(next, collections);
			if (url.origin + url.pathname !== collections || visited.has(url.href))
				throw new Error('Invalid Replicate collections page');
			visited.add(url.href);
			const page = await get(url.href, auth);
			results.push(...page.results);
			next = page.next;
		}
		// A model can belong to several collections. Pick the same description on each refresh.
		results.sort((a, b) => a.slug.localeCompare(b.slug));
		// Eight collections at a time: forty in a row took a minute.
		const lists = [];
		for (let i = 0; i < results.length; i += 8) {
			lists.push(
				...(await Promise.all(
					results.slice(i, i + 8).map(async (c) => ({
						c,
						models:
							(
								await get(
									`https://api.replicate.com/v1/collections/${encodeURIComponent(c.slug)}`,
									auth,
								)
							).models ?? [],
					})),
				)),
			);
		}
		const seen = new Set();
		const out = [];
		for (const { c, models } of lists) {
			for (const m of models) {
				const id = `${m.owner}/${m.name}`;
				if (!m.owner || !m.name || seen.has(id)) continue;
				// Only an official model runs by its name; any other by its version.
				const version = m.latest_version?.id;
				if (!m.is_official && !version) continue;
				seen.add(id);
				out.push({
					...(m.is_official
						? { args: { owner: m.owner, name: m.name } }
						: { via: 'predictions.create', args: { version } }),
					description: [id, c.name, m.description].filter(Boolean).join(': '),
				});
			}
		}
		return out;
	},
};
