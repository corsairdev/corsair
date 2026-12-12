const SECRET_FIELD =
	/^(?:password|passcode|secret|token|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|x[-_]api[-_]key|webhook[-_]?secret|signing[-_]?secret|cookie|cookies|signature|export[_-]?url|download[_-]?url|webhook[_-]?url)$/i;
const URL_RUN = /https?:\/\/[^\s"'<>]+/gi;
const SECRET_LINK_MARKER =
	/(?:^https?:\/\/hooks\.slack\.com\/services\/|[?&](?:x-goog-signature|x-amz-signature|token|access_key|signature)=)/i;

/** Mask credential fields and links without comparing parsed numeric data to the API key. */
export function safeOutput(value: unknown, key = '', depth = 0): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const result = value.replace(URL_RUN, (url) =>
			SECRET_LINK_MARKER.test(url) ? '[REDACTED]' : url,
		);
		if (!key || (key.length < 6 && result !== key)) return result;
		return result.replaceAll(key, '[REDACTED]');
	}
	if (Array.isArray(value))
		return value.map((entry) => safeOutput(entry, key, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, entry]) => [field, safeOutput(entry, key, depth + 1)]),
	);
}
