const credential =
	/^(?:authorization|access_token|refresh_token|api_key|client_secret|password|session_id|private_key|sftp_password|sftp_private_key|secret|sso_url)$/i;
const credentialUrl =
	/[?&](?:token|key|password|sso|sig|signature|secret|code|x-amz-[\w-]+)=/i;

export function maskEmarsysOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskEmarsysOutput);
	if (typeof value === 'string' && credentialUrl.test(value))
		return '[REDACTED]';
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([field, item]) => {
			const normalized = field.replace(/([a-z0-9])([A-Z])/g, '$1_$2');
			return credential.test(normalized)
				? []
				: [[field, maskEmarsysOutput(item)]];
		}),
	);
}
