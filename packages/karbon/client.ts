import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

const base = 'https://api.karbonhq.com';
const hints: Record<string, string> = {
	'4020':
		'Someone changed this record at the same time. Read it again and repeat the change.',
	'4021':
		'The API application needs permission from Karbon to use Private or Hidden.',
};
type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const data = await sendRaw(saved, id, args);
	hideWebhookSecrets(id, data);
	return data;
}
// Webhook setup compares whole addresses, so it needs the reply before anything is masked.
export async function sendRaw(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const target = route.path.replace(/\{([\w-]+)\}/g, (part, field: string) => {
		// In (Name='...') a quote inside the value is written twice.
		const quoted = route.path.includes("'" + part + "'");
		return encodeURIComponent(
			quoted ? String(args[field]).replaceAll("'", "''") : String(args[field]),
		);
	});
	const { key, accessKey } = JSON.parse(saved) as {
		key: string;
		accessKey: string;
	};
	const file = 'file' in route ? route.file : undefined;
	const url =
		file === 'link'
			? fileAddress(String(args.DownloadUrl))
			: new URL(base + target);
	if (args.nextLink) {
		// The link carries its own filter and position, and it has to be for this same list.
		let next: URL;
		try {
			next = new URL(String(args.nextLink));
		} catch {
			throw new Error('Invalid Karbon ' + id + ' input at nextLink');
		}
		if (
			next.origin !== base ||
			next.pathname.toLowerCase() !== url.pathname.toLowerCase()
		)
			throw new Error('Invalid Karbon ' + id + ' input at nextLink');
		url.search = next.search;
	}
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name =
			('rename' in route && (route.rename as Record<string, string>)[k]) || k;
		if (k === 'expand') {
			url.searchParams.set(name, [value].flat().join(','));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read'
			? ''
			: id === 'connectedFolders.connect'
				? ' Check the outcome before retrying: connectedFolders.get shows which folder is connected.'
				: ' Check the outcome before retrying.';
	if ('fromRead' in route)
		args = { ...args, body: fitRead(args.body, route.fromRead) };
	let body: string | FormData | undefined =
		args.body === undefined ? undefined : JSON.stringify(args.body);
	if (file === 'upload') {
		const upload = await resolveFileInput(args.file as FileInput, {
			maxBytes: MAX_FILE,
			httpsOnly: true,
		});
		const form = new FormData();
		form.set(
			{
				Contact: 'contact_keys',
				Organization: 'organization_keys',
				ClientGroup: 'client_group_keys',
				WorkItem: 'workitem_keys',
			}[String(args.EntityType)] ?? '',
			String(args.EntityKey),
		);
		if (args.FolderPath) form.set('folder_path', String(args.FolderPath));
		form.set('file', upload.file);
		body = form;
	}
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});
		headers.set('AccessKey', accessKey);
		if (typeof body === 'string')
			headers.set('Content-Type', 'application/json');
		if (file === 'follow' || file === 'link') headers.set('Accept', '*/*');
		try {
			let res = await fetch(url, {
				method,
				headers,
				body,
				redirect: file === 'follow' ? 'manual' : 'error',
				signal: AbortSignal.timeout(file ? 300000 : 60000),
			});
			// Karbon answers with the address of the file, which wants the same keys.
			if (file === 'follow' && [301, 302, 303, 307, 308].includes(res.status))
				res = await fetch(fileAddress(res.headers.get('location') ?? ''), {
					headers,
					redirect: 'error',
					signal: AbortSignal.timeout(300000),
				});
			accepted = res.ok && route.riskLevel !== 'read';
			if ((file === 'follow' || file === 'link') && res.ok)
				return toFileOutput(
					await readFile(res),
					res.headers.get('content-type'),
					{ filename: filename(res), includeContent: true, maxBytes: MAX_FILE },
				);
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [
					key,
					authorization,
					authorization.split(' ').at(-1),
					accessKey,
				];
				// Error bodies vary: a code can be text, a number or missing.
				const word = (value: unknown) => {
					const text = String(value ?? '');
					return /^[A-Za-z0-9_.:[\]-]{1,96}$/.test(text) &&
						!secrets.includes(text)
						? text
						: '';
				};
				const code = word(info.code);
				const field = word(info.field);
				const detail = [code, field && 'field ' + field]
					.filter(Boolean)
					.join(', ');
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							402: 'payment required',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							413: 'request too large',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'Karbon ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 ||
						status === 408 ||
						id === 'connectedFolders.connect'
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			if ('location' in route && (data !== undefined || !text.trim()))
				return {
					EstimateSummaryKey:
						/\/EstimateSummaries\/([^/?]+)/i.exec(
							res.headers.get('odata-entityid') ?? '',
						)?.[1] ?? null,
				};
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();
			if ('noReply' in route) {
				// Any other JSON means it worked, because the vendor documents no reply here.
				const said =
					data && typeof data === 'object'
						? (data as {
								error?: object | string | boolean;
								errors?: object;
								success?: boolean;
							})
						: {};
				if (
					said.error ||
					said.success === false ||
					(Array.isArray(said.errors) && said.errors.length)
				) {
					accepted = false;
					throw new Error();
				}
				return null;
			}
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Karbon accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Karbon ' +
					id +
					(e instanceof Error && e.message === 'Response too large'
						? ' response too large.'
						: ' request failed or response unreadable.') +
					warning,
			);
		}
	};
	return run();
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}
// Karbon sends a code with details that name the field. Its gateway sends only a status and a sentence.
function errorInfo(data: unknown) {
	const e =
		data && typeof data === 'object'
			? (
					data as {
						error?: {
							code?: string | number;
							details?: { target?: string }[];
						} | null;
					}
				).error
			: undefined;
	return {
		failed: Boolean(e),
		code: e?.code,
		field: e?.details?.[0]?.target,
		status: 400,
	};
}
// An address can carry a password or a token, which nobody needs to read back.
export const HIDDEN = '***';
function maskAddress(value: string) {
	try {
		const url = new URL(value);
		if (url.password) url.password = HIDDEN;
		// Anyone who has a hook address such as /hooks/catch/123/abc can post to it, so the path is hidden as well.
		// Looked at as it was saved: read as an address, "/key/.." turns into "/".
		if (!/^[a-z][a-z0-9+.-]*:\/\/[^/\\?#]+\/?(?:[?#]|$)/i.test(value))
			url.pathname = '/' + HIDDEN;
		for (const name of new Set(url.searchParams.keys()))
			url.searchParams.set(name, HIDDEN);
		return url.href === new URL(value).href ? value : url.href;
	} catch {
		return value;
	}
}
// The vendor's JSON before a schema has read it, so its type is not known yet.
function hideWebhookSecrets(id: string, data: unknown) {
	if (
		!id.startsWith('webhookSubscriptions.') ||
		!data ||
		typeof data !== 'object'
	)
		return;
	const hook = data as { TargetUrl?: string; SigningKey?: string | null };
	Reflect.deleteProperty(hook, 'SigningKey');
	if (typeof hook.TargetUrl === 'string')
		hook.TargetUrl = maskAddress(hook.TargetUrl);
}
// Karbon's own links, whole or without the host. The keys go to no other address.
function fileAddress(value: string) {
	let url: URL;
	try {
		url = new URL(value, base);
	} catch {
		throw new Error('That is not a Karbon file link.');
	}
	if (
		url.origin !== base ||
		!/^\/v3\/files$/i.test(url.pathname) ||
		!url.searchParams.get('token')
	)
		throw new Error('That is not a Karbon file link.');
	return url;
}
function filename(res: Response) {
	const header = res.headers.get('content-disposition') ?? '';
	const encoded = /filename\*=(?:UTF-8'')?([^;]+)/i.exec(header)?.[1];
	try {
		if (encoded) return decodeURIComponent(encoded.replaceAll('"', ''));
	} catch {}
	return /filename="?([^";]+)"?/i.exec(header)?.[1];
}
// A real file comes with a name. An empty or HTML answer without one is an error page, not the file that was asked for.
async function readFile(res: Response, start = '') {
	const bytes = await readBytes(res);
	const text = bytes.subarray(0, 200).toString('latin1');
	const page =
		/^text\/html/i.test(res.headers.get('content-type') ?? '') ||
		/^\s*<(?:!doctype html|html)/i.test(text);
	if (
		((!bytes.length || page) && (start || !filename(res))) ||
		(start && !text.startsWith(start))
	)
		throw new Error('Not a file');
	return bytes;
}

// How a record from a read has to change before it is sent back. 1 leaves a field out, =name saves it under the name
// the change uses, a type turns text such as "7" into it, and * is for any name. A list applies to each entry.
type Rules = { readonly [name: string]: 1 | string | Rules };
// Any JSON can sit in a record, so the values stay unknown until a rule names their type.
function fitRead(value: unknown, rules: Rules): unknown {
	if (Array.isArray(value)) return value.map((entry) => fitRead(entry, rules));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, part]): [string, unknown][] => {
			const rule = rules[name] ?? rules['*'];
			if (rule === undefined) return [[name, part]];
			if (rule === 1) return [];
			if (typeof rule === 'object') return [[name, fitRead(part, rule)]];
			if (rule.startsWith('='))
				return rule.slice(1) in value ? [] : [[rule.slice(1), part]];
			return [
				[
					name,
					rule === 'number' && typeof part === 'string'
						? Number(part)
						: rule === 'boolean' && typeof part === 'string'
							? part === 'true'
							: rule === 'string' && typeof part === 'number'
								? String(part)
								: part,
				],
			];
		}),
	);
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

const MAX_FILE = 100 * 1024 * 1024;
async function read(response: Response) {
	return (await readBytes(response, 25 * 1024 * 1024)).toString('utf8');
}
async function readBytes(response: Response, limit = MAX_FILE) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
