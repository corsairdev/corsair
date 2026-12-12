const protectedField =
	/^(?:authorization|api_?key|password|secret|access_token|refresh_token|maildrop|maildrop_address|webhook_secret|signature|calendar_subscription_url|ical_token)$/i;
const protectedQuery =
	/[?&](?:api_?key|access_token|token|signature|secret|sig|x-amz-[\w-]+)=/i;

export function maskCentralStationCRMOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskCentralStationCRMOutput);
	if (typeof value === 'string' && protectedQuery.test(value))
		return '[REDACTED]';
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!protectedField.test(key.replace(/([a-z0-9])([A-Z])/g, '$1_$2')),
			)
			.map(([key, child]) => [key, maskCentralStationCRMOutput(child)]),
	);
}
