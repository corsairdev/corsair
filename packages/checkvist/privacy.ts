const confidentialField =
	/^(?:authorization|cookie|inbound_email|remote_api_key|remote_key|access_token|refresh_token|token|secret|webhook_secret|signature|api_key|password|private_key|client_secret|email|email_address|phone|phone_number)$/i;
const signedParameters =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|signature|sig|secret|x-amz-[a-z-]+|x-goog-[a-z-]+|key-pair-id|policy)=/i;

export function maskCheckvistOutput(
	value: unknown,
	key = '',
	depth = 0,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const text = (key ? value.replaceAll(key, '[REDACTED]') : value).replace(
			/post\+[a-z0-9_-]+\+\d+@checkvist\.com/gi,
			'[REDACTED]',
		);
		return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			signedParameters.test(url) || /^https?:\/\/[^/]+@/i.test(url)
				? '[REDACTED]'
				: url,
		);
	}
	if (Array.isArray(value)) {
		return value.map((item) => maskCheckvistOutput(item, key, depth + 1));
	}
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			const field = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replaceAll('-', '_');
			return confidentialField.test(field)
				? []
				: [[name, maskCheckvistOutput(item, key, depth + 1)]];
		}),
	);
}
