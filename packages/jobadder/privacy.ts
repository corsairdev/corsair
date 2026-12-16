const secretField =
	/^(authorization|proxy_authorization|password|passcode|pin|otp|ssn|social_security_number|national_id_number|passport_number|tax_id|taxpayer_id|bank_account_number|bank_routing_number|routing_number|signature|client_secret|api_key|access_token|refresh_token|webhook_authorization)$/i;
const credentialQuery =
	/[?&](?:access_token|api_key|token|signature|sig|password|secret|x-amz-[\w-]+)=/i;

export function maskJobAdderOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskJobAdderOutput);
	if (typeof value === 'string' && credentialQuery.test(value))
		return '[REDACTED]';
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!secretField.test(
						key.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/-/g, '_'),
					),
			)
			.map(([key, child]) => [key, maskJobAdderOutput(child)]),
	);
}
