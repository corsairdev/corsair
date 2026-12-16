import { z } from 'zod';

// Cloudsmith webhook payloads in the JSON Object format (request_body_format 0):
// https://docs.cloudsmith.com/developer-tools/webhooks#webhook-payloads, checked
// against live deliveries (12-08). Fields Cloudsmith may add later are kept.

/** Package tags by kind, such as `{ version: ['latest'], info: ['hotfix'] }`. */
const tagMap = z.record(z.string(), z.array(z.string()));
/** Tags before or after a change: a plain list (as documented) or grouped by kind. */
const tagChange = z.union([z.array(z.string()), tagMap]);
const text = z.string().nullable().optional();

/** One file of a package. */
export const cloudsmithWebhookPackageFile = z
	.object({
		slug_perm: z.string(),
		filename: z.string(),
		size: z.number().nullable().optional(),
		tag: text,
		is_primary: z.boolean().optional(),
		is_downloadable: z.boolean().optional(),
		is_synchronised: z.boolean().optional(),
		downloads: z.number().optional(),
		cdn_url: text,
		signature_url: text,
		checksum_md5: text,
		checksum_sha1: text,
		checksum_sha256: text,
		checksum_sha512: text,
	})
	.passthrough();

/** The package an event is about (the same fields as packages.get). */
export const cloudsmithWebhookPackage = z
	.object({
		slug_perm: z.string(),
		slug: z.string().optional(),
		identifier_perm: z.string().optional(),
		name: z.string().nullable(),
		version: text,
		format: z.string(),
		namespace: z.string(),
		repository: z.string(),
		filename: text,
		size: z.number().nullable().optional(),
		summary: text,
		description: text,
		license: text,
		uploader: text,
		uploaded_at: text,
		status: z.number().optional(),
		status_str: z.string().optional(),
		status_reason: text,
		stage: z.number().optional(),
		stage_str: z.string().optional(),
		is_sync_completed: z.boolean().optional(),
		is_sync_failed: z.boolean().optional(),
		is_quarantined: z.boolean().optional(),
		downloads: z.number().optional(),
		tags: tagMap.optional(),
		tags_immutable: tagMap.optional(),
		files: z.array(cloudsmithWebhookPackageFile).optional(),
		checksum_sha256: text,
		cdn_url: text,
		self_url: text,
		self_webapp_url: text,
		self_html_url: text,
	})
	.passthrough();

/** Every delivery's `meta`: which event, when, and from which webhook. */
export const cloudsmithWebhookMeta = z.object({
	/** When this attempt was sent (ISO 8601). */
	attempt_at: z.string(),
	/** When the event happened (ISO 8601). */
	event_at: z.string(),
	/** The event, such as `package.synced`. */
	event_id: z.string(),
	/** A unique id for the trigger (also sent as X-Cloudsmith-Id). */
	trigger_id: z.string(),
	/** The webhook's slug_perm (the docs show a number). */
	webhook_id: z.union([z.string(), z.number()]),
});

/** A package event: the package and the delivery's meta. */
export const cloudsmithPackageEventPayload = z.object({
	data: cloudsmithWebhookPackage,
	meta: cloudsmithWebhookMeta,
	context: z.record(z.string(), z.unknown()).optional(),
});

/** package.tags_updated: the package plus its tags before and after. */
export const cloudsmithTagsUpdatedPayload = z.object({
	data: cloudsmithWebhookPackage,
	meta: cloudsmithWebhookMeta,
	// Cloudsmith's docs show plain lists ({"old_tags": ["foo"]}); package tags elsewhere are grouped by kind.
	context: z.object({ old_tags: tagChange, new_tags: tagChange }).passthrough(),
});

/** ping: sent when a webhook is created and to test the endpoint. */
export const cloudsmithPingPayload = z.object({
	data: z.object({ message: z.string() }).passthrough(),
	meta: cloudsmithWebhookMeta,
});
