import { ApiError } from 'corsair/http';

type Query = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;
export type Request = {
	method: 'DELETE' | 'GET' | 'PATCH' | 'POST';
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
): Promise<unknown> {
	const { key, workspaceId, region } = JSON.parse(credential) as {
		key: string;
		workspaceId?: string;
		region?: string;
	};
	const prefix =
		region && ['eu', 'aws', 'azure', 'apac'].includes(region)
			? region + '.'
			: '';
	const url = new URL(
		'https://' + prefix + 'api.smith.langchain.com/api/' + request.path,
	);
	const headers: Record<string, string> = {
		'X-Api-Key': key,
		Accept: 'application/json',
	};
	if (workspaceId) headers['X-Tenant-Id'] = workspaceId;
	if (request.body) headers['Content-Type'] = 'application/json';
	for (const [name, value] of Object.entries(request.query ?? {})) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const { method } = request;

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
		throw new Error(
			'LangSmith request failed. Check the current state before retrying.',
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
			'LangSmith request failed (' + response.status + ').',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (method === 'DELETE') {
		if (response.status !== 204)
			throw new Error('Unexpected LangSmith deletion response.');
		return { status: response.status };
	}
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return (await response.json()) as unknown;
	} catch {
		throw new Error('Expected JSON from LangSmith.');
	}
}
