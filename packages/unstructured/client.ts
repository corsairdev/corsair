import { ApiError } from 'corsair/http';

type Query = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;
export type Request = {
	method: 'DELETE' | 'GET' | 'POST';
	path: string;
	query?: Query;
	waitSeconds?: number;
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	form?: Record<string, unknown>;
	json?: object;
	binary?: boolean;
	empty?: 202 | 204;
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
	const url = new URL(
		'https://transform.unstructured.io/api/v2/' + request.path,
	);
	const headers: Record<string, string> = {
		'unstructured-api-key': credential,
		Accept: request.binary ? 'application/octet-stream' : 'application/json',
	};
	for (const [name, value] of Object.entries(request.query ?? {})) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const { method } = request;
	let body: FormData | string | undefined;
	if (request.waitSeconds !== undefined)
		headers.Prefer = 'wait=' + request.waitSeconds;
	if (request.json) {
		headers['Content-Type'] = 'application/json';
		body = JSON.stringify(request.json);
	}
	if (request.form) {
		body = new FormData();
		for (const [key, value] of Object.entries(request.form)) {
			if (value === undefined) continue;
			if (value instanceof File) body.append(key, value);
			else
				body.append(
					key,
					typeof value === 'string' ? value : JSON.stringify(value),
				);
		}
	}
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000 + (request.waitSeconds ?? 0) * 1000),
			body,
		});
	} catch {
		throw new Error(
			'Unstructured request failed. Check the current state before retrying.',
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
			'Unstructured request failed (' + response.status + ').',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (request.empty) {
		if (response.status !== request.empty)
			throw new Error('Unexpected deletion status from Unstructured.');
		await response.body?.cancel().catch(() => {});
		return { status: response.status };
	}
	if (request.binary) {
		try {
			return {
				base64: Buffer.from(await response.arrayBuffer()).toString('base64'),
				contentType: response.headers.get('content-type'),
			};
		} catch {
			throw new Error('Could not read the uploaded document.');
		}
	}
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return (await response.json()) as unknown;
	} catch {
		throw new Error('Expected JSON from Unstructured.');
	}
}
