import { HIDDEN, line as masked } from './shapes';

/**
 * Directives that set sizes, times, buffers and compression. Others can read files of the
 * server, open a host to everybody or change where it leads, so they are left to its own page.
 */
const ALLOWED = new Set([
	'chunked_transfer_encoding',
	'client_body_buffer_size',
	'client_body_timeout',
	'client_header_buffer_size',
	'client_header_timeout',
	'client_max_body_size',
	'gzip',
	'gzip_comp_level',
	'gzip_min_length',
	'gzip_proxied',
	'gzip_types',
	'gzip_vary',
	'keepalive_requests',
	'keepalive_timeout',
	'large_client_header_buffers',
	'proxy_buffer_size',
	'proxy_buffering',
	'proxy_buffers',
	'proxy_busy_buffers_size',
	'proxy_connect_timeout',
	'proxy_hide_header',
	'proxy_max_temp_file_size',
	'proxy_read_timeout',
	'proxy_request_buffering',
	'proxy_send_timeout',
	'proxy_ssl_server_name',
	'send_timeout',
	'server_tokens',
	'tcp_nodelay',
	'tcp_nopush',
]);

type Word = { text: string; quoted: boolean };

/** Splits directives into words, as nginx does: only a space, a tab or the end of a line stands between them. Gives undefined for what it cannot take apart. */
export function directives(text: string) {
	const found: Word[][] = [];
	let words: Word[] = [];
	const PART =
		/[ \t\r\n]+|#[^\n]*|(;)|([{}])|"((?:[^"\\]|\\[^])*)"|'((?:[^'\\]|\\[^])*)'|((?:[^ \t\r\n;{}"'#\\]|\\[^])(?:[^ \t\r\n;{}\\]|\\[^])*)/y;
	while (PART.lastIndex < text.length) {
		const part = PART.exec(text);
		if (!part) return undefined;
		const [, end, block, double, single, plain] = part;
		if (block) return undefined;
		if (end) {
			if (!words.length) return undefined;
			found.push(words);
			words = [];
			continue;
		}
		const quoted = double ?? single;
		const word = quoted ?? plain;
		if (word !== undefined)
			words.push({ text: word, quoted: quoted !== undefined });
		// nginx wants a space or an end after a quoted word.
		if (quoted !== undefined && !/[ \t\r\n;]/.test(text[PART.lastIndex] ?? ' '))
			return undefined;
	}
	return words.length ? undefined : found;
}

/** Why these directives cannot be saved. Gives undefined when they can. */
export function refused(text: string) {
	if (text.includes(HIDDEN))
		return `advanced_config still holds ${HIDDEN}. Give the real value there, or change it on the page of Nginx Proxy Manager`;
	// nginx takes them for letters, so what looks like a comment behind one is none.
	if (/[^\P{C}\n\r\t]|[^\P{Z} ]/u.test(text))
		return 'advanced_config holds a control character, or a space that is none for nginx, such as a no-break space. Write it with usual spaces';
	const found = directives(text);
	if (!found)
		return 'advanced_config has to be simple directives, each with ; at its end. Blocks with { } can be set on the page of Nginx Proxy Manager only';
	if (
		found.some(([first]) =>
			/^(?:add|proxy_set)_header$/.test(first?.text ?? ''),
		)
	)
		return 'add_header and proxy_set_header do nothing for a whole host, because nginx takes those of its locations in their place. Set them in a location, on the page of Nginx Proxy Manager';
	const other = found.find(
		([first]) => !first || first.quoted || !ALLOWED.has(first.text),
	)?.[0];
	if (other)
		return `the directive ${/^[a-z_]{1,40}$/.test(other.text) ? other.text : 'at one place'} cannot be set here. Set it on the page of Nginx Proxy Manager`;
	const empty = found.find(({ length }) => length < 2)?.[0];
	return empty ? `the directive ${empty.text} has no value` : undefined;
}

const NAMED =
	/pass|secret|token|key|auth|cookie|credential|session|signature|jwt/i;
/** A value that holds no secret: empty, or made of variables of nginx, with one usual word at most. */
function plain(value: string) {
	const words = value
		.split(/[\s:,;=/]+/)
		.filter((one) => !/^(?:\$\w+|\$\{\w+\})*$/.test(one));
	return (
		!words.length ||
		(words.length === 1 && /^(?:on|off|bearer|basic|https?)$/i.test(words[0]!))
	);
}

/** Cuts a text after each directive, start or end of a block, and comment. */
function* pieces(text: string) {
	let from = 0;
	let quote = '';
	for (let at = 0; at < text.length; at++) {
		const one = text[at] ?? '';
		// nginx takes a quote or a # for one only where a word starts.
		const starts = at === from || /[ \t\r\n;{}]/.test(text[at - 1] ?? '');
		if (one === '\\') at++;
		else if (quote) quote = one === quote ? '' : quote;
		else if (starts && (one === '"' || one === "'")) quote = one;
		else if (starts && one === '#') {
			yield text.slice(from, at);
			const end = text.indexOf('\n', at);
			from = at;
			at = end < 0 ? text.length : end;
			yield text.slice(from, at);
			from = at;
		} else if (/[;{}]/.test(one)) {
			yield text.slice(from, at + 1);
			from = at + 1;
		}
	}
	yield text.slice(from);
}

/** Such as: proxy_set_header Authorization "Bearer abc"; */
function hidden(piece: string) {
	const [, before = '', name = ''] =
		/^([\s#]*([^\s#]\S*)\s+)/.exec(piece) ?? [];
	// nginx takes "set" for set.
	if (
		!/^(["']?)(?:proxy_set_header|add_header|more_set_(?:input_)?headers|fastcgi_param|uwsgi_param|set|if)\1$/.test(
			name,
		)
	)
		return undefined;
	const rest = piece.slice(before.length);
	const key =
		/^\(?\s*["']?[^\s"':=;]+["']?:?\s*(?:!?[=~]\*?)?\s*/.exec(rest)?.[0] ?? '';
	if (!NAMED.test(key)) return undefined;
	const last = /[;{}]$/.exec(rest)?.[0] ?? '';
	const value = rest.slice(key.length, rest.length - last.length);
	const end = `${/^["']?if/.test(name) && value.trimEnd().endsWith(')') ? ')' : ''}${value.slice(value.trimEnd().length)}${last}`;
	return `${before}${key}${plain(value.trim().replace(/["')]/g, '')) ? value + last : HIDDEN + end}`;
}

/** Such as: location ~* "\.php$" { */
const LOCATION =
	/^\s*["']?location["']?\s+(?:(["']?)(=|~\*?|\^~)\1\s+)?("(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|[^ \t\r\n{]+)\s*\{$/;

/** The paths that have a location of their own in the directives. The access list of the host does not hold there. */
export function ownPaths(text: string) {
	return [...pieces(text)].flatMap((piece) => {
		const [, , first = '', word = ''] = LOCATION.exec(piece) ?? [];
		const text = word.replace(/^(["'])([^]*)\1$/, '$2');
		// Both can stand in one word, such as ~^/$
		const [, joined = '', rest = text] = first
			? []
			: (/^(=|~\*?|\^~)([^]*)$/.exec(text) ?? []);
		const [kind, path] = [first || joined, rest];
		// Nobody outside can ask for one with a name.
		if (!path || (!kind && path.startsWith('@'))) return [];
		return [
			{
				path: `${kind}${kind && ' '}${path}`,
				root: kind.startsWith('~') ? fits(path) : path === '/',
			},
		];
	});
}

/** Whether a regular expression can stand for /. One that JavaScript does not read as nginx does may. */
function fits(path: string) {
	const text = path
		// nginx takes this \ away first.
		.replace(/\\(["'\\])/g, '$1')
		// A sign behind a \ stands for itself. Of letters and numbers, only those that JavaScript knows are taken below.
		.replace(
			/\\([^A-Za-z0-9])/gu,
			(_, sign: string) => `\\u{${sign.codePointAt(0)?.toString(16)}}`,
		);
	try {
		// For nginx, a ] at the start of a set belongs to it.
		return /\[\^?\]/.test(text) || new RegExp(text, 'iu').test('/');
	} catch {
		return true;
	}
}

/** The directives of a host with the secrets in them hidden. */
export function shown(text: string) {
	let all = '';
	for (const piece of pieces(text))
		all += hidden(piece) ?? piece.split('\n').map(masked).join('\n');
	return all;
}
