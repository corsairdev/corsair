import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { FilesComContext } from './index';

const ev1Schema = z
	.object({
		accountname: z.string().min(1),
		operation: z.string().min(1),
		attemptId: z.string().nullish(),
		username: z.string().nullish(),
		path: z.string().nullish(),
		sourcepath: z.string().nullish(),
		protocol: z.string().nullish(),
		attempt: z.number().int().nullish(),
	})
	.passthrough();

const ev2Schema = z
	.object({
		accountName: z.string().min(1),
		event: z.string().min(1),
		attemptId: z.string().nullish(),
		eventTimestamp: z.string().nullish(),
		username: z.string().nullish(),
		protocol: z.string().nullish(),
		ipAddress: z.string().nullish(),
		eventData: z.record(z.string(), z.unknown()).nullish(),
	})
	.passthrough();

const folderSchema = z.union([ev2Schema, ev1Schema]);
type FolderWebhook = z.output<typeof folderSchema>;

export function matchFilesComTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const payload = readBodyRecord(request);
	const site = payload?.accountName ?? payload?.accountname;
	return typeof site === 'string' && /^[a-z0-9-]+$/i.test(site)
		? { linkType: 'site_subdomain', externalId: site.toLowerCase() }
		: null;
}

export function verifyFilesComSignature(
	secret: string,
	body: string,
	digest: string,
): boolean {
	if (!secret || !/^[a-f0-9]{64}$/.test(digest)) return false;
	const expected = createHmac('sha256', secret).update(body, 'utf8').digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

const folderActivity: CorsairWebhook<
	FilesComContext,
	FolderWebhook,
	FolderWebhook
> = {
	match: (request) => matchFilesComTenant(request) !== null,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, 'x-files-signature-v2');
		if (
			!request.hubVerified &&
			(!request.rawBody ||
				!signature ||
				!verifyFilesComSignature(ctx.key, request.rawBody, signature))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Files.com webhook signature',
			};
		}
		let content: unknown = request.payload;
		if (request.rawBody !== undefined) {
			try {
				content = JSON.parse(request.rawBody);
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Files.com webhook JSON',
				};
			}
		}
		const result = folderSchema.safeParse(content);
		if (!result.success) {
			return {
				success: false,
				statusCode: 400,
				error: `Invalid Files.com webhook field ${result.error.issues[0]?.path.join('.') || 'payload'}`,
			};
		}
		return { success: true, data: result.data };
	},
};

export const filescomWebhooks = { folderActivity };
export const filescomWebhookSchemas = {
	folderActivity: {
		description:
			'Files.com EV1 or EV2 folder activity delivered as signed JSON.',
		payload: folderSchema,
	},
};
