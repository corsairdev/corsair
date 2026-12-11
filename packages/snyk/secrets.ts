/**
 * Snyk answers that can carry a stored credential, and the fields removed
 * from them before the agent sees the answer (a read never hands out a
 * secret):
 *
 * - a service account's `api_key`, `client_secret` and `access_token` (Snyk
 *   documents them as "only returned on creation"; they are removed from
 *   list, get and update all the same). serviceAccounts.create and
 *   manageSecret return them on purpose and need approval instead.
 * - a broker connection's `secrets` (`primary` and `secondary`, each an
 *   `encrypted` value and its `nonce`); the `expires_at` dates stay.
 */
const SERVICE_ACCOUNT_SECRETS = ['api_key', 'client_secret', 'access_token'];
const BROKER_SECRETS = ['encrypted', 'nonce'];

const STRIPPED: Partial<Record<string, readonly string[]>> = {
	'serviceAccounts.list': SERVICE_ACCOUNT_SECRETS,
	'serviceAccounts.get': SERVICE_ACCOUNT_SECRETS,
	'serviceAccounts.update': SERVICE_ACCOUNT_SECRETS,
	'groups.serviceAccounts.list': SERVICE_ACCOUNT_SECRETS,
	'groups.serviceAccounts.get': SERVICE_ACCOUNT_SECRETS,
	'groups.serviceAccounts.update': SERVICE_ACCOUNT_SECRETS,
	'tenants.brokerConnections.list': BROKER_SECRETS,
	'tenants.brokerConnections.get': BROKER_SECRETS,
	'tenants.brokerConnections.create': BROKER_SECRETS,
	'tenants.brokerConnections.update': BROKER_SECRETS,
};

/** The fields `snykSecretFieldsOf(id)` removes from an operation's answer. */
export function snykSecretFieldsOf(id: string): readonly string[] {
	return STRIPPED[id] ?? [];
}

/** How deep into an answer fields are checked; JSON:API nests a few levels. */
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
export function withoutSnykSecrets<T>(id: string, value: T): T {
	const fields = snykSecretFieldsOf(id);
	if (fields.length === 0) return value;
	return strip(value, new Set(fields), 0) as T;
}
