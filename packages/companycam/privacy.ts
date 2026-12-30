const confidentialField =
	/^(?:authorization|cookie|access_token|refresh_token|token|secret|webhook_secret|signature|api_key|authorization_header|header_value|request_headers|response_headers|headers|upload_url|password|private_key|client_secret|email|email_address|phone|phone_number)$/i;
const signedParameters =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|signature|sig|secret|x-amz-[a-z-]+|x-goog-[a-z-]+|key-pair-id|policy)=/i;

export function maskCompanyCamOutput(
	value: unknown,
	key = '',
	depth = 0,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		if (/^\s*[\[{]/.test(value)) {
			try {
				return JSON.stringify(
					maskCompanyCamOutput(JSON.parse(value), key, depth + 1),
				);
			} catch {
				/* Ordinary text can also start with a brace. */
			}
		}
		const text = key ? value.replaceAll(key, '[REDACTED]') : value;
		return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			signedParameters.test(url) || /^https?:\/\/[^/]+@/i.test(url)
				? '[REDACTED]'
				: url,
		);
	}
	if (Array.isArray(value)) {
		return value.map((item) => maskCompanyCamOutput(item, key, depth + 1));
	}
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			const field = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replaceAll('-', '_');
			return confidentialField.test(field)
				? []
				: [[name, maskCompanyCamOutput(item, key, depth + 1)]];
		}),
	);
}
