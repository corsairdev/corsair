/**
 * Halo records carry stored credentials next to ordinary fields: TeamViewer
 * passwords on clients, sites and assets, a webhook's Basic password, a sales
 * mailbox's OAuth tokens, integration client secrets, a Stripe payment's
 * client secret, integration keys (N-central, ServiceNow, Jira, subscription
 * keys), OAuth codes, the keys and tokens in approval, closure
 * confirmation, feedback and report links, and a user's security-question
 * answers. Halo masks some
 * (a user's portal password comes back as asterisks) but not all, so the
 * plugin drops these fields from every answer: a read never hands a secret to
 * the agent.
 */
const SECRET_FIELDS = new Set([
	'_authcode',
	'_importtoken',
	'_validation_key',
	// Security-question answers on a user (question1 to question5 stay).
	'answer1',
	'answer2',
	'answer3',
	'answer4',
	'answer5',
	'api_access_clientsecret',
	'basic_password',
	'image_upload_key',
	'kashflowpassword',
	'new_access_token',
	'new_client_secret',
	'new_google_access_token',
	'new_google_refresh_token',
	'new_hmac_secret',
	'new_jira_webhook_secret',
	'new_jirakey',
	'new_ncentral_key',
	'new_orion_password',
	'new_password',
	'new_refresh_token',
	'new_servicenow_webhooksecret',
	'new_servicenowkey',
	'new_subscription_key',
	'new_thirdpartynhdapiclientsecret',
	'new_webhook_password',
	'nhdpassword',
	'oauth_code',
	'oauth_code_verifier',
	'orion_password',
	'password',
	'portal_password',
	'product_key',
	'recaptcha_token',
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
	/(?:password|passphrase|secret|auth_?token|access_?token|refresh_?token|oauth_?token|api_?key\d*|private_?key|integration_?key|webhook_?key|subscription_?key|validation_?key|authcode|code_verifier|credentials)$/i;

/**
 * How deep into an answer fields are checked; Halo nests records a few levels.
 * An object or list below this depth is dropped, not returned unchecked.
 */
const MAX_DEPTH = 12;

export function isHaloPSASecretField(name: string): boolean {
	return SECRET_FIELDS.has(name.toLowerCase()) || SECRET_NAME.test(name);
}

/**
 * A text `key` is the access key in a closure confirmation, feedback,
 * appointment or chat link; a number `key` is a record's own key and stays.
 */
function isLinkKey(name: string, value: unknown): boolean {
	return name === 'key' && typeof value === 'string';
}

// `unknown` because answers are untrusted JSON until the output schema parses them.
export function withoutHaloPSASecrets(value: unknown, depth = 0): unknown {
	if (value === null || typeof value !== 'object') return value;
	// Too deep to check: dropped, since it could hold a credential.
	if (depth > MAX_DEPTH) return undefined;
	if (Array.isArray(value)) {
		return value
			.map((item) => withoutHaloPSASecrets(item, depth + 1))
			.filter((item) => item !== undefined);
	}
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		// Switches such as show_users_forgot_password stay: only values are dropped.
		if (isHaloPSASecretField(key) && typeof inner !== 'boolean') continue;
		if (isLinkKey(key, inner)) continue;
		const checked = withoutHaloPSASecrets(inner, depth + 1);
		if (checked !== undefined) result[key] = checked;
	}
	return result;
}
