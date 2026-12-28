const privateField =
	/(?:signingKey|signing_key|access[_-]?token|refresh[_-]?token|client[_-]?secret|password|cardNumber|cardPan|cvv|cvc|contactEmail|receiptEmail|bankAccountNumber|gpsCoordinates|latitude|longitude)$/i;

// Also in JSON inside a text, where backslashes stand before the quotes. The value ends at a
// quote with as many of them as its first one, not at a quote inside it, or where the text is
// cut off. A backslash at its end is there more than once.
const NAMED =
	/("(?:signingKey|signing_key|access_token|refresh_token|password|client_secret)\\*"\s*:\s*(\\*)")[^]*?(?:(?<!\\)(?:\2\2\\\\)*\2"|(?<!\\)(?!\2)(?=\\*")|$)/gi;

export function protectZettleOutput(
	value: unknown,
	accessToken?: string,
	depth = 0,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (typeof value === 'string') {
		const text = accessToken
			? value.split(accessToken).join('[REDACTED]')
			: value;
		return text.replace(NAMED, '$1[REDACTED]$2"');
	}
	if (Array.isArray(value))
		return value.map((entry) =>
			protectZettleOutput(entry, accessToken, depth + 1),
		);
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value).map(([key, child]) => [
				key,
				privateField.test(key)
					? '[REDACTED]'
					: protectZettleOutput(child, accessToken, depth + 1),
			]),
		);
	}
	return value;
}
