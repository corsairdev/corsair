import { exact } from './numbers';
import type { Raw } from './transport';

/** Stands for a value that is not shown. */
export const HIDDEN = '[hidden]';
const LONG = '[number with more than 15 digits]';
/** So few characters can also be a part of something else, such as 1234 in a date. */
const SHORT = 5;

const PARTS =
	/pass(?:word|wd|wort|phrase|code)|secret|token|credential|private|cookie|authorization|signature|webhook|kennwort|contrasen/;
const WORDS = new Set([
	'psk',
	'pwd',
	'pwds',
	'pw',
	'pass',
	'passe',
	'senha',
	'otp',
	'totp',
	'puk',
	'pincode',
	'bearer',
	'seed',
]);
/** Also written as one word: sshkey, wifikeys, doorpin. */
const ENDS =
	/^(?:api|access|app|user|admin|client|service|account|ssh|gpg|pgp|rsa|aes|hmac|wifi|wlan|wpa|vpn|host|master|root|shared|signing|encryption|licen[cs]e|door|card|sim)?(?:keys?|pins?|psk|pwd|pw)$/;
const CODES =
	/\b(?:recovery|backup|access|security|door|gate|entry|unlock|alarm|pin) ?codes?$/;
/** Such a name is about the secret and not the secret itself: password_field, key_type, num_historical_passwords. */
const ABOUT = new Set([
	'field',
	'type',
	'method',
	'algorithm',
	'length',
	'count',
	'date',
	'expires',
	'expiry',
]);
const HOW_MANY = new Set(['num', 'amount', 'max', 'min']);

/** The words of a name, without a number at their end: SSHKey, ssh_key and ssh-key2 have the same. */
const wordsOf = (name: string): string[] =>
	name
		.slice(-200)
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/([a-z\d])([A-Z])/g, '$1 $2')
		.replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z\d]+/)
		.map((word) => word.replace(/\d+$/, ''))
		.filter(Boolean);

/** Whether a value under this name is most likely a secret: wifiPsk, signing_key, app-password. A public key is none. */
export function secret(name: string): boolean {
	const words = wordsOf(name);
	const last = words.at(-1) ?? '';
	if (ABOUT.has(last) || HOW_MANY.has(words[0] ?? '')) return false;
	const open = words.includes('public');
	return (
		last === 'auth' ||
		CODES.test(words.join(' ')) ||
		words.some(
			(word) =>
				WORDS.has(word) ||
				PARTS.test(word) ||
				(ENDS.test(word) && !(open && /keys?$/.test(word))),
		)
	);
}

const QUOTED = `[rbfu]{0,2}(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|"(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')`;
/** A name and what it gets or is compared with: key = "a", "key": "a", ["key"] == "a", key: str = "a", pin = 1234. */
const GIVEN = new RegExp(
	`(["']?)([\\w-]{1,200})\\1(\\]?\\)?[ \\t]*(?::[ \\t]*[\\w.]{1,60}[ \\t]*=|[=!]=|=|:)[ \\t(]*)(?:${QUOTED}|\\d{3,}\\b)`,
	'gi',
);
/** The login of a request: auth=("name", "password"). */
const LOGIN = /(\bauth[ \t]*=[ \t]*[\w.]{0,100}\()([^()]{0,1000})(?=\))/gi;
const TEXTS = new RegExp(QUOTED, 'gi');

/** A text without the secrets that can be told from what stands in front of them. */
export const veil = (text: string): string =>
	text
		.replace(
			/-----BEGIN [A-Z ]{0,40}PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]{0,40}PRIVATE KEY-----|$)/g,
			HIDDEN,
		)
		.replace(
			LOGIN,
			(_, start, inside) => start + inside.replace(TEXTS, `"${HIDDEN}"`),
		)
		.replace(GIVEN, (all, quote, name, between) =>
			secret(name) ? `${quote}${name}${quote}${between}"${HIDDEN}"` : all,
		)
		.replace(
			/\b(bearer|basic)[ \t]+(?=\S{0,200}\d|\S{16})[\w.~+/=-]{6,}/gi,
			`$1 ${HIDDEN}`,
		)
		.replace(
			/\b([a-z][a-z\d+.-]{0,30}:\/\/)[^\s/"'@]{1,500}@/gi,
			`$1${HIDDEN}@`,
		)
		.replace(/\bhttps?:\/\/[^\s"'<>]{0,1000}hook[^\s"'<>]*/gi, HIDDEN)
		.replace(/([?&;])([\w.-]{1,100})=[^\s"'&;<>]+/g, (all, sign, name) =>
			secret(name) ? `${sign}${name}=${HIDDEN}` : all,
		);

/** A whole public key as SSH writes it: the type, the key, and maybe whose it is. */
const SSH =
	/^(?:ssh-(?:rsa|dss|ed25519)|ecdsa-sha2-nistp\d{3}|sk-(?:ssh-ed25519|ecdsa-sha2-nistp256)@openssh\.com)[ \t]+AAAA[A-Za-z\d+/]{60,}={0,2}(?:[ \t]+[^\r\n]*)?$/;
const PEM =
	/^(?:-----BEGIN (CERTIFICATE|(?:RSA )?PUBLIC KEY)-----[A-Za-z\d+/=\s]+-----END \1-----\s*)+$/;
/** What anybody may see, also under a name such as ssh_keys. Only looking like one is not enough: a password can start with ssh- too. */
const open = (value: string) =>
	PEM.test(value.trim()) ||
	value
		.trim()
		.split('\n')
		.every((line) => SSH.test(line.trim()));

/** How events name a record: what it is and what it is called, also for a token or a secret. */
const reference = (value: Raw) =>
	Object.keys(Object(value)).sort().join() === 'app,model_name,name,pk';
/** What names the value next to it, by its last word: { name: "pin", value: 1 }, { claim_type: "pin", new_value: 1 }. */
const LABELS = new Set([
	'name',
	'key',
	'id',
	'type',
	'label',
	'title',
	'field',
	'attribute',
	'claim',
	'property',
	'variable',
	'header',
	'setting',
	'kind',
	'slug',
]);
const VALUES = new Set(['value', 'values', 'val', 'content', 'data']);
const ends = (names: Set<string>, name: string) =>
	names.has(wordsOf(name).at(-1) ?? '');
const naming = (label: Raw) =>
	typeof label === 'string' && secret(label.split(/[/:]/).at(-1) ?? '');

/** Whether something is a secret by where it stands. 'pair' is a list of a name and its value, as in [["pin", 1234]]. */
type Place = boolean | 'pair';
/** The parts of a list or a record, each with its place. This alone decides what is a secret, for all below. */
function parts(value: Raw, place: Place): [string, Raw, Place][] {
	const all = Object.entries(Object(value));
	if (Array.isArray(value)) {
		if (place === 'pair')
			return all.map(([at, one]) => [at, one, at === '1' && naming(value[0])]);
		const pairs = value.every(
			(one) =>
				Array.isArray(one) && one.length === 2 && typeof one[0] === 'string',
		);
		return all.map(([at, one]) => [at, one, place || (pairs && 'pair')]);
	}
	const below = place === true && !reference(value);
	const named = all.some(
		([name, label]) => ends(LABELS, name) && naming(label),
	);
	const pair = all.some(([name]) => /^val(?:ue)?s?$/i.test(name));
	// In { key: "room", value: "2.14" } the key is a name.
	return all.map(([name, one]) => [
		name,
		one,
		below ||
			(named && ends(VALUES, name)) ||
			(secret(name) && !(pair && /^key$/i.test(name))),
	]);
}
/** Below a secret, a name can be one too: { api_keys: { "a1b2c3d4": "Kim" } }. */
const odd = (name: string, value: Raw, place: Place) =>
	place === true &&
	!Array.isArray(value) &&
	!/^(?:\p{L}[\p{L}_ .-]{0,39})?\d{0,2}$/u.test(name);
const hides = (value: Raw, place: Place) =>
	place === true &&
	(typeof value === 'number' ||
		(typeof value === 'string' && value !== '' && !open(value)));

/** 1234, "1234", " 1234" and "01234" can be the same PIN. */
const same = (value: Raw): string => {
	const text = String(value).replace(/[\s-]/g, '').toLowerCase();
	return text && Number.isFinite(Number(text)) ? String(Number(text)) : text;
};
/** Takes secrets that are known out of a text. A short one goes where it stands alone, and stays as a part of a word, a number or a date. */
function remover(
	known: readonly Raw[],
	whole: Set<string>,
): (text: string) => string {
	const texts = [...new Set(known.map(String))]
		.filter((one) => one.length > 2)
		.sort((a, b) => b.length - a.length);
	const alone = texts
		.filter((one) => one.length <= SHORT)
		.map((one) => one.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&'));
	const short = alone.length
		? new RegExp(
				`(?<![\\p{L}\\d]|\\d[-.:/,])(?:${alone.join('|')})(?![\\p{L}\\d]|[-.:/,]\\d)`,
				'gu',
			)
		: undefined;
	return (text) => {
		const left = texts
			.filter((one) => one.length > SHORT)
			.reduce((rest, one) => rest.replaceAll(one, HIDDEN), text);
		// Over 15 digits a number is known only roughly.
		return (short ? left.replace(short, HIDDEN) : left).replace(
			/\d{16,}/g,
			(digits) => (whole.has(same(digits)) ? HIDDEN : digits),
		);
	};
}

/**
 * Values people keep in a record of their own, without the secrets among them. What is below a
 * secret is one too. `known` are secrets to hide wherever they stand, `from` is the place of the value.
 */
// Any JSON.
export function clean(
	value: Raw,
	known: readonly Raw[] = [],
	from: Place = false,
): Raw {
	const whole = new Set(known.map(same).filter(Boolean));
	const without = remover(known, whole);
	const walk = (one: Raw, place: Place): Raw => {
		if (Array.isArray(one))
			return parts(one, place).map(([, part, at]) => walk(part, at));
		if (Object(one) === one)
			return Object.fromEntries(
				parts(one, place).map(([name, part, at], index) => [
					odd(name, one, place) || without(name) !== name
						? `${HIDDEN} ${index + 1}`
						: name,
					walk(part, at),
				]),
			);
		if (typeof one !== 'number' && typeof one !== 'string') return one;
		if (!exact(one)) return LONG;
		if (hides(one, place) || whole.has(same(one))) return HIDDEN;
		return typeof one === 'number' ? one : veil(without(one));
	};
	return walk(value, from);
}

/** Whether a value has something in it that only stands for another. */
export const masked = (value: Raw): boolean =>
	typeof value === 'string'
		? value.includes(HIDDEN) || value === LONG
		: Object(value) === value &&
			Object.entries(Object(value)).some((part) => part.some(masked));

/** The secrets among such values: the same ones clean() hides. */
export const secrets = (value: Raw, place: Place = false): Raw[] =>
	Object(value) === value
		? parts(value, place).flatMap(([name, one, at]) => [
				...(odd(name, value, place) ? [name] : []),
				...secrets(one, at),
			])
		: hides(value, place)
			? [value]
			: [];

/**
 * Where a new value for `name` leaves out a part of the saved one that is not shown, be it a value or
 * its name. Both are compared by the names as they are saved. The place has the ones that are shown.
 */
export function lost(name: string, saved: Raw, next: Raw): string | undefined {
	const look = (
		was: Raw,
		place: Place,
		now: Raw,
		at: string,
	): string | undefined => {
		if (Object(was) !== was)
			return now === undefined && masked(clean(was, [], place))
				? at
				: undefined;
		const left: Record<string, Raw> = Object(now) === now ? Object(now) : {};
		for (const [index, [key, one, below]] of parts(was, place).entries()) {
			const hidden = odd(key, was, place);
			const here = `${at}.${hidden ? `${HIDDEN} ${index + 1}` : key}`;
			const then = Object.hasOwn(left, key) ? left[key] : undefined;
			const found =
				hidden && then === undefined ? here : look(one, below, then, here);
			if (found) return found;
		}
		return undefined;
	};
	const [[, , place] = [name, saved, false]] = parts({ [name]: saved }, false);
	return look(saved, place, next, name);
}
