const secretKey =
	/(?:^|_)(?:secret|password|token|api_key|credential|authorization|cookie|signature|private_key|card_number|account_number|bank_routing|ssn|taxpayer_id)(?:_|$)/i;
const signedLink =
	/[?&](?:access_token|secret|sig|signature|access_key|x-amz-[^=]+)=/i;

export function maskNationBuilderOutput(
	value: unknown,
	processToken = false,
): unknown {
	if (typeof value === 'string')
		return signedLink.test(value) ? '[REDACTED]' : value;
	if (Array.isArray(value))
		return value.map((item) => maskNationBuilderOutput(item));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					(processToken && key === 'token') ||
					!secretKey.test(
						key.replace(/[A-Z]/g, (letter) => '_' + letter.toLowerCase()),
					),
			)
			.map(([key, child]) => [key, maskNationBuilderOutput(child)]),
	);
}
