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
	if (
		url.origin === 'https://app.plane.so' ||
		url.origin === 'https://api.plane.so'
	)
		return 'https://api.plane.so';
	// A final slash names the exact installation root, even for paths that resemble UI pages.
	if (url.pathname.endsWith('/'))
		return url.origin + url.pathname.replace(/\/+$/, '');

	return (
		url.origin +
		url.pathname.replace(
			/\/(?:api\/v2(?:\/.*)?|settings\/profile|[^/]+\/(?:projects|browse|analytics|drafts|workspace-settings|settings|views|notifications|dashboard|profile)(?:\/.*)?)$/,
			'',
		)
	);
}
