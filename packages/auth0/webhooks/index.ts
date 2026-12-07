import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { Auth0Context } from '..';

const LogRecord = z.looseObject({
	log_id: z.string().min(1),
	date: z.string(),
	type: z.string().min(1),
});
const LogBatch = z.array(LogRecord).min(1);
const EventEnvelope = z.looseObject({
	specversion: z.literal('1.0'),
	source: z.string().startsWith('urn:auth0:'),
	id: z.string().startsWith('evt_'),
	time: z.iso.datetime({ offset: true }),
	data: z.looseObject({
		object: z.looseObject({}).nullish(),
		previous_object: z.looseObject({}).nullish(),
	}),
	a0tenant: z.string().optional(),
	a0stream: z.string().optional(),
});

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		try {
			return body
				.trim()
				.split(/\r?\n/)
				.map((line) => JSON.parse(line));
		} catch {
			return undefined;
		}
	}
}

function asLogs(body: unknown) {
	return Array.isArray(body) ? body : [body];
}

/** Auth0 sends a configured bearer token, with no body signature. */
export function verifyAuth0Webhook(
	headers: RawWebhookRequest['headers'],
	token: string,
): boolean {
	const authorization = getHeader(headers, 'Authorization');
	if (!token || !authorization) return false;
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(authorization), digest(`Bearer ${token}`));
}

function event<S extends z.ZodType>(
	schema: S,
	match: (body: unknown) => boolean,
	parse: (body: unknown) => unknown = (body) => body,
): CorsairWebhook<Auth0Context, unknown, z.output<S>> {
	return {
		match: ({ body }) => match(decode(body)),
		handler: async (ctx, request) => {
			if (
				!request.hubVerified &&
				!verifyAuth0Webhook(request.headers, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Auth0 webhook token',
				};
			}
			const parsed = schema.safeParse(
				parse(decode(request.payload ?? request.rawBody)),
			);
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Auth0 webhook payload',
					};
		},
	};
}

function cloudEvent<const T extends string>(type: T) {
	const schema = EventEnvelope.extend({ type: z.literal(type) });
	const handler = event(
		schema,
		(body) =>
			typeof body === 'object' &&
			body !== null &&
			'type' in body &&
			body.type === type &&
			'source' in body &&
			typeof body.source === 'string' &&
			body.source.startsWith('urn:auth0:'),
	);
	return { handler, schema };
}

const connectionCreated = cloudEvent('connection.created');
const connectionDeleted = cloudEvent('connection.deleted');
const connectionUpdated = cloudEvent('connection.updated');
const groupCreated = cloudEvent('group.created');
const groupDeleted = cloudEvent('group.deleted');
const groupMemberAdded = cloudEvent('group.member.added');
const groupMemberDeleted = cloudEvent('group.member.deleted');
const groupRoleAssigned = cloudEvent('group.role.assigned');
const groupRoleDeleted = cloudEvent('group.role.deleted');
const groupUpdated = cloudEvent('group.updated');
const organizationConnectionAdded = cloudEvent('organization.connection.added');
const organizationConnectionRemoved = cloudEvent(
	'organization.connection.removed',
);
const organizationConnectionUpdated = cloudEvent(
	'organization.connection.updated',
);
const organizationCreated = cloudEvent('organization.created');
const organizationDeleted = cloudEvent('organization.deleted');
const organizationGroupRoleAssigned = cloudEvent(
	'organization.group.role.assigned',
);
const organizationGroupRoleDeleted = cloudEvent(
	'organization.group.role.deleted',
);
const organizationMemberAdded = cloudEvent('organization.member.added');
const organizationMemberDeleted = cloudEvent('organization.member.deleted');
const organizationMemberRoleAssigned = cloudEvent(
	'organization.member.role.assigned',
);
const organizationMemberRoleDeleted = cloudEvent(
	'organization.member.role.deleted',
);
const organizationUpdated = cloudEvent('organization.updated');
const roleCreated = cloudEvent('role.created');
const roleDeleted = cloudEvent('role.deleted');
const roleUpdated = cloudEvent('role.updated');
const userCreated = cloudEvent('user.created');
const userDeleted = cloudEvent('user.deleted');
const userRoleAssigned = cloudEvent('user.role.assigned');
const userRoleDeleted = cloudEvent('user.role.deleted');
const userUpdated = cloudEvent('user.updated');

const logBatch = event(
	LogBatch,
	(body) => LogBatch.safeParse(asLogs(body)).success,
	asLogs,
);

export const auth0Webhooks = {
	connection: {
		created: connectionCreated.handler,
		deleted: connectionDeleted.handler,
		updated: connectionUpdated.handler,
	},
	group: {
		created: groupCreated.handler,
		deleted: groupDeleted.handler,
		memberAdded: groupMemberAdded.handler,
		memberDeleted: groupMemberDeleted.handler,
		roleAssigned: groupRoleAssigned.handler,
		roleDeleted: groupRoleDeleted.handler,
		updated: groupUpdated.handler,
	},
	organization: {
		connectionAdded: organizationConnectionAdded.handler,
		connectionRemoved: organizationConnectionRemoved.handler,
		connectionUpdated: organizationConnectionUpdated.handler,
		created: organizationCreated.handler,
		deleted: organizationDeleted.handler,
		groupRoleAssigned: organizationGroupRoleAssigned.handler,
		groupRoleDeleted: organizationGroupRoleDeleted.handler,
		memberAdded: organizationMemberAdded.handler,
		memberDeleted: organizationMemberDeleted.handler,
		memberRoleAssigned: organizationMemberRoleAssigned.handler,
		memberRoleDeleted: organizationMemberRoleDeleted.handler,
		updated: organizationUpdated.handler,
	},
	role: {
		created: roleCreated.handler,
		deleted: roleDeleted.handler,
		updated: roleUpdated.handler,
	},
	user: {
		created: userCreated.handler,
		deleted: userDeleted.handler,
		roleAssigned: userRoleAssigned.handler,
		roleDeleted: userRoleDeleted.handler,
		updated: userUpdated.handler,
	},
	logs: { received: logBatch },
} as const;

export const auth0WebhookSchemas = {
	'connection.created': {
		payload: connectionCreated.schema,
		response: connectionCreated.schema,
		description: 'Auth0 connection.created event.',
	},
	'connection.deleted': {
		payload: connectionDeleted.schema,
		response: connectionDeleted.schema,
		description: 'Auth0 connection.deleted event.',
	},
	'connection.updated': {
		payload: connectionUpdated.schema,
		response: connectionUpdated.schema,
		description: 'Auth0 connection.updated event.',
	},
	'group.created': {
		payload: groupCreated.schema,
		response: groupCreated.schema,
		description: 'Auth0 group.created event.',
	},
	'group.deleted': {
		payload: groupDeleted.schema,
		response: groupDeleted.schema,
		description: 'Auth0 group.deleted event.',
	},
	'group.memberAdded': {
		payload: groupMemberAdded.schema,
		response: groupMemberAdded.schema,
		description: 'Auth0 group.member.added event.',
	},
	'group.memberDeleted': {
		payload: groupMemberDeleted.schema,
		response: groupMemberDeleted.schema,
		description: 'Auth0 group.member.deleted event.',
	},
	'group.roleAssigned': {
		payload: groupRoleAssigned.schema,
		response: groupRoleAssigned.schema,
		description: 'Auth0 group.role.assigned event.',
	},
	'group.roleDeleted': {
		payload: groupRoleDeleted.schema,
		response: groupRoleDeleted.schema,
		description: 'Auth0 group.role.deleted event.',
	},
	'group.updated': {
		payload: groupUpdated.schema,
		response: groupUpdated.schema,
		description: 'Auth0 group.updated event.',
	},
	'organization.connectionAdded': {
		payload: organizationConnectionAdded.schema,
		response: organizationConnectionAdded.schema,
		description: 'Auth0 organization.connection.added event.',
	},
	'organization.connectionRemoved': {
		payload: organizationConnectionRemoved.schema,
		response: organizationConnectionRemoved.schema,
		description: 'Auth0 organization.connection.removed event.',
	},
	'organization.connectionUpdated': {
		payload: organizationConnectionUpdated.schema,
		response: organizationConnectionUpdated.schema,
		description: 'Auth0 organization.connection.updated event.',
	},
	'organization.created': {
		payload: organizationCreated.schema,
		response: organizationCreated.schema,
		description: 'Auth0 organization.created event.',
	},
	'organization.deleted': {
		payload: organizationDeleted.schema,
		response: organizationDeleted.schema,
		description: 'Auth0 organization.deleted event.',
	},
	'organization.groupRoleAssigned': {
		payload: organizationGroupRoleAssigned.schema,
		response: organizationGroupRoleAssigned.schema,
		description: 'Auth0 organization.group.role.assigned event.',
	},
	'organization.groupRoleDeleted': {
		payload: organizationGroupRoleDeleted.schema,
		response: organizationGroupRoleDeleted.schema,
		description: 'Auth0 organization.group.role.deleted event.',
	},
	'organization.memberAdded': {
		payload: organizationMemberAdded.schema,
		response: organizationMemberAdded.schema,
		description: 'Auth0 organization.member.added event.',
	},
	'organization.memberDeleted': {
		payload: organizationMemberDeleted.schema,
		response: organizationMemberDeleted.schema,
		description: 'Auth0 organization.member.deleted event.',
	},
	'organization.memberRoleAssigned': {
		payload: organizationMemberRoleAssigned.schema,
		response: organizationMemberRoleAssigned.schema,
		description: 'Auth0 organization.member.role.assigned event.',
	},
	'organization.memberRoleDeleted': {
		payload: organizationMemberRoleDeleted.schema,
		response: organizationMemberRoleDeleted.schema,
		description: 'Auth0 organization.member.role.deleted event.',
	},
	'organization.updated': {
		payload: organizationUpdated.schema,
		response: organizationUpdated.schema,
		description: 'Auth0 organization.updated event.',
	},
	'role.created': {
		payload: roleCreated.schema,
		response: roleCreated.schema,
		description: 'Auth0 role.created event.',
	},
	'role.deleted': {
		payload: roleDeleted.schema,
		response: roleDeleted.schema,
		description: 'Auth0 role.deleted event.',
	},
	'role.updated': {
		payload: roleUpdated.schema,
		response: roleUpdated.schema,
		description: 'Auth0 role.updated event.',
	},
	'user.created': {
		payload: userCreated.schema,
		response: userCreated.schema,
		description: 'Auth0 user.created event.',
	},
	'user.deleted': {
		payload: userDeleted.schema,
		response: userDeleted.schema,
		description: 'Auth0 user.deleted event.',
	},
	'user.roleAssigned': {
		payload: userRoleAssigned.schema,
		response: userRoleAssigned.schema,
		description: 'Auth0 user.role.assigned event.',
	},
	'user.roleDeleted': {
		payload: userRoleDeleted.schema,
		response: userRoleDeleted.schema,
		description: 'Auth0 user.role.deleted event.',
	},
	'user.updated': {
		payload: userUpdated.schema,
		response: userUpdated.schema,
		description: 'Auth0 user.updated event.',
	},
	'logs.received': {
		payload: LogBatch,
		response: LogBatch,
		description: 'Auth0 Custom Log Stream delivery.',
	},
} as const;

const webhookHandlers = Object.values(auth0Webhooks).flatMap((group) =>
	Object.values(group),
);

export function matchAuth0Webhook(request: RawWebhookRequest): boolean {
	const authorization = getHeader(request.headers, 'Authorization');
	return Boolean(
		authorization?.startsWith('Bearer ') &&
			webhookHandlers.some((hook) => hook.match(request)),
	);
}

export function matchAuth0TenantWebhook(request: RawWebhookRequest) {
	const body = decode(request.body);
	if (
		typeof body !== 'object' ||
		body === null ||
		!('source' in body) ||
		typeof body.source !== 'string' ||
		!body.source.startsWith('urn:auth0:') ||
		!('a0stream' in body) ||
		typeof body.a0stream !== 'string' ||
		!body.a0stream
	)
		return null;
	return { linkType: 'event_stream_id', externalId: body.a0stream };
}
