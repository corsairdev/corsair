const credential =
	/^(?:authorization|access_token|refresh_token|api_key|client_secret|password|session_id|private_key|sftp_password|sftp_private_key|secret|sso_url)$/i;
const credentialUrl =
	/[?&](?:token|password|sso|sig|signature|secret|x-amz-[\w-]+)=/i;
const ambiguousUrlCredential = /[?&](?:key|code)=/i;

// Provider output is untrusted JSON until credential fields have been removed.
export function maskEmarsysOutput(
	value: unknown,
	isError = false,
	depth = 0,
): unknown {
	if (depth > 64) return '[REDACTED]';
	if (Array.isArray(value))
		return value.map((item) => maskEmarsysOutput(item, isError, depth + 1));
	if (
		typeof value === 'string' &&
		(credentialUrl.test(value) ||
			(isError && ambiguousUrlCredential.test(value)))
	)
		return '[REDACTED]';
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([field, item]) => {
			const normalized = field.replace(/([a-z0-9])([A-Z])/g, '$1_$2');
			return credential.test(normalized)
				? []
				: [[field, maskEmarsysOutput(item, isError, depth + 1)]];
		}),
	);
}
