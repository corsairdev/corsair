const privateKey =
	/bankingdetails|bankaccount|accountnumber|bsb|taxfilenumber|abnortfn|serialnumber|payeenumber|creditcard|cardnumber|routingnumber|password|cftoken|token|secret/i;

export function protectMyobOutput(value: unknown): unknown {
	if (typeof value === 'string' && value.startsWith('https://')) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:sig|secret|token|key|code|x-amz-.*)$/i.test(key),
				)
			)
				return '[REDACTED]';
		} catch {
			return '[REDACTED]';
		}
	}
	if (Array.isArray(value)) return value.map(protectMyobOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !privateKey.test(key))
			.map(([key, child]) => [key, protectMyobOutput(child)]),
	);
}
