const sensitive =
	/^(?:authorization|apikey|api_key|access_token|refresh_token|webhook_token|secret|password|access_code|sharing_code|private_key|sender_credentials)$/i;
const signed =
	/([?&](?:api_?key|token|signature|secret|sig|x-amz-[\w-]+)=)[^&\s#"'<]*/gi;

export function maskLagrowthmachine(
	value: unknown,
	preserveShareCode = false,
): unknown {
	if (Array.isArray(value))
		return value.map((item) => maskLagrowthmachine(item, preserveShareCode));
	if (typeof value === 'string') return value.replace(signed, '$1[REDACTED]');
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([k, v]) => {
			const key = k.replace(/([a-z0-9])([A-Z])/g, '$1_$2');
			if (
				sensitive.test(key) ||
				(key === 'code' && !preserveShareCode && v !== null)
			)
				return [];
			return [
				[k, maskLagrowthmachine(v, preserveShareCode || k === 'restricted')],
			];
		}),
	);
}
