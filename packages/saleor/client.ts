import type { FileInput } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import type { Document } from './documents';
import { documents } from './documents';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(graphql|dashboard(\/.*)?)$/, '')
	);
}

const caution = ' Check the outcome before retrying.';
const MISSING = 'there is no such record, or this app cannot see it';
const INVALID: [number, string] = [422, 'a value was not accepted'];

// Saleor answers most refusals with status 200, and says why in a sentence.
// https://github.com/saleor/saleor/blob/main/saleor/graphql/utils/__init__.py
const SENTENCES: [RegExp, [number, string]][] = [
	[/^Couldn't resolve to a node/, [404, MISSING]],
	[
		/^Invalid ID: |^Must receive an? \w+ id|^Invalid type/i,
		[422, 'an id belongs to another kind of record, or is not one of Saleor'],
	],
	[
		/exceeds the maximum cost|exceeds the `first` limit/,
		[422, 'the answer would be too large, so ask for fewer at a time'],
	],
	[
		/^(Cannot query field|Unknown (argument|type|field)|Field ".+" is not defined)|In field "\w+": Unknown field/,
		[
			422,
			'this server runs a Saleor version that does not know this operation, or one of the values given',
		],
	],
	[
		/^Received cursor is invalid/,
		[422, 'the value of after is not from this list'],
	],
	[/^Internal Server Error/i, [500, 'the server had a fault']],
];

// The body of a reply can be anything.
function refusal(errors: unknown, id: string) {
	const first = Object(Array.isArray(errors) ? errors[0] : undefined);
	const says = String(first.message ?? '');
	const { code } = Object(Object(first.extensions).exception);
	if (code === 'PermissionDenied') {
		// A token Saleor doesn't know makes the caller a visitor, who is refused like this.
		if (id === 'apps.getCurrent')
			return { status: 401, text: 'the access token was not accepted' };
		const needed = /permissions?: ([A-Z_]+(?:, [A-Z_]+)*)/.exec(says)?.[1];
		return {
			status: 403,
			text: `${needed ? `this needs one of the permissions ${needed}` : 'the permissions of this app do not allow this'}, or the token no longer works`,
		};
	}
	if (/^(InvalidToken|ExpiredSignature|Decode|InvalidSignature)/.test(code))
		return { status: 401, text: 'the access token was not accepted' };
	const [status, text] =
		SENTENCES.find(([words]) => words.test(says))?.[1] ?? INVALID;
	// Such as: Variable "$input" got invalid value … In field "price": Expected type …
	const fields = [...says.matchAll(/In field "(\w+)"/g)].map(
		([, name]) => name!,
	);
	return { status, text, fields };
}

// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { errors } = Object(body);
	if (status !== 400 || !Array.isArray(errors)) return {};
	const { text, fields } = refusal(errors, id);
	return { text, fields };
}

/** Codes and names come from the reply, so one that touches the token is not repeated. */
const isPlain = (value: string, secret: string) =>
	/^[\w.[\]-]{1,96}$/.test(value) &&
	!secret.includes(value) &&
	!value.includes(secret);

function failed(
	id: Id,
	status: number,
	text: string,
	secret: string,
	// Parts of a reply; only plain words are repeated.
	codes: readonly unknown[] = [],
	fields: readonly unknown[] = [],
) {
	const plain = (values: readonly unknown[]) => [
		...new Set(
			values
				.filter((value) => typeof value === 'string')
				.filter((value) => isPlain(value, secret)),
		),
	];
	const named = plain(fields).slice(0, 12);
	const code = plain(codes).slice(0, 4).join(', ');
	return new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Saleor ${id} failed (${status}${code ? ` ${code}` : ''}): ${text}.` +
			(named.length ? ` Check ${named.join(', ')}.` : '') +
			(status >= 500 && routes[id].riskLevel !== 'read' ? caution : ''),
	);
}

// These hold JSON that someone saved. It stays as it is, whatever names it uses.
const SAVED = new Set(['cataloguePredicate', 'orderPredicate', 'description']);
const ADDRESSES = new Set(['targetUrl', 'appUrl', 'manifestUrl']);
const SECRET = /^(SECRET|SECRETMULTILINE|SECRET_MULTILINE|PASSWORD)$/;

/** `edges: [{ node }]` reads as `nodes`. Saved secrets, and addresses that can carry one, are marked. */
function tidy(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	const { type } = value as Loose;
	const isSecret = typeof type === 'string' && SECRET.test(type);
	return Object.fromEntries(
		Object.entries(value).map(([name, inner]) => {
			if (name === 'edges' && Array.isArray(inner))
				return ['nodes', inner.map((edge) => tidy(Object(edge).node))];
			// GraphQL asks for another name beside a name that can't be empty.
			if (name === 'translatedName') return ['name', inner];
			if (ADDRESSES.has(name)) return [name, hidden(inner)];
			if (name === 'customHeaders')
				return [name, inner && inner !== '{}' ? '[set]' : inner];
			if (name === 'value' && isSecret) return [name, inner && '[set]'];
			return [name, SAVED.has(name) ? inner : tidy(inner)];
		}),
	);
}

/** The path of an error in the tidied reply. */
function where(path: unknown, depth: number, list: boolean, secret: string) {
	if (!Array.isArray(path) || path.length <= depth) return;
	const parts = path
		.slice(depth)
		.flatMap((part, i, all) =>
			part === 'edges'
				? ['nodes']
				: part === 'node' && all[i - 2] === 'edges'
					? []
					: [part],
		);
	const text = [...(list ? ['items'] : []), ...parts].join('.');
	return /^[\w.]{1,200}$/.test(text) && !text.includes(secret)
		? text
		: undefined;
}

/** What Saleor says about the change itself, or about each of several. */
function changed(id: Id, value: Loose, secret: string): Loose {
	const { errors, ...rest } = value;
	// Every payload lists its errors here; the ones of a row are with the row.
	const own: Loose[] = Array.isArray(errors) ? errors.map(Object) : [];
	const rows: Loose[] = (
		Array.isArray(rest.results) ? rest.results : []
	).flatMap((row, i) => {
		const inside = Object(row).errors;
		return (Array.isArray(inside) ? inside : []).map((error) => {
			const { path, field, code } = Object(error);
			return {
				code,
				field: [i, path ?? field].filter((x) => x != null).join('.'),
			};
		});
	});
	const all = [...own, ...rows];
	// One of many can fail while the others are saved. Then the reply says which.
	if (all.length && !(Number(rest.count) > 0))
		throw failed(
			id,
			all.every(({ code }) => code === 'NOT_FOUND') ? 404 : 422,
			all.every(({ code }) => code === 'NOT_FOUND')
				? MISSING
				: // These two note the try, and a failed event, before they answer.
					['refunds.send', 'transactions.requestAction'].includes(id)
					? 'Saleor did not accept this. transactions.get can show a failed event for it'
					: 'Saleor did not accept this, and nothing was saved',
			secret,
			all.map(({ code }) => code),
			all.map(({ field }) => field),
		);
	return own.length ? value : rest;
}

/** What the reply holds for this operation, or the refusal in words. */
function result(id: Id, document: Document, reply: unknown, secret: string) {
	const { data, errors } = Object(reply);
	const outer = Object(data)[document.field];
	const value =
		document.inner && outer ? Object(outer)[document.inner.field] : outer;
	const refused = Array.isArray(errors) && errors.length > 0;
	if (value === null || value === undefined) {
		if (refused) {
			const { status, text, fields } = refusal(errors, id);
			throw failed(id, status, text, secret, [], fields);
		}
		if (value === null) throw failed(id, 404, MISSING, secret);
		throw new Error(
			`Saleor ${id}: the answer has an unexpected shape.${document.mutation ? caution : ''}`,
		);
	}
	const kept = document.mutation ? changed(id, Object(value), secret) : value;
	const tidied = tidy(kept);
	const list = Array.isArray(tidied);
	const plain = list
		? { items: tidied }
		: document.mutation && !Object.keys(Object(tidied)).length
			? { done: true }
			: tidied;
	// Parts this app may not see come back empty, with the reason beside them.
	const named = new Set<string>();
	let unnamed = 0;
	for (const error of refused ? errors : []) {
		const path = where(
			Object(error).path,
			document.inner ? 2 : 1,
			list,
			secret,
		);
		if (path && named.size < 50) named.add(path);
		else if (!path || !named.has(path)) unnamed++;
	}
	const unreadable = [
		...named,
		...(unnamed ? [`${unnamed} more that are not named here`] : []),
	];
	return unreadable.length ? { ...Object(plain), unreadable } : plain;
}

/** The document for the arguments that were given. */
export function write(document: Document, given: readonly string[]) {
	const pick = (types: Readonly<Record<string, string>> = {}) =>
		Object.entries(types).filter(([name]) => given.includes(name));
	const call = (field: string, names: [string, string][]) =>
		field +
		(names.length ? `(${names.map(([n]) => `${n}: $${n}`).join(', ')})` : '');
	const outer = pick(document.args);
	const inner = pick(document.inner?.args);
	const declared = new Map([
		...Object.entries(document.extra ?? {}),
		...outer,
		...inner,
	]);
	const head = [...declared].map(([name, type]) => `$${name}: ${type}`);
	const select = document.select ? ` { ${document.select} }` : '';
	const body = document.inner
		? ` { ${call(document.inner.field, inner)}${select} }`
		: select;
	return `${document.mutation ? 'mutation' : 'query'}${head.length ? `(${head.join(', ')})` : ''} { ${call(document.field, outer)}${body} }`;
}

// Small, so that it answers fast: the payout goes out right after it.
const granted: Document = {
	field: 'order',
	args: { id: 'ID' },
	select: 'id grantedRefunds{id amount{amount currency}}',
};

/** Saleor pays out the whole charge for a granted refund of 0, so the amount is looked up first. */
async function checkRefund(resolved: string, args: Loose) {
	const order = Object(
		await send(resolved, 'orders.get', { id: args.orderId }, granted),
	);
	// The small query above has no schema, so each value is looked at before it is used.
	const refunds: unknown[] = Array.isArray(order.grantedRefunds)
		? order.grantedRefunds
		: [];
	const refund = refunds
		.map(Object)
		.find((one) => one.id === args.grantedRefundId);
	const { key } = JSON.parse(resolved);
	if (!refund)
		throw failed(
			'refunds.send',
			404,
			'this order has no such refund, or this app cannot see it, which needs MANAGE_ORDERS',
			key,
		);
	const amount = Number(Object(refund.amount).amount);
	if (!(amount > 0))
		throw failed(
			'refunds.send',
			422,
			'the amount of this refund is 0, which Saleor would pay out as the whole charge',
			key,
		);
	return amount;
}

/** Saleor takes no amount with a payout, so a refund that grew after the check shows only here. */
// The reply has passed no schema yet.
function comparePayout(reply: unknown, checked: number) {
	const { events } = Object(Object(reply).transaction);
	const [asked] = (Array.isArray(events) ? events : [])
		.map(Object)
		.filter(({ type }) => type === 'REFUND_REQUEST')
		.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
	const amount = Number(Object(asked?.amount).amount);
	if (amount > checked)
		throw new Error(
			`Saleor refunds.send asked for ${amount}, but the refund said ${checked} right before: it was changed in between.${caution}`,
		);
}

// Arguments and answers are checked by the schemas of the operation.
export async function send(
	resolved: string,
	id: Id,
	given: Loose,
	document: Document = documents[id],
): Promise<unknown> {
	const { orderId, ...others } = given;
	const isRefund = id === 'refunds.send';
	const checked = isRefund ? await checkRefund(resolved, given) : 0;
	const args = isRefund ? others : given;
	const { baseUrl, key } = JSON.parse(resolved);
	if (/^(webhooks|plugins)\./.test(id)) {
		// Only these are shown with a mark. A name may hold any text.
		const { targetUrl, customHeaders, configuration } = Object(args.input);
		refuseHidden([
			targetUrl,
			customHeaders,
			// The input schema of this operation has checked the list.
			Object(configuration ?? []).map((item: unknown) => Object(item).value),
		]);
	}
	const variables: Loose = Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
	// Saleor refuses a list without a size.
	if ('first' in { ...document.args, ...document.inner?.args })
		variables.first ??= 20;
	const query = write(document, Object.keys(variables));
	const target = {
		base: server(baseUrl),
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	// Saleor lists what this app may not see beside what it may.
	const route: Route = { ...routes[id], mixed: true };
	const { file: name } = document;
	const nested = name !== 'file';
	const holder: Loose = nested ? Object(variables.input) : variables;
	const file = name && holder[name];
	const reply = file
		? // Files travel beside the request: https://github.com/jaydenseric/graphql-multipart-request-spec
			await run(
				id,
				{ ...route, body: 'multipart', files: ['upload'] },
				target,
				{
					operations: JSON.stringify({
						query,
						variables: nested
							? { ...variables, input: { ...holder, [name]: null } }
							: { ...variables, [name]: null },
					}),
					map: JSON.stringify({
						upload: [`variables.${nested ? 'input.' : ''}${name}`],
					}),
					// The input schema of this field is FileInputSchema.
					upload: file as FileInput,
				},
				problem,
			)
		: await run(
				id,
				{ ...route, body: 'json', whole: true },
				target,
				{ body: { query, variables } },
				problem,
			);
	const answer = result(id, document, reply, key);
	if (isRefund) comparePayout(answer, checked);
	return answer;
}
