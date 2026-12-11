const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|secret|appSecret|apiToken|accessKey|paymentToken|cardNumber|cardPin|cvv|cvc|giftCardCode|checkoutToken|cartToken|pin|sessionToken|orderStatusUrl|bankRoutingNumber|socialSecurityNumber|passportNumber|nric|signedUrl|downloadUrl)$/i;

export function protectShoplineOutput(
	value: unknown,
	giftCard = false,
): unknown {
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
	if (Array.isArray(value))
		return value.map((item) => protectShoplineOutput(item, giftCard));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!(giftCard && key === 'code') &&
					!privateFields.test(key.replace(/[_-]/g, '')),
			)
			.map(([key, item]) => [key, protectShoplineOutput(item, giftCard)]),
	);
}
