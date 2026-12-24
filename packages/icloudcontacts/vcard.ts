// Reading and editing vCards line by line. A card holds much more than this
// plugin knows about, so an edit replaces the lines it is about and leaves every
// other one exactly as Apple wrote it.
import { ICloudContactsError } from './dav';

export type Line = {
	/** "item1" in item1.EMAIL: ties a value to its label. Empty for most lines. */
	group: string;
	name: string;
	/** Everything before the colon, as written. */
	head: string;
	/** Names in upper case. One name can come more than once (type=HOME;type=pref). */
	params: [string, string][];
	/** As written, still escaped. */
	value: string;
};
/** The lines between BEGIN:VCARD and END:VCARD. */
export type Card = Line[];

export type Labeled<T> = T & { label: string | null };
export type Address = {
	poBox: string | null;
	street: string | null;
	city: string | null;
	state: string | null;
	postalCode: string | null;
	country: string | null;
};
export type Contact = {
	id: string;
	uid: string | null;
	etag: string | null;
	name: string;
	prefix: string | null;
	firstName: string | null;
	middleName: string | null;
	lastName: string | null;
	suffix: string | null;
	nickname: string | null;
	company: string | null;
	department: string | null;
	jobTitle: string | null;
	isCompany: boolean;
	emails: Labeled<{ email: string }>[];
	phones: Labeled<{ phone: string }>[];
	addresses: Labeled<Address>[];
	urls: Labeled<{ url: string }>[];
	relatedNames: Labeled<{ name: string }>[];
	dates: Labeled<{ date: string }>[];
	socialProfiles: {
		service: string | null;
		username: string | null;
		url: string | null;
	}[];
	birthday: string | null;
	note: string | null;
	hasPhoto: boolean;
	updatedAt: string | null;
};
export type Place = { id: string; etag: string | null };

const invalid = (message: string) =>
	new ICloudContactsError(message, 'invalid');

// ── Text ────────────────────────────────────────────────────────────────────

const unescape = (value: string) =>
	value.replace(/\\([\s\S])/g, (_, char: string) =>
		char === 'n' || char === 'N' ? '\n' : char,
	);
const escape = (value: string) =>
	value
		.replace(/\r\n?/g, '\n')
		// A vCard has no way to write other control characters.
		.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '')
		.replace(/[\\,;]/g, '\\$&')
		.replaceAll('\n', '\\n');

/** The parts of N, ORG and ADR: split at semicolons that are not escaped. */
function parts(value: string): string[] {
	const found = [''];
	for (let i = 0; i < value.length; i++) {
		const char = value[i] ?? '';
		if (char === '\\') {
			found[found.length - 1] += char + (value[++i] ?? '');
		} else if (char === ';') found.push('');
		else found[found.length - 1] += char;
	}
	return found.map((part) => unescape(part).trim());
}

/** Splits at a character that is not inside double quotes. */
function splitOutsideQuotes(text: string, at: string): string[] {
	const found = [''];
	let quoted = false;
	for (const char of text) {
		if (char === '"') quoted = !quoted;
		if (char === at && !quoted) found.push('');
		else found[found.length - 1] += char;
	}
	return found;
}

function readLine(text: string): Line | null {
	let quoted = false;
	let colon = -1;
	for (let i = 0; i < text.length && colon < 0; i++) {
		if (text[i] === '"') quoted = !quoted;
		else if (text[i] === ':' && !quoted) colon = i;
	}
	if (colon < 1) return null;
	const head = text.slice(0, colon);
	const [first = '', ...rest] = splitOutsideQuotes(head, ';');
	const dot = first.indexOf('.');
	return {
		head,
		// Apple writes item1, others ITEM1 beside it for the same thing.
		group: dot > 0 ? first.slice(0, dot).toLowerCase() : '',
		name: first.slice(dot + 1).toUpperCase(),
		params: rest.flatMap((param): [string, string][] => {
			const equals = param.indexOf('=');
			// vCard 2.1 writes TEL;HOME for TEL;TYPE=HOME.
			if (equals < 0) return [['TYPE', param]];
			const name = param.slice(0, equals).toUpperCase();
			return param
				.slice(equals + 1)
				.replaceAll('"', '')
				.split(name === 'TYPE' ? ',' : '\u0000')
				.map((value) => [name, value]);
		}),
		value: text.slice(colon + 1),
	};
}

/** Real cards have a few dozen. More is not a person, and costs everyone else time. */
const MAX_LINES = 1000;

/**
 * Every card in a file, which can hold a whole address book. A card inside
 * another (the assistant in an old AGENT line) is skipped with its lines, and
 * one that was never closed still counts when the next one begins.
 */
export function readCards(text: string): Card[] {
	const cards: Card[] = [];
	let card: Card | null = null;
	let inner = 0;
	const lines = text.split(/\r\n|\r|\n/);
	const close = () => {
		if (card?.length) cards.push(card);
		card = null;
		inner = 0;
	};
	for (let i = 0; i < lines.length; i++) {
		// Files joined end to end carry a byte order mark in the middle.
		const start = (lines[i] ?? '').replace(/^\uFEFF/, '');
		const pieces = [start];
		// Quoted-printable (old Android exports) ends a line that goes on with "=".
		if (/^[^:]*;(?:ENCODING=)?QUOTED-PRINTABLE[;:]/i.test(start))
			while (
				pieces.at(-1)?.endsWith('=') &&
				i + 1 < lines.length &&
				!/^(?:END|BEGIN):VCARD\s*$/i.test(lines[i + 1] ?? '')
			) {
				pieces[pieces.length - 1] = pieces.at(-1)?.slice(0, -1) ?? '';
				pieces.push((lines[++i] ?? '').replace(/^[ \t]/, ''));
			}
		while (/^[ \t]/.test(lines[i + 1] ?? ''))
			pieces.push((lines[++i] ?? '').slice(1));
		// Version 2.1 also writes a photo as bare rows of base64, not indented, up to a
		// blank line. No property looks like that: each has a colon.
		if (/^[^:]*;(?:ENCODING=)?(?:BASE64|B)[;:]/i.test(start))
			while (/^[A-Za-z\d+/]+={0,2}\s*$/.test(lines[i + 1] ?? ''))
				pieces.push((lines[++i] ?? '').trim());
		const line = pieces
			.join('')
			// XML and vCard have no way to hold these, and iCloud refuses them.
			.replace(/[\u0000-\u0008\u000b-\u001f\u007f\ufffe\uffff]/g, '');
		if (/^BEGIN:VCARD\s*$/i.test(line)) {
			const before = card?.at(-1);
			if (card && (inner || before?.name === 'AGENT')) inner++;
			else {
				close();
				card = [];
			}
		} else if (/^END:VCARD\s*$/i.test(line)) {
			if (inner) inner--;
			else close();
		} else if (card && !inner && line.trim()) {
			const read = readLine(line);
			if (read && card.push(read) > MAX_LINES)
				throw new ICloudContactsError(
					`A contact has more than ${MAX_LINES} lines, so it was not read.`,
					'bad_card',
				);
		}
	}
	close();
	return cards;
}

/** A file's bytes as text. Old exports are often not UTF-8, and reading them as if they were ruins every é. */
export function decodeFile(bytes: Uint8Array): string {
	if (bytes[0] === 0xff && bytes[1] === 0xfe)
		return new TextDecoder('utf-16le').decode(bytes);
	if (bytes[0] === 0xfe && bytes[1] === 0xff)
		return new TextDecoder('utf-16be').decode(bytes);
	try {
		return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
	} catch {
		const latin = new TextDecoder('windows-1252').decode(bytes);
		const named = /CHARSET="?([\w-]+)/i.exec(latin)?.[1];
		if (!named || /^utf-?8$/i.test(named)) return latin;
		try {
			return new TextDecoder(named).decode(bytes);
		} catch {
			return latin;
		}
	}
}

export function readCard(text: string): Card {
	const [card] = readCards(text);
	if (!card)
		throw new ICloudContactsError(
			'iCloud sent a contact that is not a vCard.',
			'bad_card',
		);
	return card;
}

/** At most 75 bytes a line, never cutting a character in half. */
function fold(line: string): string {
	if (Buffer.byteLength(line) <= 75) return line;
	const rows: string[] = [];
	let row = '';
	let size = 0;
	for (const char of line) {
		const bytes = Buffer.byteLength(char);
		if (size + bytes > 75) {
			rows.push(row);
			row = ' ';
			size = 1;
		}
		row += char;
		size += bytes;
	}
	return [...rows, row].join('\r\n');
}

export const writeCard = (card: Card) =>
	[
		'BEGIN:VCARD',
		...card.map(({ head, value }) => fold(`${head}:${value}`)),
		'END:VCARD',
		'',
	].join('\r\n');

const line = (head: string, value: string): Line => {
	const made = readLine(`${head}:${value}`);
	if (!made) throw new Error('A vCard line needs a name.');
	return made;
};

const all = (card: Card, name: string) =>
	card.filter((entry) => entry.name === name);
const first = (card: Card, name: string) =>
	card.find((entry) => entry.name === name);

function decode(value: string, charset: string): string {
	const bytes: number[] = [];
	for (let i = 0; i < value.length; i++) {
		const code = value.slice(i + 1, i + 3);
		if (value[i] === '=' && /^[0-9a-f]{2}$/i.test(code)) {
			bytes.push(Number.parseInt(code, 16));
			i += 2;
		} else bytes.push(...Buffer.from(value[i] ?? ''));
	}
	try {
		return new TextDecoder(charset).decode(Uint8Array.from(bytes));
	} catch {
		return Buffer.from(bytes).toString('utf8');
	}
}
/**
 * The value as vCard 3.0 writes it. Quoted-printable is undone part by part, so
 * an encoded semicolon stays inside its part.
 */
function decoded({ value, params }: Line): string {
	if (!params.some(([, v]) => /^quoted-printable$/i.test(v))) return value;
	const charset = params.find(([name]) => name === 'CHARSET')?.[1] ?? 'utf-8';
	return value
		.split(/(?<!\\);/)
		.map((part) => escape(unescape(decode(part, charset))))
		.join(';');
}
const textOf = (card: Card, name: string) =>
	all(card, name)
		.map((entry) => unescape(decoded(entry)).trim())
		.find(Boolean) ?? null;
const partsOf = (card: Card, name: string) => {
	const entry = first(card, name);
	return entry ? parts(decoded(entry)) : [];
};

// ── Labels ──────────────────────────────────────────────────────────────────

const typesOf = (entry: Line) =>
	entry.params
		.filter(([name]) => name === 'TYPE')
		.map(([, value]) => value.toUpperCase());

/** Says nothing about which number or address it is. */
const NOISE = new Set([
	'TEXT',
	'TEXTPHONE',
	'VIDEO',
	'INTERNET',
	'VOICE',
	'PREF',
	'X400',
	'MSG',
	'DOM',
	'INTL',
	'POSTAL',
	'PARCEL',
]);
const SPOKEN: Record<string, string> = { CELL: 'mobile' };

/** Labels by item group, read once for a whole card. */
const labelsOf = (card: Card) =>
	new Map(
		card
			.filter(({ name, group }) => group && name === 'X-ABLABEL')
			.map(({ group, value }) => [group, unescape(value).trim()]),
	);

function labelOf(labels: Map<string, string>, entry: Line): string | null {
	const text = entry.group && labels.get(entry.group);
	// Apple's built-in labels are written _$!<HomePage>!$_.
	if (text) return /^_\$!<(.*)>!\$_$/.exec(text)?.[1]?.toLowerCase() || text;
	const types = typesOf(entry).filter((type) => !NOISE.has(type));
	if (types.includes('FAX')) {
		const where = types.find((type) => type !== 'FAX');
		return where ? `${where.toLowerCase()} fax` : 'fax';
	}
	const type = types.find((t) => t !== 'CELL') ?? types[0];
	return type ? (SPOKEN[type] ?? type.toLowerCase()) : null;
}

type Kind = {
	name: string;
	/** Labels Apple keeps in TYPE. Every other one gets an item group and X-ABLabel. */
	types: Record<string, string[]>;
	always?: string[];
	/** Apple's own labels beyond those, which its apps translate. */
	builtIn?: string[];
	fallback: string;
	write: (value: string) => string;
	/** Two spellings of the same thing, so an unchanged entry keeps its line. */
	same: (value: string) => string;
	/** Lines beside a value that an edit from one to the other makes wrong. */
	stale?: (before: string, after: string) => string[];
};
/** A web or email address or number has no commas to escape; only a line break would do harm. */
const plain = (value: string) =>
	value
		.replace(/[\u0000-\u001f\u007f]+/g, ' ')
		.trim()
		.replaceAll('\\', '\\\\');

const EMAIL: Kind = {
	name: 'EMAIL',
	always: ['INTERNET'],
	types: { home: ['HOME'], work: ['WORK'] },
	builtIn: ['Other', 'School'],
	fallback: 'home',
	write: plain,
	same: (value) => value.trim().toLowerCase(),
};
const PHONE: Kind = {
	name: 'TEL',
	types: {
		mobile: ['CELL', 'VOICE'],
		iphone: ['IPHONE', 'CELL', 'VOICE'],
		home: ['HOME', 'VOICE'],
		work: ['WORK', 'VOICE'],
		main: ['MAIN'],
		'home fax': ['HOME', 'FAX'],
		'work fax': ['WORK', 'FAX'],
		pager: ['PAGER'],
		other: ['OTHER', 'VOICE'],
	},
	fallback: 'mobile',
	write: plain,
	same: (value) => value.replace(/[^\d+*#,;a-z]/gi, ''),
};
const URL_KIND: Kind = {
	name: 'URL',
	types: { home: ['HOME'], work: ['WORK'] },
	builtIn: ['HomePage', 'Other', 'School'],
	fallback: 'homepage',
	write: plain,
	same: (value) => value.trim(),
};
const RELATED: Kind = {
	name: 'X-ABRELATEDNAMES',
	types: {},
	builtIn: [
		'Mother',
		'Father',
		'Parent',
		'Brother',
		'Sister',
		'Child',
		'Son',
		'Daughter',
		'Friend',
		'Spouse',
		'Partner',
		'Assistant',
		'Manager',
		'Other',
	],
	fallback: 'other',
	write: escape,
	same: (value) => value.trim(),
};
const DATE: Kind = {
	name: 'X-ABDATE',
	types: {},
	builtIn: ['Anniversary', 'Other'],
	fallback: 'anniversary',
	write: plain,
	same: (value) => value.replace(/\D/g, '').slice(0, 8) || value.trim(),
};
const ADDRESS: Kind = {
	name: 'ADR',
	types: { home: ['HOME'], work: ['WORK'] },
	builtIn: ['Other', 'School'],
	fallback: 'home',
	write: (value) => value,
	same: (value) => JSON.stringify(readAddress(value)),
	stale: (before, after) => {
		const [a, b] = [readAddress(before), readAddress(after)];
		return [
			// Apple's district names belong to a city, and its country code to a country.
			...(a.city === b.city && a.state === b.state && a.country === b.country
				? []
				: ['X-APPLE-SUBLOCALITY', 'X-APPLE-SUBADMINISTRATIVEAREA']),
			...(a.country === b.country ? [] : ['X-ABADR']),
		];
	},
};

/** ADR as people write an address. The "extended" part, which Apple never uses, reads as part of the street. */
function readAddress(value: string): Address {
	const [poBox, extended, street, city, state, postalCode, country] =
		parts(value);
	return {
		poBox: poBox || null,
		street: [extended, street].filter(Boolean).join('\n') || null,
		city: city || null,
		state: state || null,
		postalCode: postalCode || null,
		country: country || null,
	};
}
const writeAddress = (address: Partial<Address>) =>
	[
		address.poBox,
		'',
		address.street,
		address.city,
		address.state,
		address.postalCode,
		address.country,
	]
		.map((part) => escape(part?.trim() ?? ''))
		.join(';');

/** What only says something about the value it shares an item group with. */
const isCompanion = ({ name }: Line) =>
	['X-ABLABEL', 'X-ABADR', 'X-ADDRESSING-GRAMMAR'].includes(name) ||
	name.startsWith('X-APPLE-');

/** Puts new lines where the old ones of that name were, or at the end. */
function place(card: Card, name: string, lines: Line[]): Card {
	const at = card.findIndex((entry) => entry.name === name);
	const kept = card.filter((entry) => entry.name !== name);
	const index =
		at < 0
			? kept.length
			: card.slice(0, at).filter((e) => e.name !== name).length;
	return [...kept.slice(0, index), ...lines, ...kept.slice(index)];
}

/** What a line says beside its label, such as the mark for a date without a year. True as long as the value is. */
const otherParams = ({ head }: Line) =>
	splitOutsideQuotes(head, ';')
		.slice(1)
		.filter((param) => param.includes('=') && !/^type=/i.test(param))
		.map((param) => `;${param}`)
		.join('');

type Entry = {
	value: string;
	label?: string | null;
	/** Written into the line beside its types, like ";X-APPLE-OMIT-YEAR=1604". */
	params?: string;
	/** The value, filled in from the line it turns out to replace. */
	from?: (old: string) => string;
};

/**
 * Sets every email, phone or other labeled value of a card to exactly these.
 * Each entry looks for the line it came from, so what Apple stored with that
 * line survives: the same value and label first, then the same value under a
 * new label, then a new value under the same label.
 */
function setLabeled(card: Card, kind: Kind, entries: Entry[]): Card {
	const labels = labelsOf(card);
	const free = new Set(all(card, kind.name));
	const label = (entry: Entry) => entry.label?.trim().toLowerCase() || null;
	const oldLabel = (old: Line) => labelOf(labels, old)?.toLowerCase() ?? null;
	// An address is compared part by part, and each part is unescaped there.
	const read = (value: string) => (kind === ADDRESS ? value : unescape(value));
	const valueOf = (entry: Entry, old?: Line) =>
		kind.write(old && entry.from ? entry.from(old.value) : entry.value);
	const sameValue = (entry: Entry, old: Line) =>
		kind.same(read(old.value)) === kind.same(read(valueOf(entry, old)));
	const from = new Map<Entry, Line>();
	for (const fits of [
		(entry: Entry, old: Line) =>
			sameValue(entry, old) &&
			(!label(entry) || label(entry) === oldLabel(old)),
		sameValue,
		(entry: Entry, old: Line) =>
			(label(entry) ?? kind.fallback) === oldLabel(old),
	])
		for (const entry of entries) {
			if (from.has(entry)) continue;
			const old = [...free].find((candidate) => fits(entry, candidate));
			if (!old) continue;
			free.delete(old);
			from.set(entry, old);
		}

	const alone = (group: string) =>
		card.filter((other) => other.group === group && !isCompanion(other))
			.length === 1;
	const used = new Set(card.map(({ group }) => group));
	let next = 1;
	const freeGroup = () => {
		while (used.has(`item${next}`)) next++;
		used.add(`item${next}`);
		return `item${next}`;
	};
	const dropped = new Set<Line>();
	const drop = (group: string, names?: string[]) => {
		for (const other of card)
			if (
				group &&
				other.group === group &&
				isCompanion(other) &&
				(!names || names.includes(other.name))
			)
				dropped.add(other);
	};
	const lines = entries.flatMap((entry, index) => {
		const old = from.get(entry);
		const value = valueOf(entry, old);
		const wanted = entry.label?.trim() || null;
		if (old && (!wanted || label(entry) === oldLabel(old))) {
			if (old.group && alone(old.group))
				drop(old.group, kind.stale?.(old.value, value) ?? []);
			// The same number written another way is still a change someone asked for.
			return unescape(old.value).trim() === unescape(value).trim() ||
				(kind === ADDRESS && sameValue(entry, old))
				? [old]
				: [line(old.head, value)];
		}
		const name = wanted ?? kind.fallback;
		const types = Object.hasOwn(kind.types, name.toLowerCase())
			? kind.types[name.toLowerCase()]
			: undefined;
		const preferred = old
			? typesOf(old).includes('PREF')
			: index === 0 && !from.size && !free.size;
		const head = `${kind.name}${[
			...(kind.always ?? []),
			...(types ?? []),
			...(preferred ? ['pref'] : []),
		]
			.map((type) => `;type=${type}`)
			.join('')}${old ? otherParams(old) : (entry.params ?? '')}`;
		// A new label for an old value: what else its group says about it stays true.
		let group = '';
		if (old?.group && alone(old.group)) {
			drop(old.group, ['X-ABLABEL']);
			if (
				card.some(
					(o) =>
						o.group === old.group && isCompanion(o) && o.name !== 'X-ABLABEL',
				)
			)
				group = old.group;
		}
		if (types) return [line(`${group ? `${group}.` : ''}${head}`, value)];
		group ||= freeGroup();
		const builtIn = kind.builtIn?.find(
			(known) => known.toLowerCase() === name.toLowerCase(),
		);
		return [
			line(`${group}.${head}`, value),
			line(`${group}.X-ABLabel`, builtIn ? `_$!<${builtIn}>!$_` : escape(name)),
		];
	});
	// A value that goes takes its label and the like with it, unless another value shares them.
	for (const { group } of free) if (group && alone(group)) drop(group);
	const removed = card.filter((other) => !dropped.has(other));
	const placed = place(removed, kind.name, lines);
	// Two values that shared a label and are both gone.
	const inUse = new Set(
		placed.filter((other) => !isCompanion(other)).map(({ group }) => group),
	);
	const hadValue = new Set([...free].map(({ group }) => group));
	return placed.filter(
		(other) =>
			!isCompanion(other) ||
			!hadValue.has(other.group) ||
			inUse.has(other.group),
	);
}

// ── Dates ───────────────────────────────────────────────────────────────────

/** Apple writes a birthday without a year as one in 1604. */
const NO_YEAR = '1604';

function readDate(entry: Line): string | null {
	const match = /^(\d{4}|--)-?(\d{2})-?(\d{2})/.exec(entry.value.trim());
	if (!match) return entry.value.trim() || null;
	const [, year, month, day] = match;
	const omitted = entry.params.find(
		([name]) => name === 'X-APPLE-OMIT-YEAR',
	)?.[1];
	return year === '--' || year === NO_YEAR || year === omitted
		? `--${month}-${day}`
		: `${year}-${month}-${day}`;
}

function dateLine(head: string, input: string): Line {
	const match = /^(\d{4}|-)-(\d{2})-(\d{2})$/.exec(input.trim());
	const [, year, month, day] = match ?? [];
	const written = `${year === '-' ? NO_YEAR : year}-${month}-${day}`;
	const at = new Date(`${written}T00:00:00Z`);
	if (
		!match ||
		Number.isNaN(at.getTime()) ||
		at.toISOString().slice(0, 10) !== written
	)
		throw invalid(
			'A date must be real and look like 1990-04-09, or --04-09 when the year is not known.',
		);
	return line(
		`${head}${year === '-' ? `;X-APPLE-OMIT-YEAR=${NO_YEAR}` : ''};value=date`,
		written,
	);
}

// ── Reading a contact ───────────────────────────────────────────────────────

export const isGroup = (card: Card) =>
	/^group$/i.test(
		first(card, 'X-ADDRESSBOOKSERVER-KIND')?.value.trim() ?? '',
	) || /^group$/i.test(first(card, 'KIND')?.value.trim() ?? '');
export const uidOf = (card: Card) => textOf(card, 'UID');
export const nameOf = (card: Card) => textOf(card, 'FN') ?? '';

export function describe(card: Card, { id, etag }: Place): Contact {
	const [lastName, firstName, middleName, prefix, suffix] = partsOf(card, 'N');
	const [company, department] = partsOf(card, 'ORG');
	const labels = labelsOf(card);
	const labeled = <T>(name: string, read: (entry: Line) => T | null) =>
		all(card, name).flatMap((entry) => {
			const value = read(entry);
			return value === null
				? []
				: [{ ...value, label: labelOf(labels, entry) }];
		});
	const plainText = (entry: Line) => unescape(decoded(entry)).trim();
	const updated = Date.parse(textOf(card, 'REV') ?? '');
	const birthday = first(card, 'BDAY');
	return {
		id,
		uid: uidOf(card),
		etag,
		name: nameOf(card),
		prefix: prefix || null,
		firstName: firstName || null,
		middleName: middleName || null,
		lastName: lastName || null,
		suffix: suffix || null,
		nickname: textOf(card, 'NICKNAME'),
		company: company || null,
		department: department || null,
		jobTitle: textOf(card, 'TITLE'),
		isCompany: showsCompany(card),
		emails: labeled('EMAIL', (e) => ({ email: plainText(e) })),
		phones: labeled('TEL', (e) => ({
			// vCard 4 writes numbers as links.
			phone: plainText(e).replace(/^tel:/i, ''),
		})),
		addresses: labeled('ADR', (e) => readAddress(decoded(e))),
		urls: labeled('URL', (e) => ({ url: plainText(e) })),
		relatedNames: labeled('X-ABRELATEDNAMES', (e) => ({ name: plainText(e) })),
		dates: labeled('X-ABDATE', (e) => {
			const date = readDate(e);
			return date ? { date } : null;
		}),
		socialProfiles: all(card, 'X-SOCIALPROFILE').map((entry) => ({
			service:
				typesOf(entry)
					.find((t) => t !== 'PREF')
					?.toLowerCase() ?? null,
			username: entry.params.find(([name]) => name === 'X-USER')?.[1] || null,
			url: plainText(entry) || null,
		})),
		birthday: birthday ? readDate(birthday) : null,
		note: all(card, 'NOTE').map(plainText).filter(Boolean).join('\n') || null,
		hasPhoto: Boolean(first(card, 'PHOTO')?.value.trim()),
		updatedAt: Number.isNaN(updated) ? null : new Date(updated).toISOString(),
	};
}

// ── Changing a contact ──────────────────────────────────────────────────────

export type Fields = {
	prefix?: string | null;
	firstName?: string | null;
	middleName?: string | null;
	lastName?: string | null;
	suffix?: string | null;
	nickname?: string | null;
	company?: string | null;
	department?: string | null;
	jobTitle?: string | null;
	emails?: { email: string; label?: string | null }[];
	phones?: { phone: string; label?: string | null }[];
	addresses?: (Partial<Address> & { label?: string | null })[];
	urls?: { url: string; label?: string | null }[];
	relatedNames?: { name: string; label?: string | null }[];
	dates?: { date: string; label?: string | null }[];
	birthday?: string | null;
	note?: string | null;
};

const setText = (card: Card, name: string, value: string | null | undefined) =>
	value === undefined
		? card
		: place(card, name, value?.trim() ? [line(name, escape(value))] : []);

const FAMILY_FIRST =
	/[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u;

const showsCompany = (card: Card) =>
	/^company$/i.test(first(card, 'X-ABSHOWAS')?.value.trim() ?? '');

/** The one line phones show, from the parts a person has a name in. */
function displayName(card: Card): string {
	const [last = '', given = '', middle = '', prefix = '', suffix = ''] =
		partsOf(card, 'N');
	const [company = ''] = partsOf(card, 'ORG');
	if (company && showsCompany(card)) return company;
	const names = FAMILY_FIRST.test(last + given)
		? [last, given]
		: [prefix, given, middle, last, suffix];
	return (
		names.filter(Boolean).join(' ') ||
		company ||
		textOf(card, 'NICKNAME') ||
		textOf(card, 'EMAIL') ||
		textOf(card, 'TEL')?.replace(/^tel:/i, '') ||
		''
	);
}

/** Some apps store a person's name only as the line to show. Its last word becomes the last name. */
function withNameParts(card: Card): Card {
	const shown = nameOf(card);
	if (!shown || partsOf(card, 'N').some(Boolean) || shown === displayName(card))
		return card;
	const words = FAMILY_FIRST.test(shown) ? [shown] : shown.split(/\s+/);
	const last = words.length > 1 ? (words.pop() ?? '') : '';
	return place(card, 'N', [
		line('N', [last, words.join(' '), '', '', ''].map(escape).join(';')),
	]);
}

export function applyFields(before: Card, fields: Fields): Card {
	const NAMES = [
		'lastName',
		'firstName',
		'middleName',
		'prefix',
		'suffix',
	] as const;
	const differs = (sent: string | null | undefined, stored = '') =>
		sent !== undefined && (sent?.trim() ?? '') !== stored;
	const storedNames = partsOf(before, 'N');
	// A contact sent back as it was read carries its empty names along. Those are no change.
	const named = NAMES.some((field, i) =>
		differs(fields[field], storedNames[i]),
	);
	const card =
		named || differs(fields.company, partsOf(before, 'ORG')[0])
			? withNameParts(before)
			: before;
	let next = card;
	if (named) {
		const old = partsOf(card, 'N');
		const names = NAMES.map((field, index) => {
			const value = fields[field];
			return escape((value === undefined ? old[index] : value)?.trim() ?? '');
		});
		next = place(next, 'N', [line('N', names.join(';'))]);
	}
	if (fields.company !== undefined || fields.department !== undefined) {
		// ORG can go on below the department. Nobody asked to change that.
		const [company = '', department = '', ...rest] = partsOf(card, 'ORG');
		const org = [
			fields.company === undefined ? company : (fields.company ?? ''),
			fields.department === undefined ? department : (fields.department ?? ''),
			...rest,
		].map((part) => escape(part.trim()));
		next = place(
			next,
			'ORG',
			org.some(Boolean) ? [line('ORG', org.join(';'))] : [],
		);
	}
	next = setText(next, 'NICKNAME', fields.nickname);
	next = setText(next, 'TITLE', fields.jobTitle);
	next = setText(next, 'NOTE', fields.note);
	const birthday = first(card, 'BDAY');
	if (
		fields.birthday !== undefined &&
		!(birthday && fields.birthday === readDate(birthday))
	)
		next = place(
			next,
			'BDAY',
			fields.birthday ? [dateLine('BDAY', fields.birthday)] : [],
		);
	const list = <T extends { label?: string | null }>(
		kind: Kind,
		entries: T[] | undefined,
		read: (entry: T) => Omit<Entry, 'label'>,
	) => {
		if (entries)
			next = setLabeled(
				next,
				kind,
				entries.map((entry) => ({ ...read(entry), label: entry.label })),
			);
	};
	list(EMAIL, fields.emails, ({ email }) => ({ value: email }));
	list(PHONE, fields.phones, ({ phone }) => ({ value: phone }));
	list(URL_KIND, fields.urls, ({ url }) => ({ value: url }));
	list(RELATED, fields.relatedNames, ({ name }) => ({ value: name }));
	list(DATE, fields.dates, ({ date }) => {
		// A date another app wrote its own way can be sent back as it was read.
		const own = all(card, 'X-ABDATE').find((entry) => readDate(entry) === date);
		if (own) return { value: own.value };
		const { value, head } = dateLine('X', date);
		return { value, params: head.slice(1).replace(/;value=date$/, '') };
	});
	list(ADDRESS, fields.addresses, (address) => ({
		value: writeAddress(address),
		// A PO box that was read but not sent back is carried over from its own line, not lost.
		from: (old) =>
			writeAddress({
				...address,
				poBox:
					address.poBox === undefined ? readAddress(old).poBox : address.poBox,
			}),
	}));

	const person = partsOf(next, 'N').some(Boolean);
	const [company = ''] = partsOf(next, 'ORG');
	const shown = nameOf(card);
	// The shown name follows what it was made of, and is left alone when someone chose it.
	if (named || !shown || shown === displayName(card)) {
		if (!person && company)
			next = place(next, 'X-ABSHOWAS', [line('X-ABShowAs', 'COMPANY')]);
		else if (person !== partsOf(card, 'N').some(Boolean))
			next = place(next, 'X-ABSHOWAS', []);
		const name = displayName(next);
		if (!name)
			throw invalid(
				'A contact needs a name. Send firstName, lastName, company, an email or a phone number.',
			);
		if (name !== shown) next = place(next, 'FN', [line('FN', escape(name))]);
		if (!first(next, 'N')) next = [...next, line('N', ';;;;')];
	}
	return stamp(next);
}

export const stamp = (card: Card) =>
	place(card, 'REV', [
		line('REV', `${new Date().toISOString().slice(0, 19)}Z`),
	]);

const blank = (uid: string): Card => [
	line('VERSION', '3.0'),
	line('PRODID', '-//Corsair//iCloud Contacts//EN'),
	line('UID', uid),
];

export const createCard = (uid: string, fields: Fields): Card =>
	applyFields(blank(uid), fields);

// ── Photos ──────────────────────────────────────────────────────────────────

const PHOTO_TYPES: [string, string, (bytes: Uint8Array) => boolean][] = [
	[
		'JPEG',
		'image/jpeg',
		(b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
	],
	['PNG', 'image/png', (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e],
	['GIF', 'image/gif', (b) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46],
];
export const photoType = (bytes: Uint8Array) =>
	PHOTO_TYPES.find(([, , is]) => is(bytes));

export function setPhoto(card: Card, bytes: Uint8Array | null): Card {
	// Apple keeps these beside a photo; they describe the old one.
	const next = card.filter(
		({ name }) =>
			!['X-IMAGETYPE', 'X-IMAGEHASH', 'X-SHARED-PHOTO-DISPLAY-PREF'].includes(
				name,
			),
	);
	if (!bytes) return stamp(place(next, 'PHOTO', []));
	const type = photoType(bytes);
	if (!type) throw invalid('The photo must be a JPEG, PNG or GIF.');
	return stamp(
		place(next, 'PHOTO', [
			line(
				`PHOTO;ENCODING=b;TYPE=${type[0]}`,
				Buffer.from(bytes).toString('base64'),
			),
		]),
	);
}

/** Where the photo is: a link at iCloud, or the bytes in the card itself. */
export function photoOf(
	card: Card,
): { url: string } | { bytes: Buffer } | null {
	const photo = first(card, 'PHOTO');
	const value = photo?.value.trim();
	if (!photo || !value) return null;
	if (/^https:/i.test(value)) return { url: unescape(value) };
	const data = /^data:[^,]*;base64,(.*)$/is.exec(value)?.[1] ?? value;
	return { bytes: Buffer.from(data, 'base64') };
}

/** Who and what a card is, which a new copy gets anew, and what only a 4.0 reader wants. */
const IDENTITY = new Set(
	'VERSION PRODID UID REV KIND MEMBER X-ADDRESSBOOKSERVER-KIND X-ADDRESSBOOKSERVER-MEMBER SOURCE CLIENTPIDMAP XML PROFILE NAME MAILER CLASS SORT-STRING'.split(
		' ',
	),
);
const NOT_KEPT: Record<string, string> = {
	AGENT: "assistant's card",
	LOGO: 'logo',
	SOUND: 'sound',
	KEY: 'encryption key',
};

const realDay = (date: string | null) => {
	const [, year, month, day] =
		/^(\d{4}|-)-(\d{2})-(\d{2})$/.exec(date ?? '') ?? [];
	const at = new Date(
		`${year === '-' ? NO_YEAR : year}-${month}-${day}T00:00:00Z`,
	);
	return at.getUTCDate() === Number(day);
};

/** A line of any vCard version as version 3.0 writes it. */
function modern(entry: Line): Line {
	const params = entry.params.flatMap(([name, value]) => {
		if (/^(quoted-printable|base64|b|8bit|7bit)$/i.test(value)) return [];
		if (name === 'TYPE') return [`type=${value}`];
		if (name === 'PREF') return value === '1' ? ['type=pref'] : [];
		return name.startsWith('X-')
			? [`${name}=${value.replace(/[;:,]/g, ' ')}`]
			: [];
	});
	const value = decoded(entry);
	return line(
		[`${entry.group ? `${entry.group}.` : ''}${entry.name}`, ...params].join(
			';',
		),
		entry.name === 'TEL' ? value.replace(/^tel:/i, '') : value,
	);
}

/** A card from another app as one iCloud takes, with a new identity, and what had to stay behind. */
export function adoptCard(
	card: Card,
	uid: string,
): { card: Card; leftOut: string[] } {
	const old = textOf(card, 'VERSION') !== '3.0';
	const leftOut: string[] = [];
	const dates: { date: string; label: string }[] = [];
	const related: { name: string; label: string | null }[] = [];
	const own: Card = [];
	for (const entry of card) {
		const { name } = entry;
		if (IDENTITY.has(name) || name === 'PHOTO') continue;
		const lost = NOT_KEPT[name];
		if (lost) leftOut.push(lost);
		else if (name === 'BDAY' || name === 'ANNIVERSARY') {
			const date = readDate(entry);
			if (!date || !realDay(date))
				leftOut.push(
					`${name === 'BDAY' ? 'birthday' : 'anniversary'}${date ? ` "${date}"` : ''}`,
				);
			else if (name === 'ANNIVERSARY')
				dates.push({ date, label: 'anniversary' });
			else own.push(old ? dateLine('BDAY', date) : entry);
		} else if (name === 'RELATED') {
			if (/^(urn|https?|mailto):/i.test(entry.value))
				leftOut.push('link to a related contact');
			else
				related.push({
					name: unescape(decoded(entry)).trim(),
					label: typesOf(entry)[0]?.toLowerCase() ?? null,
				});
		} else if (name === 'ROLE' && !first(card, 'TITLE'))
			own.push(line('TITLE', decoded(entry)));
		else own.push(old ? modern(entry) : entry);
	}
	let made = withNameParts([...blank(uid), ...own]);
	// Beside the ones the card already has in Apple's own form.
	const known = describe(made, { id: '', etag: null });
	made = applyFields(made, {
		...(dates.length ? { dates: [...known.dates, ...dates] } : {}),
		...(related.length
			? { relatedNames: [...known.relatedNames, ...related] }
			: {}),
	});
	const photo = photoOf(card);
	if (photo && 'bytes' in photo && photoType(photo.bytes))
		made = setPhoto(made, photo.bytes);
	else if (photo) leftOut.push('photo');
	return { card: made, leftOut: [...new Set(leftOut)] };
}

/** What to call a card in a message, even one without a name to show. */
export const callIt = (card: Card) => nameOf(card) || displayName(card);

/** A card for people outside iCloud: a photo only they could open by link is put in or left out. */
export const withPhoto = (card: Card, bytes: Uint8Array | null) =>
	bytes && photoType(bytes)
		? setPhoto(card, bytes)
		: card.filter(({ name }) => name !== 'PHOTO');

// ── Groups ──────────────────────────────────────────────────────────────────

/**
 * Both cards say the same, to the letter. iCloud gives a card back the way it was
 * sent, except for a photo, which it swaps for a link.
 */
export function sameCard(a: Card, b: Card): boolean {
	const written = (card: Card) =>
		writeCard(card.filter(({ name }) => name !== 'PHOTO'));
	return written(a) === written(b) && !photoOf(a) === !photoOf(b);
}

const MEMBER = 'X-ADDRESSBOOKSERVER-MEMBER';
const memberUid = (value: string) => value.trim().replace(/^urn:uuid:/i, '');

const UUID = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i;
export const isUuid = (uid: string) => UUID.test(uid);
/**
 * One spelling per uid, so two can be compared. A UUID is the same in either
 * case. Any other uid is only itself: "Ana-1" and "ana-1" can be two people.
 */
export const sameUid = (uid: string) => (isUuid(uid) ? uid.toUpperCase() : uid);

export const membersOf = (card: Card) =>
	all(card, MEMBER).map(({ value }) => memberUid(value));

export function createGroup(uid: string, name: string): Card {
	return renameGroup(
		[...blank(uid), line('X-ADDRESSBOOKSERVER-KIND', 'group')],
		name,
	);
}

export const renameGroup = (card: Card, name: string) =>
	stamp(setText(setText(card, 'N', name), 'FN', name));

export function changeMembers(
	card: Card,
	add: string[],
	remove: string[],
): Card {
	const leaving = new Set(remove.map(sameUid));
	const kept = all(card, MEMBER).filter(
		({ value }) => !leaving.has(sameUid(memberUid(value))),
	);
	const known = new Set(kept.map(({ value }) => sameUid(memberUid(value))));
	const added: Line[] = [];
	for (const uid of add) {
		if (known.has(sameUid(uid))) continue;
		known.add(sameUid(uid));
		added.push(line(MEMBER, `urn:uuid:${uid}`));
	}
	return stamp(place(card, MEMBER, [...kept, ...added]));
}
