import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { TransloaditContext } from '../index';

const form = z.object({
	transloadit: z.string(),
	signature: z.string().optional(),
});
const event = z.looseObject({
	assembly_id: z.string().nullish(),
	account_id: z.union([z.string(), z.number()]).nullish(),
	ok: z.string().nullish(),
	error: z.string().nullish(),
});
type Event = z.output<typeof event>;

function verify(
	raw: string,
	supplied: string | undefined,
	configuration: string,
) {
	if (!supplied || !/^[a-f0-9]{40}$/.test(supplied)) return false;
	let secrets: string[];
	try {
		secrets = z.array(z.string().min(1)).parse(JSON.parse(configuration));
	} catch {
		return false;
	}
	const received = Buffer.from(supplied, 'hex');
	// Transloadit signs the exact form JSON with HMAC-SHA1.
	// https://transloadit.com/docs/api/webhooks/#signature-verification
	return secrets.some((secret) =>
		timingSafeEqual(received, createHmac('sha1', secret).update(raw).digest()),
	);
}

export function matchTransloaditWebhook(request: RawWebhookRequest) {
	return Boolean(form.safeParse(request.body).data?.signature);
}
export function matchTransloaditTenant(request: RawWebhookRequest) {
	const value = form.safeParse(request.body).data;
	if (!value?.signature) return null;
	try {
		const id = event.safeParse(JSON.parse(value.transloadit)).data?.account_id;
		return id == null
			? null
			: { linkType: 'account_id', externalId: String(id) };
	} catch {
		return null;
	}
}
function clean(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(clean);
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([name]) =>
						!/^(auth|auth_key|auth_secret|signature|recording_url|transcript|transcription|email|phone|latitude|longitude)$/i.test(
							name,
						),
				)
				.map(([name, item]) => {
					if (
						(name === 'params' ||
							name === 'template' ||
							name === 'merged_params') &&
						typeof item === 'string'
					) {
						try {
							return [name, JSON.stringify(clean(JSON.parse(item)))];
						} catch {
							return [name, undefined];
						}
					}
					return [name, clean(item)];
				}),
		);
	}
	return value;
}
const finished: CorsairWebhook<TransloaditContext, unknown, Event> = {
	match: (request) => form.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const payload = form.safeParse(request.payload).data;
		if (!payload)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Transloadit notification',
			};
		if (
			request.hubVerified !== true &&
			!verify(payload.transloadit, payload.signature, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Transloadit signature',
			};
		}
		try {
			const parsed = event.safeParse(JSON.parse(payload.transloadit)).data;
			if (
				parsed &&
				(parsed.error ||
					parsed.ok === 'ASSEMBLY_COMPLETED' ||
					parsed.ok === 'ASSEMBLY_CANCELED')
			) {
				return { success: true, statusCode: 200, data: clean(parsed) as Event };
			}
		} catch {
			/* The signed payload still has to be a valid Assembly status. */
		}
		return {
			success: false,
			statusCode: 400,
			error: 'Invalid Transloadit Assembly status',
		};
	},
};

export const transloaditWebhooksNested = { assemblies: { finished } };
export const transloaditWebhookSchemas = {
	'assemblies.finished': {
		payload: form,
		description:
			'Transloadit reports a completed, canceled, or failed Assembly.',
	},
};
