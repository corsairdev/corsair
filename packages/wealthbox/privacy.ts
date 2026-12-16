const credentialField =
	/(?:^|_)(?:password|secret|token|api_key|credential|authorization|cookie|signature|private_key|hashed_key|pin|otp|target_url|default_value|ssn|social_security|passport|drivers_license|driver_license|green_card|tax_id|account_number|routing_number)(?:_|$)/i;
const signedLink =
	/[?&](?:token|key|secret|sig|signature|access_key|code|x-amz-[^=]+)=/i;

/** Secrets can appear inside a custom field, a nested record or webhook data. */
export function maskWealthboxOutput(value: unknown): unknown {
	if (typeof value === 'string')
		return value.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
			signedLink.test(url) ? '[REDACTED]' : url,
		);
	if (Array.isArray(value)) return value.map(maskWealthboxOutput);
	if (value === null || typeof value !== 'object') return value;
	const record = Object.fromEntries(Object.entries(value));
	const label = String(record.name ?? record.label ?? '');
	if (
		/(?:\bssn\b|social security|passport|driver.{0,3}license|green card|tax id|bank account|routing number|password|api key)/i.test(
			label,
		) &&
		Object.hasOwn(record, 'value')
	)
		record.value = undefined;
	return Object.fromEntries(
		Object.entries(record)
			.filter(
				([key]) =>
					!credentialField.test(
						key.replace(/[A-Z]/g, (letter) => '_' + letter.toLowerCase()),
					),
			)
			.map(([key, child]) => [key, maskWealthboxOutput(child)]),
	);
}
