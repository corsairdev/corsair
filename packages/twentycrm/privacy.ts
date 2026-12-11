const credentialField =
	/(?:^|_)(?:password|secret|token|api_key|credential|authorization|cookie|signature|private_key|hashed_key|pin|otp|target_url|default_value)(?:_|$)/i;
const signedLink =
	/[?&](?:token|key|secret|sig|signature|access_key|code|x-amz-[^=]+)=/i;

/** Secrets can appear inside a custom field, a nested record or webhook data. */
export function maskTwentyCrmOutput(value: unknown): unknown {
	if (typeof value === 'string')
		return signedLink.test(value) ? '[REDACTED]' : value;
	if (Array.isArray(value)) return value.map(maskTwentyCrmOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!credentialField.test(
						key.replace(/[A-Z]/g, (letter) => '_' + letter.toLowerCase()),
					),
			)
			.map(([key, child]) => [key, maskTwentyCrmOutput(child)]),
	);
}
