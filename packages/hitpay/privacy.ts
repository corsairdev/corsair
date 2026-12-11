const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|secret|salt|key|accessKey|bankRoutingNumber|identityNumber|passportNumber|nric|swiftCode|taxIdentificationNumber|nricFin|cardNumber|cardToken|cvv|cvc|taxNumber|signedUrl|downloadUrl)$/i;

export function protectHitPayOutput(value: unknown): unknown {
	if (typeof value === 'string' && /^https?:/i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:sig|signature|token|key|secret|code|access_key|api_key|x-amz-.+|x-goog-.+)$/i.test(
						key,
					),
				)
			)
				return '[REDACTED]';
		} catch {
			return '[REDACTED]';
		}
	}
	if (Array.isArray(value)) return value.map(protectHitPayOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!privateFields.test(key.replace(/[_-]/g, '')) && key !== 'webhook',
			)
			.map(([key, item]) => [key, protectHitPayOutput(item)]),
	);
}
