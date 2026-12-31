import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { Unchecked } from './client';
import { endpointMeta, endpoints } from './endpoints';
import { at } from './guards';

// Every operation has a body and a reply of its own, and these come from a JSON file. So
// their values are Unchecked, which client.ts explains, and each operation checks them.
type Case = {
	id: string;
	args: Record<string, Unchecked>;
	response: Record<string, Unchecked>;
	before?: { response: Unchecked }[];
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const find = (id: string) => structuredClone(cases.find((c) => c.id === id)!);
const mock = () => jest.spyOn(globalThis, 'fetch');
/** Without replies it leaves the mock as it is. */
function run(id: string, args: object, replies?: Unchecked[]) {
	if (replies) mock().mockReset();
	for (const body of replies ?? [])
		mock().mockResolvedValueOnce(Response.json(body));
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time. The
	// tree and this record don't overlap for TypeScript, which is why it goes over unknown.
	const tree = endpoints as unknown as Record<
		string,
		Record<string, (ctx: object, args: object) => Promise<Unchecked>>
	>;
	return tree[group]![action]!({ key: 'mock-access' }, args);
}
const failed = (result: Promise<Unchecked>): Promise<ApiError> =>
	result.then(
		(value) => {
			throw new Error('was not refused: ' + JSON.stringify(value));
		},
		(error: ApiError) => error,
	);
/** Sets one value inside a reply or a request. */
function put(target: object, path: string, value: Unchecked) {
	const names = path.split('.');
	const last = names.pop()!;
	const parent = names.reduce<object>(
		(node, name) => Reflect.get(node, name),
		target,
	);
	Reflect.set(parent, last, value);
}
const looks = (c: Case) => (c.before ?? []).map((look) => look.response);

// For each operation with a key: a request that sets every field the reply can repeat, and
// the reply that repeats it. Both are made from the same table as the comparison.
const full: Record<string, [Case['args'], Case['response']]> = {
	'bankAccounts.create': [
		{
			body: { bank_account: { name: 'Secondary business account' } },
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			bank_account: {
				id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				name: 'Secondary business account',
				organization_id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				status: 'active',
				main: true,
				iban: 'FR7616958000010123456789037',
				bic: 'QNTOFRP1XXX',
				currency: 'EUR',
				balance: '142188.43',
				balance_cents: 14218843,
				authorized_balance: '141148.12',
				authorized_balance_cents: 14114812,
				updated_at: '2024-04-03T12:00:00Z',
				is_external_account: false,
				account_number: 1234567890,
			},
		},
	],
	'sepaTransfers.create': [
		{
			payee_name: 'Acme SAS',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'proof_1234567890abcdef',
				transfer: {
					beneficiary_id: '66b7e300-0126-4905-9688-27b445a48c4e',
					bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
					reference: 'Lease payment',
					amount: '1100.50',
					note: 'Lease payment for offices in Paris',
					attachment_ids: ['394f77f1-0d2c-46fb-8a7e-a959dbdeee63'],
					scheduled_date: '2097-01-11',
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			transfer: {
				id: '08c9b6a2-9281-4aa9-93ab-d424d146e66a',
				initiator_id: '0348cfd2-9ce1-4260-88c3-66bf8f840e67',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				beneficiary_id: '66b7e300-0126-4905-9688-27b445a48c4e',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				status: 'pending',
				declined_reason: null,
				scheduled_date: '2097-01-11',
				created_at: '2026-07-14T10:00:00.000Z',
				updated_at: '2026-07-14T10:00:00.000Z',
				processed_at: null,
				completed_at: null,
				transaction_id: null,
				bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
				recurring_transfer_id: null,
			},
		},
	],
	'recurringTransfers.create': [
		{
			payee_name: 'Acme SAS',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'proof_1234567890abcdef',
				recurring_transfer: {
					beneficiary_id: '66b7e300-0126-4905-9688-27b445a48c4e',
					bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
					reference: 'Lease payment',
					amount: '1100.50',
					frequency: 'monthly',
					first_execution_date: '2095-04-22',
					last_execution_date: '2096-08-21',
					note: 'Lease payment for offices in Paris',
					attachment_ids: ['394f77f1-0d2c-46fb-8a7e-a959dbdeee63'],
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			recurring_transfer: {
				id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				initiator_id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
				status: 'active',
				amount: 1100.5,
				amount_cents: 110050,
				amount_currency: 'EUR',
				beneficiary_id: '66b7e300-0126-4905-9688-27b445a48c4e',
				reference: 'Lease payment',
				note: 'Lease payment for offices in Paris',
				first_execution_date: '2095-04-22',
				last_execution_date: '2096-08-21',
				next_execution_date: '2025-05-22',
				frequency: 'monthly',
				created_at: '2025-04-22T12:00:00Z',
				updated_at: '2025-04-22T12:00:00Z',
			},
		},
	],
	'bulkTransfers.create': [
		{
			body: {
				vop_proof_token: 'proof_1234567890abcdef',
				bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
				bulk_transfers: [
					{
						beneficiary_id: '66b7e300-0126-4905-9688-27b445a48c4e',
						reference: 'Inventory',
						amount: '100.50',
						payee_name: 'Acme',
						match_result: 'MATCH_RESULT_MATCH',
						client_transfer_id: '5c1f4e3a-9b7d-4a1e-8f2c-3d6b8a0e7f11',
					},
				],
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			bulk_transfer: {
				id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				initiator_id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				created_at: '2025-04-22T12:00:00Z',
				updated_at: '2025-04-22T12:00:00Z',
				total_count: 1,
				completed_count: 0,
				failed_count: 0,
				pending_count: 1,
				results: [
					{
						client_transfer_id: '5c1f4e3a-9b7d-4a1e-8f2c-3d6b8a0e7f11',
						transfer_id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
						errors: [],
						status: 'pending',
					},
				],
			},
		},
	],
	'internalTransfers.create': [
		{
			body: {
				internal_transfer: {
					debit_iban: 'IT12M3609201600032486198434',
					credit_iban: 'FR7630006000011234567890189',
					reference: 'Internal transfer',
					amount: '12345.67',
					currency: 'EUR',
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			internal_transfer: {
				id: '0ded2767-f44d-48b4-9e98-b8b6d9359c07',
				slug: 'yottanet-6666-1-transfer-52',
				status: 'pending',
				amount: 12.33,
				amount_cents: 1234567,
				currency: 'EUR',
				reference: 'Internal transfer',
				created_at: '2021-05-11T10:22:55.090Z',
			},
		},
	],
	'requests.decline': [
		{
			request_type: 'transfers',
			id: 'a1b2c3',
			body: { declined_note: 'Contact your manager please' },
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			request_virtual_card: {
				id: 'a1b2c3',
				request_type: 'virtual_card',
				initiator_id: '8fdb86eb-8e49-4be8-ab60-658b680629af',
				approver_id: null,
				note: 'personal needs',
				declined_note: 'Contact your manager please',
				status: 'declined',
				payment_monthly_limit: '500.00',
				currency: 'EUR',
				processed_at: null,
				created_at: '2021-10-11T14:28:28Z',
			},
		},
	],
	'beneficiaries.create': [
		{
			body: {
				beneficiary: {
					name: 'Acme',
					iban: 'IT60X0542811101000000123456',
					bic: 'DEUTDEFF',
					email: 'acme@example.com',
					activity_tag: 'food_and_grocery',
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			beneficiary: {
				id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				name: 'Acme',
				iban: 'IT60X0542811101000000123456',
				bic: 'DEUTDEFF',
				email: 'acme@example.com',
				activity_tag: 'food_and_grocery',
				status: 'validated',
				trusted: false,
				created_at: '2026-01-15T09:00:00Z',
				updated_at: '2026-01-15T09:00:00Z',
			},
		},
	],
	'international.createTransfer': [
		{
			payee_name: 'Acme SAS',
			body: {
				beneficiary_id: '0196edb0-9b6e-7554-9864-d111285a0a44',
				bank_account_id: '0196edb0-9b6e-7554-9864-d111285a0a42',
				quote_id: '0196edb0-9b6e-7554-9864-d111285a0a43',
				target_account_id: '123456',
				details: { reference: 'Payment for invoice #123' },
				source_amount: { currency: 'EUR', value: '100.00' },
				target_amount: { currency: 'EUR', value: '100.00' },
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			transfer: {
				id: '0d6273cf-e4d0-469a-a3c8-d2196143470c',
				beneficiary_id: '0196edb0-9b6e-7554-9864-d111285a0a44',
				bank_account_id: '0196edb0-9b6e-7554-9864-d111285a0a42',
				source_amount: { currency: 'EUR', value: '100.00' },
				target_amount: { currency: 'EUR', value: '100.00' },
				status: 'TRANSACTION_STATUS_PROCESSING',
			},
		},
	],
	'requests.createTransfer': [
		{
			body: {
				request_transfer: {
					note: 'Invoice of January',
					credit_iban: 'FR7630006000011234567890189',
					credit_account_name: 'Acme SAS',
					credit_account_currency: 'EUR',
					amount: '12.50',
					currency: 'EUR',
					reference: 'Invoice 2026-01',
					scheduled_date: '2096-03-06',
					recurrence: 'monthly',
					last_recurrence_date: '2096-12-06',
					attachment_ids: ['a1', 'a2'],
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			request_transfer: {
				id: 'bb8f8d1d-5f12-486e-8f8e-90cc2af76038',
				request_type: 'transfer',
				status: 'pending',
				initiator_id: '6b1872e4-08e4-42ec-9c82-b441ec242a9b',
				approver_id: null,
				note: 'Invoice of January',
				declined_note: null,
				creditor_name: 'Acme SAS',
				reference: 'Invoice 2026-01',
				amount: '12.50',
				currency: 'EUR',
				attachment_ids: ['a1', 'a2'],
				scheduled_date: '2096-03-06',
				recurrence: 'monthly',
				last_recurrence_date: '2096-12-06',
				processed_at: null,
				created_at: '2026-02-16T17:33:38.215Z',
			},
		},
	],
	'requests.createTransfers': [
		{
			body: {
				request_multi_transfer: {
					note: 'Invoices of January',
					transfers: [
						{
							amount: '12.50',
							currency: 'EUR',
							credit_iban: 'FR7630006000011234567890189',
							credit_account_name: 'Acme SAS',
							credit_account_currency: 'EUR',
							reference: 'Invoice 2026-02',
						},
					],
					scheduled_date: '2096-03-06',
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			request_multi_transfer: {
				id: 'bb8f8d1d-5f12-486e-8f8e-90cc2af76038',
				request_type: 'multi_transfer',
				status: 'pending',
				initiator_id: '6b1872e4-08e4-42ec-9c82-b441ec242a9b',
				approver_id: null,
				note: 'Invoices of January',
				declined_note: null,
				total_transfers_amount: '12.50',
				total_transfers_amount_currency: 'EUR',
				total_transfers_count: 1,
				scheduled_date: '2096-03-06',
				processed_at: null,
				created_at: '2023-02-16T17:33:38.215Z',
				transfers: [
					{
						id: 't0',
						credit_account_name: 'Acme SAS',
						amount: '12.50',
						currency: 'EUR',
						reference: 'Invoice 2026-02',
					},
				],
			},
		},
	],
	'cards.create': [
		{
			body: {
				card: {
					ship_to_business: false,
					atm_option: true,
					nfc_option: true,
					foreign_option: false,
					online_option: true,
					payment_monthly_limit: 500,
					holder_id: '1e5b8c2a-7d3f-4b6e-9a1c-5f2d8e7b4c10',
					initiator_id: '1e5b8c2a-7d3f-4b6e-9a1c-5f2d8e7b4c10',
					organization_id: '3f9a6d1b-2c4e-4d7f-8b5a-6e1c9d2f7a30',
					bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
					card_level: 'standard',
					atm_monthly_limit: 100,
					atm_daily_limit_option: true,
					atm_daily_limit: 50,
					payment_daily_limit_option: true,
					payment_daily_limit: 100,
					payment_transaction_limit_option: true,
					payment_transaction_limit: 50,
					active_days: [1, 2, 3],
					categories: ['transport'],
					card_design: 'standard.recycled.plastic.2023',
					type_of_print: 'print',
				},
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			card: {
				id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
				nickname: '💳 for 🍗',
				embossed_name: 'DOLORES KOULECHOV',
				status: 'pending',
				pin_set: true,
				mask_pan: '511768******7662',
				exp_month: '3',
				exp_year: '2024',
				last_activity_at: '2026-01-15T09:00:00Z',
				last_digits: '7662',
				ship_to_business: false,
				atm_option: true,
				nfc_option: true,
				online_option: true,
				foreign_option: false,
				atm_monthly_limit: 100,
				atm_monthly_spent: 1000,
				atm_daily_limit: 50,
				atm_daily_spent: 0,
				atm_daily_limit_option: true,
				payment_monthly_limit: 500,
				payment_monthly_spent: 1000,
				payment_daily_limit: 100,
				payment_daily_spent: 1000,
				payment_daily_limit_option: true,
				payment_transaction_limit: 50,
				payment_transaction_limit_option: true,
				active_days: [1, 2, 3],
				holder_id: '1e5b8c2a-7d3f-4b6e-9a1c-5f2d8e7b4c10',
				initiator_id: '1e5b8c2a-7d3f-4b6e-9a1c-5f2d8e7b4c10',
				bank_account_id: '420e13ac-9d3e-4c11-93a1-0c3c8304f2df',
				organization_id: '3f9a6d1b-2c4e-4d7f-8b5a-6e1c9d2f7a30',
				updated_at: '2026-01-15T09:00:00Z',
				created_at: '2026-01-15T09:00:00Z',
				shipped_at: '2026-01-15T09:00:00Z',
				card_type: 'debit',
				card_level: 'standard',
				payment_lifespan_limit: 100,
				payment_lifespan_spent: 42,
				pre_expires_at: '2026-01-15T09:00:00Z',
				categories: ['transport'],
				renewed: false,
				renewal: false,
				parent_card_summary: {
					id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11',
					last_digits: '7662',
				},
				had_operation: false,
				had_pin_operation: false,
				card_design: 'standard.recycled.plastic.2023',
				type_of_print: 'print',
				upsold: false,
				upsell: false,
				discard_on: '2022-11-30',
				reordered: false,
				appearance: {
					assets: {
						front_large:
							'https://qonto.com/card-designs/standard/standard.recycled.plastic.2023/front_large.png',
						front_small:
							'https://qonto.com/card-designs/standard/standard.recycled.plastic.2023/front_small.png',
						front_small_wallet:
							'https://qonto.com/card-designs/standard/standard.recycled.plastic.2023/front_small_wallet.png',
					},
					theme: 'dark',
					gradient_hex_color: '#000000',
				},
				has_only_user_liftable_locks: true,
			},
		},
	],
	'terminals.createPayment': [
		{
			id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
			body: {
				amount: { value: '13.30', currency: 'EUR' },
				metadata: { order_id: 'order-456', table: '12' },
			},
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
		},
		{
			terminal_payment: {
				id: '5f8a9b2c-1d3e-4f5a-8b9c-7d6e5f4a3b2c',
				terminal_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
				amount: { value: '13.30', currency: 'EUR' },
				metadata: { order_id: 'order-456', table: '12' },
				created_at: '2026-04-01T14:30:00Z',
			},
		},
	],
};
// One field of that reply is different in each.
const changed: [string, string, Unchecked][] = [
	['bankAccounts.create', 'bank_account.name', 'other'],
	['sepaTransfers.create', 'transfer.amount_cents', 110051],
	['sepaTransfers.create', 'transfer.bank_account_id', 'other'],
	['sepaTransfers.create', 'transfer.beneficiary_id', 'other'],
	['sepaTransfers.create', 'transfer.reference', 'other'],
	['sepaTransfers.create', 'transfer.note', 'other'],
	['sepaTransfers.create', 'transfer.scheduled_date', '2199-01-02'],
	['recurringTransfers.create', 'recurring_transfer.amount_cents', 110051],
	['recurringTransfers.create', 'recurring_transfer.bank_account_id', 'other'],
	['recurringTransfers.create', 'recurring_transfer.beneficiary_id', 'other'],
	['recurringTransfers.create', 'recurring_transfer.reference', 'other'],
	['recurringTransfers.create', 'recurring_transfer.note', 'other'],
	['recurringTransfers.create', 'recurring_transfer.frequency', 'other'],
	[
		'recurringTransfers.create',
		'recurring_transfer.first_execution_date',
		'2199-01-02',
	],
	[
		'recurringTransfers.create',
		'recurring_transfer.last_execution_date',
		'2199-01-02',
	],
	['internalTransfers.create', 'internal_transfer.amount_cents', 1234568],
	['internalTransfers.create', 'internal_transfer.currency', 'other'],
	['internalTransfers.create', 'internal_transfer.reference', 'other'],
	['beneficiaries.create', 'beneficiary.iban', 'other'],
	['beneficiaries.create', 'beneficiary.name', 'other'],
	['beneficiaries.create', 'beneficiary.bic', 'other'],
	['beneficiaries.create', 'beneficiary.email', 'other'],
	['beneficiaries.create', 'beneficiary.activity_tag', 'other'],
	['international.createTransfer', 'transfer.beneficiary_id', 'other'],
	['international.createTransfer', 'transfer.bank_account_id', 'other'],
	['international.createTransfer', 'transfer.source_amount.currency', 'other'],
	['international.createTransfer', 'transfer.target_amount.currency', 'other'],
	['requests.createTransfer', 'request_transfer.amount', '1.00'],
	['requests.createTransfer', 'request_transfer.currency', 'other'],
	['requests.createTransfer', 'request_transfer.creditor_name', 'other'],
	['requests.createTransfer', 'request_transfer.reference', 'other'],
	['requests.createTransfer', 'request_transfer.note', 'other'],
	['requests.createTransfer', 'request_transfer.scheduled_date', '2199-01-02'],
	['requests.createTransfer', 'request_transfer.recurrence', 'other'],
	[
		'requests.createTransfer',
		'request_transfer.last_recurrence_date',
		'2199-01-02',
	],
	['requests.createTransfer', 'request_transfer.attachment_ids', ['other']],
	['requests.createTransfers', 'request_multi_transfer.note', 'other'],
	[
		'requests.createTransfers',
		'request_multi_transfer.scheduled_date',
		'2199-01-02',
	],
	['cards.create', 'card.ship_to_business', true],
	['cards.create', 'card.atm_option', false],
	['cards.create', 'card.nfc_option', false],
	['cards.create', 'card.foreign_option', true],
	['cards.create', 'card.online_option', false],
	['cards.create', 'card.atm_monthly_limit', 101],
	['cards.create', 'card.atm_daily_limit_option', false],
	['cards.create', 'card.atm_daily_limit', 51],
	['cards.create', 'card.payment_monthly_limit', 501],
	['cards.create', 'card.payment_daily_limit_option', false],
	['cards.create', 'card.payment_daily_limit', 101],
	['cards.create', 'card.payment_transaction_limit_option', false],
	['cards.create', 'card.payment_transaction_limit', 51],
	['cards.create', 'card.holder_id', 'other'],
	['cards.create', 'card.initiator_id', 'other'],
	['cards.create', 'card.organization_id', 'other'],
	['cards.create', 'card.bank_account_id', 'other'],
	['cards.create', 'card.card_level', 'other'],
	['cards.create', 'card.card_design', 'other'],
	['cards.create', 'card.type_of_print', 'other'],
	['cards.create', 'card.active_days', ['other']],
	['cards.create', 'card.categories', ['other']],
	['terminals.createPayment', 'terminal_payment.amount.value', '1.00'],
	['terminals.createPayment', 'terminal_payment.amount.currency', 'other'],
	['terminals.createPayment', 'terminal_payment.terminal_id', 'other'],
	['terminals.createPayment', 'terminal_payment.metadata', {}],
	[
		'bulkTransfers.create',
		'bulk_transfer.results.0.client_transfer_id',
		'other',
	],
	['bulkTransfers.create', 'bulk_transfer.total_count', 3],
	[
		'requests.createTransfers',
		'request_multi_transfer.total_transfers_amount',
		'1.00',
	],
	[
		'requests.createTransfers',
		'request_multi_transfer.total_transfers_count',
		2,
	],
	[
		'requests.createTransfers',
		'request_multi_transfer.transfers.0.credit_account_name',
		'other',
	],
	[
		'requests.createTransfers',
		'request_multi_transfer.transfers.0.amount',
		'1.00',
	],
	[
		'requests.createTransfers',
		'request_multi_transfer.transfers.0.currency',
		'other',
	],
	[
		'requests.createTransfers',
		'request_multi_transfer.transfers.0.reference',
		'other',
	],
	['requests.decline', 'request_virtual_card.id', 'other'],
	['requests.decline', 'request_virtual_card.declined_note', 'other'],
];
const base = (id: string) => {
	const [args, response] = structuredClone(full[id]!);
	return { ...find(id), args, response };
};

it.each(Object.keys(full))(
	'%s takes the reply that repeats everything that was sent',
	async (id) => {
		const c = base(id);
		expect(await run(id, c.args, [...looks(c), c.response])).toEqual(
			c.response,
		);
	},
);
/** Says first where to look, and arrives whole where an error is cut. */
function expectEarlier(id: string, { message }: Error) {
	expect(message).toMatch(
		/^Qonto [\w.]+: look at (the terminal|\w+\.\w+) before you repeat this\. The reply fits an earlier request with this idempotency_key, .+ differs\.$/,
	);
	expect(message).toContain('Qonto ' + id + ':');
	expect([message, message.length <= 200]).toEqual([message, true]);
}
it.each(changed)(
	'%s does not take the reply to an earlier request: %s',
	async (id, path, value) => {
		const c = base(id);
		put(c.response, path, value);
		const error = await failed(run(id, c.args, [...looks(c), c.response]));
		// With a 4xx the core would take it for a call that never ran, and give the approval back.
		expect(error).not.toHaveProperty('status');
		expectEarlier(id, error);
		expect(error.message).not.toMatch(/new (idempotency_)?key/);
	},
);
it.each([
	[
		'recurringTransfers.create',
		'body.recurring_transfer.last_execution_date',
		'recurring_transfer.last_execution_date',
		'2096-08-21',
	],
	[
		'requests.createTransfer',
		'body.request_transfer.last_recurrence_date',
		'request_transfer.last_recurrence_date',
		'2096-12-06',
	],
])(
	'%s without an end does not take a reply with one',
	async (id, sent, got, end) => {
		const c = base(id);
		put(c.args, sent, null);
		put(c.response, got, null);
		expect(await run(id, c.args, [...looks(c), c.response])).toEqual(
			c.response,
		);
		put(c.response, got, end);
		expect(
			(await failed(run(id, c.args, [...looks(c), c.response]))).message,
		).toContain(got + ' differs');
	},
);
it('does not take a repeat or a later day for a transfer that goes out once and now', async () => {
	const request = find('requests.createTransfer');
	expect(await run(request.id, request.args, [request.response])).toEqual(
		request.response,
	);
	put(request.response, 'request_transfer.recurrence', 'monthly');
	expect(
		(await failed(run(request.id, request.args, [request.response]))).message,
	).toContain('recurrence differs');
	const c = find('sepaTransfers.create');
	put(c.args, 'body.transfer.scheduled_date', undefined);
	const day = (days: number) =>
		new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
	for (const soon of [day(0), day(3)]) {
		put(c.response, 'transfer.scheduled_date', soon);
		expect(await run(c.id, c.args, [...looks(c), c.response])).toEqual(
			c.response,
		);
	}
	put(c.response, 'transfer.scheduled_date', day(40));
	expect(
		(await failed(run(c.id, c.args, [...looks(c), c.response]))).message,
	).toContain('scheduled_date differs');
});
it('takes a reply that writes the same thing in another way', async () => {
	const c = base('sepaTransfers.create');
	put(c.args, 'body.transfer.reference', 'Loyer été, 12');
	put(c.response, 'transfer.reference', 'LOYER ETE  12');
	// A Saturday, and the Monday after it.
	put(c.args, 'body.transfer.scheduled_date', '2097-01-12');
	put(c.response, 'transfer.scheduled_date', '2097-01-14');
	put(c.response, 'transfer.amount', 1100.5);
	expect(await run(c.id, c.args, [...looks(c), c.response])).toEqual(
		c.response,
	);
	put(c.response, 'transfer.reference', 'Loyer été, 1 2');
	expect(
		(await failed(run(c.id, c.args, [...looks(c), c.response]))).message,
	).toContain('reference differs');
	const payee = base('beneficiaries.create');
	put(payee.response, 'beneficiary.bic', 'DEUTDEFFXXX');
	expect(await run(payee.id, payee.args, [payee.response])).toEqual(
		payee.response,
	);
	const terminal = base('terminals.createPayment');
	put(
		terminal.response,
		'terminal_payment.metadata.source',
		'pos_vendor_identifier',
	);
	expect(await run(terminal.id, terminal.args, [terminal.response])).toEqual(
		terminal.response,
	);
	// Transfers of one request can come back in any order.
	const many = base('requests.createTransfers');
	const row = at(
		many.args,
		'body.request_multi_transfer.transfers.0',
	) as object;
	put(many.args, 'body.request_multi_transfer.transfers', [
		row,
		{ ...row, amount: '5.00', reference: 'B' },
	]);
	put(many.response, 'request_multi_transfer.total_transfers_amount', '17.50');
	put(many.response, 'request_multi_transfer.total_transfers_count', 2);
	const made = at(
		many.response,
		'request_multi_transfer.transfers.0',
	) as object;
	put(many.response, 'request_multi_transfer.transfers', [
		{ ...made, amount: '5', reference: 'B' },
		made,
	]);
	expect(await run(many.id, many.args, [many.response])).toEqual(many.response);
});
it('takes a new quote, which keeps one of the two amounts', async () => {
	const c = base('international.createTransfer');
	put(c.response, 'transfer.target_amount.value', '108.40');
	expect(await run(c.id, c.args, [...looks(c), c.response])).toEqual(
		c.response,
	);
	const other = base('international.createTransfer');
	put(other.response, 'transfer.source_amount.value', '101.90');
	expect(
		await run(other.id, other.args, [...looks(other), other.response]),
	).toEqual(other.response);
	put(other.response, 'transfer.target_amount.value', '250.00');
	expect(
		(await failed(run(other.id, other.args, [...looks(other), other.response])))
			.message,
	).toContain('source_amount');
});
it('compares the two fields that only a flash card has', async () => {
	const c = base('cards.create');
	const ids = {
		holder_id: 'h1',
		initiator_id: 'h1',
		organization_id: 'o1',
		bank_account_id: 'b1',
	};
	const card = {
		...ids,
		card_level: 'flash',
		payment_lifespan_limit: 100,
		pre_expires_at: '2097-02-01T00:00:00Z',
	};
	const args = { ...c.args, body: { card } };
	const made = {
		card: {
			id: 'c1',
			status: 'pending',
			...card,
			pre_expires_at: '2097-02-01T22:59:59Z',
		},
	};
	expect(await run(c.id, args, [made])).toEqual(made);
	for (const other of [
		{ payment_lifespan_limit: 500 },
		{ pre_expires_at: '2097-06-01T00:00:00Z' },
	])
		expect(
			(await failed(run(c.id, args, [{ card: { ...made.card, ...other } }])))
				.message,
		).toContain('fits an earlier request');
});
it('knows every operation with a key', () => {
	const keyed = cases
		.filter((c) => 'idempotency_key' in c.args)
		.map((c) => c.id);
	expect(keyed.sort()).toEqual([
		'bankAccounts.create',
		'beneficiaries.create',
		'bulkTransfers.create',
		'cards.create',
		'internalTransfers.create',
		'international.createTransfer',
		'recurringTransfers.create',
		'requests.createTransfer',
		'requests.createTransfers',
		'requests.decline',
		'sepaTransfers.create',
		'terminals.createPayment',
	]);
});
it.each([
	['sepaTransfers.create', 'transfer.status', 'declined', 'it is declined'],
	['sepaTransfers.create', 'transfer.status', 'canceled', 'it is canceled'],
	[
		'recurringTransfers.create',
		'recurring_transfer.status',
		'canceled',
		'it is canceled',
	],
	[
		'international.createTransfer',
		'transfer.status',
		'TRANSACTION_STATUS_DECLINED',
		'it is TRANSACTION_STATUS_DECLINED',
	],
	[
		'requests.createTransfer',
		'request_transfer.status',
		'declined',
		'it is declined',
	],
	['cards.lock', 'card.status', 'live', 'the card still works'],
	['cards.discard', 'card.status', 'live', 'the card still works'],
	['cards.unlock', 'card.status', 'paused', 'the card is still locked'],
	[
		'beneficiaries.untrust',
		'beneficiaries.0.trusted',
		true,
		'someone is still trusted',
	],
	[
		'requests.decline',
		'request_virtual_card.status',
		'pending',
		'the request is not declined yet',
	],
])('%s is not done when %s is %s', async (id, path, value, text) => {
	const c = find(id);
	put(c.response, path, value);
	const error = await failed(run(id, c.args, [...looks(c), c.response]));
	// With a 4xx the core would take it for a call that never ran, and give the approval back.
	expect(error).not.toHaveProperty('status');
	expect(error.message).toContain('Qonto ' + id + ': ' + text);
});
it('gives the reason of a declined transfer, and only when it is a fixed word', async () => {
	const c = find('sepaTransfers.create');
	put(c.response, 'transfer.status', 'declined');
	for (const [reason, text] of [
		[
			'debit_account_insufficient_funds',
			'it is declined (debit_account_insufficient_funds). Nothing was paid.',
		],
		['Sam has no money', 'it is declined. Nothing was paid.'],
	] as const) {
		put(c.response, 'transfer.declined_reason', reason);
		const { message } = await failed(
			run(c.id, c.args, [...looks(c), c.response]),
		);
		expect(message).toContain(text);
		expect(message).toContain('08c9b6a2-9281-4aa9-93ab-d424d146e66a');
	}
});
it('says when every transfer of a bulk transfer failed', async () => {
	const c = find('bulkTransfers.create');
	put(c.response, 'bulk_transfer.failed_count', 1);
	const { message } = await failed(
		run(c.id, c.args, [...looks(c), c.response]),
	);
	expect(message).toContain('every transfer in it failed. Nothing was paid.');
});
it('says when no card of an order was made, and gives back every row otherwise', async () => {
	const c = find('cards.createMany');
	const row = (code: string) => ({ errors: [{ code, detail: 'private' }] });
	for (const [cards, text] of [
		[
			[row('missing_key'), row('forbidden'), row('missing_key')],
			'the reply shows no card that was ordered (missing_key, forbidden). Look at cards.list before you order again.',
		],
		[[row('a private text')], 'no card that was ordered. Look at cards.list'],
		[[{}, { card: {} }], 'no card that was ordered. Look at cards.list'],
	] as const) {
		const error = await failed(run(c.id, c.args, [{ cards }]));
		expect(error.message).toContain('Qonto cards.createMany: ');
		expect(error.message).toContain(text);
		expect(error.message).not.toContain('private');
		expect(error).not.toHaveProperty('status');
	}
	const some = { cards: [row('missing_key'), at(c.response, 'cards.0')] };
	expect(await run(c.id, c.args, [some])).toEqual(some);
});
it('says where the reply can still show the old state', () => {
	const told = Object.entries(endpointMeta)
		.filter(([, { description }]) =>
			description.endsWith(
				' The reply can still show the old state: read it again.',
			),
		)
		.map(([id]) => id);
	expect(told.sort()).toEqual([
		'bankAccounts.close',
		'clientInvoices.cancel',
		'clientInvoices.markAsPaid',
		'directDebitMandates.cancel',
		'directDebitSubscriptions.cancel',
		'paymentLinks.deactivate',
		'recurringInvoices.cancel',
		'recurringInvoices.suspend',
		'supplierInvoices.markAsPaid',
	]);
});
it('takes no transfer without an ID for a payment', async () => {
	const c = find('sepaTransfers.create');
	for (const body of [
		{ transfer: {} },
		{ transfer: { status: 'failed' } },
		{ transfer: { id: '' } },
	])
		expect(
			(await failed(run(c.id, c.args, [...looks(c), body]))).message,
		).toContain(ADVICE);
});
it('keeps the status of what Qonto refused, because nothing ran then', async () => {
	const c = find('sepaTransfers.create');
	const spy = mock().mockReset();
	for (const body of looks(c)) spy.mockResolvedValueOnce(Response.json(body));
	spy.mockResolvedValueOnce(
		Response.json({ errors: [{ code: 'invalid' }] }, { status: 422 }),
	);
	expect(
		await failed(
			endpoints.sepaTransfers.create(
				{ key: 'mock-access' } as never,
				c.args as never,
			),
		),
	).toMatchObject({ status: 422 });
});
it('sends no money to a name that Qonto does not have for the beneficiary', async () => {
	for (const id of [
		'sepaTransfers.create',
		'recurringTransfers.create',
		'international.createTransfer',
	]) {
		const c = find(id);
		const { message } = await failed(
			run(id, { ...c.args, payee_name: 'Someone else' }, looks(c)),
		);
		expect(message).toContain(
			id + ' sent nothing: payee_name is not the name that Qonto has',
		);
		expect(message).not.toMatch(/acme/i);
		expect(mock().mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
	}
	const bulk = find('bulkTransfers.create');
	put(bulk.args, 'body.bulk_transfers.0.payee_name', 'Someone else');
	const { message } = await failed(run(bulk.id, bulk.args, looks(bulk)));
	expect(message).toContain('sent nothing: payee_name is not the name');
});
it('sends no money when the name can not be read', async () => {
	const c = find('sepaTransfers.create');
	const { message } = await failed(
		run(c.id, c.args, [{ beneficiary: { id: 'other', name: 'Acme SAS' } }]),
	);
	expect(message).toContain('sent nothing: the name of the beneficiary');
	const bulk = find('bulkTransfers.create');
	const none = { beneficiaries: [], meta: { next_page: null } };
	expect((await failed(run(bulk.id, bulk.args, [none]))).message).toContain(
		'could not be read',
	);
});
it('looks through all pages for the payees of a bulk transfer', async () => {
	const c = find('bulkTransfers.create');
	const [found] = looks(c) as [object];
	const first = {
		beneficiaries: [{ id: 'b2', name: 'Other' }],
		meta: { next_page: 2 },
	};
	await run(c.id, c.args, [first, found, c.response]);
	const urls = mock().mock.calls.map(([url]) => new URL(String(url)).search);
	expect(urls).toEqual(['?page=1&per_page=100', '?page=2&per_page=100', '']);
	// The names are for the person who approves.
	expect(String(mock().mock.calls.at(-1)![1]?.body)).not.toMatch(
		/payee_name|match_result/,
	);
});
it('compares a new payee by name before and by IBAN after the transfer', async () => {
	const iban = 'FR7630006000011234567890189';
	for (const [id, group] of [
		['sepaTransfers.create', 'transfer'],
		['recurringTransfers.create', 'recurring_transfer'],
	] as const) {
		const c = find(id);
		const { beneficiary_id: _, ...transfer } = at(
			c.args,
			'body.' + group,
		) as Case['args'];
		const args = {
			...c.args,
			body: {
				vop_proof_token: 'p',
				[group]: { ...transfer, beneficiary: { name: 'Acme SAS', iban } },
			},
		};
		expect(
			(await failed(run(id, { ...args, payee_name: 'Other' }, []))).message,
		).toContain('sent nothing');
		expect(mock()).not.toHaveBeenCalled();
		const saved = (value: string) => ({
			beneficiary: { id: 'b1', name: 'Acme SAS', iban: value },
		});
		expect(
			await run(id, args, [
				c.response,
				saved('FR76 3000 6000 0112 3456 7890 189'),
			]),
		).toEqual(c.response);
		expect(String(mock().mock.calls.at(-1)![0])).toContain(
			'/v2/sepa/beneficiaries/' + at(c.response, group + '.beneficiary_id'),
		);
		const error = await failed(
			run(id, args, [c.response, saved('DE89370400440532013000')]),
		);
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain('the IBAN of the payee differs');
		expectEarlier(id, error);
		// A standing order that starts later is not in the list of transfers.
		expect(error.message).toContain(
			': look at ' + id.replace('create', 'list') + ' before',
		);
		expect(error.message).not.toMatch(/DE89|FR76/);
		// The money is on its way, so a payee that can't be read is a warning and no failure.
		for (const unread of [{}, saved('FRXXXXXXXXXXXXXXXXXXXXXXXXX')])
			expect(await run(id, args, [c.response, unread])).toEqual({
				...c.response,
				warning: expect.stringContaining('could not be read afterwards'),
			});
		// A number is an ID too. A reply without one can't be checked, and says so.
		const numbered = structuredClone(c.response);
		put(numbered, group + '.beneficiary_id', 42);
		expect(await run(id, args, [numbered, saved(iban)])).toEqual(numbered);
		expect(String(mock().mock.calls.at(-1)![0])).toContain(
			'/v2/sepa/beneficiaries/42',
		);
		const nameless = structuredClone(c.response);
		put(nameless, group + '.beneficiary_id', undefined);
		expect(await run(id, args, [nameless])).toMatchObject({
			warning: expect.stringContaining('could not be read afterwards'),
		});
		expect(mock()).toHaveBeenCalledTimes(1);
	}
});
it('takes the first reply when the same request is repeated, and never asks for a new key then', async () => {
	// The reply to a payment was lost. Sent once more as it was, Qonto gives the first reply.
	for (const id of Object.keys(full)) {
		const c = base(id);
		expect(await run(id, c.args, [...looks(c), c.response])).toEqual(
			c.response,
		);
		expect(
			endpointMeta[id as keyof typeof endpointMeta].description,
		).not.toMatch(/new (key|client_transfer_id) (for each request|every time)/);
	}
	const docs = readFileSync(__dirname + '/plugin-docs.yaml', 'utf8').replace(
		/\s+/g,
		' ',
	);
	expect(docs).toContain('Keep the same one to repeat a payment');
	expect(docs).not.toMatch(/new key for each request|use-a-new-one/);
});
const advice = (look: string) =>
	' It may be done' +
	look +
	'. Repeat it only with the same idempotency_key, within 30 minutes.';
const ADVICE = advice(', so look at the list first');
const LOOKS: Record<string, string> = {
	'terminals.createPayment': ', so look at the terminal first',
	'transactions.uploadAttachment': ', so look at its attachments first',
	'attachments.upload': '',
};
const pdf = {
	file: {
		base64: 'JVBERi0xLjQ=',
		filename: 'a.pdf',
		contentType: 'application/pdf',
	},
	idempotency_key: 'k-1',
};
const keyed: Case[] = [
	...cases.filter((c) => 'idempotency_key' in c.args),
	{ id: 'attachments.upload', args: pdf, response: { id: 'a1' } },
	{
		id: 'transactions.uploadAttachment',
		args: { ...pdf, id: 't1' },
		response: {},
	},
];
/** More than 32 MB, from one small piece. */
const huge = () => {
	const piece = new Uint8Array(4 * 1024 * 1024);
	let left = 9;
	return new Response(
		new ReadableStream({
			pull: (stream) => (left-- ? stream.enqueue(piece) : stream.close()),
		}),
	);
};
it('has a key for these operations', () => {
	expect(keyed.length).toBe(Object.keys(full).length + 2);
	expect(keyed.length).toBe(14);
});
it.each(keyed)(
	'$id keeps the advice about the key whole where an error is cut or searched for secrets',
	async ({ id, args, before }) => {
		const code = { errors: [{ code: 'internal_error', detail: 'private' }] };
		for (const [last, text] of [
			[async () => Response.json(code, { status: 500 }), ' failed with 500.'],
			[async () => Response.json(code, { status: 408 }), ' failed with 408.'],
			[() => Promise.reject(new Error('private')), ' connection failed.'],
			[async () => huge(), ' reply is over 32 MB.'],
			[async () => new Response('<html>'), ", but its reply couldn't be read."],
			[
				async () => Response.json({ status: 'rejected' }),
				id === 'attachments.upload'
					? ', but its reply was unexpected.'
					: ' in a way it does not document.',
			],
		] as [() => Promise<Response>, string][]) {
			const spy = mock().mockReset();
			for (const look of before ?? [])
				spy.mockResolvedValueOnce(Response.json(look.response));
			spy.mockImplementationOnce(last);
			const { message, body } = await failed(run(id, args));
			expect(message).toContain(id + text);
			expect(
				message.endsWith(
					text + advice(LOOKS[id] ?? ', so look at the list first'),
				),
			).toBe(true);
			expect(message.length).toBeLessThanOrEqual(200);
			expect(message).not.toMatch(/(key|token)["']?\s*[:=]|private/i);
			if (body) expect(body).toEqual({ message });
		}
	},
);
it('keeps it whole too when one field of the reply is not what the reference shows', async () => {
	/** Every field of a reply, down to the last one. */
	const leaves = (node: Unchecked, path = ''): string[] =>
		node && typeof node === 'object'
			? Object.entries(node).flatMap(([name, item]) =>
					leaves(item, path ? path + '.' + name : name),
				)
			: [path];
	const odd: Record<string, number> = {};
	const earlier = new Set<string>();
	for (const c of keyed.filter(({ id }) => full[id])) {
		for (const [args, response] of [[c.args, c.response], full[c.id]!] as const)
			for (const path of leaves(response)) {
				const reply = structuredClone(response);
				put(reply, path, { odd: ['x'] });
				const error = await run(c.id, args, [...looks(c), reply]).then(
					() => undefined,
					(e: Error) => e,
				);
				if (error?.message.includes('fits an earlier request')) {
					expectEarlier(c.id, error);
					earlier.add(c.id);
				}
				if (!error?.message.includes(', odd reply at ')) continue;
				odd[c.id] = (odd[c.id] ?? 0) + 1;
				expect(
					error.message.endsWith(
						'.' + advice(LOOKS[c.id] ?? ', so look at the list first'),
					),
				).toBe(true);
				expect([path, error.message.length <= 200]).toEqual([path, true]);
			}
	}
	// The two uploads answer with an ID or with nothing.
	expect(Object.keys(odd).sort()).toEqual(Object.keys(full).sort());
	expect([...earlier].sort()).toEqual(Object.keys(full).sort());
});
it('says that a key works for 30 minutes only, where the call is approved', () => {
	const text = (id: string) =>
		endpointMeta[id as keyof typeof endpointMeta].description;
	for (const id of Object.keys(full))
		expect(text(id)).toMatch(
			id === 'terminals.createPayment'
				? /After that the same key pays again\. No operation lists the payments of a terminal.+ look at the terminal or in the Qonto app first\./
				: /first reply for 30 minutes\. After that the same key (pays|does it) again, so look at \w+\.\w+ first\./,
		);
	expect(text('transactions.uploadAttachment')).toContain(
		'look at transactions.listAttachments',
	);
	expect(text('attachments.upload')).toContain(
		'attachments.get shows its file. A lost reply leaves no ID',
	);
	// Every list that a text names is an operation.
	const named = Object.keys(full).flatMap(
		(id) => /so look at (\w+\.\w+) first/.exec(text(id))?.[1] ?? [],
	);
	expect(named.filter((name) => !(name in endpointMeta))).toEqual([]);
});
it('says to keep the key when the answer to a payment is lost or can not be read', async () => {
	const c = find('sepaTransfers.create');
	const pay = (last: () => Promise<Response>) => {
		const spy = mock().mockReset();
		for (const body of looks(c)) spy.mockResolvedValueOnce(Response.json(body));
		spy.mockImplementationOnce(last);
		return failed(
			endpoints.sepaTransfers.create(
				{ key: 'mock-access' } as never,
				c.args as never,
			),
		);
	};
	for (const last of [
		() => Promise.reject(new Error('private')),
		async () => new Response('<html>'),
		async () => Response.json({}, { status: 502 }),
		async () => Response.json({ transfer: {} }),
	]) {
		expect((await pay(last)).message).toContain(ADVICE);
	}
	// One without a key can't keep it.
	const card = find('cards.createMany');
	expect(
		(await failed(run(card.id, card.args, [{ cards: 'x' }]))).message,
	).not.toContain('idempotency_key');
});
it('sends no key of an example, and no date in the past', async () => {
	for (const c of cases.filter((x) => 'idempotency_key' in x.args)) {
		const args = {
			...c.args,
			idempotency_key:
				'example-' + c.id.replace('.', '-') + '-put-your-own-here',
		};
		expect((await failed(run(c.id, args, []))).message).toContain(
			'the idempotency_key is the one of an example',
		);
		expect(mock()).not.toHaveBeenCalled();
	}
	for (const [id, path] of [
		['sepaTransfers.create', 'body.transfer.scheduled_date'],
		[
			'recurringTransfers.create',
			'body.recurring_transfer.first_execution_date',
		],
	] as const) {
		const c = find(id);
		put(c.args, path, '2020-01-01');
		expect((await failed(run(id, c.args, []))).message).toContain(
			' is in the past',
		);
		expect(mock()).not.toHaveBeenCalled();
	}
});
it('gives every example a key of its own', () => {
	const docs = readFileSync(__dirname + '/plugin-docs.yaml', 'utf8');
	const keys = [...docs.matchAll(/idempotency_key: (.+)/g)].map(
		([, key]) => key!,
	);
	expect(keys.length).toBeGreaterThan(12);
	expect(keys.every((key) => key.startsWith('example-'))).toBe(true);
	// The first one of all is shown twice, once as the example of the whole plugin.
	expect(new Set(keys).size).toBeGreaterThanOrEqual(keys.length - 1);
});
