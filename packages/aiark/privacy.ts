const SECRET_FIELD =
	/^(?:password|passcode|secret|token|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|x[-_]?token|x[-_]api[-_]key|webhook[-_]?secret|signing[-_]?secret|cookie|cookies|signature)$/i;
const SECRET_LINK =
	/https?:\/\/[^\s"'<>]*(?:hooks\.slack\.com\/services\/|[?&](?:x-goog-signature|x-amz-signature|token|access_key|signature)=)[^\s"'<>]*/gi;

/** Mask credential fields and links without comparing parsed numeric data to the API key. */
export function safeOutput(value: unknown, key = '', depth = 0): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const result = value.replace(SECRET_LINK, '[REDACTED]');
		if (!key || (key.length < 6 && result !== key)) return result;
		return result.replaceAll(key, '[REDACTED]');
	}
	if (Array.isArray(value))
		return value.map((entry) => safeOutput(entry, key, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	const record = value as Record<string, unknown>;
	// Notification diagnostics echo the callback endpoint's untrusted response body.
	const entries =
		'delivered' in record &&
		record.webhook &&
		typeof record.webhook === 'object'
			? {
					...record,
					webhook: Object.fromEntries(
						Object.entries(record.webhook).filter(([key]) => key !== 'body'),
					),
				}
			: record;
	return Object.fromEntries(
		Object.entries(entries)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, entry]) => [field, safeOutput(entry, key, depth + 1)]),
	);
}
