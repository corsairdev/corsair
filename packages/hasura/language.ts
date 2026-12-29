/** What a statement is made of. Text in quotes and comments never counts as a word. */
type Token = {
	kind: 'word' | 'quoted' | 'text' | 'mark';
	text: string;
	at: number;
};

const SPACE = /[ \t\n\r\f\v]/;
// Postgres takes every sign outside ASCII as part of a name.
const LETTER = /[A-Za-z_\u0080-\uffff]/;
const INNER = /[\w$\u0080-\uffff]/;
const NUMBER = /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i;

/** The end of a comment that starts here. Comments of Postgres can hold comments. */
function comment(sql: string, start: number) {
	let depth = 0;
	for (let i = start; i < sql.length; i++) {
		const two = sql.slice(i, i + 2);
		if (two === '/*') depth++;
		else if (two === '*/') depth--;
		else continue;
		i++;
		if (depth === 0) return i + 1;
	}
	return -1;
}

/** Reads SQL the way Postgres does. A string says what cannot be read. */
function read(sql: string): Token[] | string {
	const tokens: Token[] = [];
	const add = (kind: Token['kind'], text: string, at: number) =>
		tokens.push({ kind, text, at });
	let i = 0;
	while (i < sql.length) {
		const at = i;
		const sign = sql[i]!;
		const two = sql.slice(i, i + 2);
		if (SPACE.test(sign)) i++;
		else if (two === '--') {
			while (i < sql.length && !/[\n\r]/.test(sql[i]!)) i++;
		} else if (two === '/*') {
			i = comment(sql, i);
			if (i < 0) return 'a comment has no end';
		} else if (sign === "'" || sign === '"') {
			const last = tokens.at(-1);
			const escapes =
				last?.kind === 'word' && last.at === at - 1 && /^e$/i.test(last.text);
			if (
				/(^|[^\w$\u0080-\uffff])u&$/i.test(sql.slice(Math.max(0, at - 3), at))
			)
				return 'U& in front of a text is not supported';
			let text = '';
			for (i++; ; i++) {
				if (i >= sql.length) return 'a text in quotes has no end';
				if (sign === "'" && sql[i] === '\\') {
					if (escapes) i++;
					else if (sql[i + 1] === "'") return "a \\ in front of ' needs E'…'";
				} else if (sql[i] === sign) {
					if (sql[i + 1] !== sign) break;
					i++;
				}
				text += sql[i] ?? '';
			}
			i++;
			add(sign === '"' ? 'quoted' : 'text', text, at);
		} else if (sign === '$') {
			// Where a text in $ signs begins and ends differs between the versions of Postgres.
			return "a $ outside of names and quotes is not supported. Put a text in '…'";
		} else if (LETTER.test(sign)) {
			while (i < sql.length && INNER.test(sql[i]!)) i++;
			add('word', sql.slice(at, i), at);
		} else if (NUMBER.test(sql.slice(i, i + 2))) {
			i += NUMBER.exec(sql.slice(i))![0].length;
			// Up to version 14, Postgres reads 1a as 1 and a.
			if (LETTER.test(sql[i] ?? ''))
				return 'a number runs into a letter. Put a space between them';
			add('mark', '0', at);
		} else {
			i++;
			add('mark', sign, at);
		}
	}
	return tokens;
}

/** A statement without the semicolon at its end. */
export function single(sql: string) {
	const tokens = read(sql);
	const last = typeof tokens === 'string' ? undefined : tokens.at(-1);
	return last?.kind === 'mark' && last.text === ';'
		? sql.slice(0, last.at)
		: sql;
}

/** Functions that run a text as SQL or show a table that is named in a text. The database does not mark them as volatile. */
const RUNS_TEXT =
	/^(crosstab\w*|connectby|xpath_table|(query|cursor|table|schema|database)_to_xml\w*|master_run_on_worker|run_command_on_\w+)$/;
/** Where passwords and keys are kept. */
const SECRET =
	/^(hdb_catalog|hdb_metadata|pg_authid|pg_shadow|_?pg_user_mappings?|user_mapping_options|pg_subscription)$/i;

/**
 * Why a statement is not a single SELECT, or nothing. Postgres itself refuses changes in a
 * transaction for reading, but a second statement could end that transaction.
 */
export function objection(sql: string): string | undefined {
	const tokens = read(single(sql));
	if (typeof tokens === 'string') return `This cannot be read: ${tokens}`;
	const first = tokens.find(({ text }) => text !== '(');
	if (
		first?.kind !== 'word' ||
		!/^(select|with|values|table)$/i.test(first.text)
	)
		return 'Give one statement that starts with SELECT, WITH, VALUES or TABLE. sql.run takes the others';
	let depth = 0;
	for (const { kind, text } of tokens) {
		if (kind === 'word' || kind === 'quoted') {
			if (SECRET.test(text))
				return `${text.toLowerCase()} holds passwords or keys. The other operations show what is in it without them`;
			continue;
		}
		if (kind === 'text' && /hdb_catalog/i.test(text))
			return 'hdb_catalog holds passwords or keys, so it cannot be named in a text either';
		if (kind !== 'mark') continue;
		if (text === ';') return 'Give one statement. sql.run takes several';
		if (text === '(') depth++;
		if (text === ')' && --depth < 0) break;
	}
	if (depth !== 0) return 'The brackets do not match';
	const { called, fields } = names(sql);
	const runs = [...called, ...fields].find((name) => RUNS_TEXT.test(name));
	return (
		runs &&
		`${runs} runs or shows what a text names, which cannot be checked. Use sql.run`
	);
}

/**
 * The names that can run a function: in front of a bracket, which words such as IN are too, and after a dot,
 * because (value).name is name(value). And the signs, which can be operators.
 */
export function names(sql: string) {
	const all = read(single(sql));
	const tokens = typeof all === 'string' ? [] : all;
	const is = (at: number, mark: string) =>
		tokens[at]?.kind === 'mark' && tokens[at]?.text === mark;
	const called = new Set<string>();
	const fields = new Set<string>();
	let signs = '';
	tokens.forEach(({ kind, text, at }, i) => {
		if (kind === 'mark')
			signs += tokens[i - 1]?.at === at - 1 ? text : ` ${text}`;
		if (kind !== 'word' && kind !== 'quoted') return;
		const found = is(i + 1, '(') ? called : is(i - 1, '.') ? fields : undefined;
		// Postgres makes A to Z small, and in some encodings the other letters too.
		const small =
			kind === 'quoted'
				? [text]
				: [
						text.replace(/[A-Z]/g, (one) => one.toLowerCase()),
						text.toLowerCase(),
					];
		for (const name of small) found?.add(name);
	});
	return { called: [...called], fields: [...fields], signs };
}

// Hasura reads a " or a \ inside of """ in its own way, so a text with one is not taken.
const GRAPHQL =
	/"""[^"\\]*"""|"""|"(?:[^"\\\n]|\\[^\n])*"|#[^\n]*|[_A-Za-z]\w*|[^\s]/g;

/** Whether a GraphQL document holds operations of this kind and no others. */
export function only(document: string, kind: 'query' | 'mutation') {
	let depth = 0;
	let start = true;
	const kinds: string[] = [];
	for (const [token] of document.replace(/\r\n?/g, '\n').matchAll(GRAPHQL)) {
		if (token === '"' || token === '"""') return false;
		if (
			token.startsWith('#') ||
			token.startsWith('"') ||
			token === ',' ||
			token === '\ufeff'
		)
			continue;
		if (start) kinds.push(token === '{' ? 'query' : token);
		start = false;
		if (/^[({[]$/.test(token)) depth++;
		if (/^[)}\]]$/.test(token)) {
			depth--;
			if (depth < 0) return false;
			start = depth === 0 && token === '}';
		}
	}
	return (
		depth === 0 &&
		start &&
		kinds.includes(kind) &&
		kinds.every((one) => one === kind || one === 'fragment')
	);
}
