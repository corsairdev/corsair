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

function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid server URL');
	}
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		!url.hostname ||
		(url.protocol !== 'https:' &&
			!(
				url.protocol === 'http:' &&
				['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
			))
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(?:app\/(?:accounts|profile|login)|api\/v[12])(?:\/.*)?$/, '')
	);
}

import { resolveFileInput, toFileOutput } from 'corsair/http';

// Jbuilder serializes agent, user, contact inbox and channel secrets on administrator reads.
// Only follow Chatwoot relationship fields, never custom attributes or message content.
function clean(id: string, data: unknown) {
	// The selected operation validates this dynamic value at runtime.
	function record(x: unknown, depth: number) {
		if (!x || typeof x !== 'object' || depth > 14) return;
		if (Array.isArray(x)) {
			for (const child of x) record(child, depth + 1);
			return;
		}
		// The selected operation validates this dynamic value at runtime.
		const item = x as Record<string, unknown>;
		for (const k of [
			'access_token',
			'pubsub_token',
			'hmac_identifier',
			'hmac_token',
			'auth_token',
			'smtp_password',
			'imap_password',
			'callback_auth_password',
			'secret',
			'bot_token',
			'line_channel_token',
			'line_channel_secret',
		])
			Reflect.deleteProperty(item, k);
		if (item.provider_config && typeof item.provider_config === 'object') {
			for (const k of [
				'api_key',
				'api_secret',
				'webhook_verify_token',
				'app_secret',
				'access_token',
				'client_secret',
				'auth_token',
				'token',
				'business_management_token',
			])
				Reflect.deleteProperty(item.provider_config, k);
		}
		for (const k of [
			'payload',
			'data',
			'webhooks',
			'webhook',
			'inbox',
			'inboxes',
			'contact',
			'contact_inboxes',
			'agent_bot',
			'messages',
			'sender',
			'user',
			'assignee',
			'meta',
			'conversation',
			'agent',
			'agents',
			'members',
			'hooks',
			'integration',
			'account',
			'contacts',
		])
			record(item[k], depth + 1);
	}
	record(data, 0);
	return data;
}

// Transport input has already passed the operation-specific schema.
export function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
) {
	return transport(resolved, id, args, false);
}
// Only the subscription contract can consume a webhook signing secret.
export function subscriptionRequest(
	resolved: string,
	id: 'webhooks.list' | 'webhooks.create',
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
) {
	return transport(resolved, id, args, true);
}
async function transport(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	internal: boolean,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, baseUrl } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	Reflect.deleteProperty(fields, 'attachments');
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
	const url = new URL(server(baseUrl) + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		for (const item of (route.csv as readonly string[]).includes(k)
			? [list.join(',')]
			: list)
			if (item != null)
				url.searchParams.append(
					Array.isArray(v) &&
						['labels', 'types', 'inbox_ids', 'label_ids'].includes(k)
						? k + '[]'
						: k,
					String(item),
				);
	}
	const headers: Record<string, string> = {
		Accept: accept,
		Authorization: 'Bearer ' + key,
	};
	let payload: RequestInit['body'] | undefined;
	if (body !== undefined) {
		headers['Content-Type'] = contentType;
		payload = JSON.stringify(wrap ? { [wrap]: body } : body);
	}
	if (args.attachments && Array.isArray(args.attachments)) {
		if (
			body &&
			typeof body === 'object' &&
			Reflect.get(body, 'template_params') != null
		)
			throw new Error('Use template_params without attachments.');
		const form = new FormData();
		for (const [k, v] of Object.entries(body as object))
			if (v != null)
				form.append(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
		for (const f of args.attachments)
			form.append(
				'attachments[]',
				(await resolveFileInput(f, { maxBytes: 40 * 1024 * 1024 })).file,
			);
		Reflect.deleteProperty(headers, 'Content-Type');
		payload = form;
		url.searchParams.delete('attachments');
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
				.then((s) => JSON.parse(s)?.code)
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
				'Chatwoot ' +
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
		if (accept === 'text/csv')
			return toFileOutput(Buffer.from(text), 'text/csv', {
				filename: 'report.csv',
			});
		return internal ? JSON.parse(text) : clean(id, JSON.parse(text));
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Chatwoot ' + id + ': ' + reason + '.' + warning);
	}
}
