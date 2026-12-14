const deniedField =
	/(?:password|secret|access_token|refresh_token|api_key|bank_account_number|iban|bic|swift|vat_number|siren|siret|tax_id|reg_no|national_id|callback_url|signed_url|download_url|pdf_url|public_url|payment_url|access_url)$/i;

export function protectPennylaneOutput(value: unknown): unknown {
	if (typeof value === 'string' && /^https?:/i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:token|sig|signature|secret|code|key|x-amz-.+)$/i.test(key),
				)
			)
				return '[REDACTED]';
		} catch {
			return '[REDACTED]';
		}
	}
	if (Array.isArray(value)) return value.map(protectPennylaneOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !deniedField.test(key))
			.map(([key, item]) => [key, protectPennylaneOutput(item)]),
	);
}
