import { ApiError } from 'corsair/http';

type Query = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;
export type Request = {
	method: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT';
	path: string;
	query?: Query;
	body?: object;
	file?: {
		purpose: string;
		filename: string;
		base64: string;
		external_file_id?: string;
	};
	empty?: boolean;
};
function retryAfter(response: Response) {
	const value = response.headers.get('retry-after');
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	credential: string,
	request: Request,
): Promise<unknown> {
	const { key, region } = JSON.parse(credential) as {
		key: string;
		region?: string;
	};
	const url = new URL(
		(region === 'eu'
			? 'https://api.cloud.eu.llamaindex.ai/api/'
			: 'https://api.cloud.llamaindex.ai/api/') + request.path,
	);
	const headers: Record<string, string> = {
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
	};
	for (const [name, value] of Object.entries(request.query ?? {})) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const { method } = request;
	let body: FormData | string | undefined;
	if (request.file) {
		const { purpose, filename, base64, external_file_id } = request.file;
		body = new FormData();
		body.set('purpose', purpose);
		body.set('file', new File([Buffer.from(base64, 'base64')], filename));
		if (external_file_id) body.set('external_file_id', external_file_id);
	} else if (request.body) {
		headers['Content-Type'] = 'application/json';
		body = JSON.stringify(request.body);
	}
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		});
	} catch {
		throw new Error(
			'LlamaCloud request failed. Check the current state before retrying.',
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => {});
		throw new ApiError(
			{ url: '/', method },
			{
				url: '/',
				status: response.status,
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'LlamaCloud request failed (' + response.status + ').',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (request.empty) {
		if (response.status !== 204)
			throw new Error('Unexpected LlamaCloud subscription response.');
		return undefined;
	}
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return (await response.json()) as unknown;
	} catch {
		throw new Error('Expected JSON from LlamaCloud.');
	}
}
