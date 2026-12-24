import { ApiError, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

function accountRoot(value: string) {
	const invalid = new Error(
		'Use the Outseta address that ends in .outseta.com.',
	);
	if (/[\\@\x00-\x20]/.test(value.split(/[?#]/)[0] ?? '')) throw invalid;
	const raw = /^[a-z0-9-]+$/i.test(value) ? value + '.outseta.com' : value;
	let u: URL;
	try {
		u = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw invalid;
	}
	if (
		u.protocol !== 'https:' ||
		u.username ||
		u.password ||
		u.port ||
		!/^[a-z0-9][a-z0-9-]*\.outseta\.com$/.test(u.hostname)
	)
		throw invalid;
	return u.origin;
}
const hints: Record<string, string> = {
	ReadOnlyProperty: 'Your users can only read this custom property.',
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
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key, apiSecret, subdomain } = JSON.parse(saved) as {
		key: string;
		apiSecret: string;
		subdomain: string;
	};
	const base = accountRoot(subdomain);
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		if (k === 'filter') {
			for (const [property, x] of Object.entries(value))
				url.searchParams.append(property, String(x));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	// Custom properties sit beside Outseta's own fields in the body.
	const body =
		args.body === undefined
			? undefined
			: JSON.stringify(
					args.custom
						? { ...(args.custom as object), ...(args.body as object) }
						: args.body,
				);
	const file = 'file' in route ? route.file : undefined;
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Outseta ' + key + ':' + apiSecret;
		const headers = new Headers({
			Accept: file === 'pdf' ? 'application/pdf' : 'application/json',
			Authorization: authorization,
		});

		if (body !== undefined) headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: file === 'link' ? 'manual' : 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Stripe hosts its own PDFs, and Outseta answers with a redirect to one.
			if (file === 'link' && [301, 302, 303, 307].includes(res.status)) {
				const link = res.headers.get('location');
				if (!link || new URL(link).protocol !== 'https:') throw new Error();
				return { url: link };
			}
			if (file === 'pdf' && res.ok)
				return toFileOutput(
					await readBytes(res),
					res.headers.get('content-type') ?? 'application/pdf',
					{
						filename:
							/filename="?([^";]+)"?/i.exec(
								res.headers.get('content-disposition') ?? '',
							)?.[1] ?? 'invoice.pdf',
						includeContent: true,
						maxBytes: 25 * 1024 * 1024,
					},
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
					apiSecret,
					key + ':' + apiSecret,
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
					'Outseta ' +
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
			hidePaymentSecrets(data);
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Outseta accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Outseta ' +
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
type Failure = { ErrorCode?: string | null; PropertyName?: string | null };
// Outseta sends one validation error, or a list of them under EntityValidationErrors.
function errorInfo(data: unknown) {
	const v =
		data && typeof data === 'object'
			? (data as Failure & {
					EntityValidationErrors?: { ValidationErrors?: Failure[] }[];
				})
			: undefined;
	const e = v?.EntityValidationErrors?.[0]?.ValidationErrors?.[0] ?? v;
	return {
		failed: false,
		code: e?.ErrorCode,
		field: e?.PropertyName,
		status: 400,
	};
}
// Payment details are only useful with these left out: they let a browser finish a charge.
const paymentSecrets = [
	'PaymentClientSecret',
	'SetupIntentClientSecret',
	'PaymentToken',
	'OneTimeToken',
];
// Walks whatever Outseta sent, so nothing is assumed about its shape.
function hidePaymentSecrets(value: unknown, depth = 0) {
	if (!value || typeof value !== 'object' || depth > 12) return;
	if (Array.isArray(value)) {
		for (const v of value) hidePaymentSecrets(v, depth + 1);
		return;
	}
	for (const [k, v] of Object.entries(value)) {
		if (k === 'PaymentInformation' && v && typeof v === 'object')
			// Only these names are touched, whatever else the object holds.
			for (const secret of paymentSecrets)
				delete (v as Record<string, unknown>)[secret];
		hidePaymentSecrets(v, depth + 1);
	}
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
async function readBytes(response: Response) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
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
