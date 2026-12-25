import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
/** The API key and the workspace it is for. */
export type Credential = { key: string; workspace: string };
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MAX_REPLY = 32 * 1024 * 1024;

export function retryAfter(headers: Headers, status: number) {
	const value = headers.get('retry-after');
	// SmartSuite asks for 30 seconds, and doesn't always say so in the header.
	if (!value) return status === 429 ? 30_000 : undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Only a short fixed code goes into an error. Messages can repeat customer data.
function shortCode(value: Unchecked, key: string) {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value)) &&
		!String(value).includes(key)
		? ' (' + value + ')'
		: '';
}
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The account or its granted access does not allow this',
	404: 'Not found',
	409: 'Conflicts with the current record',
	422: 'Check the supplied values',
	429: 'Rate limit reached',
};

// The error body is untrusted JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object') return;
	if ('error' in value) {
		if (value.error && typeof value.error === 'object')
			return 'code' in value.error ? value.error.code : undefined;
		return value.error;
	}
	return 'code' in value ? value.code : undefined;
}

// Which fields were refused: {"page_size":["\"5\" is not a valid choice."]}. The
// sentences can repeat customer data, so only the names are shown.
function refusedFields(value: Unchecked) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return '';
	const names = Object.entries(value)
		.filter(([name, text]) => Array.isArray(text) && /^\w{1,80}$/.test(name))
		.map(([name]) => name);
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// A 200 with nothing but an error in it is a refusal. Any other key makes it a
// record, whose own fields can have any name.
function saysNo(value: Unchecked) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	const entries = Object.entries(value);
	return (
		entries.length > 0 &&
		entries.every(([name]) =>
			['err', 'error', 'detail', 'success'].includes(name),
		) &&
		entries.some(([name, item]) =>
			name === 'success' ? item === false : Boolean(item),
		)
	);
}
// SmartSuite answers a wrong workspace ID with 400 and this sentence.
const badWorkspace = (status: number, text: string) =>
	status === 400 &&
	/^"?Account ID .{0,60}(is not valid|is not specified)/.test(text);

// What a change with nothing to report may answer: nothing, true, or a record that
// shows no failure. Anything else is not taken for success.
function isDone(value: Unchecked) {
	if (value === null || value === true) return true;
	if (typeof value !== 'object' || Array.isArray(value)) return false;
	return !['status', 'state', 'result', 'ok', 'success'].some((name) => {
		const said: Unchecked = Reflect.get(value, name);
		return (
			said === false ||
			Number(said) >= 400 ||
			/^false$|err|fail|denied|refus|reject|invalid/i.test(String(said))
		);
	});
}
async function readBody(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > MAX_REPLY) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

// Adds what SmartSuite wants in a body and nobody should have to fill in.
function complete(id: string, args: Fields, workspace: string): Unchecked {
	// The schema of each operation made these objects.
	const body = args.body as Fields | undefined;
	switch (id) {
		case 'solutions.duplicate':
		case 'solutions.copyToWorkspace':
			return { from_workspace: workspace, to_workspace: workspace, ...body };
		case 'fields.create':
			return {
				field: { is_new: true, ...(body?.field as Fields) },
				field_position: { prev_sibling_slug: null },
			};
		case 'fields.createMany':
			return {
				...body,
				fields: (body?.fields as Fields[]).map((field) => ({
					is_new: true,
					...field,
				})),
			};
		case 'files.attach':
			return { [String(args.field)]: args.urls, id: args.recordId };
		case 'teams.create':
			return {
				id: null,
				type: '2',
				status: { value: '1', updated_on: null },
				first_created: null,
				last_updated: null,
				comments_count: 0,
				followed_by: [],
				...body,
				color: [{ value: body?.color, name: '' }],
			};
		case 'webhooks.create':
		case 'webhooks.update': {
			const webhook = body?.webhook as Fields;
			const locator = { account_id: workspace, ...(webhook.locator as Fields) };
			return { webhook: { ...webhook, locator } };
		}
		default:
			return body;
	}
}
export async function send(
	credential: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	// Made by the key builder in index.ts.
	const { key, workspace } = JSON.parse(credential) as Credential;
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('smartsuite', 'api_key');
	const url = new URL(
		(route.host ?? 'https://app.smartsuite.com/api/v1') +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (route.json?.includes(field)) {
			url.searchParams.set(name, JSON.stringify(value));
			continue;
		}
		if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv') url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	// The address of the next page of comments. Its schema allows no other place.
	if (typeof args.next === 'string') url.search = new URL(args.next).search;
	const headers = new Headers({
		Authorization: 'Token ' + key,
		'ACCOUNT-ID': workspace,
		Accept: route.accept ?? 'application/json',
		'User-Agent': 'Corsair-Smartsuite/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	args = { ...args, body: complete(id, args, workspace) };
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else {
		const content = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		if (content !== undefined) {
			body = JSON.stringify(content);
			headers.set('Content-Type', 'application/json');
		}
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		throw new Error('SmartSuite ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('SmartSuite ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'SmartSuite ' +
					id +
					' reply is over 32 MB, which is more than this can read.' +
					warning,
			);
		bytes = Buffer.alloc(0);
	}
	const text = route.binary && response.ok ? '' : bytes.toString('utf8');
	let value: Unchecked = null;
	let malformed = false;
	try {
		if (route.binary && response.ok) value = bytes;
		else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused = response.ok && saysNo(value);
	if (!response.ok || refused) {
		const status = refused
			? 400
			: badWorkspace(response.status, text)
				? 401
				: response.status;
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'SmartSuite ' +
				id +
				' failed with ' +
				status +
				'. ' +
				((badWorkspace(response.status, text)
					? 'Check the workspace ID'
					: undefined) ??
					reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				refusedFields(value) +
				'.' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response.headers, response.status) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'SmartSuite ' + id + ' returned an unreadable reply.'
				: 'SmartSuite accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) {
		if (!isDone(value))
			throw new Error(
				'SmartSuite accepted ' +
					id +
					', but its reply was unexpected.' +
					warning,
			);
		return null;
	}
	return withoutShareSecrets(id, value);
}

// The password and the key of a public link let anyone in, so they stay here.
function withoutShareSecrets(id: string, value: Unchecked) {
	if (id.startsWith('webhooks.')) hideAddresses(value);
	if (!/^(solutions|views\.create)/.test(id)) return value;
	for (const item of Array.isArray(value) ? value : [value])
		if (item && typeof item === 'object') {
			Reflect.deleteProperty(item, 'sharing_password');
			// A new public view returns its key once.
			if (id !== 'views.createShared')
				Reflect.deleteProperty(item, 'sharing_hash');
		}
	return value;
}

// Members and teams are tables too. A record change there would decide who gets in,
// and an approval wouldn't show it. So these look at the table first. Only a table seen to be another one is kept.
const CHANGES: readonly string[] = [
	'records.create',
	'records.createMany',
	'records.update',
	'records.updateMany',
	'records.replace',
	'records.replaceMany',
	'records.delete',
	'records.deleteMany',
	'records.restore',
	'files.attach',
];
const ordinary = new Set<string>();
async function refuseSystemTable(credential: string, id: Id, args: Fields) {
	const { workspace } = JSON.parse(credential) as Credential;
	const table = workspace + ' ' + args.tableId;
	if (ordinary.has(table)) return;
	const found = await send(
		credential,
		'tables.get',
		{ tableId: args.tableId, fields: ['id', 'slug'] },
		{
			method: 'GET',
			path: '/applications/{tableId}/',
			query: ['fields'],
			riskLevel: 'read',
			description: '',
		},
	);
	const slug: Unchecked =
		found && typeof found === 'object' && 'slug' in found
			? found.slug
			: undefined;
	if (typeof slug !== 'string' || !slug)
		throw new Error(
			'SmartSuite ' +
				id +
				' could not check which table this is. Nothing was changed.',
		);
	if (/^(members|teams)$/i.test(slug))
		throw new Error(
			'SmartSuite ' +
				id +
				' does not write to the table of ' +
				slug.toLowerCase() +
				', because it decides who gets in. Use members.update or teams.create, or SmartSuite itself. Nothing was changed.',
		);
	if (ordinary.size >= 1000) ordinary.clear();
	ordinary.add(table);
}
export async function sendAuthorized(
	ctx: { key: string },
	id: Id,
	args: Fields,
): Promise<Unchecked> {
	if (CHANGES.includes(id)) await refuseSystemTable(ctx.key, id, args);
	return send(ctx.key, id, args, routes[id]);
}

// The login, the path and the query of a saved address can hold a key, so replies
// show only its host. Every input refuses that form.
function hideAddress(record: object, field: string) {
	const address: Unchecked = Reflect.get(record, field);
	if (typeof address !== 'string' || !address) return;
	const url = URL.canParse(address) ? new URL(address) : undefined;
	Reflect.set(
		record,
		field,
		(url?.host ? url.protocol + '//' + url.host : '') + '/***',
	);
}
// Every webhook in a reply, wherever it sits.
function hideAddresses(value: Unchecked) {
	if (Array.isArray(value)) value.forEach(hideAddresses);
	else if (value && typeof value === 'object')
		for (const [name, item] of Object.entries(value))
			if (name === 'enabled' && item && typeof item === 'object')
				hideAddress(item, 'url');
			else if (['webhooks', 'webhook', 'notification_status'].includes(name))
				hideAddresses(item);
}
