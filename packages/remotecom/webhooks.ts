import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from './client';
import { send, sendAuthorized } from './client';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { RemotecomContext, RemotecomPluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'timeOff.requested': 'timeoff.requested',
	'timeOff.approved': 'timeoff.approved',
	'timeOff.declined': 'timeoff.declined',
	'timeOff.canceled': 'timeoff.canceled',
	'timeOff.cancellationRequested': 'timeoff.cancellation_requested',
	'timeOff.updated': 'timeoff.updated',
	'timeOff.dateChanged': 'timeoff.date_changed',
	'timeOff.started': 'timeoff.started',
	'timeOff.taken': 'timeoff.taken',
	'expenses.submitted': 'expense.submitted',
	'expenses.approved': 'expense.approved',
	'expenses.declined': 'expense.declined',
	'expenses.reimbursed': 'expense.reimbursed',
	'expenses.updated': 'expense.updated',
	'expenses.deleted': 'expense.deleted',
	'timesheets.submitted': 'timesheet.submitted',
	'payslips.released': 'payslip.released',
	'incentives.created': 'incentive.created',
	'incentives.updated': 'incentive.updated',
	'incentives.deleted': 'incentive.deleted',
	'incentives.processingStarted': 'incentive.processing_started',
	'incentives.paid': 'incentive.paid',
	'contractorInvoices.issued': 'contractor_invoice.issued',
	'contractorInvoices.employerPaid': 'contractor_invoice.employer_paid',
	'contractorInvoices.paymentInitiated': 'contractor_invoice.payment_initiated',
	'contractorInvoices.paidOut': 'contractor_invoice.paid_out',
	'contractorInvoices.payOutFailed': 'contractor_invoice.pay_out_failed',
	'contractorInvoices.fundsReturned': 'contractor_invoice.funds_returned',
	'billing.issued': 'billing_document.issued',
	'offboardings.submitted': 'offboarding.submitted',
	'offboardings.reviewStarted': 'offboarding.review_started',
	'offboardings.submittedToPayroll': 'offboarding.submitted_to_payroll',
	'offboardings.completed': 'offboarding.completed',
	'offboardings.deleted': 'offboarding.deleted',
	'contractAmendments.submitted': 'contract_amendment.submitted',
	'contractAmendments.reviewStarted': 'contract_amendment.review_started',
	'contractAmendments.done': 'contract_amendment.done',
	'contractAmendments.canceled': 'contract_amendment.canceled',
	'contractAmendments.deleted': 'contract_amendment.deleted',
	'contracts.activeContractUpdated':
		'employment_contract.active_contract_updated',
	'onboarding.started': 'employment.onboarding.started',
	'onboarding.completed': 'employment.onboarding.completed',
	'onboarding.cancelled': 'employment.onboarding.cancelled',
	'onboarding.taskCompleted': 'employment.onboarding_task.completed',
	'employments.statusUpdated': 'employment.status.updated',
	'employments.detailsUpdated': 'employment.details.updated',
	'employments.startDateChanged': 'employment.start_date.changed',
	'employments.workEmailUpdated': 'employment.work_email.updated',
	'employments.userStatusInvited': 'employment.user_status.invited',
	'employments.userStatusActivated': 'employment.user_status.activated',
	'employments.userStatusDeactivated': 'employment.user_status.deactivated',
	'employments.employmentAgreementAvailable':
		'employment.employment_agreement.available',
	'employments.probationPeriodEndingReminderSent':
		'employment.probation.period_ending_reminder_sent',
	'customFields.valueUpdated': 'custom_field.value_updated',
	'travelLetters.requested': 'travel_letter.requested',
	'workAuthorizations.requested': 'work_authorization.requested',
	'managers.created': 'company.manager_created',
	'managers.deleted': 'company.manager_deleted',
} as const;
const about: Record<Event, string> = {
	'timeOff.requested': 'Sent when a timeoff is requested.',
	'timeOff.approved': 'Sent when a timeoff is set as approved.',
	'timeOff.declined': 'Sent when a timeoff is declined.',
	'timeOff.canceled': 'Sent when a timeoff has status changed to cancelled.',
	'timeOff.cancellationRequested':
		'Sent when an approved timeoff cancellation is requested.',
	'timeOff.updated': 'Sent when a timeoff is updated.',
	'timeOff.dateChanged': 'Sent when a timeoff has its date changed.',
	'timeOff.started': 'Sent when a timeoff has started.',
	'timeOff.taken': 'Sent when a timeoff is set as taken.',
	'expenses.submitted': 'Sent when an expense is submitted by an employee.',
	'expenses.approved': 'Sent when an expense is approved.',
	'expenses.declined': 'Sent when an expense is declined.',
	'expenses.reimbursed': 'Sent when an expense is reimbursed.',
	'expenses.updated': 'Sent whenever an expense is updated.',
	'expenses.deleted':
		'Sent when an expense is deleted by a team member or an admin.',
	'timesheets.submitted': 'Sent when a timesheet is submitted by an employee.',
	'payslips.released':
		'Sent when a payslip is ready and available for an employee. It is not sent for payslips of test payrolls (payroll run type parallel).',
	'incentives.created': 'Sent when an incentive is created.',
	'incentives.updated': 'Sent whenever an incentive is updated.',
	'incentives.deleted': 'Sent whenever an incentive is deleted.',
	'incentives.processingStarted':
		'Sent when an incentive has its processing started.',
	'incentives.paid': 'Sent whenever an incentive is paid.',
	'contractorInvoices.issued':
		'Sent when a contractor invoice is issued for the first time — either submitted by the contractor on creation, or transitioned out of draft. The payload is stateless. Use the contractor invoice ID and employment ID to retrieve current details.',
	'contractorInvoices.employerPaid':
		"Sent when Remote has confirmed receipt of the employer's funds for a contractor invoice (the associated outstanding payment moves to paid_in). Payout to the contractor has not happened yet. The payload is stateless. Use the contractor invoice ID and employment ID to retrieve current details.",
	'contractorInvoices.paymentInitiated':
		'Sent when an employer initiates payment on a contractor invoice for the first time (transition to pending_payment from issued or approved). The payload is stateless. Use the contractor invoice ID and employment ID to retrieve current details.',
	'contractorInvoices.paidOut':
		'Sent when a contractor invoice has been paid out — funds have been delivered to the contractor. This is the terminal lifecycle event. The payload is stateless. Use the contractor invoice ID and employment ID to retrieve current details.',
	'contractorInvoices.payOutFailed':
		"Sent when the payout of a contractor invoice fails — the funds could not be sent to the contractor, for example because of an issue with the contractor's bank details. It is sent once per invoice: if a retry fails again, the event is not sent again. The payload is stateless. Use the contractor invoice ID and employment ID to retrieve current details.",
	'contractorInvoices.fundsReturned':
		"Sent when the payout of a contractor invoice is returned — the funds were sent but the contractor's bank rejected them, for example because of incorrect bank details. It is sent once per invoice: if a retry fails or is returned again, the event is not sent again. The payload is stateless. Use the contractor invoice ID and employment ID to retrieve current details.",
	'billing.issued':
		'Sent when a new billing document is issued to the company.',
	'offboardings.submitted':
		'Sent when an offboarding is created, either from a submitted offboarding request or by Remote (for example automatically, when a fixed-term contract is ending).',
	'offboardings.reviewStarted':
		'Sent whenever an offboarding request starts being reviewed.',
	'offboardings.submittedToPayroll':
		'Sent when an offboarding request has been submitted to payroll.',
	'offboardings.completed': 'Sent when an offboarding request is completed.',
	'offboardings.deleted': 'Sent whenever an offboarding request is deleted.',
	'contractAmendments.submitted':
		'Sent whenever a contract amendment request status is updated to submitted.',
	'contractAmendments.reviewStarted':
		"Sent whenever a contract amendment request status is updated to 'in review'.",
	'contractAmendments.done':
		'Sent whenever a contract amendment status is updated to done.',
	'contractAmendments.canceled':
		'Sent whenever a contract amendment request status is updated to canceled.',
	'contractAmendments.deleted':
		'Sent whenever a contract amendment request status is updated to deleted.',
	'contracts.activeContractUpdated':
		'Sent whenever a new contract becomes active for an employment.',
	'onboarding.started': 'Sent when an employment onboarding is started.',
	'onboarding.completed':
		'Sent when an employment onboarding is completed and the employment is set to active. An onboarding is considered complete when the employee finishes their self-enrollment and has completed all the onboarding tasks assigned to them (Personal profile, Administrative details, Emergency contact, Supporting documentation, etc).',
	'onboarding.cancelled': 'Sent when an employment onboarding is cancelled.',
	'onboarding.taskCompleted':
		'Sent everytime an employment onboarding task (Personal profile, Administrative details, Emergency contact, Supporting documentation, etc) is completed by an employee during the self-enrollment.',
	'employments.statusUpdated': 'Sent when the employment status is updated.',
	'employments.detailsUpdated':
		'Sent whenever an employment department or manager is updated.',
	'employments.startDateChanged':
		'Sent when the start date of an employment is changed.',
	'employments.workEmailUpdated':
		'Sent when an employment work email is updated.',
	'employments.userStatusInvited':
		'Sent when an employment user status is updated to invited.',
	'employments.userStatusActivated':
		'Sent whenever an employment user is updated to the active status.',
	'employments.userStatusDeactivated':
		'Sent whenever an employment user is updated to the inactive status.',
	'employments.employmentAgreementAvailable':
		'Sent when an employment agreement is available for a user.',
	'employments.probationPeriodEndingReminderSent':
		"Sent when an employee probation period is nearing it's end, it is triggered 30 days and 7 days before the probation period ends.",
	'customFields.valueUpdated': 'Sent when a custom field value is updated.',
	'travelLetters.requested':
		'Sent when a travel letter authorization is requested.',
	'workAuthorizations.requested':
		'Sent when a work authorization is requested.',
	'managers.created': 'Sent when a company manager is created.',
	'managers.deleted': 'Sent when a company manager is deleted.',
};
const describe = (event: Event) => about[event];
const id = z.string().nullish();
// Remote sends the event, the company and the IDs of the records it is about.
const payload = z.looseObject({
	event_type: z.string(),
	company_id: id,
	employment_id: id,
	timeoff_id: id,
	expense_id: id,
	timesheet_id: id,
	payslip_id: id,
	incentive_id: id,
	contractor_invoice_id: id,
	billing_document_id: id,
	offboarding_id: id,
	offboarding_request_id: id,
	employment_request_id: id,
	contract_id: id,
	file_id: id,
	custom_field_id: id,
	travel_letter_id: id,
	work_authorization_id: id,
	user_id: id,
});
const response = z.object({
	event: z.string(),
	companyId: z.string().optional(),
	employmentId: z.string().optional(),
	timeoffId: z.string().optional(),
	expenseId: z.string().optional(),
	timesheetId: z.string().optional(),
	payslipId: z.string().optional(),
	incentiveId: z.string().optional(),
	contractorInvoiceId: z.string().optional(),
	billingDocumentId: z.string().optional(),
	offboardingId: z.string().optional(),
	offboardingRequestId: z.string().optional(),
	employmentRequestId: z.string().optional(),
	contractId: z.string().optional(),
	fileId: z.string().optional(),
	customFieldId: z.string().optional(),
	travelLetterId: z.string().optional(),
	workAuthorizationId: z.string().optional(),
	userId: z.string().optional(),
});
const typeOf = (_: Headers, body: Unchecked) =>
	payload.safeParse(body).data?.event_type;
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	return {
		event: found.event_type,
		companyId: found.company_id ?? undefined,
		employmentId: found.employment_id ?? undefined,
		timeoffId: found.timeoff_id ?? undefined,
		expenseId: found.expense_id ?? undefined,
		timesheetId: found.timesheet_id ?? undefined,
		payslipId: found.payslip_id ?? undefined,
		incentiveId: found.incentive_id ?? undefined,
		contractorInvoiceId: found.contractor_invoice_id ?? undefined,
		billingDocumentId: found.billing_document_id ?? undefined,
		offboardingId: found.offboarding_id ?? undefined,
		offboardingRequestId: found.offboarding_request_id ?? undefined,
		employmentRequestId: found.employment_request_id ?? undefined,
		contractId: found.contract_id ?? undefined,
		fileId: found.file_id ?? undefined,
		customFieldId: found.custom_field_id ?? undefined,
		travelLetterId: found.travel_letter_id ?? undefined,
		workAuthorizationId: found.work_authorization_id ?? undefined,
		userId: found.user_id ?? undefined,
	};
};
const SIGNATURE = 'x-remote-signature';
const fromVendor = (headers: Headers) =>
	header(headers, SIGNATURE) !== undefined;

function verify({ headers, rawBody }: Delivery, secret: string) {
	const given = header(headers, SIGNATURE)?.trim() ?? '';
	const time = header(headers, 'x-remote-timestamp') ?? '';
	if (!secret || rawBody === undefined || !/^[0-9a-f]{64}$/i.test(given))
		return false;
	// In milliseconds, and new for every attempt, so an old one is a replay.
	if (!/^\d+$/.test(time) || Math.abs(Date.now() - Number(time)) > 300_000)
		return false;
	return timingSafeEqual(
		Buffer.from(given, 'hex'),
		createHmac('sha256', secret)
			.update(rawBody + ':' + time)
			.digest(),
	);
}

type Account = Parameters<typeof sendAuthorized>[0];
const markOf = (target: string) =>
	createHash('sha256').update(target).digest('hex').slice(0, 16);
const callback = z.looseObject({
	id: z.string(),
	url: z.string(),
	signing_key: z.string().nullish(),
	subscribe_to_all_events: z.boolean().nullish(),
	subscribed_events: z.array(z.string()).nullish(),
});

// The operation hides addresses and signing keys. Here they tell our own webhook from others.
async function callbacksOf(ctx: Account) {
	const { data } = z
		.looseObject({
			data: z.looseObject({ company: z.looseObject({ id: z.string() }) }),
		})
		.parse(await sendAuthorized(ctx, 'account.get', {}));
	const {
		hide: _,
		maskUrls: __,
		...route
	}: Route = routes['webhookEndpoints.list'];
	const list = await send(
		ctx.key,
		'webhookEndpoints.list',
		{ company_id: data.company.id },
		route,
	);
	return z.looseObject({ data: z.array(callback) }).parse(list).data;
}
const remove = (ctx: Account, id: string) =>
	sendAuthorized(ctx, 'webhookEndpoints.delete', { id }).catch((error) => {
		// Someone else removed it already.
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	});

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	// Remote makes the signing key and shows it again in its list, so a webhook that
	// is already on our address stays. The address belongs to this connection.
	async subscribe(ctx: Account, { target }) {
		const wanted: string[] = Object.values(events);
		const mine = (await callbacksOf(ctx)).filter((c) => c.url === target);
		const good = mine.find(
			(c) =>
				c.signing_key &&
				(c.subscribe_to_all_events ||
					wanted.every((event) => c.subscribed_events?.includes(event))),
		);
		let kept = good;
		if (!kept) {
			const made = await sendAuthorized(ctx, 'webhookEndpoints.create', {
				body: { url: target, subscribed_events: wanted },
			});
			kept = z
				.looseObject({ data: z.looseObject({ webhook_callback: callback }) })
				.parse(made).data.webhook_callback;
		}
		const { id, signing_key } = kept;
		if (!signing_key) {
			await remove(ctx, id);
			throw new Error('Remote made a webhook without a signing key.');
		}
		// The kept one works by now. An old one that stays does not undo that.
		await Promise.allSettled(
			mine.filter((c) => c.id !== id).map((c) => remove(ctx, c.id)),
		);
		return { vendorId: id + '@' + markOf(target), secret: signing_key };
	},
	async unsubscribe(ctx: Account, { vendorId }) {
		const mark = vendorId.split('@')[1];
		// Only what is still on our address, also after a reconnect to another company.
		for (const { id, url } of await callbacksOf(ctx))
			if (markOf(url) === mark) await remove(ctx, id);
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<RemotecomContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Remote signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Remote event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	timeOff: {
		requested: hook('timeOff.requested'),
		approved: hook('timeOff.approved'),
		declined: hook('timeOff.declined'),
		canceled: hook('timeOff.canceled'),
		cancellationRequested: hook('timeOff.cancellationRequested'),
		updated: hook('timeOff.updated'),
		dateChanged: hook('timeOff.dateChanged'),
		started: hook('timeOff.started'),
		taken: hook('timeOff.taken'),
	},
	expenses: {
		submitted: hook('expenses.submitted'),
		approved: hook('expenses.approved'),
		declined: hook('expenses.declined'),
		reimbursed: hook('expenses.reimbursed'),
		updated: hook('expenses.updated'),
		deleted: hook('expenses.deleted'),
	},
	timesheets: { submitted: hook('timesheets.submitted') },
	payslips: { released: hook('payslips.released') },
	incentives: {
		created: hook('incentives.created'),
		updated: hook('incentives.updated'),
		deleted: hook('incentives.deleted'),
		processingStarted: hook('incentives.processingStarted'),
		paid: hook('incentives.paid'),
	},
	contractorInvoices: {
		issued: hook('contractorInvoices.issued'),
		employerPaid: hook('contractorInvoices.employerPaid'),
		paymentInitiated: hook('contractorInvoices.paymentInitiated'),
		paidOut: hook('contractorInvoices.paidOut'),
		payOutFailed: hook('contractorInvoices.payOutFailed'),
		fundsReturned: hook('contractorInvoices.fundsReturned'),
	},
	billing: { issued: hook('billing.issued') },
	offboardings: {
		submitted: hook('offboardings.submitted'),
		reviewStarted: hook('offboardings.reviewStarted'),
		submittedToPayroll: hook('offboardings.submittedToPayroll'),
		completed: hook('offboardings.completed'),
		deleted: hook('offboardings.deleted'),
	},
	contractAmendments: {
		submitted: hook('contractAmendments.submitted'),
		reviewStarted: hook('contractAmendments.reviewStarted'),
		done: hook('contractAmendments.done'),
		canceled: hook('contractAmendments.canceled'),
		deleted: hook('contractAmendments.deleted'),
	},
	contracts: { activeContractUpdated: hook('contracts.activeContractUpdated') },
	onboarding: {
		started: hook('onboarding.started'),
		completed: hook('onboarding.completed'),
		cancelled: hook('onboarding.cancelled'),
		taskCompleted: hook('onboarding.taskCompleted'),
	},
	employments: {
		statusUpdated: hook('employments.statusUpdated'),
		detailsUpdated: hook('employments.detailsUpdated'),
		startDateChanged: hook('employments.startDateChanged'),
		workEmailUpdated: hook('employments.workEmailUpdated'),
		userStatusInvited: hook('employments.userStatusInvited'),
		userStatusActivated: hook('employments.userStatusActivated'),
		userStatusDeactivated: hook('employments.userStatusDeactivated'),
		employmentAgreementAvailable: hook(
			'employments.employmentAgreementAvailable',
		),
		probationPeriodEndingReminderSent: hook(
			'employments.probationPeriodEndingReminderSent',
		),
	},
	customFields: { valueUpdated: hook('customFields.valueUpdated') },
	travelLetters: { requested: hook('travelLetters.requested') },
	workAuthorizations: { requested: hook('workAuthorizations.requested') },
	managers: {
		created: hook('managers.created'),
		deleted: hook('managers.deleted'),
	},
};

type Hooks = RemotecomPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['timeOff']>['requested']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
