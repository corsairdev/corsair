const credential =
	/^(?:authorization|x[-_]?api[-_]?key|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|webhook[-_]?secret|thrivecart_secret|secret|password|signature|hash|fulfillment)$/i;
const protectedQuery =
	/^(?:token|secret|sig|signature|hash|x-amz-signature|x-goog-signature)$/i;

export function maskThrivecartOutput(value: unknown): unknown {
	if (typeof value === 'string') {
		if (/^\s*[[{]/.test(value)) {
			try {
				const parsed: unknown = JSON.parse(value);
				return JSON.stringify(maskThrivecartOutput(parsed));
			} catch {
				return value;
			}
		}
		if (/^https?:\/\//i.test(value)) {
			try {
				const url = new URL(value);
				if (
					[...url.searchParams.keys()].some((name) => protectedQuery.test(name))
				)
					return '[REDACTED]';
			} catch {
				return value;
			}
		}
	}
	if (Array.isArray(value)) return value.map(maskThrivecartOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !credential.test(name))
			.map(([name, entry]) => [name, maskThrivecartOutput(entry)]),
	);
}
