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
	if (
		url.searchParams.has('q') ||
		/\.(?:myjetbrains\.com|youtrack\.cloud)$/.test(url.hostname)
	)
		return (
			url.origin +
			url.pathname.replace(/\/issues$/, '').replace(/\/issue\/[^/]+$/, '')
		);
	return (
		url.origin +
		url.pathname.replace(
			/\/(?:api\/.+|issue\/[^/]+(?:\/.*)?|agiles\/[^/]+(?:\/.*)?|articles\/[^/]+(?:\/.*)?|hub\/users\/[^/]+(?:\/.*)?|admin\/projects(?:\/.*)?|users\/[^/]+(?:\/.*)?)$/,
			'',
		)
	);
}

export function hubOrigin(base: string) {
	const u = new URL(base);
	return /\.(?:myjetbrains\.com|youtrack\.cloud)$/.test(u.hostname) &&
		u.pathname === '/youtrack'
		? u.origin
		: base;
}
