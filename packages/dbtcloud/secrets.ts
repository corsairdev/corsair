/**
 * dbt Cloud answers that can carry a stored credential, and what is removed
 * from them before the agent sees the answer (a read never hands out a
 * secret, Y84):
 *
 * - Warehouse secrets, wherever an answer nests a credential: inside any
 *   `credentials`, `environment`, `environments`, `extended_attributes`,
 *   `semantic_layer_credentials` or `connection` object, on every operation
 *   (jobs.get with `include_related=environment`, runs.get with
 *   `environment`, projects, environment variables), and in the whole answer
 *   of the credential, connection, environment, extended attribute and
 *   Semantic Layer credential operations. A field is a secret when a whole
 *   segment of its name says so (`password`, `private_key`,
 *   `aws_secret_access_key`, `keyfile_json`, `jwt`, `refresh_token`); a value
 *   that only references a dbt secret variable
 *   (`{{ env_var('DBT_ENV_SECRET_...') }}`) stays, since it holds no secret.
 *   dbt's own docs warn that extended attributes don't mask secret values.
 * - Token records (service tokens, personal access tokens, SCIM tokens): the
 *   `token` and `token_string` values. serviceTokens.create,
 *   personalAccessTokens.create and rotate, and scimConfig.createToken return
 *   them on purpose and need approval instead.
 * - A webhook's `hmac_secret` (dbt returns it on webhooks.create only, which
 *   needs approval) and any secret in its `client_url` query (`?code=`,
 *   `?token=`).
 * - A GitHub application's `private_key` and `client_secret`, and an OAuth
 *   configuration's `client_secret` (dbt documents neither in its answers;
 *   they are removed in case it echoes them).
 */

/** Name segments that mark a credential (`aws_secret_access_key`, `keyfile_json`). */
const SECRET_SEGMENTS: ReadonlySet<string> = new Set([
	'password',
	'passphrase',
	'passwd',
	'secret',
	'token',
	'jwt',
	'keyfile',
]);

/** Splits `privateKeyPassphrase` or `private_key-passphrase` into its words. */
function segmentsOf(name: string): string[] {
	return name
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

/**
 * A field that holds a credential: a secret word as a whole name segment, or
 * a name ending in `key` (`private_key`, `api_key`). `key_id`,
 * `private_key_id` and `token_count`-style counts end in another word.
 */
export function isDbtcloudSecretName(name: string): boolean {
	const parts = segmentsOf(name);
	const last = parts[parts.length - 1];
	if (last === 'id' || last === 'count' || last === 'type') return false;
	// A public key (`deploy_key.public_key`) is meant to be shared.
	if (parts[0] === 'public') return false;
	return parts.some((part) => SECRET_SEGMENTS.has(part)) || last === 'key';
}

/** A value that only names a dbt secret variable, so it holds no secret itself. */
const SECRET_REFERENCE =
	/^\s*\{\{\s*env_var\(\s*['"]DBT_ENV_SECRET[A-Z0-9_]*['"]\s*(?:,\s*['"][^'"]*['"]\s*)?\)\s*\}\}\s*$/;

/** Objects that hold a warehouse login wherever they appear in an answer. */
const CONTAINERS: ReadonlySet<string> = new Set([
	'credentials',
	'credential',
	'environment',
	'environments',
	'extended_attributes',
	'semantic_layer_credentials',
	'connection',
]);

/** Operations whose whole answer is a credential, connection or environment record. */
const WHOLE_ANSWER = new Set([
	'connections.list',
	'connections.get',
	'connections.create',
	'connections.update',
	'credentials.list',
	'credentials.get',
	'credentials.create',
	'credentials.replace',
	'credentials.update',
	'userCredentials.list',
	'userCredentials.get',
	'userCredentials.create',
	'userCredentials.update',
	'analyticsCredentials.list',
	'analyticsCredentials.get',
	'analyticsCredentials.create',
	'analyticsCredentials.update',
	'environments.list',
	'environments.get',
	'environments.create',
	'environments.update',
	'extendedAttributes.get',
	'extendedAttributes.create',
	'extendedAttributes.update',
	'semanticLayerCredentials.list',
	'profiles.list',
	'profiles.get',
	'profiles.create',
	'profiles.update',
]);

const TOKEN_SECRETS = ['token', 'token_string'];

/** Fields removed by exact name, per operation. */
const STRIPPED: Partial<Record<string, readonly string[]>> = {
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

/** The fields `withoutDbtcloudSecrets(id, ...)` removes by exact name. */
export function dbtcloudSecretFieldsOf(id: string): readonly string[] {
	return STRIPPED[id] ?? [];
}

/** Query parameters of a webhook URL that carry a secret (`?code=`, `?token=`, `?sig=`). */
const URL_SECRET =
	/^(?:code|token|key|secret|sig|signature|auth|password|api[-_]?key|access[-_]?token)$/i;

/** A webhook's `client_url` with the values of secret query parameters masked (Y50). */
export function maskedClientUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return value;
	}
	let masked = false;
	for (const name of [...url.searchParams.keys()]) {
		if (URL_SECRET.test(name) || isDbtcloudSecretName(name)) {
			url.searchParams.set(name, 'REDACTED');
			masked = true;
		}
	}
	if (url.password) {
		url.password = 'REDACTED';
		masked = true;
	}
	return masked ? url.toString() : value;
}

/** How deep into an answer fields are checked (`data[].environment.credentials.config` is five). */
const MAX_DEPTH = 12;

// `unknown` because the answer was parsed by the operation's output schema, whose shape differs per operation.
function strip(
	value: unknown,
	fields: ReadonlySet<string>,
	inCredential: boolean,
	depth: number,
): unknown {
	if (depth > MAX_DEPTH) return undefined;
	if (Array.isArray(value)) {
		return value.map((item) => strip(item, fields, inCredential, depth + 1));
	}
	if (value === null || typeof value !== 'object') return value;
	// `unknown` because each field keeps its parsed type.
	const out: Record<string, unknown> = {};
	for (const [name, item] of Object.entries(value)) {
		if (fields.has(name)) continue;
		if (
			inCredential &&
			isDbtcloudSecretName(name) &&
			!(typeof item === 'string' && SECRET_REFERENCE.test(item))
		) {
			continue;
		}
		if (name === 'client_url' && typeof item === 'string') {
			out[name] = maskedClientUrl(item);
			continue;
		}
		out[name] = strip(
			item,
			fields,
			inCredential || CONTAINERS.has(name),
			depth + 1,
		);
	}
	return out;
}

/** The answer without the credentials it holds (see above). */
// `unknown` because answers differ per operation; the fields removed are listed above.
export function withoutDbtcloudSecrets<T>(id: string, value: T): T {
	return strip(
		value,
		new Set(dbtcloudSecretFieldsOf(id)),
		WHOLE_ANSWER.has(id),
		0,
	) as T;
}
