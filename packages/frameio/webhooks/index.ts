import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { FrameioContext } from '../index';

const id = z.object({ id: z.string().min(1) });
const payload = z.object({
	type: z.string(),
	resource: id.extend({ type: z.string().min(1) }),
	account: id,
	workspace: id,
	project: id.optional(),
	user: id.optional(),
});
const credentials = z.object({
	accountId: z.string(),
	workspaceId: z.string(),
	secret: z.string().min(1),
});

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

function eventType(request: RawWebhookRequest) {
	const body = parse(request.body);
	return typeof body === 'object' && body !== null && 'type' in body
		? body.type
		: undefined;
}

function readHeader(headers: RawWebhookRequest['headers'], name: string) {
	const values = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (values.length !== 1) return undefined;
	const value = values[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

const signatureHeader = 'x-frameio-signature';
const timestampHeader = 'x-frameio-request-timestamp';

/** Verify the original body bytes, with a five-minute timestamp tolerance. */
export function verifyFrameioSignature(
	headers: RawWebhookRequest['headers'],
	body: string,
	secret: string,
	now = Math.floor(Date.now() / 1000),
): boolean {
	const stamp = readHeader(headers, timestampHeader);
	const signature = readHeader(headers, signatureHeader);
	if (
		!stamp ||
		!/^\d{1,12}$/.test(stamp) ||
		Math.abs(now - Number(stamp)) > 300 ||
		!signature
	)
		return false;
	const match = /^v0=([0-9a-f]{64})$/i.exec(signature);
	if (!match?.[1] || !secret) return false;
	const expected = createHmac('sha256', secret)
		.update(`v0:${stamp}:`)
		.update(body)
		.digest();
	return timingSafeEqual(expected, Buffer.from(match[1], 'hex'));
}

export function matchFrameioTenant(request: RawWebhookRequest) {
	const event = payload.safeParse(parse(request.body));
	return event.success
		? { linkType: 'workspace_id', externalId: event.data.workspace.id }
		: null;
}

function event<const Type extends string>(type: Type, description: string) {
	const schema = payload.extend({ type: z.literal(type) });
	const webhook: CorsairWebhook<
		FrameioContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => eventType(request) === type,
		handler: async (ctx, request) => {
			const parsed = schema.safeParse(
				parse(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Frame.io event',
				};
			if (request.hubVerified !== true) {
				const stored = credentials.safeParse(parse(ctx.key));
				if (
					!stored.success ||
					stored.data.accountId !== parsed.data.account.id ||
					stored.data.workspaceId !== parsed.data.workspace.id ||
					request.rawBody === undefined ||
					!verifyFrameioSignature(
						request.headers,
						request.rawBody,
						stored.data.secret,
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Frame.io webhook signature or workspace',
					};
				}
			}
			return { success: true, data: parsed.data };
		},
	};
	return { webhook, schema: { payload: schema, description } };
}

const fileEvents = {
	created: event(
		'file.created',
		'A file was created before processing completes.',
	),
	ready: event('file.ready', 'The file finished transcoding.'),
	updated: event('file.updated', 'The file metadata changed.'),
	deleted: event('file.deleted', 'The file was deleted.'),
	uploadCompleted: event('file.upload.completed', 'A file upload finished.'),
	versioned: event('file.versioned', 'A new file version was created.'),
	copied: event('file.copied', 'A file was copied.'),
};
const folderEvents = {
	created: event('folder.created', 'A folder was created.'),
	updated: event('folder.updated', 'The folder settings changed.'),
	deleted: event('folder.deleted', 'A folder was deleted.'),
	copied: event('folder.copied', 'A folder was copied.'),
};
const projectEvents = {
	created: event('project.created', 'A project was created.'),
	updated: event('project.updated', 'The project settings changed.'),
	deleted: event('project.deleted', 'A project was deleted.'),
};
const commentEvents = {
	created: event('comment.created', 'A comment or reply was added.'),
	updated: event('comment.updated', 'A comment changed.'),
	deleted: event('comment.deleted', 'A comment was deleted.'),
	completed: event('comment.completed', 'A comment was marked complete.'),
	uncompleted: event('comment.uncompleted', 'A comment was reopened.'),
};
const fieldEvents = {
	created: event('customfield.created', 'A custom field was created.'),
	updated: event('customfield.updated', 'A custom field changed.'),
	deleted: event('customfield.deleted', 'A custom field was deleted.'),
};
const collectionEvents = {
	created: event('collection.created', 'A media collection was created.'),
	updated: event('collection.updated', 'A media collection changed.'),
	deleted: event('collection.deleted', 'A media collection was deleted.'),
};
const shareEvents = {
	created: event('share.created', 'A review share was created.'),
	updated: event('share.updated', 'A review share changed.'),
	deleted: event('share.deleted', 'A review share was deleted.'),
	viewed: event('share.viewed', 'A review share was viewed.'),
};
const metadataValueUpdated = event(
	'metadata.value.updated',
	'A metadata value changed for an asset.',
);

export const frameioWebhooks = {
	files: {
		created: fileEvents.created.webhook,
		ready: fileEvents.ready.webhook,
		updated: fileEvents.updated.webhook,
		deleted: fileEvents.deleted.webhook,
		uploadCompleted: fileEvents.uploadCompleted.webhook,
		versioned: fileEvents.versioned.webhook,
		copied: fileEvents.copied.webhook,
	},
	folders: {
		created: folderEvents.created.webhook,
		updated: folderEvents.updated.webhook,
		deleted: folderEvents.deleted.webhook,
		copied: folderEvents.copied.webhook,
	},
	projects: {
		created: projectEvents.created.webhook,
		updated: projectEvents.updated.webhook,
		deleted: projectEvents.deleted.webhook,
	},
	comments: {
		created: commentEvents.created.webhook,
		updated: commentEvents.updated.webhook,
		deleted: commentEvents.deleted.webhook,
		completed: commentEvents.completed.webhook,
		uncompleted: commentEvents.uncompleted.webhook,
	},
	customFields: {
		created: fieldEvents.created.webhook,
		updated: fieldEvents.updated.webhook,
		deleted: fieldEvents.deleted.webhook,
	},
	collections: {
		created: collectionEvents.created.webhook,
		updated: collectionEvents.updated.webhook,
		deleted: collectionEvents.deleted.webhook,
	},
	shares: {
		created: shareEvents.created.webhook,
		updated: shareEvents.updated.webhook,
		deleted: shareEvents.deleted.webhook,
		viewed: shareEvents.viewed.webhook,
	},
	metadata: { valueUpdated: metadataValueUpdated.webhook },
};

export const frameioWebhookSchemas = {
	'files.created': fileEvents.created.schema,
	'files.ready': fileEvents.ready.schema,
	'files.updated': fileEvents.updated.schema,
	'files.deleted': fileEvents.deleted.schema,
	'files.uploadCompleted': fileEvents.uploadCompleted.schema,
	'files.versioned': fileEvents.versioned.schema,
	'files.copied': fileEvents.copied.schema,
	'folders.created': folderEvents.created.schema,
	'folders.updated': folderEvents.updated.schema,
	'folders.deleted': folderEvents.deleted.schema,
	'folders.copied': folderEvents.copied.schema,
	'projects.created': projectEvents.created.schema,
	'projects.updated': projectEvents.updated.schema,
	'projects.deleted': projectEvents.deleted.schema,
	'comments.created': commentEvents.created.schema,
	'comments.updated': commentEvents.updated.schema,
	'comments.deleted': commentEvents.deleted.schema,
	'comments.completed': commentEvents.completed.schema,
	'comments.uncompleted': commentEvents.uncompleted.schema,
	'customFields.created': fieldEvents.created.schema,
	'customFields.updated': fieldEvents.updated.schema,
	'customFields.deleted': fieldEvents.deleted.schema,
	'collections.created': collectionEvents.created.schema,
	'collections.updated': collectionEvents.updated.schema,
	'collections.deleted': collectionEvents.deleted.schema,
	'shares.created': shareEvents.created.schema,
	'shares.updated': shareEvents.updated.schema,
	'shares.deleted': shareEvents.deleted.schema,
	'shares.viewed': shareEvents.viewed.schema,
	'metadata.valueUpdated': metadataValueUpdated.schema,
};

export function matchFrameioWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(readHeader(request.headers, signatureHeader)) &&
		Object.values(frameioWebhooks).some((group) =>
			Object.values(group).some((entry) => entry.match(request)),
		)
	);
}
