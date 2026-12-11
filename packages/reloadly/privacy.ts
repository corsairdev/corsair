const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|redeemCode|cardCode|cardNumber|cardPin|pin|pinDetails?|accountNumber|signedUrl|downloadUrl)$/i;

export function protectReloadlyOutput(value: unknown): unknown {
	if (typeof value === 'string' && /^https?:/i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:sig|signature|token|key|secret|code|x-amz-.+|x-goog-.+)$/i.test(
						key,
					),
				)
			)
				return '[REDACTED]';
		} catch {
			return '[REDACTED]';
		}
	}
	if (Array.isArray(value)) return value.map(protectReloadlyOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key, item]) => {
				const field = key.replace(/[_-]/g, '');
				return (
					!privateFields.test(field) ||
					(/^pin$/i.test(field) && typeof item === 'boolean')
				);
			})
			.map(([key, item]) => [key, protectReloadlyOutput(item)]),
	);
}
