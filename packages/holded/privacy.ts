const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|secret|key|accessKey|socialSecurityNumber|nif|nifnie|nie|dni|vatId|fiscalId|taxNumber|taxCode|identityNumber|idNumber|passportNumber|cif|downloadUrl|signedUrl)$/i;

export function protectHoldedOutput(value: unknown, taxCode = false): unknown {
	if (typeof value === 'string' && /^(?:whsec_|hld_)/i.test(value))
		return '[REDACTED]';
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
	if (Array.isArray(value))
		return value.map((item) => protectHoldedOutput(item, taxCode));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!(taxCode && key === 'code') &&
					!privateFields.test(key.replace(/[_-]/g, '')),
			)
			.map(([key, item]) => [key, protectHoldedOutput(item, taxCode)]),
	);
}
