/** A domain anyone can look up, like linear.app. Not a URL, an email or an IP address. */
export function publicDomain(text: string): string | null {
	const domain = text.trim().toLowerCase();
	return domain.length <= 253 &&
		/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain) &&
		!/\.(local|localhost|internal|lan|arpa|onion|home)$/.test(domain)
		? domain
		: null;
}
export const PUBLIC_DOMAIN_HINT =
	'Enter a public domain like linear.app, without an email address or URL.';
