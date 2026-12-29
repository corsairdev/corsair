import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { DiditContext, DiditPluginOptions } from '../index';

// Expose routing identifiers and operational outcomes only. Bank reports, user
// attributes and investigator comments must never appear in event hooks.
const bankData = z.object({
	link_id: z.string().nullish(),
	status: z.string().nullish(),
	connection_id: z.string().nullish(),
	connection_ids: z.array(z.string()).nullish(),
	renews_connection_id: z.string().nullish(),
	check_id: z.string().nullish(),
	error_code: z.string().nullish(),
});
const investigation = {
	run_id: z.string().nullish(),
	case_id: z.string().nullish(),
	question_id: z.string().nullish(),
	request_id: z.string().nullish(),
	qa_id: z.string().nullish(),
	item: z.object({ kind: z.string(), id: z.string() }).nullish(),
};
const investigatorReport = {
	queue: z.string().nullish(),
	recommendation: z.string().nullish(),
	confidence: z
		.union([z.number(), z.enum(['high', 'moderate', 'low'])])
		.nullish(),
	provenance: z
		.object({
			agent_version: z.string().nullish(),
			engine: z.string().nullish(),
			policy_version: z.int().nullish(),
			model_id: z.string().nullish(),
		})
		.nullish(),
};
const investigatorDecision = {
	...investigatorReport,
	action: z.string().nullish(),
	outcome: z.string().nullish(),
	final_status: z.string().nullish(),
	agreed: z.boolean().nullish(),
};
function event<T extends string>(name: T) {
	return z
		.object({
			webhook_type: z.literal(name),
			...(name.startsWith('bank.') ? { data: bankData.nullish() } : {}),
			...(name.startsWith('investigator.') ? investigation : {}),
			event_id: z.string().min(1),
			timestamp: z.int().positive(),
			created_at: z.int().optional(),
			application_id: z.string().nullish(),
			environment: z.enum(['live', 'sandbox']).optional(),
			status: z.string().nullish(),
			session_id: z.string().nullish(),
			workflow_id: z.string().nullish(),
			vendor_user_id: z.string().nullish(),
			vendor_business_id: z.string().nullish(),
			transaction_id: z.string().nullish(),
			connection_id: z.string().nullish(),
			message_id: z.string().nullish(),
		})
		.refine((value) => {
			if (name === 'status.updated' || name === 'data.updated')
				return !!value.session_id && !!value.status;
			if (name.startsWith('user.'))
				return !!value.vendor_user_id && !!value.status;
			if (name.startsWith('business.'))
				return !!value.vendor_business_id && !!value.status;
			if (name.startsWith('transaction.'))
				return !!value.transaction_id && !!value.status;
			return true;
		});
}
// Didit V2 follows Python json.dumps after integral floats are shortened.
// Reviver source preserves integer tokens above Number.MAX_SAFE_INTEGER.
function parseForSignature(raw: string): unknown {
	return JSON.parse(
		raw,
		(_key: string, value: unknown, context?: { source?: string }) => {
			if (typeof value !== 'number') return value;
			if (Number.isSafeInteger(value)) return value;
			if (!context?.source && Number.isInteger(value))
				throw new Error(
					'Cannot verify a large integer without the JSON source',
				);
			if (context?.source && /^-?\d+$/.test(context.source))
				return BigInt(context.source);
			if (!Number.isFinite(value)) throw new Error('Invalid signature number');
			return value;
		},
	);
}
// UTF-8 byte order is Unicode scalar order, including supplementary characters.
function compareKeys(a: string, b: string) {
	return Buffer.compare(Buffer.from(a), Buffer.from(b));
}
// Nested JSON may contain any scalar, array or object before event validation.
// Serialize the parsed JSON tree in sorted order without assigning untrusted
// keys into an ordinary object. Arrays retain the sender's order.
function canonical(value: unknown): string {
	if (typeof value === 'bigint') return value.toString();
	if (typeof value === 'number') {
		if (Number.isInteger(value)) return BigInt(value).toString();
		if (Math.abs(value) < 1e-4)
			return value.toExponential().replace(/e-(\d)$/, 'e-0$1');
	}
	if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
	if (value === null || typeof value !== 'object') return JSON.stringify(value);
	const fields = new Map(Object.entries(value));
	return (
		'{' +
		[...fields.keys()]
			.sort(compareKeys)
			.map((k) => JSON.stringify(k) + ':' + canonical(fields.get(k)))
			.join(',') +
		'}'
	);
}

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const diditWebhookSchemas = {
	'session.statusUpdated': metadata(
		event('status.updated'),
		'Receive a verified Didit status.updated event.',
	),
	'session.dataUpdated': metadata(
		event('data.updated'),
		'Receive a verified Didit data.updated event.',
	),
	'user.statusUpdated': metadata(
		event('user.status.updated'),
		'Receive a verified Didit user.status.updated event.',
	),
	'user.dataUpdated': metadata(
		event('user.data.updated'),
		'Receive a verified Didit user.data.updated event.',
	),
	'business.statusUpdated': metadata(
		event('business.status.updated'),
		'Receive a verified Didit business.status.updated event.',
	),
	'business.dataUpdated': metadata(
		event('business.data.updated'),
		'Receive a verified Didit business.data.updated event.',
	),
	'transaction.created': metadata(
		event('transaction.created'),
		'Receive a verified Didit transaction.created event.',
	),
	'transaction.statusUpdated': metadata(
		event('transaction.status.updated'),
		'Receive a verified Didit transaction.status.updated event.',
	),
	'travelRule.statusUpdated': metadata(
		event('travel_rule.status.updated'),
		'Receive a verified Didit travel_rule.status.updated event.',
	),
	'workflow.complianceChanged': metadata(
		event('workflow.compliance_changed'),
		'Receive a verified Didit workflow.compliance_changed event.',
	),
	'transactionRuleSuggestions.created': metadata(
		event('transaction_rule_suggestions.created'),
		'Receive a verified Didit transaction_rule_suggestions.created event.',
	),
	'auth.signup': metadata(
		event('auth.signup'),
		'Receive a verified Didit auth.signup event.',
	),
	'auth.login': metadata(
		event('auth.login'),
		'Receive a verified Didit auth.login event.',
	),
	'auth.loginFailed': metadata(
		event('auth.login_failed'),
		'Receive a verified Didit auth.login_failed event.',
	),
	'auth.passwordResetRequested': metadata(
		event('auth.password_reset_requested'),
		'Receive a verified Didit auth.password_reset_requested event.',
	),
	'auth.passwordResetCompleted': metadata(
		event('auth.password_reset_completed'),
		'Receive a verified Didit auth.password_reset_completed event.',
	),
	'auth.mfaChanged': metadata(
		event('auth.mfa_changed'),
		'Receive a verified Didit auth.mfa_changed event.',
	),
	'auth.newDevice': metadata(
		event('auth.new_device'),
		'Receive a verified Didit auth.new_device event.',
	),
	'auth.accountLocked': metadata(
		event('auth.account_locked'),
		'Receive a verified Didit auth.account_locked event.',
	),
	'investigator.reportReady': metadata(
		event('investigator.report.ready').safeExtend({
			...investigatorReport,
			ready_to_accept: z.boolean().nullish(),
			questions: z.int().nonnegative().nullish(),
		}),
		'Receive a verified Didit investigator.report.ready event.',
	),
	'investigator.decisionAutomated': metadata(
		event('investigator.decision.automated').safeExtend({
			...investigatorDecision,
			decided_by: z.literal('investigator').optional(),
		}),
		'Receive a verified Didit investigator.decision.automated event.',
	),
	'investigator.decisionOverridden': metadata(
		event('investigator.decision.overridden').safeExtend({
			...investigatorDecision,
			decided_by: z.literal('human').optional(),
			overrode: z.enum(['report', 'automated']).nullish(),
			previous_status: z.string().nullish(),
			override_category: z.string().nullish(),
		}),
		'Receive a verified Didit investigator.decision.overridden event.',
	),
	'investigator.decisionContested': metadata(
		event('investigator.decision.contested').safeExtend({
			...investigatorReport,
			contested_at: z.string().nullish(),
		}),
		'Receive a verified Didit investigator.decision.contested event.',
	),
	'investigator.questionRaised': metadata(
		event('investigator.question.raised'),
		'Receive a verified Didit investigator.question.raised event.',
	),
	'investigator.automationPaused': metadata(
		event('investigator.automation.paused'),
		'Receive a verified Didit investigator.automation.paused event.',
	),
	'investigator.rfiAnswered': metadata(
		event('investigator.rfi.answered'),
		'Receive a verified Didit investigator.rfi.answered event.',
	),
	'investigator.rfiOverdue': metadata(
		event('investigator.rfi.overdue'),
		'Receive a verified Didit investigator.rfi.overdue event.',
	),
	'investigator.driftDetected': metadata(
		event('investigator.drift.detected'),
		'Receive a verified Didit investigator.drift.detected event.',
	),
	'investigator.slaBreached': metadata(
		event('investigator.sla.breached'),
		'Receive a verified Didit investigator.sla.breached event.',
	),
	'investigator.qaFailed': metadata(
		event('investigator.qa.failed'),
		'Receive a verified Didit investigator.qa.failed event.',
	),
	'investigator.externalReportReady': metadata(
		event('investigator.external.report.ready'),
		'Receive a verified Didit investigator.external.report.ready event.',
	),
	'bank.linkCompleted': metadata(
		event('bank.link.completed'),
		'Receive a verified Didit bank.link.completed event.',
	),
	'bank.linkCancelled': metadata(
		event('bank.link.cancelled'),
		'Receive a verified Didit bank.link.cancelled event.',
	),
	'bank.linkExpired': metadata(
		event('bank.link.expired'),
		'Receive a verified Didit bank.link.expired event.',
	),
	'bank.linkFailed': metadata(
		event('bank.link.failed'),
		'Receive a verified Didit bank.link.failed event.',
	),
	'bank.connectionCreated': metadata(
		event('bank.connection.created'),
		'Receive a verified Didit bank.connection.created event.',
	),
	'bank.connectionUpdated': metadata(
		event('bank.connection.updated'),
		'Receive a verified Didit bank.connection.updated event.',
	),
	'bank.connectionConsentExpiring': metadata(
		event('bank.connection.consent_expiring'),
		'Receive a verified Didit bank.connection.consent_expiring event.',
	),
	'bank.connectionRenewalRequired': metadata(
		event('bank.connection.renewal_required'),
		'Receive a verified Didit bank.connection.renewal_required event.',
	),
	'bank.connectionRenewed': metadata(
		event('bank.connection.renewed'),
		'Receive a verified Didit bank.connection.renewed event.',
	),
	'bank.connectionRevoked': metadata(
		event('bank.connection.revoked'),
		'Receive a verified Didit bank.connection.revoked event.',
	),
	'bank.connectionDeleted': metadata(
		event('bank.connection.deleted'),
		'Receive a verified Didit bank.connection.deleted event.',
	),
	'bank.connectionHistoryComplete': metadata(
		event('bank.connection.history_complete'),
		'Receive a verified Didit bank.connection.history_complete event.',
	),
	'bank.dataUpdated': metadata(
		event('bank.data.updated'),
		'Receive a verified Didit bank.data.updated event.',
	),
	'bank.syncCompleted': metadata(
		event('bank.sync.completed'),
		'Receive a verified Didit bank.sync.completed event.',
	),
	'bank.syncFailed': metadata(
		event('bank.sync.failed'),
		'Receive a verified Didit bank.sync.failed event.',
	),
	'bank.syncRecovered': metadata(
		event('bank.sync.recovered'),
		'Receive a verified Didit bank.sync.recovered event.',
	),
	'message.statusUpdated': metadata(
		event('message.status.updated'),
		'Receive a verified Didit message.status.updated event.',
	),
	'message.received': metadata(
		event('message.received'),
		'Receive a verified Didit message.received event.',
	),
	'contact.consentUpdated': metadata(
		event('contact.consent.updated'),
		'Receive a verified Didit contact.consent.updated event.',
	),
};
type Action = keyof typeof diditWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing runs before payload validation, so the request may contain any JSON shape.
function actionOf(body: unknown): Action | null {
	const value = parseBody(body);
	if (!value || typeof value !== 'object' || !('webhook_type' in value))
		return null;
	switch (value.webhook_type) {
		case 'status.updated':
			return 'session.statusUpdated';
		case 'data.updated':
			return 'session.dataUpdated';
		case 'user.status.updated':
			return 'user.statusUpdated';
		case 'user.data.updated':
			return 'user.dataUpdated';
		case 'business.status.updated':
			return 'business.statusUpdated';
		case 'business.data.updated':
			return 'business.dataUpdated';
		case 'transaction.created':
			return 'transaction.created';
		case 'transaction.status.updated':
			return 'transaction.statusUpdated';
		case 'travel_rule.status.updated':
			return 'travelRule.statusUpdated';
		case 'workflow.compliance_changed':
			return 'workflow.complianceChanged';
		case 'transaction_rule_suggestions.created':
			return 'transactionRuleSuggestions.created';
		case 'auth.signup':
			return 'auth.signup';
		case 'auth.login':
			return 'auth.login';
		case 'auth.login_failed':
			return 'auth.loginFailed';
		case 'auth.password_reset_requested':
			return 'auth.passwordResetRequested';
		case 'auth.password_reset_completed':
			return 'auth.passwordResetCompleted';
		case 'auth.mfa_changed':
			return 'auth.mfaChanged';
		case 'auth.new_device':
			return 'auth.newDevice';
		case 'auth.account_locked':
			return 'auth.accountLocked';
		case 'investigator.report.ready':
			return 'investigator.reportReady';
		case 'investigator.decision.automated':
			return 'investigator.decisionAutomated';
		case 'investigator.decision.overridden':
			return 'investigator.decisionOverridden';
		case 'investigator.decision.contested':
			return 'investigator.decisionContested';
		case 'investigator.question.raised':
			return 'investigator.questionRaised';
		case 'investigator.automation.paused':
			return 'investigator.automationPaused';
		case 'investigator.rfi.answered':
			return 'investigator.rfiAnswered';
		case 'investigator.rfi.overdue':
			return 'investigator.rfiOverdue';
		case 'investigator.drift.detected':
			return 'investigator.driftDetected';
		case 'investigator.sla.breached':
			return 'investigator.slaBreached';
		case 'investigator.qa.failed':
			return 'investigator.qaFailed';
		case 'investigator.external.report.ready':
			return 'investigator.externalReportReady';
		case 'bank.link.completed':
			return 'bank.linkCompleted';
		case 'bank.link.cancelled':
			return 'bank.linkCancelled';
		case 'bank.link.expired':
			return 'bank.linkExpired';
		case 'bank.link.failed':
			return 'bank.linkFailed';
		case 'bank.connection.created':
			return 'bank.connectionCreated';
		case 'bank.connection.updated':
			return 'bank.connectionUpdated';
		case 'bank.connection.consent_expiring':
			return 'bank.connectionConsentExpiring';
		case 'bank.connection.renewal_required':
			return 'bank.connectionRenewalRequired';
		case 'bank.connection.renewed':
			return 'bank.connectionRenewed';
		case 'bank.connection.revoked':
			return 'bank.connectionRevoked';
		case 'bank.connection.deleted':
			return 'bank.connectionDeleted';
		case 'bank.connection.history_complete':
			return 'bank.connectionHistoryComplete';
		case 'bank.data.updated':
			return 'bank.dataUpdated';
		case 'bank.sync.completed':
			return 'bank.syncCompleted';
		case 'bank.sync.failed':
			return 'bank.syncFailed';
		case 'bank.sync.recovered':
			return 'bank.syncRecovered';
		case 'message.status.updated':
			return 'message.statusUpdated';
		case 'message.received':
			return 'message.received';
		case 'contact.consent.updated':
			return 'contact.consentUpdated';
		default:
			return null;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	if (!secret?.trim() || !request.rawBody) return false;
	const ts = header(request.headers, 'x-timestamp');
	if (
		!ts ||
		!/^\d{10}$/.test(ts) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(ts)) > 300
	)
		return false;
	const value = parseBody(request.rawBody);
	if (
		!value ||
		typeof value !== 'object' ||
		!('timestamp' in value) ||
		value.timestamp !== Number(ts)
	)
		return false;
	function check(name: string, bytes: string) {
		const candidates = [
			header(request.headers, name),
			header(request.headers, name + '-previous'),
		];
		const digest = createHmac('sha256', secret).update(bytes).digest();
		return candidates.some(
			(candidate) =>
				!!candidate &&
				/^[a-fA-F0-9]{64}$/.test(candidate) &&
				timingSafeEqual(digest, Buffer.from(candidate, 'hex')),
		);
	}
	try {
		return (
			check('x-signature', request.rawBody) ||
			check('x-signature-v2', canonical(parseForSignature(request.rawBody)))
		);
	} catch {
		return false;
	}
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-timestamp') &&
		[
			'x-signature-v2',
			'x-signature',
			'x-signature-v2-previous',
			'x-signature-previous',
		].some((k) => !!header(request.headers, k)) &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<DiditContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const diditWebhooks = {
	session: {
		statusUpdated: receiver(
			'session.statusUpdated',
			diditWebhookSchemas['session.statusUpdated'].payload,
		),
		dataUpdated: receiver(
			'session.dataUpdated',
			diditWebhookSchemas['session.dataUpdated'].payload,
		),
	},
	user: {
		statusUpdated: receiver(
			'user.statusUpdated',
			diditWebhookSchemas['user.statusUpdated'].payload,
		),
		dataUpdated: receiver(
			'user.dataUpdated',
			diditWebhookSchemas['user.dataUpdated'].payload,
		),
	},
	business: {
		statusUpdated: receiver(
			'business.statusUpdated',
			diditWebhookSchemas['business.statusUpdated'].payload,
		),
		dataUpdated: receiver(
			'business.dataUpdated',
			diditWebhookSchemas['business.dataUpdated'].payload,
		),
	},
	transaction: {
		created: receiver(
			'transaction.created',
			diditWebhookSchemas['transaction.created'].payload,
		),
		statusUpdated: receiver(
			'transaction.statusUpdated',
			diditWebhookSchemas['transaction.statusUpdated'].payload,
		),
	},
	travelRule: {
		statusUpdated: receiver(
			'travelRule.statusUpdated',
			diditWebhookSchemas['travelRule.statusUpdated'].payload,
		),
	},
	workflow: {
		complianceChanged: receiver(
			'workflow.complianceChanged',
			diditWebhookSchemas['workflow.complianceChanged'].payload,
		),
	},
	transactionRuleSuggestions: {
		created: receiver(
			'transactionRuleSuggestions.created',
			diditWebhookSchemas['transactionRuleSuggestions.created'].payload,
		),
	},
	auth: {
		signup: receiver('auth.signup', diditWebhookSchemas['auth.signup'].payload),
		login: receiver('auth.login', diditWebhookSchemas['auth.login'].payload),
		loginFailed: receiver(
			'auth.loginFailed',
			diditWebhookSchemas['auth.loginFailed'].payload,
		),
		passwordResetRequested: receiver(
			'auth.passwordResetRequested',
			diditWebhookSchemas['auth.passwordResetRequested'].payload,
		),
		passwordResetCompleted: receiver(
			'auth.passwordResetCompleted',
			diditWebhookSchemas['auth.passwordResetCompleted'].payload,
		),
		mfaChanged: receiver(
			'auth.mfaChanged',
			diditWebhookSchemas['auth.mfaChanged'].payload,
		),
		newDevice: receiver(
			'auth.newDevice',
			diditWebhookSchemas['auth.newDevice'].payload,
		),
		accountLocked: receiver(
			'auth.accountLocked',
			diditWebhookSchemas['auth.accountLocked'].payload,
		),
	},
	investigator: {
		reportReady: receiver(
			'investigator.reportReady',
			diditWebhookSchemas['investigator.reportReady'].payload,
		),
		decisionAutomated: receiver(
			'investigator.decisionAutomated',
			diditWebhookSchemas['investigator.decisionAutomated'].payload,
		),
		decisionOverridden: receiver(
			'investigator.decisionOverridden',
			diditWebhookSchemas['investigator.decisionOverridden'].payload,
		),
		decisionContested: receiver(
			'investigator.decisionContested',
			diditWebhookSchemas['investigator.decisionContested'].payload,
		),
		questionRaised: receiver(
			'investigator.questionRaised',
			diditWebhookSchemas['investigator.questionRaised'].payload,
		),
		automationPaused: receiver(
			'investigator.automationPaused',
			diditWebhookSchemas['investigator.automationPaused'].payload,
		),
		rfiAnswered: receiver(
			'investigator.rfiAnswered',
			diditWebhookSchemas['investigator.rfiAnswered'].payload,
		),
		rfiOverdue: receiver(
			'investigator.rfiOverdue',
			diditWebhookSchemas['investigator.rfiOverdue'].payload,
		),
		driftDetected: receiver(
			'investigator.driftDetected',
			diditWebhookSchemas['investigator.driftDetected'].payload,
		),
		slaBreached: receiver(
			'investigator.slaBreached',
			diditWebhookSchemas['investigator.slaBreached'].payload,
		),
		qaFailed: receiver(
			'investigator.qaFailed',
			diditWebhookSchemas['investigator.qaFailed'].payload,
		),
		externalReportReady: receiver(
			'investigator.externalReportReady',
			diditWebhookSchemas['investigator.externalReportReady'].payload,
		),
	},
	bank: {
		linkCompleted: receiver(
			'bank.linkCompleted',
			diditWebhookSchemas['bank.linkCompleted'].payload,
		),
		linkCancelled: receiver(
			'bank.linkCancelled',
			diditWebhookSchemas['bank.linkCancelled'].payload,
		),
		linkExpired: receiver(
			'bank.linkExpired',
			diditWebhookSchemas['bank.linkExpired'].payload,
		),
		linkFailed: receiver(
			'bank.linkFailed',
			diditWebhookSchemas['bank.linkFailed'].payload,
		),
		connectionCreated: receiver(
			'bank.connectionCreated',
			diditWebhookSchemas['bank.connectionCreated'].payload,
		),
		connectionUpdated: receiver(
			'bank.connectionUpdated',
			diditWebhookSchemas['bank.connectionUpdated'].payload,
		),
		connectionConsentExpiring: receiver(
			'bank.connectionConsentExpiring',
			diditWebhookSchemas['bank.connectionConsentExpiring'].payload,
		),
		connectionRenewalRequired: receiver(
			'bank.connectionRenewalRequired',
			diditWebhookSchemas['bank.connectionRenewalRequired'].payload,
		),
		connectionRenewed: receiver(
			'bank.connectionRenewed',
			diditWebhookSchemas['bank.connectionRenewed'].payload,
		),
		connectionRevoked: receiver(
			'bank.connectionRevoked',
			diditWebhookSchemas['bank.connectionRevoked'].payload,
		),
		connectionDeleted: receiver(
			'bank.connectionDeleted',
			diditWebhookSchemas['bank.connectionDeleted'].payload,
		),
		connectionHistoryComplete: receiver(
			'bank.connectionHistoryComplete',
			diditWebhookSchemas['bank.connectionHistoryComplete'].payload,
		),
		dataUpdated: receiver(
			'bank.dataUpdated',
			diditWebhookSchemas['bank.dataUpdated'].payload,
		),
		syncCompleted: receiver(
			'bank.syncCompleted',
			diditWebhookSchemas['bank.syncCompleted'].payload,
		),
		syncFailed: receiver(
			'bank.syncFailed',
			diditWebhookSchemas['bank.syncFailed'].payload,
		),
		syncRecovered: receiver(
			'bank.syncRecovered',
			diditWebhookSchemas['bank.syncRecovered'].payload,
		),
	},
	message: {
		statusUpdated: receiver(
			'message.statusUpdated',
			diditWebhookSchemas['message.statusUpdated'].payload,
		),
		received: receiver(
			'message.received',
			diditWebhookSchemas['message.received'].payload,
		),
	},
	contact: {
		consentUpdated: receiver(
			'contact.consentUpdated',
			diditWebhookSchemas['contact.consentUpdated'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<DiditContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<DiditContext, T, T>,
	hooks?: {
		before?: (
			ctx: DiditContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: DiditContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: DiditContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };

			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// A working key returned by the hook cannot invalidate this verified request.

			verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: DiditPluginOptions['webhookHooks'],
): DiditPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		session: {
			statusUpdated: guard(
				diditWebhooks.session.statusUpdated,
				hooks.session?.statusUpdated,
			),
			dataUpdated: guard(
				diditWebhooks.session.dataUpdated,
				hooks.session?.dataUpdated,
			),
		},
		user: {
			statusUpdated: guard(
				diditWebhooks.user.statusUpdated,
				hooks.user?.statusUpdated,
			),
			dataUpdated: guard(
				diditWebhooks.user.dataUpdated,
				hooks.user?.dataUpdated,
			),
		},
		business: {
			statusUpdated: guard(
				diditWebhooks.business.statusUpdated,
				hooks.business?.statusUpdated,
			),
			dataUpdated: guard(
				diditWebhooks.business.dataUpdated,
				hooks.business?.dataUpdated,
			),
		},
		transaction: {
			created: guard(
				diditWebhooks.transaction.created,
				hooks.transaction?.created,
			),
			statusUpdated: guard(
				diditWebhooks.transaction.statusUpdated,
				hooks.transaction?.statusUpdated,
			),
		},
		travelRule: {
			statusUpdated: guard(
				diditWebhooks.travelRule.statusUpdated,
				hooks.travelRule?.statusUpdated,
			),
		},
		workflow: {
			complianceChanged: guard(
				diditWebhooks.workflow.complianceChanged,
				hooks.workflow?.complianceChanged,
			),
		},
		transactionRuleSuggestions: {
			created: guard(
				diditWebhooks.transactionRuleSuggestions.created,
				hooks.transactionRuleSuggestions?.created,
			),
		},
		auth: {
			signup: guard(diditWebhooks.auth.signup, hooks.auth?.signup),
			login: guard(diditWebhooks.auth.login, hooks.auth?.login),
			loginFailed: guard(
				diditWebhooks.auth.loginFailed,
				hooks.auth?.loginFailed,
			),
			passwordResetRequested: guard(
				diditWebhooks.auth.passwordResetRequested,
				hooks.auth?.passwordResetRequested,
			),
			passwordResetCompleted: guard(
				diditWebhooks.auth.passwordResetCompleted,
				hooks.auth?.passwordResetCompleted,
			),
			mfaChanged: guard(diditWebhooks.auth.mfaChanged, hooks.auth?.mfaChanged),
			newDevice: guard(diditWebhooks.auth.newDevice, hooks.auth?.newDevice),
			accountLocked: guard(
				diditWebhooks.auth.accountLocked,
				hooks.auth?.accountLocked,
			),
		},
		investigator: {
			reportReady: guard(
				diditWebhooks.investigator.reportReady,
				hooks.investigator?.reportReady,
			),
			decisionAutomated: guard(
				diditWebhooks.investigator.decisionAutomated,
				hooks.investigator?.decisionAutomated,
			),
			decisionOverridden: guard(
				diditWebhooks.investigator.decisionOverridden,
				hooks.investigator?.decisionOverridden,
			),
			decisionContested: guard(
				diditWebhooks.investigator.decisionContested,
				hooks.investigator?.decisionContested,
			),
			questionRaised: guard(
				diditWebhooks.investigator.questionRaised,
				hooks.investigator?.questionRaised,
			),
			automationPaused: guard(
				diditWebhooks.investigator.automationPaused,
				hooks.investigator?.automationPaused,
			),
			rfiAnswered: guard(
				diditWebhooks.investigator.rfiAnswered,
				hooks.investigator?.rfiAnswered,
			),
			rfiOverdue: guard(
				diditWebhooks.investigator.rfiOverdue,
				hooks.investigator?.rfiOverdue,
			),
			driftDetected: guard(
				diditWebhooks.investigator.driftDetected,
				hooks.investigator?.driftDetected,
			),
			slaBreached: guard(
				diditWebhooks.investigator.slaBreached,
				hooks.investigator?.slaBreached,
			),
			qaFailed: guard(
				diditWebhooks.investigator.qaFailed,
				hooks.investigator?.qaFailed,
			),
			externalReportReady: guard(
				diditWebhooks.investigator.externalReportReady,
				hooks.investigator?.externalReportReady,
			),
		},
		bank: {
			linkCompleted: guard(
				diditWebhooks.bank.linkCompleted,
				hooks.bank?.linkCompleted,
			),
			linkCancelled: guard(
				diditWebhooks.bank.linkCancelled,
				hooks.bank?.linkCancelled,
			),
			linkExpired: guard(
				diditWebhooks.bank.linkExpired,
				hooks.bank?.linkExpired,
			),
			linkFailed: guard(diditWebhooks.bank.linkFailed, hooks.bank?.linkFailed),
			connectionCreated: guard(
				diditWebhooks.bank.connectionCreated,
				hooks.bank?.connectionCreated,
			),
			connectionUpdated: guard(
				diditWebhooks.bank.connectionUpdated,
				hooks.bank?.connectionUpdated,
			),
			connectionConsentExpiring: guard(
				diditWebhooks.bank.connectionConsentExpiring,
				hooks.bank?.connectionConsentExpiring,
			),
			connectionRenewalRequired: guard(
				diditWebhooks.bank.connectionRenewalRequired,
				hooks.bank?.connectionRenewalRequired,
			),
			connectionRenewed: guard(
				diditWebhooks.bank.connectionRenewed,
				hooks.bank?.connectionRenewed,
			),
			connectionRevoked: guard(
				diditWebhooks.bank.connectionRevoked,
				hooks.bank?.connectionRevoked,
			),
			connectionDeleted: guard(
				diditWebhooks.bank.connectionDeleted,
				hooks.bank?.connectionDeleted,
			),
			connectionHistoryComplete: guard(
				diditWebhooks.bank.connectionHistoryComplete,
				hooks.bank?.connectionHistoryComplete,
			),
			dataUpdated: guard(
				diditWebhooks.bank.dataUpdated,
				hooks.bank?.dataUpdated,
			),
			syncCompleted: guard(
				diditWebhooks.bank.syncCompleted,
				hooks.bank?.syncCompleted,
			),
			syncFailed: guard(diditWebhooks.bank.syncFailed, hooks.bank?.syncFailed),
			syncRecovered: guard(
				diditWebhooks.bank.syncRecovered,
				hooks.bank?.syncRecovered,
			),
		},
		message: {
			statusUpdated: guard(
				diditWebhooks.message.statusUpdated,
				hooks.message?.statusUpdated,
			),
			received: guard(diditWebhooks.message.received, hooks.message?.received),
		},
		contact: {
			consentUpdated: guard(
				diditWebhooks.contact.consentUpdated,
				hooks.contact?.consentUpdated,
			),
		},
	};
}
