/**
 * A Drive API query (`q`) in the terms Google's search_files tool takes. The two
 * languages share their operators; some fields have other names, and folders and
 * owners are asked for the other way round. Null when a term has no counterpart.
 */
type Token = { kind: 'text' | 'word' | 'op' | 'braces'; value: string };

const TOKEN =
	/(?:('(?:\\.|[^'\\])*')|(\{(?:'(?:\\.|[^'\\])*'|[^'}])*\})|(<=|>=|!=|=|<|>|\(|\))|([A-Za-z][\w.]*))\s*/y;

function tokens(q: string): Token[] | null {
	const out: Token[] = [];
	TOKEN.lastIndex = q.length - q.trimStart().length;
	while (TOKEN.lastIndex < q.length) {
		const match = TOKEN.exec(q);
		if (!match) return null;
		const [, text, braces, op, word] = match;
		if (text !== undefined) out.push({ kind: 'text', value: text });
		else if (braces !== undefined) out.push({ kind: 'braces', value: braces });
		else if (op !== undefined) out.push({ kind: 'op', value: op });
		else out.push({ kind: 'word', value: word as string });
	}
	return out;
}

const FIELDS: Record<string, string> = {
	name: 'title',
	fullText: 'fullText',
	mimeType: 'mimeType',
	modifiedTime: 'modifiedTime',
	viewedByMeTime: 'viewedByMeTime',
	createdTime: 'createdTime',
	visibility: 'visibility',
};
const YES_NO = new Set(['trashed', 'starred', 'sharedWithMe']);
const LISTS: Record<string, (who: string) => string> = {
	parents: (id) => `parentId = ${id}`,
	owners: (who) => `owner = ${who}`,
	writers: (who) => `${who} in writers`,
	readers: (who) => `${who} in readers`,
};
const COMPARES = new Set(['=', '!=', '<', '<=', '>', '>=']);

export function toolQuery(q: string): string | null {
	const list = tokens(q);
	if (!list) return null;
	const out: string[] = [];
	for (let i = 0; i < list.length; i++) {
		const { kind, value } = list[i] as Token;
		const next = list[i + 1];
		const after = list[i + 2];
		if (value === '(' || value === ')' || /^(and|or|not)$/.test(value)) {
			out.push(value);
		} else if (kind === 'text') {
			// 'x' in parents
			const term = next?.value === 'in' && after && LISTS[after.value];
			if (!term) return null;
			out.push(term(value));
			i += 2;
		} else if (YES_NO.has(value)) {
			const compared = next && (next.value === '=' || next.value === '!=');
			if (compared && !/^(true|false)$/.test(after?.value ?? '')) return null;
			out.push(
				compared ? `${value} ${next.value} ${after?.value}` : `${value} = true`,
			);
			if (compared) i += 2;
		} else if (value === 'properties' || value === 'appProperties') {
			if (next?.value !== 'has' || after?.kind !== 'braces') return null;
			out.push(`${value} has ${after.value}`);
			i += 2;
		} else {
			const field = FIELDS[value];
			const operator = next?.value ?? '';
			const known =
				field &&
				after?.kind === 'text' &&
				(COMPARES.has(operator) || operator === 'contains');
			if (!known) return null;
			out.push(`${field} ${operator} ${after.value}`);
			i += 2;
		}
	}
	return out.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
}

const JOINS = /^(and|or|not|[()])$/;

/** Whether a query for shared drives asks about their names alone, which is all Google's tool finds them by. */
export function namesOnly(q: string): boolean {
	const list = tokens(q);
	if (!list) return false;
	for (let i = 0; i < list.length; i++) {
		if (JOINS.test(list[i]?.value ?? '')) continue;
		const named =
			list[i]?.value === 'name' &&
			/^(contains|=|!=)$/.test(list[i + 1]?.value ?? '') &&
			list[i + 2]?.kind === 'text';
		if (!named) return false;
		i += 2;
	}
	return true;
}

/** The one sort the tool has, or null. The Drive API sorts upwards unless told `desc`; the tool the other way. */
export function toolOrder(orderBy: string): string | null {
	const match = /^\s*(modifiedTime|viewedByMeTime)(\s+desc)?\s*$/.exec(orderBy);
	return match ? `${match[1]} ${match[2] ? 'desc' : 'asc'}` : null;
}
