import { ApiError } from 'corsair/http';
export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function retryAfter(response: Response): number | undefined {
	const value = response.headers.get('Retry-After');
	if (!value) return undefined;
	const seconds = Number(value);
	const ms = Number.isFinite(seconds)
		? seconds * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

export type RequestSpec = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	path: string;
	fields: object;
	receipt?: 202 | 204;
};
// The response shape depends on the operation. Its output schema validates the decoded value.
export async function send(
	key: string,
	{ method, path, fields, receipt }: RequestSpec,
): Promise<unknown> {
	const url = new URL('https://api.hackmd.io' + path);
	const read = method === 'GET';
	if (read)
		for (const [name, value] of Object.entries(fields))
			if (value !== undefined) url.searchParams.set(name, String(value));
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Authorization: 'Bearer ' + key,
				'Content-Type': 'application/json',
				Accept: 'application/json',
			},
			redirect: 'error',
			signal: AbortSignal.timeout(30000),
			body:
				read || !Object.keys(fields).length
					? undefined
					: JSON.stringify(fields),
		});
	} catch {
		throw new Error(
			read
				? 'Hackmd request failed'
				: 'Hackmd request failed. Check the result before retrying.',
		);
	}
	if (!response.ok) {
		// Never include provider text, query values or customer identifiers in an error.
		const route = 'https://api.hackmd.io';
		void response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ url: route, method },
			{
				url: route,
				status: response.status,
				statusText: 'Request failed',
				body: undefined,
				ok: false,
			},
			'Hackmd request failed (' + response.status + ')',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (receipt) {
		if (
			response.status === receipt &&
			(await response.text().catch(() => null)) === ''
		)
			return { status: receipt };
		return undefined;
	}
	try {
		return await response.json();
	} catch {
		return undefined;
	}
}
