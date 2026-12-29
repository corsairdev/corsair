// A small IMAP and SMTP server in memory for the tests. It speaks the real
// protocols over local sockets, so the mail libraries run as they do against
// iCloud. It does what iCloud Mail was seen to do: no MOVE, a role in LIST for two
// mailboxes only, a text search by whole words, "*" for a header's unmarked bytes.
import type { AddressInfo, Server, Socket } from 'node:net';
import { createServer } from 'node:net';

export const EMAIL = 'ana@icloud.com';
export const PASSWORD = 'abcd-efgh-ijkl-mnop';

type Stored = {
	uid: number;
	raw: Buffer;
	flags: Set<string>;
	date: Date;
	modseq: number;
};
type Box = { uidValidity: number; uidNext: number; messages: Stored[] };
type Token = string | null | Token[];
export type Delivered = { from: string; to: string[]; raw: string };

const ROLES: Record<string, string> = {
	'Sent Messages': '\\Sent',
	Drafts: '\\Drafts',
	'Deleted Messages': '\\Trash',
	Junk: '\\Junk',
	Archive: '\\Archive',
};

// ── Reading a message the way a server does ─────────────────────────────────

type Mime = {
	headers: [string, string][];
	type: string;
	subtype: string;
	params: Record<string, string>;
	head: Buffer;
	body: Buffer;
	children: Mime[];
};

const withParams = (value: string): [string, Record<string, string>] => {
	const [first = '', ...rest] = value.split(/;\s*/);
	return [
		first.trim(),
		Object.fromEntries(
			rest.filter(Boolean).map((pair) => {
				const at = pair.indexOf('=');
				return [
					pair.slice(0, at).trim().toLowerCase(),
					pair
						.slice(at + 1)
						.trim()
						.replace(/^"|"$/g, ''),
				];
			}),
		),
	];
};

function parseMime(raw: Buffer): Mime {
	const end = raw.indexOf('\r\n\r\n');
	const head = end < 0 ? raw : raw.subarray(0, end + 4);
	const body = end < 0 ? Buffer.alloc(0) : raw.subarray(end + 4);
	const headers = head
		.toString('latin1')
		.trimEnd()
		.replace(/\r\n[ \t]+/g, ' ')
		.split('\r\n')
		.map((line): [string, string] => {
			const at = line.indexOf(':');
			return [line.slice(0, at).toLowerCase(), line.slice(at + 1).trim()];
		});
	const value = (name: string) => headers.find(([n]) => n === name)?.[1];
	const [full, params] = withParams(value('content-type') ?? 'text/plain');
	const [type = 'text', subtype = 'plain'] = full.toLowerCase().split('/');
	const children: Mime[] = [];
	if (type === 'multipart' && params.boundary) {
		const text = `\r\n${body.toString('latin1')}`;
		for (const piece of text.split(`\r\n--${params.boundary}`).slice(1)) {
			if (piece.startsWith('--')) break;
			children.push(
				parseMime(Buffer.from(piece.replace(/^[ \t]*\r\n/, ''), 'latin1')),
			);
		}
	}
	return { headers, type, subtype, params, head, body, children };
}

const header = (mime: Mime, name: string) =>
	mime.headers.find(([n]) => n === name)?.[1];

const quoted = (value: string | undefined) =>
	value === undefined
		? 'NIL'
		: /["\\\r\n]|[^\x20-\x7e]/.test(value)
			? `{${Buffer.byteLength(value, 'latin1')}}\r\n${value}`
			: `"${value}"`;

const people = (value: string | undefined) => {
	const found = (value ?? '')
		.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
		.map((one) => one.trim())
		.filter(Boolean)
		.map((one) => {
			const [, name, address = one] =
				/^(?:"?([^"<]*?)"?\s*)<([^>]+)>$/.exec(one) ?? [];
			const [user, host] = address.split('@');
			return `(${quoted(name || undefined)} NIL ${quoted(user)} ${quoted(host)})`;
		});
	return found.length > 0 ? `(${found.join('')})` : 'NIL';
};

function envelope(mime: Mime): string {
	const read = (name: string) =>
		header(mime, name)?.replace(/[^\x20-\x7e]/g, '*');
	const from = people(read('from'));
	const other = (name: string) => {
		const value = read(name);
		return value ? people(value) : from;
	};
	return `(${[
		quoted(header(mime, 'date')),
		quoted(read('subject')),
		from,
		other('sender'),
		other('reply-to'),
		people(read('to')),
		people(read('cc')),
		people(read('bcc')),
		quoted(header(mime, 'in-reply-to')),
		quoted(header(mime, 'message-id')),
	].join(' ')})`;
}

const paramList = (params: Record<string, string>) => {
	const all = Object.entries(params);
	return all.length === 0
		? 'NIL'
		: `(${all.map(([k, v]) => `${quoted(k.toUpperCase())} ${quoted(v)}`).join(' ')})`;
};

function structure(mime: Mime): string {
	const [disposition, params] = withParams(
		header(mime, 'content-disposition') ?? '',
	);
	const placed = disposition
		? `(${quoted(disposition.toUpperCase())} ${paramList(params)})`
		: 'NIL';
	if (mime.children.length > 0)
		return `(${mime.children.map(structure).join('')} ${quoted(mime.subtype.toUpperCase())} ${paramList(mime.params)} ${placed} NIL NIL)`;
	const lines = mime.body.toString('latin1').split('\r\n').length;
	return `(${[
		quoted(mime.type.toUpperCase()),
		quoted(mime.subtype.toUpperCase()),
		paramList(mime.params),
		quoted(header(mime, 'content-id')),
		'NIL',
		quoted((header(mime, 'content-transfer-encoding') ?? '7bit').toUpperCase()),
		mime.body.length,
		...(mime.type === 'text' ? [lines] : []),
		'NIL',
		placed,
		'NIL',
		'NIL',
	].join(' ')})`;
}

function section(raw: Buffer, name: string): Buffer {
	const mime = parseMime(raw);
	if (name === '') return raw;
	if (name.startsWith('HEADER.FIELDS')) {
		const wanted = (/\(([^)]*)\)/.exec(name)?.[1] ?? '')
			.toLowerCase()
			.split(' ');
		const kept = mime.headers.filter(([n]) => wanted.includes(n));
		return Buffer.from(
			`${kept.map(([n, v]) => `${n}: ${v}\r\n`).join('')}\r\n`,
			'latin1',
		);
	}
	let node: Mime | undefined = mime;
	for (const step of name.split('.')) {
		if (step === '1' && node?.children.length === 0) break;
		node = node?.children[Number(step) - 1];
	}
	return node?.body ?? Buffer.alloc(0);
}

// ── The servers ─────────────────────────────────────────────────────────────

/** Reads a command's arguments: atoms, quoted strings, literals already inlined, and lists. */
function tokens(line: string, literals: Buffer[]): Token[] {
	let at = 0;
	const list = (): Token[] => {
		const out: Token[] = [];
		while (at < line.length) {
			const c = line[at] as string;
			if (c === ' ') at++;
			else if (c === ')') {
				at++;
				return out;
			} else if (c === '(') {
				at++;
				out.push(list());
			} else if (c === '"') {
				let value = '';
				for (at++; line[at] !== '"'; at++) {
					if (line[at] === '\\') at++;
					value += line[at];
				}
				at++;
				out.push(value);
			} else if (c === '\0') {
				at++;
				out.push(literals.shift()?.toString('latin1') ?? '');
			} else {
				let depth = 0;
				const from = at;
				while (at < line.length) {
					const d = line[at] as string;
					if (d === '[') depth++;
					else if (d === ']') depth--;
					else if (depth === 0 && ' ()'.includes(d)) break;
					at++;
				}
				const atom = line.slice(from, at);
				out.push(atom === 'NIL' ? null : atom);
			}
		}
		return out;
	};
	return list();
}

const utf8 = (value: Token | undefined) =>
	Buffer.from(String(value ?? ''), 'latin1').toString();

export class FakeICloud {
	boxes = new Map<string, Box>();
	delivered: Delivered[] = [];
	/** Every IMAP command after the sign-in as sent, without its tag. */
	commands: string[] = [];
	capabilities = 'IMAP4 IMAP4rev1 SASL-IR AUTH=PLAIN UIDPLUS CONDSTORE ENABLE';
	/** Addresses SMTP refuses, and what it says to a sender or a message it won't take. */
	refuse = new Set<string>();
	refuseMessage: string | null = null;
	/** Drops the SMTP connection at a command, or at the message's end. */
	hangUpAt: 'MAIL' | 'RCPT' | 'end' | null = null;
	/** Answers for IMAP commands by name, such as { SEARCH: 'NO [UNAVAILABLE] later' }. */
	answers: Record<string, string> = {};
	/** Mailboxes LIST gives a role; the others are known by their names. */
	saysRoles = ['Sent Messages', 'Deleted Messages'];
	/** Drops the IMAP line at a command, once it was carried out, or goes quiet there. */
	dropAt: string | null = null;
	quietAt: string | null = null;
	authAnswer: string | null = null;
	/** Whether APPEND says which uid the message got, which a server may leave out. */
	saysNewUid = true;
	/** Runs before each command, for what another device does in between. */
	before: ((command: string) => void) | null = null;
	open = 0;
	mostOpen = 0;
	private modseq = 1;
	private sockets = new Set<Socket>();
	private servers: Server[] = [];

	constructor() {
		for (const name of ['INBOX', ...Object.keys(ROLES)]) this.addBox(name);
	}

	addBox(name: string) {
		this.boxes.set(name, {
			uidValidity: 1000 + this.boxes.size,
			uidNext: 1,
			messages: [],
		});
	}

	box(name: string): Box {
		const box = this.boxes.get(name);
		if (!box) throw new Error(`no box ${name}`);
		return box;
	}

	add(
		name: string,
		raw: string | Buffer,
		{ flags = [] as string[], date = new Date('2026-12-24T10:00:00Z') } = {},
	): Stored {
		const box = this.box(name);
		const bytes = Buffer.isBuffer(raw)
			? raw
			: Buffer.from(raw.replace(/\r?\n/g, '\r\n'));
		const message = {
			uid: box.uidNext++,
			raw: bytes,
			flags: new Set(flags),
			date,
			modseq: ++this.modseq,
		};
		box.messages.push(message);
		return message;
	}

	async start() {
		const listen = (handler: (socket: Socket) => void) =>
			new Promise<number>((ready) => {
				const server = createServer((socket) => {
					this.sockets.add(socket);
					socket.on('close', () => this.sockets.delete(socket));
					socket.on('error', () => {});
					handler(socket);
				});
				this.servers.push(server);
				server.listen(0, '127.0.0.1', () =>
					ready((server.address() as AddressInfo).port),
				);
			});
		return {
			imap: await listen((socket) => this.imap(socket)),
			smtp: await listen((socket) => this.smtp(socket)),
		};
	}

	async stop() {
		for (const socket of this.sockets) socket.destroy();
		await Promise.all(
			this.servers.map((s) => new Promise((done) => s.close(done))),
		);
	}

	private imap(socket: Socket) {
		this.open++;
		this.mostOpen = Math.max(this.mostOpen, this.open);
		const session: { box?: string; over?: boolean } = {};
		socket.on('close', () => {
			if (!session.over) this.open--;
		});
		const send = (line: string) =>
			socket.write(Buffer.from(`${line}\r\n`, 'latin1'));
		send(`* OK [CAPABILITY ${this.capabilities}] ready`);
		let buffer = Buffer.alloc(0);
		let line = '';
		let literals: Buffer[] = [];
		let wanted = -1;
		socket.on('data', (data) => {
			buffer = Buffer.concat([buffer, data]);
			for (;;) {
				if (wanted >= 0) {
					if (buffer.length < wanted) return;
					literals.push(Buffer.from(buffer.subarray(0, wanted)));
					buffer = buffer.subarray(wanted);
					wanted = -1;
				}
				const end = buffer.indexOf('\r\n');
				if (end < 0) return;
				const piece = buffer.subarray(0, end).toString('latin1');
				buffer = buffer.subarray(end + 2);
				const literal = /\{(\d+)(\+?)\}$/.exec(piece);
				if (literal) {
					line += `${piece.slice(0, literal.index)}\0`;
					wanted = Number(literal[1]);
					if (!literal[2]) send('+ go on');
					continue;
				}
				const whole = (line + piece).trimEnd();
				// The credentials come on a line of their own, once asked for.
				if (/^\S+ AUTHENTICATE PLAIN$/i.test(whole)) {
					line = `${whole} `;
					send('+ ');
					continue;
				}
				const given = literals;
				line = '';
				literals = [];
				this.command(whole, given, session, send, socket);
			}
		});
	}

	private command(
		line: string,
		literals: Buffer[],
		session: { box?: string; over?: boolean },
		send: (line: string) => void,
		socket: Socket,
	) {
		const [tag, ...rest] = tokens(line, literals);
		const byUid = String(rest[0]).toUpperCase() === 'UID';
		if (byUid) rest.shift();
		const name = String(rest.shift()).toUpperCase();
		if (name !== 'AUTHENTICATE' && name !== 'LOGIN')
			this.commands.push(line.slice(String(tag).length + 1));
		this.before?.(name);
		if (name === this.quietAt) return;
		const ok = (text = 'done') =>
			name === this.dropAt ? socket.destroy() : send(`${tag} OK ${text}`);
		const no = (text: string) => send(`${tag} NO ${text}`);
		const planned = this.answers[name];
		if (planned) return send(`${tag} ${planned}`);
		const target = utf8(rest[0]);
		const missing = () => no('[NONEXISTENT] no such mailbox');
		const selected = session.box ? this.boxes.get(session.box) : undefined;
		const pick = (range: string): Stored[] => {
			const all = selected?.messages ?? [];
			const number = (m: Stored, i: number) => (byUid ? m.uid : i + 1);
			const last =
				all.length > 0 ? number(all.at(-1) as Stored, all.length - 1) : 0;
			const spans = range.split(',').map((part) => {
				const [a = 0, b = a] = part
					.split(':')
					.map((n) => (n === '*' ? last : Number(n)));
				return [Math.min(a, b), Math.max(a, b)] as const;
			});
			return all.filter((m, i) =>
				spans.some(([a, b]) => number(m, i) >= a && number(m, i) <= b),
			);
		};
		const place = (m: Stored) => (selected?.messages.indexOf(m) ?? 0) + 1;

		switch (name) {
			case 'AUTHENTICATE':
			case 'LOGIN': {
				const [, user, pass] =
					name === 'LOGIN'
						? ['', String(rest[0]), String(rest[1])]
						: Buffer.from(String(rest[1]), 'base64').toString().split('\0');
				return user === EMAIL && pass === PASSWORD
					? ok(`[CAPABILITY ${this.capabilities}] signed in`)
					: no('[AUTHENTICATIONFAILED] Authentication Failed');
			}
			case 'CAPABILITY':
				send(`* CAPABILITY ${this.capabilities}`);
				return ok();
			case 'LOGOUT':
				send('* BYE');
				ok();
				session.over = true;
				this.open--;
				return socket.end();
			case 'LIST':
			case 'LSUB': {
				const pattern = String(rest[1] ?? '*');
				if (pattern === '') send(`* ${name} (\\Noselect) "/" ""`);
				else
					for (const path of this.boxes.keys())
						if (pattern === '*' || pattern === path || pattern === '%')
							send(
								`* ${name} (${(this.saysRoles.includes(path) && ROLES[path]) || '\\HasNoChildren'}) "/" ${quoted(path)}`,
							);
				return ok();
			}
			case 'STATUS': {
				const box = this.boxes.get(target);
				if (!box) return missing();
				const unseen = box.messages.filter((m) => !m.flags.has('\\Seen'));
				send(
					`* STATUS ${quoted(target)} (MESSAGES ${box.messages.length} UNSEEN ${unseen.length} UIDNEXT ${box.uidNext} UIDVALIDITY ${box.uidValidity})`,
				);
				return ok();
			}
			case 'SELECT':
			case 'EXAMINE': {
				const box = this.boxes.get(target);
				if (!box) return missing();
				session.box = target;
				send('* FLAGS (\\Answered \\Flagged \\Draft \\Deleted \\Seen)');
				send(`* ${box.messages.length} EXISTS`);
				send(`* OK [UIDVALIDITY ${box.uidValidity}]`);
				send(`* OK [UIDNEXT ${box.uidNext}]`);
				send(`* OK [HIGHESTMODSEQ ${this.modseq}]`);
				return ok(name === 'SELECT' ? '[READ-WRITE]' : '[READ-ONLY]');
			}
			case 'SEARCH': {
				const query = rest[0] === 'CHARSET' ? rest.slice(2) : rest;
				const found = pick('1:*').filter((m) => this.matches(m, query));
				send(
					`* SEARCH${found.map((m) => ` ${byUid ? m.uid : place(m)}`).join('')}`,
				);
				return ok();
			}
			case 'FETCH': {
				const items = Array.isArray(rest[1]) ? rest[1] : [rest[1] as Token];
				for (const message of pick(target)) {
					const parts = this.fetched(message, items);
					send(`* ${place(message)} FETCH (${parts.join(' ')})`);
				}
				return ok();
			}
			case 'STORE': {
				const since = Array.isArray(rest[1])
					? Number((rest.splice(1, 1)[0] as Token[])[1])
					: Number.POSITIVE_INFINITY;
				const late = pick(target).filter((m) => m.modseq > since);
				if (late.length > 0)
					return ok(
						`[MODIFIED ${late.map((m) => m.uid).join(',')}] Conditional STORE failed`,
					);
				const flags = (Array.isArray(rest[2]) ? rest[2] : [rest[2]]).map(
					String,
				);
				for (const message of pick(target)) {
					message.modseq = ++this.modseq;
					for (const flag of flags)
						if (String(rest[1]).startsWith('-')) message.flags.delete(flag);
						else message.flags.add(flag);
				}
				return ok();
			}
			case 'MOVE':
			case 'COPY': {
				const to = this.boxes.get(utf8(rest[1]));
				if (!to || !selected) return no('[TRYCREATE] no such mailbox');
				const moving = pick(target);
				const copies = moving.map((m) =>
					this.add(utf8(rest[1]), m.raw, { flags: [...m.flags], date: m.date }),
				);
				const uids = (list: Stored[]) => list.map((m) => m.uid).join(',');
				const map = `[COPYUID ${to.uidValidity} ${uids(moving)} ${uids(copies)}]`;
				if (name === 'COPY') return ok(map);
				send(`* OK ${map}`);
				for (const m of moving) {
					send(`* ${place(m)} EXPUNGE`);
					selected.messages.splice(selected.messages.indexOf(m), 1);
				}
				return ok();
			}
			case 'EXPUNGE': {
				const doomed = (byUid ? pick(target) : pick('1:*')).filter((m) =>
					m.flags.has('\\Deleted'),
				);
				for (const m of doomed) {
					send(`* ${place(m)} EXPUNGE`);
					selected?.messages.splice(selected.messages.indexOf(m), 1);
				}
				return ok();
			}
			case 'APPEND': {
				const box = this.boxes.get(target);
				if (!box) return no('[TRYCREATE] no such mailbox');
				const flags = rest.find((t): t is Token[] => Array.isArray(t)) ?? [];
				const raw = Buffer.from(String(rest.at(-1)), 'latin1');
				const { uid } = this.add(target, raw, { flags: flags.map(String) });
				return ok(
					this.saysNewUid
						? `[APPENDUID ${box.uidValidity} ${uid}] saved`
						: 'saved',
				);
			}
			case 'CREATE':
				if (/^\s|\s$|\s\s|\s\/|\/\s/.test(target))
					return no('[CANNOT] Folder name contains excess whitespace');
				if (this.boxes.has(target)) return no('[ALREADYEXISTS] it is there');
				this.addBox(target);
				return ok();
			case 'DELETE':
				return this.boxes.delete(target) ? ok() : missing();
			case 'RENAME': {
				const box = this.boxes.get(target);
				if (!box) return missing();
				this.boxes.delete(target);
				this.boxes.set(utf8(rest[1]), box);
				return ok();
			}
			case 'ID':
				send('* ID NIL');
				return ok();
			case 'ENABLE':
			case 'NOOP':
			case 'SUBSCRIBE':
			case 'UNSUBSCRIBE':
			case 'CLOSE':
				return ok();
			default:
				return send(`${tag} BAD unknown command`);
		}
	}

	private matches(message: Stored, query: Token[]): boolean {
		const mime = parseMime(message.raw);
		const q = [...query];
		const has = (value: string | undefined) =>
			(value ?? '').toLowerCase().includes(utf8(q.shift()).toLowerCase());
		const day = () => new Date(`${String(q.shift())} UTC`).getTime();
		const at = new Date(message.date).setUTCHours(0, 0, 0, 0);
		const one = (): boolean => {
			const key = q.shift();
			if (Array.isArray(key)) return this.matches(message, key);
			switch (String(key).toUpperCase()) {
				case 'ALL':
					return true;
				case 'SEEN':
					return message.flags.has('\\Seen');
				case 'UNSEEN':
					return !message.flags.has('\\Seen');
				case 'UNDELETED':
					return !message.flags.has('\\Deleted');
				case 'FLAGGED':
					return message.flags.has('\\Flagged');
				case 'UNFLAGGED':
					return !message.flags.has('\\Flagged');
				case 'UID': {
					const spans = String(q.shift()).split(',');
					return spans.some((s) => {
						const [a = 0, b = a] = s.split(':').map(Number);
						return message.uid >= a && message.uid <= b;
					});
				}
				case 'FROM':
				case 'TO':
				case 'SUBJECT':
					return has(header(mime, String(key).toLowerCase()));
				case 'TEXT': {
					const words = (text: string) =>
						text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
					const asked = words(utf8(q.shift())).filter(
						(w) => !/^(the|\d{1,2})$/.test(w),
					);
					const there = new Set(words(message.raw.toString()));
					return asked.length > 0 && asked.every((w) => there.has(w));
				}
				case 'HEADER':
					return has(header(mime, String(q.shift()).toLowerCase()));
				case 'SINCE':
					return at >= day();
				case 'BEFORE':
					return at < day();
				case 'OR': {
					const a = one();
					const b = one();
					return a || b;
				}
				default:
					throw new Error(`fake search: ${String(key)}`);
			}
		};
		let all = true;
		while (q.length > 0) all = one() && all;
		return all;
	}

	private fetched(message: Stored, items: Token[]): string[] {
		const mime = parseMime(message.raw);
		return items.map((item) => {
			const name = String(item);
			const body = /^BODY(?:\.PEEK)?\[(.*)\](?:<(\d+)\.(\d+)>)?$/i.exec(name);
			if (body) {
				const [, what = '', start, length] = body;
				let bytes = section(message.raw, what.replaceAll('"', ''));
				if (start !== undefined)
					bytes = bytes.subarray(Number(start), Number(start) + Number(length));
				const label = `BODY[${what}]${start !== undefined ? `<${start}>` : ''}`;
				return `${label} {${bytes.length}}\r\n${bytes.toString('latin1')}`;
			}
			switch (name.toUpperCase()) {
				case 'UID':
					return `UID ${message.uid}`;
				case 'MODSEQ':
					return `MODSEQ (${message.modseq})`;
				case 'FLAGS':
					return `FLAGS (${[...message.flags].join(' ')})`;
				case 'RFC822.SIZE':
					return `RFC822.SIZE ${message.raw.length}`;
				case 'INTERNALDATE': {
					const [, d, mon, y, time] =
						/\w+, (\d+) (\w+) (\d+) ([\d:]+)/.exec(
							message.date.toUTCString(),
						) ?? [];
					return `INTERNALDATE "${d}-${mon}-${y} ${time} +0000"`;
				}
				case 'ENVELOPE':
					return `ENVELOPE ${envelope(mime)}`;
				case 'BODYSTRUCTURE':
					return `BODYSTRUCTURE ${structure(mime)}`;
				default:
					throw new Error(`fake fetch: ${name}`);
			}
		});
	}

	private smtp(socket: Socket) {
		const send = (line: string) => socket.write(`${line}\r\n`);
		send('220 iCloud SMTP');
		let mail: Delivered = { from: '', to: [], raw: '' };
		let buffer = '';
		let inData = false;
		socket.on('data', (data) => {
			buffer += data.toString('latin1');
			for (;;) {
				if (inData) {
					const end = buffer.indexOf('\r\n.\r\n');
					if (end < 0) return;
					mail.raw = buffer.slice(0, end + 2).replace(/^\.\./gm, '.');
					buffer = buffer.slice(end + 5);
					inData = false;
					if (this.hangUpAt === 'end') return socket.destroy();
					if (this.refuseMessage) send(this.refuseMessage);
					else {
						this.delivered.push(mail);
						send('250 2.0.0 Ok: queued');
					}
					mail = { from: '', to: [], raw: '' };
				}
				const end = buffer.indexOf('\r\n');
				if (end < 0) return;
				const line = buffer.slice(0, end);
				buffer = buffer.slice(end + 2);
				const verb = line.slice(0, 4).toUpperCase();
				if (verb === this.hangUpAt) return socket.destroy();
				const address = /<([^>]*)>/.exec(line)?.[1] ?? '';
				if (verb === 'EHLO') {
					send('250-outbound.qs.icloud.com');
					send('250-PIPELINING');
					send('250-SIZE 28319744');
					send('250-8BITMIME');
					send('250-SMTPUTF8');
					send('250 AUTH PLAIN');
				} else if (verb === 'AUTH') {
					const [, user, pass] = Buffer.from(line.split(' ')[2] ?? '', 'base64')
						.toString()
						.split('\0');
					send(
						this.authAnswer
							? this.authAnswer
							: user === EMAIL && pass === PASSWORD
								? '235 2.7.0 Authentication successful'
								: '535 5.7.8 Error: authentication failed',
					);
				} else if (verb === 'MAIL') {
					mail.from = address;
					send('250 2.1.0 Ok');
				} else if (verb === 'RCPT') {
					if (this.refuse.has(address))
						send(`550 5.1.1 <${address}>: user does not exist`);
					else {
						mail.to.push(address);
						send('250 2.1.5 Ok');
					}
				} else if (verb === 'DATA') {
					inData = true;
					send('354 End data with <CR><LF>.<CR><LF>');
				} else if (verb === 'QUIT') {
					send('221 2.0.0 Bye');
					socket.end();
				} else send('250 2.0.0 Ok');
			}
		});
	}
}
