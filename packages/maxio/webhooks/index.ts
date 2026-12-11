import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { MaxioContext } from '../index';
import { protectMaxioWebhookOutput } from '../privacy';

const envelope = z.looseObject({
	id: z.union([z.string(), z.number()]).optional(),
	event: z.string(),
	payload: z.looseObject({
		site: z.looseObject({ subdomain: z.string().min(1) }).nullish(),
	}),
});
type Event = z.infer<typeof envelope>;

const eventAliases: Record<string, string> = {
	allocation_change: 'component_allocation_change',
	subscription_plan_change: 'subscription_product_change',
	subscription_plan_change_scheduled: 'subscription_product_change_scheduled',
	product_billing_date_change: 'billing_date_change',
};

function eventName(event: string): string {
	return Object.hasOwn(eventAliases, event)
		? (eventAliases[event] ?? event)
		: event;
}

export function verifyMaxioSignature(
	rawBody: string,
	signature: string,
	secret: string,
): boolean {
	if (!secret || !/^[a-f\d]{64}$/i.test(signature)) return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(rawBody).digest(),
		Buffer.from(signature, 'hex'),
	);
}

export function maxioWebhookMatcher(request: RawWebhookRequest): boolean {
	const event = envelope.safeParse(request.body).data;
	return event !== undefined && eventKeys.has(eventName(event.event));
}

export function maxioTenantMatch(request: RawWebhookRequest) {
	const event = envelope.safeParse(request.body).data;
	if (!event || !eventKeys.has(eventName(event.event))) return null;
	const site = event.payload.site?.subdomain;
	return site ? { linkType: 'site', externalId: site } : null;
}

function register(event: string) {
	const payload = envelope.extend({ event: z.literal(event) });
	const handler: CorsairWebhook<MaxioContext, Event, Event> = {
		match: ({ body }) =>
			typeof body === 'object' &&
			body !== null &&
			'event' in body &&
			typeof body.event === 'string' &&
			eventName(body.event) === event,
		handler: async (ctx, request) => {
			const raw = envelope.safeParse(request.payload);
			const parsed =
				raw.success && eventName(raw.data.event) === event
					? payload.safeParse({ ...raw.data, event })
					: undefined;
			if (!parsed?.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Maxio event',
				};
			if (!request.hubVerified) {
				const signature = Object.entries(request.headers).find(
					([key]) =>
						key.toLowerCase() === 'x-chargify-webhook-signature-hmac-sha-256',
				)?.[1];
				if (
					typeof signature !== 'string' ||
					!request.rawBody ||
					!verifyMaxioSignature(request.rawBody, signature, ctx.key)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Maxio signature',
					};
				}
				const storedSite = await tryGetStoredKey(() => ctx.keys?.get_site?.());
				const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
				const site =
					storedSite || (defaultTenant ? ctx.options.site : undefined);
				const reportedSite = parsed.data.payload.site?.subdomain;
				if (site && reportedSite && reportedSite !== site)
					return {
						success: false,
						statusCode: 403,
						error: 'Webhook site does not match this Maxio account',
					};
			}
			return {
				success: true,
				data: payload.parse(protectMaxioWebhookOutput(parsed.data)),
			};
		},
	};
	return {
		handler,
		schema: {
			description: `Maxio sends the ${event} event to subscribed endpoints.`,
			payload,
			response: payload,
		},
	};
}

const eventKeys = new Set([
	'billing_date_change',
	'chjs_tokenization_failure',
	'chjs_tokenization_success',
	'component_allocation_change',
	'custom_field_value_change',
	'customer_create',
	'customer_delete',
	'customer_update',
	'delayed_signup_creation_failure',
	'delayed_signup_creation_success',
	'dunning_step_reached',
	'expiring_card',
	'expiration_date_change',
	'invoice_issued',
	'invoice_pending',
	'item_price_point_changed',
	'metered_usage',
	'payment_failure',
	'payment_success',
	'direct_debit_payment_pending',
	'direct_debit_payment_paid_out',
	'direct_debit_payment_rejected',
	'prepaid_subscription_balance_changed',
	'prepaid_usage',
	'proforma_invoice_issued',
	'refund_failure',
	'refund_success',
	'renewal_failure',
	'renewal_success',
	'signup_failure',
	'signup_success',
	'statement_closed',
	'statement_settled',
	'subscription_bank_account_update',
	'subscription_card_update',
	'subscription_group_card_update',
	'subscription_group_signup_failure',
	'subscription_group_signup_success',
	'subscription_prepayment_account_balance_changed',
	'subscription_product_change',
	'subscription_product_change_scheduled',
	'subscription_service_credit_account_balance_changed',
	'subscription_state_change',
	'three_ds_authentication_failure',
	'trial_end_notice',
	'upcoming_renewal_notice',
	'upgrade_downgrade_failure',
	'upgrade_downgrade_success',
	'pending_cancellation_change',
	'payment_not_attempted',
]);
const billingDateChange = register('billing_date_change');
const chjsTokenizationFailure = register('chjs_tokenization_failure');
const chjsTokenizationSuccess = register('chjs_tokenization_success');
const componentAllocationChange = register('component_allocation_change');
const customFieldValueChange = register('custom_field_value_change');
const customerCreate = register('customer_create');
const customerDelete = register('customer_delete');
const customerUpdate = register('customer_update');
const delayedSignupCreationFailure = register(
	'delayed_signup_creation_failure',
);
const delayedSignupCreationSuccess = register(
	'delayed_signup_creation_success',
);
const dunningStepReached = register('dunning_step_reached');
const expiringCard = register('expiring_card');
const expirationDateChange = register('expiration_date_change');
const invoiceIssued = register('invoice_issued');
const invoicePending = register('invoice_pending');
const itemPricePointChanged = register('item_price_point_changed');
const meteredUsage = register('metered_usage');
const paymentFailure = register('payment_failure');
const paymentSuccess = register('payment_success');
const directDebitPaymentPending = register('direct_debit_payment_pending');
const directDebitPaymentPaidOut = register('direct_debit_payment_paid_out');
const directDebitPaymentRejected = register('direct_debit_payment_rejected');
const prepaidSubscriptionBalanceChanged = register(
	'prepaid_subscription_balance_changed',
);
const prepaidUsage = register('prepaid_usage');
const proformaInvoiceIssued = register('proforma_invoice_issued');
const refundFailure = register('refund_failure');
const refundSuccess = register('refund_success');
const renewalFailure = register('renewal_failure');
const renewalSuccess = register('renewal_success');
const signupFailure = register('signup_failure');
const signupSuccess = register('signup_success');
const statementClosed = register('statement_closed');
const statementSettled = register('statement_settled');
const subscriptionBankAccountUpdate = register(
	'subscription_bank_account_update',
);
const subscriptionCardUpdate = register('subscription_card_update');
const subscriptionGroupCardUpdate = register('subscription_group_card_update');
const subscriptionGroupSignupFailure = register(
	'subscription_group_signup_failure',
);
const subscriptionGroupSignupSuccess = register(
	'subscription_group_signup_success',
);
const subscriptionPrepaymentAccountBalanceChanged = register(
	'subscription_prepayment_account_balance_changed',
);
const subscriptionProductChange = register('subscription_product_change');
const subscriptionProductChangeScheduled = register(
	'subscription_product_change_scheduled',
);
const subscriptionServiceCreditAccountBalanceChanged = register(
	'subscription_service_credit_account_balance_changed',
);
const subscriptionStateChange = register('subscription_state_change');
const threeDsAuthenticationFailure = register(
	'three_ds_authentication_failure',
);
const trialEndNotice = register('trial_end_notice');
const upcomingRenewalNotice = register('upcoming_renewal_notice');
const upgradeDowngradeFailure = register('upgrade_downgrade_failure');
const upgradeDowngradeSuccess = register('upgrade_downgrade_success');
const pendingCancellationChange = register('pending_cancellation_change');
const paymentNotAttempted = register('payment_not_attempted');

export const maxioWebhooks = {
	billing: {
		billingDateChange: billingDateChange.handler,
		chjsTokenizationFailure: chjsTokenizationFailure.handler,
		chjsTokenizationSuccess: chjsTokenizationSuccess.handler,
		componentAllocationChange: componentAllocationChange.handler,
		customFieldValueChange: customFieldValueChange.handler,
		customerCreate: customerCreate.handler,
		customerDelete: customerDelete.handler,
		customerUpdate: customerUpdate.handler,
		delayedSignupCreationFailure: delayedSignupCreationFailure.handler,
		delayedSignupCreationSuccess: delayedSignupCreationSuccess.handler,
		dunningStepReached: dunningStepReached.handler,
		expiringCard: expiringCard.handler,
		expirationDateChange: expirationDateChange.handler,
		invoiceIssued: invoiceIssued.handler,
		invoicePending: invoicePending.handler,
		itemPricePointChanged: itemPricePointChanged.handler,
		meteredUsage: meteredUsage.handler,
		paymentFailure: paymentFailure.handler,
		paymentSuccess: paymentSuccess.handler,
		directDebitPaymentPending: directDebitPaymentPending.handler,
		directDebitPaymentPaidOut: directDebitPaymentPaidOut.handler,
		directDebitPaymentRejected: directDebitPaymentRejected.handler,
		prepaidSubscriptionBalanceChanged:
			prepaidSubscriptionBalanceChanged.handler,
		prepaidUsage: prepaidUsage.handler,
		proformaInvoiceIssued: proformaInvoiceIssued.handler,
		refundFailure: refundFailure.handler,
		refundSuccess: refundSuccess.handler,
		renewalFailure: renewalFailure.handler,
		renewalSuccess: renewalSuccess.handler,
		signupFailure: signupFailure.handler,
		signupSuccess: signupSuccess.handler,
		statementClosed: statementClosed.handler,
		statementSettled: statementSettled.handler,
		subscriptionBankAccountUpdate: subscriptionBankAccountUpdate.handler,
		subscriptionCardUpdate: subscriptionCardUpdate.handler,
		subscriptionGroupCardUpdate: subscriptionGroupCardUpdate.handler,
		subscriptionGroupSignupFailure: subscriptionGroupSignupFailure.handler,
		subscriptionGroupSignupSuccess: subscriptionGroupSignupSuccess.handler,
		subscriptionPrepaymentAccountBalanceChanged:
			subscriptionPrepaymentAccountBalanceChanged.handler,
		subscriptionProductChange: subscriptionProductChange.handler,
		subscriptionProductChangeScheduled:
			subscriptionProductChangeScheduled.handler,
		subscriptionServiceCreditAccountBalanceChanged:
			subscriptionServiceCreditAccountBalanceChanged.handler,
		subscriptionStateChange: subscriptionStateChange.handler,
		threeDsAuthenticationFailure: threeDsAuthenticationFailure.handler,
		trialEndNotice: trialEndNotice.handler,
		upcomingRenewalNotice: upcomingRenewalNotice.handler,
		upgradeDowngradeFailure: upgradeDowngradeFailure.handler,
		upgradeDowngradeSuccess: upgradeDowngradeSuccess.handler,
		pendingCancellationChange: pendingCancellationChange.handler,
		paymentNotAttempted: paymentNotAttempted.handler,
	},
};
export const maxioWebhookSchemas = {
	'billing.billingDateChange': billingDateChange.schema,
	'billing.chjsTokenizationFailure': chjsTokenizationFailure.schema,
	'billing.chjsTokenizationSuccess': chjsTokenizationSuccess.schema,
	'billing.componentAllocationChange': componentAllocationChange.schema,
	'billing.customFieldValueChange': customFieldValueChange.schema,
	'billing.customerCreate': customerCreate.schema,
	'billing.customerDelete': customerDelete.schema,
	'billing.customerUpdate': customerUpdate.schema,
	'billing.delayedSignupCreationFailure': delayedSignupCreationFailure.schema,
	'billing.delayedSignupCreationSuccess': delayedSignupCreationSuccess.schema,
	'billing.dunningStepReached': dunningStepReached.schema,
	'billing.expiringCard': expiringCard.schema,
	'billing.expirationDateChange': expirationDateChange.schema,
	'billing.invoiceIssued': invoiceIssued.schema,
	'billing.invoicePending': invoicePending.schema,
	'billing.itemPricePointChanged': itemPricePointChanged.schema,
	'billing.meteredUsage': meteredUsage.schema,
	'billing.paymentFailure': paymentFailure.schema,
	'billing.paymentSuccess': paymentSuccess.schema,
	'billing.directDebitPaymentPending': directDebitPaymentPending.schema,
	'billing.directDebitPaymentPaidOut': directDebitPaymentPaidOut.schema,
	'billing.directDebitPaymentRejected': directDebitPaymentRejected.schema,
	'billing.prepaidSubscriptionBalanceChanged':
		prepaidSubscriptionBalanceChanged.schema,
	'billing.prepaidUsage': prepaidUsage.schema,
	'billing.proformaInvoiceIssued': proformaInvoiceIssued.schema,
	'billing.refundFailure': refundFailure.schema,
	'billing.refundSuccess': refundSuccess.schema,
	'billing.renewalFailure': renewalFailure.schema,
	'billing.renewalSuccess': renewalSuccess.schema,
	'billing.signupFailure': signupFailure.schema,
	'billing.signupSuccess': signupSuccess.schema,
	'billing.statementClosed': statementClosed.schema,
	'billing.statementSettled': statementSettled.schema,
	'billing.subscriptionBankAccountUpdate': subscriptionBankAccountUpdate.schema,
	'billing.subscriptionCardUpdate': subscriptionCardUpdate.schema,
	'billing.subscriptionGroupCardUpdate': subscriptionGroupCardUpdate.schema,
	'billing.subscriptionGroupSignupFailure':
		subscriptionGroupSignupFailure.schema,
	'billing.subscriptionGroupSignupSuccess':
		subscriptionGroupSignupSuccess.schema,
	'billing.subscriptionPrepaymentAccountBalanceChanged':
		subscriptionPrepaymentAccountBalanceChanged.schema,
	'billing.subscriptionProductChange': subscriptionProductChange.schema,
	'billing.subscriptionProductChangeScheduled':
		subscriptionProductChangeScheduled.schema,
	'billing.subscriptionServiceCreditAccountBalanceChanged':
		subscriptionServiceCreditAccountBalanceChanged.schema,
	'billing.subscriptionStateChange': subscriptionStateChange.schema,
	'billing.threeDsAuthenticationFailure': threeDsAuthenticationFailure.schema,
	'billing.trialEndNotice': trialEndNotice.schema,
	'billing.upcomingRenewalNotice': upcomingRenewalNotice.schema,
	'billing.upgradeDowngradeFailure': upgradeDowngradeFailure.schema,
	'billing.upgradeDowngradeSuccess': upgradeDowngradeSuccess.schema,
	'billing.pendingCancellationChange': pendingCancellationChange.schema,
	'billing.paymentNotAttempted': paymentNotAttempted.schema,
};
