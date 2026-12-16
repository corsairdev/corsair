import { AuthMissingError } from 'corsair/core';

/** The Text (LiveChat) API host; each API's version path is part of every route. */
export const LIVE_CHAT_API_BASE = 'https://api.livechatinc.com';

export type LiveChatCallContext = {
	/** `<account id>:<personal access token>`, joined by the key builder, or an OAuth access token. */
	key: string;
};

/**
 * The base URL and headers of a call. A personal access token goes as HTTP
 * Basic with the account ID as the username (docs: authentication/
 * personal-access-tokens); an OAuth access token (`<region>:<token>`, such as
 * `us-south1:MQra...`) goes as a Bearer token.
 */
export async function liveChatTarget(ctx: LiveChatCallContext): Promise<{
	base: string;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('livechat', 'api_key');
	const [kind, value] = ctx.key.startsWith('pat:')
		? (['basic', ctx.key.slice(4)] as const)
		: (['bearer', ctx.key] as const);
	if (kind === 'basic') {
		const split = value.indexOf(':');
		if (split <= 0) throw new AuthMissingError('livechat', 'api_key');
		const token = value.slice(split + 1);
		return {
			base: LIVE_CHAT_API_BASE,
			headers: {
				Authorization: `Basic ${Buffer.from(value).toString('base64')}`,
			},
			secrets: [token, Buffer.from(value).toString('base64')],
		};
	}
	return {
		base: LIVE_CHAT_API_BASE,
		headers: { Authorization: `Bearer ${value}` },
		secrets: [value],
	};
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Text's error body: `{ error: { type, message } }` (`authentication`,
 * `validation`, `not_found`, `too_many_requests`, ...). The reason is the
 * message, then the type (Y10, Y51).
 */
// `unknown` because the body is untrusted provider JSON.
export function liveChatVendorReason(body: unknown): string | undefined {
	if (!isRecord(body) || !isRecord(body.error)) return undefined;
	const message =
		typeof body.error.message === 'string' && body.error.message.trim()
			? body.error.message.trim()
			: undefined;
	const type =
		typeof body.error.type === 'string' ? body.error.type : undefined;
	if (!message && !type) return undefined;
	return message && type ? `${message} (${type})` : (message ?? type);
}

/** Text documents no rate-limit headers; a Retry-After, when sent, is read by the client. */
export function liveChatRetryAfterMs(_headers: Headers): number | undefined {
	return undefined;
}
