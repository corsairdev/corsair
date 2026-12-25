import type { z } from 'zod';
import { adaptyEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse(value).success;
const who = { customer_user_id: 'jane@example.com' };
const pid = { profile_id: '3286abd3-48b0-4e9c-a5f6-ac0a006804a6' };
const at = '2026-12-10T10:00:00Z';
const price = { country: 'US', currency: 'USD', value: 9.99 };
const buy = {
	...who,
	store: 'stripe',
	environment: 'Production',
	store_product_id: 'a',
	store_transaction_id: '1',
	store_original_transaction_id: '1',
	price,
	purchased_at: at,
};
const idempotency_key = '7b0a3c52-2f0e-4c67-9a53-0d7d1c1f5b11';
const coins = (...items: object[]) => ({ ...who, idempotency_key, items });
const renewal = {
	...buy,
	originally_purchased_at: at,
	expires_at: at,
	renew_status: true,
};
const person = {
	external_profile_id: 'u',
	external_created_at: at,
	email: 'a@example.com',
};
const period = { filters: { date: ['2026-12-01'] }, to_period: '6+' };
const one = { currency_code: 'COINS', amount: 5 };
const paywall_id = 'fd891d4f-5906-45b9-97c1-13cc3dc665df';
const config = { locale: 'en', data: '{"a":1}' };
const event = {
	event_type: 'subscription_started',
	event_id: 'e',
	event_datetime: at,
	external_profile_id: 'u',
	store: 'app_store',
	store_product_id: 'p',
	store_transaction_id: '1',
	store_original_transaction_id: '1',
	purchased_at: at,
	originally_purchased_at: at,
};
const custom = { event_id: 'e', event_datetime: at, external_profile_id: 'u' };

test.each([
	['profiles.get', who],
	['profiles.get', pid],
	['profiles.update', { ...pid, last_name: 'Doe' }],
	[
		'accessLevels.grant',
		{ ...who, access_level_id: 'a', expires_at: '2020-01-01T00:00:00Z' },
	],
	[
		'purchases.recordOneTime',
		{ ...buy, price: { ...price, fee_amount: 0, tax_amount: 0 } },
	],
	[
		'currency.createTransaction',
		coins(one, { currency_code: 'GEMS', amount: -5 }),
	],
	['paywalls.updateRemoteConfigs', { paywall_id, remote_configs: [config] }],
	[
		'analytics.getChart',
		{ chart_id: 'mrr', filters: { date: ['2026-12-01'] } },
	],
	['mail.sendTransactionEvent', { ...event, expires_at: at }],
	['accessLevels.grant', { ...who, access_level_id: 'a', expires_at: null }],
	['profiles.setAnalyticsDisabled', { ...who, analytics_disabled: true }],
	[
		'purchases.recordOneTime',
		{ ...buy, offer: null, refunded_at: null, cancellation_reason: null },
	],
	[
		'purchases.recordSubscription',
		{
			...renewal,
			billing_issue_detected_at: null,
			grace_period_expires_at: null,
		},
	],
	['analytics.getConversion', { ...period, from_period: 1 }],
	['analytics.getConversion', { ...period, from_period: null }],
	['mail.saveProfile', { ...person, email_consent: 'no' }],
	[
		'mail.saveProfile',
		{ ...person, email_consent: 'keep', already_saved: true },
	],
	[
		'mail.sendTransactionEvent',
		{ ...event, event_type: 'non_subscription_purchase' },
	],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	// One user, always named, and in a form a header can carry.
	['profiles.get', {}],
	['profiles.delete', {}],
	['profiles.delete', { ...who, ...pid }],
	['profiles.delete', { customer_user_id: '' }],
	['profiles.delete', { customer_user_id: 'a\nb' }],
	['profiles.get', { customer_user_id: 'žana' }],
	['mail.deleteProfile', {}],
	['mail.deleteProfile', { external_profile_id: 'a', email: 'a@example.com' }],
	['web.recordPaywallView', { store: 'stripe', variation_id: paywall_id }],
	// What has an effect for life, on privacy or on money is always said.
	['accessLevels.grant', { ...who, access_level_id: 'a' }],
	['mail.saveProfile', person],
	['mail.saveProfile', { ...person, email_consent: 'keep' }],
	[
		'mail.saveProfile',
		{ ...person, email_consent: 'keep', already_saved: false },
	],
	['mail.saveProfile', { ...person, email_consent: null }],
	[
		'profiles.update',
		{ ...who, first_name: 'Jane', analytics_disabled: false },
	],
	['currency.createTransaction', { ...who, items: [one] }],
	['purchases.recordOneTime', { ...buy, price: { ...price, value: -9.99 } }],
	[
		'purchases.recordSubscription',
		{ ...renewal, expires_at: '2026-12-09T10:00:00Z' },
	],
	// Nothing to save.
	['profiles.update', who],
	['refundSaver.update', who],
	['integrationIds.set', who],
	[
		'accessLevels.grant',
		{ ...who, access_level_id: 'a', starts_at: at, expires_at: at },
	],
	['purchases.recordOneTime', { ...buy, price: { ...price, fee_amount: 1 } }],
	[
		'purchases.recordOneTime',
		{ ...buy, price: { ...price, fee_amount: 9, tax_amount: 1 } },
	],
	['purchases.recordOneTime', { ...buy, environment: undefined }],
	[
		'purchases.recordOneTime',
		{ ...buy, offer: { category: 'win_back', type: 'free_trial' } },
	],
	['purchases.recordOneTime', { ...buy, purchased_at: '2026-02-30T10:00:00Z' }],
	['currency.createTransaction', coins()],
	['currency.createTransaction', coins({ ...one, amount: 0 })],
	['currency.createTransaction', coins(one, one)],
	['currency.createTransaction', { ...coins(one), store: 'app_store' }],
	// An empty list would delete every config.
	['paywalls.updateRemoteConfigs', { paywall_id, remote_configs: [] }],
	[
		'paywalls.updateRemoteConfigs',
		{ paywall_id, remote_configs: [config, config] },
	],
	[
		'paywalls.updateRemoteConfigs',
		{ paywall_id, remote_configs: [{ ...config, data: '{a' }] },
	],
	[
		'analytics.getChart',
		{ chart_id: 'mrr', filters: { date: ['2026-12-02', '2026-12-01'] } },
	],
	['analytics.getChart', { chart_id: 'mrr', filters: { date: [] } }],
	['mail.sendTransactionEvent', event],
	[
		'mail.sendTransactionEvent',
		{ ...event, expires_at: '2026-12-09T10:00:00Z' },
	],
	['mail.sendCustomEvent', { ...custom, event_type: 'deleted' }],
	['mail.sendCustomEvent', { ...custom, event_type: 'Done' }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
