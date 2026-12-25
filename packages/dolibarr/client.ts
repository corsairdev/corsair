import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { server } from './address';
import { routes } from './endpoints/routes';
import type { Listed } from './fields';
import type { Condition } from './filter';
import { column, conditions } from './filter';
import type { Loose } from './records';
import { dayOf, SORTS, tidy, timeOf, wanted, wire } from './records';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
/** One request to a server, signed in. The reply is checked by the operation's schema later. */
type Ask = (id: Id, route: Route, args: Loose) => Promise<unknown>;

/** What Dolibarr says in the text of an error, in our words. */
const REASONS: readonly [RegExp, string][] = [
	[
		/already ?exists|already linked|duplicate/i,
		'there is one with this reference, name or link already',
	],
	[/start date is (?:greater|after|larger)/i, 'the start is after the end'],
	[
		/not? in draft|must be in draft|only a draft|NotAllowedByObjectStatus/i,
		'the record is no draft any more',
	],
	[
		/only a validated|only canceled/i,
		'the state of the record does not allow this',
	],
	[
		/payment higher|higher than remain/i,
		'the payment is higher than what is left to pay',
	],
	[
		/not enough stock|StockIsNotEnough|StockForProduct/i,
		'there is not enough stock',
	],
	[
		/not eligible for invoicing/i,
		'only a validated order that is not billed yet can be invoiced',
	],
	[
		/not yet supported by API/i,
		'there is no such record, or this part of Dolibarr is switched off on the server',
	],
	[
		/not enabled by setup|is not enabled/i,
		'this part of Dolibarr is switched off on the server',
	],
	[/when validating parameter sqlfilters/i, 'the filter was not accepted'],
	[
		/foreign key constraint/i,
		'an id points to nothing, or another record still uses this one',
	],
];

/** Dolibarr answers an empty list of these with 404. */
const NONE = /no (?:\w+ )*third parties found|does not return any document/i;

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { message } = Object(Object(body).error);
	const said = typeof message === 'string' ? message : '';
	const field =
		/`(\w+)` is required|(\w+) field missing|(\w+) is mandatory/i.exec(said);
	return {
		text:
			REASONS.find(([sign]) => sign.test(said))?.[1] ??
			(status === 404 && said === 'Not Found'
				? 'this server does not have this. The module may be switched off, or the version is too old'
				: status === 403
					? 'the user of this key may not do this, or this part of Dolibarr is switched off'
					: status === 500
						? 'Dolibarr did not do it. A value may be wrong, or the state of the record does not allow it'
						: undefined),
		// Such as ErrorRefAlreadyExists.
		code: /\bError[A-Z][A-Za-z]{3,60}\b/.exec(said)?.[0],
		fields: field && [field[1] ?? field[2] ?? field[3]],
	};
}

function refusal(id: Id, status: number, words: string) {
	return new ApiError(
		{ method: routes[id].method, url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Dolibarr ${id} failed (${status}): ${words}.`,
	);
}
const missing = (id: Id) =>
	refusal(id, 404, 'there is no such record here. Nothing was changed');
const unchanged = (id: Id) =>
	refusal(
		id,
		409,
		'Dolibarr changed nothing. The state of the record may not allow it, such as when it is no draft any more, or it may end before it starts',
	);

const EMPTY = Symbol('empty list');
const SAME = Symbol('nothing to do');

function connect(resolved: string): Ask {
	const { baseUrl, key } = JSON.parse(resolved);
	const base = `${server(baseUrl)}/api/index.php`;
	return async (id, route, args) => {
		let none = false;
		try {
			return await run(
				id,
				route,
				{ base, headers: { DOLAPIKEY: key }, secrets: [key] },
				args,
				(status, body) => {
					none =
						status === 404 &&
						NONE.test(String(Object(Object(body).error).message));
					return problem(status, body);
				},
			);
		} catch (error) {
			if (none) return EMPTY;
			// Dolibarr says with this status that there was nothing to do.
			if (error instanceof ApiError && error.status === 304) return SAME;
			throw error;
		}
	};
}

/** Reads something on the way to another operation. */
function look(
	ask: Ask,
	id: Id,
	path: string,
	args: Loose,
	query: string[] = [],
) {
	return ask(
		id,
		{ method: 'GET', path, query, riskLevel: 'read', description: '' },
		args,
	);
}
const rowsOf = (reply: unknown): Loose[] => (Array.isArray(reply) ? reply : []);
const same = (a: unknown, b: unknown) => String(a) === String(b);
const given = (values: Loose) =>
	Object.fromEntries(
		Object.entries(values).filter(([, value]) => value !== undefined),
	);

/** The states a record is in once each change is made, by the numbers Dolibarr has for them. */
const DONE: Partial<Record<Id, readonly number[]>> = {
	'proposals.validate': [1],
	'proposals.setToDraft': [0],
	'proposals.setInvoiced': [4],
	'orders.validate': [1],
	'orders.setToDraft': [0],
	'orders.reopen': [1],
	'orders.close': [3],
	'orders.setInvoiced': [1],
	'invoices.validate': [1],
	'invoices.setToDraft': [0],
	'invoices.markPaid': [2],
	'invoices.markUnpaid': [1],
	'supplierInvoices.validate': [1],
	'supplierInvoices.setToDraft': [0],
	'supplierInvoices.markPaid': [2],
	'supplierInvoices.markUnpaid': [1],
	// Some servers approve an order along with it.
	'supplierOrders.validate': [1, 2],
	// One that needs two approvals stays validated after the first.
	'supplierOrders.approve': [1, 2],
	'supplierOrders.markOrdered': [3],
	'shipments.validate': [1],
	'shipments.close': [2],
	'contracts.validate': [1],
	'interventions.validate': [1],
	'interventions.setToDraft': [0],
	'interventions.close': [3],
	'projects.validate': [1],
	'expenseReports.validate': [2],
	'expenseReports.approve': [5],
	'expenseReports.refuse': [99],
	'expenseReports.setToDraft': [0],
	'expenseReports.cancel': [4],
	'expenseReports.markPaid': [6],
	'leave.validate': [2],
	'leave.approve': [3],
	'leave.refuse': [5],
	'leave.cancel': [4],
	'leave.reopen': [2],
	'articles.validate': [1],
	'articles.cancel': [9],
};

const goalOf = (id: Id, args: Loose) =>
	id === 'proposals.close' ? [args.outcome === 'signed' ? 2 : 3] : DONE[id];

/** The state of a record as far as a change is about it. */
function stateOf(id: Id, record: unknown) {
	const { status, statut, billed } = Object(record);
	return id === 'orders.setInvoiced' ? billed : (status ?? statut);
}

/**
 * Dolibarr says "nothing done" both when a record is as asked for and when its state does not
 * allow the change, and it sometimes says that all went well when nothing changed.
 */
function checked(ask: Ask, id: Id, args: Loose): Ask {
	const goal = goalOf(id, args);
	return async (name, route, values) => {
		const reply = await ask(name, route, values);
		if (route.gives !== 'change' || !goal) {
			if (reply === SAME) throw unchanged(id);
			return reply;
		}
		if (reply === false) throw unchanged(id);
		const seen = stateOf(id, reply);
		const read = () =>
			look(ask, id, routes[`${id.split('.')[0]}.get` as Id].path, args);
		const state =
			seen ??
			stateOf(
				id,
				// The change was made, so a user who may not read the record gets no error for it.
				await (reply === SAME ? read() : read().catch(() => undefined)),
			);
		const reached = goal.some((one) => same(one, state));
		if (reply === SAME ? !reached : !reached && state !== undefined)
			throw unchanged(id);
		return seen === undefined && reply !== SAME && id !== 'orders.setInvoiced'
			? { ...Object(reply), status: state }
			: reply;
	};
}

// ---- What a reply becomes --------------------------------------------------

function created(id: Id, reply: unknown) {
	// Some give the new record, most only its id.
	const number = Number(typeof reply === 'object' ? Object(reply).id : reply);
	if (!(number > 0))
		throw new Error(
			`Dolibarr ${id}: the server did not say that it was saved. Check the outcome before retrying.`,
		);
	return { id: number };
}

function changed(id: Id, route: Route, reply: unknown) {
	// Only gets here when the record is as asked for already.
	if (reply === SAME) return { changed: false };
	if (reply === false) throw unchanged(id);
	if (route.gives !== 'change') return { changed: true };
	const { ref, status, statut, success } = Object(reply);
	// Such as "Order validated (Ref=CO2612-0001)".
	const named = /\(Ref=(\(PROV\d+\)|[^)]+)\)/.exec(
		String(Object(success).message),
	)?.[1];
	const state = Number(status ?? statut ?? Number.NaN);
	return given({
		changed: true,
		ref: named ?? (typeof ref === 'string' ? ref : undefined),
		status: Number.isNaN(state) ? undefined : state,
	});
}

function listed(route: Route, reply: unknown) {
	if (reply === EMPTY) return { items: [] };
	const { data, pagination } = Object(reply);
	const rows = Array.isArray(data) ? data : reply;
	// Not a list, which the operation's schema then says.
	if (!Array.isArray(rows)) return reply;
	const { page, total } = Object(pagination);
	return given({
		items: route.kind
			? rows.map((row) => tidy(route.kind ?? 'dictionary', row))
			: rows,
		page: page === undefined ? undefined : Number(page),
		total: total === undefined ? undefined : Number(total),
	});
}

function finish(id: Id, route: Route, reply: unknown): unknown {
	switch (route.gives) {
		case 'list':
		case 'rows':
			return listed(route, reply);
		case 'id':
			return created(id, reply);
		case 'record':
			if (reply === false) throw unchanged(id);
			return tidy(route.kind ?? 'dictionary', reply);
		default:
			return changed(id, route, reply);
	}
}

function prepare(route: Route, args: Loose): Loose {
	if (route.gives !== 'list' || !route.query?.includes('filter'))
		return {
			...route.send,
			...given(route.kind ? wire(route.kind, args) : args),
		};
	const { filter, sort, order, ...rest } = args;
	// Only lists of these kinds take a filter.
	const kind = route.kind as Listed;
	return {
		...rest,
		// The input schema checked the conditions.
		sqlfilters: filter && conditions(kind, filter as readonly Condition[]),
		sortfield: sort && column(kind, sort),
		sortorder: sort && (order === 'desc' ? 'DESC' : 'ASC'),
		properties: wanted(kind),
		pagination_data: true,
	};
}

/** The names Dolibarr has for the query of a list. */
const QUERY: Record<string, readonly string[]> = {
	filter: ['sqlfilters', 'properties', 'pagination_data'],
	sort: ['sortfield'],
	order: ['sortorder'],
};
const asked = (route: Route): Route => ({
	...route,
	query: route.query
		?.flatMap((name) => QUERY[name] ?? [name])
		// This one list has no other fields to leave out, and miscounts its pages.
		.filter(
			(name) => route.kind !== 'timeEntry' || !/^p.*(ies|data)$/.test(name),
		),
});

// ---- Lines -----------------------------------------------------------------

const PARENT = '/lines/{lineid}';
/** Dolibarr changes some lines without a look at the record in the path, so they are looked up in it first. */
async function lineOf(ask: Ask, id: Id, route: Route, args: Loose) {
	const parent = route.path.split(PARENT)[0] ?? '';
	// The project of an expense is only in the list of the lines.
	const lines =
		route.kind === 'expenseLine'
			? await look(ask, id, `${parent}/lines`, args)
			: Object(await look(ask, id, parent, args)).lines;
	const line = rowsOf(lines).find((one) =>
		same(one.id ?? one.rowid, args.lineid),
	);
	if (!line) throw missing(id);
	return line;
}

const COMMON = [
	'qty',
	'remise_percent',
	'localtax1_tx',
	'localtax2_tx',
	'info_bits',
	'date_start',
	'date_end',
	'product_type',
	'array_options',
	'fk_unit',
	'rang',
	'special_code',
] as const;
const SOLD = [
	...COMMON,
	'desc',
	'subprice',
	'fk_parent_line',
	'fk_fournprice',
	'pa_ht',
	'label',
	'ref_ext',
	'situation_percent',
] as const;
const KEPT: Record<string, readonly string[]> = {
	proposalLine: SOLD,
	orderLine: SOLD,
	invoiceLine: SOLD,
	supplierInvoiceLine: [
		...COMMON,
		'description',
		'pu_ht',
		'fk_product',
		'ref_supplier',
	],
	contractLine: [
		...COMMON,
		'subprice',
		'fk_fournprice',
		'pa_ht',
		'date_start_real',
		'date_end_real',
	],
	expenseLine: [
		'fk_c_type_fees',
		'fk_project',
		'vatrate',
		'comments',
		'qty',
		'value_unit',
		'date',
		'fk_c_exp_tax_cat',
		'fk_ecm_files',
	],
};

/** Dolibarr empties what a changed line does not name, so the line is sent back whole. */
function whole(kind: string, line: Loose, changes: Loose): Loose {
	const kept = Object.fromEntries(
		(KEPT[kind] ?? []).flatMap((name) =>
			line[name] === null || line[name] === undefined
				? []
				: [[name, line[name]]],
		),
	);
	const next: Loose = { ...kept, ...changes };
	if (kind === 'expenseLine')
		return { ...next, date: changes.date ?? dayOf(line.date) };
	if (kind === 'contractLine') {
		next.desc ??= line.description ?? '';
		next.fk_fourn_price = line.fk_fournprice ?? undefined;
	}
	// A VAT rate can carry a code, which goes behind it. A contract keeps the code
	// by itself, and would read 19 (1) as 191.
	if (next.tva_tx === undefined)
		next.tva_tx =
			line.vat_src_code && kind !== 'contractLine'
				? `${Number(line.tva_tx)} (${line.vat_src_code})`
				: line.tva_tx;
	// The price in the currency of the record wins over the other, so it goes along only while the price stays.
	next.multicurrency_subprice =
		changes.subprice === undefined ? (line.multicurrency_subprice ?? 0) : 0;
	const extra = Object(changes.array_options);
	next.array_options = { ...Object(line.array_options), ...extra };
	// Dolibarr takes an empty text for none, where it would skip a null.
	return Object.fromEntries(
		Object.entries(next).map(([name, value]) => [name, value ?? '']),
	);
}

async function changeLine(ask: Ask, id: Id, args: Loose) {
	const route: Route = routes[id];
	const kind = route.kind ?? 'orderLine';
	const line = await lineOf(ask, id, route, args);
	const { id: record, lineid, ...changes } = args;
	const body = whole(kind, line, wire(kind, changes));
	return changed(
		id,
		route,
		await ask(id, route, { ...body, id: record, lineid }),
	);
}

async function onLine(ask: Ask, id: Id, args: Loose) {
	const route: Route = routes[id];
	await lineOf(
		ask,
		id,
		{ ...route, path: route.path.replace(/activate$|unactivate$/, '') },
		args,
	);
	return changed(id, route, await ask(id, route, prepare(route, args)));
}

// ---- Operations with steps of their own --------------------------------------

type Step = (ask: Ask, args: Loose, id: Id) => Promise<unknown>;

/** Where the people on a record are added and removed. */
const PEOPLE: Record<
	string,
	{ path: string; add: string; remove: string; named?: boolean }
> = {
	proposal: {
		path: '/proposals',
		add: '/contact/{contact_id}/{role}',
		remove: '/contact/{contact_id}/{role}',
	},
	order: {
		path: '/orders',
		add: '/contact/{contact_id}/{role}',
		remove: '/contact/{contact_id}/{role}',
	},
	invoice: {
		path: '/invoices',
		add: '/contact/{contact_id}/{role}',
		remove: '/contact/{contact_id}/{role}',
	},
	supplierOrder: {
		path: '/supplierorders',
		add: '/contact/{contact_id}/{role}/{source}',
		remove: '/contact/{contact_id}/{role}/{source}',
	},
	intervention: {
		path: '/interventions',
		add: '/contacts',
		remove: '/contact/{contact_id}/{role}',
		named: true,
	},
	project: {
		path: '/projects',
		add: '/contacts',
		remove: '/contact/{contact_id}/{role}',
		named: true,
	},
	task: {
		path: '/tasks',
		add: '/contacts',
		remove: '/contacts/{contact_id}/{role}',
		named: true,
	},
};
const peopleOf = (record: unknown) => {
	const found = PEOPLE[String(record)];
	if (!found) throw new Error('Invalid record');
	return found;
};

/** Purchase orders want to know which people; the others give all of them. */
const people = (ask: Ask, id: Id, path: string, args: Loose) =>
	path === PEOPLE.supplierOrder?.path
		? look(ask, id, `${path}/{id}/contacts`, { id: args.id, source: 'all' }, [
				'source',
			])
		: look(ask, id, `${path}/{id}/contacts`, args);

/** What the files of a record are kept under, and whether an upload names it by id. */
const FILES: Record<
	string,
	{ part: string; path: string; byId?: boolean; folder?: string; pdf?: string }
> = {
	thirdparty: { part: 'societe', path: '/thirdparties', byId: true },
	product: { part: 'product', path: '/products' },
	proposal: { part: 'propal', path: '/proposals', pdf: 'propal' },
	order: { part: 'commande', path: '/orders', pdf: 'commande' },
	invoice: { part: 'facture', path: '/invoices', pdf: 'facture' },
	supplierInvoice: {
		part: 'facture_fournisseur',
		path: '/supplierinvoices',
		folder: 'fournisseur/facture/',
	},
	supplierOrder: { part: 'commande_fournisseur', path: '/supplierorders' },
	shipment: { part: 'expedition', path: '/shipments', pdf: 'expedition' },
	contract: { part: 'contrat', path: '/contracts', pdf: 'contrat' },
	intervention: { part: 'ficheinter', path: '/interventions' },
	project: { part: 'project', path: '/projects' },
	task: { part: 'project_task', path: '/tasks', folder: 'projet/' },
	ticket: { part: 'ticket', path: '/tickets', byId: true },
	expenseReport: {
		part: 'expensereport',
		path: '/expensereports',
		pdf: 'expensereport',
	},
	leave: { part: 'holiday', path: '/holidays' },
	member: { part: 'member', path: '/members' },
};
const filesOf = (record: unknown) => {
	const found = FILES[String(record)];
	if (!found) throw new Error('Invalid record');
	return found;
};

async function fileList(ask: Ask, id: Id, { record, id: owner }: Loose) {
	const reply = await look(
		ask,
		id,
		'/documents',
		{ modulepart: filesOf(record).part, id: owner, limit: 1000 },
		['modulepart', 'id', 'limit'],
	);
	return rowsOf(reply);
}

/** The place of one file of a record, as Dolibarr wants it for a download. */
async function fileOf(ask: Ask, id: Id, args: Loose) {
	const { part, folder } = filesOf(args.record);
	const file = (await fileList(ask, id, args)).find(
		(one) => one.name === args.name,
	);
	if (!file) throw missing(id);
	const place = String(file.filepath ?? '');
	const above =
		folder && place.startsWith(folder)
			? place.slice(folder.length)
			: file.level1name;
	return {
		modulepart: part,
		original_file: `${above}/${file.relativename ?? file.name}`,
	};
}

/** Dolibarr gives a file as Base64 inside JSON. */
function fileFrom(id: Id, reply: unknown) {
	const { content, filename, 'content-type': type } = Object(reply);
	const bytes = Buffer.from(
		typeof content === 'string' ? content : '',
		'base64',
	);
	if (!bytes.length) throw new Error(`Dolibarr ${id}: the file is empty.`);
	return toFileOutput(bytes, type || 'application/octet-stream', {
		filename: typeof filename === 'string' ? filename : undefined,
		maxBytes: MAX_FILE,
	});
}
const MB = 1024 * 1024;
const MAX_FILE = 20 * MB;

const pairs = (value: unknown) =>
	Object.entries(Object(value)).map(([id, ref]) => ({
		id: Number(id),
		ref: String(ref),
	}));

/** The time of an entry in UTC, the way Dolibarr wants it. */
const written = (seconds: number) =>
	new Date(seconds * 1000).toISOString().slice(0, 19).replace('T', ' ');

/** Lines without a place, or with one below their number, end up in any order. */
const inOrder = (args: Loose): Loose => ({
	...args,
	lines: Array.isArray(args.lines)
		? args.lines.map((line, at, all) => ({
				...line,
				rang: all.length + at + 1,
			}))
		: undefined,
});
const STATES: Record<string, number> = { active: 1, ended: 0, excluded: -2 };
/** Dolibarr skips null for the record above, and takes 0 for none. */
const withNone = (args: Loose, name: string): Loose =>
	args[name] === null ? { ...args, [name]: 0 } : args;

const plain: Step = async (ask, args, id) => {
	const route: Route = routes[id];
	return finish(id, route, await ask(id, route, prepare(route, args)));
};

/** The lists for one country, which vat asks for by another name. */
const listDictionary: Step = async (ask, { country, ...rest }, id) =>
	listed(
		routes[id],
		await ask(
			id,
			{
				...routes[id],
				query: ['type', 'country', 'fk_country', 'limit', 'page'],
			},
			{
				...rest,
				[rest.dictionary === 'vat' ? 'fk_country' : 'country']: country,
			},
		),
	);

const SPECIAL: Partial<Record<Id, Step>> = {
	'thirdparties.create': (ask, args, id) =>
		plain(
			ask,
			{
				...args,
				// Asks Dolibarr for the next free code.
				code_client: args.client ? '-1' : undefined,
				code_fournisseur: args.fournisseur ? '-1' : undefined,
			},
			id,
		),
	'thirdparties.update': async (ask, args, id) => {
		if (!args.client && !args.fournisseur)
			return plain(ask, withNone(args, 'parent'), id);
		// One that becomes a customer or supplier needs a code, and one that has a code keeps it.
		const known = Object(await look(ask, id, '/thirdparties/{id}', args));
		return plain(
			ask,
			{
				...withNone(args, 'parent'),
				code_client: args.client && !known.code_client ? '-1' : undefined,
				code_fournisseur:
					args.fournisseur && !known.code_fournisseur ? '-1' : undefined,
			},
			id,
		);
	},
	'products.create': (ask, args, id) =>
		plain(ask, { ...args, price_base_type: 'HT' }, id),
	'warehouses.create': (ask, { status = 1, ...args }, id) =>
		plain(ask, { ...args, statut: status }, id),
	'warehouses.update': (ask, { status, ...args }, id) =>
		plain(ask, { ...withNone(args, 'fk_parent'), statut: status }, id),
	// The reply still has the type from before.
	'events.update': async (ask, args, id) => {
		const event = Object(await plain(ask, args, id));
		return { ...event, type_code: args.type_code ?? event.type_code };
	},
	'categories.update': (ask, args, id) =>
		plain(ask, withNone(args, 'fk_parent'), id),
	'members.setStatus': (ask, { id: member, state }, id) =>
		plain(ask, { id: member, statut: STATES[String(state)] }, id),
	'expenseReports.get': async (ask, args, id) => {
		const route: Route = routes[id];
		const report = Object(await ask(id, route, args));
		// The project of an expense is only in the list of the lines.
		const lines = rowsOf(report.lines).length
			? await look(ask, id, '/expensereports/{id}/lines', args)
			: [];
		return finish(id, route, { ...report, lines });
	},
	// Dolibarr insists on this field, and takes 0 for none.
	'interventions.create': (ask, args, id) =>
		plain(ask, { ...args, fk_project: args.fk_project ?? 0 }, id),
	'supplierOrders.create': (ask, args, id) => plain(ask, inOrder(args), id),
	'supplierOrders.update': async (ask, args, id) => {
		// Dolibarr does not read this field, and empties it when it is not sent.
		if (args.ref_ext === undefined) {
			const held = await look(
				ask,
				id,
				'/supplierorders',
				{
					sqlfilters: `(t.rowid:=:${args.id}) and (t.ref_ext:!=:'')`,
					limit: 1,
				},
				['sqlfilters', 'limit'],
			);
			if (!Array.isArray(held))
				throw new Error(
					`Dolibarr ${id}: the server did not say if ref_ext is in use. Nothing was changed.`,
				);
			if (held.length)
				throw refusal(
					id,
					409,
					'this order has a reference of another system, ref_ext, which Dolibarr does not show and would empty. Give ref_ext, or null to empty it. Nothing was changed',
				);
		}
		return plain(ask, args, id);
	},
	// Dolibarr asks for the state, and a new article is always a draft.
	'articles.create': (ask, args, id) => plain(ask, { ...args, status: 0 }, id),
	'categories.create': (ask, args, id) =>
		plain(ask, { ...args, type: SORTS.indexOf(String(args.type)) }, id),
	'proposals.update': (ask, args, id) =>
		// Left out, Dolibarr sets the end to the day plus the usual number of days.
		plain(ask, { ...args, duree_validite: 0 }, id),
	'orders.update': (ask, { date, ...rest }, id) =>
		plain(ask, { ...rest, date_commande: date && dayOf(date) }, id),
	'invoices.update': (ask, { ref_client, ...rest }, id) =>
		plain(ask, { ...rest, ref_customer: ref_client }, id),
	'shipments.create': (ask, { order_id, lines, ...rest }, id) =>
		plain(
			ask,
			{
				...rest,
				origin_id: order_id,
				origin_type: 'commande',
				// A new shipment takes its sizes by other names than a changed one.
				weight: rest.trueWeight,
				sizeH: rest.trueHeight,
				sizeW: rest.trueWidth,
				sizeS: rest.trueDepth,
				// The input schema has these as a list of objects.
				lines: (lines as Loose[]).map((line) => ({
					...line,
					origin_type: 'commande',
				})),
			},
			id,
		),
	'setup.listDictionary': listDictionary,
	'setup.getVersion': async (ask, args, id) =>
		tidy('server', Object(await ask(id, routes[id], args)).success),
	'setup.listModules': async (ask, args, id) => ({
		items: await ask(id, routes[id], args),
	}),
	'setup.listCustomFields': async (ask, args, id) => {
		const reply = await ask(id, routes[id], args);
		const fields = Object.values(Object(reply)).flatMap((group) =>
			Object.entries(Object(group)),
		);
		return {
			items: fields.map(([name, field]) => {
				const { param, ...rest } = Object(field);
				return tidy('customField', {
					...rest,
					name,
					// Only lists of choices have some.
					param: Object(param).options,
				});
			}),
		};
	},
	'thirdparties.getOutstanding': async (ask, args, id) => {
		const reply = await ask(id, routes[id], args);
		const { opened, refsopened } = Object(reply);
		return { amount: Number(opened ?? 0), open: pairs(refsopened) };
	},
	'products.getStock': async (ask, args, id) => {
		const reply = await ask(id, routes[id], args);
		const { stock_reel, stock_theorique, stock_warehouses } = Object(reply);
		return {
			stock_reel: Number(stock_reel ?? 0),
			stock_theorique: Number(stock_theorique ?? 0),
			warehouses: Object.entries(Object(stock_warehouses)).map(
				([warehouse, one]) => ({
					warehouse_id: Number(warehouse),
					stock: Number(Object(one).real ?? 0),
				}),
			),
		};
	},
	'products.removeComponent': async (ask, args, id) => {
		const rows = rowsOf(
			await look(ask, id, '/products/{id}/subproducts', args),
		);
		if (!rows.some((one) => same(one.rowid ?? one.id, args.subproduct_id)))
			throw missing(id);
		return changed(id, routes[id], await ask(id, routes[id], args));
	},
	'products.setPurchasePrice': async (ask, args, id) => {
		const { supplier_id, price, ...rest } = args;
		return changed(
			id,
			routes[id],
			await ask(id, routes[id], {
				availability: 0,
				ref_fourn: '',
				...rest,
				fourn_id: supplier_id,
				buyprice: price,
				price_base_type: 'HT',
				// With the module for currencies on, only this one counts.
				multicurrency_buyprice: price,
				multicurrency_price_base_type: 'HT',
				multicurrency_tx: 1,
			}),
		);
	},
	'products.deletePurchasePrice': async (ask, args, id) => {
		const rows = rowsOf(
			await look(ask, id, '/products/{id}/purchase_prices', args),
		);
		if (!rows.some((one) => same(one.product_fourn_price_id, args.priceid)))
			throw missing(id);
		return changed(id, routes[id], await ask(id, routes[id], args));
	},
	'invoices.addPayment': async (ask, args, id) => {
		const { id: invoice, amount, date, close, ...rest } = args;
		return created(
			id,
			await ask(id, routes[id], {
				...rest,
				arrayofamounts: {
					[String(invoice)]: {
						amount: amount ?? 'remain',
						multicurrency_amount: '',
					},
				},
				datepaye: dayOf(date),
				closepaidinvoices: close === false ? 'no' : 'yes',
			}),
		);
	},
	'supplierInvoices.addPayment': async (ask, args, id) => {
		const { paymentid, date, close, ...rest } = args;
		// Dolibarr books more than is left to pay without a word, so that is checked here.
		const invoice = Object(await look(ask, id, '/supplierinvoices/{id}', args));
		const booked = await look(ask, id, '/supplierinvoices/{id}/payments', args);
		const left = Array.isArray(booked)
			? booked.reduce(
					(rest, one) => rest - Number(Object(one).amount ?? Number.NaN),
					Number(invoice.total_ttc ?? Number.NaN),
				)
			: Number.NaN;
		if (!Number.isFinite(left))
			throw new Error(
				`Dolibarr ${id}: the server did not say what is left to pay. Nothing was changed.`,
			);
		if (Number(args.amount) > left + 0.005)
			throw refusal(
				id,
				409,
				'the payment is higher than what is left to pay. Nothing was changed',
			);
		// These versions book the whole invoice whatever the amount is.
		const status = Object(await look(ask, id, '/status', {}));
		const version = String(Object(status.success).dolibarr_version);
		if (
			Number(args.amount) < Number(invoice.total_ttc) - 0.005 &&
			(!(Number.parseInt(version, 10) >= 24) || version === '24.0.0')
		)
			throw refusal(
				id,
				409,
				'Dolibarr before 24.0.1 books the whole invoice for a part of it. Nothing was changed',
			);
		return created(
			id,
			await ask(id, routes[id], {
				...rest,
				payment_mode_id: paymentid,
				datepaye: dayOf(date),
				closepaidinvoices: close === false ? 'no' : 'yes',
			}),
		);
	},
	'proposals.close': async (ask, { outcome, ...rest }, id) =>
		changed(
			id,
			routes[id],
			await ask(id, routes[id], {
				...rest,
				status: outcome === 'signed' ? 2 : 3,
				notrigger: 0,
			}),
		),
	'supplierOrders.markOrdered': async (ask, { date, ...rest }, id) =>
		changed(
			id,
			routes[id],
			await ask(id, routes[id], { ...rest, date: dayOf(date) }),
		),
	'supplierOrders.receive': async (ask, args, id) => {
		const order = await look(ask, id, '/supplierorders/{id}', args);
		const known = rowsOf(Object(order).lines);
		// The input schema has these as a list of objects.
		const lines = (args.lines as Loose[]).map(
			({ line_id, warehouse_id, price, eatby, sellby, ...rest }) => {
				const line = known.find((one) => same(one.id, line_id));
				if (!line) throw missing(id);
				if (!line.fk_product)
					throw refusal(
						id,
						409,
						`line ${line_id} has no product, so nothing can be received for it. Nothing was changed`,
					);
				return {
					...rest,
					id: line_id,
					fk_product: line.fk_product,
					warehouse: warehouse_id,
					price: price ?? line.subprice,
					eatby: eatby === undefined ? '' : dayOf(eatby),
					sellby: sellby === undefined ? '' : dayOf(sellby),
					batch: rest.batch ?? '',
					comment: rest.comment ?? '',
					notrigger: 0,
				};
			},
		);
		return changed(
			id,
			routes[id],
			await ask(id, routes[id], {
				id: args.id,
				closeopenorder: Number(args.close ?? false),
				comment: args.comment ?? '',
				lines,
			}),
		);
	},
	'tasks.addTime': async (ask, { time, ...rest }, id) =>
		changed(
			id,
			routes[id],
			await ask(id, routes[id], { ...rest, date: written(timeOf(time)) }),
		),
	'tasks.updateTime': async (ask, args, id) => {
		const entry = Object(
			await look(ask, id, '/tasks/{id}/getTimeSpent/{timespent_id}', args),
		);
		if (!same(entry.fk_element, args.id)) throw missing(id);
		const { time, duration, user_id, note, ...rest } = args;
		// Dolibarr empties what is left out, so the entry is sent back whole.
		return changed(
			id,
			routes[id],
			await ask(id, routes[id], {
				...rest,
				date: written(
					time === undefined ? Number(entry.element_datehour) : timeOf(time),
				),
				duration: duration ?? Number(entry.element_duration),
				user_id: user_id ?? Number(entry.fk_user),
				note: note ?? entry.note_private ?? entry.note ?? '',
				product_id: entry.fk_product ?? null,
			}),
		);
	},
	'recordContacts.list': async (ask, { record, ...rest }, id) =>
		listed(routes[id], await people(ask, id, peopleOf(record).path, rest)),
	'recordContacts.add': async (ask, args, id) => {
		const { record, ...rest } = args;
		const { path, add, named } = peopleOf(record);
		return changed(
			id,
			routes[id],
			await ask(
				id,
				{ ...routes[id], path: `${path}/{id}${add}` },
				named
					? {
							id: rest.id,
							fk_socpeople: rest.contact_id,
							type_contact: rest.role,
							source: rest.source,
							notrigger: 0,
						}
					: { ...rest, notrigger: 0 },
			),
		);
	},
	'recordContacts.remove': async (ask, args, id) => {
		const { record, ...rest } = args;
		const { path, remove } = peopleOf(record);
		const found = rowsOf(await people(ask, id, path, rest)).filter(
			(one) => same(one.id, rest.contact_id) && one.code === rest.role,
		);
		if (!found.some((one) => one.source === rest.source)) throw missing(id);
		// Dolibarr takes off whoever has this id and role, a colleague as well as a contact.
		if (found.length > 1)
			throw refusal(
				id,
				409,
				'a colleague and a contact have this id and role on the record, and Dolibarr would remove both. Remove one in Dolibarr. Nothing was changed',
			);
		return changed(
			id,
			routes[id],
			await ask(
				id,
				{ ...routes[id], path: `${path}/{id}${remove}`, query: undefined },
				rest,
			),
		);
	},
	'tickets.addMessage': async (ask, { id: ticket, ...rest }, id) => {
		const { track_id } = Object(
			await look(ask, id, '/tickets/{id}', { id: ticket }),
		);
		if (!track_id) throw missing(id);
		return changed(
			id,
			routes[id],
			await ask(id, routes[id], {
				...rest,
				private: Number(rest.private),
				track_id,
			}),
		);
	},
	'bankAccounts.listLines': async (ask, { id: account, filter }, id) =>
		listed(
			routes[id],
			await ask(
				id,
				{ ...routes[id], query: ['sqlfilters'] },
				{
					id: account,
					// The input schema checked the conditions.
					sqlfilters:
						filter && conditions('bankLine', filter as readonly Condition[]),
				},
			),
		),
	'bankAccounts.getBalance': async (ask, args, id) => {
		const reply = await ask(id, routes[id], args);
		const { balance } = Object(reply);
		return { balance: Number(typeof reply === 'object' ? balance : reply) };
	},
	'bankAccounts.addLine': async (ask, { date, value_date, ...rest }, id) =>
		created(
			id,
			await ask(id, routes[id], {
				...rest,
				date: dayOf(date),
				datev: dayOf(value_date ?? date),
			}),
		),
	'bankAccounts.transfer': async (ask, { date, ...rest }, id) => {
		const reply = await ask(id, routes[id], { ...rest, date: dayOf(date) });
		const { bank_id_from, bank_id_to } = Object(Object(reply).success);
		return {
			line_from: created(id, bank_id_from).id,
			line_to: created(id, bank_id_to).id,
		};
	},
	'members.addSubscription': async (ask, args, id) =>
		created(
			id,
			await ask(id, routes[id], {
				...args,
				start_date: dayOf(args.start_date),
				end_date: dayOf(args.end_date),
			}),
		),
	'categories.listRecords': async (ask, args, id) => {
		const kind =
			args.type === 'customer' || args.type === 'supplier'
				? 'thirdparty'
				: args.type;
		return listed(
			// The input schema has only types that are kinds here.
			{ ...routes[id], kind: kind as Route['kind'] },
			await ask(id, routes[id], args),
		);
	},
	'documents.list': async (ask, args, id) => ({
		items: (await fileList(ask, id, args)).map((file) =>
			tidy('document', { ...file, type: undefined }),
		),
	}),
	'documents.download': async (ask, args, id) =>
		fileFrom(
			id,
			await ask(
				id,
				{
					...routes[id],
					reply: 'json',
					accept: undefined,
					query: ['modulepart', 'original_file'],
				},
				await fileOf(ask, id, args),
			),
		),
	'documents.delete': async (ask, args, id) =>
		changed(
			id,
			routes[id],
			await ask(
				id,
				{ ...routes[id], query: ['modulepart', 'original_file'] },
				await fileOf(ask, id, args),
			),
		),
	'documents.upload': async (ask, args, id) => {
		const { part, path, byId } = filesOf(args.record);
		// The input schema for file is FileInputSchema.
		const file = await resolveFileInput(args.file as FileInput, {
			maxBytes: MAX_UPLOAD,
			httpsOnly: true,
		});
		const { ref } = Object(
			await look(ask, id, `${path}/{id}`, { id: args.id }),
		);
		if (!ref) throw missing(id);
		const name = await ask(
			id,
			{ ...routes[id], body: 'json' },
			{
				filename: args.name ?? file.filename,
				modulepart: part,
				ref: String(byId ? args.id : ref),
				filecontent: Buffer.from(file.bytes).toString('base64'),
				fileencoding: 'base64',
				// A file with this name stays, and the upload is refused.
				overwriteifexists: 0,
			},
		);
		if (typeof name !== 'string' || !name)
			throw new Error(
				`Dolibarr ${id}: the server did not say that the file was saved. Check the outcome before retrying.`,
			);
		return { name };
	},
	'documents.buildPdf': async (ask, args, id) => {
		const { path, pdf } = filesOf(args.record);
		const { ref } = Object(
			await look(ask, id, `${path}/{id}`, { id: args.id }),
		);
		if (!ref || !pdf) throw missing(id);
		return fileFrom(
			id,
			await ask(
				id,
				{ ...routes[id], reply: 'json', accept: undefined },
				{
					modulepart: pdf,
					original_file: `${ref}/${ref}.pdf`,
					langcode: args.language,
					// The template Dolibarr falls back to for these does not exist.
					doctemplate:
						args.template ??
						(args.record === 'expenseReport'
							? 'standard_expensereport'
							: undefined),
				},
			),
		);
	},
};
const MAX_UPLOAD = 10 * MB;

export async function send(resolved: string, id: Id, args: Loose) {
	const ask = checked(connect(resolved), id, args);
	const route: Route = routes[id];
	const own = SPECIAL[id];
	if (own) return own(ask, args, id);
	if (id.endsWith('.updateLine') && id !== 'interventions.updateLine')
		return changeLine(ask, id, args);
	if (route.path.includes(PARENT)) return onLine(ask, id, args);
	return finish(id, route, await ask(id, asked(route), prepare(route, args)));
}
