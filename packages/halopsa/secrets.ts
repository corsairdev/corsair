/**
 * Halo records carry stored credentials next to ordinary fields: TeamViewer
 * passwords on clients, sites and assets, a webhook's Basic password, a sales
 * mailbox's OAuth tokens, integration client secrets, a Stripe payment's
 * client secret, and the tokens in approval and report links. Halo masks some
 * (a user's portal password comes back as asterisks) but not all, so the
 * plugin drops these fields from every answer: a read never hands a secret to
 * the agent.
 */
const SECRET_FIELDS = new Set([
	'_importtoken',
	'api_access_clientsecret',
	'basic_password',
	'kashflowpassword',
	'new_access_token',
	'new_client_secret',
	'new_google_access_token',
	'new_google_refresh_token',
	'new_hmac_secret',
	'new_jira_webhook_secret',
	'new_orion_password',
	'new_password',
	'new_refresh_token',
	'new_servicenow_webhooksecret',
	'new_thirdpartynhdapiclientsecret',
	'new_webhook_password',
	'nhdpassword',
	'orion_password',
	'password',
	'portal_password',
	'report_access_token',
	'sagetoken',
	'sql_new_password',
	'stripe_client_secret',
	'teamviewerpassword',
	'token',
	'twilio_subaccount_authtoken',
]);

/** Any other field named like a credential. */
const SECRET_NAME =
	/(?:password|secret|authtoken|access_?token|refresh_?token|api_?key)$/i;

/** How deep into an answer fields are checked; Halo nests records a few levels. */
const MAX_DEPTH = 12;

export function isHaloPSASecretField(name: string): boolean {
	return SECRET_FIELDS.has(name.toLowerCase()) || SECRET_NAME.test(name);
}

// `unknown` because answers are untrusted JSON until the output schema parses them.
export function withoutHaloPSASecrets(value: unknown, depth = 0): unknown {
	if (depth > MAX_DEPTH || value === null || typeof value !== 'object') {
		return value;
	}
	if (Array.isArray(value)) {
		return value.map((item) => withoutHaloPSASecrets(item, depth + 1));
	}
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		// Switches such as show_users_forgot_password stay: only values are dropped.
		if (isHaloPSASecretField(key) && typeof inner !== 'boolean') continue;
		result[key] = withoutHaloPSASecrets(inner, depth + 1);
	}
	return result;
}
