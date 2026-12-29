/**
 * The address people open Retool at, without the page they were on. Retool
 * answers its API at /api/v2 there, on Cloud, in a space and on an own server.
 */
export function server(raw: string) {
	const text = raw.trim();
	let url: URL;
	try {
		url = new URL(text.includes('://') ? text : 'https://' + text);
	} catch {
		throw new Error('Invalid Retool address');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		text.includes('\\') ||
		!/[.:]|^localhost$/.test(url.hostname) ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid Retool address');
	return url.origin;
}
