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
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(
				/\/(?:api\/v3|projects(?=\/)|notifications|wp|my\/account|my\/access_tokens?|my\/page|work_packages|admin|login|activity|meetings|home)(?:\/.*)?$/,
				'',
			)
	);
}
