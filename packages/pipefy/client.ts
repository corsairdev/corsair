import { createHash } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import type { Document } from './documents';
import { documents } from './documents';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const caution = ' Check the outcome before retrying.';
const MISSING = 'there is no such record, or this account cannot see it';

// Pipefy answers most refusals with status 200 and a code. https://developers.pipefy.com/reference/status-and-error-handling
const REFUSALS: Record<string, [number, string]> = {
	UNAUTHORIZED: [401, 'the credentials were not accepted'],
	UNAUTHENTICATED: [401, 'the credentials were not accepted'],
	PERMISSION_DENIED: [
		403,
		'this service account may not do that, so check its role and that it was added to the pipe or database',
	],
	SANDBOX_BOUNDARY: [403, 'a sandbox pipe cannot reach outside its sandbox'],
	RESOURCE_NOT_FOUND: [404, MISSING],
	RECORD_NOT_FOUND: [404, MISSING],
	FEATURE_NOT_ALLOWED_BY_ORGANIZATION_PLAN: [
		402,
		'the plan of this organization does not include that',
	],
	FEATURE_BLOCKED: [403, 'this organization has that feature turned off'],
	LIMIT_RESOURCES_PER_ORGANIZATION: [
		402,
		'this organization reached the limit of its plan',
	],
	USAGE_LIMIT_EXCEEDED: [
		429,
		'a usage limit was reached, so wait and try later',
	],
	ANOTHER_IMPORTATION_ALREADY_RUNNING: [
		409,
		'another import is still running here',
	],
	NAME_NOT_UNIQUE: [409, 'that name is already used'],
	UNIQUE_RESOURCE_ALREADY_EXISTS: [409, 'it already exists'],
	NAME_TOO_LONG: [422, 'the name is too long'],
	BLANK_NAME: [422, 'the name is empty'],
	PHASE_TRANSITION_ERROR: [
		422,
		'the card cannot move there, so check the required fields of its phase and the moves that phase allows',
	],
	FIELD_EDITABLE_ONLY_ON_ITS_ORIGINAL_PHASE: [
		422,
		'that field can be edited only while the card is in the phase of the field',
	],
	INVALID_CONNECTED_FIELD: [
		422,
		'the connected card or record was not accepted',
	],
	missingRequiredInputObjectAttribute: [422, 'a required value is missing'],
};
// Some refusals come without a code, so known sentences pick our wording.
const SENTENCES: [RegExp, [number, string]][] = [
	[/could not be moved to phase/i, REFUSALS.PHASE_TRANSITION_ERROR!],
	[
		/query timeout/i,
		[504, 'the search took too long, so narrow it or ask for a smaller page'],
	],
	[
		/complexity|max depth/i,
		[422, 'the answer would be too large, so ask for fewer at a time'],
	],
	[/permission denied/i, REFUSALS.PERMISSION_DENIED!],
	[/not found|couldn't find/i, REFUSALS.RESOURCE_NOT_FOUND!],
	[
		/^record not saved|^validation failed|^invalid input/i,
		[422, 'a value was not accepted'],
	],
];

// The body of a reply can be anything.
function refusal(errors: unknown) {
	const first = Object(Array.isArray(errors) ? errors[0] : undefined);
	const { code, argumentName, problems } = Object(first.extensions);
	const [status, text] = REFUSALS[code] ??
		SENTENCES.find(([words]) => words.test(String(first.message)))?.[1] ?? [
			422,
			'a value was not accepted',
		];
	const fields = [
		argumentName,
		...(Array.isArray(problems) ? problems : []).map((problem) =>
			[Object(problem).path].flat().join('.'),
		),
	].filter(Boolean);
	return { status, text, code, fields };
}

// The body of a refusal can be anything.
function problem(_status: number, body: unknown): Problem {
	const { errors } = Object(body);
	const { code } = Object(Object(errors?.[0]).extensions);
	return code === undefined ? {} : refusal(errors);
}

/** Codes and names come from the reply, so one that touches a secret is not repeated. */
const isPlain = (value: string, secrets: readonly string[]) =>
	/^[\w.[\]-]{1,96}$/.test(value) &&
	!secrets.some(
		(secret) => secret && (secret.includes(value) || value.includes(secret)),
	);

function failed(
	id: string,
	status: number,
	text: string,
	// Any part of a reply; only plain words are repeated.
	code?: unknown,
	fields: readonly string[] = [],
	secrets: readonly string[] = [],
) {
	const plain = (value: unknown) => isPlain(String(value), secrets);
	const named = fields.filter(plain).slice(0, 12);
	const write = (routes[id as Id]?.riskLevel ?? 'read') !== 'read';
	return new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Pipefy ${id} failed (${status}${code && plain(code) ? ` ${code}` : ''}): ${text}.` +
			(named.length ? ` Check ${named.join(', ')}.` : '') +
			(write && status >= 500 ? caution : ''),
	);
}

type Grant = { token: string; until: number };
const grants = new Map<string, Promise<Grant>>();

async function exchange(clientId: string, key: string): Promise<Grant> {
	const response = await fetch('https://app.pipefy.com/oauth/token', {
		method: 'POST',
		headers: { Accept: 'application/json' },
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: key,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request, so it is not passed on.
		throw new Error('Pipefy sign-in: no answer from the server.');
	});
	if (!response.ok)
		throw [400, 401, 403].includes(response.status)
			? failed(
					'sign-in',
					401,
					'the credentials were not accepted, so check the Client ID and Client Secret of the service account',
				)
			: failed(
					'sign-in',
					response.status,
					response.status === 429
						? 'too many requests, so wait before you try again'
						: 'the server had a fault',
				);
	const { access_token, expires_in } = Object(
		await response.json().catch(() => undefined),
	);
	if (typeof access_token !== 'string' || !/^[!-~]+$/.test(access_token))
		throw new Error('Pipefy sign-in: the answer held no token.');
	const seconds = Number(expires_in);
	return {
		token: access_token,
		until:
			Date.now() + (seconds > 0 ? Math.min(seconds, 86_400) - 30 : 0) * 1000,
	};
}

/** One token per service account, shared by calls that arrive together. */
async function grant(clientId: string, key: string, refused?: string) {
	const id = createHash('sha256').update(`${clientId}\n${key}`).digest('hex');
	const held = grants.get(id);
	const known = await held?.catch(() => undefined);
	if (known && known.token !== refused && known.until > Date.now())
		return { token: known.token, held: true };
	const newer = grants.get(id);
	const pending = newer && newer !== held ? newer : exchange(clientId, key);
	if (grants.size >= 500 && !grants.has(id))
		grants.delete(grants.keys().next().value!);
	grants.set(id, pending);
	try {
		return { token: (await pending).token, held: false };
	} catch (error) {
		if (grants.get(id) === pending) grants.delete(id);
		throw error;
	}
}

// The operations whose argument types Pipefy does not name carry their values in the document.
function literal(value: unknown, bare = false): string {
	if (Array.isArray(value))
		return `[${value.map((v) => literal(v)).join(', ')}]`;
	if (value && typeof value === 'object') return `{${pairs(value as Loose)}}`;
	return bare ? String(value) : JSON.stringify(value);
}
const pairs = (values: Loose, bare: readonly string[] = []) =>
	Object.entries(values)
		.filter(([, value]) => value !== undefined)
		.map(([name, value]) => `${name}: ${literal(value, bare.includes(name))}`)
		.join(', ');

// These hold JSON that someone saved. It stays as it is, whatever names it uses.
const SAVED = new Set([
	'acceptedParameters',
	'actionsBlacklist',
	'eventsBlacklist',
	'expressions_structure',
	'filter',
	'filters',
	'metadata',
	'metrics',
	'options',
	'responseSchema',
	'simulationResult',
	'triggerEvents',
]);

/** `edges: [{ node }]` reads as `nodes`. */
function tidy(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) =>
			name === 'edges' && Array.isArray(inner)
				? ['nodes', inner.map((edge) => tidy(Object(edge).node))]
				: [name, SAVED.has(name) ? inner : tidy(inner)],
		),
	);
}

/** Webhooks and automations call addresses that can carry a token, as can their headers. */
function masked(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(masked);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			name === 'url'
				? hidden(inner)
				: name === 'headers' && inner
					? '[set]'
					: SAVED.has(name)
						? inner
						: masked(inner),
		]),
	);
}

/** The fields of a change that `masked` hides in a reply. */
function shown(value: unknown): unknown[] {
	if (!value || typeof value !== 'object') return [];
	return Object.entries(value).flatMap(([name, inner]) =>
		name === 'url' || name === 'headers'
			? [inner]
			: SAVED.has(name)
				? []
				: shown(inner),
	);
}

/** The path of an error in the tidied reply. */
function where(path: unknown, list: boolean, secrets: readonly string[]) {
	if (!Array.isArray(path)) return;
	const parts = path
		.slice(1)
		.flatMap((part, i, all) =>
			part === 'edges'
				? ['nodes']
				: part === 'node' && all[i - 2] === 'edges'
					? []
					: [part],
		);
	const text = [...(list ? ['items'] : []), ...parts].join('.');
	return parts.length &&
		/^[\w.]{1,200}$/.test(text) &&
		!secrets.some((secret) => secret && text.includes(secret))
		? text
		: undefined;
}

/** What the reply holds for this operation, or the refusal in words. */
function result(
	id: Id,
	document: Document,
	reply: unknown,
	secrets: readonly string[],
) {
	const { data, errors } = Object(reply);
	const value = Object(data)[document.field];
	const refused = Array.isArray(errors) && errors.length > 0;
	const shown = document.needs ? Object(value)[document.needs] : value;
	if (shown === null || shown === undefined) {
		if (refused) {
			const { status, text, code, fields } = refusal(errors);
			throw failed(id, status, text, code, fields, secrets);
		}
		if (value === null) throw failed(id, 404, MISSING);
		if (value === undefined)
			throw new Error(
				`Pipefy ${id}: the answer has an unexpected shape.${routes[id].riskLevel === 'read' ? '' : caution}`,
			);
	}
	const { success, emailSent, errors: listed, userErrors } = Object(value);
	const told = [listed, userErrors].filter(Array.isArray).flat();
	if (success === false || (emailSent === false && told.length))
		throw failed(
			id,
			422,
			told.length
				? 'Pipefy refused all or a part of this. Look at the record before you try again'
				: 'Pipefy answered that it did not do this',
			undefined,
			told.flatMap((error) => Object(error).field ?? []).map(String),
			secrets,
		);
	const tidied = /^(webhooks|automations)\./.test(id)
		? masked(tidy(value))
		: tidy(value);
	const plain = Array.isArray(tidied) ? { items: tidied } : tidied;
	// Parts this account may not see come back empty, with the reason beside them.
	const named = new Set<string>();
	let unnamed = 0;
	for (const error of refused ? errors : []) {
		const path = where(Object(error).path, Array.isArray(tidied), secrets);
		if (path && named.size < 50) named.add(path);
		else if (!path || !named.has(path)) unnamed++;
	}
	const unreadable = [
		...named,
		...(unnamed ? [`${unnamed} more that are not named here`] : []),
	];
	return unreadable.length ? { ...Object(plain), unreadable } : plain;
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { key, clientId } = JSON.parse(resolved);
	const document: Document = documents[id];
	if (/^(webhooks|automations)\./.test(id)) refuseHidden(...shown(args));
	const { file: input, ...rest } = args;
	const upload =
		id === 'files.upload'
			? // The input schema of this operation is FileInputSchema.
				await resolveFileInput(input as FileInput, {
					maxBytes: 100 * 1024 * 1024,
					httpsOnly: true,
				})
			: undefined;
	const values: Loose = upload
		? {
				...rest,
				fileName: upload.file.name,
				contentType: upload.file.type,
				contentLength: upload.bytes.byteLength,
			}
		: args;
	const numbered = Object.fromEntries(
		Object.entries(values).map(([name, value]) => [
			name,
			document.integers?.includes(name) && value !== undefined
				? Array.isArray(value)
					? value.map(Number)
					: Number(value)
				: value,
		]),
	);
	const written = document.inline ? pairs(values, document.inline) : '';
	const body = document.inline
		? { query: document.query.replace('$args', () => written) }
		: {
				query: document.query,
				variables: document.input ? { input: numbered } : numbered,
			};
	// Pipefy also refuses a token inside a reply with status 200, so both are read here.
	const ask = async (token: string) => {
		const secrets = [key, clientId, token];
		return result(
			id,
			document,
			await run(
				id,
				// Pipefy lists what this account may not see beside what it may.
				{ ...routes[id], body: 'json', whole: true, mixed: true },
				{
					base: 'https://api.pipefy.com',
					headers: { Authorization: `Bearer ${token}` },
					secrets,
				},
				{ body },
				problem,
			),
			secrets,
		);
	};
	const first = await grant(clientId, key);
	const value = await ask(first.token).catch(async (error) => {
		// A held token may have ended early. Status 401 means that nothing ran.
		if (!first.held || !(error instanceof ApiError) || error.status !== 401)
			throw error;
		return ask((await grant(clientId, key, first.token)).token);
	});
	if (!upload) return value;

	const { url, downloadUrl } = Object(value);
	const address = URL.canParse(url) ? new URL(url) : undefined;
	const path = /orgs\/.+$/.exec(address?.pathname ?? '')?.[0];
	// Only Pipefy's own storage may receive the file, and never with the token.
	if (
		!path ||
		address?.protocol !== 'https:' ||
		!/\.(amazonaws|pipefy)\.com$/.test(address.hostname)
	)
		throw new Error(
			'Pipefy files.upload: there was no address to send the file to.',
		);
	const sent = await fetch(address, {
		method: 'PUT',
		headers: { 'Content-Type': upload.file.type },
		body: upload.file,
		redirect: 'error',
		signal: AbortSignal.timeout(300_000),
	}).catch(() => undefined);
	if (!sent?.ok)
		throw new Error('Pipefy files.upload: the file did not arrive. Try again.');
	return { path: decodeURIComponent(path), downloadUrl };
}
