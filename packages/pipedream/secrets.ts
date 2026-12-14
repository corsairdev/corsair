/**
 * Pipedream answers that can carry a credential, and what is removed from
 * them before the agent sees the answer (a read never hands out a secret,
 * Y84, Y101):
 *
 * - A connected account's `credentials` (and any `oauth_access_token`,
 *   `oauth_refresh_token`, `client_secret` or similar field inside an
 *   account), on every operation. The plugin never asks for them
 *   (`include_credentials` is left out), so they are removed in case
 *   Pipedream sends them anyway.
 * - A webhook's signing key (`signing_key`, a deployed trigger's
 *   `webhook_signing_key`) on reads and on writes that are not about the key.
 *   triggers.deploy, deployedTriggers.updateWebhooks and
 *   regenerateWebhookSigningKey, and projectEnvironment.updateWebhook and
 *   regenerateWebhookSigningKey return it on purpose and need approval.
 * - Prop values a component marks secret: a deployed trigger's
 *   `configured_props` entry whose `configurable_props` definition says
 *   `secret: true` (an API key or password the trigger was set up with),
 *   whatever the prop is called.
 * - Secret query values in a webhook URL (`?token=`, `?sig=`, `?code=`) and
 *   a password in its user info.
 *
 * tokens.create returns a Connect token and Connect Link URL on purpose and
 * needs approval.
 */

const REDACTED = 'REDACTED';

/** Fields of a connected account that hold its login. */
const ACCOUNT_SECRETS: ReadonlySet<string> = new Set([
	'credentials',
	'oauth_access_token',
	'oauth_refresh_token',
	'oauth_client_secret',
	'client_secret',
	'access_token',
	'refresh_token',
	'api_key',
	'password',
]);

/** Operations whose answer holds connected accounts. */
const ACCOUNT_ANSWERS: ReadonlySet<string> = new Set([
	'accounts.list',
	'accounts.create',
	'accounts.retrieve',
	'accounts.listByExternalUser',
]);

/** Operations that return a webhook signing key on purpose (they need approval). */
const KEY_ANSWERS: ReadonlySet<string> = new Set([
	'triggers.deploy',
	'deployedTriggers.updateWebhooks',
	'deployedTriggers.regenerateWebhookSigningKey',
	'projectEnvironment.updateWebhook',
	'projectEnvironment.regenerateWebhookSigningKey',
]);

const SIGNING_KEYS: ReadonlySet<string> = new Set([
	'signing_key',
	'webhook_signing_key',
]);

/** Query parameters of a URL that carry a secret (`?code=`, `?token=`, `?sig=`). */
const URL_SECRET =
	/^(?:code|token|key|secret|sig|signature|auth|password|api[-_]?key|access[-_]?token|client[-_]?secret)$/i;

/** A URL with the values of secret query parameters and any password masked. */
export function maskedUrl(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return value;
	}
	let masked = false;
	for (const name of [...url.searchParams.keys()]) {
		if (URL_SECRET.test(name)) {
			url.searchParams.set(name, REDACTED);
			masked = true;
		}
	}
	if (url.password) {
		url.password = REDACTED;
		masked = true;
	}
	return masked ? url.toString() : value;
}

/** Fields that hold a webhook URL. */
const URL_FIELDS: ReadonlySet<string> = new Set(['url', 'webhook_url']);

/**
 * The names of the props a component definition marks secret
 * (`configurable_props: [{ name, type, secret: true }]`).
 */
// `unknown` because the definitions are the vendor's JSON, narrowed below.
function secretPropNames(definitions: unknown): Set<string> {
	const names = new Set<string>();
	if (!Array.isArray(definitions)) return names;
	for (const item of definitions) {
		if (typeof item !== 'object' || item === null) continue;
		// `unknown` because each definition's fields are checked one by one.
		const prop = item as Record<string, unknown>;
		if (prop.secret === true && typeof prop.name === 'string') {
			names.add(prop.name);
		}
	}
	return names;
}

/** How deep into an answer fields are checked. */
const MAX_DEPTH = 12;

// `unknown` because the answer was parsed by the operation's output schema, whose shape differs per operation.
function strip(
	value: unknown,
	keepKeys: boolean,
	inAccount: boolean,
	depth: number,
): unknown {
	if (depth > MAX_DEPTH) return undefined;
	if (Array.isArray(value)) {
		return value.map((item) => strip(item, keepKeys, inAccount, depth + 1));
	}
	if (value === null || typeof value !== 'object') return value;
	// `unknown` because each field keeps its parsed type.
	const record = value as Record<string, unknown>;
	const secretProps = secretPropNames(record.configurable_props);
	// `unknown` because each field keeps its parsed type.
	const out: Record<string, unknown> = {};
	for (const [name, item] of Object.entries(record)) {
		if (inAccount && ACCOUNT_SECRETS.has(name)) continue;
		if (!keepKeys && SIGNING_KEYS.has(name)) continue;
		if (URL_FIELDS.has(name) && typeof item === 'string') {
			out[name] = maskedUrl(item);
			continue;
		}
		if (name === 'webhook_urls' && Array.isArray(item)) {
			out[name] = item.map((url) =>
				typeof url === 'string' ? maskedUrl(url) : url,
			);
			continue;
		}
		if (
			name === 'configured_props' &&
			secretProps.size > 0 &&
			typeof item === 'object' &&
			item !== null &&
			!Array.isArray(item)
		) {
			// `unknown` because configured values are the component's own.
			const props: Record<string, unknown> = {};
			for (const [prop, setting] of Object.entries(item)) {
				props[prop] = secretProps.has(prop)
					? REDACTED
					: strip(setting, keepKeys, inAccount, depth + 2);
			}
			out[name] = props;
			continue;
		}
		out[name] = strip(
			item,
			keepKeys,
			inAccount || name === 'account' || name === 'accounts',
			depth + 1,
		);
	}
	return out;
}

/** The answer without the credentials it holds (see above). */
// `unknown` because answers differ per operation; the fields removed are listed above.
export function withoutPipedreamSecrets<T>(id: string, value: T): T {
	return strip(value, KEY_ANSWERS.has(id), ACCOUNT_ANSWERS.has(id), 0) as T;
}
