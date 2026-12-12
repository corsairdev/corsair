const SECRET_FIELD =
	/^(?:password|passcode|secret|token|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|x[-_]api[-_]key|webhook[-_]?secret|signing[-_]?secret|cookie|cookies|signature|export[_-]?url|download[_-]?url|csv[_-]?url)$/i;
const WEBHOOK_URL_FIELD = /^webhook[_-]?url$/i;
const URL_RUN = /https?:\/\/[^\s"'<>]+/gi;
const SECRET_LINK_MARKER =
	/(?:https?:\/\/hooks\.slack\.com\/services\/|[?&](?:x-goog-signature|x-amz-signature|token|access_key|signature)=)/i;

/** Scrub arbitrary provider JSON before its endpoint-specific schema validates it. */
export function safeOutput(value: unknown, key = '', depth = 0): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const result = value.replace(URL_RUN, (url) =>
			SECRET_LINK_MARKER.test(url) ? '[REDACTED]' : url,
		);
		if (!key) return result;
		if (key.length < 6) {
			const literal = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			return result.replace(
				new RegExp(`(?<![A-Za-z0-9])${literal}(?![A-Za-z0-9])`, 'g'),
				'[REDACTED]',
			);
		}
		return result.replaceAll(key, '[REDACTED]');
	}
	if (Array.isArray(value))
		return value.map((entry) => safeOutput(entry, key, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, entry]) => {
				if (!WEBHOOK_URL_FIELD.test(field)) {
					return [field, safeOutput(entry, key, depth + 1)];
				}
				if (entry === null) return [field, null];
				const url = typeof entry === 'string' ? URL.parse(entry) : null;
				if (url?.protocol === 'https:' && !url.username && !url.password) {
					return [field, '[REDACTED]'];
				}
				throw new Error('GetLeads.io returned an invalid webhook URL setting');
			}),
	);
}
