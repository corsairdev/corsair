import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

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

// The domain is part of the credential. Only Bitrix24 Cloud portal hosts may receive it.
export function portal(value: string, webhook = false) {
	const fail = () =>
		new Error(
			webhook
				? 'Enter the full Bitrix24 inbound webhook URL.'
				: 'Enter your Bitrix24 Cloud portal address.',
		);
	if (!value || /[^!-~]|\\/.test(value)) throw fail();
	let url: URL;
	try {
		url = new URL(value.includes('://') ? value : 'https://' + value);
	} catch {
		throw fail();
	}
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		!/^[a-z0-9][a-z0-9-]*\.bitrix24\.(?:com|eu|de|fr|it|es|pl|in|uk|ru|ua|by|kz|vn|cn|jp|com\.br|com\.tr|mx|co|ca|ae|sa|id)$/.test(
			url.hostname,
		)
	)
		throw fail();
	if (!webhook) return { origin: url.origin, path: '' };
	const m =
		/^\/rest\/(?:api\/)?([1-9]\d*)\/([A-Za-z0-9_-]+)\/(?:[\w.]+)?$/.exec(
			url.pathname.endsWith('/') ? url.pathname : url.pathname + '/',
		) ??
		/^\/rest\/(?:api\/)?([1-9]\d*)\/([A-Za-z0-9_-]+)\/[\w.]+$/.exec(
			url.pathname,
		);
	if (!m) throw fail();
	return { origin: url.origin, path: m[1] + '/' + m[2] + '/' };
}

// Download links include temporary credentials. Only Drive object records have these fields.
function driveRecord(value: unknown) {
	if (value && typeof value === 'object') {
		Reflect.deleteProperty(value, 'DOWNLOAD_URL');
		Reflect.deleteProperty(value, 'DETAIL_URL_WITH_TOKEN');
	}
}

// The endpoint schema validates each request before dispatch and each result on return.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { origin, path, token } = JSON.parse(resolved);
	const route = routes[id];
	const { entity, idempotencyKey, ...fields } = args;
	const method = route.method.replace('[type]', String(entity));
	const url = origin + '/rest/' + (route.v3 ? 'api/' : '') + path + method;
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'Content-Type': 'application/json',
	};
	if (typeof idempotencyKey === 'string')
		headers['Idempotency-Key'] = idempotencyKey;
	if (route.defaults && !fields.select)
		fields.select =
			entity === 'contact' ||
			entity === 'contractorcontact' ||
			entity === 'documentcontact'
				? ['id', 'name', 'lastName']
				: ['id', 'title'];
	if (token) fields.auth = token;
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	try {
		const res = await fetch(url, {
			method: 'POST',
			headers,
			body: JSON.stringify(fields),
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		const text = await read(res).catch((e: Error) => {
			if (res.ok) throw e;
			return '';
		});
		let data;
		try {
			data = JSON.parse(text);
		} catch {
			if (res.ok) throw new Error();
		}
		if (!res.ok || data?.error) {
			const raw = data?.error?.code ?? data?.error;
			const code =
				typeof raw === 'string' &&
				/^[a-zA-Z0-9_.:-]{1,96}$/.test(raw) &&
				raw !== token &&
				!path.split('/').includes(raw)
					? raw
					: '';
			const status = /^(expired_token|invalid_token|NO_AUTH_FOUND)$/i.test(code)
				? 401
				: code === 'QUERY_LIMIT_EXCEEDED'
					? 429
					: res.ok
						? 400
						: res.status;
			const ambiguous =
				status >= 500 ||
				status === 408 ||
				/INTERNAL|TIMEOUT|UNAVAILABLE|UNKNOWN_ERROR/.test(code);
			const reason =
				status === 401
					? 'Check your sign-in.'
					: status === 403
						? 'Check the required scope and user permissions.'
						: status === 429
							? 'Request limit reached.'
							: ambiguous
								? 'The server could not confirm the result.'
								: 'Bitrix24 refused the request.';
			throw new ApiError(
				{ method: 'POST', url: id },
				{
					status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Bitrix24 ' +
					id +
					' (' +
					status +
					(code ? ' ' + code : '') +
					'). ' +
					reason +
					(ambiguous ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		if (method.startsWith('disk.')) {
			if (Array.isArray(data?.result)) data.result.forEach(driveRecord);
			else driveRecord(data?.result);
		}
		return data;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error(
			'Bitrix24 ' +
				id +
				': ' +
				(e instanceof Error && e.message === 'Response too large'
					? e.message
					: 'Request failed or response unreadable') +
				'.' +
				warning,
		);
	}
}
