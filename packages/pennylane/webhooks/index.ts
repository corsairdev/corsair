import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { PennylaneContext } from '../index';
import { protectPennylaneOutput } from '../privacy';

const envelope = z.looseObject({
	id: z.number().int(),
	event: z.string(),
	created: z.number(),
	retry_count: z.number().int(),
	data: z.looseObject({
		context: z.looseObject({ company_id: z.union([z.string(), z.number()]) }),
	}),
});
type Event = z.infer<typeof envelope>;

export function pennylaneTenantMatch(request: RawWebhookRequest) {
	const company = envelope.safeParse(request.body).data?.data.context
		.company_id;
	return company !== undefined
		? { linkType: 'webhook_company_id', externalId: String(company) }
		: null;
}

function validate(raw: WebhookRequest, keys: string[]) {
	const signature = Object.entries(raw.headers).find(
		([name]) => name.toLowerCase() === 'x-pennylane-signature',
	)?.[1];
	if (typeof signature !== 'string' || !raw.rawBody) return false;
	const values = signature.split(',').map((entry) => entry.trim());
	const time = values.find((entry) => /^t=\d+$/.test(entry))?.slice(2);
	if (!time || Math.abs(Date.now() - Number(time) * 1000) > 300_000)
		return false;
	const hashes = values
		.filter((value) => /^v1=[0-9a-f]{64}$/i.test(value))
		.map((value) => Buffer.from(value.slice(3), 'hex'));
	return keys.some((key) => {
		const expected = createHmac('sha256', key)
			.update(`${time}.${raw.rawBody}`)
			.digest();
		return hashes.some((hash) => timingSafeEqual(hash, expected));
	});
}

function register(event: string) {
	const payload = envelope.extend({ event: z.literal(event) });
	const handler: CorsairWebhook<PennylaneContext, Event, Event> = {
		match: ({ body }) =>
			typeof body === 'object' &&
			body !== null &&
			'event' in body &&
			body.event === event,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Pennylane event',
				};
			if (request.hubVerified !== true) {
				const secrets = z
					.array(z.string().min(1))
					.parse(JSON.parse(ctx.key || '[]'));
				if (!validate(request, secrets))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Pennylane signature',
					};
				const companyId = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_company_id?.(),
				);
				if (
					companyId
						? companyId !== String(parsed.data.data.context.company_id)
						: (ctx.tenantId ?? 'default') !== 'default'
				)
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook does not match this account',
					};
			}
			return {
				success: true,
				data: payload.parse(protectPennylaneOutput(parsed.data)),
			};
		},
	};
	return {
		handler,
		schema: {
			description: `Pennylane sends the ${event} event to subscribed integrations.`,
			payload,
			response: payload,
		},
	};
}

const invoice = register('customer_invoice.e_invoicing_status_updated');
const dmsFile = register('dms_file.created');
const supplier = register('supplier_invoice.e_invoicing_received');
export const pennylaneWebhooks = {
	customerInvoices: { eInvoicingStatusUpdated: invoice.handler },
	dmsFiles: { created: dmsFile.handler },
	supplierInvoices: { eInvoicingReceived: supplier.handler },
};
export const pennylaneWebhookSchemas = {
	'customerInvoices.eInvoicingStatusUpdated': invoice.schema,
	'dmsFiles.created': dmsFile.schema,
	'supplierInvoices.eInvoicingReceived': supplier.schema,
};
