const protectedFields =
	/^(?:customerTaxIds?|taxIds?|taxIdentificationNumber|taxpayerIdentificationNumber|exemptionNumber|exemptionNo|exemptNo|taxRegistrationNumber|vatId|vatNumber|tin|ein|ssn|apiKey|accessToken|refreshToken|authorization|secret|password|contentsBase64|certificateContents|iban|routingNumber|bankAccountNumber)$/i;

export function protectAnrokOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(protectAnrokOutput);
	if (typeof value === 'string' && /^https?:/i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:token|sig|signature|key|secret|code|x-amz-.+|x-goog-.+)$/i.test(
						key,
					),
				)
			)
				return '[REDACTED]';
		} catch {
			return '[REDACTED]';
		}
	}
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !protectedFields.test(key.replace(/[_-]/g, '')))
			.map(([key, item]) => [key, protectAnrokOutput(item)]),
	);
}
