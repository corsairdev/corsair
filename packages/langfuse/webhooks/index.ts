import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { LangfuseContext } from '..';

const signatureHeader = 'X-Langfuse-Signature';
const payloadSchema = z.looseObject({
	id: z.string().min(1),
	type: z.literal('prompt-version'),
	apiVersion: z.literal('v1'),
	action: z.string().min(1),
	prompt: z.looseObject({ projectId: z.string().min(1) }),
});

function parseBody(body: unknown) {
	try {
		return payloadSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
	} catch {
		return payloadSchema.safeParse(undefined);
	}
}

function verify(header: string, raw: string, secret: string) {
	const match = /^t=(\d+),\s*v1=([0-9a-f]{64})$/i.exec(header);
	if (!match?.[1] || !match[2] || !secret) return false;
	const digest = createHmac('sha256', secret)
		.update(`${match[1]}.${raw}`)
		.digest();
	return timingSafeEqual(digest, Buffer.from(match[2], 'hex'));
}

export function matchLangfuseWebhook(request: RawWebhookRequest) {
	return Boolean(
		getHeader(request.headers, signatureHeader) &&
			parseBody(request.body).success,
	);
}

export function matchLangfuseTenantWebhook(request: RawWebhookRequest) {
	const parsed = parseBody(request.body);
	return parsed.success
		? { linkType: 'project_id', externalId: parsed.data.prompt.projectId }
		: null;
}

const changed: CorsairWebhook<
	LangfuseContext,
	unknown,
	z.output<typeof payloadSchema>
> = {
	match: ({ body }) => parseBody(body).success,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, signatureHeader);
		const rawBody =
			request.rawBody ??
			(typeof request.payload === 'string' ? request.payload : undefined);
		if (
			!request.hubVerified &&
			(!signature ||
				rawBody === undefined ||
				!verify(signature, rawBody, ctx.key))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Langfuse webhook signature',
			};
		}
		const parsed = parseBody(rawBody ?? request.payload);
		return parsed.success
			? { success: true, data: parsed.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Langfuse prompt event',
				};
	},
};

export const langfuseWebhooks = { promptVersions: { changed } } as const;
export const langfuseWebhookSchemas = {
	'promptVersions.changed': {
		payload: payloadSchema,
		response: payloadSchema,
		description: 'Langfuse prompt version notification.',
	},
};
