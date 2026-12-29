/** The pieces of a pattern: one character, one escape or one class each. */
function split(pattern: string): string[] {
	const pieces: string[] = [];
	for (let at = 0; at < pattern.length; ) {
		const start = at;
		if (pattern[at] === '[') {
			at += pattern[at + 1] === '^' ? 2 : 1;
			// The first character belongs to the class, also when it is a ].
			do at += pattern[at] === '\\' ? 2 : 1;
			while (at < pattern.length && pattern[at] !== ']');
			at++;
		} else at += pattern[at] === '\\' ? 2 : 1;
		pieces.push(pattern.slice(start, at));
	}
	return pieces;
}

const WEB =
	/^(?:https\??|http|\((?:https\|http|http\|https)\)|http\(s\)\?|http\[s\]\?):(?:\\?\/){2}/;
/** An address of an app on a phone or computer, such as com.example.app:/callback. */
const OWN = /^(?!https?:)[a-z](?:[a-z0-9-]|\\[.+-])*:/i;
/** Letters, digits, hyphens and dots, and how often they come. None of them ends the name of a host. */
const NAME = /^(?:[\w()|*+?{},-]|\\[dw.-])$/;
/** The same for a class, such as [a-z0-9-]. A range from one kind of character to another has others in between. */
function named(piece: string): boolean {
	if (piece.length < 3 || piece[0] !== '[' || !piece.endsWith(']'))
		return false;
	const inside = split(piece.slice(1, -1));
	for (let at = 0; at < inside.length; at++) {
		const [one = '', dash, to] = inside.slice(at, at + 3);
		if (dash === '-' && to !== undefined) {
			if (!/^(?:[a-z]{2}|[A-Z]{2}|\d{2})$/.test(one + to)) return false;
			at += 2;
		} else if (!/^(?:[\w.-]|\\[dw.-])$/.test(one)) return false;
	}
	return true;
}
/** A name written out as a whole, with one label that can be missing, or the two labels at its end. */
const WHOLE =
	/^(?:\([A-Za-z0-9-]+\\\.\)\?)?[A-Za-z0-9-]+(?:\\\.[A-Za-z0-9-]+)*$/;
const TAIL = /\\\.[A-Za-z0-9-]+\\\.[A-Za-z0-9-]+$/;
/** What is written out at the end of a name. */
const ENDING = /(?:\\\.[A-Za-z0-9-]+)+$/;
/** Under these anybody can get a name. This has the usual ones, not all there are. */
const SHARED = new RegExp(
	`^(?:${[
		'(?:co|com|org|net|ac|gov|edu|gob|or|ne|go)\\.[a-z]{2}',
		'(?:vercel|netlify|web|ngrok|ngrok-free|railway|replit|lovable|streamlit|firebaseapp|herokuapp|onrender|blogspot|appspot|wordpress|myshopify|webflow|trycloudflare)\\.(?:app|com|io)',
		'(?:github|gitlab|gitpod|sslip|nip|webflow)\\.io',
		'(?:pages|workers|deno|replit|ngrok|r2|fly)\\.dev',
		'cloudfront\\.net|surge\\.sh|glitch\\.me|hf\\.space|bolt\\.host|loca\\.lt|duckdns\\.org|repl\\.co',
		// Here the part before it is a region or a zone.
		'(?:[a-z0-9-]+\\.)*(?:amazonaws\\.com|elasticbeanstalk\\.com|awsapprunner\\.com|run\\.app|railway\\.app|azure\\.com|azurewebsites\\.net|azurestaticapps\\.net|azurecontainerapps\\.io|digitaloceanspaces\\.com|ondigitalocean\\.app|supabase\\.co|replit\\.dev)',
	].join('|')})$`,
	'i',
);
/** Whether the part that can change stands right in front of a name anybody can get one under. */
const shared = (name: string) =>
	SHARED.test((ENDING.exec(name)?.[0] ?? '').replaceAll('\\.', '.').slice(1));
const PORT = /^\(?:(?:\d+|(?:\\d|\[0-9\])(?:[*+]|\{\d+(?:,\d*)?\}))\)?\??/;
/** After the host comes nothing or a slash that has to be there. Without it the name could go on. */
const REST = /^(?:\$?$|\\?\/(?![*?{])|\(\\?\/(?![*?{])[^|()]*\)\??\$?$)/;

/** Whether a pattern for a whole address only fits hosts of one owner. What is in doubt does not. */
export function fixed(pattern: string): boolean {
	const text = pattern
		.replace(/^\(\?i\)/, '')
		.replace(/^\^/, '')
		.replaceAll('(?:', '(');
	let depth = 0;
	for (const piece of split(text)) {
		if (piece === '(') depth++;
		else if (piece === ')') depth--;
		else if (piece === '|' && depth === 0) return false;
	}
	if (OWN.test(text)) return true;
	const start = WEB.exec(text)?.[0];
	if (!start) return false;
	const pieces = split(text.slice(start.length));
	const ends = (piece = '') => ['/', '\\/', ':', '$'].includes(piece);
	const end = pieces.findIndex(
		(piece, i) => ends(piece) || (piece === '(' && ends(pieces[i + 1])),
	);
	const host = end < 0 ? pieces : pieces.slice(0, end);
	const name = host.join('');
	return (
		host.every((piece) => NAME.test(piece) || named(piece)) &&
		host.filter((piece) => piece === '(').length ===
			host.filter((piece) => piece === ')').length &&
		(WHOLE.test(name) || (TAIL.test(name) && !shared(name))) &&
		REST.test(pieces.slice(host.length).join('').replace(PORT, ''))
	);
}
