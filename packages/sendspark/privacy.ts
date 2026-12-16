const secret =
	/^(?:api_key|x_api_key|api_secret|x_api_secret|authorization|access_token|refresh_token|secret|password|extra_headers)$/i;
const credentialUrl =
	/[?&](?:token|password|signature|secret|sig|x-amz-[\w-]+)=/i;

export function maskSendsparkOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskSendsparkOutput);
	if (typeof value === 'string' && credentialUrl.test(value))
		return '[REDACTED]';
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, field]) => {
			const normalized = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replace(/-/g, '_');
			return secret.test(normalized)
				? []
				: [[name, maskSendsparkOutput(field)]];
		}),
	);
}
