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

// Before validation a row may be any JSON value. Only a row's own Entry
// metadata holds role and document links. Nested sections use custom names.
function omitWorkflowLinks(row: unknown) {
	if (!row || typeof row !== 'object' || !('Entry' in row)) return;
	const metadata = row.Entry;
	if (!metadata || typeof metadata !== 'object') return;
	for (const name of Object.keys(metadata)) {
		if (/(?:Link$|^Document\d+$)/i.test(name))
			Reflect.deleteProperty(metadata, name);
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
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
		const isImport = /\/import-(entries|status)(?:\/|$)/.test(path);
		// Entry fields and nested sections have customer-defined names. Only
		// strip credential-like names in provider metadata, never in form data.
		const entryData =
			/^forms\/[^/]+\/entries(?:\/[^/]+)?$|^odata\/.*\/Entries(?:\(\d+\))?$/.test(
				path,
			);
		const schemaData = /^forms\/[^/]+\/schema$/.test(path);
		const isFile = path === 'files' || /\/(files|documents)\//.test(path);
		// A JSON reviver sees arbitrary values before the endpoint validates them.
		const data: unknown = JSON.parse(text, (field, value: unknown) => {
			if (
				(!entryData &&
					!schemaData &&
					/^(access_token|authorization|api_key|refresh_token)$/i.test(
						field,
					)) ||
				(isImport && /^(ImportLink|ErrorMessage)$/i.test(field))
			)
				return undefined;
			if (value && typeof value === 'object' && !Array.isArray(value)) {
				if (
					isFile &&
					(field === '' ||
						(Object.hasOwn(value, 'Id') &&
							Object.hasOwn(value, 'Name') &&
							(Object.hasOwn(value, 'Size') ||
								Object.hasOwn(value, 'ContentType'))))
				)
					Reflect.deleteProperty(value, 'File');
			}
			if (typeof value === 'string') {
				if (
					(((!entryData && !schemaData) ||
						/^(?:access_token|authorization|api_key|refresh_token)$/i.test(
							field,
						)) &&
						/^(?:bearer|basic)\s+\S+$/i.test(value)) ||
					value === key ||
					(key.length >= 8 && value.includes(key))
				)
					return undefined;
				if (
					/^https?:\/\//i.test(value) &&
					/[?&](access_token|token|key|sig|signature)=/i.test(value)
				)
					return undefined;
			}
			return value;
		});
		if (path.startsWith('odata/') && path.endsWith('/Entries')) {
			if (
				data &&
				typeof data === 'object' &&
				'value' in data &&
				Array.isArray(data.value)
			)
				data.value.forEach(omitWorkflowLinks);
		} else if (
			/^forms\/[^/]+\/entries(?:\/[^/]+)?$|\/Entries\(\d+\)$/.test(path)
		) {
			omitWorkflowLinks(data);
		}
		return data;
	} catch {
		throw new Error(
			'Invalid Cognito Forms response. Check the current state before retrying.',
		);
	}
}
