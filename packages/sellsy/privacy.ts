const secret =
	/^(?:api_key|client_secret|access_token|refresh_token|sign_key|signature_key|signing_key|notification_hmac_key|password|secret|authorization|iban|bic|bank_account_number|recovery_codes|backup_codes)$/i;
const credentialUrl =
	/(?:https:\/\/hooks\.slack\.com\/services\/|[?&](?:token|key|password|signature|secret|sig|x-amz-[\w-]+)=)/i;

export function maskSellsyOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskSellsyOutput);
	if (typeof value === 'string' && credentialUrl.test(value))
		return '[REDACTED]';
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, item]) => {
			const normalized = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replace(/-/g, '_');
			return secret.test(normalized) ? [] : [[name, maskSellsyOutput(item)]];
		}),
	);
}
