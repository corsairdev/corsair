import { ApiError } from 'corsair/http';
import { z } from 'zod';

const reply = z.object({
	accountId: z.string().min(1),
	authorizationToken: z.string().regex(/^[!-~]+$/),
	apiInfo: z.object({
		storageApi: z.object({
			allowed: z
				.object({
					buckets: z
						.array(
							z.object({
								id: z.string().min(1),
								name: z.string().nullable().optional(),
							}),
						)
						.nullish(),
				})
				.optional(),
			downloadUrl: z
				.string()
				.regex(/^https:\/\/f[0-9]+\.backblazeb2\.com$/)
				.optional(),
			apiUrl: z.string().regex(/^https:\/\/api[0-9]+\.backblazeb2\.com$/),
		}),
	}),
});
export async function authorize(connection: string) {
	const { keyId, key }: { keyId: string; key: string } = JSON.parse(connection);
	if (!/^[a-zA-Z0-9_-]+$/.test(keyId) || !key)
		throw new Error('Invalid application key');
	const method = 'GET',
		url = 'b2_authorize_account';
	let response: Response;
	try {
		response = await fetch(
			'https://api.backblazeb2.com/b2api/v4/b2_authorize_account',
			{
				method,
				redirect: 'manual',
				credentials: 'omit',
				signal: AbortSignal.timeout(30000),
				headers: {
					Authorization:
						'Basic ' + Buffer.from(keyId + ':' + key).toString('base64'),
				},
			},
		);
	} catch {
		throw new Error('B2 authorization unavailable');
	}
	if (!response.ok) {
		const code = await errorCode(response);
		const retry = response.headers.get('retry-after');
		throw new ApiError(
			{ method, url },
			{
				url,
				ok: false,
				status: response.status,
				statusText: 'Authorization failed',
				body: undefined,
			},
			'B2 authorization failed (' + response.status + ')' + code,
			{
				retryAfter:
					retry && /^\d+$/.test(retry) ? Number(retry) * 1000 : undefined,
			},
		);
	}
	const parsed = reply.safeParse(await response.json().catch(() => null));
	if (!parsed.success) throw new Error('Invalid B2 authorization response');
	const data = parsed.data;
	return {
		...(data.apiInfo.storageApi.allowed?.buckets
			? { buckets: data.apiInfo.storageApi.allowed.buckets }
			: {}),
		downloadUrl: data.apiInfo.storageApi.downloadUrl,
		token: data.authorizationToken,
		apiUrl: data.apiInfo.storageApi.apiUrl,
		accountId: data.accountId,
	};
}

// B2 error messages can contain request data. Only expose the machine code.
export async function errorCode(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	try {
		let text = '';
		const decoder = new TextDecoder();
		while (true) {
			const part = await reader.read();
			if (part.done) break;
			if (text.length + part.value.length > 8192) {
				await reader.cancel();
				return '';
			}
			text += decoder.decode(part.value, { stream: true });
		}
		// The provider JSON has not been checked against its schema yet.
		const data: unknown = JSON.parse(text);
		return data &&
			typeof data === 'object' &&
			'code' in data &&
			typeof data.code === 'string' &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(data.code)
			? ' ' + data.code
			: '';
	} catch {
		return '';
	} finally {
		reader.releaseLock();
	}
}
