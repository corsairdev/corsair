import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * Outreach's REST API v2 (https://developers.outreach.io/api/), JSON:API 1.0. Every route takes
 * an OAuth 2.0 access token as a Bearer token in the `Authorization` header and the JSON:API
 * media type (`application/vnd.api+json`) in `Content-Type`.
 */
export const OUTREACH_API_BASE = 'https://api.outreach.io/api/v2';

/** The OAuth authorization page (developers.outreach.io/api/oauth). */
export const OUTREACH_OAUTH_AUTH_URL =
	'https://api.outreach.io/oauth/authorize';

/** The OAuth token endpoint: code exchange and refresh, client id and secret in the form body. */
export const OUTREACH_OAUTH_TOKEN_URL = 'https://api.outreach.io/oauth/token';

/**
 * The scopes the plugin asks for: `<resource>.all` (read, write and delete) for every resource it
 * covers, except those Outreach offers at one level only (`auditLogs`, `duties`, `kaiaRecordings`,
 * `mailAliases` and `taskPriorities` read, `kaiaVoiceImports` write). Outreach scopes are a
 * pluralized resource name and `read`, `write`, `delete` or `all`
 * (developers.outreach.io/api/getting-started, Authorization); the Outreach app must enable the
 * same ones on its API access tab, or every sign-in fails. Custom object records need each
 * object's own scope, added on the app by the org; `schema.get` and `schema.customFields` need none.
 */
export const OUTREACH_OAUTH_SCOPES: readonly string[] = [
	'accountNotes.all',
	'accounts.all',
	'auditLogs.read',
	'batchItems.all',
	'batches.all',
	'callDispositions.all',
	'callPurposes.all',
	'calls.all',
	'complianceRequests.all',
	'contentCategories.all',
	'contentCategoryMemberships.all',
	'contentCategoryOwnerships.all',
	'duties.read',
	'emailAddresses.all',
	'events.all',
	'favorites.all',
	'imports.all',
	'kaiaRecordings.read',
	'kaiaVoiceImports.write',
	'mailAliases.read',
	'mailboxes.all',
	'mailings.all',
	'opportunities.all',
	'opportunityProspectRoles.all',
	'opportunityStages.all',
	'orgSettings.all',
	'personas.all',
	'phoneNumbers.all',
	'products.all',
	'profiles.all',
	'prospectNotes.all',
	'prospects.all',
	'purchases.all',
	'recipients.all',
	'roles.all',
	'rulesets.all',
	'sequenceStates.all',
	'sequenceSteps.all',
	'sequenceTemplates.all',
	'sequences.all',
	'snippets.all',
	'stages.all',
	'taskDispositions.all',
	'taskPriorities.read',
	'taskPurposes.all',
	'tasks.all',
	'teams.all',
	'templates.all',
	'users.all',
	'webhooks.all',
];

/** The JSON:API media type: Outreach answers 415 to a request without it. */
export const OUTREACH_MEDIA_TYPE = 'application/vnd.api+json';

/**
 * The JSON:API `type` of the resource each collection creates and updates, for the request
 * envelope (`prospects` → `prospect`).
 */
export const OUTREACH_RESOURCE_TYPES: Readonly<Record<string, string>> = {
	accountNotes: 'accountNote',
	accounts: 'account',
	callDispositions: 'callDisposition',
	callPurposes: 'callPurpose',
	calls: 'call',
	complianceRequests: 'complianceRequest',
	contentCategories: 'contentCategory',
	contentCategoryMemberships: 'contentCategoryMembership',
	contentCategoryOwnerships: 'contentCategoryOwnership',
	emailAddresses: 'emailAddress',
	favorites: 'favorite',
	kaiaVoiceImports: 'kaiaVoiceImport',
	mailboxes: 'mailbox',
	mailings: 'mailing',
	opportunities: 'opportunity',
	opportunityProspectRoles: 'opportunityProspectRole',
	opportunityStages: 'opportunityStage',
	orgSettings: 'orgSetting',
	personas: 'persona',
	phoneNumbers: 'phoneNumber',
	products: 'product',
	profiles: 'profile',
	prospectNotes: 'prospectNote',
	prospects: 'prospect',
	purchases: 'purchase',
	recipients: 'recipient',
	roles: 'role',
	rulesets: 'ruleset',
	sequenceStates: 'sequenceState',
	sequenceSteps: 'sequenceStep',
	sequenceTemplates: 'sequenceTemplate',
	sequences: 'sequence',
	snippets: 'snippet',
	stages: 'stage',
	taskDispositions: 'taskDisposition',
	taskPurposes: 'taskPurpose',
	tasks: 'task',
	teams: 'team',
	templates: 'template',
	users: 'user',
	webhooks: 'webhook',
};

/**
 * Reads that answer the links every other answer leaves out (Y54, CREDENTIAL_FIELDS), by
 * operation path: the Outreach route they call and the sparse fieldset they ask for, so the answer
 * holds those links and nothing else.
 */
export const OUTREACH_LINK_READS: Readonly<
	Record<string, { path: string; type: string; fields: readonly string[] }>
> = {
	'/calls/{id}/recordingLinks': {
		path: '/calls/{id}',
		type: 'call',
		fields: ['recordingUrl', 'voicemailRecordingUrl'],
	},
	'/kaiaRecordings/{id}/links': {
		path: '/kaiaRecordings/{id}',
		type: 'kaiaRecording',
		fields: ['recordingUrl', 'transcriptUrl'],
	},
};

/**
 * Answer fields dropped by resource type wherever they appear (primary data or `included`):
 * values that work as credentials (a webhook's signing `secret` and its `cleanupToken`, which can
 * delete the webhook; a Kaia recording's `transcriptUrl`, "self-authenticating", valid 2 hours; a
 * Kaia voice import's signed `recordingUrl`; a mailbox's `sendgridWebhookUrl`, the endpoint
 * SendGrid posts its bounces and spam reports to) and links to call audio (a call's
 * `recordingUrl` and `voicemailRecordingUrl`, a Kaia recording's `recordingUrl`), so call and
 * recording reads stay reads.
 */
const CREDENTIAL_FIELDS: Readonly<Record<string, readonly string[]>> = {
	webhook: ['secret', 'cleanupToken'],
	kaiaRecording: ['transcriptUrl', 'recordingUrl'],
	kaiaVoiceImport: ['recordingUrl'],
	mailbox: ['sendgridWebhookUrl'],
	call: ['recordingUrl', 'voicemailRecordingUrl'],
};

/**
 * Answer URLs cut to their origin, by resource type (Y27/Y44). Outreach hides "sensitive parts of
 * the URL" of a webhook along with its `secret` and `cleanupToken` (developers.outreach.io/api/
 * webhooks), and a catch-hook URL (Zapier, Slack) works as a credential through its path or query.
 */
const MASKED_URL_FIELDS: Readonly<Record<string, readonly string[]>> = {
	webhook: ['url'],
};

export const OUTREACH_DEFAULT_TIMEOUT_MS = 60_000;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/** What a call needs from the endpoint context. */
export type OutreachCallContext = {
	key: string;
	options: object;
};

/**
 * Path values are ids and names. Core's default encodeURI keeps `/` and `..`,
 * so a value like `../keys` would reach a different route than the one whose
 * permission was checked.
 */
export function encodeOutreachPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Outreach path value');
	}
	return encodeURIComponent(value);
}

export type OutreachHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type OutreachRequest = {
	method: OutreachHttpMethod;
	/**
	 * Names and allowed values the operation's schema declares: an error that
	 * quotes one back keeps it (they are never the caller's data).
	 */
	plain?: ReadonlySet<string>;
	/** The route with `{name}` placeholders, filled from `pathParameters`. */
	path: string;
	pathParameters?: Record<string, string>;
	// `unknown` because query values are validated scalars or lists.
	query?: Record<string, unknown>;
	headers?: Record<string, string>;
	/** A JSON value. */
	// `unknown` because a JSON body is any validated value (an object or a list).
	body?: unknown;
	/** The content type of a raw body. */
	mediaType?: string;
	/** `binary`: the success comes back as `{ bytes, contentType }`. */
	responseType?: 'binary';
};

function configFor(base: string, key: string) {
	return {
		BASE: base,
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodeOutreachPathValue,
		TIMEOUT: OUTREACH_DEFAULT_TIMEOUT_MS,
		HEADERS: {
			Accept: OUTREACH_MEDIA_TYPE,
			'Content-Type': OUTREACH_MEDIA_TYPE,
			Authorization: `Bearer ${key}`,
		},
	} satisfies OpenAPIConfig;
}

/**
 * Outreach limits each user to "10,000 requests per hour", and Kaia recordings and transcripts to
 * "3 API calls per second" and "6,000 API calls per day" per org. Every answer carries
 * `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset`, which "indicates when the
 * rate limit counter will reset" and comes again "as the `Retry-After` header"
 * (developers.outreach.io/api/getting-started, Rate Limiting): a Unix time, not a number of
 * seconds, so `Retry-After` is not read as seconds and core turns the reset time into the 429's
 * `retryAfter`. Core sleeps any wait in full, however long, so it sends each request once
 * (`maxRetries: 0`) and `makeOutreachRequest` retries a 429 itself, up to three times, when the
 * reset (or the "please try again at <time>" the error names) is near: each wait, and all the
 * waits of one call together, stay within a minute (Y64). Any other 429 reaches the caller at
 * once with its `retryAfter`.
 */
export const OUTREACH_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		resetTime: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

/** How many times a 429 is retried. */
export const OUTREACH_MAX_RETRIES = 3;

/**
 * The longest wait before a retry, and for all the retries of one call together (Y64); a later
 * reset fails at once.
 */
export const OUTREACH_MAX_RETRY_WAIT_MS = 60_000;

/**
 * The wait before retrying a failed call, or undefined when it must not be
 * retried: not a 429, out of retries, no reset named, a reset past a minute.
 */
export function outreachRetryWaitMs(
	error: ApiError,
	attempt: number,
	waited = 0,
): number | undefined {
	if (error.status !== 429 || attempt > OUTREACH_MAX_RETRIES) return undefined;
	const at = tryAgainAtMs(error.body);
	// No reset named: an hourly or daily window gives no reason to expect a retry to pass soon.
	const wait =
		error.retryAfter ??
		(at !== undefined ? Math.max(0, at - Date.now()) : undefined);
	return wait === undefined || waited + wait > OUTREACH_MAX_RETRY_WAIT_MS
		? undefined
		: wait;
}

function mediaTypeFor(options: OutreachRequest): string | undefined {
	if (options.mediaType) return options.mediaType;
	const body = options.body;
	if (body === undefined) return undefined;
	return OUTREACH_MEDIA_TYPE;
}

/**
 * Sends one Outreach call through core's transport; retries a 429 as
 * `outreachRetryWaitMs` allows and raises `ApiError` with the status.
 */
export async function makeOutreachRequest(
	ctx: OutreachCallContext,
	options: OutreachRequest,
): Promise<unknown> {
	if (!ctx.key) {
		throw new AuthMissingError('outreach', 'oauth_2');
	}
	const base = OUTREACH_API_BASE;
	const config = configFor(base, ctx.key);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: outreachQuery(options.query),
		headers: options.headers,
		body: options.body,
		mediaType: mediaTypeFor(options),
		// Outreach answers `application/vnd.api+json`, which core reads as text unless told the
		// answer is JSON; a 2xx body that isn't JSON then fails instead of passing as a string.
		...(options.responseType
			? { responseType: options.responseType }
			: { requireJsonResponse: true }),
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		try {
			return await request<unknown>(config, requestOptions, {
				rateLimitConfig: OUTREACH_RATE_LIMIT_CONFIG,
			});
		} catch (error) {
			const wait =
				error instanceof ApiError
					? outreachRetryWaitMs(error, attempt, waited)
					: undefined;
			if (wait !== undefined) {
				waited += wait;
				await new Promise((done) => setTimeout(done, wait));
				continue;
			}
			if (error instanceof ApiError) {
				throw withoutRequestData(error, ctx.key, base, options.plain);
			}
			throw error;
		}
	}
}

const REDACTED = '[REDACTED]';

/** How deep into an error body values are checked; anything deeper is replaced. */
const MAX_ERROR_DEPTH = 6;

/**
 * Core keeps the sent body on `ApiError.request`. Outreach requests and responses carry private sales data (prospects, emails, calls, notes and deals) so the error
 * is rebuilt without it (and without request headers, which carry the API
 * key), keeping the status and rate-limit fields the error handlers and
 * core's retries read. Strings the call sent are also scrubbed from the error
 * body, in case Outreach quotes them back.
 *
 * Core also writes a bare status text ("Not Found") for the common statuses,
 * which hides Outreach's reason. The message is rebuilt from the error body.
 */
export function withoutRequestData(
	error: ApiError,
	key?: string,
	base: string = OUTREACH_API_BASE,
	plain: ReadonlySet<string> = new Set(),
): ApiError {
	const credentials = credentialStrings(error.request);
	const sent = [
		...(key ? [{ text: key, wholeWord: false }] : []),
		// A credential (a webhook secret the plugin sent) is matched anywhere, like the key,
		// whatever its length and even when it is also a schema name.
		...[...credentials].map((text) => ({ text, wholeWord: false })),
		...sentStrings(error.request).filter(
			({ text }) => !credentials.has(text) && !isPlainValue(text, plain),
		),
	].sort((a, b) => b.text.length - a.text.length);
	const body = scrubSent(withoutEchoedValues(jsonText(error.body)), sent);
	const message = outreachErrorMessage(
		error.status,
		statusDescription(error.status),
		body,
	);
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
			path: redactedValues(error.request.path),
			query: redactedValues(error.request.query),
		},
		{
			url: routeUrl(error.url, error.request.url, base),
			ok: false,
			status: error.status,
			statusText: statusDescription(error.status),
			body,
		},
		message,
		{
			retryAfter: error.retryAfter ?? namedWaitMs(body),
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	402: 'Payment Required',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	408: 'Request Timeout',
	409: 'Conflict',
	410: 'Gone',
	412: 'Precondition Failed',
	413: 'Payload Too Large',
	415: 'Unsupported Media Type',
	422: 'Unprocessable Entity',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** A fixed description of the status: the provider's status line can carry request data. */
export function statusDescription(status: number): string {
	return (
		STATUS_TEXT[status] ?? (status >= 500 ? 'Server Error' : 'Request Failed')
	);
}

/** A part of a validation entry's location: a field name or a list index. */
// `unknown` because the location list is untrusted provider JSON.
function isPathPart(part: unknown): part is string | number {
	return typeof part === 'string' || typeof part === 'number';
}

// `unknown` because error bodies are untrusted provider JSON, narrowed below.
function textOf(value: unknown): string | undefined {
	if (typeof value === 'string' && value.trim().length > 0) return value.trim();
	if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
		// `unknown` because the nested error object's fields are narrowed one by one.
		const inner = value as Record<string, unknown>;
		return textOf(inner.message) ?? textOf(inner.msg) ?? textOf(inner.detail);
	}
	if (Array.isArray(value)) {
		const parts = value
			.map((item) => {
				if (typeof item === 'string') return item;
				if (typeof item !== 'object' || item === null) return undefined;
				// `unknown` because a validation entry's fields are narrowed one by one.
				const entry = item as Record<string, unknown>;
				const text =
					textOf(entry.msg) ??
					textOf(entry.message) ??
					textOf(entry.detail) ??
					textOf(entry.details) ??
					textOf(entry.title);
				// Outreach's error code (`validationError`, `unauthorizedOauthScope`).
				const code =
					typeof entry.id === 'string' &&
					/^[A-Za-z][\w.-]{0,63}$/.test(entry.id)
						? entry.id
						: undefined;
				const where = Array.isArray(entry.loc)
					? entry.loc
							.filter(isPathPart)
							.filter((part) => part !== 'body')
							.join('.')
					: typeof entry.path === 'string'
						? entry.path
						: Array.isArray(entry.path)
							? entry.path.filter(isPathPart).join('.')
							: pointerOf(entry.source);
				const located = text && where ? `${where}: ${text}` : text;
				return located && code ? `${code}: ${located}` : located;
			})
			.filter((part): part is string => typeof part === 'string')
			.slice(0, 5);
		return parts.length > 0 ? parts.join('; ') : undefined;
	}
	return undefined;
}

/**
 * The reason in an Outreach error body: `message`, `error` (a string, an object
 * with a message, or a code beside `error_description` or `description`), `detail` (a string or a list of validation entries) or
 * `errors`. A bare text body counts unless it is an HTML page.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function outreachErrorMessage(
	status: number,
	statusText: string,
	body: unknown,
): string {
	const fields =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because an error body's fields are narrowed one by one below.
				(body as Record<string, unknown>)
			: {};
	// `error` with its explanation beside it: an OAuth 2 error (RFC 6749 section 5.2) puts it in
	// `error_description`; Outreach's answer to a call without a token puts it in `description`.
	const explanation = [fields.error_description, fields.description].find(
		(value): value is string =>
			typeof value === 'string' && value.trim().length > 0,
	);
	const pairReason =
		typeof fields.error === 'string' && explanation
			? `${fields.error.trim()}${/[.!?]$/.test(fields.error.trim()) ? ' ' : ': '}${explanation.trim()}`
			: undefined;
	let reason =
		pairReason ??
		textOf(fields.message) ??
		textOf(fields.error) ??
		textOf(fields.detail) ??
		textOf(fields.errors) ??
		textOf(fields.details);
	if (!reason && typeof body === 'string') {
		const text = body.trim();
		if (text.length > 0 && !text.startsWith('<')) reason = text;
	}
	const text = `Outreach ${status}: ${reason || statusText || 'request failed'}`;
	return text.length > 500 ? `${text.slice(0, 497)}...` : text;
}

/**
 * Strings shorter than this are matched as whole words only, down to one
 * character (a last name `Q`), so they can't take out letters or digits
 * inside other words.
 */
const WHOLE_WORD_BELOW = 6;
/** A key's name segments: `apiKey`, `api_key` and `API-Key` all give `api`, `key`. */
function keySegments(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter((segment) => segment.length > 0);
}

/** Name segments that mark a credential wherever they stand (BATCH-Y Y78). */
const CREDENTIAL_SEGMENTS: ReadonlySet<string> = new Set([
	'apikey',
	'credential',
	'credentials',
	'otp',
	'pass',
	'passcode',
	'passphrase',
	'passwd',
	'password',
	'pin',
	'secret',
	'signature',
	'token',
]);

/** Segments before a final `key` that make it a field's or a request's own name, not a secret. */
const NAMED_KEYS: ReadonlySet<string> = new Set([
	'event',
	'foreign',
	'group',
	'idempotency',
	'lookup',
	'partition',
	'primary',
	'sort',
	'upsert',
]);

/** Segments before a final `code` that make it a one-time or access code (`otp_code`, `auth_code`). */
const SECRET_CODES: ReadonlySet<string> = new Set([
	'access',
	'auth',
	'authorization',
	'confirmation',
	'mfa',
	'otp',
	'recovery',
	'reset',
	'security',
	'verification',
]);

/** Segments that name a person's contact details. */
const PERSONAL_SEGMENTS: ReadonlySet<string> = new Set([
	'address',
	'email',
	'fax',
	'mobile',
	'phone',
	'ssn',
]);

/** Segments before a final `number` that make it a personal or account number (`card_number`). */
const PERSONAL_NUMBERS: ReadonlySet<string> = new Set([
	'account',
	'card',
	'fax',
	'iban',
	'id',
	'licence',
	'license',
	'mobile',
	'passport',
	'phone',
	'routing',
	'social',
	'tax',
	'vat',
]);

/**
 * A key whose value is a credential (BATCH-Y Y78), judged by whole name segments: a secret word
 * (`client_secret`, `access_token`, `password`), a final `key` that is not a field's own name
 * (`api_key`, `privateKey`; not `sort_key`) or a one-time code (`otp_code`). `max_tokens`,
 * `keyword` and `passive` are not credentials.
 */
function isCredentialKey(key: string): boolean {
	const segments = keySegments(key);
	if (segments.some((segment) => CREDENTIAL_SEGMENTS.has(segment))) return true;
	const last = segments[segments.length - 1] ?? '';
	const before = segments[segments.length - 2] ?? '';
	if (last === 'key') return !NAMED_KEYS.has(before);
	return last === 'code' && SECRET_CODES.has(before);
}

/**
 * A key whose numbers are scrubbed at any size: a credential, a person's contact detail
 * (`phone`, `email_address`, a `to` or `from`), a personal or account number (`card_number`,
 * `tax_number`) or a postal code. `page_number` and `country_code` are not.
 */
function isSecretKey(key: string): boolean {
	if (isCredentialKey(key)) return true;
	const segments = keySegments(key);
	if (segments.some((segment) => PERSONAL_SEGMENTS.has(segment))) return true;
	const last = segments[segments.length - 1] ?? '';
	const before = segments[segments.length - 2] ?? '';
	if (last === 'to' || last === 'from') return true;
	if (last === 'number') return PERSONAL_NUMBERS.has(before);
	return last === 'code' && (before === 'postal' || before === 'zip');
}

/** A key that names a record (`id`, `contact_id`, `tagIds`): its values are scrubbed at any length. */
function isIdentifierKey(key: string): boolean {
	const last = keySegments(key).pop() ?? '';
	return last === 'id' || last === 'ids' || last === 'uuid';
}

/**
 * Sent values shorter than this are kept in an error unless they sit in an identifier or
 * secret field (BATCH-Y Y49 addendum): a country `US` or a page size of `50` would otherwise
 * erase the same word from the vendor's reason.
 */
const SCRUB_FROM_LENGTH = 3;

/**
 * A sent value worth looking for in a reason: one with a letter or digit. A space, `-`, `,` or
 * `""` occurs all over any message, so scrubbing it would garble the reason (BATCH-Y Y106).
 */
const HAS_WORD = /[\p{L}\p{N}]/u;

/**
 * Maps whose keys are a team's own labels (`custom_fields: {"Footprint": ""}`): a label is never
 * read as a field name, so "Password hint" or "Footprint" doesn't make its value a credential.
 */
const LABEL_MAPS: ReadonlySet<string> = new Set([
	'custom_fields',
	'customFields',
]);

/** Outreach's own domains (BATCH-Y Y97): its hosts and role addresses are never scrubbed. */
const VENDOR_DOMAINS: readonly string[] = ['outreach.io'];

/**
 * A host on Outreach's domains, or a role address there (`support@`, `api@`): a reason that points at
 * Outreach's docs or support keeps them even when the caller sent the same word. A person's address
 * at those domains is still an email and goes.
 */
const VENDOR_ADDRESS = new RegExp(
	`(?<![@A-Za-z0-9._%+-])(?:(?:support|help|api|developers?|dev|noreply|no-reply|privacy|security|billing|team|hello|info|success|contact)@)?(?:[A-Za-z0-9-]+\\.)*(?:${VENDOR_DOMAINS.map(escapeRegExp).join('|')})(?![A-Za-z0-9-]|\\.[A-Za-z0-9-])`,
	'gi',
);

type SentString = { text: string; wholeWord: boolean };

/**
 * Every string this call sent (JSON body, query values, path values), longest
 * first, so a message that quotes one back loses it while keeping its reason.
 * Any of them can be user data (a note, a name), so length doesn't exempt
 * one; short ones are matched as whole words, so they can't take out letters
 * or digits inside other words.
 */
function sentStrings(request: ApiError['request']): SentString[] {
	const found = new Map<string, boolean>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		secret: boolean,
		sentBody = false,
		identifier = false,
		labels = false,
	) => {
		// Deep enough for any request body a route takes; still bounded.
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			const kept = value.length < SCRUB_FROM_LENGTH && !secret && !identifier;
			if (HAS_WORD.test(value) && !kept && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
			return;
		}
		// Any number in the body is customer data (a field value of 7500); in the query
		// (page sizes, limits) only five digits or more, or under a secret-looking key.
		if (typeof value === 'number' && (secret || identifier)) {
			const text = String(value);
			if (!found.has(text)) found.set(text, true);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value)
				visit(item, depth + 1, secret, sentBody, identifier);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					secret || (!labels && isSecretKey(key)),
					sentBody,
					!labels && isIdentifierKey(key),
					LABEL_MAPS.has(key),
				);
			}
		}
	};
	visit(request.body, 0, false, true);
	visit(request.query, 0, false);
	visit(request.path, 0, false);
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * An email address: a provider's error text can name a person the call never
 * sent. The lookbehind starts a match only at the start of a local part, so a
 * long run of letters with no `@` is scanned once, not from every position.
 */
const EMAIL =
	/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/**
 * A phone number: `+` and 7 to 15 digits, or ten digits written
 * `(415) 555-0142`, `415-555-0142`, `415 555 0142` or `415.555.0142`. A
 * provider's error text can quote a number the call never sent (a matched
 * contact's phone). Each step takes one digit, so a long run of digits is
 * scanned once.
 */
const PHONE =
	/(?<![\w+])\+\d(?:[ .()-]{0,2}\d){6,14}(?!\d)|(?<![\w.-])(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?![\w])/g;

/**
 * Patterns replaced whether the call sent them or not. When a pattern has a
 * capture group, the text it captured stays (a URL's host and path).
 */
const UNSENT: readonly (readonly [RegExp, string])[] = [
	[EMAIL, '[email]'],
	[PHONE, '[phone]'],
];

/**
 * Marks every sent string and every UNSENT match on the text as it came
 * back, then replaces each run of overlapping marks once, with the label of
 * its outermost mark. A sent value that holds an email still matches in
 * full, and an email that holds a sent value still goes whole.
 */
function scrubText(text: string, sent: SentString[]): string {
	// Spans of the vendor's own hosts and role addresses: no mark may touch them (Y97).
	const vendor = [...text.matchAll(VENDOR_ADDRESS)].map((match) => ({
		start: match.index ?? 0,
		end: (match.index ?? 0) + match[0].length,
	}));
	// Y117: a mark keeps its parts outside those spans, so a sent value that holds the
	// vendor's address still loses the rest ("Private Client support@…").
	const outsideVendor = (mark: {
		start: number;
		end: number;
		label: string;
	}) => {
		const parts: (typeof mark)[] = [];
		let from = mark.start;
		for (const span of vendor) {
			if (span.end <= from || span.start >= mark.end) continue;
			parts.push({ ...mark, start: from, end: span.start });
			from = span.end;
		}
		parts.push({ ...mark, start: from, end: mark.end });
		return parts
			.map((part) => {
				const piece = text.slice(part.start, part.end);
				const lead = piece.length - piece.trimStart().length;
				const tail = piece.length - piece.trimEnd().length;
				return { ...part, start: part.start + lead, end: part.end - tail };
			})
			.filter((part) => HAS_WORD.test(text.slice(part.start, part.end)));
	};
	const marks: { start: number; end: number; label: string }[] = [];
	for (const [pattern, label] of UNSENT) {
		for (const match of text.matchAll(pattern)) {
			const at = match.index ?? 0;
			marks.push({
				start: at + (match[1]?.length ?? 0),
				end: at + match[0].length,
				label,
			});
		}
	}
	for (const item of sent) {
		// An empty needle matches at every index and never moves on (BATCH-Y Y91); one with no
		// letter or digit (" ", "-", ",") matches all over the reason and garbles it (Y106).
		if (!HAS_WORD.test(item.text)) continue;
		if (item.wholeWord) {
			const pattern = new RegExp(
				`(?<![A-Za-z0-9]|[0-9][.,])${escapeRegExp(item.text)}(?![A-Za-z0-9]|[.,][0-9])`,
				'g',
			);
			for (const match of text.matchAll(pattern)) {
				const at = match.index ?? 0;
				marks.push({ start: at, end: at + match[0].length, label: REDACTED });
			}
			continue;
		}
		for (
			let at = text.indexOf(item.text);
			at !== -1;
			at = text.indexOf(item.text, at + item.text.length)
		) {
			marks.push({ start: at, end: at + item.text.length, label: REDACTED });
		}
	}
	// Earliest first, and the longest of those, so a run starts on its outermost mark.
	const [first, ...rest] = marks
		.flatMap(outsideVendor)
		.sort((a, b) => a.start - b.start || b.end - a.end);
	if (!first) return text;
	let result = '';
	let kept = 0;
	let run = { ...first };
	for (const mark of rest) {
		if (mark.start < run.end) {
			run.end = Math.max(run.end, mark.end);
			continue;
		}
		result += text.slice(kept, run.start) + run.label;
		kept = run.end;
		run = { ...mark };
	}
	return result + text.slice(kept, run.start) + run.label + text.slice(run.end);
}

/**
 * Replaces every sent string inside an error body with [REDACTED], and every
 * email address and phone number with [email] / [phone], sent or not.
 */
// `unknown` because the error body is untrusted provider JSON.
function scrubSent(value: unknown, sent: SentString[], depth = 0): unknown {
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (typeof value === 'string') return scrubText(value, sent);
	if (Array.isArray(value)) {
		return value.map((item) => scrubSent(item, sent, depth + 1));
	}
	if (typeof value === 'object' && value !== null) {
		// `unknown` because each field is scrubbed by its own type.
		const result: Record<string, unknown> = {};
		let renamed = 0;
		for (const [key, inner] of Object.entries(value)) {
			// A key can be caller data too (a field error keyed by an email). A
			// changed key becomes `[REDACTED]#n`, counted per object; a key that
			// already looks like one is renamed too, so none overwrites another.
			const name = scrubSent(key, sent, depth + 1) as string;
			const kept = name === key && !key.startsWith(`${REDACTED}#`);
			result[kept ? key : `${REDACTED}#${renamed++}`] = scrubSent(
				inner,
				sent,
				depth + 1,
			);
		}
		return result;
	}
	// A number the call sent (a phone number, an account id) can come back as a number.
	if (typeof value === 'number') {
		return sent.some((item) => item.text === String(value)) ? REDACTED : value;
	}
	return value;
}

function redactedValues(
	// `unknown` because path and query values are validated scalars or lists.
	values: Record<string, unknown> | undefined,
): Record<string, string> | undefined {
	if (values === undefined) return undefined;
	return Object.fromEntries(Object.keys(values).map((key) => [key, REDACTED]));
}

/**
 * The route the call took, without the caller's values:
 * `<base>/accountNotes/4821?page_size=5` → `<base>/accountNotes/{id}?[REDACTED]`.
 */
export function routeUrl(
	url: string,
	route: string | undefined,
	base: string = OUTREACH_API_BASE,
): string {
	if (typeof route !== 'string' || !route.startsWith('/')) {
		return withoutQuery(url);
	}
	return `${base}${route}${url.includes('?') ? `?${REDACTED}` : ''}`;
}

/** `https://…/accountNotes?page_size=5` → `https://…/accountNotes?[REDACTED]`. */
export function withoutQuery(url: string): string {
	const mark = url.indexOf('?');
	return mark === -1 ? url : `${url.slice(0, mark)}?${REDACTED}`;
}

/** Fields an error body may use to echo back what was sent. */
const ECHO_KEYS = new Set(['value', 'values', 'input', 'received', 'params']);

/** Drops fields a validation error may use to echo back what was sent. */
// `unknown` because the error body is untrusted provider JSON.
function withoutEchoedValues(body: unknown, depth = 0): unknown {
	if (typeof body !== 'object' || body === null) return body;
	if (depth > MAX_ERROR_DEPTH) return REDACTED;
	if (Array.isArray(body)) {
		return body.map((item) => withoutEchoedValues(item, depth + 1));
	}
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(body)) {
		if (ECHO_KEYS.has(key)) continue;
		result[key] = withoutEchoedValues(value, depth + 1);
	}
	return result;
}

/**
 * The wait until the time an error names ("please try again at 2017-01-01T00:00:00"): a
 * maintenance 503 names it in the body and as an ISO-8601 `Retry-After`, which core does not read.
 */
// `unknown` because the body is untrusted provider text or JSON.
function namedWaitMs(body: unknown): number | undefined {
	const at = tryAgainAtMs(body);
	return at === undefined ? undefined : Math.max(0, at - Date.now());
}

/**
 * The time an Outreach 429 or 503 error names ("please try again at 2017-01-01T00:00:00"), in
 * epoch ms; a time without a zone is read as UTC.
 */
// `unknown` because the body is untrusted provider text or JSON.
function tryAgainAtMs(body: unknown): number | undefined {
	const text = typeof body === 'string' ? body : JSON.stringify(body ?? '');
	const match =
		/try again at (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?)(Z|[+-]\d{2}:?\d{2})?/.exec(
			text,
		);
	if (!match) return undefined;
	const at = Date.parse(`${match[1]}${match[2] ?? 'Z'}`);
	return Number.isFinite(at) ? at : undefined;
}

/** A JSON error body core handed back as text (Outreach sends `application/vnd.api+json`). */
// `unknown` because the body is untrusted provider text or JSON.
function jsonText(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	const text = body.trim();
	if (!text.startsWith('{') && !text.startsWith('[')) return body;
	try {
		return JSON.parse(text);
	} catch {
		return body;
	}
}

/** `source.pointer` of a JSON:API error (`/data/attributes/name`). */
// `unknown` because the source object is untrusted provider JSON.
function pointerOf(source: unknown): string | undefined {
	if (typeof source !== 'object' || source === null) return undefined;
	const pointer = (source as Record<string, unknown>).pointer;
	return typeof pointer === 'string' && /^\/[\w/-]{0,200}$/.test(pointer)
		? pointer
		: undefined;
}

/** Filter values that need Outreach's new filter syntax: lists, `gte`/`lte` ranges. */
// `unknown` because filter values are validated scalars, lists or maps.
function needsNewFilterSyntax(value: unknown): boolean {
	if (Array.isArray(value)) return true;
	if (typeof value !== 'object' || value === null) return false;
	return Object.entries(value).some(
		([key, inner]) =>
			key === 'gte' || key === 'lte' || needsNewFilterSyntax(inner),
	);
}

/**
 * The query with every map written out as bracketed keys (`filter[account][id]`,
 * `fields[prospect]`, `actionParams[filter][id][]`): a list goes out as repeated `key[]` values,
 * which is Outreach's new filter syntax, so a `filter` holding a list or a `gte`/`lte` range also
 * sends `newFilterSyntax=true` (developers.outreach.io/api/making-requests, New filter syntax).
 * Bulk actions read `actionParams[filter]` in that syntax always (api/bulk-api).
 */
// `unknown` because query values are validated scalars, lists or maps.
export function outreachQuery(
	query: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
	if (query === undefined) return undefined;
	// `unknown` because each value keeps its validated scalar type.
	const flat: Record<string, unknown> = {};
	// `unknown` because the walk goes through validated maps and lists.
	const walk = (key: string, value: unknown) => {
		if (value === undefined || value === null) return;
		if (Array.isArray(value)) {
			flat[`${key}[]`] = value.map(String);
			return;
		}
		if (typeof value === 'object') {
			for (const [inner, innerValue] of Object.entries(value)) {
				walk(`${key}[${inner}]`, innerValue);
			}
			return;
		}
		flat[key] = value;
	};
	for (const [key, value] of Object.entries(query)) walk(key, value);
	if (needsNewFilterSyntax(query.filter)) flat.newFilterSyntax = true;
	return flat;
}

/**
 * The JSON:API request document for a create, update or action
 * (developers.outreach.io/api/making-requests): `{data: {type, id, attributes, relationships,
 * meta}}`. Creates and updates name the resource type of their collection (a custom object
 * record's type is the object's internal name, api/custom-objects), and an update repeats the id
 * of its path; bulk and import actions send only `{data: {attributes}}` (api/bulk-api).
 */
export function outreachDocument(
	method: string,
	path: string,
	pathParameters: Record<string, string>,
	// `unknown` because the body fields are validated per operation.
	body: Record<string, unknown>,
): { data: Record<string, unknown> } {
	// `unknown` because the attributes and relationships keep their validated types.
	const data: Record<string, unknown> = {};
	if (!path.includes('/actions/')) {
		const collection = path.split('/')[1] ?? '';
		const type =
			collection === 'customObjects'
				? pathParameters.objectName
				: OUTREACH_RESOURCE_TYPES[collection];
		if (type) data.type = type;
		const id = pathParameters.id;
		if (method === 'PATCH' && id !== undefined) {
			data.id = /^\d+$/.test(id) ? Number(id) : id;
		}
	}
	if (body.attributes !== undefined) data.attributes = body.attributes;
	if (body.relationships !== undefined) data.relationships = body.relationships;
	if (body.meta !== undefined) data.meta = body.meta;
	return { data };
}

/**
 * A JSON:API resource object without the credential fields of its type (CREDENTIAL_FIELDS), in
 * answers and webhook deliveries alike.
 */
export function withoutCredentialFields<T>(resource: T): T {
	if (typeof resource !== 'object' || resource === null) return resource;
	// `unknown` because the resource's fields are read one by one.
	const record = resource as Record<string, unknown>;
	const type = typeof record.type === 'string' ? record.type : undefined;
	const fields =
		type && Object.prototype.hasOwnProperty.call(CREDENTIAL_FIELDS, type)
			? CREDENTIAL_FIELDS[type]
			: undefined;
	const urls =
		type && Object.prototype.hasOwnProperty.call(MASKED_URL_FIELDS, type)
			? MASKED_URL_FIELDS[type]
			: undefined;
	if (
		(!fields && !urls) ||
		typeof record.attributes !== 'object' ||
		record.attributes === null
	) {
		return resource;
	}
	// `unknown` because the attribute values keep their provider types.
	const attributes = { ...(record.attributes as Record<string, unknown>) };
	for (const field of fields ?? []) delete attributes[field];
	for (const field of urls ?? []) {
		if (field in attributes) attributes[field] = maskedUrl(attributes[field]);
	}
	// Safe: the same resource object, its attributes less the credential fields.
	return { ...record, attributes } as T;
}

/**
 * A URL as its origin, with the path, query, fragment and any user info replaced by
 * `[REDACTED]` (`https://hooks.zapier.com/[REDACTED]`); a bare origin stays as it is.
 */
// `unknown` because the value is untrusted provider JSON.
export function maskedUrl(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return REDACTED;
	}
	const bare =
		(url.pathname === '/' || url.pathname === '') &&
		url.search === '' &&
		url.hash === '' &&
		url.username === '' &&
		url.password === '';
	return bare ? `${url.origin}/` : `${url.origin}/${REDACTED}`;
}

/**
 * An answer without the credential fields of CREDENTIAL_FIELDS, in its primary data and in
 * `included`.
 */
// `unknown` because the answer is untrusted provider JSON until its schema parses it.
export function withoutCredentials(answer: unknown): unknown {
	if (typeof answer !== 'object' || answer === null || Array.isArray(answer)) {
		return answer;
	}
	// `unknown` because the document's members are read one by one.
	const document = { ...(answer as Record<string, unknown>) };
	if (Array.isArray(document.data)) {
		document.data = document.data.map(withoutCredentialFields);
	} else if (document.data !== undefined) {
		document.data = withoutCredentialFields(document.data);
	}
	if (Array.isArray(document.included)) {
		document.included = document.included.map(withoutCredentialFields);
	}
	return document;
}

/**
 * A sent string that is only names or allowed values from the operation's schema (`name`,
 * `-updated_at`, `created_at,name`): the vendor's reason may quote it, and it is never data.
 */
function isPlainValue(text: string, plain: ReadonlySet<string>): boolean {
	if (plain.size === 0 || text.length === 0) return false;
	return text
		.split(',')
		.every((part) => plain.has(part.trim().replace(/^[-+]/, '')));
}

/**
 * Strings this call sent under a credential key. They are scrubbed from an
 * error even when the same text is also a schema name or allowed value.
 */
function credentialStrings(request: ApiError['request']): Set<string> {
	const found = new Set<string>();
	// `unknown` because the sent values are any validated JSON.
	const visit = (
		value: unknown,
		depth: number,
		credential: boolean,
		labels = false,
	) => {
		if (depth > 64 || value === undefined || value === null) return;
		if (typeof value === 'string') {
			if (credential && HAS_WORD.test(value)) found.add(value);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value) visit(item, depth + 1, credential);
			return;
		}
		if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				visit(
					inner,
					depth + 1,
					credential || (!labels && isCredentialKey(key)),
					LABEL_MAPS.has(key),
				);
			}
		}
	};
	visit(request.body, 0, false);
	visit(request.query, 0, false);
	visit(request.headers, 0, false);
	return found;
}
