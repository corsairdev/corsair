const sites = {
	nl: 'https://start.exactonline.nl',
	be: 'https://start.exactonline.be',
	de: 'https://start.exactonline.de',
	uk: 'https://start.exactonline.co.uk',
	us: 'https://start.exactonline.com',
	es: 'https://start.exactonline.es',
} as const;

export type ExactOnlineSite = keyof typeof sites;

export function exactOnlineOrigin(site: ExactOnlineSite = 'nl') {
	if (!Object.hasOwn(sites, site))
		throw new Error('Choose a supported Exact Online site');
	return sites[site];
}
