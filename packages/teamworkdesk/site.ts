import { notSent } from './transport';

/**
 * The address of a Desk site. Takes `acme`, `acme.eu` for the European data
 * center, or the address as it stands in the browser. It always ends in
 * `.teamwork.com`, so the key goes nowhere else.
 */
export function baseOf(id: string, site: string) {
	const name = site
		.trim()
		.toLowerCase()
		.replace(/^https:\/\//, '')
		.replace(/[/?#].*$/, '')
		.replace(/\.teamwork\.com$/, '');
	// These two are addresses of Teamwork itself, not of a customer.
	if (
		!/^(?!(?:www|eu)(?:\.eu)?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.eu)?$/.test(
			name,
		)
	)
		throw notSent(
			id,
			'Teamwork Desk needs the name of your site: acme for acme.teamwork.com, or acme.eu for acme.eu.teamwork.com. An address of your own does not work here, so give the one that ends in teamwork.com.',
		);
	return `https://${name}.teamwork.com`;
}
