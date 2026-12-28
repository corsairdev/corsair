import { bare, CREDENTIALS } from './shapes';

type Token = { text: string; quoted: boolean; written: string };
type Tree = (Token | Tree)[];

const OPERATORS = new Set([
	'=',
	'!=',
	'*=*',
	'*=',
	'=*',
	'>',
	'>=',
	'<',
	'<=',
	'%=',
	'~=',
	'~*',
]);
const FUNCTIONS = new Set(['iseditedon', 'hasreminderfor', 'isdueon']);
const TREE = new Set([
	'parents',
	'children',
	'ancestors',
	'links',
	'backlinks',
]);
const PROPERTIES = new Set(
	'noteId title type mime isProtected isArchived dateCreated dateModified utcDateCreated utcDateModified parentCount childrenCount attributeCount labelCount ownedLabelCount relationCount ownedRelationCount relationCountIncludingLinks ownedRelationCountIncludingLinks targetRelationCount targetRelationCountIncludingLinks contentSize contentAndAttachmentsSize contentAndAttachmentsAndRevisionsSize revisionCount'
		.toLowerCase()
		.split(' '),
);
const SIGNS = '=*><!-+%,';

class Unreadable extends Error {}
const no = (why: string): never => {
	throw new Unreadable(
		`${why}. Trilium would not say so and find the wrong notes`,
	);
};

export const GUESS = 'a search cannot ask for the password of a shared note';
/** A condition on the password would find it out letter by letter. */
const named = (name: string) => {
	if (bare(name.replace(/^[#~]!?/, '')) === CREDENTIALS)
		throw new Unreadable(GUESS);
};

/** Splits a search into words and conditions, at the same places as Trilium. */
function split(query: string) {
	const words: Token[] = [];
	const conditions: Token[] = [];
	let text = query;
	let quote = '';
	let started = false;
	let word = '';
	const end = (always = false) => {
		if (word || always)
			(started ? conditions : words).push({
				text: word.toLowerCase(),
				quoted: Boolean(quote),
				written: word,
			});
		word = '';
	};
	if (/^=[^=\s]/.test(text)) text = text.slice(1);
	for (let i = 0; i < text.length; i++) {
		const sign = text[i]!;
		if (sign === '\\') {
			word += text[++i] ?? sign;
			continue;
		}
		const signBefore = word !== '' && SIGNS.includes(word.at(-1)!);
		if ('"\'`'.includes(sign)) {
			if (!quote && (!word || signBefore)) {
				end();
				quote = sign;
			} else if (quote === sign) {
				end(true);
				quote = '';
			} else word += sign;
			continue;
		}
		if (!quote) {
			if (word.toLowerCase() === 'note' && sign === '.' && i + 1 < text.length)
				started = true;
			if (!word && /^\(+\s*(#|~|note\.)/i.test(text.slice(i))) started = true;
			if (sign === '#' || sign === '~') {
				if (!started && word) {
					word += sign;
					continue;
				}
				if (started) end();
				started = true;
				word = sign;
				continue;
			}
			if (
				((word === '#' || word === '~') && sign === '!') ||
				(word === '~' && (sign === '=' || sign === '*'))
			) {
				word += sign;
				continue;
			}
			if (/\s/.test(sign)) {
				end();
				continue;
			}
			if (started && '().,'.includes(sign)) {
				end();
				word = sign;
				end();
				continue;
			}
			if (
				started &&
				word !== '#!' &&
				word !== '~!' &&
				signBefore !== SIGNS.includes(sign)
			) {
				end();
				word = sign;
				continue;
			}
			if (sign === ',') continue;
		}
		word += sign;
	}
	if (quote)
		no(
			'a quote is opened and not closed. Put \\ before a quote that is part of the text',
		);
	end();
	return { words, conditions };
}

function nest(tokens: Token[]) {
	const open: Tree[] = [[]];
	for (const token of tokens) {
		if (token.quoted || (token.text !== '(' && token.text !== ')'))
			open.at(-1)!.push(token);
		else if (token.text === '(') open.push([]);
		else {
			const done = open.pop()!;
			if (!open.length) no('a bracket is closed and was not opened');
			open.at(-1)!.push(done);
		}
	}
	if (open.length > 1) no('a bracket is opened and not closed');
	return open[0]!;
}

/** Trilium looks for these words themselves, which is not what they are meant for here. */
function check(words: Token[], more: boolean) {
	const plain = words.filter(({ quoted }) => !quoted);
	if (
		plain.some(
			({ text, written }) => /^not\(+[#~n]/.test(text) || written === 'NOT',
		) ||
		(more && words.at(-1)?.quoted === false && words.at(-1)?.text === 'not')
	)
		no(
			'NOT is read as a word to look for here. Put a # before it, such as # not(#done)',
		);
	if (plain.some(({ written }) => written === 'OR'))
		no(
			'words cannot be joined with OR, only conditions, such as note.content *=* "beans" OR note.content *=* "peas"',
		);
	if (
		plain.some(({ written }) => written === 'AND') ||
		(more &&
			words.at(-1)?.quoted === false &&
			/^(and|or)$/.test(words.at(-1)!.text))
	)
		no(
			'AND and OR stand between conditions only. All words are needed anyway, and so are the conditions after them',
		);
}

/** Checks one group of conditions. `at` is where it is reading. */
function group(tokens: Tree) {
	let at = 0;
	const plain = (token: Token | Tree | undefined) =>
		token && !Array.isArray(token) ? token : undefined;
	const next = () => plain(tokens[at])?.text ?? '';
	const operator = () => {
		const token = plain(tokens[at]);
		return token && !token.quoted && OPERATORS.has(token.text)
			? token.text
			: undefined;
	};
	const value = () => {
		const token = plain(tokens[++at]);
		if (!token?.text) return no('there is no value after a comparison');
		if (!token.quoted) {
			if (
				/^[#~]/.test(token.text) ||
				token.text === 'note' ||
				OPERATORS.has(token.text)
			)
				no(
					'a comparison needs a value, in quotes if it is more than one plain word',
				);
			if (
				/^(now|today|month|year)$/.test(token.text) &&
				/^[+-]$/.test(plain(tokens[at + 1])?.text ?? '')
			) {
				at += 2;
				if (!/^\d+$/.test(next())) no('there is no number after + or -');
			}
		}
		at++;
	};
	const label = () => {
		if (operator()) value();
	};
	const relation = () => {
		if (next() === '.') property();
		else if (operator())
			no(
				'a relation is compared by what is behind it, such as ~author.title="Tolkien"',
			);
	};
	const property = (): void => {
		if (next() !== '.') no('a dot is missing after note or ~relation');
		at++;
		const name = next();
		at++;
		if (FUNCTIONS.has(name)) {
			if (!Array.isArray(tokens[at]))
				no(`${name} needs brackets with a day or a range in it`);
			at++;
			return;
		}
		if (TREE.has(name)) return property();
		if (name === 'labels' || name === 'relations') {
			if (next() !== '.') no(`a dot and a name are missing after ${name}`);
			at++;
			if (!/^[\p{L}\p{N}_:]+$/u.test(next()))
				no(`a name is missing after ${name}`);
			named(next());
			at++;
			return name === 'labels' ? label() : relation();
		}
		if (
			!PROPERTIES.has(name) &&
			!['content', 'rawcontent', 'text'].includes(name)
		)
			no(
				'note. is followed by something Trilium does not know, or a value with a dot in it is not in quotes',
			);
		const found =
			operator() ??
			no(
				'a property of note needs a comparison, such as note.title *=* "budget"',
			);
		if (name === 'text' && found !== '*=*')
			no('note.text can only be compared with *=*');
		value();
	};
	let joined = '';
	let open = true;
	// A # or ~ by itself only says that the conditions start.
	tokens = tokens.filter(
		(token) =>
			Array.isArray(token) || token.quoted || !/^[#~]$/.test(token.text),
	);
	if (!tokens.length) no('there is nothing between the brackets');
	while (at < tokens.length) {
		const token = tokens[at]!;
		if (Array.isArray(token)) {
			group(token);
			at++;
			open = false;
			continue;
		}
		const { text, quoted } = token;
		if (!quoted && (text === 'and' || text === 'or')) {
			if (open) no(`there is nothing before "${text}"`);
			if (joined && joined !== text)
				no(
					'AND and OR are mixed. Put brackets around the parts that belong together',
				);
			joined = text;
			open = true;
			at++;
			continue;
		}
		at++;
		if (!quoted && text === 'not') {
			if (!Array.isArray(tokens[at]))
				no('NOT needs brackets, such as not(#done)');
			group(tokens[at] as Tree);
			at++;
		} else if (!quoted && text === 'note') property();
		else if (!quoted && /^[#~]!?[\p{L}\p{N}_:]+$/u.test(text)) {
			named(text);
			(text[0] === '#' ? label : relation)();
		} else if (!quoted && (text === 'orderby' || text === 'limit'))
			no(
				'the order and the number of notes are given in orderBy, orderDirection and limit',
			);
		else
			no(
				'words to look for come before the conditions, and a value of more than one word needs quotes',
			);
		open = false;
	}
	if (open) no('there is nothing after the last AND or OR');
}

/**
 * Trilium leaves out the part of a search it cannot read, finds every note instead, and does not say so. This reads
 * a search the way Trilium does and says what is wrong with it, or nothing.
 */
export function unreadable(query: string): string | undefined {
	try {
		const { words, conditions } = split(query);
		if (!conditions.length && !words.some(({ text }) => text))
			no('there is nothing to look for');
		check(words, conditions.length > 0);
		if (conditions.length) group(nest(conditions));
	} catch (error) {
		if (error instanceof Unreadable) return error.message;
		throw error;
	}
}
