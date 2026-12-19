import { ApiError } from 'corsair/http';

type Query = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;
export type Request = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	ifMatch?: string;
	path: string;
	query?: Query;
	body?: object;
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
	mutating: boolean,
): Promise<unknown> {
	const { key, accountId } = JSON.parse(credential) as {
		key: string;
		accountId: string;
	};
	const url = new URL('https://app.harness.io/gateway/' + request.path);
	url.searchParams.set(
		request.path === 'ti-service/api/v1/test-cases'
			? 'accountId'
			: 'accountIdentifier',
		accountId,
	);
	const headers: Record<string, string> = {
		'x-api-key': key,
		Accept: 'application/json',
	};
	if (request.ifMatch !== undefined) headers['If-Match'] = request.ifMatch;
	if (request.body) headers['Content-Type'] = 'application/json';
	for (const [name, value] of Object.entries(request.query ?? {})) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const { method } = request;
	const verification = mutating
		? ' Check the account before resubmitting.'
		: '';

	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body: request.body ? JSON.stringify(request.body) : undefined,
		});
	} catch {
		throw new Error('Harness request failed.' + verification);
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
			'Harness request failed (' +
				response.status +
				').' +
				(response.status >= 500 ? verification : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	if (
		request.path === 'ti-service/api/v1/test-cases' &&
		response.status === 204
	)
		return { status: 204 };
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return (await response.json()) as unknown;
	} catch {
		throw new Error('Expected JSON from Harness.' + verification);
	}
}
