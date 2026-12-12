const SECRET_FIELD =
	/^(?:password|passcode|secret|token|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|authorization|x[-_]api[-_]key|webhook[-_]?secret|signing[-_]?secret|cookie|cookies|signature)$/i;
const SECRET_LINK =
	/https?:\/\/[^\s"'<>]*(?:hooks\.slack\.com\/services\/|[?&](?:x-goog-signature|x-amz-signature|token|access_key|signature)=)[^\s"'<>]*/gi;

/** Mask credential fields and links without comparing parsed numeric data to the API key. */
export function safeOutput(
	value: unknown,
	key = '',
	depth = 0,
	preserveId = false,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const result = preserveId
			? value
			: value.replace(SECRET_LINK, '[REDACTED]');
		if (!key || (key.length < 6 && result !== key)) return result;
		return result.replaceAll(key, '[REDACTED]');
	}
	if (Array.isArray(value))
		return value.map((entry) => safeOutput(entry, key, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, entry]) => [
				field,
				safeOutput(entry, key, depth + 1, field === 'externalID'),
			]),
	);
}
