import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { qonto } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

const secret = 'test-secret';
const now = 1704110400;
beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(now * 1000));
const signed = (rawBody: string, value: string) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody,
	headers: { 'X-Qonto-Signature': value },
});
const sign = (body: string, time = now) =>
	't=' +
	time +
	',v1=' +
	createHmac('sha256', secret)
		.update(time + '.' + body)
		.digest('hex');

it('accepts the example of the Qonto docs and refuses anything else', () => {
	// Body, header and secret are from https://docs.qonto.com/guides/webhooks/setup
	const body = '{"test":"data"}';
	const hex =
		'56aff06dc227db80d6568a5070f912c601c31f20451745d257cbc0b5dfa93805';
	const ok = (value: string, raw = body, key = secret) =>
		webhookContract.verify(signed(raw, value), key);
	expect(ok('t=1704110400,v1=' + hex)).toBe(true);
	expect(ok('t=1704110400,v1=' + hex, body + ' ')).toBe(false);
	expect(ok('t=1704110400,v1=' + hex, body, 'other')).toBe(false);
	expect(ok('t=1704110400,v1=' + hex, body, '')).toBe(false);
	expect(ok('t=1704110401,v1=' + hex)).toBe(false);
	for (const value of [
		hex,
		'v1=' + hex,
		't=1704110400',
		't=1704110400,v1=' + hex.slice(2),
		'',
	])
		expect(ok(value)).toBe(false);
	jest.spyOn(Date, 'now').mockReturnValue((now + 301) * 1000);
	expect(ok('t=1704110400,v1=' + hex)).toBe(false);
});

// The payloads are the examples of the reference. Where one page covers several
// events, only the name of the event is changed.
type Sample = {
	id: string;
	type: string;
	organization_id: string;
	data: { id?: string; payment_link_id?: string; status?: string };
};
// The examples of the reference differ from event to event, so TypeScript sees no common
// type in this list and takes the one below only by way of unknown.
const cases = [
	[
		'transactions',
		'created',
		'v1/transactions:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transactions',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'created',
				id: '123e4567-e89b-12d3-a456-426614174000',
				transaction_id: 'super-transaction-6576',
				amount: 50.01,
				currency: 'EUR',
				local_amount: 45.01,
				local_currency: 'USD',
				side: 'debit',
				settled_balance: 100.02,
				operation_type: 'transfer',
				status: 'completed',
				label: 'ACME Corp',
				clean_counterparty_name: 'ACME Corp',
				note: 'Business lunch',
				reference: 'INV-1234',
				settled_at: '2025-01-24T10:54:00Z',
				emitted_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
				attachment_ids: ['attachment-1', 'attachment-2'],
				subject_type: 'Transfer',
				bank_account_id: '123e4567-e89b-12d3-a456-426614174000',
				transfer: {
					counterparty_account_number: '123456789',
					counterparty_account_number_format: 'account_number',
					counterparty_bank_identifier: '987654321',
					counterparty_bank_identifier_format: 'bic',
				},
			},
		},
	],
	[
		'transactions',
		'updated',
		'v1/transactions:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transactions',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'updated',
				id: '123e4567-e89b-12d3-a456-426614174000',
				transaction_id: 'super-transaction-6576',
				amount: 50.01,
				currency: 'EUR',
				local_amount: 45.01,
				local_currency: 'USD',
				side: 'debit',
				settled_balance: 100.02,
				operation_type: 'transfer',
				status: 'completed',
				label: 'ACME Corp',
				clean_counterparty_name: 'ACME Corp',
				note: 'Business lunch',
				reference: 'INV-1234',
				settled_at: '2025-01-24T10:54:00Z',
				emitted_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
				attachment_ids: ['attachment-1', 'attachment-2'],
				subject_type: 'Transfer',
				bank_account_id: '123e4567-e89b-12d3-a456-426614174000',
				transfer: {
					counterparty_account_number: '123456789',
					counterparty_account_number_format: 'account_number',
					counterparty_bank_identifier: '987654321',
					counterparty_bank_identifier_format: 'bic',
				},
			},
		},
	],
	[
		'bankAccounts',
		'created',
		'v1/accounts:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/accounts',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'created',
				id: '123e4567-e89b-12d3-a456-426614174000',
				slug: 'example-account',
				iban: 'DE89370400440532013000',
				currency: 'EUR',
				authorized_balance: { amount: '1000.00', currency: 'EUR' },
				name: 'Example Account',
				status: 'active',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'bankAccounts',
		'updated',
		'v1/accounts:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/accounts',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'updated',
				id: '123e4567-e89b-12d3-a456-426614174000',
				slug: 'example-account',
				iban: 'DE89370400440532013000',
				currency: 'EUR',
				authorized_balance: { amount: '1000.00', currency: 'EUR' },
				name: 'Example Account',
				status: 'active',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'organization',
		'suspended',
		'v1/organizations:suspended',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/organizations',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'suspended',
				id: '123e4567-e89b-12d3-a456-426614174000',
				legal_name: 'Elektro Tesla GmbH',
				slug: 'elektro-tesla-gmbh-3066',
				locale: 'de',
				legal_country: 'DE',
				legal_form: 'GmbH',
				legal_sector: '6200Z',
				legal_number: '12A34FC5',
				legal_registration_date: '2022-01-01',
				legal_share_capital: 100000,
				contract_signed_at: '2022-12-01T08:57:00.123Z',
				status: 'suspended',
				created_at: '2022-12-01T08:57:00.123Z',
				updated_at: '2022-12-01T08:57:00.123Z',
			},
		},
	],
	[
		'organization',
		'deactivated',
		'v1/organizations:deactivated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/organizations',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'deactivated',
				id: '123e4567-e89b-12d3-a456-426614174000',
				legal_name: 'Elektro Tesla GmbH',
				slug: 'elektro-tesla-gmbh-3066',
				locale: 'de',
				legal_country: 'DE',
				legal_form: 'GmbH',
				legal_sector: '6200Z',
				legal_number: '12A34FC5',
				legal_registration_date: '2022-01-01',
				legal_share_capital: 100000,
				contract_signed_at: '2022-12-01T08:57:00.123Z',
				status: 'suspended',
				created_at: '2022-12-01T08:57:00.123Z',
				updated_at: '2022-12-01T08:57:00.123Z',
			},
		},
	],
	[
		'memberships',
		'created',
		'v1/memberships:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/memberships',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'created',
				id: 'c9f9f051-7558-451c-b310-f4b8521424aa',
				first_name: 'Bruce Thomas Patrick',
				last_name: 'Wayne',
				email: 'batman@dc-comics.com',
				phone_number: '+49123456789',
				position: 'CEO Batman corp',
				status: 'active',
				role: 'owner',
				locale: 'en',
				team_id: 'd1f9f066-5642-462d-b421-a7d8521556bc',
				kyc_status: 'accepted',
			},
		},
	],
	[
		'memberships',
		'updated',
		'v1/memberships:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/memberships',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'updated',
				id: 'c9f9f051-7558-451c-b310-f4b8521424aa',
				first_name: 'Bruce Thomas Patrick',
				last_name: 'Wayne',
				email: 'batman@dc-comics.com',
				phone_number: '+49123456789',
				position: 'CEO Batman corp',
				status: 'active',
				role: 'owner',
				locale: 'en',
				team_id: 'd1f9f066-5642-462d-b421-a7d8521556bc',
				kyc_status: 'accepted',
			},
		},
	],
	[
		'cards',
		'created',
		'v1/cards:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'created',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'activated',
		'v1/cards:activated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:56:00Z',
			data: {
				event: 'activated',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'live',
				masked_pan: '511768******7662',
				exp_month: '3',
				exp_year: '2028',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:56:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'unlocked',
		'v1/cards:unlocked',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'unlocked',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'locked',
		'v1/cards:locked',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'locked',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'nicknameUpdated',
		'v1/cards:nickname_updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'nickname_updated',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'optionsUpdated',
		'v1/cards:options_updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'options_updated',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'limitsUpdated',
		'v1/cards:limits_updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'limits_updated',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'restrictionsUpdated',
		'v1/cards:restrictions_updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'restrictions_updated',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'deactivated',
		'v1/cards:deactivated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T11:20:00Z',
			data: {
				event: 'deactivated',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'discarded',
				masked_pan: '511768******7662',
				exp_month: '3',
				exp_year: '2024',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T11:20:00Z',
				created_at: '2023-05-15T14:30:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
				deactivated_at: '2025-01-24T11:20:00Z',
			},
		},
	],
	[
		'cards',
		'discarded',
		'v1/cards:discarded',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'discarded',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'cards',
		'expired',
		'v1/cards:expired',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/cards',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'expired',
				id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				nickname: '💳 for 🍗',
				status: 'pending',
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: true,
				atm_daily_limit: '1000.00',
				atm_daily_limit_option: true,
				atm_monthly_limit: '1000.00',
				payment_monthly_limit: '1000.00',
				payment_daily_limit: '1000.00',
				payment_daily_limit_option: true,
				payment_transaction_limit: '1000.00',
				payment_transaction_limit_option: true,
				active_days: [1, 3, 5],
				holder_id: 'a2b0c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
				bank_account_id: 'b3c4d5e6-f7a8-9b0c-1d2e-3f4a5b6c7d8e',
				updated_at: '2025-01-24T10:55:00Z',
				created_at: '2025-01-24T10:55:00Z',
				card_type: 'debit',
				card_level: 'standard',
				category_tags: ['transport', 'restaurant_and_bar', 'food_and_grocery'],
				renewal: false,
				upsell: false,
			},
		},
	],
	[
		'beneficiaries',
		'created',
		'v1/beneficiaries:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/beneficiaries',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'created',
				id: 'ce91bc4e-68d6-4ab0-bfab-4a9403f7f316',
				name: 'Alice In Wonderland',
				status: 'pending',
				iban: 'FR7630006000011234567890189',
				bic: 'AGRIFRPP',
				trusted: true,
				created_at: '2021-01-27T22:05:07.000Z',
				updated_at: '2021-01-27T22:05:07.000Z',
			},
		},
	],
	[
		'beneficiaries',
		'updated',
		'v1/beneficiaries:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/beneficiaries',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'updated',
				id: 'ce91bc4e-68d6-4ab0-bfab-4a9403f7f316',
				name: 'Alice In Wonderland',
				status: 'pending',
				iban: 'FR7630006000011234567890189',
				bic: 'AGRIFRPP',
				trusted: true,
				created_at: '2021-01-27T22:05:07.000Z',
				updated_at: '2021-01-27T22:05:07.000Z',
			},
		},
	],
	[
		'beneficiaries',
		'deleted',
		'v1/beneficiaries:deleted',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/beneficiaries',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'deleted',
				id: 'ce91bc4e-68d6-4ab0-bfab-4a9403f7f316',
				name: 'Alice In Wonderland',
				status: 'pending',
				iban: 'FR7630006000011234567890189',
				bic: 'AGRIFRPP',
				trusted: true,
				created_at: '2021-01-27T22:05:07.000Z',
				updated_at: '2021-01-27T22:05:07.000Z',
			},
		},
	],
	[
		'sepaTransfers',
		'created',
		'v1/transfers:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transfers',
			created_at: '2025-04-22T12:00:00Z',
			data: {
				event: 'created',
				scheme: 'sepa',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				target_amount: null,
				status: 'pending',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				declined_reason: null,
				scheduled_date: '2025-04-22',
				created_at: '2025-04-22T12:00:00Z',
				processed_at: null,
				completed_at: null,
				transaction_id: null,
				recurring_transfer_id: null,
			},
		},
	],
	[
		'sepaTransfers',
		'processing',
		'v1/transfers:processing',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transfers',
			created_at: '2026-01-15T10:30:00Z',
			data: {
				event: 'processing',
				scheme: 'international',
				id: '0d6273cf-e4d0-469a-a3c8-d2196143470c',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 100.0,
				amount_cents: 10000,
				amount_currency: 'EUR',
				target_amount: { currency: 'USD', value: '118.50' },
				status: 'processing',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Invoice 2026-001',
				note: null,
				declined_reason: null,
				scheduled_date: '2026-01-15',
				created_at: '2026-01-15T10:30:00Z',
				processed_at: '2026-01-15T10:30:00Z',
				completed_at: null,
				transaction_id: 'd5e6f7a8-b9c0-4d1e-8f3a-4b5c6d7e8f90',
				recurring_transfer_id: null,
			},
		},
	],
	[
		'sepaTransfers',
		'settled',
		'v1/transfers:settled',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transfers',
			created_at: '2025-04-22T14:30:00Z',
			data: {
				event: 'settled',
				scheme: 'sepa',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				target_amount: null,
				status: 'settled',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				declined_reason: null,
				scheduled_date: '2025-04-22',
				created_at: '2025-04-22T12:00:00Z',
				processed_at: '2025-04-22T12:05:00Z',
				completed_at: '2025-04-22T14:30:00Z',
				transaction_id: 'd5e6f7a8-b9c0-4d1e-8f3a-4b5c6d7e8f90',
				recurring_transfer_id: null,
			},
		},
	],
	[
		'sepaTransfers',
		'declined',
		'v1/transfers:declined',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transfers',
			created_at: '2025-04-22T12:06:00Z',
			data: {
				event: 'declined',
				scheme: 'sepa',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				target_amount: null,
				status: 'declined',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Lease payment',
				note: null,
				declined_reason: 'debit_account_insufficient_funds',
				scheduled_date: '2025-04-22',
				created_at: '2025-04-22T12:00:00Z',
				processed_at: '2025-04-22T12:05:00Z',
				completed_at: '2025-04-22T12:06:00Z',
				transaction_id: null,
				recurring_transfer_id: null,
			},
		},
	],
	[
		'sepaTransfers',
		'canceled',
		'v1/transfers:canceled',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/transfers',
			created_at: '2025-04-22T12:03:00Z',
			data: {
				event: 'canceled',
				scheme: 'sepa',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				target_amount: null,
				status: 'canceled',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				declined_reason: null,
				scheduled_date: '2025-04-22',
				created_at: '2025-04-22T12:00:00Z',
				processed_at: null,
				completed_at: '2025-04-22T12:03:00Z',
				transaction_id: null,
				recurring_transfer_id: null,
			},
		},
	],
	[
		'recurringTransfers',
		'created',
		'v1/recurring-transfers:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/recurring-transfers',
			created_at: '2025-04-22T12:00:00Z',
			data: {
				event: 'created',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				frequency: 'monthly',
				first_execution_date: '2025-04-22',
				last_execution_date: '2026-08-21',
				next_execution_date: '2025-05-22',
				created_at: '2025-04-22T12:00:00Z',
				updated_at: '2025-04-22T12:00:00Z',
			},
		},
	],
	[
		'recurringTransfers',
		'canceled',
		'v1/recurring-transfers:canceled',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/recurring-transfers',
			created_at: '2025-06-02T09:15:00Z',
			data: {
				event: 'canceled',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				initiator_id: '8b1a9953-2c31-4f9d-9c0e-1f2b3c4d5e6f',
				bank_account_id: 'b3f1c2d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				beneficiary_id: 'c4d5e6f7-a8b9-4c0d-8e2f-3a4b5c6d7e8f',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				frequency: 'monthly',
				first_execution_date: '2025-04-22',
				last_execution_date: '2026-08-21',
				next_execution_date: null,
				created_at: '2025-04-22T12:00:00Z',
				updated_at: '2025-06-02T09:15:00Z',
			},
		},
	],
	[
		'paymentLinks',
		'created',
		'v1/payment-links:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/payment-links',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'created',
				status: 'open',
				payment_link_id: '0199e1de-4fa1-7324-9aed-0b0f6a65243e',
				amount: { currency: 'EUR', value: '77052.50' },
				potential_payment_methods: [
					'bank_transfer',
					'credit_card',
					'apple_pay',
				],
				resource_id: '0199e1de-4e01-72b7-86a0-fbe4e0475d56',
				resource_metadata: { invoice_number: 'H2025-343' },
				resource_type: 'Invoice',
				expired_at: '2026-10-14T08:37:47Z',
				created_at: '2025-10-14T08:37:47Z',
				updated_at: '2025-10-14T08:37:47Z',
			},
		},
	],
	[
		'paymentLinks',
		'updated',
		'v1/payment-links:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/payment-links',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'updated',
				status: 'open',
				payment_link_id: '0199e1de-4fa1-7324-9aed-0b0f6a65243e',
				amount: { currency: 'EUR', value: '77052.50' },
				potential_payment_methods: [
					'bank_transfer',
					'credit_card',
					'apple_pay',
				],
				resource_id: '0199e1de-4e01-72b7-86a0-fbe4e0475d56',
				resource_metadata: { invoice_number: 'H2025-343' },
				resource_type: 'Invoice',
				expired_at: '2026-10-14T08:37:47Z',
				created_at: '2025-10-14T08:37:47Z',
				updated_at: '2025-10-14T08:37:47Z',
			},
		},
	],
	[
		'paymentLinks',
		'connectionEnabled',
		'v1/payment-links-connections:connection_enabled',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/payment-links-connections',
			created_at: '2025-01-24T10:55:00Z',
			data: { event: 'connection_enabled' },
		},
	],
	[
		'paymentLinks',
		'connectionRevoked',
		'v1/payment-links-connections:connection_revoked',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/payment-links-connections',
			created_at: '2025-01-24T10:55:00Z',
			data: { event: 'connection_revoked' },
		},
	],
	[
		'directDebitMandates',
		'accepted',
		'v1/sepa-direct-debit-mandates:accepted',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/sepa-direct-debit-mandates',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'accepted',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				unique_mandate_reference: 'UMR-...',
				status: 'approved',
				mandate_signature_date: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'directDebitCollections',
		'onHold',
		'v1/sepa-direct-debit-collections:on_hold',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/sepa-direct-debit-collections',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'on_hold',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				direct_debit_subscription_id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				amount: { value: '102.34', currency: 'EUR' },
				reference: 'ref-123',
				status: 'completed',
				collection_date: '2026-01-01',
			},
		},
	],
	[
		'directDebitCollections',
		'completed',
		'v1/sepa-direct-debit-collections:completed',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/sepa-direct-debit-collections',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'completed',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				direct_debit_subscription_id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				amount: { value: '102.34', currency: 'EUR' },
				reference: 'ref-123',
				status: 'completed',
				collection_date: '2026-01-01',
			},
		},
	],
	[
		'directDebitCollections',
		'failed',
		'v1/sepa-direct-debit-collections:failed',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/sepa-direct-debit-collections',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'failed',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				direct_debit_subscription_id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				amount: { value: '102.34', currency: 'EUR' },
				reference: 'ref-123',
				status: 'rejected',
				status_reason: 'insufficient_funds',
				collection_date: '2026-01-01',
			},
		},
	],
	[
		'directDebitCollections',
		'returned',
		'v1/sepa-direct-debit-collections:returned',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/sepa-direct-debit-collections',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'returned',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				direct_debit_subscription_id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				amount: { value: '102.34', currency: 'EUR' },
				reference: 'ref-123',
				status: 'completed',
				collection_date: '2026-01-01',
			},
		},
	],
	[
		'directDebitCollections',
		'refunded',
		'v1/sepa-direct-debit-collections:refunded',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/sepa-direct-debit-collections',
			created_at: '2025-01-24T10:55:00Z',
			data: {
				event: 'refunded',
				id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				direct_debit_subscription_id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
				amount: { value: '102.34', currency: 'EUR' },
				reference: 'ref-123',
				status: 'completed',
				collection_date: '2026-01-01',
			},
		},
	],
	[
		'terminals',
		'authorized',
		'v1/terminal-payments:authorized',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/terminal-payments',
			created_at: '2026-04-28T13:02:32Z',
			data: {
				event: 'authorized',
				id: '019dd42e-87cf-7072-863e-7fef8714c2c0',
				terminal_id: '019d7188-1476-7a74-a7da-01c57793eb93',
				poi_id: 'S1F2-000158244717080',
				amount: { value: '20.00', currency: 'EUR' },
				authorized_amount: { value: '21.00', currency: 'EUR' },
				tip_amount: { value: '1.00', currency: 'EUR' },
				payment_method: 'cartebancaire',
				card_summary: '2120',
				metadata: '{"order_id": "zelty-order-456"}',
				created_at: '2026-04-28T13:01:52Z',
				authorized_at: '2026-04-28T13:02:00Z',
			},
		},
	],
	[
		'terminals',
		'refused',
		'v1/terminal-payments:refused',
		{
			id: '123e4567-e89b-12d3-a456-426614174001',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/terminal-payments',
			created_at: '2026-04-28T14:15:10Z',
			data: {
				event: 'refused',
				id: '019dd501-a2b3-7c4d-8e5f-6a7b8c9d0e1f',
				terminal_id: '019d7188-1476-7a74-a7da-01c57793eb93',
				poi_id: 'S1F2-000158244717080',
				amount: { value: '35.00', currency: 'EUR' },
				payment_method: 'visa',
				card_summary: '1234',
				failure_reason: '214 Declined online',
				metadata: '{"order_id": "zelty-order-457"}',
				created_at: '2026-04-28T14:15:05Z',
			},
		},
	],
	[
		'clients',
		'created',
		'v1/clients:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/clients',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'created',
				id: 'ce91bc4e-68d6-4ab0-bfab-4a9403f7f316',
				kind: 'company',
				type: 'company',
				name: 'Acme SAS',
				email: 'billing@acme.example',
				extra_emails: ['accounting@acme.example'],
				phone: { country_code: '+33', number: '612345678' },
				phone_number: '+33612345678',
				tax_identification_number: 'FR12345678901',
				vat_number: 'FR12345678901',
				locale: 'fr',
				currency: 'EUR',
				address: '10 Rue de Rivoli',
				city: 'Paris',
				zip_code: '75001',
				country_code: 'FR',
				billing_address: {
					street_address: '10 Rue de Rivoli',
					zip_code: '75001',
					city: 'Paris',
					country_code: 'FR',
				},
				created_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'clients',
		'updated',
		'v1/clients:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/clients',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'updated',
				id: 'ce91bc4e-68d6-4ab0-bfab-4a9403f7f316',
				kind: 'company',
				type: 'company',
				name: 'Acme SAS',
				email: 'billing@acme.example',
				extra_emails: ['accounting@acme.example'],
				phone: { country_code: '+33', number: '612345678' },
				phone_number: '+33612345678',
				tax_identification_number: 'FR12345678901',
				vat_number: 'FR12345678901',
				locale: 'fr',
				currency: 'EUR',
				address: '10 Rue de Rivoli',
				city: 'Paris',
				zip_code: '75001',
				country_code: 'FR',
				billing_address: {
					street_address: '10 Rue de Rivoli',
					zip_code: '75001',
					city: 'Paris',
					country_code: 'FR',
				},
				created_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'clients',
		'deleted',
		'v1/clients:deleted',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/clients',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'deleted',
				id: 'ce91bc4e-68d6-4ab0-bfab-4a9403f7f316',
				kind: 'company',
				type: 'company',
				name: 'Acme SAS',
				email: 'billing@acme.example',
				extra_emails: ['accounting@acme.example'],
				phone: { country_code: '+33', number: '612345678' },
				phone_number: '+33612345678',
				tax_identification_number: 'FR12345678901',
				vat_number: 'FR12345678901',
				locale: 'fr',
				currency: 'EUR',
				address: '10 Rue de Rivoli',
				city: 'Paris',
				zip_code: '75001',
				country_code: 'FR',
				billing_address: {
					street_address: '10 Rue de Rivoli',
					zip_code: '75001',
					city: 'Paris',
					country_code: 'FR',
				},
				created_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'products',
		'created',
		'v1/products:created',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/products',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'created',
				id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
				title: 'Consulting hour',
				description: 'One hour of consulting services',
				internal_note: 'Reserved for premium customers',
				type: 'service',
				unit_price: '100.00',
				unit_price_incl_vat: '120.00',
				currency: 'EUR',
				unit: 'hour',
				vat_rate: '0.20',
				vat_exemption_code: '',
				links: [
					{ title: 'Product page', url: 'https://www.example.com/product' },
				],
				created_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'products',
		'updated',
		'v1/products:updated',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/products',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'updated',
				id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
				title: 'Consulting hour',
				description: 'One hour of consulting services',
				internal_note: 'Reserved for premium customers',
				type: 'service',
				unit_price: '100.00',
				unit_price_incl_vat: '120.00',
				currency: 'EUR',
				unit: 'hour',
				vat_rate: '0.20',
				vat_exemption_code: '',
				links: [
					{ title: 'Product page', url: 'https://www.example.com/product' },
				],
				created_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'products',
		'deleted',
		'v1/products:deleted',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/products',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				event: 'deleted',
				id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
				title: 'Consulting hour',
				description: 'One hour of consulting services',
				internal_note: 'Reserved for premium customers',
				type: 'service',
				unit_price: '100.00',
				unit_price_incl_vat: '120.00',
				currency: 'EUR',
				unit: 'hour',
				vat_rate: '0.20',
				vat_exemption_code: '',
				links: [
					{ title: 'Product page', url: 'https://www.example.com/product' },
				],
				created_at: '2025-01-24T10:54:00Z',
				updated_at: '2025-01-24T10:55:00Z',
			},
		},
	],
	[
		'clientInvoices',
		'changed',
		'v1/client-invoices',
		{
			id: '123e4567-e89b-12d3-a456-426614174000',
			subscription_id: '123e4567-e89b-12d3-a456-426614174000',
			organization_id: '123e4567-e89b-12d3-a456-426614174000',
			membership_id: '123e4567-e89b-12d3-a456-426614174000',
			type: 'v1/client-invoices',
			created_at: '2025-01-27T22:05:07.000Z',
			data: {
				id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
				number: 'INV001',
				purchase_order: '<string>',
				status: 'paid',
				contact_email: 'contact@qonto.com',
				terms_and_conditions: 'This is an example.',
				discount_conditions: 'Pas d’escompte accordé pour paiement anticipé.',
				late_payment_penalties:
					"En cas de non-paiement à la date d'échéance, des pénalités calculées à trois fois le taux d’intérêt légal seront appliquées.",
				legal_fixed_compensation:
					'Tout retard de paiement entraînera une indemnité forfaitaire pour frais de recouvrement de 40€.',
				header: 'This is an example.',
				footer: 'This is an example.',
				currency: 'EUR',
				total_amount: { value: '12.52', currency: 'EUR' },
				vat_amount: { value: '0.51', currency: 'EUR' },
				issue_date: '2022-03-01',
				due_date: '2022-03-01',
				performance_date: '2022-03-01',
				performance_start_date: '2022-03-01',
				performance_end_date: '2022-03-31',
				created_at: '2022-03-04T17:58:30+02:00',
				finalized_at: '2022-03-04T17:58:30+02:00',
				paid_at: '2022-03-04T17:58:30+02:00',
				stamp_duty_amount: '1.00',
				items: [
					{
						title: 'Plastic tables',
						description: 'Plastic tables for McDonald’s restaurants',
						quantity: '1.5',
						unit: 'meter',
						unit_price: { value: '10.0', currency: 'EUR' },
						vat_rate: '0.1',
						vat_exemption_reason: 'N1',
						discount: {
							type: 'percentage',
							amount: { value: '120', currency: 'EUR' },
						},
						total_vat: { value: '120', currency: 'EUR' },
						total_amount: { value: '300.50', currency: 'EUR' },
						subtotal: { value: '120', currency: 'EUR' },
					},
				],
				client: {
					id: '33v418bb-bd0d-4df4-865c-c07afab8bb48',
					name: "McDonald's",
					first_name: 'Jane',
					last_name: 'Doe',
					type: 'individual',
					email: 'client@qonto.com',
					vat_number: 'FR32123456789',
					tax_identification_number: '123456789',
					address: '1 place de l’Opéra',
					city: 'Paris',
					zip_code: '75010',
					province_code: '<string>',
					country_code: 'fr',
					recipient_code: '<string>',
					locale: 'fr',
					billing_address: {
						street_address: '123 Main Street',
						city: 'Paris',
						zip_code: '75010',
						province_code: '<string>',
						country_code: 'FR',
					},
					delivery_address: {
						street_address: '123 Main Street',
						city: 'Paris',
						zip_code: '75010',
						province_code: '<string>',
						country_code: 'FR',
					},
				},
				payment_methods: [
					{
						beneficiary_name: 'John Doe',
						bic: 'ABCDEFG1XXX',
						iban: 'FR1420041010050500013M02606',
						type: 'transfer',
					},
				],
				organization: {
					id: '3c90c3cc-0d44-4b50-8888-8dd25736052a',
					legal_name: '<string>',
					legal_number: '<string>',
					legal_country: '<string>',
					address_line_1: '<string>',
					address_line_2: '<string>',
					address_zipcode: '<string>',
					address_city: '<string>',
					address_country: '<string>',
					company_leadership: 'Jan Mueller',
					district_court: 'Munich',
					commercial_register_number: 'HRB12345B',
					vat_number: 'FR123456789',
					tax_number: '123/123/1234',
					legal_capital_share: { value: '10000.00', currency: 'EUR' },
					transaction_type: 'goods',
					vat_payment_condition: 'on_receipts',
				},
				invoice_type: 'standard',
				attachment_id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
				discount: {
					type: 'percentage',
					value: '0.1',
					amount: { value: '10.00', currency: 'EUR' },
				},
				einvoicing_status: 'pending',
				welfare_fund: { type: 'TC01', rate: '0.0001' },
				withholding_tax: { reason: 'RF01', rate: '0.01', amount: '1.00' },
			},
		},
	],
	[
		'consents',
		'revoked',
		'v1/consent-revocations',
		{
			id: '01968118-96ca-702f-8d57-63c23479dd5b',
			subscription_id: '01968118-d9fe-7b06-adec-19167234406c',
			organization_id: '01968118-ff61-71a1-8c88-9a5032bc0d28',
			membership_id: '01968119-23e1-7650-9eb5-0268e910cf80',
			type: 'v1/consent-revocations',
			created_at: '2025-01-01T10:00:00Z',
			data: {
				client_id: '01968119-8efd-7422-8a8a-75c9b45a6a69',
				revoked_at: '2025-01-01T10:00:00Z',
			},
		},
	],
] as unknown as [string, string, string, Sample][];
it.each(cases)(
	'gives %s.%s its IDs and nothing about people or money',
	async (group, action, event, sample) => {
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				qonto({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const name = (group + '.' + action) as keyof typeof webhookSchemas;
		const body = JSON.stringify(sample);
		const { response } = await processWebhook(
			app,
			{ 'X-Qonto-Signature': sign(body) },
			body,
		);
		expect(response).toMatchObject({ success: true });
		const { data } = after.mock.calls[0][1];
		expect(data).toMatchObject({
			event,
			id: sample.id,
			organizationId: sample.organization_id,
		});
		expect(data.recordId).toBe(sample.data.id ?? sample.data.payment_link_id);
		expect(data.status).toBe(sample.data.status);
		expect(Object.keys(data).join()).not.toMatch(
			/iban|amount|name|email|phone|metadata/i,
		);
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[name].payload.parse(payload)).toEqual(sample);
		expect(webhookContract.eventName(signed(body, ''))).toBe(name);
		// A forged delivery reaches neither hook.
		await processWebhook(app, { 'X-Qonto-Signature': sign(body + ' ') }, body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);
it('names no event for anything it does not know', () => {
	for (const body of [
		'not json',
		'{}',
		'{"id":"1","type":"v1/cards","data":{"event":"painted"}}',
	])
		expect(webhookContract.eventName(signed(body, ''))).toBeNull();
});

describe('setting itself up', () => {
	const target = 'https://hub.example.org/in/1';
	const mark = createHash('sha256').update(target).digest('hex').slice(0, 16);
	const ask = { target, secret: 'hub-secret', resource: '' };
	const kinds = [...new Set(cases.map(([, , event]) => event.split(':')[0]!))];
	type Hook = {
		id: string;
		callback_url: string;
		types: string[];
		secret?: string;
	};
	const vendor = (
		hooks: Hook[],
		options: {
			denied?: string[];
			broken?: string;
			stuck?: string;
			lost?: string;
		} = {},
	) => {
		const seen: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = new URL(String(input));
			seen.push(init?.method + ' ' + url.pathname.split('/')[3]);
			if (init?.method === 'GET') {
				const page = Number(url.searchParams.get('page'));
				return Response.json({
					subscriptions: hooks.slice(page - 1, page),
					meta: {
						current_page: page,
						next_page: page < hooks.length ? page + 1 : null,
					},
				});
			}
			if (init?.method === 'DELETE') {
				const id = url.pathname.split('/')[3];
				if (id === options.stuck)
					return Response.json(
						{},
						{ status: 500, headers: { 'Retry-After': '7' } },
					);
				const at = hooks.findIndex((h) => h.id === id);
				if (at < 0) return Response.json({}, { status: 404 });
				hooks.splice(at, 1);
				return new Response(null, { status: 204 });
			}
			const body = JSON.parse(String(init?.body));
			if (options.denied?.includes(body.types[0]))
				return Response.json(
					{ errors: [{ code: 'forbidden', detail: 'insufficient scopes' }] },
					{ status: 403 },
				);
			if (options.broken === body.types[0])
				return Response.json(
					{},
					{ status: 500, headers: { 'Retry-After': '7' } },
				);
			const hook = { id: 'n' + hooks.length, ...body };
			hooks.push(hook);
			if (options.lost === body.types[0])
				throw new Error('the answer was lost');
			return Response.json(hook, { status: 201 });
		});
		return seen;
	};
	const ctx = { key: 'mock-access' };

	it('makes one webhook for each kind of event with the secret of Hub', async () => {
		const other = {
			id: 'theirs',
			callback_url: 'https://example.org/other',
			types: ['v1/cards'],
		};
		const old = { id: 'old', callback_url: target, types: ['v1/cards'] };
		const hooks: Hook[] = [other, old];
		vendor(hooks);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: 'qonto@' + mark,
		});
		expect(hooks[0]).toBe(other);
		const ours = hooks.slice(1);
		expect(
			ours
				.map((h) => h.types)
				.flat()
				.sort(),
		).toEqual([...kinds].sort());
		for (const h of ours)
			expect(h).toMatchObject({ callback_url: target, secret: 'hub-secret' });
	});
	it('leaves out what the account may not read', async () => {
		const hooks: Hook[] = [];
		vendor(hooks, { denied: ['v1/cards', 'v1/clients'] });
		await webhookContract.subscribe(ctx, ask);
		expect(hooks).toHaveLength(kinds.length - 2);
	});
	it('asks for the permission when nothing is allowed', async () => {
		vendor([], { denied: kinds });
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'webhook',
		});
	});
	it('takes back what it made when one fails, and keeps the old ones', async () => {
		const old = { id: 'old', callback_url: target, types: ['v1/cards'] };
		const hooks: Hook[] = [old];
		vendor(hooks, { broken: kinds[3] });
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			status: 500,
		});
		expect(hooks).toEqual([old]);
	});
	it('takes back one whose answer was lost', async () => {
		const old = { id: 'old', callback_url: target, types: ['v1/cards'] };
		const hooks: Hook[] = [old];
		vendor(hooks, { lost: kinds[3] });
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toThrow(
			'connection failed',
		);
		expect(hooks).toEqual([old]);
		// Another setup at the same moment keeps what it made for another kind.
		const theirs = { id: 'theirs', callback_url: target, types: [kinds[9]!] };
		const spy = jest.mocked(globalThis.fetch);
		const usual = spy.getMockImplementation()!;
		spy.mockImplementation(async (input, init) => {
			if (init?.method === 'POST' && !hooks.includes(theirs))
				hooks.push(theirs);
			return usual(input, init);
		});
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toThrow(
			'connection failed',
		);
		expect(hooks).toEqual([old, theirs]);
	});
	it('says what stays when it can not take back everything', async () => {
		const hooks: Hook[] = [];
		vendor(hooks, { broken: kinds.at(-1), stuck: 'n0' });
		const error = await webhookContract.subscribe(ctx, ask).then(
			() => Promise.reject(new Error('not refused')),
			(e) => e,
		);
		expect(error.message).toMatch(
			/setup failed, and 1 new subscriptions could not be removed\. Delete them with webhookSubscriptions\.delete.*failed with 500/,
		);
		// What the first failure said about waiting is still there.
		expect(error).toMatchObject({
			status: 500,
			retryAfter: 7000,
			body: { message: error.message },
		});
		expect(hooks.map((h) => h.id)).toEqual(['n0']);
	});
	it('keeps the new ones when an old one can not be removed', async () => {
		const hooks: Hook[] = [
			{ id: 'old', callback_url: target, types: ['v1/cards'] },
		];
		vendor(hooks, { stuck: 'old' });
		await webhookContract.subscribe(ctx, ask);
		expect(hooks).toHaveLength(kinds.length + 1);
	});
	it('removes only what is on its own address', async () => {
		const other = {
			id: 'theirs',
			callback_url: 'https://example.org/other',
			types: ['v1/cards'],
		};
		const hooks: Hook[] = [other, { id: 'a', callback_url: target, types: [] }];
		vendor(hooks);
		await webhookContract.unsubscribe(ctx, {
			vendorId: 'qonto@' + mark,
			resource: '',
		});
		expect(hooks).toEqual([other]);
		await webhookContract.unsubscribe(ctx, {
			vendorId: 'qonto@' + mark,
			resource: '',
		});
		expect(hooks).toEqual([other]);
	});
});
