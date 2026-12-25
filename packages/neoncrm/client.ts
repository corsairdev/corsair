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

// Only follow Neon CRM account and payment relationships. Custom fields and search rows are customer data.
function clean(id: string, raw: unknown) {
	// The selected operation validates this dynamic value at runtime.
	function walk(value: unknown, depth: number) {
		if (!value || typeof value !== 'object' || depth > 16) return;
		if (Array.isArray(value)) {
			for (const item of value) walk(item, depth + 1);
			return;
		}
		// The selected operation validates this dynamic value at runtime.
		const item = value as Record<string, unknown>;
		if (id.startsWith('webhooks.')) {
			if (typeof item.url === 'string') {
				try {
					const url = new URL(item.url);
					if (url.password) {
						url.password = '***';
						item.url = url.toString();
					}
				} catch {
					Reflect.deleteProperty(item, 'url');
				}
			}
			Reflect.deleteProperty(item, 'httpBasic');
			Reflect.deleteProperty(item, 'customParameters');
		}
		for (const [k, field] of [
			['creditCardOnline', 'token'],
			['ach', 'token'],
			['login', 'password'],
		] as const) {
			const v = item[k];
			if (v && typeof v === 'object') Reflect.deleteProperty(v, field);
		}
		for (const k of [
			'individualAccount',
			'companyAccount',
			'webhooks',
			'donations',
			'orders',
			'payment',
			'payments',
			'pledgePayments',
			'memberships',
			'eventRegistrations',
			'recurringDonations',
			'autoRenewal',
			'installments',
			'pledges',
		])
			walk(item[k], depth + 1);
	}
	if (!id.startsWith('customObject')) walk(raw, 0);
	return raw;
}

// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, orgId, trial } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	const body = fields.body;
	if (id.startsWith('webhooks.') && body && typeof body === 'object') {
		const address = Reflect.get(body, 'url');
		if (typeof address === 'string' && new URL(address).password === '***')
			throw new Error('Supply the actual webhook password before saving.');
	}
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
	const url = new URL(
		(trial ? 'https://trial.neoncrm.com/v2' : 'https://api.neoncrm.com/v2') +
			target,
	);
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
		Authorization: 'Basic ' + Buffer.from(orgId + ':' + key).toString('base64'),
		'NEON-API-VERSION': '2.12',
	};
	let payload: RequestInit['body'] | undefined;
	if (body !== undefined) {
		headers['Content-Type'] = contentType;
		payload = JSON.stringify(wrap ? { [wrap]: body } : body);
	}

	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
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
				.then((s) => String(JSON.parse(s)?.[0]?.code ?? ''))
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
				'Neon CRM ' +
					id +
					' failed (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		const text = await read(res);
		if (!text && route.empty) return null;
		return clean(id, JSON.parse(text));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Neon CRM ' + id + ': ' + reason + '.' + warning);
	}
}
