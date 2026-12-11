import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { AdobeSignContext } from '../index';
import { maskAdobeSignOutput } from '../privacy';

const clientIdHeader = 'x-adobesign-clientid';
const tokenHeader = 'x-corsair-adobesign-token';
const credentials = z.object({
	webhookId: z.string().min(1).optional(),
	clientId: z.string().min(1),
	token: z.string().min(1).optional(),
});
const envelope = z.looseObject({
	event: z.string().min(1),
	webhookId: z.string().min(1),
	webhookNotificationId: z.string().min(1).optional(),
	eventDate: z.string().optional(),
	webhookScope: z.string().optional(),
	eventResourceType: z.string().optional(),
	eventResourceId: z.string().optional(),
});

function parse(input: unknown): unknown {
	if (typeof input !== 'string') return input;
	try {
		return JSON.parse(input);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (matches.length !== 1) return;
	const value = matches[0]?.[1];
	const entry = Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
	return entry && !entry.includes(',') ? entry : undefined;
}

function isIntentRequest(body: unknown): boolean {
	if (body == null || (typeof body === 'string' && body.trim() === ''))
		return true;
	const parsed = parse(body);
	return (
		!!parsed &&
		typeof parsed === 'object' &&
		!Array.isArray(parsed) &&
		Object.keys(parsed).length === 0
	);
}

function acknowledge(clientId: string) {
	return {
		responseHeaders: { 'X-AdobeSign-ClientId': clientId },
		returnToSender: { xAdobeSignClientId: clientId },
	};
}

function acceptsSecret(expected: string, incoming: string): boolean {
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(expected), digest(incoming));
}

function rejected(): WebhookResponse<never> {
	return {
		success: false,
		statusCode: 401,
		error: 'Invalid Acrobat Sign webhook credentials',
	};
}

const intentSchema = z
	.null()
	.describe('The Acrobat Sign intent verification request has an empty body.');
const intent: CorsairWebhook<AdobeSignContext> = {
	match: (request) =>
		isIntentRequest(request.body) &&
		Boolean(header(request.headers, clientIdHeader)),
	handler: async (ctx, request) => {
		if (!isIntentRequest(request.rawBody ?? request.payload)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Acrobat Sign intent verification requires an empty body',
			};
		}
		const stored = credentials.safeParse(parse(ctx.key));
		const id = header(request.headers, clientIdHeader);
		if (!stored.success || !id || stored.data.clientId !== id)
			return rejected();
		return { success: true, ...acknowledge(id) };
	},
};

function notification<const Event extends string>(
	type: Event,
	description: string,
) {
	const payload = envelope.extend({ event: z.literal(type) });
	const webhook: CorsairWebhook<
		AdobeSignContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => payload.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const result = payload.safeParse(
				parse(request.rawBody ?? request.payload),
			);
			if (!result.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Acrobat Sign webhook event',
				};
			}
			const id = header(request.headers, clientIdHeader);
			if (request.hubVerified !== true) {
				const stored = credentials.safeParse(parse(ctx.key));
				const token = header(request.headers, tokenHeader);
				if (
					!stored.success ||
					!id ||
					stored.data.clientId !== id ||
					stored.data.webhookId !== result.data.webhookId ||
					!stored.data.token ||
					!token ||
					!acceptsSecret(stored.data.token, token)
				)
					return rejected();
			}
			return {
				success: true,
				...(id ? acknowledge(id) : {}),
				data: maskAdobeSignOutput(result.data) as z.output<typeof payload>,
			};
		},
	};
	return { webhook, schema: { payload, description } };
}

export function matchAdobeSignWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, clientIdHeader)) &&
		(isIntentRequest(request.body) ||
			envelope.safeParse(parse(request.body)).success)
	);
}

export function matchAdobeSignTenant(request: RawWebhookRequest) {
	const body = envelope.safeParse(parse(request.body));
	if (body.success)
		return { linkType: 'webhook_id', externalId: body.data.webhookId };
	const id = header(request.headers, clientIdHeader);
	return isIntentRequest(request.body) && id
		? { linkType: 'app_client_id', externalId: id }
		: null;
}

const agreements = {
	created: notification('AGREEMENT_CREATED', 'When an agreement is created.'),
	actionDelegated: notification(
		'AGREEMENT_ACTION_DELEGATED',
		'When an agreement is delegated.',
	),
	recalled: notification(
		'AGREEMENT_RECALLED',
		'When an agreement is recalled.',
	),
	rejected: notification(
		'AGREEMENT_REJECTED',
		'When an agreement is rejected.',
	),
	expired: notification('AGREEMENT_EXPIRED', 'When an agreement expires.'),
	actionCompleted: notification(
		'AGREEMENT_ACTION_COMPLETED',
		'When an agreement action is completed.',
	),
	workflowCompleted: notification(
		'AGREEMENT_WORKFLOW_COMPLETED',
		'When an agreement workflow is completed.',
	),
	restarted: notification(
		'AGREEMENT_RESTARTED',
		'When an agreement is restarted.',
	),
	emailViewed: notification(
		'AGREEMENT_EMAIL_VIEWED',
		"When an agreement's email is viewed.",
	),
	modified: notification(
		'AGREEMENT_MODIFIED',
		'When an agreement is modified.',
	),
	shared: notification('AGREEMENT_SHARED', 'When an agreement is shared.'),
	unshared: notification(
		'AGREEMENT_UNSHARED',
		'When an agreement is unshared.',
	),
	unsharedAuto: notification(
		'AGREEMENT_UNSHARED_AUTO',
		'When an agreement is unshared auto.',
	),
	readyToVault: notification(
		'AGREEMENT_READY_TO_VAULT',
		'When an agreement is ready to vault.',
	),
	vaulted: notification('AGREEMENT_VAULTED', 'When an agreement is vaulted.'),
	actionRequested: notification(
		'AGREEMENT_ACTION_REQUESTED',
		'When an agreement action is requested.',
	),
	actionReplacedSigner: notification(
		'AGREEMENT_ACTION_REPLACED_SIGNER',
		'When signer is replaced for an agreement.',
	),
	autoCancelledConversionProblem: notification(
		'AGREEMENT_AUTO_CANCELLED_CONVERSION_PROBLEM',
		'When an agreement is auto-cancelled due to conversion problem.',
	),
	documentsDeleted: notification(
		'AGREEMENT_DOCUMENTS_DELETED',
		'When an agreement documents are deleted.',
	),
	emailBounced: notification(
		'AGREEMENT_EMAIL_BOUNCED',
		'When an agreement email gets bounced.',
	),
	smsMessageBounced: notification(
		'AGREEMENT_SMS_MESSAGE_BOUNCED',
		'When an agreement SMS gets bounced.',
	),
	whatsappMessageBounced: notification(
		'AGREEMENT_WHATSAPP_MESSAGE_BOUNCED',
		'When an agreement WhatsApp gets bounced.',
	),
	kbaAuthenticated: notification(
		'AGREEMENT_KBA_AUTHENTICATED',
		'When an agreement KBA is authenticated.',
	),
	offlineSync: notification(
		'AGREEMENT_OFFLINE_SYNC',
		'When an agreement is synced offline.',
	),
	emailOtpAuthenticated: notification(
		'AGREEMENT_EMAIL_OTP_AUTHENTICATED',
		'When an agreement EMAIL OTP is authenticated.',
	),
	userAckAgreementModified: notification(
		'AGREEMENT_USER_ACK_AGREEMENT_MODIFIED',
		'User Acknowledgement when an agreement is modified.',
	),
	webIdentityAuthenticated: notification(
		'AGREEMENT_WEB_IDENTITY_AUTHENTICATED',
		'When an agreement web identity is authenticated.',
	),
	readyToNotarize: notification(
		'AGREEMENT_READY_TO_NOTARIZE',
		'When an agreement is ready for notarization.',
	),
	expirationUpdated: notification(
		'AGREEMENT_EXPIRATION_UPDATED',
		'When agreement expiration time is updated.',
	),
	reminderSent: notification(
		'AGREEMENT_REMINDER_SENT',
		'When an agreement reminder is sent.',
	),
	signerNameChangedBySigner: notification(
		'AGREEMENT_SIGNER_NAME_CHANGED_BY_SIGNER',
		'When a signer changes his name at signing.',
	),
	reminderInitiated: notification(
		'AGREEMENT_REMINDER_INITIATED',
		'When an agreement reminder is initiated.',
	),
	documentsViewed: notification(
		'AGREEMENT_DOCUMENTS_VIEWED',
		'An agreement is initially viewed by an user since its creation or modification.',
	),
	documentsViewedPasswordProtected: notification(
		'AGREEMENT_DOCUMENTS_VIEWED_PASSWORD_PROTECTED',
		'A password protected agreement PDF is initially viewed by an user since its creation or modification.',
	),
	paused: notification('AGREEMENT_PAUSED', 'When an agreement is paused.'),
	resumed: notification(
		'AGREEMENT_RESUMED',
		'When a paused agreement is resumed.',
	),
	pausedExpired: notification(
		'AGREEMENT_PAUSED_EXPIRED',
		'When a paused agreement expires after the pause period.',
	),
	pauseExpirationWarningSent: notification(
		'AGREEMENT_PAUSE_EXPIRATION_WARNING_SENT',
		'When a pause expiration warning is sent.',
	),
};

const bulkSends = {
	created: notification('MEGASIGN_CREATED', 'When a bulk send is created.'),
	recalled: notification('MEGASIGN_RECALLED', 'When a bulk send is recalled.'),
	shared: notification('MEGASIGN_SHARED', 'When a bulk send is shared.'),
	reminderSent: notification(
		'MEGASIGN_REMINDER_SENT',
		'When a bulk send reminder is sent.',
	),
	reminderInitiated: notification(
		'MEGASIGN_REMINDER_INITIATED',
		'When a bulk send reminder is initiated.',
	),
};

const webForms = {
	created: notification('WIDGET_CREATED', 'When a web form is created.'),
	modified: notification('WIDGET_MODIFIED', 'When a web form is modified.'),
	shared: notification('WIDGET_SHARED', 'When a web form is shared.'),
	enabled: notification('WIDGET_ENABLED', 'When a web form is enabled.'),
	disabled: notification('WIDGET_DISABLED', 'When a web form is disabled.'),
	autoCancelledConversionProblem: notification(
		'WIDGET_AUTO_CANCELLED_CONVERSION_PROBLEM',
		'When a web form is auto-cancelled due to conversion problem.',
	),
};

const libraryDocuments = {
	created: notification(
		'LIBRARY_DOCUMENT_CREATED',
		'When a library document is created.',
	),
	autoCancelledConversionProblem: notification(
		'LIBRARY_DOCUMENT_AUTO_CANCELLED_CONVERSION_PROBLEM',
		'When a library document is auto-cancelled due to conversion problem.',
	),
	modified: notification(
		'LIBRARY_DOCUMENT_MODIFIED',
		'When a library document is modified.',
	),
};

export const adobesignWebhooks = {
	delivery: { verifyIntent: intent },
	agreements: {
		created: agreements.created.webhook,
		actionDelegated: agreements.actionDelegated.webhook,
		recalled: agreements.recalled.webhook,
		rejected: agreements.rejected.webhook,
		expired: agreements.expired.webhook,
		actionCompleted: agreements.actionCompleted.webhook,
		workflowCompleted: agreements.workflowCompleted.webhook,
		restarted: agreements.restarted.webhook,
		emailViewed: agreements.emailViewed.webhook,
		modified: agreements.modified.webhook,
		shared: agreements.shared.webhook,
		unshared: agreements.unshared.webhook,
		unsharedAuto: agreements.unsharedAuto.webhook,
		readyToVault: agreements.readyToVault.webhook,
		vaulted: agreements.vaulted.webhook,
		actionRequested: agreements.actionRequested.webhook,
		actionReplacedSigner: agreements.actionReplacedSigner.webhook,
		autoCancelledConversionProblem:
			agreements.autoCancelledConversionProblem.webhook,
		documentsDeleted: agreements.documentsDeleted.webhook,
		emailBounced: agreements.emailBounced.webhook,
		smsMessageBounced: agreements.smsMessageBounced.webhook,
		whatsappMessageBounced: agreements.whatsappMessageBounced.webhook,
		kbaAuthenticated: agreements.kbaAuthenticated.webhook,
		offlineSync: agreements.offlineSync.webhook,
		emailOtpAuthenticated: agreements.emailOtpAuthenticated.webhook,
		userAckAgreementModified: agreements.userAckAgreementModified.webhook,
		webIdentityAuthenticated: agreements.webIdentityAuthenticated.webhook,
		readyToNotarize: agreements.readyToNotarize.webhook,
		expirationUpdated: agreements.expirationUpdated.webhook,
		reminderSent: agreements.reminderSent.webhook,
		signerNameChangedBySigner: agreements.signerNameChangedBySigner.webhook,
		reminderInitiated: agreements.reminderInitiated.webhook,
		documentsViewed: agreements.documentsViewed.webhook,
		documentsViewedPasswordProtected:
			agreements.documentsViewedPasswordProtected.webhook,
		paused: agreements.paused.webhook,
		resumed: agreements.resumed.webhook,
		pausedExpired: agreements.pausedExpired.webhook,
		pauseExpirationWarningSent: agreements.pauseExpirationWarningSent.webhook,
	},
	bulkSends: {
		created: bulkSends.created.webhook,
		recalled: bulkSends.recalled.webhook,
		shared: bulkSends.shared.webhook,
		reminderSent: bulkSends.reminderSent.webhook,
		reminderInitiated: bulkSends.reminderInitiated.webhook,
	},
	webForms: {
		created: webForms.created.webhook,
		modified: webForms.modified.webhook,
		shared: webForms.shared.webhook,
		enabled: webForms.enabled.webhook,
		disabled: webForms.disabled.webhook,
		autoCancelledConversionProblem:
			webForms.autoCancelledConversionProblem.webhook,
	},
	libraryDocuments: {
		created: libraryDocuments.created.webhook,
		autoCancelledConversionProblem:
			libraryDocuments.autoCancelledConversionProblem.webhook,
		modified: libraryDocuments.modified.webhook,
	},
};

export const adobesignWebhookSchemas = {
	'delivery.verifyIntent': {
		payload: intentSchema,
		description:
			'Respond to an Acrobat Sign webhook intent verification request for the configured application.',
	},
	'agreements.created': agreements.created.schema,
	'agreements.actionDelegated': agreements.actionDelegated.schema,
	'agreements.recalled': agreements.recalled.schema,
	'agreements.rejected': agreements.rejected.schema,
	'agreements.expired': agreements.expired.schema,
	'agreements.actionCompleted': agreements.actionCompleted.schema,
	'agreements.workflowCompleted': agreements.workflowCompleted.schema,
	'agreements.restarted': agreements.restarted.schema,
	'agreements.emailViewed': agreements.emailViewed.schema,
	'agreements.modified': agreements.modified.schema,
	'agreements.shared': agreements.shared.schema,
	'agreements.unshared': agreements.unshared.schema,
	'agreements.unsharedAuto': agreements.unsharedAuto.schema,
	'agreements.readyToVault': agreements.readyToVault.schema,
	'agreements.vaulted': agreements.vaulted.schema,
	'agreements.actionRequested': agreements.actionRequested.schema,
	'agreements.actionReplacedSigner': agreements.actionReplacedSigner.schema,
	'agreements.autoCancelledConversionProblem':
		agreements.autoCancelledConversionProblem.schema,
	'agreements.documentsDeleted': agreements.documentsDeleted.schema,
	'agreements.emailBounced': agreements.emailBounced.schema,
	'agreements.smsMessageBounced': agreements.smsMessageBounced.schema,
	'agreements.whatsappMessageBounced': agreements.whatsappMessageBounced.schema,
	'agreements.kbaAuthenticated': agreements.kbaAuthenticated.schema,
	'agreements.offlineSync': agreements.offlineSync.schema,
	'agreements.emailOtpAuthenticated': agreements.emailOtpAuthenticated.schema,
	'agreements.userAckAgreementModified':
		agreements.userAckAgreementModified.schema,
	'agreements.webIdentityAuthenticated':
		agreements.webIdentityAuthenticated.schema,
	'agreements.readyToNotarize': agreements.readyToNotarize.schema,
	'agreements.expirationUpdated': agreements.expirationUpdated.schema,
	'agreements.reminderSent': agreements.reminderSent.schema,
	'agreements.signerNameChangedBySigner':
		agreements.signerNameChangedBySigner.schema,
	'agreements.reminderInitiated': agreements.reminderInitiated.schema,
	'agreements.documentsViewed': agreements.documentsViewed.schema,
	'agreements.documentsViewedPasswordProtected':
		agreements.documentsViewedPasswordProtected.schema,
	'agreements.paused': agreements.paused.schema,
	'agreements.resumed': agreements.resumed.schema,
	'agreements.pausedExpired': agreements.pausedExpired.schema,
	'agreements.pauseExpirationWarningSent':
		agreements.pauseExpirationWarningSent.schema,
	'bulkSends.created': bulkSends.created.schema,
	'bulkSends.recalled': bulkSends.recalled.schema,
	'bulkSends.shared': bulkSends.shared.schema,
	'bulkSends.reminderSent': bulkSends.reminderSent.schema,
	'bulkSends.reminderInitiated': bulkSends.reminderInitiated.schema,
	'webForms.created': webForms.created.schema,
	'webForms.modified': webForms.modified.schema,
	'webForms.shared': webForms.shared.schema,
	'webForms.enabled': webForms.enabled.schema,
	'webForms.disabled': webForms.disabled.schema,
	'webForms.autoCancelledConversionProblem':
		webForms.autoCancelledConversionProblem.schema,
	'libraryDocuments.created': libraryDocuments.created.schema,
	'libraryDocuments.autoCancelledConversionProblem':
		libraryDocuments.autoCancelledConversionProblem.schema,
	'libraryDocuments.modified': libraryDocuments.modified.schema,
};
