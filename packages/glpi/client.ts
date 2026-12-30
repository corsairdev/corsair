import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Credentials } from './auth';
import { accessToken, forget } from './auth';
import { routes } from './endpoints/routes';
import { glpiEndpointOutputSchemas as outputs } from './endpoints/types';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without the page they were on. */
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
	// GLPI may live in a folder, such as example.org/glpi, so only its own pages are cut off.
	const folder = url.pathname
		.replace(
			/\/(?:(?:index|api|apirest|status|caldav)\.php|(?:front|ajax|marketplace|plugins|Helpdesk|ServiceCatalog|Form|Inventory|Session|Knowledgebase)(?=\/|$)).*$/,
			'',
		)
		.replace(/\/+$/, '');
	return url.origin + folder;
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
/** One request to the API of a server, signed in. */
export type Ask = (
	id: string,
	route: Route,
	args: Loose,
	// The body of a failed reply can be anything, and each operation has its own reply, which its schema checks later.
	problem?: (status: number, body: unknown, id: string) => Problem,
) => Promise<unknown>;

// GLPI answers 500, often without a word, when it does not want to save something.
const TAKEN = 'GLPI did not save it. This name or code may be there already';
const FAULTS: Partial<Record<Id, string>> = {
	'users.create': 'GLPI did not add the account. The username may be taken',
	'assetContracts.link':
		'GLPI did not add the link. The asset may be linked to this contract already',
	'projectTeam.add':
		'GLPI did not add the member, who may be on the team already',
	'installations.add':
		'GLPI did not add it. The version may be noted for this asset already',
	'financials.create':
		'GLPI did not add it. The asset may have financial data already, so try financials.update',
	'linkedArticles.link':
		'GLPI did not add the link. The article may be linked already',
	'dropdowns.create': TAKEN,
	'dropdowns.update': TAKEN,
	'locations.create': TAKEN,
	'locations.update': TAKEN,
	'itilCategories.create': TAKEN,
	'itilCategories.update': TAKEN,
	'articles.delete':
		'GLPI did not delete it. Articles below this one may have no other place',
	'documents.download':
		'GLPI has no file for this document. It may be only a link, which documents.get shows',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { detail, status: code } = Object(body);
	if (status === 403 && /API is disabled/i.test(String(detail)))
		return {
			text: 'the API of this server is off. An administrator switches it on under Setup > General > API',
		};
	if (status === 403 && id === 'approvals.answer')
		return {
			text: 'this account was not asked for it, or it has an answer already',
		};
	return {
		text:
			status === 500
				? (FAULTS as Record<string, string | undefined>)[id]
				: undefined,
		code: typeof code === 'string' ? code : undefined,
	};
}

/** Signs in and sends requests to one server. A token that ran out is renewed once. */
export function connect(resolved: string): Ask {
	const { baseUrl, key, oauth, clientId, clientSecret, username } =
		JSON.parse(resolved);
	const address = server(baseUrl);
	const send = async (
		token: string,
		...[id, route, args, explain = problem]: Parameters<Ask>
	) => {
		let stale = false;
		try {
			return await run(
				id,
				route,
				{
					base: `${address}/api.php/v2.3`,
					headers: { Authorization: `Bearer ${token}` },
					secrets: [token, key, clientSecret].filter(Boolean),
				},
				args,
				(status, body, name) => {
					// A token the server cannot read at all is answered with 400.
					stale =
						status === 400 &&
						/^Invalid OAuth token/i.test(String(Object(body).title));
					return explain(status, body, name);
				},
			);
		} catch (error) {
			if (!stale) throw error;
			throw new ApiError(
				{ method: route.method, url: id },
				{
					url: id,
					ok: false,
					status: 401,
					statusText: 'Request failed',
					body: undefined,
				},
				`GLPI ${id} failed (401): the credentials were not accepted.`,
			);
		}
	};
	if (oauth) return (...request) => send(key, ...request);
	const credentials: Credentials = {
		server: address,
		clientId,
		clientSecret,
		username,
		password: key,
	};
	return async (...request) => {
		const token = await accessToken(credentials);
		try {
			return await send(token, ...request);
		} catch (error) {
			if (!(error instanceof ApiError && error.status === 401)) throw error;
			// The server turned the request away before doing anything, so it is sent once more.
			await forget(credentials, token);
			return send(await accessToken(credentials), ...request);
		}
	};
}

type Condition = {
	field: string;
	op: string;
	value?: string | number | boolean | readonly (string | number)[];
};
const SIGNS: Record<string, string> = {
	eq: '==',
	ne: '!=',
	lt: '=lt=',
	lte: '=le=',
	gt: '=gt=',
	gte: '=ge=',
	contains: '=ilike=',
	in: '=in=',
	isEmpty: '=empty=',
	isNotEmpty: '=notempty=',
};

/** GLPI reads a filter as text, so a value goes in quotes and cannot end them. */
function quote(value: string) {
	const mark = value.includes('"') ? "'" : '"';
	if (value.includes(mark) || /[\u0000-\u001f\u007f]/.test(value))
		throw new Error(
			'Invalid filter: a value cannot hold both kinds of quotation marks or a line break. Nothing was sent.',
		);
	return mark + value.replaceAll('\\', '\\\\') + mark;
}

function term({ field, op, value }: Condition) {
	const start = field + SIGNS[op];
	if (op === 'isEmpty' || op === 'isNotEmpty') return start;
	if (op === 'contains') {
		const text = String(value);
		if (text.includes('*'))
			throw new Error(
				'Invalid filter: contains cannot look for a star. It finds the text anywhere in the field already; eq compares the whole field. Nothing was sent.',
			);
		// GLPI turns * into the % of SQL, which stands for any text. _ stands for any character, so both are escaped.
		return `${start}${quote(`*${text.replace(/[\\%_]/g, (sign) => (sign === '%' ? '\\*' : `\\${sign}`))}*`)}`;
	}
	if (Array.isArray(value)) {
		const list = value.map(String);
		if (list.some((item) => !/^[\p{L}\p{N} _.:@/+-]+$/u.test(item)))
			throw new Error(
				'Invalid filter: in takes values of letters, digits, spaces and - _ . : @ / + only. Use eq for others. Nothing was sent.',
			);
		return `${start}(${list.map((item) => (/^\d+$/.test(item) ? item : `"${item}"`)).join(',')})`;
	}
	return start + (typeof value === 'string' ? quote(value) : String(value));
}

/** The conditions of the caller. Without one about the trash, what is in it stays out. */
function select(route: Route, filter: readonly Condition[] = []) {
	const terms = filter.map(term);
	const named = (field: string) => filter.some((one) => one.field === field);
	if (route.bin && !named('is_deleted')) terms.push('is_deleted==false');
	if (route.templates) terms.push('is_template==false');
	return terms.length ? terms.join(';') : undefined;
}

const TYPES: Record<string, string> = {
	Ticket: '/Assistance/Ticket',
	Change: '/Assistance/Change',
	Problem: '/Assistance/Problem',
	User: '/Administration/User',
	Project: '/Project',
	ProjectTask: '/Project/Task',
	License: '/Management/License',
	Contract: '/Management/Contract',
	Supplier: '/Management/Supplier',
	Budget: '/Management/Budget',
	Domain: '/Management/Domain',
	Document: '/Management/Document',
};

function prepare(id: Id, route: Route, args: Loose): [Route, Loose] {
	if (route.list) {
		const { filter, sort, order, ...rest } = args;
		return [
			route,
			{
				...rest,
				// The input schema checked the conditions.
				filter: select(route, filter as readonly Condition[] | undefined),
				sort: sort && `${sort}:${order ?? 'asc'}`,
			},
		];
	}
	switch (id) {
		case 'team.add':
		case 'team.remove': {
			const { member_type, member_id, ...rest } = args;
			return [route, { ...rest, type: member_type, id: member_id }];
		}
		case 'approvals.answer': {
			const { decision, ...rest } = args;
			return [route, { ...rest, status: decision === 'accept' ? 3 : 4 }];
		}
		case 'trash.restore':
		case 'trash.purge': {
			const { itemtype, id: record } = args;
			const path = `${TYPES[String(itemtype)] ?? `/Assets/${itemtype}`}/{id}`;
			return id === 'trash.purge'
				? [
						{ ...route, path, query: ['force'] },
						{ id: record, force: true },
					]
				: [
						{ ...route, path },
						{ id: record, is_deleted: false },
					];
		}
	}
	// GLPI skips a null, and takes 0 for no record.
	return [
		route,
		Object.fromEntries(
			Object.entries(args).map(([name, value]) => [
				name,
				value === null ? 0 : value,
			]),
		),
	];
}

function missing(id: Id) {
	return new ApiError(
		{ method: 'GET', url: id },
		{
			url: id,
			ok: false,
			status: 404,
			statusText: 'Request failed',
			body: undefined,
		},
		`GLPI ${id} failed (404): there is no such record here.${routes[id].method === 'GET' ? '' : ' Nothing was changed.'}`,
	);
}

// Ids come as numbers and as texts, from arguments and from replies that have passed no schema yet.
const same = (a: unknown, b: unknown) => String(a) === String(b);

const read = (path: string): Route => ({
	method: 'GET',
	path,
	riskLevel: 'read',
	description: 'Read before a change',
});

/** Locking or deleting the account of this connection would end it. */
// An id from the arguments, which are looked up by name here.
async function notSelf(ask: Ask, id: Id, record: unknown) {
	const session = await ask('session.get', read('/session'), {});
	if (same(Object(session).user_id, record))
		throw new Error(
			`GLPI ${id} was refused: this is the account Corsair uses here. Nothing was changed.`,
		);
}

/** GLPI deletes for good also what is not in the trash. */
// An id from the arguments, which are looked up by name here.
async function inTrash(ask: Ask, path: string, id: unknown) {
	const record = await ask('trash.purge', read(path), { id });
	if (Object(record).is_deleted !== true)
		throw new Error(
			'GLPI trash.purge was refused: this record is not in the trash. Nothing was changed. Move it there with its delete operation first.',
		);
}

/** GLPI changes and deletes an entry also when the record in the path is another one, and says that it worked. */
async function guard(ask: Ask, id: Id, route: Route, args: Loose) {
	const look = (path: string, query: string[] = [], more: Loose = {}) =>
		ask(
			id,
			{
				...route,
				method: 'GET',
				path,
				query,
				body: undefined,
				riskLevel: 'read',
				empty: false,
			},
			{ ...args, ...more },
		);
	const { path } = route;
	if (id === 'team.remove') {
		const team = await look(path);
		if (!Array.isArray(team)) throw missing(id);
		const { member_type, member_id, role } = args;
		if (
			!team.some(
				(one) =>
					one?.type === member_type &&
					one.role === role &&
					same(one.id, member_id),
			)
		)
			throw missing(id);
		return;
	}
	if (id === 'projectTeam.remove') {
		// 20 pages hold more members than any project has.
		for (let page = 0, start = 0; page < 20; page += 1) {
			const team = await look(
				'/Project/{project_id}/TeamMember',
				['start', 'limit'],
				{ start, limit: 1000 },
			);
			if (!Array.isArray(team) || !team.length) break;
			if (team.some((one) => same(one?.id, args.id))) return;
			start += team.length;
		}
		throw missing(id);
	}
	const found = await look(path);
	if (id.startsWith('costs.')) checkCost(id, args, found);
}

/** Only for a cost does GLPI also answer a read under another record. */
// Read from a reply, which has passed no schema yet.
function checkCost(id: Id, { itemtype, items_id }: Loose, cost: unknown) {
	const parent = Object(cost)[String(itemtype).toLowerCase()];
	if (!same(Object(parent).id, items_id)) throw missing(id);
}

/** In these lists GLPI wraps each entry as { type, item }. */
const ENTRIES: ReadonlySet<Id> = new Set([
	'timeline.list',
	'followups.list',
	'ticketTasks.list',
	'solutions.list',
	'approvals.list',
	'attachments.list',
]);
/** A kind of entry GLPI failed to read stands in the list as the parts of its error, which are no objects. */
// Read from a reply, which has passed no schema yet.
function unwrap(id: Id, reply: unknown) {
	const { items, ...rest } = Object(reply);
	if (!Array.isArray(items)) return reply;
	const good = items.filter(
		(entry) => entry && Object(entry.item) === entry.item,
	);
	const unread = new Set(
		items.filter((entry) => !good.includes(entry)).map((entry) => entry?.type),
	);
	if (id === 'timeline.list')
		return {
			...rest,
			items: good,
			...(unread.size && { unread: [...unread] }),
		};
	if (unread.size)
		throw new Error(
			`GLPI ${id}: the server could not read this list for this account.`,
		);
	return { ...rest, items: good.map((entry) => entry.item) };
}

/** What each kind of entry in a timeline is, by the operation that lists only that kind. */
const KINDS: Record<string, z.ZodType> = {
	Followup: outputs['followups.list'].shape.items.element,
	Task: outputs['ticketTasks.list'].shape.items.element,
	Solution: outputs['solutions.list'].shape.items.element,
	Validation: outputs['approvals.list'].shape.items.element,
	Document: outputs['attachments.list'].shape.items.element,
};

/** The record an entry belongs to, which can be the root entity, and a text of the user's own. */
const KEPT = ['items_id', 'external_id'];

/** GLPI knows 0 as "no record". Only for entities is it a real one, the root. */
// A single field of a reply that has passed no schema yet.
const none = (value: unknown) => value === 0 || value === '0';

/**
 * Puts null where a record points to none. The schema says which fields point to a record, because
 * the 0 of a duration or a status is a real one.
 */
// Goes through a whole reply of any shape, which has passed no schema yet.
function unlinked(id: Id, schema: z.core.$ZodType, value: unknown): unknown {
	if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable)
		return unlinked(id, schema.unwrap(), value);
	if (schema instanceof z.ZodArray)
		return Array.isArray(value)
			? value.map((one) => unlinked(id, schema.element, one))
			: value;
	if (
		!(schema instanceof z.ZodObject) ||
		Object(value) !== value ||
		Array.isArray(value)
	)
		return value;
	const { shape } = schema;
	return Object.fromEntries(
		// The check above leaves only objects.
		Object.entries(value as Loose).map(([name, one]) => {
			if (!Object.hasOwn(shape, name)) return [name, one];
			if (!none(one)) return [name, unlinked(id, shape[name], one)];
			if (name.endsWith('_id')) return [name, KEPT.includes(name) ? one : null];
			if (!points(shape[name])) return [name, one];
			const root =
				name.endsWith('entity') ||
				(name === 'parent' && id.startsWith('entities.'));
			return [name, root ? { id: 0 } : null];
		}),
	);
}
const points = (schema: z.core.$ZodType): boolean =>
	schema instanceof z.ZodOptional || schema instanceof z.ZodNullable
		? points(schema.unwrap())
		: schema instanceof z.ZodObject;

export async function send(resolved: string, id: Id, args: Loose) {
	const reply = unlinked(id, outputs[id], await answer(resolved, id, args));
	if (id !== 'timeline.list') return reply;
	const { items, ...rest } = Object(reply);
	if (!Array.isArray(items)) return reply;
	return {
		...rest,
		items: items.map((entry) => {
			const { type, item } = Object(entry);
			const kind = KINDS[String(type)];
			return kind ? { ...entry, item: unlinked(id, kind, item) } : entry;
		}),
	};
}

async function answer(resolved: string, id: Id, args: Loose) {
	const ask = connect(resolved);
	const route: Route = routes[id];
	const nested =
		/\{(?:items_id|software_id|article_id)\}\/.+\{id\}$/.test(route.path) &&
		(route.method === 'PATCH' || route.method === 'DELETE');
	if (nested || id === 'team.remove' || id === 'projectTeam.remove')
		await guard(ask, id, route, args);
	if (id === 'users.delete' || id === 'users.setActive')
		await notSelf(ask, id, args.id);
	const [there, given] = prepare(id, route, args);
	if (id === 'trash.purge') await inTrash(ask, there.path, args.id);
	const reply = await ask(id, there, given);
	if (ENTRIES.has(id)) return unwrap(id, reply);
	if (id === 'costs.get') checkCost(id, args, reply);
	return reply;
}
