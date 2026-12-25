import type { Fields, Unchecked } from '../client';
import type { routes } from './routes';

type Id = keyof typeof routes;

const NOTHING =
	'Nothing matched. A mistyped field name, a lower-case and/or/not or a wrong identifier gives the same answer, so this does not prove that there is none.';

type Changes = {
	set?: Record<string, Unchecked>;
	remove?: string[];
	if_current?: Record<string, Unchecked>;
};
/** The changes as a JSON Patch: check the old values, then set, then remove. */
function patch({ set = {}, remove = [], if_current = {} }: Changes) {
	return JSON.stringify([
		...Object.entries(if_current).map(([name, value]) => ({
			op: 'test',
			path: '/' + name,
			value,
		})),
		...Object.entries(set).map(([name, value]) => ({
			op: 'add',
			path: '/' + name,
			value,
		})),
		...remove.map((name) => ({ op: 'remove', path: '/' + name })),
	]);
}
const change = (target: string, args: Fields) =>
	// Checked by the input schema of the operation, which has these three fields.
	new URLSearchParams({ '-target': target, '-patch': patch(args as Changes) });
const relation = (op: 'set' | 'delete', args: Fields) =>
	new URLSearchParams({
		'-target': 'simplelists',
		'-patch': JSON.stringify({
			op,
			parent: args.parent,
			list: args.list,
			...(op === 'set' && args.notes !== undefined
				? { notes: args.notes }
				: {}),
		}),
	});
const task = (cmd: string, args: Fields, taskArgs: Fields) =>
	JSON.stringify({ identifier: args.identifier, cmd, args: taskArgs });
/** Save Page Now reads only "1" as on. */
function capture(args: Fields) {
	const form = new URLSearchParams();
	for (const [name, value] of Object.entries(args))
		if (value !== undefined && value !== false)
			form.set(name, value === true ? '1' : String(value));
	return form;
}

/** The request body of every operation that has one. */
export const bodies: {
	[K in Id]?: (args: Fields) => URLSearchParams | string;
} = {
	'items.updateMetadata': (a) => change('metadata', a),
	'files.updateMetadata': (a) => change('files/' + a.name, a),
	'lists.addItem': (a) => relation('set', a),
	'lists.removeItem': (a) => relation('delete', a),
	'items.derive': (a) =>
		task(
			'derive.php',
			a,
			a.remove_derived === undefined
				? {}
				: { remove_derived: a.remove_derived },
		),
	'items.hide': (a) => task('make_dark.php', a, { comment: a.comment }),
	'items.unhide': (a) => task('make_undark.php', a, { comment: a.comment }),
	'items.rename': (a) =>
		task('rename.php', a, { new_identifier: a.new_identifier }),
	'items.delete': (a) => task('delete.php', a, {}),
	'tasks.rerun': (a) => JSON.stringify({ op: 'rerun', task_id: a.task_id }),
	'reviews.save': ({ title, body, stars }) =>
		JSON.stringify({ title, body, stars }),
	'pages.save': capture,
	'pages.listSaves': (a) =>
		// A list, by the input schema.
		new URLSearchParams({ job_ids: (a.job_ids as string[]).join(',') }),
	'pages.listOutlinkSaves': (a) =>
		new URLSearchParams({ job_id_outlinks: String(a.job_id) }),
};

const FIELDS = [
	'identifier',
	'title',
	'creator',
	'date',
	'mediatype',
	'downloads',
];
/** Turns the input into what the query or the path takes. */
export const inputsToSend: { [K in Id]?: (args: Fields) => Fields } = {
	'items.search': (a) => ({ fl: FIELDS, rows: 50, page: 1, ...defined(a) }),
	'items.scan': (a) => ({ fields: FIELDS, count: 1000, ...defined(a) }),
	'lists.listItems': (a) => ({
		q: 'simplelists__' + (a.list ?? 'catchall') + ':' + a.parent,
		fl: FIELDS,
		rows: a.rows ?? 50,
		page: a.page ?? 1,
	}),
	'views.getTotals': joinIds,
	'views.getDaily': joinIds,
	'wayback.listCaptures': ({ latest, limit = 100, ...a }) => ({
		...a,
		limit: latest ? -Number(limit) : limit,
	}),
	'tasks.list': ({ include, ...a }) => ({
		...a,
		// A list of the three names, by the input schema.
		...Object.fromEntries(
			['summary', 'catalog', 'history'].map((name) => [
				name,
				((include as string[] | undefined) ?? ['summary']).includes(name)
					? 1
					: 0,
			]),
		),
	}),
};
function defined(args: Fields) {
	return Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
}
function joinIds(args: Fields): Fields {
	// A list of identifiers, by the input schema.
	return { identifiers: (args.identifiers as string[]).join(',') };
}

const isRecord = (value: Unchecked): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
/** {responseHeader, response: {numFound, start, docs}} as the vendor sends it. */
function found(value: Unchecked): Unchecked {
	if (!isRecord(value) || !isRecord(value.response)) return value;
	const { numFound: total, start, docs: items } = value.response;
	return { total, start, items, ...(total === 0 ? { note: NOTHING } : {}) };
}
/** Rows below a row of names. An empty row and a key follow when there is more. */
function captures(value: Unchecked, { latest }: Fields): Unchecked {
	if (!Array.isArray(value)) return value;
	const [names, ...rows] = value;
	if (!names) return { captures: [], note: NOTHING };
	const end = rows.findIndex((row) => Array.isArray(row) && !row.length);
	const list = end < 0 ? rows : rows.slice(0, end);
	if (!Array.isArray(names) || !list.every(Array.isArray)) return null;
	// The newest captures have no next part, although the Archive sends a key for one.
	const resumeKey = end < 0 || latest ? undefined : rows[end + 1]?.[0];
	return {
		captures: list.map((row) =>
			Object.fromEntries(names.map((name, i) => [name, row[i]])),
		),
		...(resumeKey === undefined ? {} : { resumeKey }),
	};
}
/** Who last changed a list is given as the email address of that person. */
function withoutPeople(value: Unchecked): Unchecked {
	if (Array.isArray(value)) return value.map(withoutPeople);
	if (!isRecord(value)) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => name !== 'sys_changed_by')
			.map(([name, inner]) => [name, withoutPeople(inner)]),
	);
}
/** A whole item holds its lists too, next to the files and the reviews. */
const withoutListPeople = (value: Unchecked): Unchecked =>
	isRecord(value) && 'simplelists' in value
		? { ...value, simplelists: withoutPeople(value.simplelists) }
		: value;
const without = (value: Unchecked, name: string): Unchecked =>
	isRecord(value)
		? Object.fromEntries(Object.entries(value).filter(([key]) => key !== name))
		: value;
const withoutAccessKey = (value: Unchecked) => without(value, 'accesskey');
/** A page that was saved a short time ago starts no job. */
function started(value: Unchecked): Unchecked {
	if (!isRecord(value) || value.job_id) return value;
	// Without a job and a message nobody said what happened. The schema refuses null.
	if (typeof value.message !== 'string' || !value.message) return null;
	return {
		...value,
		note: 'No job was started, so pages.getSave has nothing to read. message says why. Look for the capture with wayback.findClosest before you save the page again.',
	};
}
/** Turns the reply into what the operation returns. */
export const outputsToReturn: {
	[K in Id]?: (value: Unchecked, given: Fields) => Unchecked;
} = {
	'items.search': found,
	'items.count': found,
	'lists.listItems': found,
	'items.scan': (value) =>
		isRecord(value) && value.total === 0 ? { ...value, note: NOTHING } : value,
	'wayback.listCaptures': captures,
	'items.get': withoutListPeople,
	'lists.listForItem': withoutPeople,
	'pages.save': started,
	'account.get': withoutAccessKey,
	'account.checkUploads': withoutAccessKey,
};
