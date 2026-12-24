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
		group: dot > 0 ? first.slice(0, dot) : '',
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

/** Every card in a file, which can hold a whole address book. */
export function readCards(text: string): Card[] {
	const cards: Card[] = [];
	let card: Card | null = null;
	const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/);
	for (let i = 0; i < lines.length; i++) {
		let line = lines[i] ?? '';
		// Quoted-printable (old Android exports) ends a line that goes on with "=".
		if (/^[^:]*;(?:ENCODING=)?QUOTED-PRINTABLE[;:]/i.test(line))
			while (line.endsWith('=') && i + 1 < lines.length)
				line = line.slice(0, -1) + (lines[++i] ?? '').replace(/^[ \t]/, '');
		while (/^[ \t]/.test(lines[i + 1] ?? ''))
			line += (lines[++i] ?? '').slice(1);
		if (/^BEGIN:VCARD\s*$/i.test(line)) card = [];
		else if (/^END:VCARD\s*$/i.test(line)) {
			if (card) cards.push(card);
			card = null;
		} else if (card && line.trim()) {
			const read = readLine(line);
			if (read) card.push(read);
		}
	}
	return cards;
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

function decoded({ value, params }: Line): string {
	if (!params.some(([, v]) => /^quoted-printable$/i.test(v))) return value;
	const charset = params.find(([name]) => name === 'CHARSET')?.[1] ?? 'utf-8';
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
const textOf = (card: Card, name: string) => {
	const entry = first(card, name);
	return (entry && unescape(decoded(entry)).trim()) || null;
};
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

function labelOf(card: Card, entry: Line): string | null {
	if (entry.group) {
		const own = card.find(
			(other) => other.group === entry.group && other.name === 'X-ABLABEL',
		);
		if (own) {
			const text = unescape(own.value).trim();
			// Apple's built-in labels are written _$!<HomePage>!$_.
			return /^_\$!<(.*)>!\$_$/.exec(text)?.[1]?.toLowerCase() || text || null;
		}
	}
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
};
/** A web or email address or number has no commas to escape; only a line break would do harm. */
const plain = (value: string) =>
	value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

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
	same: (value) => value.trim(),
};
const ADDRESS: Kind = {
	name: 'ADR',
	types: { home: ['HOME'], work: ['WORK'] },
	builtIn: ['Other', 'School'],
	fallback: 'home',
	write: (value) => value,
	same: (value) => value,
};

function freeGroup(card: Card): string {
	const used = new Set(card.map(({ group }) => group.toLowerCase()));
	for (let n = 1; ; n++) if (!used.has(`item${n}`)) return `item${n}`;
}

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

/** Sets every email, phone or other labeled value of a card to exactly these. */
function setLabeled(
	card: Card,
	kind: Kind,
	entries: { value: string; label?: string | null }[],
): Card {
	const old = all(card, kind.name);
	const kept = new Set<Line>();
	let next = card;
	const lines: Line[] = [];
	for (const [index, entry] of entries.entries()) {
		const value = kind.write(entry.value);
		const label = entry.label?.trim() || null;
		const match = old.find(
			(o) =>
				!kept.has(o) &&
				kind.same(unescape(o.value)) === kind.same(unescape(value)) &&
				(label === null ||
					labelOf(card, o)?.toLowerCase() === label.toLowerCase()),
		);
		if (match) {
			// Unchanged: the line keeps whatever else Apple stored with it.
			kept.add(match);
			lines.push(match);
			continue;
		}
		const wanted = label ?? kind.fallback;
		const types = Object.hasOwn(kind.types, wanted.toLowerCase())
			? kind.types[wanted.toLowerCase()]
			: undefined;
		const params = [
			...(kind.always ?? []),
			...(types ?? []),
			...(index === 0 && !old.length ? ['pref'] : []),
		]
			.map((type) => `;type=${type}`)
			.join('');
		if (types) {
			lines.push(line(`${kind.name}${params}`, value));
			continue;
		}
		const group = freeGroup([...next, ...lines]);
		const builtIn = kind.builtIn?.find(
			(name) => name.toLowerCase() === wanted.toLowerCase(),
		);
		lines.push(
			line(`${group}.${kind.name}${params}`, value),
			line(
				`${group}.X-ABLabel`,
				builtIn ? `_$!<${builtIn}>!$_` : escape(wanted),
			),
		);
	}
	// A value that goes takes its label, country code and the like with it.
	const gone = new Set(
		old.filter((o) => o.group && !kept.has(o)).map((o) => o.group),
	);
	next = next.filter(
		(entry) => !gone.has(entry.group) || entry.name === kind.name,
	);
	return place(next, kind.name, lines);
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
	const labeled = <T>(name: string, read: (entry: Line) => T | null) =>
		all(card, name).flatMap((entry) => {
			const value = read(entry);
			return value === null ? [] : [{ ...value, label: labelOf(card, entry) }];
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
		isCompany: /^company$/i.test(first(card, 'X-ABSHOWAS')?.value.trim() ?? ''),
		emails: labeled('EMAIL', (e) => ({ email: plainText(e) })),
		phones: labeled('TEL', (e) => ({
			// vCard 4 writes numbers as links.
			phone: plainText(e).replace(/^tel:/i, ''),
		})),
		addresses: labeled('ADR', (e) => {
			const [box, extended, street, city, state, postalCode, country] = parts(
				decoded(e),
			);
			return {
				street: [box, extended, street].filter(Boolean).join('\n') || null,
				city: city || null,
				state: state || null,
				postalCode: postalCode || null,
				country: country || null,
			};
		}),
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
		note: textOf(card, 'NOTE'),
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

/** The one line phones show, from the parts a person has a name in. */
function displayName(card: Card): string {
	const [last = '', given = '', middle = '', prefix = '', suffix = ''] =
		partsOf(card, 'N');
	const [company = ''] = partsOf(card, 'ORG');
	const names = FAMILY_FIRST.test(last + given)
		? [last, given]
		: [prefix, given, middle, last, suffix];
	return (
		names.filter(Boolean).join(' ') ||
		company ||
		textOf(card, 'NICKNAME') ||
		textOf(card, 'EMAIL') ||
		textOf(card, 'TEL') ||
		''
	);
}

export function applyFields(card: Card, fields: Fields): Card {
	let next = card;
	const NAMES = [
		'lastName',
		'firstName',
		'middleName',
		'prefix',
		'suffix',
	] as const;
	const named = NAMES.some((field) => fields[field] !== undefined);
	if (named) {
		const old = partsOf(card, 'N');
		const names = NAMES.map((field, index) => {
			const value = fields[field];
			return escape((value === undefined ? old[index] : value)?.trim() ?? '');
		});
		next = place(next, 'N', [line('N', names.join(';'))]);
	}
	if (fields.company !== undefined || fields.department !== undefined) {
		const [company = '', department = ''] = partsOf(card, 'ORG');
		const org = [
			fields.company === undefined ? company : (fields.company ?? ''),
			fields.department === undefined ? department : (fields.department ?? ''),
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
	if (fields.birthday !== undefined)
		next = place(
			next,
			'BDAY',
			fields.birthday ? [dateLine('BDAY', fields.birthday)] : [],
		);
	const list = <T extends { label?: string | null }>(
		kind: Kind,
		entries: T[] | undefined,
		read: (entry: T) => string,
	) => {
		if (entries)
			next = setLabeled(
				next,
				kind,
				entries.map((entry) => ({ value: read(entry), label: entry.label })),
			);
	};
	list(EMAIL, fields.emails, ({ email }) => email);
	list(PHONE, fields.phones, ({ phone }) => phone);
	list(URL_KIND, fields.urls, ({ url }) => url);
	list(RELATED, fields.relatedNames, ({ name }) => name);
	list(DATE, fields.dates, ({ date }) => dateLine('X', date).value);
	list(ADDRESS, fields.addresses, (address) =>
		[
			'',
			'',
			address.street,
			address.city,
			address.state,
			address.postalCode,
			address.country,
		]
			.map((part) => escape(part?.trim() ?? ''))
			.join(';'),
	);
	const person = partsOf(next, 'N').some(Boolean);
	const [company = ''] = partsOf(next, 'ORG');
	if (
		named ||
		!first(next, 'FN') ||
		(!person && fields.company !== undefined)
	) {
		const name = displayName(next);
		if (!name)
			throw invalid(
				'A contact needs a name. Send firstName, lastName, company, an email or a phone number.',
			);
		next = place(next, 'FN', [line('FN', escape(name))]);
		// Apple files a card without a person's name under its company.
		next = place(
			next,
			'X-ABSHOWAS',
			!person && company ? [line('X-ABShowAs', 'COMPANY')] : [],
		);
		if (!first(next, 'N')) next = [line('N', ';;;;'), ...next];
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

/** A card from another app as one iCloud takes, with a new identity. */
export function adoptCard(card: Card, uid: string): Card {
	if (first(card, 'VERSION')?.value.trim() === '3.0') {
		const own = card.filter(
			({ name }) =>
				!['VERSION', 'PRODID', 'UID', 'X-ADDRESSBOOKSERVER-MEMBER'].includes(
					name,
				),
		);
		return applyFields([...blank(uid), ...own], {});
	}
	// Versions 2.1 and 4.0 write the same facts another way, so the card is made anew.
	const contact = describe(card, { id: '', etag: null });
	const nameless = ![contact.firstName, contact.lastName, contact.company].some(
		Boolean,
	);
	const made = createCard(uid, {
		...contact,
		firstName: nameless ? contact.name || null : contact.firstName,
	});
	const photo = photoOf(card);
	return photo && 'bytes' in photo && photoType(photo.bytes)
		? setPhoto(made, photo.bytes)
		: made;
}

// ── Groups ──────────────────────────────────────────────────────────────────

const MEMBER = 'X-ADDRESSBOOKSERVER-MEMBER';
const memberUid = (value: string) => value.trim().replace(/^urn:uuid:/i, '');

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
	const leaving = new Set(remove.map((uid) => uid.toUpperCase()));
	const kept = all(card, MEMBER).filter(
		({ value }) => !leaving.has(memberUid(value).toUpperCase()),
	);
	const known = new Set(
		kept.map(({ value }) => memberUid(value).toUpperCase()),
	);
	const added = [...new Set(add)]
		.filter((uid) => !known.has(uid.toUpperCase()))
		.map((uid) => line(MEMBER, `urn:uuid:${uid}`));
	return stamp(place(card, MEMBER, [...kept, ...added]));
}
