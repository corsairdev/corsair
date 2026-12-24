export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid server URL');
	}
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		!url.hostname ||
		(url.protocol !== 'https:' &&
			!(
				url.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
			))
	)
		throw new Error('Invalid server URL');
	// A final slash names the exact installation root, even for paths that resemble UI pages.
	if (url.pathname.endsWith('/'))
		return url.origin + url.pathname.replace(/\/+$/, '');

	return (
		url.origin +
		url.pathname.replace(
			/\/(?:api\/v3(?:\/.*)?|projects\/[^/]+(?:\/.*)?|wp\/\d+|my\/(?:account|access_tokens?|page)|work_packages\/\d+(?:\/.*)?)$/,
			'',
		)
	);
}
