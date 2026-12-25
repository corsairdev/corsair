const OLD = /^(?!(www|api|support|status|help)\.)[a-z0-9-]+\.checkfront\.com$/;
/** Where Checkfront moves companies to: https://api.checkfront.com/overview/auth.html */
const NEW = /^[a-z0-9-]+\.manage\.[a-z]{2}\d+\.bookingplatform\.app$/;
const known = (name: string) => OLD.test(name) || NEW.test(name);

/** The host of a company, from the address people copy out of their browser. */
export function host(raw: string) {
	const text = raw.trim();
	let url: URL | undefined;
	try {
		url = new URL(text.includes('://') ? text : `https://${text}`);
	} catch {
		// Said below.
	}
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		text.includes('\\') ||
		!known(url.hostname)
	)
		throw new Error(
			'Invalid Checkfront address. Use the one you open Checkfront with, such as your-company.checkfront.com.',
		);
	return url.hostname;
}

/** Where a redirect says the company is now, if that is an address of Checkfront. */
export function moved(response: Response) {
	const location = response.headers.get('Location') ?? '';
	const name = URL.canParse(location) ? new URL(location).hostname : '';
	return known(name) ? `, ${name}` : '';
}
