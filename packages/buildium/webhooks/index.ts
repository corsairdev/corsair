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
import type {
	BuildiumContext,
	BuildiumPlugin,
	BuildiumPluginOptions,
} from '../index';

const events = {
	'Applicant.Created': 'applicant.created',
	'Applicant.Updated': 'applicant.updated',
	'Applicant.Deleted': 'applicant.deleted',
	'ApplicantApplication.Created': 'applicantApplication.created',
	'ApplicantApplication.Updated': 'applicantApplication.updated',
	'Application.Transaction.Created': 'applicationTransaction.created',
	'Application.Transaction.Updated': 'applicationTransaction.updated',
	'AssociationBoardMember.Created': 'associationBoardMember.created',
	'AssociationBoardMember.Updated': 'associationBoardMember.updated',
	'AssociationBoardMember.Deleted': 'associationBoardMember.deleted',
	'Association.Created': 'association.created',
	'Association.Updated': 'association.updated',
	'Association.Deleted': 'association.deleted',
	'Association.MeterReading.Created': 'associationMeterReading.created',
	'Association.MeterReading.Updated': 'associationMeterReading.updated',
	'Association.MeterReading.Deleted': 'associationMeterReading.deleted',
	'AssociationOwner.Created': 'associationOwner.created',
	'AssociationOwner.Updated': 'associationOwner.updated',
	'AssociationOwner.Deleted': 'associationOwner.deleted',
	'OwnershipAccountTransaction.Created': 'ownershipAccountTransaction.created',
	'OwnershipAccountTransaction.Updated': 'ownershipAccountTransaction.updated',
	'OwnershipAccountTransaction.Deleted': 'ownershipAccountTransaction.deleted',
	'OwnershipAccount.Created': 'ownershipAccount.created',
	'OwnershipAccount.Updated': 'ownershipAccount.updated',
	'OwnershipAccount.Deleted': 'ownershipAccount.deleted',
	'AssociationTenant.Created': 'associationTenant.created',
	'AssociationTenant.Updated': 'associationTenant.updated',
	'AssociationTenant.Deleted': 'associationTenant.deleted',
	'AssociationUnit.Created': 'associationUnit.created',
	'AssociationUnit.Updated': 'associationUnit.updated',
	'AssociationUnit.Deleted': 'associationUnit.deleted',
	'BankAccount.Created': 'bankAccount.created',
	'BankAccount.Updated': 'bankAccount.updated',
	'BankAccount.Deleted': 'bankAccount.deleted',
	'BankAccount.Transaction.Created': 'bankAccountTransaction.created',
	'BankAccount.Transaction.Updated': 'bankAccountTransaction.updated',
	'BankAccount.Transaction.Deleted': 'bankAccountTransaction.deleted',
	'Bill.Created': 'bill.created',
	'Bill.Updated': 'bill.updated',
	'Bill.Deleted': 'bill.deleted',
	'Bill.Payment.Created': 'billPayment.created',
	'Bill.Payment.Updated': 'billPayment.updated',
	'Bill.Payment.Deleted': 'billPayment.deleted',
	'Budget.Created': 'budget.created',
	'Budget.Updated': 'budget.updated',
	'Budget.Deleted': 'budget.deleted',
	'GLAccount.Created': 'glAccount.created',
	'GLAccount.Updated': 'glAccount.updated',
	'GLAccount.Deleted': 'glAccount.deleted',
	'Installation.Created': 'installation.created',
	'Installation.Updated': 'installation.updated',
	'Installation.Deleted': 'installation.deleted',
	'Lease.MoveOut.Created': 'leaseMoveOut.created',
	'LeaseTenant.Created': 'leaseTenant.created',
	'LeaseTenant.Updated': 'leaseTenant.updated',
	'LeaseTenant.Deleted': 'leaseTenant.deleted',
	'LeaseTransaction.Created': 'leaseTransaction.created',
	'LeaseTransaction.Updated': 'leaseTransaction.updated',
	'LeaseTransaction.Deleted': 'leaseTransaction.deleted',
	'Lease.Created': 'lease.created',
	'Lease.Updated': 'lease.updated',
	'Lease.Deleted': 'lease.deleted',
	'Listing.Created': 'listing.created',
	'Listing.Updated': 'listing.updated',
	'Listing.Deleted': 'listing.deleted',
	'PhoneLog.Created': 'phoneLog.created',
	'PhoneLog.Updated': 'phoneLog.updated',
	'PhoneLog.Deleted': 'phoneLog.deleted',
	'Rental.MeterReading.Created': 'rentalMeterReading.created',
	'Rental.MeterReading.Updated': 'rentalMeterReading.updated',
	'Rental.MeterReading.Deleted': 'rentalMeterReading.deleted',
	'Rental.Created': 'rental.created',
	'Rental.Updated': 'rental.updated',
	'Rental.Deleted': 'rental.deleted',
	'RentalUnit.Created': 'rentalUnit.created',
	'RentalUnit.Updated': 'rentalUnit.updated',
	'RentalUnit.Deleted': 'rentalUnit.deleted',
	'TaskCategory.Created': 'taskCategory.created',
	'TaskCategory.Updated': 'taskCategory.updated',
	'TaskCategory.Deleted': 'taskCategory.deleted',
	'Task.History.Created': 'taskHistory.created',
	'Task.History.Updated': 'taskHistory.updated',
	'Task.History.Deleted': 'taskHistory.deleted',
	'Task.Created': 'task.created',
	'Task.Updated': 'task.updated',
	'Task.Deleted': 'task.deleted',
	'VendorCategory.Created': 'vendorCategory.created',
	'VendorCategory.Updated': 'vendorCategory.updated',
	'VendorCategory.Deleted': 'vendorCategory.deleted',
	'Vendor.Created': 'vendor.created',
	'Vendor.Updated': 'vendor.updated',
	'Vendor.Deleted': 'vendor.deleted',
	'Vendor.Transaction.Created': 'vendorTransaction.created',
	'Vendor.Transaction.Updated': 'vendorTransaction.updated',
	'Vendor.Transaction.Deleted': 'vendorTransaction.deleted',
	'WorkOrder.Created': 'workOrder.created',
	'WorkOrder.Updated': 'workOrder.updated',
	'WorkOrder.Deleted': 'workOrder.deleted',
} as const;
type Event = keyof typeof events;
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const refs = z.object({
	AccountId: maybeId,
	ApplicantId: maybeId,
	ApplicationId: maybeId,
	BankAccountId: maybeId,
	BillId: maybeId,
	BoardMemberId: maybeId,
	BudgetId: maybeId,
	GLAccountId: maybeId,
	LeaseId: maybeId,
	OwnerId: maybeId,
	OwnershipAccountId: maybeId,
	PaymentId: maybeId,
	PhoneLogId: maybeId,
	PropertyId: maybeId,
	TaskCategoryId: maybeId,
	TaskHistoryId: maybeId,
	TaskId: maybeId,
	TenantId: maybeId,
	TransactionId: maybeId,
	UnitId: maybeId,
	VendorCategoryId: maybeId,
	VendorId: maybeId,
	WorkOrderId: maybeId,
});
const incoming = refs.extend({
	EventName: z.string(),
	EventDateTime: z.string(),
});
const normalized = refs.extend({
	kind: z.enum(Object.keys(events) as Event[]),
	EventDateTime: z.string(),
});
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// The selected operation validates this dynamic value at runtime.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.EventName)) return;
		return normalized.parse({ ...v, kind: v.EventName });
	} catch {
		return;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;

	const digest = header(headers, 'buildium-webhook-signature');
	const time = header(headers, 'buildium-webhook-timestamp');
	if (
		!digest ||
		!rawBody ||
		!secret?.trim() ||
		!time ||
		!/^\d{10}$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300 ||
		!parse(rawBody)
	)
		return false;
	const compact = rawBody.replace(/"(?:[^"\\]|\\.)*"|\s+/g, (token) =>
		token.startsWith('"') ? token : '',
	);
	const expected = createHmac('sha256', secret)
		.update(time + '.' + compact)
		.digest('base64');
	return (
		digest.length === expected.length &&
		/^[A-Za-z0-9+/]+=$/.test(digest) &&
		timingSafeEqual(Buffer.from(digest), Buffer.from(expected))
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'buildium-webhook-signature') && parse(req.body),
	);
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<BuildiumContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Buildium signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Buildium event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	applicant: {
		created: receive('Applicant.Created'),
		updated: receive('Applicant.Updated'),
		deleted: receive('Applicant.Deleted'),
	},
	applicantApplication: {
		created: receive('ApplicantApplication.Created'),
		updated: receive('ApplicantApplication.Updated'),
	},
	applicationTransaction: {
		created: receive('Application.Transaction.Created'),
		updated: receive('Application.Transaction.Updated'),
	},
	associationBoardMember: {
		created: receive('AssociationBoardMember.Created'),
		updated: receive('AssociationBoardMember.Updated'),
		deleted: receive('AssociationBoardMember.Deleted'),
	},
	association: {
		created: receive('Association.Created'),
		updated: receive('Association.Updated'),
		deleted: receive('Association.Deleted'),
	},
	associationMeterReading: {
		created: receive('Association.MeterReading.Created'),
		updated: receive('Association.MeterReading.Updated'),
		deleted: receive('Association.MeterReading.Deleted'),
	},
	associationOwner: {
		created: receive('AssociationOwner.Created'),
		updated: receive('AssociationOwner.Updated'),
		deleted: receive('AssociationOwner.Deleted'),
	},
	ownershipAccountTransaction: {
		created: receive('OwnershipAccountTransaction.Created'),
		updated: receive('OwnershipAccountTransaction.Updated'),
		deleted: receive('OwnershipAccountTransaction.Deleted'),
	},
	ownershipAccount: {
		created: receive('OwnershipAccount.Created'),
		updated: receive('OwnershipAccount.Updated'),
		deleted: receive('OwnershipAccount.Deleted'),
	},
	associationTenant: {
		created: receive('AssociationTenant.Created'),
		updated: receive('AssociationTenant.Updated'),
		deleted: receive('AssociationTenant.Deleted'),
	},
	associationUnit: {
		created: receive('AssociationUnit.Created'),
		updated: receive('AssociationUnit.Updated'),
		deleted: receive('AssociationUnit.Deleted'),
	},
	bankAccount: {
		created: receive('BankAccount.Created'),
		updated: receive('BankAccount.Updated'),
		deleted: receive('BankAccount.Deleted'),
	},
	bankAccountTransaction: {
		created: receive('BankAccount.Transaction.Created'),
		updated: receive('BankAccount.Transaction.Updated'),
		deleted: receive('BankAccount.Transaction.Deleted'),
	},
	bill: {
		created: receive('Bill.Created'),
		updated: receive('Bill.Updated'),
		deleted: receive('Bill.Deleted'),
	},
	billPayment: {
		created: receive('Bill.Payment.Created'),
		updated: receive('Bill.Payment.Updated'),
		deleted: receive('Bill.Payment.Deleted'),
	},
	budget: {
		created: receive('Budget.Created'),
		updated: receive('Budget.Updated'),
		deleted: receive('Budget.Deleted'),
	},
	glAccount: {
		created: receive('GLAccount.Created'),
		updated: receive('GLAccount.Updated'),
		deleted: receive('GLAccount.Deleted'),
	},
	installation: {
		created: receive('Installation.Created'),
		updated: receive('Installation.Updated'),
		deleted: receive('Installation.Deleted'),
	},
	leaseMoveOut: { created: receive('Lease.MoveOut.Created') },
	leaseTenant: {
		created: receive('LeaseTenant.Created'),
		updated: receive('LeaseTenant.Updated'),
		deleted: receive('LeaseTenant.Deleted'),
	},
	leaseTransaction: {
		created: receive('LeaseTransaction.Created'),
		updated: receive('LeaseTransaction.Updated'),
		deleted: receive('LeaseTransaction.Deleted'),
	},
	lease: {
		created: receive('Lease.Created'),
		updated: receive('Lease.Updated'),
		deleted: receive('Lease.Deleted'),
	},
	listing: {
		created: receive('Listing.Created'),
		updated: receive('Listing.Updated'),
		deleted: receive('Listing.Deleted'),
	},
	phoneLog: {
		created: receive('PhoneLog.Created'),
		updated: receive('PhoneLog.Updated'),
		deleted: receive('PhoneLog.Deleted'),
	},
	rentalMeterReading: {
		created: receive('Rental.MeterReading.Created'),
		updated: receive('Rental.MeterReading.Updated'),
		deleted: receive('Rental.MeterReading.Deleted'),
	},
	rental: {
		created: receive('Rental.Created'),
		updated: receive('Rental.Updated'),
		deleted: receive('Rental.Deleted'),
	},
	rentalUnit: {
		created: receive('RentalUnit.Created'),
		updated: receive('RentalUnit.Updated'),
		deleted: receive('RentalUnit.Deleted'),
	},
	taskCategory: {
		created: receive('TaskCategory.Created'),
		updated: receive('TaskCategory.Updated'),
		deleted: receive('TaskCategory.Deleted'),
	},
	taskHistory: {
		created: receive('Task.History.Created'),
		updated: receive('Task.History.Updated'),
		deleted: receive('Task.History.Deleted'),
	},
	task: {
		created: receive('Task.Created'),
		updated: receive('Task.Updated'),
		deleted: receive('Task.Deleted'),
	},
	vendorCategory: {
		created: receive('VendorCategory.Created'),
		updated: receive('VendorCategory.Updated'),
		deleted: receive('VendorCategory.Deleted'),
	},
	vendor: {
		created: receive('Vendor.Created'),
		updated: receive('Vendor.Updated'),
		deleted: receive('Vendor.Deleted'),
	},
	vendorTransaction: {
		created: receive('Vendor.Transaction.Created'),
		updated: receive('Vendor.Transaction.Updated'),
		deleted: receive('Vendor.Transaction.Deleted'),
	},
	workOrder: {
		created: receive('WorkOrder.Created'),
		updated: receive('WorkOrder.Updated'),
		deleted: receive('WorkOrder.Deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: incoming.extend({ EventName: z.literal(event) }),
			response: normalized,
			description:
				'Signed Buildium ' + event.replaceAll('_', ' ') + ' notification.',
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
};
type Result = BeforeHookResult<BuildiumContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: BuildiumContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: BuildiumContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = BuildiumPlugin<BuildiumPluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: BuildiumContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										request.headers,
									);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: { ...request.headers },
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
