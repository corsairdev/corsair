import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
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

import { server } from './server';
// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, baseUrl, oauth } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	const upload = id.endsWith('Attachments.upload')
		? await resolveFileInput(FileInputSchema.parse(fields.file), {
				maxBytes: 100 * 1024 * 1024,
			})
		: undefined;
	Reflect.deleteProperty(fields, 'file');
	const body = upload
		? {
				name: upload.filename,
				size: upload.bytes.length,
				type: upload.contentType,
			}
		: fields.body;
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
			if (item != null) url.searchParams.append(k, String(item));
	}
	const headers: Record<string, string> = {
		Accept: accept,
		...(oauth ? { Authorization: 'Bearer ' + key } : { 'X-Api-Key': key }),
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
				.then((s) =>
					(() => {
						const body = JSON.parse(s);
						const parts = [body.code];
						if (Array.isArray(body.errors))
							for (const e of body.errors) {
								if (
									typeof e?.field === 'string' &&
									/^[a-zA-Z][a-zA-Z0-9_.]{0,42}$/.test(e.field)
								)
									parts.push(e.field);
								if (typeof e?.code === 'string') parts.push(e.code);
							}
						return parts.slice(0, 5).join(':');
					})(),
				)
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
				'Plane ' +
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

		const result = JSON.parse(text);
		if (upload) {
			const asset = result?.asset_id;
			if (typeof asset !== 'string' || !/^[-a-zA-Z0-9]+$/.test(asset))
				throw new Error();
			const store = new URL(result.upload_data.url);
			if (
				store.username ||
				store.password ||
				(store.origin !== url.origin &&
					!(
						store.protocol === 'https:' &&
						/\.s3(?:[.-][a-z0-9-]+)?\.amazonaws\.com$/.test(store.hostname)
					))
			)
				throw new Error();
			const form = new FormData();
			for (const [name, value] of Object.entries(result.upload_data.fields)) {
				if (typeof value !== 'string') throw new Error();
				form.append(name, value);
			}
			form.append('file', upload.file);
			// Storage receives the form grant, never the Plane credential.
			const stored = await fetch(store, {
				method: 'POST',
				body: form,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			if (!stored.ok) throw uploadFailure(id, 'storage', 'POST', stored);
			const confirm = new URL(url);
			confirm.search = '';
			confirm.pathname += asset + '/';
			const done = await fetch(confirm, {
				method: 'PATCH',
				headers,
				body: JSON.stringify({ is_uploaded: true }),
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			if (!done.ok) throw uploadFailure(id, 'confirmation', 'PATCH', done);
			const ack = await read(done);
			return ack ? JSON.parse(ack) : { id: asset, is_uploaded: true };
		}
		if (
			id.startsWith('workspaceWorkflows.') ||
			id.startsWith('workflows.') ||
			id.startsWith('workspaceWorkflowTransitions.') ||
			id.startsWith('workflowTransitions.')
		) {
			// Traverse Plane's workflow model only, leaving customer properties intact.
			const queue = [result];
			while (queue.length) {
				const v = queue.pop();
				if (!v || typeof v !== 'object') continue;
				if (Array.isArray(v)) {
					for (const item of v) queue.push(item);
					continue;
				}
				if (v.config && typeof v.config === 'object') {
					Reflect.deleteProperty(v.config, 'secret');
					if (Array.isArray(v.config.headers))
						for (const header of v.config.headers)
							if (header?.is_secret) Reflect.deleteProperty(header, 'value');
				}
				for (const field of [
					'data',
					'states',
					'transitions',
					'post_rules',
					'pre_rules',
				])
					if (Object.hasOwn(v, field)) queue.push(v[field]);
			}
		}
		return result;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Plane ' + id + ': ' + reason + '.' + warning);
	}
}

// A signed storage URL and its response body may both contain credentials.
// Keep the operation ID for the risk-based retry policy, never the signed URL.
function uploadFailure(
	id: keyof typeof routes,
	stage: 'storage' | 'confirmation',
	method: 'POST' | 'PATCH',
	response: Response,
) {
	void response.body?.cancel().catch(() => undefined);
	return new ApiError(
		{ method, url: id },
		{
			status: response.status,
			ok: false,
			statusText: 'Upload failed',
			url: id,
			body: undefined,
		},
		'Plane ' +
			id +
			' ' +
			stage +
			' failed (' +
			response.status +
			'). Check the attachment before retrying.',
		{ retryAfter: retryAfter(response) },
	);
}
