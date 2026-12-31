/**
 * Keeps secrets out of replies. A secret is known by its name, by its form, or by the place it stands in.
 * When it is not clear whether a value is one, it is hidden.
 */
export const HIDDEN = '[hidden]';

/**
 * A reply, an argument or a part of one. Each server fills these with what its users saved, and they come
 * here before a schema has read them, so no narrower type would be true. Every use looks at the value first.
 */
export type Raw = unknown;

/** What stands in place of a hidden value. */
export type Cover = (value: string) => string;
const plainly: Cover = () => HIDDEN;

// Settings of this plugin: names that are no secrets here, values that only point to a secret,
// and links that act without a sign-in.
const HARMLESS: RegExp =
	/^(?:(?:custom_)?concurrency_key|debounce_key|route_path_key|token_owner|allowed_s3_keys)$/;
export const REFERENCE: RegExp =
	/^(?:\$(?:var|res|jsonvar):[\w/.-]+|(?:flow_input|flow_env|results|previous_result|resume|resumes|approvers|error|iter)(?:\??\.[A-Za-z_$][\w$]*|\[(?:\d+|'[\w-]+'|"[\w-]+")\])*|(?:variable|resource)\((['"])[\w/.-]+\1\))$/;
const LINKS: readonly RegExp[] = [
	/(\/(?:jobs_u\/(?:resume|cancel|get_flow)|approve\/[^/\s"'?]+)\/[^/\s"'?]+\/[^/\s"'?]+\/)([^/\s"'`?#\\<>]+)/g,
	/(\/(?:apps_u\/(?:public_app|guest_entry|embed_token)|auth\/login_link|scripts_u\/tokened_raw\/[^/\s"'?]+|remote_deploy\/proxy)\/)([^/\s"'`?#\\<>]+)/g,
	/(\/public\/[\w-]+\/)([\w-]{16,})/g,
];
// Fields that hold code, and fields that hold a lock file.
const CODE: RegExp = /^(?:content|raw_code|code|expr)$/;
const PINS: RegExp = /^(?:lock|raw_lock)$/;
// Fields that hold what a person or a program put in, and no code.
const DATA: RegExp = /^(?:results?|itered|user_states|(?:\w+_)?args)$/;
// In these, a value needs no quotes, so all of it is read like any other text.
const SHELL = /^(?:bash|sh|powershell|nu|ansible|yaml|dockerfile)$/i;

/** A name as words: dbPassword, DB-PASSWORD and db.password are all db_password. */
const wordsOf = (name: string) =>
	name
		.slice(0, 200)
		.replace(/([a-z\d])([A-Z])/g, '$1_$2')
		.replace(/([A-Z])([A-Z][a-z])/g, '$1_$2')
		.toLowerCase()
		.replace(/[^a-z\d]+/g, '_')
		.replace(/^_|_$/g, '');

const SECRET = new RegExp(
	[
		'passw|passphrase|passcode|passkey|secret|token|credential|authorization|cookie|bearer|signature|hmac|basic_?auth',
		'(?:api|app|access|private|encryption|signing|secret|ssh|master|account|auth|license|service|consumer|webhook)_?keys?(?:_|$)',
		'(?:^|_)keys?$',
		'(?:access|secret)_?key_?ids?$',
		'(?:^|_)(?:auth|jwt|pwd|sig|dsn|otp|totp|salt|pat|psk|creds?|pin_?code)(?:_|$)',
		'pwd$|connection_?(?:string|ur[il])|conn_?str|(?:web)?hook_?ur[il]',
		'(?:auth|access|backup|recovery|verification)_?codes?$',
		'(?<!by|com|tres|sur|encom|under|over)pass$|(?:^|_)pass_(?!rate|through|fail|if|on|count)',
	].join('|'),
);
// Names that say something about a secret, or that only sound like one.
const ABOUT =
	/_(?:ids?|names?|types?|methods?|counts?|limits?|length|size|usage|used|budget|at|expiry|expires|expires_(?:in|at)|expiration|ttl|policy|version|status|enabled|required|label|prefix|ur[il]|endpoint)$|(?:^|_)(?:public|primary|foreign|sort|partition|unique|composite|object|idempotency|cache|group|grouping|dedup|translation)_keys?$/;
const EVEN_SO =
	/(?:access|secret)_?key_?ids?$|hook_?ur[il]$|connection_?ur[il]$/;
const COUNTER =
	/(?:^|_)(?:max|min|total|prompt|completion|input|output|cached|reasoning|used|remaining|num|n|new|avg)_(?:\w+_)?tokens?$/;

/** Whether a value with this name is a secret. */
export function secretName(name: string): boolean {
	// PWD is the working folder of a shell.
	if (HARMLESS.test(name) || /^(?:OLD)?PWD$/.test(name)) return false;
	const words = wordsOf(name);
	if (!SECRET.test(words)) return false;
	return EVEN_SO.test(words) || !(ABOUT.test(words) || COUNTER.test(words));
}

/** A number under a name such as tokens is a count. */
const isCount = (name: string, value: Raw) =>
	/tokens$/i.test(name) &&
	/^\d{1,9}$/.test(String(value)) &&
	!/(?:^|_)(?:api|app|access|auth|bearer|bot|csrf|id|login|refresh|secret|session|user)_tokens$/.test(
		wordsOf(name),
	);

const EMPTY = /^(?:true|false|null|none|nil|undefined|~)$/i;

// ---- addresses

const HOOK_HOST =
	/(?:^|\.)hooks?\.|webhook|(?:^|\.)(?:logic\.azure\.com|powerplatform\.com|maker\.ifttt\.com|chat\.googleapis\.com|api\.telegram\.org|ntfy\.sh)$/i;
const HOOK_PATH = /hook|\/services\/T|\/bot\d+:|\/triggers?\//i;
const QUERY = /^(?:code|key|sig|sv|session|sid|pw|pass|x-amz-.*|x-goog-.*)$/i;

/** A name can be written as %74oken. One that cannot be read counts as a secret. */
function secretQuery(name: string) {
	try {
		const plain = decodeURIComponent(name);
		return secretName(plain) || QUERY.test(plain);
	} catch {
		return true;
	}
}

/** Hides the login of an address, the rest of a webhook address, and secrets in its query. */
export function hideAddress(
	address: string,
	whole = false,
	show: Cover = plainly,
): string {
	const cover: Cover = (value) =>
		value.split(':').every((part) => REFERENCE.test(part))
			? value
			: show(value);
	const parts = /^([a-z][a-z\d+.:-]{0,80}:\/\/|\/\/)([\s\S]*)$/i.exec(address);
	if (!parts) return whole && address ? cover(address) : address;
	const start = parts[1]!;
	let rest = parts[2]!;
	let login = '';
	const at = rest.lastIndexOf('@');
	const first = rest.search(/[/?#]/);
	// A password can hold / and @ itself. What follows a colon and is no port belongs to a login.
	if (
		at >= 0 &&
		(first < 0 || at < first || /^[^/?#:@]*:(?!\d{1,5}[/?#])/.test(rest))
	) {
		login = `${cover(rest.slice(0, at))}@`;
		rest = rest.slice(at + 1);
	}
	const end = rest.search(/[/?#]/);
	const host = end < 0 ? rest : rest.slice(0, end);
	const tail = end < 0 ? '' : rest.slice(end);
	const path = tail.split(/[?#]/, 1)[0]!;
	if (
		whole ||
		HOOK_HOST.test(host.replace(/:\d+$/, '')) ||
		HOOK_PATH.test(path)
	)
		return (
			start +
			login +
			host +
			(tail.length > 1 ? `/${cover(tail.slice(1))}` : tail)
		);
	return (
		start +
		login +
		host +
		path +
		tail
			.slice(path.length)
			.replace(
				/([?&;#])([^=&;#\s]{1,200})=([^&;#\s]*)/g,
				(all, sign: string, name: string, value: string) =>
					value && secretQuery(name) ? `${sign}${name}=${cover(value)}` : all,
			)
	);
}

// ---- text

const PEM =
	/-----BEGIN [A-Z ]{0,40}PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]{0,40}PRIVATE KEY-----|$)/g;
/** Tokens and hashes that show what they are. */
const KNOWN =
	/\beyJ[\w-]{8,}\.[\w-]{8,}(?:\.[\w-]*)?|\b(?:sk|pk|rk|whsec)[-_](?:live|test|proj|ant|or)?[-_]?[A-Za-z\d][\w-]{14,}|\bgh[opsur]_\w{20,}|\bgithub_pat_\w{20,}|\bglpat-[\w-]{16,}|\bxox[a-z]-[\w-]{10,}|\bAKIA[A-Z\d]{16}\b|\bAIza[\w-]{30,}|\b(?:npm|hf|dop_v1|shpat|shpss)_\w{20,}|\$(?:2[abxy]?|apr1|[156])\$[\w./$=-]{8,}/g;
const ADDRESS =
	/(?<![a-z\d+.-])(?:jdbc:)?[a-z][a-z\d+.-]{0,30}:\/\/(?:\{\{[^{}\n]{0,200}\}\}|[^\s"'`<>\\])+/gi;
const BASIC = /(\b(?:Basic|Digest|ApiKey|Negotiate)\s+)([\w+/=.~-]{6,})/gi;
const BEARER = /(\bBearer\s+)(?!\{\{)([^\s"'`,;<>]+)/gi;
/** Options of common programs that take a password. */
const FLAGS =
	/((?:\bcurl\s(?:[^\n|;&]{0,300}?\s)?(?:-u|--user|--proxy-user|-U)|\bredis-cli\s(?:[^\n|;&]{0,300}?\s)?-a|\bsshpass\s{1,9}-p|\blogin\s(?:[^\n|;&]{0,300}?\s)?-p)\s{0,9})("[^"]*"|'[^']*'|\S+)/g;
const GLUED =
	/(\b(?:mysql|mysqldump|mysqladmin|mariadb|mariadb-dump)\s(?:[^\n|;&]{0,300}?\s)?-p)("[^"]*"|'[^']*'|[^\s"']+)/g;
// A name with a value behind it: password: x, --password=x, "password" => x, ['password'] = x, PASSWORD 'x'.
const NAMED =
	/(?<![\w$-])(-{0,2})([A-Za-z_$][\w$.-]{0,199})((?:\\{0,3}["'`]|\]){0,3})([ \t]{0,80}(?:=>|:=|={1,3}|!=|<>|:(?![:/]))[ \t]{0,80}|[ \t]{1,20}(?:(?:I?LIKE|IS|AS|TO|BY)[ \t]{1,20})?)/g;

/** The column of a name that starts its line, behind dashes, quotes and # of a comment. */
function column(text: string, at: number) {
	const back = text.slice(Math.max(0, at - 200), at);
	const line = back.lastIndexOf('\n');
	const before = back.slice(line + 1);
	if ((line < 0 && at > 200) || !/^[\s-]*(?:#\s*)?["']?$/.test(before))
		return undefined;
	return before.replace(/["']$/, '').length;
}
/** The end of the lines that stand further in than this column. */
function blockEnd(text: string, from: number, own: number) {
	let end = from;
	while (end < text.length) {
		const next = text.indexOf('\n', end + 1);
		const stop = next < 0 ? text.length : next;
		const line = text.slice(end + 1, stop);
		if (line.trim() && line.length - line.trimStart().length <= own) break;
		end = stop;
	}
	return end;
}
/** A text without these signs at its end. */
function without(text: string, signs: string) {
	let end = text.length;
	while (end && signs.includes(text[end - 1]!)) end -= 1;
	return text.slice(0, end);
}
const lineEnd = (text: string, from: number) => {
	const end = text.indexOf('\n', from);
	return end < 0 ? text.length : end;
};
/** The place of a closing quote, or the end of the text when there is none. */
function quoteEnd(text: string, from: number, quote: string, escapes = true) {
	let at = from;
	while (at < text.length) {
		if (text.startsWith(quote, at)) {
			if (quote.length > 1 || text[at + 1] !== quote) return at;
			// Two quotes in a row stand for one inside the value.
			at += 2;
		} else at += escapes && text[at] === '\\' ? 2 : 1;
	}
	return text.length;
}
/** The place behind the bracket that closes this one. */
function bracketEnd(text: string, from: number) {
	let depth = 0;
	let at = from;
	while (at < text.length) {
		const sign = text[at]!;
		if (sign === '"' || sign === "'") at = quoteEnd(text, at + 1, sign);
		else if ('{[('.includes(sign)) depth += 1;
		else if ('}])'.includes(sign)) depth -= 1;
		at += 1;
		if (depth <= 0) break;
	}
	return Math.min(at, text.length);
}

type Name = { at: number; quoted: boolean; sign: string };
/** Sure: it is written out, and no expression. */
type Place = { start: number; end: number; sure?: boolean };
/** Where the value behind a secret name starts and ends; undefined when there is none. */
function valueAt(text: string, from: number, name: Name): Place | undefined {
	// YAML can put an anchor or a type in front of the value.
	const start =
		from +
		/^(?:(?:&[\w-]+|!{1,2}[\w:.-]*)[ \t]+){0,3}/.exec(
			text.slice(from, from + 400),
		)![0].length;
	const rest = text.slice(start, start + 400);
	const own = column(text, name.at);
	const mapped = name.sign.trim() === ':';
	if (
		!rest ||
		/^\r?\n/.test(rest) ||
		/^[|>][+-]?\d?[+-]?[ \t]*(?:#[^\n]*)?\r?\n/.test(rest)
	) {
		if (!mapped || own === undefined) return undefined;
		const line = lineEnd(text, start);
		const end = blockEnd(text, line, own);
		if (end <= line + 1) return undefined;
		// Below its name, the value starts at its first word; | and > belong to it.
		return {
			start:
				rest.trim() && !/^\r?\n/.test(rest)
					? start
					: end - text.slice(line, end).trimStart().length,
			end,
		};
	}
	// "password": null, "user": "bob"
	const bare = /^(?:null|None|true|false|-?\d[\d.]*)(?=\s*[,}\]])/.exec(
		rest,
	)?.[0];
	if (bare && name.quoted) return { start, end: start + bare.length };
	const three = /^[a-z]{0,2}("""|''')/i.exec(rest);
	if (three) {
		const inner = start + three[0].length;
		return { start: inner, end: quoteEnd(text, inner, three[1]!), sure: true };
	}
	const dollar = /^\$[A-Za-z_]{0,60}\$/.exec(rest)?.[0];
	if (dollar)
		return {
			start,
			end: quoteEnd(text, start + dollar.length, dollar, false),
			sure: true,
		};
	// N'x', E'x' and f"x" are quoted, too.
	const quoted = /^(?:[A-Za-z]{1,2}&?)?(\\{0,3})(["'`])/.exec(rest);
	if (quoted) {
		const inner = start + quoted[0].length;
		return {
			start: inner,
			end: quoteEnd(text, inner, quoted[1]! + quoted[2]!, !quoted[1]),
			sure: true,
		};
	}
	if (!name.sign.trim()) return undefined;
	if (/^[{[(]/.test(rest))
		return {
			start,
			end: bracketEnd(text, start),
			sure: /^[{[(]\s*["'`\d]/.test(rest),
		};
	// curl -H "X-Api-Key: x" and "password=a b"
	const around = /(\\{0,3}["'`])-{0,2}$/.exec(
		text.slice(Math.max(0, name.at - 6), name.at),
	)?.[1];
	if (around && !name.quoted) {
		const end = text.slice(start, start + 4000).indexOf(around);
		if (end >= 0 && start + end < lineEnd(text, start))
			return { start, end: start + end, sure: true };
	}
	if (
		mapped &&
		/\{[^{}]*$/.test(text.slice(Math.max(0, name.at - 200), name.at))
	) {
		// {user: bob, password: x, city: Lyon}
		const part =
			/^[^{}\n]{0,390}?(?=\s{0,9}(?:,\s{0,9}["']?[\w.-]{1,99}["']?\s{0,9}:|\}))/.exec(
				rest,
			)?.[0];
		if (part) return { start, end: start + part.length };
	}
	if (mapped) {
		const line = lineEnd(text, start);
		// Text without quotes goes on in lines that stand further in.
		return { start, end: own === undefined ? line : blockEnd(text, line, own) };
	}
	// Server=a;Password=b c;User=d
	const listed =
		/;\s*$/.test(text.slice(Math.max(0, name.at - 6), name.at)) ||
		/^[^\n;]{0,300};\s*[\w ]{1,40}=/.test(rest);
	const part = listed ? /^[^\n;]*;/.exec(rest)?.[0] : undefined;
	if (part) return { start, end: start + part.length - 1 };
	const space = /\s|$/g;
	space.lastIndex = start;
	return { start, end: space.exec(text)!.index };
}

/** Brackets that never close would be read again from each one. This is how much of that is still quick. */
const patience = (text: string) => 20 * text.length + 100_000;

/** The first setting below a name, or behind a bracket. */
const SETTING =
	/^\{?\s*(?:-[ \t]+)?(["']?)([A-Za-z_][\w.-]{0,99})\1[ \t]*:(?=\s|["'{[])/;
// These describe a value and are no part of it.
const DESCRIBES =
	/^(?:type|kind|format|title|label|description|required|nullable|name|id)$/i;
// In a flow or a log, only the type of a login says nothing about it.
const TYPE = /^type$/i;

const COMMENT = /(?:^|\s)(?:\/\/|\/\*|#|--|\*)/;

/** Whether a value in code is written out there, and is no name or call. */
function written(text: string, place: Place, at: number) {
	if (place.sure || /^\d/.test(text.slice(place.start, place.start + 1)))
		return true;
	const before = text.slice(Math.max(0, at - 400), at);
	return COMMENT.test(before.slice(before.lastIndexOf('\n') + 1));
}

// name: DB_PASSWORD, and behind it, with a few other settings between them, value: x
const PAIR =
	/(?<![\w$-])(\\?["']?)(?:name|key|id|header|field|variable|parameter|option)\1\s{0,9}[:=]\s{0,9}(\\?["'`]?)([\w.-]{1,200})\2\s{0,9}[,;]?\s{0,60}(?:\\?["']?[\w.-]{1,60}\\?["']?\s{0,3}[:=][^\n,;{}]{0,200}[,;\n]\s{0,60}){0,3}?(\\?["']?)(?:values?|defaults?|content|text|data|secret)\4(\s{0,9}[:=][ \t]{0,9})/gi;
/** Hides the value of { name: DB_PASSWORD, value: x }. */
function pairs(text: string, take: Cover, code: boolean) {
	const seek = new RegExp(PAIR);
	let out = '';
	let done = 0;
	let read = 0;
	for (let found = seek.exec(text); found; found = seek.exec(text)) {
		const from = found.index + found[0]!.length;
		if (!secretName(found[3]!)) {
			// A value can be the name of the next pair.
			seek.lastIndex = found.index + 1;
			continue;
		}
		const at =
			from -
			found[5]!.length -
			/(\\?["']?)[a-z]+\1$/i.exec(
				text.slice(Math.max(0, from - 40), from - found[5]!.length),
			)![0].length;
		const place = valueAt(text, from, {
			at,
			quoted: Boolean(found[4]),
			sign: found[5]!,
		});
		if (!place) continue;
		read += place.end - place.start;
		if (read > patience(text))
			return (
				out + text.slice(done, place.start) + take(text.slice(place.start))
			);
		if (code && !written(text, place, at)) continue;
		const value = text.slice(place.start, place.end).trimEnd();
		if (
			!value ||
			EMPTY.test(value) ||
			REFERENCE.test(value) ||
			isCount(found[3]!, value)
		)
			continue;
		out += text.slice(done, place.start) + take(value);
		done = place.start + value.length;
		seek.lastIndex = done;
	}
	return out + text.slice(done);
}

/** Hides what stands behind a secret name. In code, a name or a call behind it is no secret. */
function named(text: string, take: Cover, code: boolean) {
	const seek = new RegExp(NAMED);
	const anchors = new Set<string>();
	let out = '';
	let done = 0;
	// Up to here, every setting belongs to a secret name.
	let inner = 0;
	let read = 0;
	for (let found = seek.exec(text); found; found = seek.exec(text)) {
		const all = found[0]!;
		const name = found[2]!.replace(/[.$-]+$/, '');
		const sign = found[4]!;
		const alone = !sign.trim();
		const before = text.slice(Math.max(0, found.index - 40), found.index);
		const from = found.index + all.length;
		// Behind a name without a sign, the next word can be a name of its own.
		seek.lastIndex = alone ? found.index + all.trimEnd().length : from;
		if (
			!secretName(name) &&
			(found.index >= inner || alone || (code ? DESCRIBES : TYPE).test(name))
		)
			continue;
		// What a parser says about its own tokens.
		if (/^tokens?$/i.test(name) && /\bunexpected\s$/i.test(before)) continue;
		// --password x, and in a Dockerfile: ENV DB_PASSWORD x
		const option =
			alone && (Boolean(found[1]) || /(?:^|\n)\s*(?:ENV|ARG)\s+$/.test(before));
		if (alone && found[3] && !option) continue;
		const place = valueAt(text, from, {
			at: found.index,
			quoted: Boolean(found[3]),
			sign: option ? '=' : sign,
		});
		if (!place) continue;
		read += place.end - place.start;
		if (read > patience(text))
			return (
				out + text.slice(done, place.start) + take(text.slice(place.start))
			);
		// Hidden already, as part of an address.
		if (
			/^\uE000\d+\uE001(?!\w)/.test(text.slice(place.start, place.start + 20))
		)
			continue;
		const value = text.slice(place.start, place.end).trimEnd();
		const nested =
			value.startsWith('{') || text.slice(from, place.start).includes('\n');
		if (
			nested &&
			(code || sign.trim() === ':') &&
			SETTING.test(value.slice(0, 200))
		) {
			// Settings stay as they are written, without their values.
			inner = Math.max(inner, place.start + value.length);
			seek.lastIndex = place.start;
			continue;
		}
		if (code && !written(text, place, found.index)) continue;
		if (
			!value ||
			// Behind --password, none is a password like any other.
			(!option && !found[1] && EMPTY.test(without(value, ' \t\r\n,;})]'))) ||
			REFERENCE.test(without(value, ',;')) ||
			isCount(name, /^\d+(?![\w.-])/.exec(value)?.[0]) ||
			(/^pass$/i.test(name) && /^\d+ [a-z]/i.test(value)) ||
			(option && value.startsWith('-'))
		)
			continue;
		const alias = /^\*([\w-]+)$/.exec(value);
		if (alias) anchors.add(alias[1]!);
		out += text.slice(done, place.start) + take(value);
		done = place.start + value.length;
		seek.lastIndex = done;
	}
	out += text.slice(done);
	if (!anchors.size) return out;
	// password: *base shows its value where &base stands.
	return out.replace(/&[^\n]*/g, (line) => {
		for (const found of line.matchAll(/&([\w-]+)[ \t]+(?=[^\s\uE000])/g)) {
			const from = found.index + found[0].length;
			if (anchors.has(found[1]!))
				return line.slice(0, from) + take(line.slice(from));
		}
		return line;
	});
}

/** What code puts together while it runs, such as ${token}. */
const FILLED: Cover = (value) =>
	/^(?:(?:Bearer|Basic|Token)\s+)?(?:\$?\{[^{}]*\}|%s|[:/])+$/.test(value)
		? value
		: HIDDEN;

/** Hides the secrets in a text: a log, a command, a source or a message. */
export function hideText(text: string, how?: Cover, code = false): string {
	const cover = how ?? (code ? FILLED : plainly);
	// What is hidden waits outside of the text, so that no later rule takes it apart.
	const kept: string[] = [];
	const back = (value: string, show: Cover) =>
		value.replace(/\uE000(\d+)\uE001/g, (_, n: string) =>
			show(kept[Number(n)]!),
		);
	const take: Cover = (value) => {
		if (!value || value === HIDDEN || /^\uE000\d+\uE001$/.test(value))
			return value;
		kept.push(back(value, (one) => one));
		return `\uE000${kept.length - 1}\uE001`;
	};
	const pair = (_: string, start: string, value: string) => start + take(value);
	let now = text.replace(/[\uE000\uE001]/g, '').replace(PEM, take);
	for (const link of LINKS) now = now.replace(link, pair);
	now = now
		.replace(ADDRESS, (found) => {
			const address = without(found, code ? '.,;:)]' : '.,;:)]}');
			return hideAddress(address, false, take) + found.slice(address.length);
		})
		.replace(FLAGS, pair)
		.replace(GLUED, pair);
	now = named(pairs(now, take, code), take, code)
		.replace(BEARER, pair)
		.replace(BASIC, (all, start: string, value: string) =>
			/[\d=+/]|[a-z][A-Z]/.test(value) ? start + take(value) : all,
		)
		.replace(KNOWN, take);
	return back(now, cover);
}

// ---- records

/** The object or list in a text, if that is what it holds. */
function parsed(value: string): object | undefined {
	if (!/^\s*(?:\{\s*["}]|\[)/.test(value)) return undefined;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}
/** Hides values in a JSON text where they stand. The rest stays as it is written, long numbers too. */
function hideJson(text: string, value: object): string {
	const tokens = [
		...text.matchAll(/"[^"\\]*(?:\\.[^"\\]*)*"|[{}[\],:]|[^\s{}[\],:"]+/g),
	];
	let n = 0;
	let out = '';
	let from = 0;
	let twice = false;
	const walk = (one: Raw, safe: Raw, write: boolean) => {
		const token = tokens[n]!;
		n += 1;
		const [sign] = token;
		const nested = sign === '{' || sign === '[';
		const within = write && nested && Boolean(safe) && typeof safe === 'object';
		if (nested) {
			const names = new Set<string | number>();
			while (!/^[}\]]$/.test(tokens[n]![0])) {
				const name =
					sign === '{' ? String(JSON.parse(tokens[n]![0])) : names.size;
				if (sign === '{') n += 2;
				// Of a name that is there twice, only the last value was looked at, so only that one stays.
				if (names.has(name)) twice = true;
				names.add(name);
				walk(Object(one)[name], Object(safe)[name], within);
				if (tokens[n]![0] === ',') n += 1;
			}
			n += 1;
		}
		if (!write || within || one === safe) return;
		const last = tokens[n - 1]!;
		out += text.slice(from, token.index) + JSON.stringify(safe);
		from = last.index + last[0].length;
	};
	try {
		const safest = hide(value, '', true);
		walk(value, safest, true);
		return twice ? JSON.stringify(safest) : out + text.slice(from);
	} catch {
		// Nested too deep to follow.
		return HIDDEN;
	}
}
/** A text that can hold JSON, whole or line by line, as logs do. */
function hideString(text: string) {
	const whole = parsed(text);
	if (whole) return hideJson(text, whole);
	if (!/(?:^|\n)[ \t\r]*\{\s*"/.test(text)) return hideText(text);
	const out: string[] = [];
	let open = '';
	for (const line of text.split(/(?<=\n)/)) {
		const one = parsed(line);
		if (!one) {
			open += line;
			continue;
		}
		out.push(
			hideText(open),
			hideJson(line.trimEnd(), one),
			line.slice(line.trimEnd().length),
		);
		open = '';
	}
	return out.join('') + hideText(open);
}

const NAMES = [
	'name',
	'key',
	'id',
	'header',
	'field',
	'variable',
	'parameter',
	'option',
];
const VALUE =
	/^(?:values?|defaults?|content|text|data|examples?|enum|secret)$/i;
const FORM =
	/^(?:string|number|integer|boolean|object|array|static|javascript)$/;
/** What a form says about a value besides its name. Anything else can be the value. */
const FORMAL =
	/^(?:original_?type|item_?types?|items_?type|sub_?type|external_?type|min|max|minimum|maximum|min_?length|max_?length|length|multiple_?of|numericality|pattern|validator|order|width|display_?name|depends_?on|content_?encoding)$/i;
/** Lists of names, not of values. */
const LISTED =
	/^(?:required|order|enum|keys|names|columns|fields|tags|scopes)$/i;
const PROGRAM =
	/(?:^|\/)(curl|redis-cli|sshpass|login|mysql\w*|mariadb[\w-]*)$/;
const PASSES: Record<string, RegExp | undefined> = {
	curl: /^(?:-u|--user|--proxy-user|-U)$/,
	'redis-cli': /^-a$/,
	sshpass: /^-p$/,
	login: /^-p$/,
};

const nothing = (value: Raw) =>
	value === null ||
	value === undefined ||
	value === '' ||
	typeof value === 'boolean';

/** Everything in a record that is called a secret, except what a form says about it. Data holds no forms. */
function hideAll(value: Raw, data = false): Raw {
	if (nothing(value) || value === HIDDEN) return value;
	if (typeof value === 'string' && REFERENCE.test(value)) return value;
	if (Array.isArray(value)) return value.map((item) => hideAll(item, data));
	if (typeof value !== 'object') return HIDDEN;
	// A form describes a value, and holds it in one of a few places.
	const about = FORM.test(String(Object(value).type));
	return Object.fromEntries(
		Object.entries(Object(value)).map(([name, item]) => [
			name,
			!data && about && (DESCRIBES.test(name) || FORMAL.test(name))
				? hide(item, name, data)
				: hideAll(item, data),
		]),
	);
}

/** A list can be a command: ['--password', 'x'], ['redis-cli', '-a', 'x'], or a pair: ['password', 'x']. */
function hideList(list: readonly Raw[], name: string, data: boolean) {
	const program = list
		.map((item) =>
			typeof item === 'string' ? PROGRAM.exec(item)?.[1] : undefined,
		)
		.find(Boolean);
	return list.map((item, n) => {
		const before = list[n - 1];
		// One part of a command can hold spaces: '--password=a b'.
		const whole =
			typeof item === 'string' && /^(-{0,2}([\w.-]{1,200})=)[^]+$/.exec(item);
		if (
			whole &&
			secretName(whole[2]!) &&
			!isCount(whole[2]!, item.slice(whole[1]!.length))
		)
			return REFERENCE.test(item.slice(whole[1]!.length))
				? item
				: whole[1] + HIDDEN;
		if (typeof item === 'object' || typeof before !== 'string' || nothing(item))
			return hide(item, name, data);
		if (program && PASSES[program]?.test(before)) return HIDDEN;
		if (program && /^m/.test(program) && /^-p./.test(String(item)))
			return `-p${HIDDEN}`;
		const named =
			/^-{0,2}[\w.-]{1,200}$/.test(before) &&
			!String(item).startsWith('--') &&
			!LISTED.test(name) &&
			(before.startsWith('-') || list.length === 2) &&
			secretName(before.replace(/^-+/, ''));
		return named ? hideAll(item, data) : hide(item, name, data);
	});
}

/** Code keeps its names and calls, and a lock file its names and versions. */
function hideCode(text: string, name: string, language: Raw) {
	if (PINS.test(name))
		return text.replace(ADDRESS, (found) => hideAddress(found));
	return SHELL.test(String(language))
		? hideText(text)
		: hideText(text, undefined, true);
}

/** Leaves the secrets out of a reply. In data no field holds code or describes a value, whatever its name. */
export function hide(value: Raw, name = '', data = false): Raw {
	if (nothing(value)) return value;
	if (secretName(name) && !isCount(name, value))
		return typeof value === 'string' && /hook_?ur[il]$/.test(wordsOf(name))
			? hideAddress(value, true)
			: hideAll(value, data);
	if (typeof value === 'string') return hideString(value);
	if (Array.isArray(value)) return hideList(value, name, data);
	if (typeof value !== 'object') return value;
	const row = Object(value) as Record<string, Raw>;
	// A fixed input of a step is data, too.
	const holds = (key: string) =>
		data || DATA.test(key) || (row.type === 'static' && key === 'value');
	const keys = Object.keys(row);
	// { name: 'API_KEY', value: 'x' }
	const called = keys
		.filter(
			(key) =>
				NAMES.includes(key.toLowerCase()) && typeof row[key] === 'string',
		)
		.map((key) => String(row[key]));
	const secret =
		row.is_secret === true ||
		row.secret === true ||
		/^(?:secret|password)$/i.test(String(row.type)) ||
		called.some(secretName);
	const paired = keys.some((key) => VALUE.test(key));
	return Object.fromEntries(
		keys.map((key) => {
			const item = row[key];
			if (
				secret &&
				VALUE.test(key) &&
				!called.some((one) => isCount(one, item))
			)
				return [key, hideAll(item, holds(key))];
			if (
				!data &&
				typeof item === 'string' &&
				(CODE.test(key) || PINS.test(key))
			)
				return [key, hideCode(item, key, row.language)];
			// In { key: 'team', value: 'shop' } the key is a name.
			if (paired && key.toLowerCase() === 'key' && typeof item === 'string')
				return [key, item];
			return [key, hide(item, key, holds(key))];
		}),
	);
}

/** Refuses the mark for a hidden value, or it would be saved in place of the value. */
export function refuseMarks(args: Raw) {
	if (/\[hidden\]|%5Bhidden%5D/i.test(JSON.stringify(args)))
		throw new Error(
			`${HIDDEN} stands for a value this plugin does not show, so it cannot be used as one. Nothing was changed.`,
		);
}

const PLACE =
	/(?:^|_)(?:host(?:name)?s?|servers?|endpoint|address(?:es)?|ur[il]s?|domain|brokers?|proxy|port|site|region)$/;
/** The servers a record or text sends to. A secret may stay in it only while these stay the same. */
export function servers(value: Raw, name = ''): string[] {
	if (Array.isArray(value)) return value.flatMap((item) => servers(item, name));
	if (value && typeof value === 'object')
		return Object.entries(value).flatMap(([key, item]) => servers(item, key));
	if (typeof value !== 'string' && typeof value !== 'number') return [];
	const text = String(value);
	const found = [...text.matchAll(ADDRESS)].map(([one]) => {
		const [, start, rest] = /^([^/]*\/\/)([\s\S]*)$/.exec(one)!;
		return `${start}${/^(?:\{\{[^{}]*\}\}|[^/?#,;)\]}])*/.exec(rest!.replace(/^[^/?#]*@/, ''))![0]}`.toLowerCase();
	});
	for (const [, key, item] of text.matchAll(
		/(?:^|\n)[ \t-]*["']?([\w-]{1,80})["']?[ \t]*[:=][ \t]*([^\n#]{1,300})/g,
	))
		if (PLACE.test(wordsOf(key!)) && !item!.includes('://'))
			found.push(`${wordsOf(key!)}=${item!.trim()}`);
	if (!found.length && PLACE.test(wordsOf(name)))
		found.push(`${wordsOf(name)}=${text}`);
	return found;
}
