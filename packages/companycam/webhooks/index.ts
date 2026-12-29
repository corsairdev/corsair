import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { CompanyCamContext, CompanyCamKeyBuilderContext } from '../index';
import { maskCompanyCamOutput } from '../privacy';

const signatureHeader = 'x-companycam-signature';

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return undefined;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

type CredentialContext = Pick<
	CompanyCamKeyBuilderContext,
	'keys' | 'options'
> & {
	tenantId?: string;
};
export function webhookSecretFor(ctx: CredentialContext) {
	return tryGetStoredKey(() => ctx.keys?.get_webhook_signature()).then(
		(stored) =>
			stored ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.webhookSecret
				: undefined),
	);
}

export async function webhookCredential(
	ctx: CredentialContext,
): Promise<string> {
	const [id, secret, storedSignatures] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_webhook_id()),
		webhookSecretFor(ctx),
		tryGetStoredKey(() => ctx.keys?.get_webhook_signatures()),
	]);
	const signatures = signatureMap.safeParse(parse(storedSignatures));
	return JSON.stringify({
		id,
		secret,
		signatures: signatures.success ? signatures.data : undefined,
	});
}

function webhookId(body: unknown): string | undefined {
	if (!body || typeof body !== 'object' || !('webhook_id' in body))
		return undefined;
	const id = body.webhook_id;
	return (typeof id === 'number' && Number.isSafeInteger(id)) ||
		(typeof id === 'string' && /^\d+$/.test(id))
		? String(id)
		: undefined;
}

export function matchCompanyCamTenant(request: RawWebhookRequest) {
	const id = webhookId(parse(request.body));
	return id ? { linkType: 'webhook_id', externalId: id } : null;
}
export function matchCompanyCamWebhook(request: RawWebhookRequest) {
	return Boolean(
		webhookId(parse(request.body)) && header(request.headers, signatureHeader),
	);
}

/** CompanyCam documents HMAC-SHA1 with a base64 digest of the original raw body. */
export function verifyCompanyCamSignature(
	headers: RawWebhookRequest['headers'],
	raw: string,
	secret: string,
) {
	const signature = header(headers, signatureHeader);
	if (!signature || !/^[a-zA-Z0-9+/]{27}=$/.test(signature)) return false;
	const expected = createHmac('sha1', secret).update(raw).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'base64'));
}

const envelope = z.looseObject({
	event_type: z.string(),
	created_at: z.number(),
	webhook_id: z.union([z.string(), z.number()]),
	payload: z.looseObject({}),
});
const signatureMap = z.record(z.string().regex(/^\d+$/), z.string().min(1));
const credential = z.object({
	id: z.string().optional(),
	secret: z.string().min(1).optional(),
	signatures: signatureMap.optional(),
});

function event<const Type extends string>(type: Type) {
	const payload = envelope.extend({ event_type: z.literal(type) });
	const webhook: CorsairWebhook<
		CompanyCamContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => payload.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(
				parse(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid CompanyCam delivery body',
				};
			if (request.hubVerified !== true) {
				const stored = credential.safeParse(parse(ctx.key));
				const id = webhookId(parsed.data);
				if (!stored.success || !id || request.rawBody === undefined) {
					return {
						success: false,
						statusCode: 401,
						error: 'Missing CompanyCam verification data',
					};
				}
				const secret =
					stored.data.signatures?.[id] ??
					(stored.data.id === id ? stored.data.secret : undefined);
				if (
					!secret ||
					!verifyCompanyCamSignature(request.headers, request.rawBody, secret)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid CompanyCam signature or webhook ID',
					};
				}
			}
			return {
				success: true,
				data: maskCompanyCamOutput(parsed.data) as z.output<typeof payload>,
			};
		},
	};
	return {
		webhook,
		payload,
		description: `Receives CompanyCam’s ${type} deliveries.`,
	};
}

const events = {
	projectCreated: event('project.created'),
	projectUpdated: event('project.updated'),
	projectLabelAdded: event('project.label_added'),
	projectLabelRemoved: event('project.label_removed'),
	projectStageChanged: event('project.stage_changed'),
	projectContactCreated: event('project.contact_created'),
	projectContactUpdated: event('project.contact_updated'),
	projectMerged: event('project.merged'),
	projectArchived: event('project.archived'),
	projectDeleted: event('project.deleted'),
	photoCreated: event('photo.created'),
	photoUpdated: event('photo.updated'),
	photoTagAdded: event('photo.tag_added'),
	photoTagRemoved: event('photo.tag_removed'),
	photoDescriptionUpdated: event('photo.description_updated'),
	commentCreated: event('comment.created'),
	customFieldUpdated: event('custom_field.updated'),
	customFieldDefinitionCreated: event('custom_field.definition_created'),
	customFieldDefinitionUpdated: event('custom_field.definition_updated'),
	customFieldDefinitionDeleted: event('custom_field.definition_deleted'),
	documentCreated: event('document.created'),
	documentUpdated: event('document.updated'),
	documentSigned: event('document.signed'),
	companyAdminRemoved: event('company.admin_removed'),
	videoCreated: event('video.created'),
	videoUpdated: event('video.updated'),
	todoListCreated: event('todo_list.created'),
	todoListCompleted: event('todo_list.completed'),
	todoListDeleted: event('todo_list.deleted'),
	taskCompleted: event('task.completed'),
	projectTaskCreated: event('project_task.created'),
	projectTaskCompleted: event('project_task.completed'),
	userCreated: event('user.created'),
	userUpdated: event('user.updated'),
	userDeactivated: event('user.deactivated'),
	userReactivated: event('user.reactivated'),
	userGroupCreated: event('user_group.created'),
	userGroupUpdated: event('user_group.updated'),
	userGroupDeleted: event('user_group.deleted'),
	userGroupMemberAdded: event('user_group.member_added'),
	userGroupMemberRemoved: event('user_group.member_removed'),
	walkthroughCompleted: event('walkthrough.completed'),
	checklistAssigned: event('checklist.assigned'),
	checklistCreated: event('checklist.created'),
	checklistCompleted: event('checklist.completed'),
	checklistReopened: event('checklist.reopened'),
	checklistDeleted: event('checklist.deleted'),
	timeEntryCreated: event('time_entry.created'),
	timeEntryUpdated: event('time_entry.updated'),
	timeEntryClockedOut: event('time_entry.clocked_out'),
	timeEntryDeleted: event('time_entry.deleted'),
	customerCreated: event('customer.created'),
	customerUpdated: event('customer.updated'),
	customerDeleted: event('customer.deleted'),
	customerContactCreated: event('customer.contact_created'),
	customerContactUpdated: event('customer.contact_updated'),
	customerContactRemoved: event('customer.contact_removed'),
	proposalAccepted: event('proposal.accepted'),
	proposalDeclined: event('proposal.declined'),
	invoicePaid: event('invoice.paid'),
	appointmentCreated: event('appointment.created'),
	appointmentUpdated: event('appointment.updated'),
	appointmentBooked: event('appointment.booked'),
	appointmentCancelled: event('appointment.cancelled'),
	appointmentRescheduled: event('appointment.rescheduled'),
	serviceRequestCreated: event('service_request.created'),
	serviceRequestUpdated: event('service_request.updated'),
	serviceRequestSubmitted: event('service_request.submitted'),
	serviceRequestResolved: event('service_request.resolved'),
};
type Events = typeof events;
export const companycamWebhooks = {
	events: Object.fromEntries(
		Object.entries(events).map(([name, entry]) => [name, entry.webhook]),
	) as {
		[K in keyof Events]: Events[K]['webhook'];
	},
};
export const companycamWebhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, { payload, description }]) => [
		`events.${name}`,
		{ payload, description },
	]),
);
