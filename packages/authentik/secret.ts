import { exact } from './numbers';
import type { Raw } from './transport';

/** Stands for a value that is not shown. */
export const HIDDEN = '[hidden]';
const LONG = '[number with more than 15 digits]';
/** So few characters can also be a part of something else, such as 1234 in a date. */
const SHORT = 5;

const PARTS =
	/pass(?:word|wd|wort|phrase|code)|secret|token|credential|private|cookie|authorization|signature|webhook/;
const WORDS = new Set([
	'key',
	'keys',
	'apikey',
	'accesskey',
	'psk',
	'pin',
	'pins',
	'pwd',
	'pw',
	'pass',
	'otp',
	'totp',
	'bearer',
	'seed',
]);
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

/** Whether a value under this name is most likely a secret: wifiPsk, signing_key, app-password. A public key is none. */
export function secret(name: string): boolean {
	const words = name
		.slice(-200)
		.replace(/([a-z\d])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z\d]+/)
		.filter(Boolean);
	const last = words.at(-1) ?? '';
	if (
		ABOUT.has(last) ||
		HOW_MANY.has(words[0] ?? '') ||
		words.includes('public')
	)
		return false;
	return (
		last === 'auth' || words.some((word) => WORDS.has(word) || PARTS.test(word))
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

/** What anybody may see, also under a name such as ssh_keys. */
const PUBLIC =
	/^(?:ssh-|sk-ssh-|ecdsa-sha2-|-----BEGIN (?:CERTIFICATE|(?:RSA )?PUBLIC KEY)-----)/;
/** How events name a record: what it is and what it is called, also for a token or a secret. */
const reference = (value: Raw) =>
	Object.keys(Object(value)).sort().join() === 'app,model_name,name,pk';
/** What names the value next to it, as in { name: "pin", value: 1 }. */
const LABELS = new Set([
	'Name',
	'FriendlyName',
	'name',
	'friendlyName',
	'key',
	'id',
	'type',
	'label',
]);
const VALUES = new Set(['value', 'Value', 'values', 'Values']);

/**
 * Values people keep in a record of their own, without the secrets among them. What is below a
 * secret is one too. `known` are secrets to hide wherever they stand, short ones only as a whole value.
 */
// Any JSON.
export function clean(
	value: Raw,
	known: readonly Raw[] = [],
	below = false,
): Raw {
	if (Array.isArray(value)) return value.map((one) => clean(one, known, below));
	if (Object(value) === value) {
		const all = Object.entries(Object(value));
		const under = below && !reference(value);
		const pair = all.some(([name]) => VALUES.has(name));
		const told =
			pair &&
			all.some(
				([name, label]) =>
					LABELS.has(name) &&
					typeof label === 'string' &&
					secret(label.split(/[/:]/).at(-1) ?? ''),
			);
		return Object.fromEntries(
			all.map(([name, one]) => [
				name,
				clean(
					one,
					known,
					under ||
						(told && VALUES.has(name)) ||
						(secret(name) && !(pair && name === 'key')),
				),
			]),
		);
	}
	if (!exact(value)) return LONG;
	// 1234 and "1234" are the same PIN.
	const whole = known.some((one) => String(one) === String(value));
	if (typeof value !== 'string')
		return typeof value === 'number' && (below || whole) ? HIDDEN : value;
	if (whole || (below && value !== '' && !PUBLIC.test(value))) return HIDDEN;
	return veil(
		known
			.map(String)
			.reduce(
				(text, one) =>
					one.length > SHORT ? text.replaceAll(one, HIDDEN) : text,
				value,
			),
	);
}

/** Whether a value has something in it that only stands for another. */
export const masked = (value: Raw): boolean =>
	typeof value === 'string'
		? value.includes(HIDDEN) || value === LONG
		: Object(value) === value && Object.values(Object(value)).some(masked);

/** The secrets among such values. */
export function secrets(value: Raw, below = false): Raw[] {
	if (Object(value) !== value)
		return below &&
			(typeof value === 'number' ||
				(typeof value === 'string' && value !== '' && !PUBLIC.test(value)))
			? [value]
			: [];
	return Object.entries(Object(value)).flatMap(([name, one]) =>
		secrets(one, below || (!Array.isArray(value) && secret(name))),
	);
}

/** Where a new value for `name` leaves out a part of the saved one that is not shown. */
export function lost(name: string, saved: Raw, next: Raw): string | undefined {
	const look = (shown: Raw, now: Raw, at: string): string | undefined => {
		if (Object(shown) !== shown)
			return masked(shown) && now === undefined ? at : undefined;
		for (const [key, one] of Object.entries(Object(shown))) {
			const found = look(
				one,
				Object(now) === now ? Object(now)[key] : undefined,
				`${at}.${key}`,
			);
			if (found) return found;
		}
		return undefined;
	};
	return look(Object(clean({ [name]: saved }))[name], next, name);
}
