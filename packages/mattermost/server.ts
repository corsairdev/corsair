export function mattermostServerUrl(input: string | undefined) {
	let url: URL;
	try {
		url = new URL(input ?? '');
	} catch {
		throw new Error('Set the Mattermost server URL for this connection');
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		(url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) ||
		url.username ||
		url.password ||
		url.search ||
		url.hash
	)
		throw new Error(
			'Use a Mattermost HTTPS server URL without credentials, query or fragment',
		);
	const path = url.pathname.replace(/\/+$/, '').replace(/\/api\/v4$/, '');
	return url.origin + path;
}
