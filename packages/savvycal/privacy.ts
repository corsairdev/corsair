const REDACTED = '[REDACTED]';
const credentialField =
	/(?:^|_)(?:authorization|cookie|access_token|refresh_token|token|secret|credentials?|api_key|private_key|password|webhook_url|pin|otp|signature|passphrase|signing_secret|manage_url|reschedule_url|cancel_url|join_url)$/i;
const signedLink =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|pwd|passcode|password|signature|sig|secret|x-amz-[a-z-]+|x-goog-[a-z-]+|key-pair-id|policy)=/i;

export function maskSavvycalOutput(
	value: unknown,
	key = '',
	depth = 0,
	privateUrls: readonly string[] = [],
): unknown {
	if (depth > 64) return REDACTED;
	if (typeof value === 'string') {
		if (/^\s*[{[]/.test(value)) {
			try {
				return JSON.stringify(
					maskSavvycalOutput(JSON.parse(value), key, depth + 1, privateUrls),
				);
			} catch {
				// Preserve ordinary strings and redact signed URLs within them.
			}
		}
		let text = key ? value.replaceAll(key, REDACTED) : value;
		for (const privateUrl of privateUrls)
			text = text.replaceAll(privateUrl, REDACTED);
		return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			signedLink.test(url) || /^https?:\/\/[^/]+@/i.test(url) ? REDACTED : url,
		);
	}
	if (Array.isArray(value))
		return value.map((item) =>
			maskSavvycalOutput(item, key, depth + 1, privateUrls),
		);
	if (!value || typeof value !== 'object') return value;
	const conferencing =
		'conferencing' in value &&
		value.conferencing &&
		typeof value.conferencing === 'object'
			? value.conferencing
			: undefined;
	const privateLocation =
		conferencing && 'join_url' in conferencing
			? conferencing.join_url
			: undefined;
	const localUrls =
		typeof privateLocation === 'string' && /^https?:\/\//i.test(privateLocation)
			? [...privateUrls, privateLocation]
			: privateUrls;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			if (
				name === 'location' &&
				typeof privateLocation === 'string' &&
				item === privateLocation
			)
				return [];
			const field = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replaceAll('-', '_');
			return credentialField.test(field)
				? []
				: [[name, maskSavvycalOutput(item, key, depth + 1, localUrls)]];
		}),
	);
}
