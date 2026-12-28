import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MAX_REPLY = 32 * 1024 * 1024;

export function retryAfter(headers: Headers) {
	const value = headers.get('retry-after');
	if (!value) return;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Only a short fixed code goes into an error. Messages can repeat customer data.
function shortCode(value: Unchecked, token: string) {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value)) &&
		!String(value).includes(token)
		? ' (' + value + ')'
		: '';
}
const lacksScope = (text: string, headers: Headers) =>
	/insufficient[ _]?(scope|permission|privilege)/i.test(
		text.slice(0, 2000) + ' ' + headers.get('www-authenticate'),
	);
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

// Which fields were refused. Their names come from the reference. The messages
// beside them can repeat customer data, so they stay out.
function refusedFields(value: Unchecked, key: string) {
	if (!value || typeof value !== 'object') return '';
	// {"Errors":[{"Field":"AccountId"}]}, and {"errors":[{"field":"EventTypeId"}]} for conversions.
	const listed =
		'Errors' in value ? value.Errors : 'errors' in value ? value.errors : null;
	if (Array.isArray(listed)) {
		const fields = listed
			.map((error) => error?.Field ?? error?.field)
			.filter(
				(name) =>
					typeof name === 'string' &&
					/^[\w.]{1,80}$/.test(name) &&
					!name.includes(key),
			);
		return fields.length ? '. Fields: ' + fields.slice(0, 8).join(', ') : '';
	}
	const inner = 'error' in value ? value.error : undefined;
	const all: Record<string, Unchecked> = {
		...value,
		...(inner && typeof inner === 'object' ? inner : {}),
	};
	const names = ['field_errors', 'fields', 'validation_result', 'errors']
		.map((name) => all[name])
		.filter(
			(group) => group && typeof group === 'object' && !Array.isArray(group),
		)
		// The filter above leaves objects only, which TypeScript can't carry over.
		.flatMap((group) => Object.keys(group as object))
		.filter((name) => /^[\w.]{1,80}$/.test(name) && !name.includes(key));
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false, isJob = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	// A job that failed is a record with an Id. Everywhere else ERROR is a refusal.
	if (
		'Status' in value &&
		String(value.Status).toUpperCase() === 'ERROR' &&
		!(isJob && 'Id' in value)
	)
		return true;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
/** The field that says so in the documented answer, and its value. '' is the answer itself. */
function says(value: Unchecked, wanted: Readonly<Record<string, string>>) {
	return Object.entries(wanted).some(([path, word]) => {
		let found = value;
		for (const name of path ? path.split('.') : [])
			found =
				found && typeof found === 'object'
					? Reflect.get(found, name)
					: undefined;
		return (
			typeof found !== 'object' &&
			word.split('|').includes(String(found).toLowerCase())
		);
	});
}
// Whether there is anything in it beside the words for how it went. 0 as an ID, an
// empty record and {"message":"Not saved"} show nothing.
const shows = (value: Unchecked, isId = false): boolean =>
	value && typeof value === 'object'
		? Object.entries(value).some(
				([name, item]) => !REFUSAL.includes(name) && shows(item),
			)
		: Boolean(value === 0 ? !isId : value) && !(isId && value === '0');
// Finds a value by a path such as data.id.
const at = (value: Unchecked, path: string): Unchecked =>
	path
		.split('.')
		.reduce<Unchecked>(
			(node, name) =>
				node && typeof node === 'object' ? Reflect.get(node, name) : undefined,
			value,
		);
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route): boolean {
	if (Array.isArray(value))
		return (
			!route.empty &&
			(value.length > 0 || Boolean(route.mayBeEmpty)) &&
			value.every((row) => saysDone(row, route))
		);
	if (route.says && says(value, route.says)) return true;
	if (route.says && !route.tells) return false;
	if (value === null || typeof value !== 'object')
		return !route.empty || value === null || value === true;
	if (route.empty || !Object.keys(value).length)
		return (
			Object.values(value).every((item) => item === null) &&
			Boolean(route.empty || route.mayBeEmpty)
		);
	return (
		!route.tells ||
		route.tells.some((path) =>
			shows(at(value, path), /(^|[._])(id|uuid)$|[a-z]I[dD]$/i.test(path)),
		)
	);
}
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

function toFields(fields: Unchecked) {
	const form = new URLSearchParams();
	// The body of these routes is an object, checked by its schema.
	for (const [name, value] of Object.entries((fields ?? {}) as object))
		if (value !== undefined)
			form.append(name, Array.isArray(value) ? value.join(',') : String(value));
	return form.toString();
}
const MAX_UPLOAD = 25 * 1024 * 1024;
const hasFile = (body: Unchecked, files: readonly string[]) =>
	files.some((name) => body && typeof body === 'object' && name in body);
/** A form with files in it. Links are read before the vendor is called. */
async function toMultipart(fields: Unchecked, files: readonly string[]) {
	const form = new FormData();
	// The body of these routes is an object, checked by its schema.
	for (const [name, value] of Object.entries((fields ?? {}) as object)) {
		if (value === undefined) continue;
		if (files.includes(name)) {
			const { file, filename } = await resolveFileInput(value, {
				maxBytes: MAX_UPLOAD,
				httpsOnly: true,
			});
			form.append(name, file, filename);
		} else form.append(name, String(value));
	}
	return form;
}
/** The name the vendor gives the file, or one of ours. */
const nameOf = (headers: Headers, fallback?: string) =>
	/filename\*?=(?:UTF-8'')?"?([^";\r\n]+)/i.exec(
		headers.get('content-disposition') ?? '',
	)?.[1] ?? fallback;
export type Account = {
	sid: string;
	token: string;
	type: 'brand' | 'partner' | 'agency';
};
const FOLDER = {
	brand: 'Advertisers',
	partner: 'Mediapartners',
	agency: 'Agencies',
};
// The version of each API that the reference describes. Without it impact.com takes
// the one in the settings of the account, which can be years old.
const VERSION = { brand: '14', partner: '16', agency: '3' };
/** Where the calls of an account go. An agency reaches a brand through its own path. */
function place(id: string, route: Route, account: Account, brand: Unchecked) {
	const own = '/' + FOLDER[account.type] + '/' + account.sid;
	const through = account.type === 'agency' && brand !== undefined;
	const works =
		route.side === 'any' ||
		(route.side === 'brand' ? through : false) ||
		(route.side === account.type && !through);
	if (!works)
		throw new Error(
			'impact.com ' +
				id +
				(route.side === 'brand' && account.type === 'agency'
					? ' needs BrandId for an agency account. agencyBrands.list has the IDs.'
					: ' works for a ' +
						route.side +
						' account, and the connected one is of the type ' +
						account.type +
						'.'),
		);
	if (brand !== undefined && !through)
		throw new Error(
			'impact.com ' + id + ': BrandId is only for an agency account.',
		);
	return {
		path: through
			? own + '/Advertisers/' + encodeURIComponent(String(brand))
			: own,
		version: through ? undefined : VERSION[account.type],
	};
}
/** impact.com numbers the lines of an order: ItemSku1, ItemPrice1, ItemSku2. */
function flat(body: Unchecked, { items, custom }: Route): Fields {
	// The schema of these routes gives the body this shape.
	const fields = { ...(body as Fields) };
	const lines = items ? (fields[items] as Fields[] | undefined) : undefined;
	const own = custom ? (fields[custom] as Fields | undefined) : undefined;
	if (items) delete fields[items];
	if (custom) delete fields[custom];
	for (const [index, line] of (lines ?? []).entries())
		for (const [name, value] of Object.entries(line))
			fields['Item' + name + (index + 1)] = value;
	return { ...fields, ...own };
}
// The address that signs in as a brand, and FTP addresses with their login, never
// leave the plugin.
const HIDDEN = /^(RestAccountURL|FTPLocations)$/i;
// Tax IDs and bank accounts come back as their last 4 characters.
const PRIVATE = [
	...['EinSsnForeignTaxId', 'TaxId', 'BeneficiaryTaxPayerId'],
	...['BankAccountNumber', 'IndirectTaxNumber', 'IndirectTax.Number'],
];
function shortened(value: Unchecked, within = ''): Unchecked {
	if (Array.isArray(value)) return value.map((item) => shortened(item, within));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !HIDDEN.test(name))
			.map(([name, item]) => [
				name,
				(PRIVATE.includes(name) || PRIVATE.includes(within + '.' + name)) &&
				item &&
				typeof item !== 'object'
					? '***' + (String(item).length > 6 ? String(item).slice(-4) : '')
					: shortened(item, name),
			]),
	);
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

export async function send(
	account: Account,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	const { token } = account;
	const { path, version } = place(id, route, account, args.BrandId);
	const url = new URL(
		(route.host ?? 'https://api.impact.com') +
			route.path
				.replace('/:' + route.side, path)
				.replace(/\{(\w+)\}/g, (_, n: string) =>
					encodeURIComponent(String(args[n])),
				),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (field === route.spread) {
			for (const [key, item] of Object.entries(value as object))
				url.searchParams.append(key, String(item));
			continue;
		}
		if (route.quoted?.includes(field)) {
			url.searchParams.set(name, '"' + String(value) + '"');
			continue;
		}
		if (route.json?.includes(field))
			url.searchParams.set(name, JSON.stringify(value));
		else if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv' || route.csv?.includes(field))
			url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	const headers = new Headers({
		Authorization:
			'Basic ' + Buffer.from(account.sid + ':' + token).toString('base64'),
		...(version ? { 'IR-Version': version } : {}),
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Impact/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else if (
		route.files &&
		(!route.urlencoded || hasFile(args.body, route.files))
	)
		body = await toMultipart(args.body, route.files);
	else if (route.urlencoded) {
		body = toFields(
			route.items || route.custom ? flat(args.body, route) : args.body,
		);
		headers.set('Content-Type', 'application/x-www-form-urlencoded');
	} else {
		const content = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		if (content !== undefined && route.method !== 'GET')
			body = JSON.stringify(content);
		if (route.method !== 'GET') headers.set('Content-Type', 'application/json');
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
			signal: AbortSignal.timeout(route.timeout ?? 60_000),
		});
	} catch {
		throw new Error('impact.com ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('impact.com ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'impact.com ' +
					id +
					' reply is over 32 MB, which is more than this can read.' +
					(route.query.includes('PageSize')
						? ' Ask for fewer with PageSize or a shorter time.'
						: '') +
					warning,
			);
		bytes = Buffer.alloc(0);
	}
	if (route.binary && response.status === 202)
		throw new Error(
			'impact.com ' +
				id +
				': the job is not finished yet. Call jobs.get until it is COMPLETED.',
		);
	const text = route.binary && response.ok ? '' : bytes.toString('utf8');
	let value: Unchecked = null;
	let malformed = false;
	try {
		if (route.binary && response.ok) {
			if (!bytes.length) throw new Error('empty');
			value = toFileOutput(
				bytes,
				response.headers.get('content-type')?.split(';')[0]?.trim() ||
					'application/octet-stream',
				{
					filename: nameOf(response.headers, route.filename),
					maxBytes: MAX_REPLY,
				},
			);
		} else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused =
		response.ok && saysNo(value, route.empty, id.startsWith('jobs.'));
	if (!response.ok || refused) {
		const status = refused
			? innerStatus(value)
			: // A missing scope is a permission. A new token would not help.
				response.status === 401 && lacksScope(text, response.headers)
				? 403
				: response.status;
		const message =
			((status === 429 && route.daily
				? 'Rate limited. This has a daily limit too, so it may only work again tomorrow'
				: reasons[status]) ??
				(status >= 500 ? 'Service unavailable' : 'Request refused')) +
			shortCode(errorCode(value), token) +
			refusedFields(value, token) +
			'.' +
			(status >= 500 || status === 408 ? warning : '');
		throw new ApiError(
			{ method: route.method, url: id },
			// Callers that read the body get this sentence too, never the vendor's text.
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { message },
			},
			'impact.com ' + id + ' failed with ' + status + '. ' + message,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'impact.com ' + id + ' returned an unreadable reply.'
				: 'impact.com accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'impact.com answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.binary) return value;

	return shortened(value);
}

export const sendAuthorized = (ctx: { key: string }, id: Id, args: Fields) =>
	// Made by the key builder in index.ts.
	send(JSON.parse(ctx.key) as Account, id, args, routes[id]);
