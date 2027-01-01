import { z } from 'zod';
import type { FileOutput } from '../async-core/files';
import { FileOutputSchema, toFileOutput } from '../async-core/files';

/**
 * What an MCP tool call returns. Vendors rarely say what a tool answers, so the
 * shape says only which kind of answer it is.
 */
export const McpToolOutputSchema = z.object({
	data: z
		.unknown()
		.optional()
		.describe(
			"The tool's answer, when it is JSON. The app doesn't document its shape.",
		),
	text: z.string().optional().describe("The tool's answer, when it is text."),
	files: z
		.array(FileOutputSchema)
		.optional()
		.describe('Images and other files the tool returned.'),
	links: z
		.array(
			z.object({
				uri: z.string(),
				name: z.string().optional(),
				contentType: z.string().optional(),
			}),
		)
		.optional()
		.describe('Resources the tool points to.'),
});

export type McpToolOutput = z.infer<typeof McpToolOutputSchema>;

// A block's fields depend on its type, and a server can send a type this module
// doesn't know, so each is read with a check.
export type McpContentBlock = Record<string, unknown> & { type?: unknown };

// unknown in this file: a server's JSON, narrowed by the check that follows.
const text = (value: unknown): string | undefined =>
	typeof value === 'string' ? value : undefined;

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/** The value of a JSON object or array written as text; undefined for anything else. */
function parseJson(source: string): unknown {
	if (!/^\s*[{[]/.test(source)) return undefined;
	try {
		return JSON.parse(source);
	} catch {
		return undefined;
	}
}

/**
 * Stands where a credential was. A call that sends it back is refused
 * (`carriesMask`): the app would save it over the real value.
 */
export const HIDDEN = '[hidden by Corsair]';

/** Whether a value holds a mask from an earlier reply. */
// unknown: a tool's arguments, in the shape of its own schema.
export const carriesMask = (value: unknown): boolean =>
	JSON.stringify(value)?.includes(HIDDEN) ?? false;

// The end of a field's name, so that `http_basic_auth_password` counts and
// `password_enabled`, `apiKeyId` and `secretName` don't. Compared without case,
// '-' or '_'.
const CREDENTIAL_NAME =
	/(?:password|passwd|passphrase|secret|secretkey|privatekey|signingkey|apikey|accesskey|authkey|credentials?|(?:^|access|refresh|auth|bearer|id|session|api|bot|user|client|personal|device|invite|reset|login|service)token)(?:auth|value|hash)?$/;
const WEBHOOK_ADDRESS =
	/(?:webhook|hook|callback)(?:url|uri|address|endpoint)$/;

// Whole values with the shape of a well-known key, whatever the field is called.
const KNOWN_KEY =
	/^(?:(?:sk|rk|pk|ghp|gho|ghs|ghu|ghr|github_pat|glpat|xox[abeprs]|ya29|shpat|hf|npm)[-_.][A-Za-z0-9._-]{12,}|AIza[\w-]{30,}|(?:AKIA|ASIA)[0-9A-Z]{16}|eyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]+|-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*)$/;

// Query values that sign a person in. A signature (`X-Amz-Signature`, `sig`)
// stays: it is what makes a short-lived upload or download link work.
const SIGNS_IN =
	/^(?:token|access_?token|refresh_?token|client_?secret|auth|auth_?token|api_?key|key|password|secret|invite|invite_?token|login_?token|magic|jwt|session|session_?id)$/i;

/** An address without a login in it, a sign-in in its query, or a webhook's path. */
function cleanAddress(value: string, isWebhook: boolean): string {
	if (!/^[a-z][a-z0-9+.-]*:\/\/\S+$/i.test(value)) return value;
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return value;
	}
	const hook =
		isWebhook ||
		url.hostname.startsWith('hooks.') ||
		(/^discord(?:app)?\.com$/.test(url.hostname) &&
			url.pathname.startsWith('/api/webhooks/'));
	// Slack and others carry the secret in the path, so all of it goes. Not
	// `url.origin`, which is "null" for a database address.
	if (hook || url.username || url.password) {
		return `${url.protocol}//${url.host}/${HIDDEN}`;
	}
	if (![...url.searchParams.keys()].some((key) => SIGNS_IN.test(key))) {
		return value;
	}
	return `${url.protocol}//${url.host}${url.pathname}?${HIDDEN}`;
}

// Stands in for the token while an address is read: HIDDEN has spaces, and a
// value with a space is not an address. Lower case, so a host name keeps it.
const TOKEN_MARK = 'zz-corsair-hidden-token-zz';

/**
 * The tokens as they can appear in text: as they are, and encoded for an
 * address. Longest first, since one can be part of another.
 */
const formsOf = (tokens: readonly string[]) =>
	[...new Set(tokens.flatMap((t) => [t, encodeURIComponent(t)]))]
		.filter(Boolean)
		.sort((a, b) => b.length - a.length);

const markToken = (value: string, tokens: readonly string[]) =>
	formsOf(tokens).reduce((v, form) => v.replaceAll(form, TOKEN_MARK), value);

const withoutToken = (
	value: string,
	tokens: readonly string[],
	isWebhook = false,
) =>
	cleanAddress(markToken(value, tokens), isWebhook).replaceAll(
		TOKEN_MARK,
		HIDDEN,
	);

/** What says which credential it is, inside an object named like one. */
const DESCRIBES =
	/(?:id|name|type)$|^(?:(?:created|updated|expires|rotated|revoked|(?:last)?used)(?:at|by|on)?|title|label|kind|description|status|state|scopes?|provider|environment)$/;

const plain = (name: string) => name.toLowerCase().replace(/[-_\s]/g, '');

/**
 * The value without credentials: this connection's own token wherever it
 * appears, the value of a field named like a credential, a whole value shaped
 * like a known key, and an address that signs someone in. In an object or a list
 * named like a credential (`secrets: [{ name, value }]`) every text goes but the
 * ones that say which it is. Longer text stays as it is: a note is the user's
 * own, and is often written back after an edit.
 */
// unknown: whatever JSON the tool answered; each kind is handled below.
export function withoutSecrets(
	value: unknown,
	tokens: readonly string[],
	name = '',
	/** Inside something named like a credential. */
	within = false,
): unknown {
	const field = plain(name);
	if (typeof value === 'string') {
		if (
			value &&
			(CREDENTIAL_NAME.test(field) ||
				KNOWN_KEY.test(value) ||
				(within && !DESCRIBES.test(field)))
		) {
			return HIDDEN;
		}
		return withoutToken(value, tokens, WEBHOOK_ADDRESS.test(field));
	}
	// A PIN can be a number. A port or a lifetime beside a secret stays.
	if (typeof value === 'number') {
		return CREDENTIAL_NAME.test(field) ||
			(within && /^(?:value|code|pin|key)$/.test(field))
			? HIDDEN
			: value;
	}
	if (typeof value !== 'object' || value === null) return value;
	// `api_keys: ["…"]` holds what `api_key` would.
	const one = name.replace(/s$/i, '');
	const inside = within || CREDENTIAL_NAME.test(plain(one));
	if (Array.isArray(value)) {
		return value.map((item) => withoutSecrets(item, tokens, one, inside));
	}
	const out: Record<string, unknown> = {};
	for (const [key, item] of Object.entries(value)) {
		// A record keyed by the token would give it away too. Two such keys stay two.
		const shown = withoutToken(key, tokens);
		let name = shown;
		for (let n = 2; Object.hasOwn(out, name); n++) name = `${shown} ${n}`;
		// defineProperty: a key named __proto__ would otherwise set the prototype.
		Object.defineProperty(out, name, {
			value: withoutSecrets(item, tokens, key, inside),
			enumerable: true,
			configurable: true,
			writable: true,
		});
	}
	return out;
}

const FAILED_WORDS =
	/^(?:false|0|null|undefined|fail(?:ed|ure)?|error|not ok)\b[.!]?$|^error:/i;
const ERROR_FIELDS = new Set([
	'error',
	'errors',
	'status',
	'statuscode',
	'code',
	'message',
	'success',
	'ok',
	'details',
	'requestid',
]);

/**
 * What a reply says went wrong although the server didn't mark it an error:
 * `{"success": false}`, a body that is only an error, or a bare `false` where a
 * change should have been confirmed. An empty reply is not a failure.
 */
export function hiddenFailure(
	{ data, text: words }: McpToolOutput,
	readOnly: boolean,
): string | undefined {
	if (isRecord(data)) {
		const says = JSON.stringify(data);
		if (data.success === false || data.ok === false) return says;
		const keys = Object.keys(data);
		if (
			(data.error || data.errors) &&
			!(
				Array.isArray(data.errors) &&
				data.errors.length === 0 &&
				!data.error
			) &&
			keys.every((key) => ERROR_FIELDS.has(key.toLowerCase().replace('_', '')))
		)
			return says;
	}
	if (readOnly || data !== undefined) return undefined;
	return words !== undefined && FAILED_WORDS.test(words.trim())
		? words
		: undefined;
}

/** The words of a result's text blocks, for reading an error's kind. */
export function textOf(content: readonly McpContentBlock[]): string {
	return content
		.map((block) => (block.type === 'text' ? (text(block.text) ?? '') : ''))
		.filter(Boolean)
		.join('\n');
}

/**
 * A file's bytes as the app sent them, which is why nothing else in one is
 * looked for: only this connection's token is blanked, at the same length.
 */
function fileFrom(
	base64: unknown,
	mimeType: unknown,
	tokens: readonly string[],
	uri?: unknown,
): FileOutput | undefined {
	const data = text(base64);
	if (data === undefined) return undefined;
	const bytes = Buffer.from(data, 'base64');
	for (const form of formsOf(tokens)) {
		const secret = Buffer.from(form);
		for (
			let at = bytes.indexOf(secret);
			at >= 0;
			at = bytes.indexOf(secret, at + secret.length)
		) {
			bytes.fill('*', at, at + secret.length);
		}
	}
	const filename = text(uri)?.split(/[?#]/)[0]?.split('/').pop();
	const type = text(mimeType);
	return toFileOutput(
		new Uint8Array(bytes),
		type && markToken(type, tokens) === type ? type : undefined,
		filename ? { filename: withoutToken(filename, tokens) } : {},
	);
}

/**
 * A CallToolResult as an operation's result: JSON as `data`, the rest as `text`,
 * bytes as files. `_meta` and notes for a screen are left out.
 */
export function readReply(
	result: { content?: unknown; structuredContent?: unknown },
	/** The connection's tokens, which no reply may carry. */
	tokens: readonly string[],
): McpToolOutput {
	const blocks = Array.isArray(result.content)
		? result.content.filter(isRecord)
		: [];
	const json: unknown[] = [];
	const words: string[] = [];
	const files: FileOutput[] = [];
	const links: NonNullable<McpToolOutput['links']> = [];
	const addText = (value: string | undefined) => {
		if (!value) return;
		const parsed = parseJson(value);
		if (parsed === undefined) words.push(value);
		else json.push(parsed);
	};
	for (const block of blocks) {
		if (block.type === 'text') addText(text(block.text));
		else if (block.type === 'image' || block.type === 'audio') {
			const file = fileFrom(block.data, block.mimeType, tokens);
			if (file) files.push(file);
		} else if (block.type === 'resource' && isRecord(block.resource)) {
			const { resource } = block;
			const file = fileFrom(
				resource.blob,
				resource.mimeType,
				tokens,
				resource.uri,
			);
			if (file) files.push(file);
			else addText(text(resource.text));
		} else if (block.type === 'resource_link' && text(block.uri)) {
			const contentType = text(block.mimeType);
			const name = text(block.name);
			links.push({
				uri: text(block.uri)!,
				...(name ? { name } : {}),
				...(contentType ? { contentType } : {}),
			});
		}
	}
	// A server that sends structured content repeats it as JSON text.
	const data = result.structuredContent ?? (json.length > 1 ? json : json[0]);
	const out: McpToolOutput = {
		...(data === undefined ? {} : { data }),
		...(words.length ? { text: words.join('\n') } : {}),
		...(links.length ? { links } : {}),
	};
	// Not `out` as a whole: its own keys are ours, not the app's field names.
	const clean = Object.fromEntries(
		Object.entries(out).map(([key, value]) => [
			key,
			withoutSecrets(value, tokens),
		]),
	) as McpToolOutput;
	return {
		...clean,
		...(files.length ? { files } : {}),
	};
}
