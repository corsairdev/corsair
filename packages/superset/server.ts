// Keep reverse proxy prefixes. Drop browser navigation, never forward the search or fragment.
export function serverUrl(input: string) {
	const value = input.trim();
	const invalid = () =>
		new Error('Provide an HTTPS server URL without credentials.');
	if (
		!value ||
		/[\\\s\x00-\x1f\x7f]/.test(value) ||
		/^(?!https?:)[a-z][a-z\d+.-]*:\/\//i.test(value)
	)
		throw invalid();
	const address = /^https?:\/\//i.test(value) ? value : 'https://' + value;
	if (
		!URL.canParse(address) ||
		!/^https?:\/\/[^/?#]+/i.test(address) ||
		/^https?:\/\/[^/?#]*@/i.test(address)
	)
		throw invalid();
	const url = new URL(address);
	if (
		url.username ||
		url.password ||
		(url.protocol !== 'https:' &&
			!['127.0.0.1', '[::1]', 'localhost'].includes(url.hostname))
	)
		throw invalid();
	// A proxy mount can contain UI names like roles. Match short navigation
	// paths only as suffixes and give explicit product routes priority.
	const explicit =
		/\/(?:api\/v1|superset\/(?:dashboard|welcome|explore|sqllab|profile))(?:\/|$)/i.exec(
			url.pathname,
		);
	const navigation =
		/\/(?:dashboard\/[^/]+|explore|savedqueryview\/list|databaseview\/list|alert\/list|users\/list|roles|user_info|chart\/add|swagger\/v1|chart\/list|tablemodelview\/list|login|sqllab)\/?$/i.exec(
			url.pathname,
		);
	const prefix = url.pathname.slice(
		0,
		explicit?.index ?? navigation?.index ?? url.pathname.length,
	);
	return url.origin + prefix.replace(/\/+$/, '');
}
