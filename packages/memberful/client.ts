import { ApiError } from 'corsair/http';
import { documents, fixed, roots } from './endpoints/documents';
import { routes } from './endpoints/routes';

type Id = keyof typeof routes;
function accountRoot(value: string) {
	const invalid = new Error(
		'Use the Memberful address that ends in .memberful.com.',
	);
	if (/[\\@\x00-\x20]/.test(value.split(/[?#]/)[0] ?? '')) throw invalid;
	const raw = /^[a-z0-9-]+$/i.test(value) ? value + '.memberful.com' : value;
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
		!/^[a-z0-9][a-z0-9-]*\.memberful\.com$/.test(u.hostname) ||
		u.hostname === 'www.memberful.com'
	)
		throw invalid;
	return u.origin;
}
// Memberful answers errors with HTTP 200 and a sentence instead of a code. The sentence can
// quote what the caller sent, so only its kind is passed on.
function reasonFor(message: string) {
	if (/authentication token|unauthori[sz]ed|not authenticated/i.test(message))
		return {
			status: 401,
			reason: 'authentication failed',
			code: 'invalid_authentication_token',
		};
	if (/permission|not allowed|forbidden/i.test(message))
		return {
			status: 403,
			reason: 'permission denied',
			code: 'permission_denied',
		};
	if (/not found|couldn't find|does not exist(?! on type)/i.test(message))
		return { status: 404, reason: 'resource not found', code: 'not_found' };
	if (/taken|already/i.test(message))
		return {
			status: 409,
			reason: 'refused because the value is already in use',
			code: 'already_taken',
		};
	if (
		/doesn't (exist|accept)|does not exist on type|missing required|invalid|was provided|can't be blank/i.test(
			message,
		)
	)
		return { status: 400, reason: 'invalid request', code: 'invalid_request' };
	return {
		status: 422,
		reason: 'refused by Memberful',
		code: 'request_refused',
	};
}
// Each route validates its own input before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const { key, account } = JSON.parse(saved) as {
		key: string;
		account: string;
	};
	const url = accountRoot(account) + '/api/graphql';
	const warning =
		routes[id].riskLevel === 'read'
			? ''
			: ' Check the outcome before retrying.';
	// Inputs and fixed values of any operation, already checked by its schema.
	const variables: Record<string, unknown> = { ...args, ...fixed[id] };
	// The JSON scalars take encoded text.
	for (const k of ['metadata', 'trackingParams'])
		if (variables[k] != null) variables[k] = JSON.stringify(variables[k]);
	let accepted = false;
	try {
		const res = await fetch(url, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				Authorization: 'Bearer ' + key,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ query: documents[id], variables }),
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		const text = await read(res).catch((error) => {
			if (res.ok) throw error;
			return '';
		});
		// data holds whatever the operation selects, and its own schema reads it later.
		const body = parseJson(text) as
			| {
					data?: Record<string, unknown> | null;
					errors?: { message?: string }[];
			  }
			| undefined;
		const failure =
			Array.isArray(body?.errors) && body.errors.length
				? reasonFor(String(body.errors[0]?.message ?? ''))
				: undefined;
		if (!res.ok || failure) {
			const status = res.ok ? failure!.status : res.status;
			const reason = res.ok
				? failure!.reason
				: ((
						{
							400: 'invalid request',
							401: 'authentication failed',
							403: 'permission denied',
							404: 'account not found, check the account address',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused'));
			// Data beside an error means part of a change may have gone through.
			const unsure =
				status >= 500 || status === 408 || body?.data?.[roots[id]] != null;
			throw new ApiError(
				{ method: 'POST', url: id },
				{ status, ok: false, statusText: reason, url: id, body: undefined },
				'Memberful ' +
					id +
					' ' +
					reason +
					' ' +
					status +
					(failure ? ' (' + failure.code + ')' : '') +
					(unsure && warning ? '.' + warning.slice(0, -1) : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		accepted = routes[id].riskLevel !== 'read';
		if (!body?.data || !(roots[id] in body.data)) throw new Error();
		return body.data[roots[id]];
	} catch (e) {
		if (e instanceof ApiError) throw e;
		if (accepted)
			throw new Error(
				'Memberful accepted ' +
					id +
					", but its reply couldn't be read." +
					warning,
			);
		throw new Error(
			'Memberful ' +
				id +
				(e instanceof Error && e.message === 'Response too large'
					? ' response too large.'
					: ' request failed or response unreadable.') +
				warning,
		);
	}
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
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
	if (!response.body) return '';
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
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}
