const secret =
	/^(?:authorization|id_token|api_key|access_token|refresh_token|client_secret|auth_token|password|secret|signing_cert_url|signature|subscribe_url|unsubscribe_url|ssn|social_security_number|national_id_number|tax_id(?:_number)?|passport(?:_no|_number)?|visa_(?:no|number)|bank_(?:account|details|routing|code|name)|account_number|routing_number|sort_code|iban|swift_code|verification_code)$/i;
const secretParameter =
	/[?&](?:token|id-token|key|api_key|sig|signature|x-amz-[\w-]+)=/i;
const payloadFields = /^(?:message_payload|payload|request_payload)$/i;

export function maskVincereOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskVincereOutput);
	if (typeof value === 'string' && secretParameter.test(value))
		return '[REDACTED]';
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([key, field]) => {
			const normalized = key
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replace(/-/g, '_');
			if (
				secret.test(normalized) ||
				/(?:^|_)(?:bank_(?:account|details|routing|code|name|sort)|bsb_number|sale_tax_(?:id|number)|driving_license_number|national_insurance_number)(?:_|$)/i.test(
					normalized,
				)
			)
				return [];
			if (payloadFields.test(normalized) && typeof field === 'string') {
				try {
					return [[key, JSON.stringify(maskVincereOutput(JSON.parse(field)))]];
				} catch {
					return [[key, maskVincereOutput(field)]];
				}
			}
			return [[key, maskVincereOutput(field)]];
		}),
	);
}
