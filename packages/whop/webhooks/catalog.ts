import { event } from './index';

const invoices_created = event('invoice.created');
const invoices_markedUncollectible = event('invoice.marked_uncollectible');
const invoices_paid = event('invoice.paid');
const invoices_pastDue = event('invoice.past_due');
const invoices_voided = event('invoice.voided');
const members_created = event('member.created');
const members_updated = event('member.updated');
const memberships_activated = event('membership.activated');
const memberships_trialEndingSoon = event('membership.trial_ending_soon');
const memberships_updated = event('membership.updated');
const payments_authorized = event('payment.authorized');
const payments_canceled = event('payment.canceled');
const payments_created = event('payment.created');
const payments_failed = event('payment.failed');
const payments_pending = event('payment.pending');
const payments_requiresAction = event('payment.requires_action');
const payments_succeeded = event('payment.succeeded');
const plans_created = event('plan.created');
const plans_deleted = event('plan.deleted');
const plans_updated = event('plan.updated');
const products_created = event('product.created');
const products_deleted = event('product.deleted');
const products_published = event('product.published');
const products_unpublished = event('product.unpublished');
const products_updated = event('product.updated');
const refunds_created = event('refund.created');
const refunds_updated = event('refund.updated');
const shipments_created = event('shipment.created');
const shipments_updated = event('shipment.updated');
export const webhooks = {
	invoices: {
		created: invoices_created.webhook,
		markedUncollectible: invoices_markedUncollectible.webhook,
		paid: invoices_paid.webhook,
		pastDue: invoices_pastDue.webhook,
		voided: invoices_voided.webhook,
	},
	members: {
		created: members_created.webhook,
		updated: members_updated.webhook,
	},
	memberships: {
		activated: memberships_activated.webhook,
		trialEndingSoon: memberships_trialEndingSoon.webhook,
		updated: memberships_updated.webhook,
	},
	payments: {
		authorized: payments_authorized.webhook,
		canceled: payments_canceled.webhook,
		created: payments_created.webhook,
		failed: payments_failed.webhook,
		pending: payments_pending.webhook,
		requiresAction: payments_requiresAction.webhook,
		succeeded: payments_succeeded.webhook,
	},
	plans: {
		created: plans_created.webhook,
		deleted: plans_deleted.webhook,
		updated: plans_updated.webhook,
	},
	products: {
		created: products_created.webhook,
		deleted: products_deleted.webhook,
		published: products_published.webhook,
		unpublished: products_unpublished.webhook,
		updated: products_updated.webhook,
	},
	refunds: {
		created: refunds_created.webhook,
		updated: refunds_updated.webhook,
	},
	shipments: {
		created: shipments_created.webhook,
		updated: shipments_updated.webhook,
	},
} as const;
export const webhookSchemas = {
	'invoices.created': { payload: invoices_created.payload },
	'invoices.markedUncollectible': {
		payload: invoices_markedUncollectible.payload,
	},
	'invoices.paid': { payload: invoices_paid.payload },
	'invoices.pastDue': { payload: invoices_pastDue.payload },
	'invoices.voided': { payload: invoices_voided.payload },
	'members.created': { payload: members_created.payload },
	'members.updated': { payload: members_updated.payload },
	'memberships.activated': { payload: memberships_activated.payload },
	'memberships.trialEndingSoon': {
		payload: memberships_trialEndingSoon.payload,
	},
	'memberships.updated': { payload: memberships_updated.payload },
	'payments.authorized': { payload: payments_authorized.payload },
	'payments.canceled': { payload: payments_canceled.payload },
	'payments.created': { payload: payments_created.payload },
	'payments.failed': { payload: payments_failed.payload },
	'payments.pending': { payload: payments_pending.payload },
	'payments.requiresAction': { payload: payments_requiresAction.payload },
	'payments.succeeded': { payload: payments_succeeded.payload },
	'plans.created': { payload: plans_created.payload },
	'plans.deleted': { payload: plans_deleted.payload },
	'plans.updated': { payload: plans_updated.payload },
	'products.created': { payload: products_created.payload },
	'products.deleted': { payload: products_deleted.payload },
	'products.published': { payload: products_published.payload },
	'products.unpublished': { payload: products_unpublished.payload },
	'products.updated': { payload: products_updated.payload },
	'refunds.created': { payload: refunds_created.payload },
	'refunds.updated': { payload: refunds_updated.payload },
	'shipments.created': { payload: shipments_created.payload },
	'shipments.updated': { payload: shipments_updated.payload },
};
