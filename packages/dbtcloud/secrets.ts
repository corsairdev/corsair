/**
 * dbt Cloud answers that can carry a stored credential, and the fields removed
 * from them before the agent sees the answer (a read never hands out a
 * secret):
 *
 * - a warehouse connection's `config`: the OAuth client secrets
 *   (`client_secret`, `oauth_client_secret`, `application_secret`) and a
 *   BigQuery service account's `private_key`.
 * - warehouse credentials (project, user and query-history credentials, and
 *   the credentials an environment embeds): `password`, `private_key`,
 *   `private_key_passphrase`, `token` and the OAuth `_refresh_token` dbt
 *   documents on Snowflake and BigQuery credentials.
 * - token records (service tokens, personal access tokens, SCIM tokens): the
 *   `token` and `token_string` values. serviceTokens.create,
 *   personalAccessTokens.create and rotate, and scimConfig.createToken return
 *   them on purpose and need approval instead.
 * - a webhook's `hmac_secret` (dbt returns it on webhooks.create only, which
 *   needs approval).
 * - a GitHub application's `private_key` and `client_secret`, and an OAuth
 *   configuration's `client_secret` (dbt documents neither in its answers;
 *   they are removed in case it echoes them).
 */
const CONNECTION_SECRETS = [
	'client_secret',
	'oauth_client_secret',
	'application_secret',
	'private_key',
	'private_key_passphrase',
	'password',
	'token',
];
const WAREHOUSE_SECRETS = [
	'_refresh_token',
	'refresh_token',
	'access_token',
	'password',
	'private_key',
	'private_key_passphrase',
	'token',
	'client_secret',
	'oauth_client_secret',
];
const TOKEN_SECRETS = ['token', 'token_string'];

const STRIPPED: Partial<Record<string, readonly string[]>> = {
	'connections.list': CONNECTION_SECRETS,
	'connections.get': CONNECTION_SECRETS,
	'connections.create': CONNECTION_SECRETS,
	'connections.update': CONNECTION_SECRETS,
	'credentials.list': WAREHOUSE_SECRETS,
	'credentials.get': WAREHOUSE_SECRETS,
	'credentials.create': WAREHOUSE_SECRETS,
	'credentials.replace': WAREHOUSE_SECRETS,
	'credentials.update': WAREHOUSE_SECRETS,
	'userCredentials.list': WAREHOUSE_SECRETS,
	'userCredentials.get': WAREHOUSE_SECRETS,
	'userCredentials.create': WAREHOUSE_SECRETS,
	'userCredentials.update': WAREHOUSE_SECRETS,
	'analyticsCredentials.list': WAREHOUSE_SECRETS,
	'analyticsCredentials.get': WAREHOUSE_SECRETS,
	'analyticsCredentials.create': WAREHOUSE_SECRETS,
	'analyticsCredentials.update': WAREHOUSE_SECRETS,
	'environments.list': WAREHOUSE_SECRETS,
	'environments.get': WAREHOUSE_SECRETS,
	'environments.create': WAREHOUSE_SECRETS,
	'environments.update': WAREHOUSE_SECRETS,
	'serviceTokens.list': TOKEN_SECRETS,
	'serviceTokens.get': TOKEN_SECRETS,
	'serviceTokens.update': TOKEN_SECRETS,
	'personalAccessTokens.list': TOKEN_SECRETS,
	'personalAccessTokens.get': TOKEN_SECRETS,
	'scimConfig.listTokens': TOKEN_SECRETS,
	'scimConfig.getToken': TOKEN_SECRETS,
	'webhooks.list': ['hmac_secret'],
	'webhooks.get': ['hmac_secret'],
	'webhooks.update': ['hmac_secret'],
	'githubApplications.list': ['private_key', 'client_secret'],
	'githubApplications.get': ['private_key', 'client_secret'],
	'githubApplications.create': ['private_key', 'client_secret'],
	'githubApplications.update': ['private_key', 'client_secret'],
	'oauthConfigurations.list': ['client_secret'],
	'oauthConfigurations.get': ['client_secret'],
	'oauthConfigurations.create': ['client_secret'],
	'oauthConfigurations.update': ['client_secret'],
};

/** The fields `withoutDbtcloudSecrets(id, ...)` removes from an operation's answer. */
export function dbtcloudSecretFieldsOf(id: string): readonly string[] {
	return STRIPPED[id] ?? [];
}

/** How deep into an answer fields are checked (`data[].credentials.config` is four). */
const MAX_DEPTH = 10;

// `unknown` because the answer was parsed by the operation's output schema, whose shape differs per operation.
function strip(
	value: unknown,
	fields: ReadonlySet<string>,
	depth: number,
): unknown {
	if (depth > MAX_DEPTH) return undefined;
	if (Array.isArray(value)) {
		return value.map((item) => strip(item, fields, depth + 1));
	}
	if (value === null || typeof value !== 'object') return value;
	// `unknown` because each field keeps its parsed type.
	const out: Record<string, unknown> = {};
	for (const [name, item] of Object.entries(value)) {
		if (fields.has(name)) continue;
		out[name] = strip(item, fields, depth + 1);
	}
	return out;
}

/** The answer without the credential fields of its operation (other answers are returned as they are). */
// `unknown` because answers differ per operation; the fields removed are listed above.
export function withoutDbtcloudSecrets<T>(id: string, value: T): T {
	const fields = dbtcloudSecretFieldsOf(id);
	if (fields.length === 0) return value;
	return strip(value, new Set(fields), 0) as T;
}
