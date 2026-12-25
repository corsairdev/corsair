import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

const hints: Record<string, string> = {
	unauthenticated:
		'Check the access token. Tokens of a workspace can be blocked by its admins.',
	read_only_credential_route_not_allowed:
		'This token is read-only. Create one with Full access.',
	rate_limited: 'The limit counts for the whole workspace.',
};
type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) => {
		const value = encodeURIComponent(String(args[field]));
		// Base44 wants the slashes of a nested function as they are.
		return field === 'function_name' ? value.replaceAll('%2F', '/') : value;
	});
	const { key } = JSON.parse(saved) as { key: string };
	const base = 'https://app.base44.com';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name =
			('rename' in route && (route.rename as Record<string, string>)[k]) || k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	if ('fromRead' in route)
		args = { ...args, body: fitRead(args.body, route.fromRead) };
	let body: string | FormData | undefined =
		args.body === undefined
			? undefined
			: JSON.stringify(
					'preset' in route
						? { ...(args.body as object), ...route.preset }
						: args.body,
				);
	if ('upload' in route) {
		const { file, ...fields } = args.body as { file: FileInput } & Record<
			string,
			// The value is JSON whose fields differ per operation or account, so no stricter type fits.
			unknown
		>;
		const form = new FormData();
		for (const [name, value] of Object.entries(fields))
			if (value != null) form.set(name, String(value));
		form.set(
			'file',
			(await resolveFileInput(file, { maxBytes: MAX_FILE, httpsOnly: true }))
				.file,
		);
		body = form;
	}
	// A command may run for as long as the caller allows, and its reply needs a moment more.
	const wanted =
		id === 'code.runCommand'
			? Number((args.body as { timeout_ms?: number }).timeout_ms ?? 0)
			: 0;
	const deadline = Math.max(300000, wanted + 30000);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});
		if ('retry' in route && args.idempotencyKey)
			headers.set('Idempotency-Key', String(args.idempotencyKey));
		if ('file' in route) headers.set('Accept', '*/*');
		if (typeof body === 'string')
			headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(deadline),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			if ('file' in route && res.ok)
				return toFileOutput(
					await readFile(res, route.file === 'application/zip' ? 'PK' : ''),
					res.headers.get('content-type') ?? route.file,
					{ filename: filename(res), includeContent: true, maxBytes: MAX_FILE },
				);
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim() ? parseJson(text) : undefined;
			// Some replies hold an error field that is not about the request: an app names its own fields, and a video job can fail.
			const info =
				res.ok && 'ownError' in route
					? { failed: false, code: undefined, field: undefined, status: 400 }
					: errorInfo(data);

			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [key, authorization, authorization.split(' ').at(-1)];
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
					'Base44 ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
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
			hideSecrets(id, data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Base44 accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Base44 ' +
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
// Base44 sends {error:{code,message}}, and older routes {error_type,message}. The message can quote the caller.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object' && !Array.isArray(data)
			? (data as {
					error?:
						| {
								code?: string;
								message?: string;
								details?: { errors?: { loc?: (string | number)[] }[] } | null;
						  }
						| string
						| null;
					error_type?: string;
					extra_data?: { reason?: string } | null;
				})
			: undefined;
	const e =
		v?.error &&
		typeof v.error === 'object' &&
		typeof v.error.message === 'string'
			? v.error
			: undefined;
	return {
		failed: Boolean(e?.code) || typeof v?.error_type === 'string',
		code: v?.extra_data?.reason ?? e?.code,
		field: e?.details?.errors?.[0]?.loc?.join('.'),
		status: 400,
	};
}
// Names of secrets are useful, their values are not. These are the fields Base44 itself puts them in.
function hideSecrets(id: string, data: unknown) {
	if (!data || typeof data !== 'object') return;
	// Whoever opens this link takes over the Stripe test account. payments.installStripe returns it once.
	if (id === 'apps.getPreviewUrl')
		Reflect.deleteProperty(data, 'preview_token');
	if (id === 'payments.getStripeStatus')
		Reflect.deleteProperty(data, 'sandbox_claim_url');
	if (id === 'sso.get' || id === 'sso.update') {
		for (const part of [data, ...Object.values(data)])
			if (part && typeof part === 'object')
				Reflect.deleteProperty(part, 'client_secret');
	}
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
