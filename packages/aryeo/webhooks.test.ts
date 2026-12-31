import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { aryeo } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The activity in Aryeo's guide "Activities Overview", signed outside of this
// plugin with hash_hmac('sha256', body, secret) as their guide on webhooks says.
const secret = 'aryeo-secret';
const rawBody =
	'{"object":"ACTIVITY","id":"f1906537-ef23-478a-9757-588e02fc353c","name":"LISTING_DELIVERED","occurred_at":"2023-03-14T01:04:40Z","resource":{"object":"LISTING","id":"0cf74179-5e49-4557-bdb4-5eb55f2552a6"}}';
const signature =
	'293a0e67c26be5e3f7fed978b0202b64925f36ef8b35ca28385463f646db3e6e';
const request = (body = rawBody, value: string = signature) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: { Signature: value },
});
const sign = (body: string) =>
	createHmac('sha256', secret).update(body).digest('hex');

it("accepts the activity in Aryeo's guide and refuses anything else", () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.eventName(request())).toBe('listings.delivered');
	expect(webhookContract.verify(request(rawBody + ' '), secret)).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	for (const bad of ['', 'abc', signature.slice(2)])
		expect(webhookContract.verify(request(rawBody, bad), secret)).toBe(false);
});
// The names in Aryeo's API document, by the event of this plugin.
const names: Record<string, string> = {
	'users.loggedIn': 'USER_LOGGED_IN',
	'users.loggedOut': 'USER_LOGGED_OUT',
	'users.registered': 'USER_REGISTERED',
	'orders.feeCreated': 'ORDER_FEE_CREATED',
	'orders.feeDeleted': 'ORDER_FEE_DELETED',
	'orders.mediaDownloaded': 'ORDER_MEDIA_DOWNLOADED',
	'orders.placed': 'ORDER_PLACED',
	'orders.received': 'ORDER_RECEIVED',
	'orders.created': 'ORDER_CREATED',
	'orders.viewed': 'ORDER_VIEWED',
	'orders.refunded': 'ORDER_REFUNDED',
	'orders.paymentCompleted': 'ORDER_PAYMENT_COMPLETED',
	'orders.paymentDeleted': 'ORDER_PAYMENT_DELETED',
	'orders.paymentEntered': 'ORDER_PAYMENT_ENTERED',
	'orders.attachedToListing': 'ORDER_ATTACHED_TO_LISTING',
	'orders.syncedToQuickbooks': 'ORDER_SYNCED_TO_QUICKBOOKS',
	'orders.syncToQuickbooksFailed': 'ORDER_SYNC_TO_QUICKBOOKS_FAILED',
	'orders.paymentSyncedToQuickbooks': 'ORDER_PAYMENT_SYNCED_TO_QUICKBOOKS',
	'appointments.accepted': 'APPOINTMENT_ACCEPTED',
	'appointments.declined': 'APPOINTMENT_DECLINED',
	'appointments.scheduled': 'APPOINTMENT_SCHEDULED',
	'appointments.requested': 'APPOINTMENT_REQUESTED',
	'appointments.rescheduled': 'APPOINTMENT_RESCHEDULED',
	'appointments.postponed': 'APPOINTMENT_POSTPONED',
	'appointments.canceled': 'APPOINTMENT_CANCELED',
	'appointments.assigned': 'APPOINTMENT_ASSIGNED',
	'appointments.unassigned': 'APPOINTMENT_UNASSIGNED',
	'appointments.creatorReminderSent': 'APPOINTMENT_CREATOR_REMINDER_SENT',
	'appointments.customerReminderSent': 'APPOINTMENT_CUSTOMER_REMINDER_SENT',
	'listings.created': 'LISTING_CREATED',
	'listings.updated': 'LISTING_UPDATED',
	'listings.delivered': 'LISTING_DELIVERED',
	'listings.contentDownloaded': 'LISTING_CONTENT_DOWNLOADED',
	'listings.viewed': 'LISTING_VIEWED',
	'marketingMaterials.created': 'MARKETING_MATERIAL_CREATED',
	'notifications.sent': 'NOTIFICATION_SENT',
	'customerTeams.created': 'CUSTOMER_TEAM_CREATED',
	'customerTeams.archived': 'CUSTOMER_TEAM_ARCHIVED',
	'customerTeams.pricingPlanApplied': 'CUSTOMER_TEAM_PRICING_PLAN_APPLIED',
	'customerTeams.pricingPlanRemoved': 'CUSTOMER_TEAM_PRICING_PLAN_REMOVED',
	'customerTeams.internalNoteUpdated': 'CUSTOMER_TEAM_INTERNAL_NOTE_UPDATED',
	'customerTeams.preselectedProductsUpdated':
		'CUSTOMER_TEAM_PRESELECTED_PRODUCTS_UPDATED',
	'customerTeams.downloadSettingsUpdated':
		'CUSTOMER_TEAM_DOWNLOAD_SETTINGS_UPDATED',
	'customerTeams.billingTeamMembershipUpdated':
		'CUSTOMER_TEAM_BILLING_TEAM_MEMBERSHIP_UPDATED',
	'customerTeams.billingTeamMembershipRemoved':
		'CUSTOMER_TEAM_BILLING_TEAM_MEMBERSHIP_REMOVED',
	'customerTeams.priceOverridesUpdated':
		'CUSTOMER_TEAM_PRICE_OVERRIDES_UPDATED',
	'memberships.created': 'CUSTOMER_TEAM_MEMBERSHIP_CREATED',
	'memberships.archived': 'CUSTOMER_TEAM_MEMBERSHIP_ARCHIVED',
	'memberships.deleted': 'CUSTOMER_TEAM_MEMBERSHIP_DELETED',
	'memberships.reactivated': 'CUSTOMER_TEAM_MEMBERSHIP_REACTIVATED',
	'memberships.invitationAccepted':
		'CUSTOMER_TEAM_MEMBERSHIP_INVITATION_ACCEPTED',
	'memberships.revoked': 'CUSTOMER_TEAM_MEMBERSHIP_REVOKED',
	'memberships.defaultAdded': 'DEFAULT_CUSTOMER_TEAM_MEMBERSHIP_ADDED',
	'memberships.defaultRemoved': 'DEFAULT_CUSTOMER_TEAM_MEMBERSHIP_REMOVED',
	'invoices.canceled': 'INVOICE_CANCELED',
	'invoices.generated': 'INVOICE_GENERATED',
	'invoices.paymentReminderSent': 'INVOICE_PAYMENT_REMINDER_SENT',
	'invoices.regenerated': 'INVOICE_REGENERATED',
	'invoices.sent': 'INVOICE_SENT',
	'mediaRequests.created': 'MEDIA_REQUEST_CREATED',
	'mediaRequests.canceled': 'MEDIA_REQUEST_CANCELED',
	'mediaRequests.accepted': 'MEDIA_REQUEST_ACCEPTED',
	'mediaRequests.assigned': 'MEDIA_REQUEST_ASSIGNED',
	'mediaRequests.declined': 'MEDIA_REQUEST_DECLINED',
	'mediaRequests.delivered': 'MEDIA_REQUEST_DELIVERED',
	'mediaRequests.transferred': 'MEDIA_REQUEST_TRANSFERRED',
};
it('has an event for every activity', () => {
	expect(Object.keys(webhookSchemas).sort()).toEqual(Object.keys(names).sort());
	expect(Object.keys(names)).toHaveLength(66);
});
it.each(Object.entries(names))(
	'gives %s the IDs and nothing else',
	async (event, name) => {
		const [group = '', action = ''] = event.split('.');
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				aryeo({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const sample = {
			...JSON.parse(rawBody),
			name,
			resource: { object: 'ORDER', id: 'o1', payment_url: 'private' },
		};
		const body = JSON.stringify(sample);
		const { response } = await processWebhook(
			app,
			{ signature: sign(body) },
			body,
		);
		expect(response).toMatchObject({ success: true });
		expect(after.mock.calls[0][1].data).toEqual({
			event: name,
			eventId: sample.id,
			occurredAt: sample.occurred_at,
			resourceType: 'ORDER',
			resourceId: 'o1',
		});
		const { payload } = before.mock.calls[0]![1];
		// The key comes from the list above, which matches the schemas.
		expect(
			webhookSchemas[event as keyof typeof webhookSchemas].payload.parse(
				payload,
			),
		).toEqual(sample);
		// A forged delivery reaches neither hook.
		await processWebhook(app, { signature: sign(body + ' ') }, body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);
it('leaves the deliveries of other apps alone', () => {
	for (const body of [
		'{"name":"ORDER_PLACED"}',
		'{"object":"ACTIVITY","id":"1","name":"OTHER"}',
		'no json',
	])
		expect(webhookContract.eventName(request(body))).toBeNull();
});
