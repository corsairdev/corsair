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
	// Plane itself adds a trailing slash to work item links. Strip the workspace
	// and page together so a preceding installation path stays intact.
	const path = url.pathname.replace(
		/\/[^/]+\/(?:projects|browse|analytics|drafts|workspace-settings|settings|views|notifications|dashboard|profile)(?:\/.*)?$/,
		'',
	);
	if (path.endsWith('/')) return url.origin + path.replace(/\/+$/, '');
	return url.origin + path.replace(/\/api\/v2(?:\/.*)?$/, '');
}
