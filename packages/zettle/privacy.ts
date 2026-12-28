const privateField =
	/(?:signingKey|signing_key|access[_-]?token|refresh[_-]?token|client[_-]?secret|password|cardNumber|cardPan|cvv|cvc|contactEmail|receiptEmail|bankAccountNumber|gpsCoordinates|latitude|longitude)$/i;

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
		return text.replace(
			/("(?:signingKey|signing_key|access_token|refresh_token|password|client_secret)\\*"\s*:\s*(\\*)")[^"]*"/gi,
			'$1[REDACTED]$2"',
		);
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
