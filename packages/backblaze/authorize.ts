import { ApiError } from 'corsair/http';
import { z } from 'zod';

const reply = z.object({
	accountId: z.string().min(1),
	authorizationToken: z.string().regex(/^[!-~]+$/),
	apiInfo: z.object({
		storageApi: z.object({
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
		await response.body?.cancel().catch(() => undefined);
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
			'B2 authorization failed',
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
		downloadUrl: data.apiInfo.storageApi.downloadUrl,
		token: data.authorizationToken,
		apiUrl: data.apiInfo.storageApi.apiUrl,
		accountId: data.accountId,
	};
}
