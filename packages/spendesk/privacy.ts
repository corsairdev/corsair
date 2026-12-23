const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secret|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|firstSixDigits|cardNumber|pan|cvv|cvc|pin|bankDetails|bankAccount|routingCode|taxNumber|vatRegistrationNumber|beneficiaryBankInformation|bankInfo|paymentInstructions|accountHolderName|sortCode|bankRoutingNumber|socialSecurityNumber|userPassword|underlyingPan|cardPin|activationCode|callbackUrl|uploadUrl|uploadFields|taxId|vatNumber|nationalId|url|endpointUrl|downloadUrl|signedUrl)$/i;

export function protectSpendeskOutput(value: unknown): unknown {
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
	if (Array.isArray(value)) return value.map(protectSpendeskOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !privateFields.test(key.replace(/[_-]/g, '')))
			.map(([key, item]) => [key, protectSpendeskOutput(item)]),
	);
}
