const REDACTED = '[REDACTED]';
const credentialField =
	/(?:^|_)(?:authorization|cookie|access_token|refresh_token|token|secret|credentials?|api_key|private_key|password|webhook_url|pin|otp|signature|passphrase|access_code|client_secret|integration_key|track_event_secret|webhook_secret|header_value|signed_document|signed_documents|signing_url|recipient_url|signed_url|embedded_url|sign_url|public_link|signer_link|action_link|action_links|embedded_url|sending_url|download_url|redirect_url|share_url|open_url)$/i;
const signedLink =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|signature|sig|secret|x-amz-[a-z-]+|x-goog-[a-z-]+|key-pair-id|policy)=/i;

export function maskPendoOutput(value: unknown, key = '', depth = 0): unknown {
	if (depth > 64) return REDACTED;
	if (typeof value === 'string') {
		if (/^\s*[{[]/.test(value)) {
			try {
				return JSON.stringify(
					maskPendoOutput(JSON.parse(value), key, depth + 1),
				);
			} catch {
				// Preserve ordinary strings and redact signed URLs within them.
			}
		}
		const text = key ? value.replaceAll(key, REDACTED) : value;
		return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			signedLink.test(url) || /^https?:\/\/[^/]+@/i.test(url) ? REDACTED : url,
		);
	}
	if (Array.isArray(value))
		return value.map((item) => maskPendoOutput(item, key, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			const field = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replaceAll('-', '_');
			return credentialField.test(field)
				? []
				: [[name, maskPendoOutput(item, key, depth + 1)]];
		}),
	);
}
