const REDACTED = '[REDACTED]';
const credentialField =
	/(?:^|_)(?:authorization|cookie|access_token|refresh_token|token|secret|credentials?|api_key|private_key|password|webhook_url|pin|otp|signature|signature_key|signing_key|passphrase|upload_urls|download_url|download_link|share_url|share_link|upload_url|chunk_uri|finish_uri|redirection_url|web_app_link)$/i;
const signedLink =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|signature|sig|secret|x-amz-[a-z-]+|x-goog-[a-z-]+|key-pair-id|policy)=/i;

export function maskSharefileOutput(
	value: unknown,
	key = '',
	depth = 0,
): unknown {
	if (depth > 64) return REDACTED;
	if (typeof value === 'string') {
		if (/^\s*[{[]/.test(value)) {
			try {
				return JSON.stringify(
					maskSharefileOutput(JSON.parse(value), key, depth + 1),
				);
			} catch {
				// Preserve ordinary strings and redact signed URLs within them.
			}
		}
		const text = key ? value.replaceAll(key, REDACTED) : value;
		return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			signedLink.test(url) ||
			/^https?:\/\/(?:[^/]+@|[a-z0-9-]+\.sharefile\.com\/[dr]-)/i.test(url)
				? REDACTED
				: url,
		);
	}
	if (Array.isArray(value))
		return value.map((item) => maskSharefileOutput(item, key, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			const field = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replaceAll('-', '_');
			return credentialField.test(field)
				? []
				: [[name, maskSharefileOutput(item, key, depth + 1)]];
		}),
	);
}
