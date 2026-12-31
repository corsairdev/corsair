// anyapi runs ~500 endpoints through one action, apis.run({ sku }). This lists
// them for scripts/refresh-plugin-catalogs.mjs, which keeps anyapi.json beside it; the
// explorer build copies that into the plugin's catalog entry, so an agent can
// find "Instagram reel transcript" without knowing anyapi has it.

/** @type {import('../scripts/plugin-catalogs.mjs').CatalogSource} */
export default {
	via: 'apis.run',
	hint: 'An anyapi entry runs as corsair.anyapi.api.apis.run({ sku, input }); corsair.anyapi.api.apis.get({ sku }) gives the input it takes.',
	// Public: the catalog anyapi's own site lists.
	read: async ({ get }) =>
		((await get('https://api.getanyapi.com/catalog')).apis ?? [])
			.filter((a) => typeof a.slug === 'string' && a.slug)
			.map((a) => ({
				args: { sku: a.slug },
				description: [a.name, a.description].filter(Boolean).join(': '),
			})),
};
