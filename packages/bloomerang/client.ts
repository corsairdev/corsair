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
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, oauth } = JSON.parse(resolved);

	if (!oauth && financial.has(id))
		throw new Error(
			'Recording gifts requires OAuth. API keys can only read gifts. Register a Bloomerang app by email and request StandardEditFinancialData.',
		);
	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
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
	const url = new URL('https://api.bloomerang.co/v2' + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		for (const item of (route.pipes as readonly string[]).includes(k)
			? [list.join('|')]
			: list)
			if (item != null) url.searchParams.append(k, String(item));
	}
	const headers: Record<string, string> = {
		Accept: accept,
		...(oauth ? { Authorization: 'Bearer ' + key } : { 'X-API-KEY': key }),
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
				.then((s) => String(JSON.parse(s)?.ErrorCode ?? ''))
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
				'Bloomerang ' +
					id +
					' failed (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 || ['1', '112', '113'].includes(code ?? '')
						? warning
						: ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		const text = await read(res);
		if (!text && route.empty) return null;

		const data = JSON.parse(text);
		if (
			typeof data?.ErrorCode === 'number' &&
			data.ErrorCode > 0 &&
			typeof data.Message === 'string' &&
			data.Id == null
		) {
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Bloomerang ' +
					id +
					' error ' +
					data.ErrorCode +
					([1, 112, 113].includes(data.ErrorCode) ? warning : ''),
			);
		}
		// WalletItem.PaymentMethodToken is a saved processor credential. Wallet item IDs remain usable.
		if (
			id === 'walletItems.list' ||
			id === 'walletItems.get' ||
			id === 'walletItems.create'
		) {
			const items =
				id === 'walletItems.list' && Array.isArray(data?.Results)
					? data.Results
					: [data];
			for (const item of items)
				if (item && typeof item === 'object')
					Reflect.deleteProperty(item, 'PaymentMethodToken');
		}
		return data;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Bloomerang ' + id + ': ' + reason + '.' + warning);
	}
}

const financial = new Set<string>([
	'transactions.create',
	'transactions.update',
	'transactions.remove',
	'softCredits.create',
	'softCredits.update',
	'softCredits.remove',
	'refunds.create',
	'refunds.update',
	'refunds.remove',
]);
