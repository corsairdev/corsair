import { setTimeout as wait } from 'node:timers/promises';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Echo } from './privacy';
import { asRecord, scrubText } from './privacy';

export const environmentSchema = z.enum(['production', 'sandbox']);
export type PaycorEnvironment = z.infer<typeof environmentSchema>;

const HOSTS = {
	production: 'https://apis.paycor.com',
	sandbox: 'https://apis-sandbox.paycor.com',
} satisfies Record<PaycorEnvironment, string>;
const keySchema = z.tuple([
	environmentSchema,
	z.string().min(1),
	z.string().min(1),
]);
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive().optional(),
	refresh_token: z.string().min(1).optional(),
});

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const delay = /^\d+$/.test(header)
		? Number(header) * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

export async function send(url: URL, init: RequestInit, retrySafe: boolean) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url.toString(), {
				...init,
				redirect: 'error',
				signal: AbortSignal.timeout(20_000),
			});
		} catch {
			if (!retrySafe || attempt >= 2) throw new Error('Could not reach Paycor');
			await wait(250 * 2 ** attempt);
			continue;
		}
		const advisory =
			response.status === 429 && !response.headers.has('Retry-After')
				? asRecord(await readBody(response.clone()).catch(() => undefined))
						.message
				: undefined;
		const seconds =
			typeof advisory === 'string'
				? /try again in (\d+) seconds/i.exec(advisory)?.[1]
				: undefined;
		const delay =
			retryAfter(response) ??
			(seconds === undefined ? 250 * 2 ** attempt : Number(seconds) * 1_000);
		const retryable =
			response.status === 429 || (retrySafe && response.status >= 500);
		if (!retryable || attempt >= 2 || delay > 15_000) return response;
		await response.body?.cancel().catch(() => undefined);
		await wait(delay);
	}
}

export async function readBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.length) return undefined;
	try {
		return JSON.parse(text) as unknown;
	} catch {
		return text;
	}
}

function string(value: unknown) {
	return typeof value === 'string' &&
		value.trim().length &&
		!value.trimStart().startsWith('<')
		? value.trim()
		: undefined;
}

function diagnostics(value: unknown, echoes: readonly Echo[]): string[] {
	if (Array.isArray(value))
		return value.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes));
	const info = asRecord(value);
	const message =
		string(
			info.ErrorMessage ??
				info.errorMessage ??
				info.message ??
				info.error_description ??
				info.title ??
				info.detail,
		) ?? string(value);
	const code = string(
		info.ErrorCode ?? info.errorCode ?? info.code ?? info.error,
	);
	const field = string(info.field ?? info.path);
	const options = Array.isArray(info.options)
		? info.options.slice(0, 5).flatMap((option) => {
				const { code, description } = asRecord(option);
				return [string(code), string(description)].filter(Boolean).join(' ');
			})
		: [];
	const source = Object.entries(asRecord(info.source))
		.slice(0, 5)
		.flatMap(([field, issue]) =>
			typeof issue === 'string' ? [`${field}: ${issue}`] : [],
		);
	const context = string(info.correlationId);
	const detail =
		info.title && info.detail && info.title !== info.detail
			? string(info.detail)
			: undefined;
	const text = [
		field,
		code,
		message,
		detail,
		options.join(', '),
		source.join('; '),
		context && `correlation ID ${context}`,
	]
		.filter(Boolean)
		.join(': ');
	const nested = info.errors;
	return [
		...(text ? [scrubText(text, echoes)] : []),
		...(Array.isArray(nested)
			? nested.slice(0, 5).flatMap((entry) => diagnostics(entry, echoes))
			: []),
	];
}

export function providerError(
	method: ApiRequestOptions['method'],
	route: string,
	response: Response,
	body: unknown,
	echoes: readonly Echo[],
) {
	const reasons = diagnostics(body, echoes);
	const detail = reasons.join(' | ').slice(0, 600);
	return new ApiError(
		{ method, url: route },
		{
			url: route,
			ok: false,
			status: response.status,
			statusText: '',
			body: reasons.length ? { reasons } : undefined,
		},
		`Paycor HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
		{ retryAfter: retryAfter(response) },
	);
}

type Credentials = {
	clientId: string;
	clientSecret: string;
	subscriptionKey: string;
	refreshToken: string;
	environment: PaycorEnvironment;
};

type Token = { token: string; expiresAt: number; refreshToken: string };

async function refresh(credentials: Credentials): Promise<Token> {
	const { clientId, clientSecret, environment, subscriptionKey, refreshToken } =
		credentials;
	const path = '/v1/authenticationsupport/retrieveAccessTokenWithRefreshToken';
	const response = await send(
		new URL(path, HOSTS[environment]),
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				'Ocp-Apim-Subscription-Key': subscriptionKey,
			},
			body: JSON.stringify({
				client_id: clientId,
				client_secret: clientSecret,
				refresh_token: refreshToken,
			}),
		},
		false,
	);
	const data = await readBody(response);
	if (!response.ok)
		throw providerError('POST', path, response, data, [
			{ text: clientId, exact: false },
			{ text: clientSecret, exact: false },
			{ text: subscriptionKey, exact: false },
			{ text: refreshToken, exact: false },
		]);
	const parsed = tokenSchema.safeParse(data);
	if (!parsed.success)
		throw new Error('Paycor refresh response lacks access_token');
	return {
		token: parsed.data.access_token,
		expiresAt: Date.now() + (parsed.data.expires_in ?? 600) * 1_000,
		refreshToken: parsed.data.refresh_token ?? refreshToken,
	};
}

export function createTokenResolver() {
	const requests = new Map<
		string,
		{ credentials: Credentials; pending: Promise<Token> }
	>();
	return async (
		tenant: string,
		credentials: Credentials,
		storeRefresh: (token: string) => Promise<void>,
	) => {
		const current = requests.get(tenant);
		let refreshToken = credentials.refreshToken;
		if (
			current &&
			current.credentials.clientId === credentials.clientId &&
			current.credentials.clientSecret === credentials.clientSecret &&
			current.credentials.subscriptionKey === credentials.subscriptionKey &&
			current.credentials.environment === credentials.environment
		) {
			const active = await current.pending;
			if (
				current.credentials.refreshToken === refreshToken ||
				active.refreshToken === refreshToken
			) {
				if (active.expiresAt > Date.now() + 30_000) return active.token;
				refreshToken = active.refreshToken;
				const newer = requests.get(tenant);
				if (
					newer &&
					newer !== current &&
					newer.credentials.refreshToken === refreshToken
				) {
					return (await newer.pending).token;
				}
			}
		}
		const pending = refresh({ ...credentials, refreshToken }).then(
			async (token) => {
				if (token.refreshToken !== refreshToken)
					await storeRefresh(token.refreshToken);
				return token;
			},
		);
		requests.delete(tenant);
		requests.set(tenant, { credentials, pending });
		if (requests.size > 256) {
			const oldest = requests.keys().next().value;
			if (oldest !== undefined) requests.delete(oldest);
		}
		try {
			return (await pending).token;
		} catch (error) {
			if (requests.get(tenant)?.pending === pending) requests.delete(tenant);
			throw error;
		}
	};
}

export function apiCredentials(key: string) {
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		parsed = undefined;
	}
	const result = keySchema.safeParse(parsed);
	if (!result.success)
		throw new Error(
			'Paycor requires an application subscription key and OAuth credentials',
		);
	const [environment, token, subscriptionKey] = result.data;
	return {
		base: HOSTS[environment],
		token,
		credentials: [subscriptionKey],
		headers: {
			Authorization: `Bearer ${token}`,
			'Ocp-Apim-Subscription-Key': subscriptionKey,
		},
	};
}

export async function storedKey(get: () => Promise<string | null | undefined>) {
	try {
		return await get();
	} catch (error) {
		if (
			error instanceof Error &&
			/(?:missing|not found|not configured|not set)/i.test(error.message)
		)
			return undefined;
		throw error;
	}
}
