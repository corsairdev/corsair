const RESTRICTED_FIELD =
	/^(?:ssn|social_security_number|taxpayer_id|tax_id|national_id|national_id_number|passport_number|bank_account_number|routing_number|api_key|access_token|refresh_token|password|client_secret|authorization|signature|video_conferencing_url)$/i;
const PRIVATE_URL =
	/[?&](?:sig(?:nature)?|access_key|access_token|token|key|code|x-amz-[\w-]+)=/i;

export function protectGemOutput(
	value: unknown,
	key: string,
	operation: string,
	depth = 0,
): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		if (PRIVATE_URL.test(value)) return '[REDACTED]';
		if (key && (value === key || key.length >= 12))
			return value.replaceAll(key, '[REDACTED]');
		return value;
	}
	if (Array.isArray(value))
		return value.map((item) =>
			protectGemOutput(item, key, operation, depth + 1),
		);
	if (value === null || typeof value !== 'object') return value;
	const approvedDownload =
		operation === 'candidateResumes.list' ||
		operation === 'dataExports.getLatest';
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			if (RESTRICTED_FIELD.test(name) || (key && name === key)) return [];
			if (name === 'download_url')
				return approvedDownload ? [[name, item]] : [];
			return [[name, protectGemOutput(item, key, operation, depth + 1)]];
		}),
	);
}
