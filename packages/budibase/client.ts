import { ApiError } from 'corsair/http';
import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import { HIDDEN, hide, hideText, refuseMarks, secretName } from './hide';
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
	// What follows is a page of Budibase, unless the server lives under a path.
	return (
		url.origin +
		(/^((?:\/(?!(?:builder|app|apps|app-chat|api|embed)(?:\/|$))[\w.-]+)*)(?:\/(?:builder|app|apps|app-chat|api|embed)(?:\/|$)|\/?$)/.exec(
			url.pathname,
		)?.[1] ?? '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What the server says in words, what it means here, and the status it should have had.
const SAYS: readonly [says: RegExp, meaning: string, status?: number][] = [
	[/no user info found|invalid api key/i, 'the API key was not accepted', 401],
	[/app id conflict/i, 'the workspace does not fit'],
	[
		/usage limit exceeded/i,
		'the licence of this Budibase allows no more of these',
		402,
	],
	[
		/license required|enterprise license|feature disabled/i,
		'this needs a paid licence of Budibase',
		402,
	],
	[
		/name is already in use/i,
		'there is a workspace with this name already',
		409,
	],
	[
		/url is already in use/i,
		'there is a workspace with this address already',
		409,
	],
	[/has not been published/i, 'the workspace is not published', 409],
	[
		/^(app|workspace) not found|^missing$|database does not exist/i,
		'there is no such workspace or record, or this key cannot see it',
		404,
	],
	[
		/column type has changed/i,
		'the type of a column cannot be changed, add a new column instead',
		400,
	],
	[
		/rename a linked column/i,
		'a column that refers to another table cannot be renamed',
		400,
	],
	[
		/overwrite existing column/i,
		'there is a column with this name already',
		409,
	],
	[/unable to sort by/i, 'there is no such column to sort by', 400],
	[
		/no view found|^view .* not found|reading 'groups'/i,
		'there is no such view, see views.search',
		404,
	],
	[
		/unable to find table|table not found|unable to find related table/i,
		'there is no such table, or it is gone from the connected database, see tables.search',
		404,
	],
	[
		/record already linked/i,
		'one of these rows belongs to another row already',
		409,
	],
	[
		/couldn't be found|^row not found/i,
		'there is no such row, see rows.search',
		404,
	],
	[/invalid filter/i, 'a filter names a column that is not there'],
	[
		/^to make field/i,
		'a column can only be required when all views of the table show it and let people write in it',
	],
	[
		/^you can't (hide|make)/i,
		'a required column has to stay visible and writable in this view',
	],
	[
		/^invalid (number|bigint|boolean|date\w*) value|^invalid .*value/i,
		'a value does not fit the type of its column',
		422,
	],
	[
		/email .*(already|in use)|already in use/i,
		'there is a user with this email already',
		409,
	],
	[
		/password must be|password.*characters/i,
		'the password is too short or too long for this server',
		400,
	],
	[
		/its own api key/i,
		'this is the user of the API key, who cannot be deleted with it',
	],
	[
		/search is temporarily unavailable/i,
		'the search of Budibase does not run at the moment',
	],
	[
		/duplicate key/i,
		'the connected database has a row with this key already',
		409,
	],
	[
		/violates|constraint/i,
		'the connected database does not accept these values',
		400,
	],
];

// The body has passed no schema. Only names of columns are repeated from it.
function problem(_status: number, body: unknown): Problem {
	const { message, validationErrors } = Object(body) as Loose;
	const says = String(message ?? '').slice(0, 2000);
	const columns = Object.keys(Object(validationErrors));
	if (columns.length)
		return {
			text: 'a value does not fit its column',
			fields: columns,
			status: 422,
		};
	const found = SAYS.find(([words]) => words.test(says));
	return {
		text: found?.[1],
		status: found?.[2],
		// Such as "body.name" is required, or To make field "city" required. A value can stand in quotes, too.
		fields: [
			...says.matchAll(/(?:^|field |hide |make )"([\w.[\]]{1,64})"/gi),
		].map(([, name]) => name),
	};
}

/** Rows are what was asked for. Only what a column calls a password, token or the like is hidden. */
// Rows have passed no schema: their columns are up to the customer.
function shownRow(value: unknown, name = ''): unknown {
	// A column called key names a thing, and in a file it is the place in the storage.
	if (secretName(name) && !/^keys?$/i.test(name)) return hide(value, name);
	if (Array.isArray(value)) return value.map((item) => shownRow(item));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => [key, shownRow(item, key)]),
	);
}

/**
 * What a saved query is for, without the texts in it. Every database ends a quoted text or a comment in
 * its own way, so SQL is shown up to the first one. Of an address, only the server is shown.
 */
// A query has passed no schema yet.
function savedQuery(query: Loose): Loose {
	const { sql, path } = Object(query.fields);
	const end =
		typeof sql === 'string' ? sql.search(/["'#]|--|\/\*|\$\w*\$/) : -1;
	const host = /^(https?:\/\/)([\w.-]+(?::\d+)?)(?=[/?#]|$)/i.exec(
		String(path ?? ''),
	);
	return {
		...pick(query, ['_id', 'name', 'datasourceId', 'queryVerb']),
		parameters: list(query.parameters ?? [], 'parameters').map((item) => {
			const shown = pick(item, ['name', 'default']);
			return String(shown.default ?? '').includes('://')
				? { ...shown, default: HIDDEN }
				: hide(shown);
		}),
		...(typeof sql === 'string' && {
			sql:
				hideText(end < 0 ? sql : sql.slice(0, end)) + (end < 0 ? '' : HIDDEN),
		}),
		...(host && { server: `${host[1]}${host[2]}` }),
	};
}

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: unknown, fields: readonly string[]): Loose {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(
			([name, item]) => fields.includes(name) && item !== null,
		),
	);
}

const list = (value: unknown, what: string): Loose[] => {
	if (!Array.isArray(value)) throw new Error(`The ${what} could not be read.`);
	return value.map((item) => Object(item));
};

const data = (reply: unknown): Loose => Object(Object(reply).data);

function columnOf(value: unknown): Loose {
	const {
		type,
		constraints,
		autocolumn,
		dateOnly,
		tableId,
		fieldName,
		relationshipType,
	} = Object(value);
	const { inclusion, presence } = Object(constraints);
	return {
		...pick(value, ['name', 'type', 'formula', 'externalType']),
		...(autocolumn === true && { automatic: true }),
		...((presence === true || Object(presence).allowEmpty === false) && {
			required: true,
		}),
		...(Array.isArray(inclusion) &&
			inclusion.length > 0 && { options: inclusion }),
		...(dateOnly === true && { date_only: true }),
		...(type === 'link' && {
			to_table: tableId,
			to_column: fieldName,
			relation:
				Object.keys(RELATION).find(
					(name) => RELATION[name] === relationshipType,
				) ?? relationshipType,
		}),
	};
}

// Budibase names a relation by how many rows here a row there can have.
const RELATION: Record<string, string> = {
	many_to_many: 'many-to-many',
	to_one: 'one-to-many',
	to_many: 'many-to-one',
};

const tableOf = (value: unknown): Loose => ({
	...pick(value, ['_id', 'name', 'primaryDisplay']),
	connected_database: String(Object(value)._id).startsWith('datasource_'),
	columns: Object.values(Object(Object(value).schema)).map(columnOf),
});

/** Its table is a part of the id of a view. */
const tableOfView = (id: unknown) =>
	/^view_(.+)_[0-9a-f]{32}$/.exec(String(id))?.[1];

const CALCULATION = ['calculationType', 'field', 'distinct'];
const VIEW_COLUMN = [
	'visible',
	'readonly',
	'width',
	'order',
	'icon',
	'columns',
	...CALCULATION,
];

function viewOf(value: unknown): Loose {
	const { id, schema, query, sort } = Object(value);
	const columns = Object.entries(Object(schema)).filter(
		([, item]) => Object(item).visible === true,
	);
	const place = ([, item]: [string, unknown]) =>
		Object(item).order ?? Number.MAX_SAFE_INTEGER;
	return {
		...pick(value, ['id', 'name', 'type', 'primaryDisplay', 'sort']),
		table_id: tableOfView(id),
		columns: columns
			.filter(([, item]) => !Object(item).calculationType)
			.sort((a, b) => place(a) - place(b))
			.map(([name, item]) => ({
				name,
				...pick(item, ['type', 'width']),
				...(Object(item).readonly === true && { read_only: true }),
			})),
		...(Object(value).type === 'calculation' && {
			calculations: columns
				.filter(([, item]) => Object(item).calculationType)
				.map(([name, item]) => ({
					name,
					type: Object(item).calculationType,
					column: Object(item).field,
					...(Object(item).distinct === true && { distinct: true }),
				})),
		}),
		...(Object.keys(Object(query)).length > 0 && { query }),
	};
}

const USER = [
	'_id',
	'email',
	'firstName',
	'lastName',
	'status',
	'builder',
	'admin',
	'roles',
	'userGroups',
	'forceResetPassword',
	'message',
];
const WORKSPACE = ['_id', 'name', 'url', 'status', 'version', 'lockedBy'];

/** Budibase shows no more related rows than this. */
const MOST_RELATED = 500;

// Budibase says so when nothing limits a number.
const NO_LIMIT = Number.MAX_SAFE_INTEGER;

/** The counts come in the text format of Prometheus. */
function metricsOf(text: unknown) {
	const about = new Map<string, string>();
	const found: Loose[] = [];
	for (const line of String(text).split('\n')) {
		const help = /^# HELP (\S+) (.+)$/.exec(line);
		if (help) about.set(String(help[1]), String(help[2]).trim());
		const [, name, value] = /^([a-z]\w*)\s+(\S+)$/i.exec(line.trim()) ?? [];
		if (!name || !Number.isFinite(Number(value))) continue;
		found.push({
			name,
			...(Number(value) >= NO_LIMIT
				? { unlimited: true }
				: { value: Number(value) }),
			...(about.has(name) && { description: about.get(name) }),
		});
	}
	if (!found.length) throw new Error('The counts could not be read.');
	return { metrics: found };
}

/** The record that comes back is what says that a change was made. It has no id when a connected database kept a row. */
// The reply has passed no schema yet.
function confirm(id: Id, reply: unknown, record: unknown, users: unknown) {
	const { _id, id: viewId, status, userIds } = data(reply);
	const made = /\.create$/.test(id);
	const done =
		id === 'workspaces.publish'
			? status === 'SUCCESS'
			: id === 'workspaces.unpublish' || id === 'views.delete'
				? reply === null || JSON.stringify(reply) === '{}'
				: id === 'queries.execute'
					? // Budibase makes a list of whatever a query gives.
						Array.isArray(Object(reply).data)
					: id.startsWith('roles.')
						? Array.isArray(userIds) &&
							userIds.length > 0 &&
							JSON.stringify([...userIds].sort()) === JSON.stringify(users)
						: id.startsWith('views.')
							? typeof viewId === 'string' && (made || viewId === record)
							: typeof _id === 'string' &&
								(made || record === undefined || _id === record);
	if (!done)
		throw new Error(
			`Budibase answered ${id}, but not with what it says when it is done. Check the outcome before retrying.`,
		);
}

// The reply has passed no schema yet.
function show(id: Id, reply: unknown): unknown {
	if (/^(rows|server)\.|^queries\.execute$/.test(id)) return shape(id, reply);
	return hide(shape(id, reply));
}

function shape(id: Id, reply: unknown): unknown {
	switch (id) {
		case 'workspaces.search':
			return list(Object(reply).data, 'workspaces').map((item) =>
				pick(item, WORKSPACE),
			);
		case 'workspaces.get':
		case 'workspaces.create':
		case 'workspaces.update':
			return pick(data(reply), WORKSPACE);
		case 'workspaces.publish':
			return pick(data(reply), ['_id', 'status', 'appUrl']);
		case 'workspaces.unpublish':
			return { message: 'Taken offline' };
		case 'workspaces.listGroups':
			return list(Object(reply).data, 'groups').map((item) =>
				pick(item, ['_id', 'name', 'isDefault', 'managedByScim']),
			);
		case 'workspaces.delete':
		case 'tables.delete':
		case 'views.delete':
		case 'rows.delete':
		case 'users.delete':
			return { message: 'Deleted' };
		case 'tables.search':
			return list(Object(reply).data, 'tables').map(tableOf);
		case 'tables.get':
		case 'tables.create':
		case 'tables.update':
		case 'tables.updateColumn':
		case 'tables.renameColumn':
		case 'tables.deleteColumns':
			return tableOf(data(reply));
		case 'rows.search':
		case 'rows.searchView':
			return {
				rows: shownRow(list(Object(reply).data, 'rows')),
				...pick(reply, ['hasNextPage', 'bookmark']),
			};
		case 'rows.get':
		case 'rows.create':
		case 'rows.update':
			return { row: shownRow(data(reply)) };
		case 'views.search':
			return list(Object(reply).data, 'views').map(viewOf);
		case 'views.get':
		case 'views.create':
		case 'views.update':
			return viewOf(data(reply));
		case 'queries.search':
			return list(Object(reply).data, 'queries').map(savedQuery);
		case 'queries.execute': {
			const { data: found, pagination } = Object(reply);
			return { data: shownRow(found), ...(pagination && { pagination }) };
		}
		case 'users.search':
			return list(Object(reply).data, 'users').map((user) => pick(user, USER));
		case 'users.get':
		case 'users.create':
		case 'users.update':
		case 'users.setPassword':
			return pick(data(reply), USER);
		case 'roles.assign':
		case 'roles.unassign':
			return { user_ids: data(reply).userIds, changed: true };
		case 'server.getMetrics':
			return metricsOf(reply);
	}
	return reply;
}

type Filter = {
	column: string;
	operator: string;
	value?: unknown;
	from?: unknown;
	to?: unknown;
};

const OPERATOR: Record<string, string> = {
	equal: 'equal',
	not_equal: 'notEqual',
	starts_with: 'string',
	contains_text: 'fuzzy',
	one_of: 'oneOf',
	not_one_of: 'notOneOf',
	has_all: 'contains',
	has_none: 'notContains',
	has_any: 'containsAny',
	between: 'range',
	empty: 'empty',
	not_empty: 'notEmpty',
};

/** Filters as the search takes them. */
function queryOf(filters: Filter[], match: unknown) {
	return {
		[match === 'any' ? '$or' : '$and']: {
			conditions: filters.map(({ column, operator, value, from, to }) =>
				operator === 'has_none'
					? {
							// With several values at once, Budibase leaves out only rows that have all of them.
							$and: {
								conditions: (value as unknown[]).map((one) => ({
									notContains: { [column]: [one] },
								})),
							},
						}
					: {
							[String(OPERATOR[operator])]: {
								[column]:
									operator === 'between'
										? {
												...(from !== undefined && { low: from }),
												...(to !== undefined && { high: to }),
											}
										: (value ?? null),
							},
						},
			),
		},
	};
}

/** Filters as a view keeps them. */
function viewQuery(given: Filter[], match: unknown) {
	if (
		match === 'any' &&
		given.some(
			({ operator, value }) =>
				operator === 'has_none' && (value as unknown[]).length > 1,
		)
	)
		throw new Error(
			'With match any, has_none takes one value in a view, so nothing was changed.',
		);
	const filters = given.flatMap((filter) =>
		filter.operator === 'has_none'
			? (filter.value as unknown[]).map((one) => ({ ...filter, value: [one] }))
			: [filter],
	);
	return {
		logicalOperator: 'all',
		onEmptyFilter: 'all',
		groups: filters.length
			? [
					{
						logicalOperator: match === 'any' ? 'any' : 'all',
						filters: filters.map(({ column, operator, value }) => ({
							operator: OPERATOR[operator],
							field: column,
							value: value ?? null,
						})),
					},
				]
			: [],
	};
}

/** The server shows the filters of a view as a search, but takes them the way a view keeps them. */
// The view has passed no schema yet.
function keptQuery(query: unknown) {
	const unreadable = () =>
		new Error(
			'This view has filters that this plugin cannot send back, so nothing was changed. Give filters for it.',
		);
	/** The one entry of an object. */
	const only = (value: unknown): [string, unknown] => {
		const [entry, more] = Object.entries(Object(value));
		if (!entry || more) throw unreadable();
		return entry;
	};
	const parts = (value: unknown) => {
		const { onEmptyFilter: _, ...rest } = Object(value);
		const [sign, inner] = only(rest);
		if (sign !== '$and' && sign !== '$or') throw unreadable();
		return {
			logicalOperator: sign === '$or' ? 'any' : 'all',
			conditions: list(Object(inner).conditions, 'filters'),
		};
	};
	const { onEmptyFilter = 'all', ...rest } = Object(query);
	if (!Object.keys(rest).length)
		return { logicalOperator: 'all', onEmptyFilter, groups: [] };
	const all = parts(rest);
	return {
		logicalOperator: all.logicalOperator,
		onEmptyFilter,
		groups: all.conditions.map((group) => {
			const inner = parts(group);
			return {
				logicalOperator: inner.logicalOperator,
				filters: inner.conditions.map((condition) => {
					const [operator, columns] = only(condition);
					const [field, value] = only(columns);
					if (
						operator === 'range' ||
						!Object.values(OPERATOR).includes(operator)
					)
						throw unreadable();
					// Budibase numbers a column that comes several times.
					return { operator, field: field.replace(/^\d+:/, ''), value };
				}),
			};
		}),
	};
}

type NewColumn = {
	name: string;
	type: string;
	required?: boolean;
	options?: string[];
	date_only?: boolean;
	formula?: string;
	to_table?: string;
	to_column?: string;
	relation?: string;
};

function newColumn(column: NewColumn): Loose {
	const { name, type } = column;
	if (type === 'auto_id')
		return {
			name,
			type: 'number',
			subtype: 'autoID',
			autocolumn: true,
			constraints: { type: 'number', presence: false },
		};
	const kind: Record<string, string> = {
		number: 'number',
		boolean: 'boolean',
		array: 'array',
		attachment: 'array',
		link: 'array',
	};
	return {
		name,
		type,
		constraints: {
			type: kind[type] ?? 'string',
			...(column.options && { inclusion: column.options }),
			...(column.required && { presence: { allowEmpty: false } }),
		},
		...(column.date_only && { dateOnly: true }),
		...(type === 'formula' && {
			formula: column.formula,
			formulaType: 'dynamic',
		}),
		...(type === 'link' && {
			tableId: column.to_table,
			fieldName: column.to_column,
			relationshipType: RELATION[String(column.relation)],
		}),
	};
}

type ViewColumn = { name: string; read_only?: boolean; width?: number };
type Calculation = {
	name: string;
	type: string;
	column: string;
	distinct?: boolean;
};

const viewColumns = (columns: ViewColumn[]) =>
	Object.fromEntries(
		columns.map(({ name, read_only, width }, order) => [
			name,
			{
				visible: true,
				order,
				...(read_only && { readonly: true }),
				...(width && { width }),
			},
		]),
	);

const viewCalculations = (calculations: Calculation[]) =>
	Object.fromEntries(
		calculations.map(({ name, type, column, distinct }) => [
			name,
			{
				visible: true,
				calculationType: type,
				field: column,
				...(distinct && { distinct: true }),
			},
		]),
	);

/** Columns that a view needs to choose, sort or calculate its rows. */
// The view has passed no schema yet.
function columnsUsed(view: Loose) {
	const found: unknown[] = [Object(view.sort).field];
	for (const column of Object.values(Object(view.schema)))
		found.push(Object(column).calculationType && Object(column).field);
	const walk = (query: unknown) => {
		for (const [name, inner] of Object.entries(Object(query))) {
			if (name === '$and' || name === '$or') {
				const { conditions } = Object(inner);
				if (Array.isArray(conditions)) conditions.forEach(walk);
			} else if (inner && typeof inner === 'object')
				found.push(
					...Object.keys(inner).map((column) => column.replace(/^\d+:/, '')),
				);
		}
	};
	walk(view.query);
	return found.filter(Boolean).map(String);
}

const twice = (names: string[]) =>
	names.find((name, at) => names.indexOf(name) !== at);

/** The parts of a formula that are worked out. JavaScript stands in it encoded. */
const codeOf = (formula: unknown) =>
	[...String(formula ?? '').matchAll(/\{\{([\s\S]*?)\}\}/g)].map(
		([, inside = '']) => {
			const script = /^\s*js\s+["']([\w+/=]*)["']\s*$/.exec(inside)?.[1];
			return script === undefined
				? { text: inside, js: false }
				: { text: Buffer.from(script, 'base64').toString('utf8'), js: true };
		},
	);
const COMMENT = /\/\*[^]*?(?:\*\/|$)|\/\/[^\n]*/y;
const TEXT = /"(?:[^"\\\n]|\\[^])*"|'(?:[^'\\\n]|\\[^])*'|`[^`\\$]*`/y;
const PATTERN = /\/(?:[^\\/[\n]|\\.|\[(?:[^\]\\\n]|\\.)*\])+\/[a-z]*/y;
/** A script without its comments and texts: "" stands for a plain text, '' for one with escapes. */
function bare(code: string) {
	let out = '';
	let at = 0;
	// How many braces are open in each part ${...} of a text.
	const parts: number[] = [];
	const take = (what: RegExp) => {
		what.lastIndex = at;
		const found = what.exec(code)?.[0];
		at += found?.length ?? 0;
		return found;
	};
	const template = () => {
		for (; at < code.length; at += 1) {
			if (code[at] === '\\') at += 1;
			else if (code[at] === '`') break;
			else if (code.startsWith('${', at)) {
				parts.push(0);
				out += '(';
				at += 2;
				return;
			}
		}
		at += 1;
	};
	while (at < code.length) {
		if (take(COMMENT) !== undefined) {
			out += ' ';
			continue;
		}
		const text = take(TEXT);
		if (text !== undefined) {
			out += text.includes('\\') ? "''" : '""';
			continue;
		}
		// After a value, a slash divides.
		if (
			/(?:^|[=(,:[!&|?{};+*%~^<>-]|\breturn)\s*$/.test(out.slice(-20)) &&
			take(PATTERN) !== undefined
		) {
			out += "''";
			continue;
		}
		const sign = code[at]!;
		at += 1;
		const last = parts.length - 1;
		if (sign === '`') template();
		else if (sign === '}' && parts[last] === 0) {
			parts.pop();
			out += ')';
			template();
			continue;
		} else if (last >= 0 && /[{}]/.test(sign))
			parts[last]! += sign === '{' ? 1 : -1;
		out += sign;
	}
	return out;
}
/** JavaScript reads a column with $("name"). Whether a script asks for one by a name that does not stand in it. */
const unclear = (formula: unknown) =>
	codeOf(formula).some(
		({ text, js }) =>
			js &&
			/(?<![\w$])\$(?![\w$])|\\/.test(
				bare(text).replace(/(?<![\w$])\$\s*\(\s*""\s*\)/g, ' '),
			),
	);
/** Whether a formula uses a column, or could. */
function uses(formula: unknown, column: unknown) {
	const name = String(column).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const named = new RegExp(
		`(?<![\\p{L}\\p{N}_])${name}(?![\\p{L}\\p{N}_])`,
		'u',
	);
	return (
		unclear(formula) || codeOf(formula).some(({ text }) => named.test(text))
	);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	refuseMarks(args);
	const { workspace_id, table_id, row_id, view_id, query_id, user_id } = args;
	const target = {
		base: `${server(baseUrl)}/api/public/v1`,
		headers: { 'x-budibase-api-key': key },
		secrets: [key],
	};
	const call = (
		name: Id,
		inPath: Loose = {},
		body?: unknown,
		more: Partial<Route> = {},
	) => {
		const route: Route = { ...table[name], ...more };
		return run(
			id,
			// The workspace goes into a header, and nothing into the query.
			{
				...route,
				query: [],
				whole: true,
				body: body === undefined ? undefined : 'json',
			},
			{
				...target,
				headers: {
					...target.headers,
					// Where the workspace stands in the path, the header is not for it.
					...(workspace_id !== undefined &&
						!/^\/(workspaces|users|roles)/.test(route.path) && {
							'x-budibase-app-id': String(workspace_id),
						}),
				},
			},
			{ ...inPath, body },
			problem,
		);
	};
	const finish = async (inPath?: Loose, body?: unknown) => {
		const reply = await call(id, inPath, body);
		if (table[id].riskLevel !== 'read') {
			const record =
				row_id ??
				user_id ??
				view_id ??
				(id.startsWith('workspaces.') ? workspace_id : table_id);
			const { userIds } = Object(body);
			confirm(id, reply, record, Array.isArray(userIds) && [...userIds].sort());
		}
		return show(id, reply);
	};

	/** Reads what is about to change, and makes sure that it is the right one. */
	const tableNow = async (wanted = table_id) => {
		const now = data(await call('tables.get', { table_id: wanted }));
		if (now._id !== wanted || !now.schema || typeof now.schema !== 'object')
			throw new Error('The table could not be read, so nothing was changed.');
		return {
			name: now.name,
			primaryDisplay: now.primaryDisplay,
			columns: Object(now.schema) as Record<string, Loose>,
		};
	};
	const has = (columns: Loose, name: unknown) =>
		Object.hasOwn(columns, String(name));
	const mustHave = (columns: Loose, names: unknown[]) => {
		const missing = names.filter((name) => !has(columns, name));
		if (missing.length)
			throw new Error(
				`There is no column ${missing.slice(0, 5).join(', ')} in this table, so nothing was changed. See tables.get.`,
			);
	};
	/** All tables with their formulas, read once. */
	let known: Loose[] | undefined;
	const tablesNow = async () => {
		known ??= list(Object(await call('tables.search', {}, {})).data, 'tables');
		if (!known.some((one) => one._id === table_id))
			throw new Error('The tables could not be read, so nothing was changed.');
		return known;
	};
	const columnsOf = (one: Loose) =>
		Object.values(Object(one.schema)).map((column) => Object(column) as Loose);
	const formulasOf = (one: Loose) =>
		columnsOf(one).filter(({ type }) => type === 'formula');
	const viewsOf = async (wanted: unknown) =>
		list(Object(await call('views.search', {}, {})).data, 'views').filter(
			(view) => tableOfView(view.id) === wanted,
		);
	/** Budibase replaces a table as a whole, and views that are not sent along are deleted. */
	const saveTable = async (
		now: Awaited<ReturnType<typeof tableNow>>,
		change: {
			name?: unknown;
			primaryDisplay?: unknown;
			schema?: Loose;
			_rename?: Loose;
		},
	) => {
		// Budibase notes in a table which other tables work out stored formulas from it. The API does not
		// show that note, and a save without it ends those updates without a word.
		for (const one of await tablesNow()) {
			if (one._id === table_id) continue;
			const links = columnsOf(one).filter(
				({ type, tableId }) => type === 'link' && tableId === table_id,
			);
			const stored = formulasOf(one).find(
				({ formula, formulaType }) =>
					formulaType === 'static' &&
					links.some(({ name }) => uses(formula, name)),
			);
			if (stored)
				throw new Error(
					`The static formula ${stored.name} of the table ${one.name} ${unclear(stored.formula) ? 'puts the names of its columns together, so it may use' : 'uses'} rows of this table, and would no longer be kept up to date after a change through the API. Nothing was changed. Change this table in the builder.`,
				);
		}
		const views = await viewsOf(table_id);
		// The server keeps its own copy of these views. It only refuses a table when a view that
		// comes along hides a required column, also when it has been like that for long.
		const required = Object.entries(now.columns)
			.filter(([, column]) => columnOf(column).required)
			.map(([name]) => [
				name === change._rename?.old ? change._rename?.updated : name,
				{ visible: true },
			]);
		return finish(
			{ table_id },
			{
				name: now.name,
				...(now.primaryDisplay !== undefined && {
					primaryDisplay: now.primaryDisplay,
				}),
				schema: now.columns,
				views: Object.fromEntries(
					views.map((view) => [
						view.name,
						{
							...pick(view, ['id', 'name', 'type', 'primaryDisplay', 'sort']),
							tableId: table_id,
							version: 2,
							schema: Object.fromEntries([
								...Object.entries(Object(view.schema)).map(([name, item]) => [
									name,
									pick(item, VIEW_COLUMN),
								]),
								...required,
							]),
						},
					]),
				),
				...change,
			},
		);
	};
	/** A filter on a column that is gone means nothing or everything, and a formula loses its value, so neither is left behind. */
	const nobodyUses = async (
		now: Awaited<ReturnType<typeof tableNow>>,
		names: string[],
	) => {
		const tables = await tablesNow();
		const views = list(
			Object(await call('views.search', {}, {})).data,
			'views',
		);
		// A relation has a column on the other side, too, which goes with it.
		const gone = [
			...names.map((name) => [table_id, name]),
			...names
				.map((name) => Object(now.columns[name]) as Loose)
				.filter(
					(column) => column.type === 'link' && id !== 'tables.renameColumn',
				)
				.map((column) => [column.tableId, column.fieldName]),
		];
		const formulas = tables.flatMap((one) =>
			formulasOf(one)
				.filter(({ name, formula }) =>
					gone.some(([owner, column]) => {
						// The formulas of a table go with it, and one can be deleted along with its column.
						if (
							one._id === table_id &&
							(id === 'tables.delete' ||
								(id === 'tables.deleteColumns' && names.includes(String(name))))
						)
							return false;
						if (one._id === owner) return uses(formula, column);
						// A formula of another table comes here over its relation.
						return columnsOf(one).some(
							(link) =>
								link.type === 'link' &&
								link.tableId === owner &&
								uses(formula, link.name) &&
								uses(formula, column),
						);
					}),
				)
				.map(
					({ name, formula }) =>
						`${name} (table ${one.name}${unclear(formula) ? ', which puts the names of its columns together and may use it' : ''})`,
				),
		);
		if (formulas.length)
			throw new Error(
				`These formulas use it: ${formulas.slice(0, 5).join(', ')}. Nothing was changed. Change them in the builder first, or they would lose their values.`,
			);
		const users = views.filter((view) => {
			const used = columnsUsed(view);
			return gone.some(
				([owner, name]) =>
					tableOfView(view.id) === owner &&
					// The views of a table go with it.
					(id !== 'tables.delete' || owner !== table_id) &&
					used.includes(String(name)),
			);
		});
		if (users.length)
			throw new Error(
				`These views filter, sort or calculate with it: ${users
					.slice(0, 5)
					.map((view) => `${view.name} (${view.id})`)
					.join(
						', ',
					)}. Nothing was changed. Take it out of them first with views.update, or they would show other rows.`,
			);
	};
	const rowNow = async () => {
		if (
			/^ro_/.test(String(row_id)) &&
			!String(row_id).startsWith(`ro_${table_id}_`)
		)
			throw new Error(
				'This row belongs to another table, so nothing was changed.',
			);
		const now = data(
			await call('rows.get', { table_id, row_id }, undefined, { empty: true }),
		);
		if (now._id !== row_id)
			throw new Error(
				'There is no such row in this table, so nothing was changed. See rows.search.',
			);
		return now;
	};
	/** Budibase leaves out values of columns it does not know, without a word. */
	const checkValues = async () => {
		const values = args.values as Loose;
		const { columns } = await tableNow();
		mustHave(columns, Object.keys(values));
		for (const [name, value] of Object.entries(values)) {
			const { type, autocolumn } = Object(columns[name]);
			if (autocolumn || type === 'formula' || type === 'ai')
				throw new Error(
					`Budibase fills the column ${name} itself, so nothing was changed.`,
				);
			if (/^attachment|^signature/.test(String(type)) && value !== null)
				throw new Error(
					`The API of Budibase takes no files, so ${name} can only be emptied with null. Nothing was changed.`,
				);
		}
		return { values, columns };
	};
	const viewNow = async () => {
		const now = data(await call('views.get', { view_id }));
		if (now.id !== view_id || !now.schema || !tableOfView(view_id))
			throw new Error('The view could not be read, so nothing was changed.');
		return now;
	};
	const nameIsFree = async (wanted: unknown) => {
		// Budibase would put the new view in the place of the old one.
		if (
			(await viewsOf(wanted)).some(
				(view) => view.name === args.name && view.id !== view_id,
			)
		)
			throw new Error(
				'This table has a view with this name already, so nothing was changed.',
			);
	};
	const search = () => ({
		...(args.filters !== undefined && {
			query: queryOf(args.filters as Filter[], args.match),
		}),
		// Only with this does the reply say whether there are more rows.
		paginate: true,
		limit: args.limit ?? 100,
		...(args.bookmark !== undefined && { bookmark: args.bookmark }),
		...(args.sort_by !== undefined && {
			sort: { column: args.sort_by, order: args.sort_order ?? 'ascending' },
		}),
	});
	const userNow = async () => {
		const now = data(await call('users.get', { user_id }));
		if (now._id !== user_id || typeof now.email !== 'string')
			throw new Error('The user could not be read, so nothing was changed.');
		return now;
	};
	const workspaceNow = async () => {
		const now = data(await call('workspaces.get', { workspace_id }));
		if (now._id !== workspace_id || typeof now.name !== 'string')
			throw new Error(
				'The workspace could not be read, so nothing was changed.',
			);
		return now;
	};

	switch (id) {
		case 'workspaces.search':
		case 'tables.search':
		case 'views.search':
		case 'queries.search':
			return finish({}, args.name === undefined ? {} : { name: args.name });
		case 'users.search':
			return finish({}, args.email === undefined ? {} : { name: args.email });
		case 'workspaces.create':
			return finish(
				{},
				{ name: args.name, ...(args.url !== undefined && { url: args.url }) },
			);
		case 'workspaces.update': {
			const now = await workspaceNow();
			// Without an address the server makes a new one from the name.
			return finish(
				{ workspace_id },
				{
					name: args.name ?? now.name,
					url: args.url ?? decodeURI(String(now.url)),
				},
			);
		}
		case 'workspaces.publish':
		case 'workspaces.unpublish':
		case 'workspaces.delete':
			await workspaceNow();
			return finish({ workspace_id });
		case 'tables.create': {
			const columns = args.columns as NewColumn[];
			const double = twice(columns.map(({ name }) => name.toLowerCase()));
			if (double)
				throw new Error(
					`The column ${double} is there twice, so nothing was made.`,
				);
			const schema = Object.fromEntries(
				columns.map((column) => [column.name, newColumn(column)]),
			);
			if (args.primary_display !== undefined)
				mustHave(schema, [args.primary_display]);
			return finish(
				{},
				{
					name: args.name,
					schema,
					...(args.primary_display !== undefined && {
						primaryDisplay: args.primary_display,
					}),
				},
			);
		}
		case 'tables.update': {
			const now = await tableNow();
			const add = (args.add_columns ?? []) as NewColumn[];
			const names = [
				...Object.keys(now.columns),
				...add.map(({ name }) => name),
			].map((name) => name.toLowerCase());
			const double = twice(names);
			if (double)
				throw new Error(
					`There is a column ${double} already, so nothing was changed.`,
				);
			const schema = {
				...now.columns,
				...Object.fromEntries(
					add.map((column) => [column.name, newColumn(column)]),
				),
			};
			if (args.primary_display !== undefined)
				mustHave(schema, [args.primary_display]);
			return saveTable(now, {
				schema,
				...(args.name !== undefined && { name: args.name }),
				...(args.primary_display !== undefined && {
					primaryDisplay: args.primary_display,
				}),
			});
		}
		case 'tables.updateColumn': {
			const now = await tableNow();
			const name = String(args.column);
			mustHave(now.columns, [name]);
			const column = Object(now.columns[name]) as Loose;
			const choices = column.type === 'options' || column.type === 'array';
			if (args.options !== undefined && !choices)
				throw new Error(
					'Only columns of the types options and array have options, so nothing was changed.',
				);
			if (
				args.required &&
				(column.autocolumn ||
					['formula', 'link', 'ai'].includes(String(column.type)))
			)
				throw new Error(
					'A column of this type cannot be required, so nothing was changed.',
				);
			const { presence, ...constraints } = Object(column.constraints);
			const needed =
				args.required === undefined
					? presence
					: args.required
						? { allowEmpty: false }
						: false;
			return saveTable(now, {
				schema: {
					...now.columns,
					[name]: {
						...column,
						constraints: {
							...constraints,
							...(needed !== undefined && { presence: needed }),
							...(args.options !== undefined && { inclusion: args.options }),
						},
					},
				},
			});
		}
		case 'tables.renameColumn': {
			const now = await tableNow();
			const [old, updated] = [String(args.column), String(args.new_name)];
			mustHave(now.columns, [old]);
			if (
				Object.keys(now.columns).some(
					(name) =>
						name !== old && name.toLowerCase() === updated.toLowerCase(),
				) ||
				old === updated
			)
				throw new Error(
					'There is a column with the new name already, so nothing was changed.',
				);
			if (Object(now.columns[old]).type === 'link')
				throw new Error(
					'A column that refers to another table cannot be renamed, so nothing was changed.',
				);
			await nobodyUses(now, [old]);
			return saveTable(now, {
				schema: Object.fromEntries(
					Object.entries(now.columns).map(([name, column]) =>
						name === old
							? [updated, { ...column, name: updated }]
							: [name, column],
					),
				),
				...(now.primaryDisplay === old && { primaryDisplay: updated }),
				_rename: { old, updated },
			});
		}
		case 'tables.deleteColumns': {
			const now = await tableNow();
			const gone = args.columns as string[];
			mustHave(now.columns, gone);
			const schema = Object.fromEntries(
				Object.entries(now.columns).filter(([name]) => !gone.includes(name)),
			);
			if (!Object.keys(schema).length)
				throw new Error(
					'These are all columns of the table, so nothing was deleted. See tables.delete.',
				);
			await nobodyUses(now, gone);
			return saveTable(now, {
				schema,
				...(gone.includes(String(now.primaryDisplay)) && {
					primaryDisplay: undefined,
				}),
			});
		}
		case 'tables.delete': {
			const now = await tableNow();
			await nobodyUses(now, Object.keys(now.columns));
			return finish({ table_id });
		}
		case 'rows.search':
			return finish({ table_id }, search());
		case 'rows.searchView':
			return finish({ view_id }, search());
		case 'rows.get':
			return { row: shownRow(await rowNow()) };
		case 'rows.create':
			return finish({ table_id }, (await checkValues()).values);
		case 'rows.update': {
			const { values, columns } = await checkValues();
			const now = await rowNow();
			// Of a connected database, Budibase reads 500 related rows and saves them as all there are.
			const long = Object.keys(columns).find(
				(name) =>
					String(table_id).startsWith('datasource_') &&
					!has(values, name) &&
					columns[name]?.type === 'link' &&
					Array.isArray(now[name]) &&
					now[name].length >= MOST_RELATED,
			);
			if (long)
				throw new Error(
					`This row has ${MOST_RELATED} or more rows in ${long}, and Budibase would cut the relation to ${MOST_RELATED} with any change. Nothing was changed. Change the row in the database itself.`,
				);
			return finish({ table_id, row_id }, values);
		}
		case 'rows.delete':
			await rowNow();
			return finish({ table_id, row_id });
		case 'views.create': {
			const { columns } = await tableNow();
			const wanted = args.columns as ViewColumn[];
			const calculations = (args.calculations ?? []) as Calculation[];
			const filters = (args.filters ?? []) as Filter[];
			mustHave(columns, [
				...wanted.map(({ name }) => name),
				...calculations.map(({ column }) => column),
				...filters.map(({ column }) => column),
			]);
			const names = [...wanted, ...calculations].map(({ name }) => name);
			const double = twice(names);
			if (double)
				throw new Error(
					`The name ${double} is there twice, so nothing was made.`,
				);
			if (
				args.sort_by !== undefined &&
				!names.includes(String(args.sort_by)) &&
				!has(columns, args.sort_by)
			)
				throw new Error(
					'There is no such column to sort by, so nothing was made.',
				);
			await nameIsFree(table_id);
			return finish(
				{},
				{
					tableId: table_id,
					name: args.name,
					...(calculations.length > 0 && { type: 'calculation' }),
					schema: { ...viewColumns(wanted), ...viewCalculations(calculations) },
					...(filters.length > 0 && { query: viewQuery(filters, args.match) }),
					...(args.sort_by !== undefined && {
						sort: {
							field: args.sort_by,
							order: args.sort_order ?? 'ascending',
						},
					}),
					...(args.primary_display !== undefined && {
						primaryDisplay: args.primary_display,
					}),
				},
			);
		}
		case 'views.update': {
			const now = await viewNow();
			const calculates = now.type === 'calculation';
			if (args.calculations !== undefined && !calculates)
				throw new Error(
					'This view does not calculate, and that cannot be changed later. Make a new one with views.create.',
				);
			const tableId = tableOfView(view_id);
			const { columns } = await tableNow(tableId);
			const kept = (calculated: boolean) =>
				Object.fromEntries(
					Object.entries(Object(now.schema) as Record<string, Loose>)
						.filter(([, item]) => Boolean(item.calculationType) === calculated)
						// Budibase adds the columns that are not shown again.
						.filter(([, item]) => item.visible === true)
						.map(([name, item]) => [name, pick(item, VIEW_COLUMN)]),
				);
			const calculations = args.calculations as Calculation[] | undefined;
			const filters = args.filters as Filter[] | undefined;
			const wanted = args.columns as ViewColumn[] | undefined;
			mustHave(columns, [
				...(wanted ?? []).map(({ name }) => name),
				...(calculations ?? []).map(({ column }) => column),
				...(filters ?? []).map(({ column }) => column),
			]);
			const [shown, results] = [
				wanted ? viewColumns(wanted) : kept(false),
				calculations ? viewCalculations(calculations) : kept(true),
			];
			const double = twice([
				...Object.keys(shown),
				...Object.keys(results),
				...(wanted ?? [])
					.map(({ name }) => name)
					.filter((name, at, all) => all.indexOf(name) !== at),
			]);
			if (double)
				throw new Error(
					`The name ${double} is there twice, so nothing was changed.`,
				);
			if (
				args.sort_by !== undefined &&
				!has(columns, args.sort_by) &&
				!has(results, args.sort_by)
			)
				throw new Error(
					'There is no such column to sort by, so nothing was changed.',
				);
			if (args.name !== undefined) await nameIsFree(tableId);
			const sort =
				args.sort_by === undefined
					? now.sort
					: { field: args.sort_by, order: args.sort_order ?? 'ascending' };
			const primaryDisplay = args.primary_display ?? now.primaryDisplay;
			return finish(
				{ view_id },
				{
					id: view_id,
					tableId,
					name: args.name ?? now.name,
					...(calculates && { type: 'calculation' }),
					schema: { ...shown, ...results },
					query: filters
						? viewQuery(filters, args.match)
						: keptQuery(now.query),
					...(sort !== undefined && { sort }),
					...(primaryDisplay !== undefined && { primaryDisplay }),
				},
			);
		}
		case 'views.delete':
			await viewNow();
			return finish({ view_id });
		case 'queries.execute': {
			const query = list(
				Object(await call('queries.search', {}, {})).data,
				'queries',
			).find((item) => item._id === query_id);
			if (!query)
				throw new Error(
					'There is no such query in this workspace, so nothing was run. See queries.search.',
				);
			const names = list(query.parameters ?? [], 'parameters').map(
				({ name }) => name,
			);
			const parameters = (args.parameters ?? {}) as Loose;
			const wrong = Object.keys(parameters).filter(
				(name) => !names.includes(name),
			);
			if (wrong.length)
				// Budibase would take the default without a word.
				throw new Error(
					`The query has no parameter ${wrong.slice(0, 5).join(', ')}, so it was not run. It has: ${names.join(', ') || 'none'}.`,
				);
			return finish(
				{ query_id },
				{
					parameters,
					...((args.page !== undefined || args.limit !== undefined) && {
						pagination: {
							...(args.page !== undefined && { page: args.page }),
							...(args.limit !== undefined && { limit: args.limit }),
						},
					}),
				},
			);
		}
		case 'users.create':
			return finish(
				{},
				{
					email: args.email,
					password: args.password,
					...(args.first_name !== undefined && { firstName: args.first_name }),
					...(args.last_name !== undefined && { lastName: args.last_name }),
					forceResetPassword: args.must_change_password ?? true,
					roles: {},
				},
			);
		case 'users.update': {
			const { email } = await userNow();
			return finish(
				{ user_id },
				{
					email,
					...(args.first_name !== undefined && { firstName: args.first_name }),
					...(args.last_name !== undefined && { lastName: args.last_name }),
				},
			);
		}
		case 'users.setPassword': {
			const { email } = await userNow();
			return finish(
				{ user_id },
				{
					email,
					password: args.password,
					forceResetPassword: args.must_change_password ?? true,
				},
			);
		}
		case 'users.delete':
			await userNow();
			return finish({ user_id });
		case 'roles.assign':
		case 'roles.unassign': {
			const { access, workspace_id: appId, role_id: roleId } = args;
			const userIds = args.user_ids as string[];
			const rights = {
				...(access === 'role' && { role: { appId, roleId } }),
				...(access === 'workspace_builder' && { appBuilder: { appId } }),
				...(access === 'global_builder' && { builder: true }),
				...(access === 'global_admin' && { admin: true }),
			};
			const usersNow = async () =>
				list(Object(await call('users.search', {}, {})).data, 'users');
			const users = await usersNow();
			const missing = userIds.filter(
				(one) => !users.some((user) => user._id === one),
			);
			if (missing.length)
				throw new Error(
					`There is no user ${missing.slice(0, 5).join(', ')}, so nothing was changed. See users.search.`,
				);
			// A role counts for the live workspace, whichever id was given.
			const live = String(appId ?? '').replace(/^app_dev_/, 'app_');
			const holds = (user: Loose) =>
				access === 'role'
					? Object(user.roles)[live] === roleId
					: access === 'workspace_builder'
						? (Object(user.builder).apps ?? []).includes(live)
						: Object(access === 'global_builder' ? user.builder : user.admin)
								.global === true;
			// Budibase would change nothing for them, without a word.
			const without = users.filter(
				(user) => userIds.includes(String(user._id)) && !holds(user),
			);
			const change = async (ids: unknown[]) => {
				const reply = await finish({}, { ...rights, userIds: ids });
				// Budibase can say yes to something else, so the users are read again.
				const read = await usersNow().catch(() => {
					throw new Error(
						`Budibase said yes to ${id}, but the users could not be read again. Check the outcome before retrying. See users.get.`,
					);
				});
				const after = read.filter(
					(user) =>
						ids.includes(user._id) && holds(user) === (id === 'roles.assign'),
				);
				if (after.length !== ids.length)
					throw new Error(
						`Budibase said yes to ${id}, but not every one of these users has the result. Check the outcome before retrying. See users.get.`,
					);
				return reply;
			};
			if (id === 'roles.assign') {
				// Who has it already is left as they are: Budibase would note some rights twice.
				if (!without.length) return { user_ids: [], changed: false };
				return change(without.map((user) => user._id));
			}
			if (without.length)
				throw new Error(
					`${without
						.slice(0, 5)
						.map((user) => user._id)
						.join(
							', ',
						)} does not have this, so nothing was changed. See users.get.`,
				);
			return change(userIds);
		}
	}
	return finish(args);
}
