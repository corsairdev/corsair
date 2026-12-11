import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { OrdinalContext } from '../index';
import { maskOrdinalOutput } from '../privacy';

const envelope = z.looseObject({
	type: z.string(),
	data: z.record(z.string(), z.unknown()),
	createdAt: z.iso.datetime({ offset: true }),
});
const workspace = z.object({ workspace: z.object({ id: z.uuid() }) });
const signingConfig = z.object({
	workspaceId: z.uuid(),
	secrets: z.array(z.string()).max(100),
});

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function matchOrdinal(request: RawWebhookRequest) {
	return Boolean(header(request.headers, 'webhook-signature'));
}

function workspaceId(data: unknown) {
	const entries = z.record(z.string(), z.unknown()).safeParse(data);
	if (!entries.success) return;
	const ids = new Set<string>();
	for (const item of Object.values(entries.data)) {
		const parsed = workspace.safeParse(item);
		if (parsed.success) ids.add(parsed.data.workspace.id);
	}
	if (ids.size === 1) return [...ids][0];
}

export function matchOrdinalTenant(request: RawWebhookRequest) {
	const id = workspaceId(readBodyRecord(request)?.data);
	return id ? { linkType: 'workspace_id', externalId: id } : null;
}

// Ordinal signs the Standard Webhooks v1 message using the raw body.
export function verifyOrdinal(
	request: WebhookRequest,
	secrets: readonly string[],
	now = Date.now(),
) {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!signatures ||
		signatures.length > 2048 ||
		request.rawBody === undefined ||
		Math.abs(now / 1000 - Number(timestamp)) > 300
	)
		return false;
	const candidates = signatures
		.split(/\s+/)
		.filter((value) => /^v1,[A-Za-z0-9+/]{43}=$/.test(value))
		.map((value) => Buffer.from(value.slice(3), 'base64'));
	const signed = `${id}.${timestamp}.${request.rawBody}`;
	return secrets.some((secret) => {
		if (!/^whsec_[A-Za-z0-9+/_-]+={0,2}$/.test(secret)) return false;
		const key = Buffer.from(secret.slice(6), 'base64');
		if (!key.length) return false;
		const expected = createHmac('sha256', key).update(signed).digest();
		return candidates.some((candidate) => timingSafeEqual(expected, candidate));
	});
}

export function parseJson(value: string | null | undefined): unknown {
	if (!value) return undefined;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

export function event<T extends string, K extends string, S extends z.ZodType>(
	topic: T,
	field: K,
	payload: S,
) {
	const schema = envelope.extend({
		type: z.literal(topic),
		data: z.looseObject({ [field]: payload } as Record<K, S>),
	});
	const webhook: CorsairWebhook<
		OrdinalContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => readBodyRecord(request)?.type === topic,
		handler: async (ctx, request) => {
			const checked = envelope.safeParse(request.payload);
			if (!checked.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Ordinal webhook payload',
				};
			if (!request.hubVerified) {
				const config = signingConfig.safeParse(parseJson(ctx.key));
				if (
					!config.success ||
					config.data.workspaceId !== workspaceId(checked.data.data) ||
					!verifyOrdinal(request, config.data.secrets)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Ordinal webhook signature or workspace',
					};
				}
			}
			const parsed = schema.safeParse(
				maskOrdinalOutput(checked.data, [], true),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Ordinal webhook event data',
				};
			return { success: true, data: parsed.data };
		},
	};
	return { schema, webhook };
}
