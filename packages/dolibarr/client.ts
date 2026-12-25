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
// Each reply has its own shape, and Dolibarr also answers with plain numbers, texts and false.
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
		/foreign key constraint|ErrorRecordHas(?:Children|SubTasks)/i,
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
						? said
							? 'Dolibarr reported an error. A value may be wrong, or the state of the record does not allow it'
							: 'the server broke off, and does not say if it was done'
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
		'Dolibarr changed nothing. The state of the record may not allow it, such as when it is no draft any more, or it may end before it starts. Check the outcome before retrying',
	);
/** For a reply without what Dolibarr needs to say, before anything was sent. */
const unsaid = (id: Id, what: string) =>
	new Error(
		`Dolibarr ${id}: the server did not say ${what}. Nothing was changed.`,
	);

/** For a reply that is read before anything was sent. */
const misshapen = (id: Id) =>
	new Error(
		`Dolibarr ${id} got an answer in a shape it does not know.${routes[id].riskLevel === 'read' ? '' : ' Nothing was changed.'}`,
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

/** Reads something on the way to another operation, before anything is sent. */
async function look(
	ask: Ask,
	id: Id,
	path: string,
	args: Loose,
	query: string[] = [],
) {
	try {
		return await ask(
			id,
			{ method: 'GET', path, query, riskLevel: 'read', description: '' },
			args,
		);
	} catch (error) {
		if (routes[id].riskLevel !== 'read' && error instanceof Error)
			error.message += ' Nothing was changed.';
		throw error;
	}
}
/** Reads the record an operation is about. */
const recordOf = async (ask: Ask, id: Id, args: Loose): Promise<Loose> =>
	Object(
		await look(ask, id, routes[`${id.split('.')[0]}.get` as Id].path, {
			id: args.id,
		}),
	);
// Read from a reply, which has passed no schema yet.
const rowsOf = (reply: unknown): Loose[] => (Array.isArray(reply) ? reply : []);
// Ids come as numbers and as texts, from arguments and from replies that have passed no schema yet.
const same = (a: unknown, b: unknown) => String(a) === String(b);
const given = (values: Loose) =>
	Object.fromEntries(
		Object.entries(values).filter(([, value]) => value !== undefined),
	);

// ---- Changes of state -------------------------------------------------------

/** The states in which Dolibarr's own pages offer a change, and those it ends in. */
type Move = readonly [from: readonly number[], to?: readonly number[]];
/**
 * By the numbers Dolibarr has for the states. Over the API it makes some of these changes from other
 * states too, such as approving a draft, which then never gets its number.
 */
const MOVES: Partial<Record<Id, Move>> = {
	'proposals.validate': [[0], [1]],
	'proposals.setToDraft': [[1, 2, 3], [0]],
	'proposals.setInvoiced': [[2], [4]],
	'orders.validate': [[0], [1]],
	'orders.setToDraft': [[1], [0]],
	'orders.reopen': [[3, -1], [1]],
	'orders.close': [[1, 2], [3]],
	// Seen by the field billed, the state stays.
	'orders.setInvoiced': [
		[1, 2, 3],
		[1, 2, 3],
	],
	'invoices.validate': [[0], [1]],
	'invoices.setToDraft': [[1], [0]],
	'invoices.markPaid': [[1], [2]],
	'invoices.markUnpaid': [[2, 3], [1]],
	'invoices.addPayment': [[1]],
	'supplierInvoices.validate': [[0], [1]],
	'supplierInvoices.setToDraft': [[1], [0]],
	'supplierInvoices.markPaid': [[1], [2]],
	'supplierInvoices.markUnpaid': [[2, 3], [1]],
	'supplierInvoices.addPayment': [[1]],
	// Some servers approve an order along with it.
	'supplierOrders.validate': [[0], [1, 2]],
	// One that needs two approvals stays validated after the first.
	'supplierOrders.approve': [[1], [1, 2]],
	'supplierOrders.markOrdered': [[2], [3]],
	'supplierOrders.receive': [[3, 4, 5]],
	'shipments.validate': [[0], [1]],
	'shipments.close': [[1, 3], [2]],
	'contracts.validate': [[0], [1]],
	// Seen by its services, the state stays.
	'contracts.close': [[1], [1]],
	'interventions.validate': [[0], [1]],
	'interventions.setToDraft': [[1, 3], [0]],
	'interventions.close': [[1], [3]],
	'projects.validate': [[0], [1]],
	'expenseReports.validate': [[0, 99], [2]],
	'expenseReports.approve': [[2], [5]],
	'expenseReports.refuse': [[2, 5], [99]],
	'expenseReports.setToDraft': [[2, 5], [0]],
	'expenseReports.cancel': [[2, 5], [4]],
	'expenseReports.markPaid': [[5], [6]],
	'leave.validate': [[1], [2]],
	'leave.approve': [[2], [3]],
	'leave.refuse': [[2], [5]],
	'leave.cancel': [[2, 3], [4]],
	'leave.reopen': [[4], [2]],
	'articles.validate': [[0, 9], [1]],
	'articles.cancel': [[1], [9]],
};
const STATES: Record<string, { value: number; move: Move }> = {
	active: { value: 1, move: [[-2, -1, 0], [1]] },
	ended: { value: 0, move: [[1], [0]] },
	excluded: { value: -2, move: [[1], [-2]] },
};
/** Dolibarr saves any state a project is sent, also a closed one that never was open. */
const PROJECT: Record<string, Move> = { 1: [[2], [1]], 2: [[1], [2]] };
const moveOf = (id: Id, args: Loose): Move | undefined =>
	id === 'projects.update'
		? PROJECT[String(args.status)]
		: id === 'proposals.close'
			? [[1], [args.outcome === 'signed' ? 2 : 3]]
			: id === 'members.setStatus'
				? STATES[String(args.state)]?.move
				: MOVES[id];

/** The state of a record or a line, if the reply gives it. */
// Read from a reply, which has passed no schema yet.
function stateOf(record: unknown) {
	const { status, statut } = Object(record);
	const state = String(status ?? statut);
	return /^-?\d+$/.test(state) ? Number(state) : undefined;
}

/** Whether a record is as the change would make it. */
function reached(id: Id, [, to]: Move, record: Loose) {
	const state = stateOf(record);
	if (state === undefined || !to?.includes(state)) return false;
	if (id === 'orders.setInvoiced')
		return record.billed === true || Number(record.billed) > 0;
	return (
		id !== 'contracts.close' ||
		rowsOf(record.lines).every((line) => stateOf(line) === 5)
	);
}

/** Reads the record before a change of state, which is sent only when it can start from there. */
async function begin(ask: Ask, id: Id, args: Loose) {
	const move = moveOf(id, args);
	if (!move) return { done: false, record: {} };
	const record = await recordOf(ask, id, args);
	const state = stateOf(record);
	if (state === undefined) throw unsaid(id, 'in which state the record is');
	const starts = move[0].includes(state);
	// Such as the second of two approvals, which starts where the first one ended.
	const again = id === 'supplierOrders.approve' && starts;
	if (!again && reached(id, move, record)) {
		// A project can be as asked for and still have other fields to change.
		const more =
			id === 'projects.update' && Object.keys(given(args)).length > 2;
		return { done: !more, record };
	}
	if (!starts)
		throw refusal(
			id,
			409,
			`the status of the record is ${state}, and this can only be done from ${move[0].join(' or ')}. Nothing was changed`,
		);
	return { done: false, record };
}

/** Their reply gives the record as it was before. */
const LATER: readonly Id[] = [
	'orders.setInvoiced',
	'interventions.close',
	'contracts.close',
	'leave.validate',
];

/** Dolibarr confirms a change with the record, an id, a number of rows or a message with the code 200. */
// A confirmation is a record, a number, a text or true.
function confirmed(id: Id, reply: unknown) {
	const { id: record, rowid, success } = Object(reply);
	if (
		reply !== true &&
		!(typeof reply === 'number' && reply > 0) &&
		!(typeof reply === 'string' && /^[1-9]\d*$/.test(reply)) &&
		!(Number(record ?? rowid) > 0) &&
		Number(Object(success).code) !== 200
	)
		throw new Error(
			`Dolibarr ${id}: the server did not say that it was done. Check the outcome before retrying.`,
		);
	return reply;
}

/**
 * Dolibarr says "nothing done" both when a record is as asked for and when its state does not
 * allow the change, and it sometimes says that all went well when nothing changed.
 */
function checked(ask: Ask, id: Id, args: Loose): Ask {
	const move = moveOf(id, args);
	return async (name, route, values) => {
		const reply = await ask(name, route, values);
		if (route.gives !== 'change' || !move?.[1]) {
			if (reply === SAME) throw unchanged(id);
			return reply;
		}
		if (reply === false) throw unchanged(id);
		if (reply !== SAME) confirmed(id, reply);
		const whole = stateOf(reply) !== undefined && !LATER.includes(id);
		const record = whole
			? Object(reply)
			: // A user who may not read the record gets no error for a change that was made.
				await recordOf(ask, id, args).catch(() => ({}));
		const state = stateOf(record);
		if (!reached(id, move, record) && (reply === SAME || state !== undefined))
			throw unchanged(id);
		return whole || reply === SAME
			? reply
			: {
					success: { code: 200 },
					...Object(reply),
					...given({ ref: record.ref }),
					status: state,
				};
	};
}

/** A number Dolibarr has to give. Nothing is not zero. */
// Read from a reply, which has passed no schema yet.
function figure(id: Id, value: unknown) {
	const number =
		typeof value === 'number' || (typeof value === 'string' && value.trim())
			? Number(value)
			: Number.NaN;
	if (!Number.isFinite(number)) throw misshapen(id);
	return number;
}
/** A table by id. PHP sends an empty one as an empty list. */
// Read from a reply, which has passed no schema yet.
function table(id: Id, value: unknown) {
	if (
		!value ||
		typeof value !== 'object' ||
		(Array.isArray(value) && value.length)
	)
		throw misshapen(id);
	return Object.entries(value);
}

/** Dolibarr says of these that they are deleted when another record kept them from it. */
const GONE: readonly Id[] = [
	'warehouses.delete',
	'proposals.delete',
	'shipments.delete',
	'contracts.delete',
	'interventions.delete',
	'projects.delete',
	'tickets.delete',
	'leave.delete',
	'articles.delete',
];

// ---- What a reply becomes --------------------------------------------------

// Read from a reply, which has passed no schema yet.
function created(id: Id, reply: unknown) {
	// Some give the new record, most only its id.
	const number = Number(typeof reply === 'object' ? Object(reply).id : reply);
	if (!(number > 0))
		throw new Error(
			`Dolibarr ${id}: the server did not say that it was saved. Check the outcome before retrying.`,
		);
	return { id: number };
}

// Read from a reply, which has passed no schema yet.
function changed(id: Id, route: Route, reply: unknown): Loose {
	// Only gets here when the record is as asked for already.
	if (reply === SAME) return { changed: false };
	if (reply === false) throw unchanged(id);
	confirmed(id, reply);
	if (route.gives !== 'change') return { changed: true };
	const { ref, success } = Object(reply);
	// Such as "Order validated (Ref=CO2612-0001)".
	const named = /\(Ref=(\(PROV\d+\)|[^)]+)\)/.exec(
		String(Object(success).message),
	)?.[1];
	return given({
		changed: true,
		ref: named ?? (typeof ref === 'string' ? ref : undefined),
		status: stateOf(reply),
	});
}

// Read from a reply, which has passed no schema yet.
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

// Takes any reply and gives what the operation returns, which its schema checks after this.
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
	if (route.gives !== 'list' || !route.query?.includes('filter')) {
		// Without a warehouse Dolibarr moves no stock.
		const sent =
			args.idwarehouse === null ? { ...args, idwarehouse: undefined } : args;
		return {
			...route.send,
			...given(route.kind ? wire(route.kind, sent) : sent),
		};
	}
	const { filter, sort, order, ...rest } = args;
	// Only lists of these kinds take a filter.
	const kind = route.kind as Listed;
	return {
		...rest,
		// The input schema checked the conditions.
		sqlfilters: filter && conditions(kind, filter as readonly Condition[]),
		sortfield: sort && column(kind, String(sort)),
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
	await lineOf(ask, id, route, args);
	return changed(id, route, await ask(id, route, prepare(route, args)));
}

// ---- Operations with steps of their own --------------------------------------

/** Gets the record as it was read, when the operation starts from certain states only. */
// Each operation returns its own shape, which its schema checks after this.
type Step = (ask: Ask, args: Loose, id: Id, record: Loose) => Promise<unknown>;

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
// Arguments are looked up by name here. The input schema allows only the names in the table.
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
// Arguments are looked up by name here. The input schema allows only the names in the table.
const filesOf = (record: unknown) => {
	const found = FILES[String(record)];
	if (!found) throw new Error('Invalid record');
	return found;
};

const PAGE = 1000;
async function fileList(ask: Ask, id: Id, { record, id: owner }: Loose) {
	const files: Loose[] = [];
	for (let page = 0; ; page += 1) {
		const reply = await look(
			ask,
			id,
			'/documents',
			{
				modulepart: filesOf(record).part,
				id: owner,
				limit: PAGE,
				page: page || undefined,
			},
			['modulepart', 'id', 'limit', 'page'],
		);
		if (reply === EMPTY) return files;
		if (!Array.isArray(reply)) throw misshapen(id);
		const rows = rowsOf(reply);
		// A server that does not know pages gives the first one again.
		if (page && same(rows[0]?.fullname, files[0]?.fullname)) return files;
		files.push(...rows);
		if (rows.length < PAGE) return files;
	}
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
// Read from a reply, which has passed no schema yet.
function fileFrom(id: Id, reply: unknown) {
	const { content, filename, 'content-type': type } = Object(reply);
	const bytes = Buffer.from(
		typeof content === 'string' ? content : '',
		'base64',
	);
	if (!bytes.length)
		throw new Error(
			`Dolibarr ${id}: the server gave no file.${routes[id].riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
		);
	return toFileOutput(bytes, type || 'application/octet-stream', {
		filename: typeof filename === 'string' ? filename : undefined,
		maxBytes: MAX_FILE,
	});
}
const endOf = (name: string) => /\.\w+$/.exec(name)?.[0].toLowerCase();
const MB = 1024 * 1024;
const MAX_FILE = 20 * MB;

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
/** Dolibarr skips null for the record above, and takes 0 for none. */
const withNone = (args: Loose, name: string): Loose =>
	args[name] === null ? { ...args, [name]: 0 } : args;

const plain = async (ask: Ask, args: Loose, id: Id) => {
	const route: Route = routes[id];
	return finish(id, route, await ask(id, route, prepare(route, args)));
};

/** Fields that can change on an invoice that is no draft any more. The rest is what the customer has or what is booked. */
const LATE = ['id', 'note_public', 'note_private', 'ref_ext', 'array_options'];
async function draftFor(ask: Ask, id: Id, args: Loose) {
	const state = stateOf(await recordOf(ask, id, args));
	if (state === undefined) throw unsaid(id, 'in which state the record is');
	const fixed = Object.keys(given(args)).filter((name) => !LATE.includes(name));
	if (state !== 0 && fixed.length)
		throw refusal(
			id,
			409,
			`the invoice is no draft any more, so ${fixed.join(', ')} cannot change, only its notes, ref_ext and custom fields. Nothing was changed`,
		);
}

/** Less than this is rounding. */
const CENT = 0.005;
/** What is left to pay of an invoice, in the main currency. */
async function leftOf(ask: Ask, id: Id, args: Loose, invoice: Loose) {
	let left = Number(invoice.remaintopay ?? Number.NaN);
	if (id.startsWith('supplierInvoices.')) {
		// Dolibarr does not work it out for these.
		const booked = await look(ask, id, '/supplierinvoices/{id}/payments', {
			id: args.id,
		});
		left = Array.isArray(booked)
			? booked.reduce(
					(rest, one) => rest - Number(Object(one).amount ?? Number.NaN),
					Number(invoice.total_ttc ?? Number.NaN),
				)
			: Number.NaN;
	}
	if (!Number.isFinite(left)) throw unsaid(id, 'what is left to pay');
	return Number(left.toFixed(8));
}

/** Dolibarr marks an invoice as paid without a look at what is left to pay. */
const markPaid: Step = async (ask, args, id, invoice) => {
	if (args.close_code === undefined) {
		const left = await leftOf(ask, id, args, invoice);
		// What is left of a credit note is money that goes back.
		if ((Number(invoice.type) === 2 ? -left : left) > CENT)
			throw refusal(
				id,
				409,
				`${Math.abs(left)} is still open on it, in the main currency of this Dolibarr. Book the payment with ${id.split('.')[0]}.addPayment, or give close_code to close it all the same. Nothing was changed`,
			);
	}
	return plain(ask, args, id);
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

const BOOKED =
	'The goods may be booked all the same, so look at the order and stockMovements.list first.';

/** One service of a contract. */
function serviceOf(id: Id, contract: Loose, { lineid }: Loose) {
	const line = rowsOf(contract.lines).find((one) =>
		same(one.id ?? one.rowid, lineid),
	);
	if (!line) throw missing(id);
	return line;
}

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
	// The code has another name here than in the lists.
	'stockMovements.create': (ask, { inventorycode, ...args }, id) =>
		plain(ask, { ...args, movementcode: inventorycode }, id),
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
		plain(ask, { id: member, statut: STATES[String(state)]?.value }, id),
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
	'supplierInvoices.update': async (ask, args, id) => {
		await draftFor(ask, id, args);
		return plain(ask, args, id);
	},
	'supplierOrders.update': async (ask, args, id) => {
		// Dolibarr does not read this field, and empties it when it is not sent.
		if (args.ref_ext === undefined) {
			const held = await look(
				ask,
				id,
				'/supplierorders',
				{
					sqlfilters: `(t.rowid:=:${Number(args.id)}) and (t.ref_ext:!=:'')`,
					limit: 1,
				},
				['sqlfilters', 'limit'],
			);
			if (!Array.isArray(held)) throw unsaid(id, 'if ref_ext is in use');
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
	'invoices.update': async (ask, args, id) => {
		await draftFor(ask, id, args);
		const { ref_client, ...rest } = args;
		return plain(ask, { ...rest, ref_customer: ref_client }, id);
	},
	'invoices.markPaid': markPaid,
	'supplierInvoices.markPaid': markPaid,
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
		// By kind of record, or an empty list when there are none.
		if (!Array.isArray(reply) && !Object.keys(Object(reply)).length)
			throw misshapen(id);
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
		return given({
			amount: figure(id, opened),
			// Dolibarr names the open ones for invoices only.
			open:
				refsopened === undefined && args.kind !== 'invoices'
					? undefined
					: table(id, refsopened).map(([record, ref]) => ({
							id: Number(record),
							ref: String(ref),
						})),
		});
	},
	'products.getStock': async (ask, args, id) => {
		const reply = await ask(id, routes[id], args);
		const { stock_reel, stock_theorique, stock_warehouses } = Object(reply);
		return {
			stock_reel: figure(id, stock_reel),
			stock_theorique: figure(id, stock_theorique),
			warehouses: table(id, stock_warehouses).map(([warehouse, one]) => ({
				warehouse_id: Number(warehouse),
				stock: figure(id, Object(one).real),
			})),
		};
	},
	'thirdparties.removeRepresentative': async (ask, args, id) => {
		const rows = rowsOf(
			await look(ask, id, '/thirdparties/{id}/representatives', {
				id: args.id,
			}),
		);
		if (!rows.some((one) => same(one.id, args.representative_id)))
			throw missing(id);
		return changed(id, routes[id], await ask(id, routes[id], args));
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
	'supplierInvoices.addPayment': async (ask, args, id, invoice) => {
		const { paymentid, date, close, ...rest } = args;
		// Dolibarr books more than is left to pay without a word, so that is checked here.
		const left = await leftOf(ask, id, args, invoice);
		if (Number(args.amount) > left + CENT)
			throw refusal(
				id,
				409,
				'the payment is higher than what is left to pay. Nothing was changed',
			);
		// These versions book the whole invoice whatever the amount is.
		const status = Object(await look(ask, id, '/status', {}));
		const version = String(Object(status.success).dolibarr_version);
		if (
			Number(args.amount) < Number(invoice.total_ttc) - CENT &&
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
	'supplierOrders.receive': async (ask, args, id, order) => {
		const {
			line_id,
			qty,
			warehouse_id,
			price,
			comment,
			batch,
			eatby,
			sellby,
			close,
			delivery_comment,
		} = args;
		const line = rowsOf(order.lines).find((one) => same(one.id, line_id));
		if (!line) throw missing(id);
		if (!line.fk_product)
			throw refusal(
				id,
				409,
				'this line has no product, so nothing can be received for it. Nothing was changed',
			);
		const sent = ask(id, routes[id], {
			id: args.id,
			closeopenorder: Number(close ?? false),
			comment: delivery_comment ?? '',
			// Dolibarr books each line by itself, so there is only one to a call.
			lines: [
				{
					id: Number(line_id),
					fk_product: line.fk_product,
					qty,
					warehouse: warehouse_id,
					price: price ?? line.subprice,
					comment: comment ?? '',
					eatby: eatby === undefined ? '' : dayOf(eatby),
					sellby: sellby === undefined ? '' : dayOf(sellby),
					batch: batch ?? '',
					notrigger: 0,
				},
			],
		});
		const done = await sent
			.then((reply) => changed(id, routes[id], reply))
			.catch((error) => {
				const status = error instanceof ApiError ? error.status : 0;
				if (status >= 400 && status < 500 && status !== 409) throw error;
				// The goods are booked before the state of the order, which can fail by itself.
				if (error instanceof Error) error.message += ` ${BOOKED}`;
				throw error;
			});
		// The goods are booked, whether or not the order can be read again.
		const after = await recordOf(ask, id, args).catch(() => ({}));
		return given({ ...done, status: stateOf(after) });
	},
	'contracts.activateLine': async (ask, args, id) => {
		const route: Route = routes[id];
		const contract = await recordOf(ask, id, args);
		const line = serviceOf(id, contract, args);
		const state = stateOf(line);
		if (state === 4) return { changed: false };
		if (state === undefined || !stateOf(contract))
			throw refusal(
				id,
				409,
				'the contract is a draft, so its services cannot start yet. Validate it first. Nothing was changed',
			);
		// Dolibarr takes the end off a service when none is sent.
		return changed(
			id,
			route,
			await ask(
				id,
				route,
				given({
					dateend: Number(line.date_end) || undefined,
					...prepare(route, args),
				}),
			),
		);
	},
	'contracts.deactivateLine': async (ask, args, id) => {
		const route: Route = routes[id];
		const state = stateOf(serviceOf(id, await recordOf(ask, id, args), args));
		if (state === 5) return { changed: false };
		if (state !== 4)
			throw refusal(
				id,
				409,
				'this service is not running, so it cannot stop. Nothing was changed',
			);
		return changed(id, route, await ask(id, route, prepare(route, args)));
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
		return { balance: figure(id, typeof reply === 'object' ? balance : reply) };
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
		if (rest.amount_to !== undefined && !same(rest.amount_to, rest.amount)) {
			// Read from a reply, which has passed no schema yet.
			const currencies: unknown[] = [];
			for (const account of [rest.bankaccount_from_id, rest.bankaccount_to_id])
				currencies.push(
					Object(await look(ask, id, '/bankaccounts/{id}', { id: account }))
						.currency_code,
				);
			if (!currencies.every(Boolean))
				throw unsaid(id, 'the currencies of the accounts');
			// Dolibarr would book amount on both sides without a word.
			if (same(currencies[0], currencies[1]))
				throw refusal(
					id,
					409,
					'both accounts are in the same currency, so amount_to has to be left out. Nothing was changed',
				);
		}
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
		const wished = String(args.name ?? file.filename);
		const name = await ask(
			id,
			{ ...routes[id], body: 'json' },
			{
				filename: wished,
				modulepart: part,
				ref: String(byId ? args.id : ref),
				filecontent: Buffer.from(file.bytes).toString('base64'),
				fileencoding: 'base64',
				// A file with this name stays, and the upload is refused.
				overwriteifexists: 0,
			},
		);
		// Dolibarr may take some characters out of the name, never its ending.
		if (
			typeof name !== 'string' ||
			!name ||
			(endOf(wished) ? endOf(name) !== endOf(wished) : name !== wished)
		)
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

/** The reply to a change is the record as it is now, so it shows whether the state was taken over. */
// The record as the plugin returns it, before its schema checks it.
function kept(id: Id, { status }: Loose, record: unknown) {
	if (Object(record).status !== status)
		throw refusal(
			id,
			409,
			'the server answered, but the status is not the one asked for. Other fields may be saved. Check the outcome before retrying',
		);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const result = await work(resolved, id, args);
	if (args.status !== undefined && id.endsWith('.update'))
		kept(id, args, result);
	return result;
}

async function work(resolved: string, id: Id, args: Loose) {
	const ask = checked(connect(resolved), id, args);
	const route: Route = routes[id];
	const { done, record } = await begin(ask, id, args);
	if (done)
		return route.gives === 'record'
			? tidy(route.kind ?? 'dictionary', record)
			: given({ changed: false, ref: record.ref, status: stateOf(record) });
	const own = SPECIAL[id];
	if (own) return own(ask, args, id, record);
	if (id.endsWith('.updateLine') && id !== 'interventions.updateLine')
		return changeLine(ask, id, args);
	if (route.path.includes(PARENT)) return onLine(ask, id, args);
	const result = finish(
		id,
		route,
		await ask(id, asked(route), prepare(route, args)),
	);
	if (GONE.includes(id)) {
		const still = await recordOf(ask, id, args).catch(() => ({
			id: undefined,
		}));
		if (still.id)
			throw refusal(
				id,
				409,
				'Dolibarr did not delete it, although it says so. Another record may still use it',
			);
	}
	return result;
}
