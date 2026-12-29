import { notSent } from './transport';

/** The root of the site, from its address or from any page of its admin area. */
export function siteRoot(raw: string) {
	const invalid = notSent(
		'Use the address of your WordPress site, starting with https.',
	);
	let url: URL;
	try {
		url = new URL(
			/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`,
		);
	} catch {
		throw invalid;
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw invalid;
	return (
		url.origin +
		url.pathname
			.replace(/\/(?:wp-admin|wp-json|wp-login\.php|index\.php)(?:\/.*)?$/, '')
			.replace(/\/+$/, '')
	);
}

/** Where a call goes and what it signs in with. */
export function siteTarget(siteUrl: string, username: string, key: string) {
	// WordPress shows the password in groups of four and ignores the spaces.
	const password = key.replaceAll(' ', '');
	const pair = Buffer.from(`${username}:${password}`).toString('base64');
	return {
		base: siteRoot(siteUrl),
		headers: { Authorization: `Basic ${pair}` },
		secrets: [key, password, pair],
	};
}

const turns = new Map<string, Promise<void>>();

/** Runs work with the same name one after another. This holds for the calls of this process only. */
export async function inTurn<T>(name: string, work: () => Promise<T>) {
	const mine = (turns.get(name) ?? Promise.resolve()).then(work);
	// The next one waits for the end, good or bad.
	const over = mine.then(
		() => undefined,
		() => undefined,
	);
	turns.set(name, over);
	try {
		return await mine;
	} finally {
		if (turns.get(name) === over) turns.delete(name);
	}
}
