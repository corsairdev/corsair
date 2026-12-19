import { ApiError } from 'corsair/http';

export type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	path: string;
	query?: Record<string, boolean | string | undefined>;
	body?: object;
	upload?: {
		file: { base64: string; filename: string; contentType?: string };
		fields?: Record<string, string | undefined>;
	};
};

function multipart({ file, fields }: NonNullable<Request['upload']>) {
	const data = new FormData();
	data.set(
		'File',
		new Blob([new Uint8Array(Buffer.from(file.base64, 'base64'))], {
			type: file.contentType ?? 'application/octet-stream',
		}),
		file.filename,
	);
	for (const [k, v] of Object.entries(fields ?? {}))
		if (v !== undefined) data.set(k, v);
	return data;
}
function retryAfter(response: Response) {
	const value = response.headers.get('retry-after');
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(
	key: string,
	{ path, method, query, body, upload }: Request,
): Promise<unknown> {
	const url = new URL('https://www.cognitoforms.com/api/' + path);
	for (const [k, v] of Object.entries(query ?? {}))
		if (v !== undefined) url.searchParams.set(k, String(v));
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: 'Bearer ' + key,
	};
	if (body) headers['Content-Type'] = 'application/json';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body: upload
				? multipart(upload)
				: body
					? JSON.stringify(body)
					: undefined,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error(
			'Cognito Forms request failed. Check the current state before retrying.',
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => {});
		throw new ApiError(
			{ method, url: '/' },
			{
				status: response.status,
				url: '/',
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Cognito Forms HTTP ' + response.status,
			{ retryAfter: retryAfter(response) },
		);
	}
	if (method === 'DELETE' && response.status === 204) return null;
	try {
		const text = await response.text();
		if (method === 'DELETE') throw new Error();
		// Entry metadata and download responses can include links granting access.
		return JSON.parse(text, (field, value: unknown) => {
			if (
				/^(access_token|authorization|api_key|refresh_token|ImportLink|ErrorMessage)$/i.test(
					field,
				)
			)
				return undefined;
			if (typeof value === 'string') {
				if (value === key || (key.length >= 8 && value.includes(key)))
					return undefined;
				if (
					/^https?:\/\//i.test(value) &&
					(/[?&](access_token|token|key|sig|signature)=/i.test(value) ||
						/^(file|document\d+|.*Link)$/i.test(field))
				)
					return undefined;
			}
			return value;
		});
	} catch {
		throw new Error(
			'Invalid Cognito Forms response. Check the current state before retrying.',
		);
	}
}
