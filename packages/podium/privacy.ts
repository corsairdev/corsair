const credentialField =
	/^(?:authorization|x[-_]?api[-_]?key|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|webhook[-_]?secret|secret|password|signature)$/i;
const signedParameter =
	/^(?:sig|signature|token|x-amz-signature|x-goog-signature)$/i;

export function maskPodiumOutput(value: unknown): unknown {
	if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
		try {
			const url = new URL(value);
			if (
				[...url.searchParams.keys()].some((name) => signedParameter.test(name))
			)
				return '[REDACTED]';
		} catch {
			return value;
		}
	}
	if (Array.isArray(value)) return value.map(maskPodiumOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !credentialField.test(name))
			.map(([name, item]) => [name, maskPodiumOutput(item)]),
	);
}
