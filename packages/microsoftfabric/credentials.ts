/**
 * Finding credentials in vendor answers and in what a call sent. Shared by the
 * lane's plugins (Y27, Y78, Y84, Y101, Y106): a value is a credential when its
 * key names one on whole key words (`clientSecret`, `apiKey`, `pemFile`), when
 * the spec marks it (`x-corsair-secret`, from its description), when it is a
 * credential entry of a headers or query map (`Authorization`, `sig`), or when
 * it is a signed parameter of a URL. A field whose spec lists its values (an
 * enum) is never one: `elevationToken: "Full"` is a label.
 */

export const REDACTED = '[REDACTED]';

/** Key words that name a secret on their own (`password`, `clientSecret`, `pemFile`). */
const SECRET_WORDS = new Set([
	'password',
	'passwd',
	'passphrase',
	'passcode',
	'secret',
	'secrets',
	'token',
	'credential',
	'credentials',
	'signature',
	'sas',
	'otp',
	'pin',
	'pem',
	'pfx',
	'privatekey',
]);
/** Words before `key` that make it a secret (`apiKey`, `privateKey`), unlike `partitionKey`. */
const SECRET_KEY_OWNERS = new Set([
	'api',
	'access',
	'account',
	'shared',
	'private',
	'storage',
	'subscription',
	'master',
	'primary',
	'secondary',
	'signing',
]);
/** Words before `code` that make it a secret (`authorizationCode`), unlike `countryCode`. */
const CODE_OWNERS = new Set([
	'authorization',
	'auth',
	'oauth',
	'verification',
	'access',
]);
/**
 * A last word that names a label of a secret, not the secret
 * (`credentialType`, `tokenExpiry`, `webhookSecretUpdateTime`, `tokenEndpoint`).
 */
const LABEL_WORDS = new Set([
	'type',
	'types',
	'kind',
	'name',
	'id',
	'enabled',
	'expiry',
	'expires',
	'expiration',
	'count',
	'length',
	'format',
	'version',
	'time',
	'date',
	'endpoint',
	'prepend',
	'encryption',
	'reference',
	'url',
	'uri',
	'fingerprint',
	'thumbprint',
	'set',
	'required',
	'status',
]);
/**
 * Words that make a key ordinary: a pagination cursor (`continuationToken`),
 * a model's input or output signature, a process's elevation type
 * (`elevationToken: "Full"`).
 */
const ORDINARY_WORDS = new Set([
	'continuation',
	'next',
	'page',
	'skip',
	'max',
	'input',
	'output',
	'elevation',
]);

export function keyWords(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

/** A key that labels a secret (type, name, expiry): its value is not the secret. */
export function isLabelKey(key: string): boolean {
	const words = keyWords(key);
	return words.length > 1 && LABEL_WORDS.has(words[words.length - 1] ?? '');
}

/**
 * Whether a key's value is a secret, matched on whole key words (Y78):
 * `clientSecret`, `access_token`, `apiKey`, `connectionString`, `pemFile`,
 * `privateKey` are; `max_tokens`, `continuationToken`, `partitionKey`,
 * `keyword`, `credentialType`, `publicFingerprint` are not.
 */
export function isSecretKey(key: string): boolean {
	const words = keyWords(key);
	if (words.length === 0 || isLabelKey(key)) return false;
	if (words.some((word) => ORDINARY_WORDS.has(word))) return false;
	if (words.some((word) => SECRET_WORDS.has(word))) return true;
	const last = words.length - 1;
	if (words[last] === 'key' && SECRET_KEY_OWNERS.has(words[last - 1] ?? ''))
		return true;
	if (words[last] === 'apikey' || words[last] === 'accesskey') return true;
	if (words[last] === 'code' && CODE_OWNERS.has(words[last - 1] ?? ''))
		return true;
	return words.includes('connection') && words[last] === 'string';
}

/**
 * The credential parts of a connection string (`SharedAccessKey=…`,
 * `Password=…`, `AccountKey=…`). A connection string without one (a SQL
 * endpoint's host and database) is an address, not a secret.
 */
const CONNECTION_SECRET =
	/(?:^|[;\s"'])(?:SharedAccessKey|SharedAccessSignature|AccountKey|AccessKey|Password|Pwd|ApiKey|Secret|ClientSecret|Token)\s*=/i;

/** A key naming a connection string (`connectionString`, `primaryConnectionString`). */
function isConnectionStringKey(key: string): boolean {
	const words = keyWords(key);
	return words.includes('connection') && words[words.length - 1] === 'string';
}

/** Header names that carry a credential, besides any `isSecretKey` name (`X-Api-Key`). */
const SECRET_HEADERS = new Set([
	'authorization',
	'proxy-authorization',
	'cookie',
	'set-cookie',
	'x-functions-key',
	'ocp-apim-subscription-key',
]);

export function isSecretHeaderName(name: string): boolean {
	return SECRET_HEADERS.has(name.toLowerCase()) || isSecretKey(name);
}

/** Query parameter names that sign a URL or carry a key (`sig`, `code`, `api_key`). */
const SIGNED_QUERY_NAMES = new Set([
	'sig',
	'signature',
	'code',
	'token',
	'key',
	'apikey',
	'api_key',
	'api-key',
	'access_token',
	'accesstoken',
	'client_secret',
	'password',
	'secret',
	'x-amz-signature',
	'x-amz-credential',
	'x-amz-security-token',
	'x-goog-signature',
	'x-goog-credential',
]);

export function isSignedQueryName(name: string): boolean {
	return SIGNED_QUERY_NAMES.has(name.toLowerCase()) || isSecretKey(name);
}

/** A key holding a map of request headers (`headers`, `requestHeaders`, `apiEndpointHeaders`). */
const HEADER_MAP = /(?:^|[a-z_])headers$/i;
/** A key holding a map of query parameters (`queryParameters`, `queryParams`, an HTTP source's `requestParameters`). */
const QUERY_MAP =
	/(?:^|[a-z_])(?:queryParameters|queryParams|requestParameters)$/i;

/** `[REDACTED]` in place of each signed parameter's value; the rest of the URL stays (Y50). */
export function withoutSignedParams(text: string): string {
	if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(text) || !text.includes('?'))
		return text;
	const [head, ...rest] = text.split('?');
	const [query, ...fragment] = rest.join('?').split('#');
	const parts = (query ?? '').split('&').map((part) => {
		const at = part.indexOf('=');
		if (at < 0) return part;
		let name = part.slice(0, at);
		try {
			name = decodeURIComponent(name);
		} catch {
			// A malformed escape: the raw name is checked.
		}
		return isSignedQueryName(name) ? `${part.slice(0, at)}=${REDACTED}` : part;
	});
	return [
		`${head}?${parts.join('&')}`,
		...(fragment.length > 0 ? [fragment.join('#')] : []),
	].join('#');
}

/**
 * Every string in a secret value becomes `[REDACTED]`; its shape, numbers and
 * flags stay, and so do its labels (`credentialType`, `connectionId`).
 */
// `unknown` because a secret can be a string or a map of them.
export function redactAll(value: unknown): unknown {
	if (typeof value === 'string') return REDACTED;
	if (Array.isArray(value)) return value.map(redactAll);
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value).map(([key, inner]) => [
				key,
				isLabelKey(key) ? inner : redactAll(inner),
			]),
		);
	}
	return value;
}

// `unknown` because the value is untrusted JSON.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/** The value names a credential entry: `{name|key|headerName: 'Authorization', value}`. */
// `unknown` because map entries are untrusted JSON.
function entryName(entry: unknown): string | undefined {
	const record = recordOf(entry);
	if (!record) return undefined;
	for (const field of [
		'name',
		'key',
		'headerName',
		'paramName',
		'parameterName',
	]) {
		const name = record[field];
		if (typeof name === 'string') return name;
	}
	return undefined;
}

/**
 * A headers or query map with each credential entry's value as `[REDACTED]`:
 * an object (`{ Authorization: 'Bearer …' }`) or a list of
 * `{ name, value }` entries.
 */
// `unknown` because the map is untrusted JSON.
function maskedMap(
	map: unknown,
	isSecretName: (name: string) => boolean,
): unknown {
	if (Array.isArray(map)) {
		return map.map((entry) => {
			const name = entryName(entry);
			const record = recordOf(entry);
			if (!record || !name || !isSecretName(name)) return entry;
			return Object.fromEntries(
				Object.entries(record).map(([field, inner]) => [
					field,
					field === 'value' || field === 'values' ? redactAll(inner) : inner,
				]),
			);
		});
	}
	const record = recordOf(map);
	if (!record) return map;
	return Object.fromEntries(
		Object.entries(record).map(([name, inner]) => [
			name,
			isSecretName(name) ? redactAll(inner) : inner,
		]),
	);
}

/** Look up a `$ref` in the manifest's definitions. */
// `unknown` because the manifest's JSON Schema nodes are free-form.
export type DefinitionLookup = (name: string) => unknown;

/** The schema node a `$ref` names, or the node itself. */
// `unknown` because the manifest's JSON Schema nodes are free-form.
export function resolvedNode(
	node: unknown,
	definitions: DefinitionLookup,
	depth = 0,
): Record<string, unknown> | undefined {
	const record = recordOf(node);
	if (!record || depth > 16) return undefined;
	if (typeof record.$ref === 'string') {
		return resolvedNode(definitions(record.$ref), definitions, depth + 1);
	}
	return record;
}

/** Every property a node declares, across its allOf members and variants. */
// `unknown` because each property is its own schema node.
export function propertiesOf(
	node: unknown,
	definitions: DefinitionLookup,
	depth = 0,
): Record<string, unknown> {
	const schema = resolvedNode(node, definitions);
	if (!schema || depth > 16) return {};
	const found: Record<string, unknown> = {
		...(recordOf(schema.properties) ?? {}),
	};
	for (const key of ['allOf', 'anyOf', 'oneOf']) {
		const members = schema[key];
		if (!Array.isArray(members)) continue;
		for (const member of members) {
			for (const [name, property] of Object.entries(
				propertiesOf(member, definitions, depth + 1),
			)) {
				if (!(name in found)) found[name] = property;
			}
		}
	}
	return found;
}

/** The node a property's `additionalProperties` (a map's values) or `items` describe. */
// `unknown` because the manifest's JSON Schema nodes are free-form.
function childNode(
	node: unknown,
	field: 'items' | 'additionalProperties',
	definitions: DefinitionLookup,
): unknown {
	return resolvedNode(node, definitions)?.[field];
}

export type CredentialRules = {
	/** `$ref` lookup into the manifest's definitions. */
	definitions?: DefinitionLookup;
	/** Keys left out of the answer (signed links the plugin uses itself, identifiers). */
	drop?: (
		key: string,
		parent: string,
		property?: Record<string, unknown>,
	) => boolean;
	/** Vendor-specific secrets beyond the shared rules (`webhookUrl`, `repositoryAccess.code`). */
	secret?: (key: string, parent: string, path: readonly string[]) => boolean;
};

/**
 * A vendor answer with every credential as `[REDACTED]` (keeping its key, so
 * the answer still matches its schema) and the keys `drop` names left out.
 * The schema is the operation's output; without it, names and maps alone
 * decide.
 */
// `unknown` because the answer is untrusted JSON until its schema parses it.
export function redactCredentials(
	value: unknown,
	schema: unknown,
	rules: CredentialRules = {},
): unknown {
	const definitions = rules.definitions ?? (() => undefined);
	const walk = (
		node: unknown,
		nodeSchema: unknown,
		path: readonly string[],
		depth: number,
	): unknown => {
		if (depth > 64) return node;
		if (typeof node === 'string') return withoutSignedParams(node);
		if (Array.isArray(node)) {
			const items = childNode(nodeSchema, 'items', definitions);
			return node.map((item) => walk(item, items, path, depth + 1));
		}
		const record = recordOf(node);
		if (!record) return node;
		const properties = propertiesOf(nodeSchema, definitions);
		const mapValues = childNode(
			nodeSchema,
			'additionalProperties',
			definitions,
		);
		const parent = path[path.length - 1] ?? '';
		const result: Record<string, unknown> = {};
		for (const [key, inner] of Object.entries(record)) {
			const declared = recordOf(properties[key]);
			const property = resolvedNode(properties[key], definitions);
			if (rules.drop?.(key, parent, property)) continue;
			const marked = (mark: string) =>
				declared?.[mark] === true || property?.[mark] === true;
			// A field whose values the spec lists is a label, never a credential (Y101).
			const listed = Array.isArray(property?.enum);
			// A connection string is a secret only when it carries one (a key, a password).
			const plainAddress =
				isConnectionStringKey(key) &&
				typeof inner === 'string' &&
				!CONNECTION_SECRET.test(inner) &&
				!marked('x-corsair-secret');
			const secret =
				!plainAddress &&
				(marked('x-corsair-secret') ||
					(!listed && isSecretKey(key)) ||
					rules.secret?.(key, parent, path) === true);
			if (secret && inner !== null && inner !== undefined) {
				result[key] = redactAll(inner);
				continue;
			}
			if (HEADER_MAP.test(key)) {
				result[key] = maskedMap(inner, isSecretHeaderName);
				continue;
			}
			if (QUERY_MAP.test(key)) {
				result[key] = maskedMap(inner, isSignedQueryName);
				continue;
			}
			result[key] = walk(
				inner,
				properties[key] ?? mapValues,
				[...path, key],
				depth + 1,
			);
		}
		return result;
	};
	return walk(value, schema, [], 0);
}

/**
 * Whether a sent value is worth scrubbing from a vendor's reason: it has a
 * letter or digit (a space, `-` or `""` would match all over the message and
 * garble it, Y91, Y106) and is not an ISO 8601 duration (`PT5H`: the reason
 * needs it, and it is no secret).
 */
export function isScrubbable(text: string): boolean {
	if (!/[\p{L}\p{N}]/u.test(text)) return false;
	return !ISO_DURATION.test(text);
}

const ISO_DURATION =
	/^-?P(?!$)(?:\d+(?:\.\d+)?Y)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?W)?(?:\d+(?:\.\d+)?D)?(?:T(?=\d)(?:\d+(?:\.\d+)?H)?(?:\d+(?:\.\d+)?M)?(?:\d+(?:\.\d+)?S)?)?$/;
