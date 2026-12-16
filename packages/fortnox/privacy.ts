const hidden =
	/(?:password|secret|access.?token|refresh.?token|api.?key|bankaccount(number)?|bankgiro|plusgiro|iban|bic|swift|personal(identification|identity)?number|organi[sz]ationnumber|socialsecuritynumber|taxregistrationnumber|vatnumber)$/i;

export function protectFortnoxOutput(value: unknown): unknown {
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
	if (Array.isArray(value)) return value.map(protectFortnoxOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !hidden.test(key))
			.map(([key, item]) => [key, protectFortnoxOutput(item)]),
	);
}
