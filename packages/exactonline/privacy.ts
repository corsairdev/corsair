const hidden =
	/^(?:__metadata|__next|hashcode)$|(?:token|secret|password|iban|bsn|citizenservicenumber|socialsecuritynumber|bankaccounts?|bankaccountnumber|cardnumber|vatnumber|taxregistrationnumber|uniquetaxpayerreference|rsin|callbackurl)$/i;

export function protectExactOnlineOutput(value: unknown): unknown {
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
	if (Array.isArray(value)) return value.map(protectExactOnlineOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !hidden.test(key))
			.map(([key, item]) => [key, protectExactOnlineOutput(item)]),
	);
}
