import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SharefileContext } from '../index';
import { maskSharefileOutput } from '../privacy';

const payload = z.object({
	WebhookSubscriptionId: z.string().min(1),
	AccountInfo: z.object({
		AccountId: z.string().min(1),
		Subdomain: z.string().optional(),
		AppControlPlane: z.string().optional(),
		ApiControlPlane: z.string().optional(),
	}),
	Event: z.object({
		Timestamp: z.string(),
		ResourceType: z.string(),
		OperationName: z.string(),
		Resource: z.looseObject({ Id: z.string().optional() }),
	}),
});
const credentials = z.object({
	subscriptionId: z.string(),
	accountId: z.string(),
	primary: z.string().optional(),
	secondary: z.string().optional(),
});

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (found.length !== 1) return undefined;
	const value = found[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

const receivedAt = Symbol('sharefileReceivedAt');
type SharefileWebhookRequest = WebhookRequest & { [receivedAt]?: number };

const timestampHeader = 'sf-webhook-timestamp';
const primaryHeader = 'sf-webhook-signature-primary';
const secondaryHeader = 'sf-webhook-signature-secondary';

/** ShareFile signs the original UTF-8 JSON followed by the timestamp text. */
export function verifySharefileSignature(
	headers: RawWebhookRequest['headers'],
	body: string,
	keys: { primary?: string; secondary?: string },
	now = Date.now(),
): boolean {
	const stamp = header(headers, timestampHeader);
	if (!stamp) return false;
	const parsed = Date.parse(stamp);
	if (!Number.isFinite(parsed) || Math.abs(now - parsed) > 15 * 60_000)
		return false;
	for (const [name, key] of [
		[primaryHeader, keys.primary],
		[secondaryHeader, keys.secondary],
	] as const) {
		const signed = header(headers, name);
		if (
			!key ||
			!/^[A-Za-z0-9+/]+={0,2}$/.test(key) ||
			!signed ||
			!/^[A-Za-z0-9+/]{43}=$/.test(signed)
		)
			continue;
		const bytes = Buffer.from(key, 'base64');
		if (!bytes.length || bytes.toString('base64') !== key) continue;
		const digest = createHmac('sha256', bytes)
			.update(body)
			.update(stamp)
			.digest();
		if (timingSafeEqual(digest, Buffer.from(signed, 'base64'))) return true;
	}
	return false;
}

export function matchSharefileTenant(request: RawWebhookRequest) {
	const parsed = payload.safeParse(parse(request.body));
	return parsed.success
		? {
				linkType: 'subscription_id',
				externalId: parsed.data.WebhookSubscriptionId,
			}
		: null;
}

/** Authenticate before any plugin consumer's webhook hook observes the request. */
function authenticDelivery(
	ctx: SharefileContext,
	request: SharefileWebhookRequest,
): boolean {
	if (request.hubVerified === true) return true;
	const received = payload.safeParse(parse(request.rawBody ?? request.payload));
	const stored = credentials.safeParse(parse(ctx.key));
	return (
		!!request.rawBody &&
		received.success &&
		stored.success &&
		received.data.WebhookSubscriptionId === stored.data.subscriptionId &&
		received.data.AccountInfo.AccountId === stored.data.accountId &&
		verifySharefileSignature(
			request.headers,
			request.rawBody,
			stored.data,
			request[receivedAt],
		)
	);
}

export function guardSharefileHooks<T extends object>(
	hooks: T,
	path: string[] = [],
): T {
	return Object.fromEntries(
		Object.entries(hooks).map(([name, node]) => {
			if (!node || typeof node !== 'object') return [name, node];
			const eventPath = [...path, name];
			if (typeof node.before !== 'function')
				return [name, guardSharefileHooks(node, eventPath)];
			const rule =
				sharefileWebhookSchemas[
					eventPath.join('.') as keyof typeof sharefileWebhookSchemas
				];
			const before = node.before as (
				ctx: SharefileContext,
				request: WebhookRequest,
			) => unknown;
			return [
				name,
				{
					...node,
					before: (ctx: SharefileContext, request: WebhookRequest) => {
						const observed = { ...request, [receivedAt]: Date.now() };
						if (
							!rule?.payload.safeParse(
								parse(request.rawBody ?? request.payload),
							).success ||
							!authenticDelivery(ctx, observed)
						) {
							return { ctx, args: observed, continue: true as const };
						}
						return before(ctx, observed);
					},
				},
			];
		}),
	) as T;
}

function event<const Resource extends string, const Operation extends string>(
	resource: Resource,
	operation: Operation,
	description: string,
) {
	const schema = payload.extend({
		Event: payload.shape.Event.extend({
			ResourceType: z.literal(resource),
			OperationName: z.literal(operation),
		}),
	});
	const webhook: CorsairWebhook<
		SharefileContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => schema.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const result = schema.safeParse(
				parse(request.rawBody ?? request.payload),
			);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid ShareFile event',
				};
			if (!authenticDelivery(ctx, request))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid ShareFile signature or subscription',
				};
			return {
				success: true,
				data: maskSharefileOutput(result.data) as z.output<typeof schema>,
			};
		},
	};
	return { webhook, schema: { payload: schema, description } };
}

const files = {
	uploaded: event('File', 'Upload', 'A file was uploaded.'),
	deleted: event('File', 'Delete', 'A file was deleted.'),
	downloaded: event('File', 'Download', 'A file was downloaded.'),
	updated: event('File', 'Update', 'A file was updated.'),
};
const folders = { deleted: event('Folder', 'Delete', 'A folder was deleted.') };
const users = {
	created: event('User', 'Create', 'A user was created.'),
	updated: event('User', 'Update', 'A user was updated.'),
	deleted: event('User', 'Delete', 'A user was deleted.'),
};
const accounts = {
	created: event('Account', 'Create', 'A ShareFile account was created.'),
	updated: event('Account', 'Update', 'A ShareFile account was updated.'),
	deleted: event('Account', 'Delete', 'A ShareFile account was deleted.'),
	upgraded: event(
		'Account',
		'UpgradeToPaid',
		'A ShareFile account switched to a paid plan.',
	),
};

export const sharefileWebhooks = {
	files: {
		uploaded: files.uploaded.webhook,
		deleted: files.deleted.webhook,
		downloaded: files.downloaded.webhook,
		updated: files.updated.webhook,
	},
	folders: { deleted: folders.deleted.webhook },
	users: {
		created: users.created.webhook,
		updated: users.updated.webhook,
		deleted: users.deleted.webhook,
	},
	accounts: {
		created: accounts.created.webhook,
		updated: accounts.updated.webhook,
		deleted: accounts.deleted.webhook,
		upgraded: accounts.upgraded.webhook,
	},
};
export const sharefileWebhookSchemas = {
	'files.uploaded': files.uploaded.schema,
	'files.deleted': files.deleted.schema,
	'files.downloaded': files.downloaded.schema,
	'files.updated': files.updated.schema,
	'folders.deleted': folders.deleted.schema,
	'users.created': users.created.schema,
	'users.updated': users.updated.schema,
	'users.deleted': users.deleted.schema,
	'accounts.created': accounts.created.schema,
	'accounts.updated': accounts.updated.schema,
	'accounts.deleted': accounts.deleted.schema,
	'accounts.upgraded': accounts.upgraded.schema,
};

export function matchSharefileWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(
			header(request.headers, primaryHeader) ||
				header(request.headers, secondaryHeader),
		) &&
		Object.values(sharefileWebhooks).some((group) =>
			Object.values(group).some((entry) => entry.match(request)),
		)
	);
}
