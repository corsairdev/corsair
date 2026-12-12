import { setTimeout as wait } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const regionSchema = z.string().regex(/^[a-z]{2}(?:-[a-z0-9]+)+-\d+$/);
const credentialSchema = z.tuple([regionSchema, z.string().min(1)]);
const envelope = z.object({
	// The operation validates its data; provider diagnostics are deliberately opaque.
	data: z.record(z.string(), z.unknown()).nullish(),
	errors: z.array(z.unknown()).optional(),
});
const API_URL = 'https://www.api.faceup.com/graphql';

export async function storedKey(get: () => Promise<string | null | undefined>) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no DEK found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

function faceupError(status: number, message: string, delay?: number) {
	return new ApiError(
		{ method: 'POST', url: '/graphql' },
		{ url: '/graphql', ok: false, status, statusText: '', body: undefined },
		message,
		{ retryAfter: delay },
	);
}

export async function callFaceup(
	key: string,
	operation: 'publicStatistics' | 'syncEmployees',
	query: string,
	// The operation validates its GraphQL variables before transport.
	variables?: { input: object },
) {
	let credentials: z.infer<typeof credentialSchema>;
	try {
		credentials = credentialSchema.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid FaceUp connection');
	}
	const [region, token] = credentials;
	const request = {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			Authorization: token,
			'Content-Type': 'application/json',
			'X-Region': region,
		},
		body: JSON.stringify({ query, variables }),
		redirect: 'error' as const,
	};
	let response: Response;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(API_URL, {
				...request,
				signal: AbortSignal.timeout(
					operation === 'syncEmployees' ? 90_000 : 20_000,
				),
			});
		} catch {
			throw new Error('Could not reach FaceUp');
		}
		const delay = retryAfter(response);
		if (response.status === 429 && attempt < 2 && (delay ?? 1_000) <= 15_000) {
			await response.body?.cancel().catch(() => undefined);
			await wait(delay ?? 1_000 * 2 ** attempt);
			continue;
		}
		if (!response.ok)
			throw faceupError(
				response.status,
				`FaceUp HTTP ${response.status}`,
				delay,
			);
		break;
	}

	// GraphQL errors may contain API keys or employee fields. Use a fixed diagnostic.
	const payload = envelope.safeParse(
		await response.json().catch(() => undefined),
	);
	if (
		!payload.success ||
		payload.data.errors?.length ||
		payload.data.data?.[operation] == null
	) {
		throw faceupError(response.status, `FaceUp did not confirm ${operation}`);
	}
	return { result: payload.data.data[operation], token };
}
