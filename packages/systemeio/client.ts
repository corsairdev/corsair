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

// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
) {
	const { key } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType } = route;
	const fields = { ...args };

	const body = fields.body;
	Reflect.deleteProperty(fields, 'body');
	const target = path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const v = fields[field];
		Reflect.deleteProperty(fields, field);
		if (
			(typeof v !== 'number' && typeof v !== 'string') ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v))
		)
			throw new Error('Invalid path field ' + field);
		return encodeURIComponent(String(v));
	});
	const url = new URL('https://api.systeme.io' + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		for (const item of (route.csv as readonly string[]).includes(k)
			? [list.join(',')]
			: list)
			if (item != null) url.searchParams.append(k, String(item));
	}
	const headers: Record<string, string> = {
		Accept: accept,
		'X-API-Key': key,
	};
	if (contentType) headers['Content-Type'] = contentType;
	const payload = body === undefined ? undefined : JSON.stringify(body);
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let accepted = false;
	try {
		const res = await fetch(url, {
			method,
			headers,
			body: payload,
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		if (!res.ok) {
			const code = await read(res)
				.then((s) => readCode(JSON.parse(s)))
				.catch(() => undefined);
			const suffix =
				typeof code === 'string' &&
				/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
				code !== key
					? ' ' + code
					: '';
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Systemeio ' +
					id +
					' ' +
					reason(res.status) +
					' (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		accepted = route.riskLevel !== 'read';
		const text = await read(res);
		if (!text.trim() && route.empty) return null;
		const result = JSON.parse(text);
		// A reply that should say nothing can still name an error.
		if (route.empty && (result?.error || result?.violations?.length))
			throw new ApiError(
				{ method, url: id },
				{
					status: 422,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Systemeio ' + id + ' ' + reason(422) + ' (422)',
			);
		if (id.startsWith('webhooks.')) {
			for (const row of id === 'webhooks.list' ? result.items : [result]) {
				if (!row || typeof row !== 'object') continue;
				Reflect.deleteProperty(row, 'secret');
				if (typeof row.url === 'string') {
					try {
						const url = new URL(row.url);
						if (url.password) {
							url.password = '***';
							row.url = url.href;
						}
					} catch {
						Reflect.deleteProperty(row, 'url');
					}
				}
			}
		}
		if (id.startsWith('rules.') || id.startsWith('workflowSteps.')) {
			for (const row of Array.isArray(result?.items)
				? result.items
				: [result]) {
				for (const setting of id.startsWith('rules.')
					? (row?.actions ?? []).map(
							(action: { details?: object }) => action.details,
						)
					: [row?.payload]) {
					if (typeof setting?.webhookUrl === 'string') {
						try {
							const url = new URL(setting.webhookUrl);
							if (url.password) {
								url.password = '***';
								setting.webhookUrl = url.href;
							}
						} catch {
							Reflect.deleteProperty(setting, 'webhookUrl');
						}
					}
				}
			}
		}
		return result;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		// The status said yes, so the change is made even if its reply is cut off or no JSON.
		if (accepted)
			throw new Error(
				'Systemeio ' +
					id +
					": the service accepted the change, but its reply couldn't be read." +
					warning,
			);
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Systemeio ' + id + ': ' + reason + '.' + warning);
	}
}

function readCode(
	data: {
		code?: string;
		error?: { code?: string };
		violations?: { code?: string }[];
	} | null,
) {
	return data?.code ?? data?.error?.code ?? data?.violations?.[0]?.code;
}
function reason(status: number) {
	switch (status) {
		case 400:
		case 422:
			return 'rejected the request fields';
		case 401:
			return 'could not authenticate the account';
		case 403:
			return 'denied access';
		case 404:
			return 'could not find the resource';
		case 409:
			return 'conflicts with the current state';
		case 412:
			return 'requires a different resource state';
		case 429:
			return 'rate limit reached';
		default:
			return status >= 500 ? 'service unavailable' : 'request refused';
	}
}
