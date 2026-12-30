const credential =
	/^(?:authorization|x[-_]?api[-_]?key|api[-_]?key|app[-_]?key|access[-_]?token|refresh[-_]?token|personal[-_]?access[-_]?token|client[-_]?secret|webhook[-_]?secret|x-maximizer-webhook-secret|secret|token|password|signature|headers)$/i;
const protectedQuery =
	/^(?:token|secret|sig|signature|apikey|x-amz-signature)$/i;

export function assertPublicMaximizerInput(value: unknown): void {
	if (Array.isArray(value)) {
		for (const entry of value) assertPublicMaximizerInput(entry);
	} else if (value !== null && typeof value === 'object') {
		for (const [name, entry] of Object.entries(value)) {
			if (
				credential.test(name) ||
				/^(?:__proto__|prototype|constructor)$/.test(name)
			) {
				throw new Error(
					'Maximizer operation input contains a credential or reserved property',
				);
			}
			assertPublicMaximizerInput(entry);
		}
	}
}

export function maskMaximizerOutput(value: unknown): unknown {
	if (typeof value === 'string') {
		if (/^\s*[[{]/.test(value)) {
			try {
				const parsed: unknown = JSON.parse(value);
				return JSON.stringify(maskMaximizerOutput(parsed));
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
	if (Array.isArray(value)) return value.map(maskMaximizerOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !credential.test(name))
			.map(([name, entry]) => [name, maskMaximizerOutput(entry)]),
	);
}
