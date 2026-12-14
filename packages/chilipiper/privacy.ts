const credentials =
	/(?:^|_)(?:api_?key|client_secret|password|secret|refresh_token|access_token|webhook_signing_secret|signing_secret|authorization|auth_token)(?:_|$)/i;
const privateUrl =
	/[?&](?:token|key|api_key|code|signature|secret|sig|pwd|x-amz-[\w-]+)=/i;
export function maskChiliPiper(value: unknown, webhook = false): unknown {
	if (Array.isArray(value))
		return value.map((item) => maskChiliPiper(item, webhook));
	if (typeof value === 'string' && privateUrl.test(value)) return '[REDACTED]';
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, field]) => {
			const key = name.replace(/([a-z0-9])([A-Z])/g, '$1_$2');
			if (
				credentials.test(key) ||
				(webhook &&
					/email|phone|mobile|meeting_description|meeting_location|primary_guest_data_fields/i.test(
						key,
					))
			)
				return [];
			return [[name, maskChiliPiper(field, webhook)]];
		}),
	);
}
