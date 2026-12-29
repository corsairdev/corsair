import { createPublicKey, createVerify } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { IroncladContext } from '../index';

const eventPayload = z.looseObject({ event: z.string().min(1) });
const envelope = z.object({
	companyID: z.string().min(1),
	webhookID: z.string().min(1),
	timestamp: z.string(),
	payload: z.union([eventPayload, z.array(eventPayload).min(1)]),
});
const credentials = z.object({
	companyId: z.string(),
	publicKey: z.string().min(1),
});
const verification = z.object({
	nonce: z.string().min(1),
	signAlgorithm: z.string().regex(/^(?:RSA-)?SHA(?:256|384|512)$/i),
	signature: z.string().min(1),
	encoding: z.enum(['base64', 'base64url', 'hex']),
});
const eventIdHeader = 'x-ironclad-webhook-event-id';
const verificationHeader = 'x-ironclad-webhook-verification';

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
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

/** Verify Ironclad’s event ID, JSON-stringified body and nonce against its PEM key. */
export function verifyIroncladSignature(
	headers: RawWebhookRequest['headers'],
	body: unknown,
	pem: string,
): boolean {
	const id = header(headers, eventIdHeader);
	const fields = verification.safeParse(
		parse(header(headers, verificationHeader)),
	);
	if (!id || !fields.success || body === undefined) return false;
	const { encoding, nonce, signAlgorithm, signature } = fields.data;
	const validEncoding =
		encoding === 'hex'
			? /^(?:[a-f0-9]{2})+$/i
			: encoding === 'base64'
				? /^[a-z0-9+/]+={0,2}$/i
				: /^[a-z0-9_-]+$/i;
	if (!validEncoding.test(signature)) return false;
	try {
		const key = createPublicKey(pem);
		return createVerify(signAlgorithm)
			.update(id)
			.update(JSON.stringify(body))
			.update(nonce)
			.verify(key, signature, encoding);
	} catch {
		return false;
	}
}

export function matchIroncladTenant(request: RawWebhookRequest) {
	const body = envelope.safeParse(parse(request.body));
	return body.success
		? { linkType: 'company_id', externalId: body.data.companyID }
		: null;
}

const eventIdFields = new Set([
	'eventId',
	'workflowID',
	'workflowId',
	'recordID',
	'recordId',
	'ironcladID',
	'ironcladId',
	'entityID',
	'entityId',
	'obligationID',
	'obligationId',
	'templateID',
	'templateId',
	'commentID',
	'commentId',
	'signerID',
	'signerId',
]);

function projectedEvent(data: z.output<typeof eventPayload>) {
	return {
		event: data.event,
		...Object.fromEntries(
			Object.entries(data).filter(
				([name, value]) =>
					eventIdFields.has(name) &&
					typeof value === 'string' &&
					/^[a-z0-9][a-z0-9_-]*$/i.test(value),
			),
		),
	};
}

type WebhookData = Omit<z.output<typeof envelope>, 'payload'> & {
	payload:
		| ReturnType<typeof projectedEvent>
		| ReturnType<typeof projectedEvent>[];
};

function event<Schema extends z.ZodType<z.output<typeof envelope>>>(
	schema: Schema,
	description: string,
) {
	const webhook: CorsairWebhook<IroncladContext, unknown, WebhookData> = {
		match: (request) => schema.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const raw = parse(request.rawBody ?? request.payload);
			const result = schema.safeParse(raw);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Ironclad webhook payload',
				};
			if (request.hubVerified !== true) {
				const stored = credentials.safeParse(parse(ctx.key));
				if (
					!stored.success ||
					stored.data.companyId !== result.data.companyID ||
					!verifyIroncladSignature(request.headers, raw, stored.data.publicKey)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Ironclad signature or company',
					};
				}
			}
			return {
				success: true,
				data: {
					...result.data,
					payload: Array.isArray(result.data.payload)
						? result.data.payload.map(projectedEvent)
						: projectedEvent(result.data.payload),
				},
			};
		},
	};
	return { webhook, schema: { payload: schema, description } };
}

function single<const Type extends string>(type: Type, description: string) {
	return event(
		envelope.extend({
			payload: eventPayload.extend({ event: z.literal(type) }),
		}),
		description,
	);
}

const batch = event(
	envelope.extend({
		payload: z
			.array(eventPayload.extend({ eventId: z.string().min(1) }))
			.min(1),
	}),
	'A batched delivery of Ironclad events with individual event IDs.',
);

const workflows = {
	launched: single(
		'workflow_launched',
		'The workflow_launched webhook event type is triggered each time a workflow is launched.',
	),
	updated: single(
		'workflow_updated',
		'The workflow_updated event is triggered each time a workflow has been updated.',
	),
	completed: single(
		'workflow_completed',
		'The workflow_completed event is triggered once the workflow has been completed.',
	),
	cancelled: single(
		'workflow_cancelled',
		'The workflow_cancelled event is triggered any time the workflow is canceled.',
	),
	deleted: single(
		'workflow_deleted',
		'The workflow_deleted event is triggered when a cancelled workflow is deleted.',
	),
	approvalStatusChanged: single(
		'workflow_approval_status_changed',
		'The workflow_approval_status_changed event is triggered when an approver approves a workflow.',
	),
	attributeUpdated: single(
		'workflow_attribute_updated',
		'The workflow_attribute_updated event is triggered when workflow attributes, such as counterparty signer names, are modified.',
	),
	commentAdded: single(
		'workflow_comment_added',
		'The workflow_comment_added event is triggered when a new comment is added to the workflow by a user.',
	),
	commentRemoved: single(
		'workflow_comment_removed',
		'The workflow_comment_removed event is triggered when a comment is deleted.',
	),
	commentUpdated: single(
		'workflow_comment_updated',
		'The workflow_comment_updated event is triggered when a comment is edited.',
	),
	commentReactionAdded: single(
		'workflow_comment_reaction_added',
		'The workflow_comment_reaction_added event is triggered when an emoji reaction is added to a comment.',
	),
	commentReactionRemoved: single(
		'workflow_comment_reaction_removed',
		'The workflow_comment_reaction_removed event is triggered when an emoji reaction is removed from a comment.',
	),
	counterpartyInviteSent: single(
		'workflow_counterparty_invite_sent',
		'The workflow_counterparty_invite_sent event is triggered when a user sends an invite to collaborate to a counterparty.',
	),
	counterpartyInviteRevoked: single(
		'workflow_counterparty_invite_revoked',
		'The workflow_counterparty_invite_revoked event is triggered when a collaboration invite to the counterparty is revoked.',
	),
	documentsAdded: single(
		'workflow_documents_added',
		'The workflow_documents_added event is triggered when documents are added to the workflow.',
	),
	documentsRemoved: single(
		'workflow_documents_removed',
		'The workflow_documents_removed event is triggered when documents are removed from the workflow.',
	),
	documentsUpdated: single(
		'workflow_documents_updated',
		'The workflow_documents_updated event is triggered when documents are updated.',
	),
	documentsRenamed: single(
		'workflow_documents_renamed',
		'The workflow_documents_renamed event is triggered when documents are renamed.',
	),
	documentEdited: single(
		'workflow_document_edited',
		'The workflow_document_edited event is triggered when a document is edited within the Ironclad editor.',
	),
	changedTurn: single(
		'workflow_changed_turn',
		'The workflow_changed_turn event is triggered at the start of any turn on a workflow.',
	),
	paused: single(
		'workflow_paused',
		'The workflow_paused event is triggered when a workflow is paused.',
	),
	resumed: single(
		'workflow_resumed',
		'The workflow_resumed event is triggered when a workflow is resumed.',
	),
	rolesAssigned: single(
		'workflow_roles_assigned',
		'The workflow_roles_assigned event is triggered when a role is assigned in a workflow.',
	),
	signaturePacketDocumentMoved: single(
		'workflow_signature_packet_document_moved',
		'The workflow_signature_packet_document_moved event is triggered when a workflow document is **moved into** the signature packet, **moved out of** the signature packet or **reordered** within the signature packet .',
	),
	signaturePacketSent: single(
		'workflow_signature_packet_sent',
		'The workflow_signature_packet_sent event is triggered when a signature packet is sent out for review.',
	),
	signaturePacketSignerFirstViewed: single(
		'workflow_signature_packet_signer_first_viewed',
		'The workflow_signature_packet_signer_first_viewed event is triggered the first time a signer views a signature packet.',
	),
	signaturePacketSignerViewed: single(
		'workflow_signature_packet_signer_viewed',
		'The workflow_signature_packet_signer_viewed event is triggered subsequent times a signer views a signature packet.',
	),
	signaturePacketUploaded: single(
		'workflow_signature_packet_uploaded',
		'The workflow_signature_packet_uploaded event is triggered when a signature packet is uploaded to the workflow from the signature collection modal or from an attachment sent to the activity feed.',
	),
	signaturePacketSignaturesCollected: single(
		'workflow_signature_packet_signatures_collected',
		'The workflow_signature_packet_signatures_collected event is triggered when (1) each signer signs an eSignature request from Ironclad or (2) an Ironclad user manually uploads a signature packet during the sign step and indicates it is (a) partially-signed or (b) fully-signed.',
	),
	signaturePacketFullySigned: single(
		'workflow_signature_packet_fully_signed',
		'The workflow_signature_packet_fully_signed event is triggered when (1) an eSignature request has been fully signed or (2) an Ironclad user manually uploads a signature packet and indicates it is fully signed.',
	),
	signaturePacketCancelled: single(
		'workflow_signature_packet_cancelled',
		'The workflow_signature_packet_cancelled event is triggered when the request for a signature is cancelled.',
	),
	signerAdded: single(
		'workflow_signer_added',
		'The workflow_signer_added event is triggered when a signer is added to a workflow.',
	),
	signerRemoved: single(
		'workflow_signer_removed',
		'The workflow_signer_removed event is triggered when a signer is removed from a workflow.',
	),
	signerReassigned: single(
		'workflow_signer_reassigned',
		'The workflow_signer_reassigned event is triggered when a signer is reassigned on a workflow.',
	),
	stepUpdated: single(
		'workflow_step_updated',
		'The workflow_step_updated event is triggered when a workflow transitions between the four steps of a workflow (Create, Review, Sign, and Archive).',
	),
};

const records = {
	contractStatusChanged: single(
		'record_contract_status_changed',
		"The record_contract_status_changed event is triggered when a contract's status changes.",
	),
};

const obligations = {
	created: single(
		'obligation_created',
		'The obligation_created event is triggered when an obligation is added to a contract directly, for example through the Ironclad app or the [Create an Obligation](create-an-obligation) endpoint.',
	),
	statusChanged: single(
		'obligation_status_changed',
		"The obligation_status_changed event is triggered when an obligation's status changes.",
	),
	dueDateChanged: single(
		'obligation_due_date_changed',
		"The obligation_due_date_changed event is triggered when an obligation's due date is set or changed.",
	),
	assigneeChanged: single(
		'obligation_assignee_changed',
		'The obligation_assignee_changed event is triggered when an obligation is assigned to a different user.',
	),
	updated: single(
		'obligation_updated',
		'The obligation_updated event is triggered when an obligation changes in any way other than its status, due date, or assignee \u2014 those three have their own events above and are never reported here.',
	),
	extractionCompleted: single(
		'obligations_extraction_completed',
		"The obligations_extraction_completed event is triggered once when Ironclad's AI finishes extracting obligations from a contract, and lists every obligation created in that run.",
	),
};

export const ironcladWebhooks = {
	deliveries: { batch: batch.webhook },
	workflows: {
		launched: workflows.launched.webhook,
		updated: workflows.updated.webhook,
		completed: workflows.completed.webhook,
		cancelled: workflows.cancelled.webhook,
		deleted: workflows.deleted.webhook,
		approvalStatusChanged: workflows.approvalStatusChanged.webhook,
		attributeUpdated: workflows.attributeUpdated.webhook,
		commentAdded: workflows.commentAdded.webhook,
		commentRemoved: workflows.commentRemoved.webhook,
		commentUpdated: workflows.commentUpdated.webhook,
		commentReactionAdded: workflows.commentReactionAdded.webhook,
		commentReactionRemoved: workflows.commentReactionRemoved.webhook,
		counterpartyInviteSent: workflows.counterpartyInviteSent.webhook,
		counterpartyInviteRevoked: workflows.counterpartyInviteRevoked.webhook,
		documentsAdded: workflows.documentsAdded.webhook,
		documentsRemoved: workflows.documentsRemoved.webhook,
		documentsUpdated: workflows.documentsUpdated.webhook,
		documentsRenamed: workflows.documentsRenamed.webhook,
		documentEdited: workflows.documentEdited.webhook,
		changedTurn: workflows.changedTurn.webhook,
		paused: workflows.paused.webhook,
		resumed: workflows.resumed.webhook,
		rolesAssigned: workflows.rolesAssigned.webhook,
		signaturePacketDocumentMoved:
			workflows.signaturePacketDocumentMoved.webhook,
		signaturePacketSent: workflows.signaturePacketSent.webhook,
		signaturePacketSignerFirstViewed:
			workflows.signaturePacketSignerFirstViewed.webhook,
		signaturePacketSignerViewed: workflows.signaturePacketSignerViewed.webhook,
		signaturePacketUploaded: workflows.signaturePacketUploaded.webhook,
		signaturePacketSignaturesCollected:
			workflows.signaturePacketSignaturesCollected.webhook,
		signaturePacketFullySigned: workflows.signaturePacketFullySigned.webhook,
		signaturePacketCancelled: workflows.signaturePacketCancelled.webhook,
		signerAdded: workflows.signerAdded.webhook,
		signerRemoved: workflows.signerRemoved.webhook,
		signerReassigned: workflows.signerReassigned.webhook,
		stepUpdated: workflows.stepUpdated.webhook,
	},
	records: { contractStatusChanged: records.contractStatusChanged.webhook },
	obligations: {
		created: obligations.created.webhook,
		statusChanged: obligations.statusChanged.webhook,
		dueDateChanged: obligations.dueDateChanged.webhook,
		assigneeChanged: obligations.assigneeChanged.webhook,
		updated: obligations.updated.webhook,
		extractionCompleted: obligations.extractionCompleted.webhook,
	},
};

export const ironcladWebhookSchemas = {
	'deliveries.batch': batch.schema,
	'workflows.launched': workflows.launched.schema,
	'workflows.updated': workflows.updated.schema,
	'workflows.completed': workflows.completed.schema,
	'workflows.cancelled': workflows.cancelled.schema,
	'workflows.deleted': workflows.deleted.schema,
	'workflows.approvalStatusChanged': workflows.approvalStatusChanged.schema,
	'workflows.attributeUpdated': workflows.attributeUpdated.schema,
	'workflows.commentAdded': workflows.commentAdded.schema,
	'workflows.commentRemoved': workflows.commentRemoved.schema,
	'workflows.commentUpdated': workflows.commentUpdated.schema,
	'workflows.commentReactionAdded': workflows.commentReactionAdded.schema,
	'workflows.commentReactionRemoved': workflows.commentReactionRemoved.schema,
	'workflows.counterpartyInviteSent': workflows.counterpartyInviteSent.schema,
	'workflows.counterpartyInviteRevoked':
		workflows.counterpartyInviteRevoked.schema,
	'workflows.documentsAdded': workflows.documentsAdded.schema,
	'workflows.documentsRemoved': workflows.documentsRemoved.schema,
	'workflows.documentsUpdated': workflows.documentsUpdated.schema,
	'workflows.documentsRenamed': workflows.documentsRenamed.schema,
	'workflows.documentEdited': workflows.documentEdited.schema,
	'workflows.changedTurn': workflows.changedTurn.schema,
	'workflows.paused': workflows.paused.schema,
	'workflows.resumed': workflows.resumed.schema,
	'workflows.rolesAssigned': workflows.rolesAssigned.schema,
	'workflows.signaturePacketDocumentMoved':
		workflows.signaturePacketDocumentMoved.schema,
	'workflows.signaturePacketSent': workflows.signaturePacketSent.schema,
	'workflows.signaturePacketSignerFirstViewed':
		workflows.signaturePacketSignerFirstViewed.schema,
	'workflows.signaturePacketSignerViewed':
		workflows.signaturePacketSignerViewed.schema,
	'workflows.signaturePacketUploaded': workflows.signaturePacketUploaded.schema,
	'workflows.signaturePacketSignaturesCollected':
		workflows.signaturePacketSignaturesCollected.schema,
	'workflows.signaturePacketFullySigned':
		workflows.signaturePacketFullySigned.schema,
	'workflows.signaturePacketCancelled':
		workflows.signaturePacketCancelled.schema,
	'workflows.signerAdded': workflows.signerAdded.schema,
	'workflows.signerRemoved': workflows.signerRemoved.schema,
	'workflows.signerReassigned': workflows.signerReassigned.schema,
	'workflows.stepUpdated': workflows.stepUpdated.schema,
	'records.contractStatusChanged': records.contractStatusChanged.schema,
	'obligations.created': obligations.created.schema,
	'obligations.statusChanged': obligations.statusChanged.schema,
	'obligations.dueDateChanged': obligations.dueDateChanged.schema,
	'obligations.assigneeChanged': obligations.assigneeChanged.schema,
	'obligations.updated': obligations.updated.schema,
	'obligations.extractionCompleted': obligations.extractionCompleted.schema,
};

export function matchIroncladWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(
			header(request.headers, eventIdHeader) &&
				header(request.headers, verificationHeader),
		) && envelope.safeParse(parse(request.body)).success
	);
}
