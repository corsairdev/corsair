const credential =
	/^(?:authorization|x[-_]?api[-_]?key|api[-_]?key|access[-_]?token|refresh[-_]?token|auth[-_]?token|third[-_]?token|token|client[-_]?secret|webhook[-_]?secret|secret|password|pin|signature)$/i;
const signedParameter =
	/^(?:sig|signature|token|x-amz-signature|x-goog-signature)$/i;

export function maskSalesmsgOutput(
	value: unknown,
	isMessageSignature = false,
): unknown {
	if (typeof value === 'string') {
		if (/^\s*[[{]/.test(value)) {
			try {
				const parsed: unknown = JSON.parse(value);
				return JSON.stringify(maskSalesmsgOutput(parsed));
			} catch {
				return value;
			}
		}
		if (/^https?:\/\//i.test(value)) {
			try {
				const url = new URL(value);
				if (
					[...url.searchParams.keys()].some((name) =>
						signedParameter.test(name),
					)
				)
					return '[REDACTED]';
			} catch {
				return value;
			}
		}
	}
	if (Array.isArray(value))
		return value.map((entry) => maskSalesmsgOutput(entry, isMessageSignature));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!credential.test(name) ||
					(isMessageSignature && name === 'signature'),
			)
			.map(([name, item]) => [name, maskSalesmsgOutput(item)]),
	);
}
