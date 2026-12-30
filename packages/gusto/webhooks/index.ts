import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { GustoContext } from '../index';

// Gusto webhooks (docs.gusto.com/app-integrations/docs/webhooks, the event
// pages under it, and the Embedded Payroll webhooks guide, "Secure your webhook
// endpoint"):
// - One subscription per partner app, made in the Developer Portal or with a
//   system access token, for a list of subscription types (Employee, Payroll,
//   ...). Every event names the company it belongs to in `resource_uuid`
//   (`resource_type` is always Company) and the changed record in
//   `entity_type` / `entity_uuid`; the body holds ids only.
// - When the subscription is created, Gusto POSTs `{ verification_token,
//   webhook_subscription_uuid }` to its URL. The token has to be sent back
//   through Gusto's verify call before events flow, and it is the key Gusto
//   signs every event with: `X-Gusto-Signature` is the HMAC-SHA256 of the
//   body keyed by the token. Gusto's guide doesn't name the encoding, so hex
//   and base64 are both accepted.
// - Gusto expects a 2xx within 10 seconds and retries up to 16 times over 3
//   days; events can arrive more than once and out of order (`uuid` and
//   `timestamp` tell them apart).

const SIGNATURE_HEADER = 'x-gusto-signature';

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

/** A matcher gets the raw request (`body`); a handler gets `rawBody` and `payload`. */
type BodySource = { body?: unknown; rawBody?: string; payload?: unknown };

// `unknown` because a webhook body is untrusted JSON until a schema parses it.
function bodyOf(request: BodySource): unknown {
	const value = request.rawBody ?? request.body ?? request.payload;
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

// `unknown` because the body is narrowed field by field.
function fieldOf(body: unknown, name: string): unknown {
	return typeof body === 'object' && body !== null && !Array.isArray(body)
		? (body as Record<string, unknown>)[name]
		: undefined;
}

/** The verification tokens in a stored secret, one per subscription (separated by spaces, commas or new lines). */
export function gustoWebhookSecrets(secret: string): string[] {
	return secret.split(/[\s,]+/).filter(Boolean);
}

/**
 * Checks `X-Gusto-Signature` against the HMAC-SHA256 of the raw body keyed by
 * each stored verification token (hex or base64), in constant time.
 */
export function verifyGustoSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	const keys = gustoWebhookSecrets(secret ?? '');
	if (!signature || !keys.length || request.rawBody === undefined) {
		return false;
	}
	const candidates: Buffer[] = [];
	if (/^[0-9a-f]{64}$/i.test(signature)) {
		candidates.push(Buffer.from(signature, 'hex'));
	}
	if (/^[A-Za-z0-9+/]{43}=$/.test(signature)) {
		candidates.push(Buffer.from(signature, 'base64'));
	}
	if (!candidates.length) return false;
	for (const key of keys) {
		const digest = createHmac('sha256', key).update(request.rawBody).digest();
		if (candidates.some((candidate) => timingSafeEqual(candidate, digest))) {
			return true;
		}
	}
	return false;
}

/** Every event: ids only, as Gusto's event pages show. */
export const GustoWebhookEventSchema = z.looseObject({
	uuid: z.string().optional(),
	event_type: z.string(),
	resource_type: z.string().optional(),
	resource_id: z.number().optional(),
	resource_uuid: z.string().optional(),
	entity_type: z.string().optional(),
	entity_id: z.number().optional(),
	entity_uuid: z.string().optional(),
	timestamp: z.number().optional(),
});

export type GustoWebhookEvent = z.output<typeof GustoWebhookEventSchema>;

/** The verification request Gusto sends to a new subscription's URL, without its token. */
export const GustoVerificationSchema = z.object({
	webhookSubscriptionUuid: z.string(),
});

export const GUSTO_WEBHOOK_GROUPS = {
	bankAccounts: {
		subscriptionType: 'BankAccount',
		events: [
			'company.bank_account.created',
			'company.bank_account.ready_for_verification',
			'company.bank_account.updated',
			'company.bank_account.deleted',
			'contractor.bank_account.created',
			'contractor.bank_account.updated',
			'contractor.bank_account.deleted',
			'employee.bank_account.created',
			'employee.bank_account.updated',
			'employee.bank_account.deleted',
		],
	},
	companies: {
		subscriptionType: 'Company',
		events: [
			'company.updated',
			'company.provisioned',
			'company.deprovisioned',
			'company.partner_authorized',
			'company.migrated',
			'company.approved',
			'company.needs_approval',
			'company.not_approved',
			'company.onboarded',
			'company.suspended',
			'company.suspended_effective',
			'company.unsuspended',
			'company.payroll_transfer_completed',
			'company.marked_as_high_risk_business',
			'company.marked_as_marijuana_business',
		],
	},
	companyBenefits: {
		subscriptionType: 'CompanyBenefit',
		events: [
			'company_benefit.created',
			'company_benefit.updated',
			'company_benefit.deleted',
		],
	},
	contractors: {
		subscriptionType: 'Contractor',
		events: [
			'contractor.created',
			'contractor.updated',
			'contractor.onboarded',
			'contractor.deactivated',
			'contractor.deactivation_effective',
			'contractor.deactivation_cancelled',
			'contractor.reactivated',
			'contractor.reactivation_effective',
			'contractor.reactivation_cancelled',
			'contractor.deleted',
			'contractor.marked_for_self_onboarding',
			'contractor.self_onboarding_completed',
			'contractor.payment_method_type_updated',
			'contractor.payment_method.deleted',
		],
	},
	contractorPayments: {
		subscriptionType: 'ContractorPayment',
		events: ['contractor_payment.created', 'contractor_payment.cancelled'],
	},
	employees: {
		subscriptionType: 'Employee',
		events: [
			'employee.created',
			'employee.updated',
			'employee.onboarded',
			'employee.marked_for_self_onboarding',
			'employee.self_onboarding_completed',
			'employee.terminated',
			'employee.termination_effective',
			'employee.termination_cancelled',
			'employee.rehired',
			'employee.rehire_effective',
			'employee.rehire_cancelled',
			'employee.deleted',
			'employee.payment_method_type_updated',
			'employee.payment_method.deleted',
			'employee.invited_to_partner_portal',
		],
	},
	employeeBenefits: {
		subscriptionType: 'EmployeeBenefit',
		events: [
			'employee_benefit.created',
			'employee_benefit.updated',
			'employee_benefit.deleted',
		],
	},
	employeeHomeAddresses: {
		subscriptionType: 'EmployeeHomeAddress',
		events: [
			'employee.home_address.created',
			'employee.home_address.updated',
			'employee.home_address.deleted',
		],
	},
	employeeWorkAddresses: {
		subscriptionType: 'EmployeeWorkAddress',
		events: [
			'employee.work_address.created',
			'employee.work_address.updated',
			'employee.work_address.deleted',
		],
	},
	compensations: {
		subscriptionType: 'EmployeeJobCompensation',
		events: [
			'employee_job_compensation.created',
			'employee_job_compensation.updated',
			'employee_job_compensation.deleted',
		],
	},
	externalPayrolls: {
		subscriptionType: 'ExternalPayroll',
		events: [
			'external_payroll.created',
			'external_payroll.updated',
			'external_payroll.deleted',
		],
	},
	fastAchConfigs: {
		subscriptionType: 'FastAchConfig',
		events: ['fast_ach_config.deactivated', 'fast_ach_config.activated'],
	},
	forms: {
		subscriptionType: 'Form',
		events: [
			'company.form.created',
			'company.form.updated',
			'company.form.signed',
			'contractor.form.created',
			'contractor.form.updated',
			'contractor.form.signed',
			'employee.form.created',
			'employee.form.updated',
			'employee.form.signed',
		],
	},
	locations: {
		subscriptionType: 'Location',
		events: ['location.created', 'location.updated'],
	},
	paySchedules: {
		subscriptionType: 'PaySchedule',
		events: ['pay_schedule.created', 'pay_schedule.updated'],
	},
	payrolls: {
		subscriptionType: 'Payroll',
		events: [
			'payroll.created',
			'payroll.updated',
			'payroll.deleted',
			'payroll.calculated',
			'payroll.submitted',
			'payroll.processed',
			'payroll.processing_failed',
			'payroll.paid',
			'payroll.reversed',
			'payroll.partially_reversed',
			'payroll.cancelled',
		],
	},
	signatories: {
		subscriptionType: 'Signatory',
		events: [
			'signatory.created',
			'signatory.updated',
			'signatory.deleted',
			'signatory.marked_for_invite',
		],
	},
	timeSheetBatches: {
		subscriptionType: 'TimeSheetsBatch',
		events: ['time_sheets_batch.processing', 'time_sheets_batch.completed'],
	},
} as const;

type GroupName = keyof typeof GUSTO_WEBHOOK_GROUPS;

/** Every event type Gusto documents, for subscriptions. */
export const GUSTO_WEBHOOK_EVENTS: readonly string[] = Object.values(
	GUSTO_WEBHOOK_GROUPS,
).flatMap((group) => group.events);

const EVENT_TYPES = new Set(GUSTO_WEBHOOK_EVENTS);

function eventTypeOf(request: BodySource) {
	const type = fieldOf(bodyOf(request), 'event_type');
	return typeof type === 'string' ? type : undefined;
}

function isVerification(request: BodySource) {
	const body = bodyOf(request);
	return (
		typeof fieldOf(body, 'verification_token') === 'string' &&
		typeof fieldOf(body, 'webhook_subscription_uuid') === 'string' &&
		fieldOf(body, 'event_type') === undefined
	);
}

/**
 * Core's messages for a tenant that has stored nothing yet: no account row
 * (the default tenant set up from options) or an account without its key.
 */
const NOTHING_STORED =
	/^(No DEK found for account|Account not found for tenant)/;

/**
 * The company this tenant connected (`company_uuid`, stored at sign-in), or
 * undefined when none is stored. Any other failure to read it is thrown
 * (Y96): the delivery is then answered 5xx for Gusto to retry, never taken
 * as "no company stored", which would accept any company's event.
 */
async function storedCompany(ctx: GustoContext): Promise<string | undefined> {
	const keys = ctx.keys as
		| { get_company_uuid?: () => Promise<string | null | undefined> }
		| undefined;
	let company: string | null | undefined;
	try {
		company = await keys?.get_company_uuid?.();
	} catch (error) {
		if (error instanceof Error && NOTHING_STORED.test(error.message)) {
			return undefined;
		}
		throw error;
	}
	return typeof company === 'string' && company.length > 0
		? company
		: undefined;
}

function eventWebhook(
	group: GroupName,
): CorsairWebhook<GustoContext, unknown, GustoWebhookEvent> {
	const types = new Set<string>(GUSTO_WEBHOOK_GROUPS[group].events);
	return {
		// Routes on the body's `event_type`: Hub keeps the body for retries and
		// replays but drops `X-Gusto-Signature`.
		match: (request) => {
			const type = eventTypeOf(request);
			return type !== undefined && types.has(type);
		},
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyGustoSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Gusto signature',
				};
			}
			const parsed = GustoWebhookEventSchema.safeParse(bodyOf(request));
			if (!parsed.success || !types.has(parsed.data.event_type)) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Gusto ${GUSTO_WEBHOOK_GROUPS[group].subscriptionType} event`,
				};
			}
			// Every tenant checks signatures with the app's one key, so a delivery
			// sent to a named tenant must also name that tenant's company.
			let company: string | undefined;
			try {
				company = await storedCompany(ctx);
			} catch {
				// Our storage failed, not the delivery: Gusto retries a 5xx (Y96).
				return {
					success: false,
					statusCode: 503,
					error:
						"The tenant's stored Gusto company could not be read; the event was not taken, so Gusto can send it again",
				};
			}
			if (company !== undefined && company !== parsed.data.resource_uuid) {
				return {
					success: false,
					statusCode: 403,
					error: 'Gusto event names a company this tenant is not connected to',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

/**
 * Gusto's check of a new subscription's URL. The request is unsigned (the
 * token it carries is the signing key, not yet confirmed), so it is answered
 * 200 and the token never goes into the event data. The plugin's
 * `onVerificationToken` option receives it, to store as the integration's
 * `webhook_secret` and send back through Gusto's verify call.
 */
const verification: CorsairWebhook<
	GustoContext,
	unknown,
	z.output<typeof GustoVerificationSchema>
> = {
	match: (request) => isVerification(request),
	handler: async (ctx, request) => {
		const body = bodyOf(request);
		const token = fieldOf(body, 'verification_token');
		const subscription = fieldOf(body, 'webhook_subscription_uuid');
		if (
			typeof token !== 'string' ||
			typeof subscription !== 'string' ||
			token.length === 0 ||
			token.length > 512 ||
			subscription.length > 128
		) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Gusto verification request',
			};
		}
		const receive = (
			ctx.options as
				| { onVerificationToken?: GustoVerificationTokenHandler }
				| undefined
		)?.onVerificationToken;
		if (receive) {
			await receive({
				webhookSubscriptionUuid: subscription,
				verificationToken: token,
			});
		}
		return { success: true, data: { webhookSubscriptionUuid: subscription } };
	},
};

/** Receives the token from Gusto's verification request (the subscription's signing key). */
export type GustoVerificationTokenHandler = (received: {
	webhookSubscriptionUuid: string;
	verificationToken: string;
}) => void | Promise<void>;

export const gustoWebhooksNested = {
	subscriptions: { verification },
	bankAccounts: { event: eventWebhook('bankAccounts') },
	companies: { event: eventWebhook('companies') },
	companyBenefits: { event: eventWebhook('companyBenefits') },
	contractors: { event: eventWebhook('contractors') },
	contractorPayments: { event: eventWebhook('contractorPayments') },
	employees: { event: eventWebhook('employees') },
	employeeBenefits: { event: eventWebhook('employeeBenefits') },
	employeeHomeAddresses: { event: eventWebhook('employeeHomeAddresses') },
	employeeWorkAddresses: { event: eventWebhook('employeeWorkAddresses') },
	compensations: { event: eventWebhook('compensations') },
	externalPayrolls: { event: eventWebhook('externalPayrolls') },
	fastAchConfigs: { event: eventWebhook('fastAchConfigs') },
	forms: { event: eventWebhook('forms') },
	locations: { event: eventWebhook('locations') },
	paySchedules: { event: eventWebhook('paySchedules') },
	payrolls: { event: eventWebhook('payrolls') },
	signatories: { event: eventWebhook('signatories') },
	timeSheetBatches: { event: eventWebhook('timeSheetBatches') },
};

function eventSchema(group: GroupName) {
	const { subscriptionType, events } = GUSTO_WEBHOOK_GROUPS[group];
	return {
		description: `A Gusto ${subscriptionType} event: ${events.map((type) => `\`${type}\``).join(', ')}. The body holds ids only (resource_uuid is the company).`,
		payload: GustoWebhookEventSchema,
	};
}

export const gustoWebhookSchemas = {
	'subscriptions.verification': {
		description:
			'Gusto sent the verification request of a new webhook subscription. Its token goes only to the onVerificationToken option.',
		payload: GustoVerificationSchema,
	},
	'bankAccounts.event': eventSchema('bankAccounts'),
	'companies.event': eventSchema('companies'),
	'companyBenefits.event': eventSchema('companyBenefits'),
	'contractors.event': eventSchema('contractors'),
	'contractorPayments.event': eventSchema('contractorPayments'),
	'employees.event': eventSchema('employees'),
	'employeeBenefits.event': eventSchema('employeeBenefits'),
	'employeeHomeAddresses.event': eventSchema('employeeHomeAddresses'),
	'employeeWorkAddresses.event': eventSchema('employeeWorkAddresses'),
	'compensations.event': eventSchema('compensations'),
	'externalPayrolls.event': eventSchema('externalPayrolls'),
	'fastAchConfigs.event': eventSchema('fastAchConfigs'),
	'forms.event': eventSchema('forms'),
	'locations.event': eventSchema('locations'),
	'paySchedules.event': eventSchema('paySchedules'),
	'payrolls.event': eventSchema('payrolls'),
	'signatories.event': eventSchema('signatories'),
	'timeSheetBatches.event': eventSchema('timeSheetBatches'),
} as const;

/**
 * Claims a Gusto delivery: a signed event of a documented type, or the
 * verification request of a new subscription (unsigned). Hub names the plugin
 * on retries, which carry no signature header.
 */
export function matchGustoWebhook(request: RawWebhookRequest): boolean {
	if (isVerification(request)) return true;
	const type = eventTypeOf(request);
	return (
		header(request.headers, SIGNATURE_HEADER) !== undefined &&
		type !== undefined &&
		EVENT_TYPES.has(type)
	);
}

/** The company an event belongs to: `resource_uuid`, which every Gusto event carries. */
export function matchGustoTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = bodyOf(request);
	const uuid = fieldOf(body, 'resource_uuid');
	const type = fieldOf(body, 'resource_type');
	if (typeof uuid !== 'string' || uuid.length === 0 || uuid.length > 64) {
		return null;
	}
	if (type !== undefined && type !== 'Company') return null;
	return { linkType: 'company_uuid', externalId: uuid };
}
