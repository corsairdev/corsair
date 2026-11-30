import { z } from 'zod';

const PublicRowSchema = z.object({
	id: z.string().optional(),
	code: z.string().optional(),
	status: z.string().optional(),
	reference: z.string().optional(),
	currency: z.string().optional(),
	amount: z.number().optional(),
	domain: z.string().optional(),
	slug: z.string().optional(),
	type: z.string().optional(),
});

export const PaystackResultSchema = z.object({
	status: z.boolean(),
	message: z.string(),
	data: z.union([PublicRowSchema, z.array(PublicRowSchema)]).optional(),
});

export type PaystackResult = z.infer<typeof PaystackResultSchema>;

export const PagesAddproductsInputSchema = z.object({
	id: z.string().min(1),
	product: z.array(z.string()),
});
export type PagesAddproductsInput = z.infer<typeof PagesAddproductsInputSchema>;

export const StorefrontsAddproductsInputSchema = z.object({
	id: z.string().min(1),
	products: z.array(z.number().int()),
});
export type StorefrontsAddproductsInput = z.infer<
	typeof StorefrontsAddproductsInputSchema
>;

export const VirtualterminalsAddsplitcodevirtualterminalInputSchema = z.object({
	code: z.string().min(1),
	split_code: z.string().min(1),
});
export type VirtualterminalsAddsplitcodevirtualterminalInput = z.infer<
	typeof VirtualterminalsAddsplitcodevirtualterminalInputSchema
>;

export const SplitsAddsubaccountInputSchema = z.object({
	id: z.string().min(1),
	subaccount: z.string().min(1).optional(),
	share: z.string().min(1).optional(),
});
export type SplitsAddsubaccountInput = z.infer<
	typeof SplitsAddsubaccountInputSchema
>;

export const PaymentrequestsArchivepaymentrequestInputSchema = z.object({
	id: z.string().min(1),
});
export type PaymentrequestsArchivepaymentrequestInput = z.infer<
	typeof PaymentrequestsArchivepaymentrequestInputSchema
>;

export const VirtualterminalsAssigndestinationvirtualterminalInputSchema =
	z.object({
		code: z.string().min(1),
		destinations: z.array(z.record(z.string(), z.unknown())),
	});
export type VirtualterminalsAssigndestinationvirtualterminalInput = z.infer<
	typeof VirtualterminalsAssigndestinationvirtualterminalInputSchema
>;

export const TransferrecipientsCreatebulktransferrecipientInputSchema =
	z.object({
		batch: z.array(z.string()),
	});
export type TransferrecipientsCreatebulktransferrecipientInput = z.infer<
	typeof TransferrecipientsCreatebulktransferrecipientInputSchema
>;

export const ChargesCheckpendingInputSchema = z.object({
	reference: z.string().min(1),
});
export type ChargesCheckpendingInput = z.infer<
	typeof ChargesCheckpendingInputSchema
>;

export const PagesCheckslugavailabilityInputSchema = z.object({
	slug: z.string().min(1),
});
export type PagesCheckslugavailabilityInput = z.infer<
	typeof PagesCheckslugavailabilityInputSchema
>;

export const ChargesCreateInputSchema = z.object({
	email: z.string().min(1),
	amount: z.string().min(1),
	authorization_code: z.string().min(1).optional(),
	pin: z.string().min(1).optional(),
	reference: z.string().min(1).optional(),
	birthday: z.string().min(1).optional(),
	device_id: z.string().min(1).optional(),
	metadata: z.record(z.string(), z.unknown()).optional(),
	bank: z.record(z.string(), z.unknown()).optional(),
	mobile_money: z.record(z.string(), z.unknown()).optional(),
	ussd: z.record(z.string(), z.unknown()).optional(),
	eft: z.record(z.string(), z.unknown()).optional(),
});
export type ChargesCreateInput = z.infer<typeof ChargesCreateInputSchema>;

export const CustomersCreateInputSchema = z.object({
	email: z.string().min(1),
	first_name: z.string().min(1).optional(),
	last_name: z.string().min(1).optional(),
	phone: z.string().min(1).optional(),
	metadata: z.string().min(1).optional(),
});
export type CustomersCreateInput = z.infer<typeof CustomersCreateInputSchema>;

export const PagesCreatepaymentInputSchema = z.object({
	name: z.string().min(1),
	description: z.string().min(1).optional(),
	amount: z.number().int().optional(),
	currency: z.string().min(1).optional(),
	slug: z.string().min(1).optional(),
	type: z.string().min(1).optional(),
	plan: z.string().min(1).optional(),
	fixed_amount: z.boolean().optional(),
	split_code: z.string().min(1).optional(),
	metadata: z.record(z.string(), z.unknown()).optional(),
	redirect_url: z.string().min(1).optional(),
	success_message: z.string().min(1).optional(),
	notification_email: z.string().min(1).optional(),
	collect_phone: z.boolean().optional(),
	custom_fields: z.array(z.record(z.string(), z.unknown())).optional(),
});
export type PagesCreatepaymentInput = z.infer<
	typeof PagesCreatepaymentInputSchema
>;

export const PaymentrequestsCreatepaymentrequestInputSchema = z.object({
	customer: z.string().min(1),
	amount: z.number().int().optional(),
	currency: z.string().min(1).optional(),
	due_date: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
	line_items: z.array(z.record(z.string(), z.unknown())).optional(),
	tax: z.array(z.record(z.string(), z.unknown())).optional(),
	send_notification: z.boolean().optional(),
	draft: z.boolean().optional(),
	has_invoice: z.boolean().optional(),
	invoice_number: z.number().int().optional(),
	split_code: z.string().min(1).optional(),
});
export type PaymentrequestsCreatepaymentrequestInput = z.infer<
	typeof PaymentrequestsCreatepaymentrequestInputSchema
>;

export const PlansCreateInputSchema = z.object({
	name: z.string().min(1),
	amount: z.number().int(),
	interval: z.string().min(1),
	description: z.string().min(1).optional(),
	send_invoices: z.boolean().optional(),
	send_sms: z.boolean().optional(),
	currency: z.string().min(1).optional(),
	invoice_limit: z.number().int().optional(),
});
export type PlansCreateInput = z.infer<typeof PlansCreateInputSchema>;

export const RefundsCreateInputSchema = z.object({
	transaction: z.string().min(1),
	amount: z.number().int().optional(),
	currency: z.string().min(1).optional(),
	customer_note: z.string().min(1).optional(),
	merchant_note: z.string().min(1).optional(),
});
export type RefundsCreateInput = z.infer<typeof RefundsCreateInputSchema>;

export const SplitsCreateInputSchema = z.object({
	name: z.string().min(1),
	type: z.string().min(1),
	subaccounts: z.array(z.string()),
	currency: z.string().min(1),
	bearer_type: z.string().min(1).optional(),
	bearer_subaccount: z.string().min(1).optional(),
});
export type SplitsCreateInput = z.infer<typeof SplitsCreateInputSchema>;

export const StorefrontsCreateInputSchema = z.object({
	name: z.string().min(1),
	slug: z.string().min(1),
	currency: z.string().min(1),
	description: z.string().min(1).optional(),
});
export type StorefrontsCreateInput = z.infer<
	typeof StorefrontsCreateInputSchema
>;

export const SubaccountsCreateInputSchema = z.object({
	business_name: z.string().min(1),
	settlement_bank: z.string().min(1),
	account_number: z.string().min(1),
	percentage_charge: z.number(),
	description: z.string().min(1).optional(),
	primary_contact_email: z.string().min(1).optional(),
	primary_contact_name: z.string().min(1).optional(),
	primary_contact_phone: z.string().min(1).optional(),
	metadata: z.string().min(1).optional(),
});
export type SubaccountsCreateInput = z.infer<
	typeof SubaccountsCreateInputSchema
>;

export const TransferrecipientsCreatetransferrecipientInputSchema = z.object({
	type: z.string().min(1),
	name: z.string().min(1),
	account_number: z.string().min(1),
	bank_code: z.string().min(1),
	description: z.string().min(1).optional(),
	currency: z.string().min(1).optional(),
	authorization_code: z.string().min(1).optional(),
	metadata: z.record(z.string(), z.unknown()).optional(),
});
export type TransferrecipientsCreatetransferrecipientInput = z.infer<
	typeof TransferrecipientsCreatetransferrecipientInputSchema
>;

export const VirtualterminalsCreatevirtualterminalInputSchema = z.object({
	name: z.string().min(1),
	destinations: z.array(z.record(z.string(), z.unknown())),
	split_code: z.string().min(1).optional(),
	metadata: z.record(z.string(), z.unknown()).optional(),
});
export type VirtualterminalsCreatevirtualterminalInput = z.infer<
	typeof VirtualterminalsCreatevirtualterminalInputSchema
>;

export const CustomersDeactivateauthorizationInputSchema = z.object({
	authorization_code: z.string().min(1),
});
export type CustomersDeactivateauthorizationInput = z.infer<
	typeof CustomersDeactivateauthorizationInputSchema
>;

export const VirtualterminalsDeactivatevirtualterminalInputSchema = z.object({
	code: z.string().min(1),
});
export type VirtualterminalsDeactivatevirtualterminalInput = z.infer<
	typeof VirtualterminalsDeactivatevirtualterminalInputSchema
>;

export const ProductsDeleteInputSchema = z.object({
	id: z.string().min(1),
});
export type ProductsDeleteInput = z.infer<typeof ProductsDeleteInputSchema>;

export const StorefrontsDeleteInputSchema = z.object({
	id: z.string().min(1),
});
export type StorefrontsDeleteInput = z.infer<
	typeof StorefrontsDeleteInputSchema
>;

export const TransferrecipientsDeletetransferrecipientInputSchema = z.object({
	code: z.string().min(1),
});
export type TransferrecipientsDeletetransferrecipientInput = z.infer<
	typeof TransferrecipientsDeletetransferrecipientInputSchema
>;

export const TransfersDisableotpInputSchema = z.object({});
export type TransfersDisableotpInput = z.infer<
	typeof TransfersDisableotpInputSchema
>;

export const SubscriptionsDisableInputSchema = z.object({
	code: z.string().min(1),
	token: z.string().min(1),
});
export type SubscriptionsDisableInput = z.infer<
	typeof SubscriptionsDisableInputSchema
>;

export const StorefrontsDuplicateInputSchema = z.object({
	id: z.string().min(1),
});
export type StorefrontsDuplicateInput = z.infer<
	typeof StorefrontsDuplicateInputSchema
>;

export const TransfersEnableotprequirementInputSchema = z.object({});
export type TransfersEnableotprequirementInput = z.infer<
	typeof TransfersEnableotprequirementInputSchema
>;

export const TransactionsExportInputSchema = z.object({
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
	customer: z.number().optional(),
	subaccount_code: z.string().min(1).optional(),
	settlement: z.number().int().optional(),
});
export type TransactionsExportInput = z.infer<
	typeof TransactionsExportInputSchema
>;

export const BalanceFetchInputSchema = z.object({});
export type BalanceFetchInput = z.infer<typeof BalanceFetchInputSchema>;

export const BulkchargesFetchbulkchargebatchInputSchema = z.object({
	code: z.string().min(1),
});
export type BulkchargesFetchbulkchargebatchInput = z.infer<
	typeof BulkchargesFetchbulkchargebatchInputSchema
>;

export const CustomersFetchInputSchema = z.object({
	code: z.string().min(1),
});
export type CustomersFetchInput = z.infer<typeof CustomersFetchInputSchema>;

export const CustomersFetchmandateauthorizationsInputSchema = z.object({
	id: z.string().min(1),
});
export type CustomersFetchmandateauthorizationsInput = z.infer<
	typeof CustomersFetchmandateauthorizationsInputSchema
>;

export const PagesFetchpaymentInputSchema = z.object({
	id: z.string().min(1),
});
export type PagesFetchpaymentInput = z.infer<
	typeof PagesFetchpaymentInputSchema
>;

export const PaymentrequestsFetchpaymentrequestInputSchema = z.object({
	id: z.string().min(1),
});
export type PaymentrequestsFetchpaymentrequestInput = z.infer<
	typeof PaymentrequestsFetchpaymentrequestInputSchema
>;

export const IntegrationFetchpaymentsessiontimeoutInputSchema = z.object({});
export type IntegrationFetchpaymentsessiontimeoutInput = z.infer<
	typeof IntegrationFetchpaymentsessiontimeoutInputSchema
>;

export const PlansFetchInputSchema = z.object({
	code: z.string().min(1),
});
export type PlansFetchInput = z.infer<typeof PlansFetchInputSchema>;

export const ProductsFetchInputSchema = z.object({
	id: z.string().min(1),
});
export type ProductsFetchInput = z.infer<typeof ProductsFetchInputSchema>;

export const OrdersFetchproductInputSchema = z.object({
	id: z.string().min(1),
});
export type OrdersFetchproductInput = z.infer<
	typeof OrdersFetchproductInputSchema
>;

export const RefundsFetchInputSchema = z.object({
	id: z.string().min(1),
});
export type RefundsFetchInput = z.infer<typeof RefundsFetchInputSchema>;

export const SplitsFetchInputSchema = z.object({
	id: z.string().min(1),
});
export type SplitsFetchInput = z.infer<typeof SplitsFetchInputSchema>;

export const StorefrontsFetchInputSchema = z.object({
	id: z.string().min(1),
});
export type StorefrontsFetchInput = z.infer<typeof StorefrontsFetchInputSchema>;

export const StorefrontsFetchordersInputSchema = z.object({
	id: z.string().min(1),
});
export type StorefrontsFetchordersInput = z.infer<
	typeof StorefrontsFetchordersInputSchema
>;

export const SubaccountsFetchInputSchema = z.object({
	code: z.string().min(1),
});
export type SubaccountsFetchInput = z.infer<typeof SubaccountsFetchInputSchema>;

export const SubscriptionsFetchInputSchema = z.object({
	code: z.string().min(1),
});
export type SubscriptionsFetchInput = z.infer<
	typeof SubscriptionsFetchInputSchema
>;

export const TransactionsFetchInputSchema = z.object({
	id: z.string().min(1),
});
export type TransactionsFetchInput = z.infer<
	typeof TransactionsFetchInputSchema
>;

export const TransactionsFetchtimelineInputSchema = z.object({
	id: z.string().min(1),
});
export type TransactionsFetchtimelineInput = z.infer<
	typeof TransactionsFetchtimelineInputSchema
>;

export const TransferrecipientsFetchtransferrecipientInputSchema = z.object({
	code: z.string().min(1),
});
export type TransferrecipientsFetchtransferrecipientInput = z.infer<
	typeof TransferrecipientsFetchtransferrecipientInputSchema
>;

export const VirtualterminalsFetchvirtualterminalInputSchema = z.object({
	code: z.string().min(1),
});
export type VirtualterminalsFetchvirtualterminalInput = z.infer<
	typeof VirtualterminalsFetchvirtualterminalInputSchema
>;

export const BalanceFetchledgerInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type BalanceFetchledgerInput = z.infer<
	typeof BalanceFetchledgerInputSchema
>;

export const PaymentrequestsFinalizepaymentrequestInputSchema = z.object({
	id: z.string().min(1),
});
export type PaymentrequestsFinalizepaymentrequestInput = z.infer<
	typeof PaymentrequestsFinalizepaymentrequestInputSchema
>;

export const SubscriptionsGenerateupdatelinkInputSchema = z.object({
	code: z.string().min(1),
});
export type SubscriptionsGenerateupdatelinkInput = z.infer<
	typeof SubscriptionsGenerateupdatelinkInputSchema
>;

export const PaymentrequestsGetpaymentrequesttotalsInputSchema = z.object({});
export type PaymentrequestsGetpaymentrequesttotalsInput = z.infer<
	typeof PaymentrequestsGetpaymentrequesttotalsInputSchema
>;

export const TransactionsGettotalsInputSchema = z.object({
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type TransactionsGettotalsInput = z.infer<
	typeof TransactionsGettotalsInputSchema
>;

export const CustomersInitializeauthorizationInputSchema = z.object({
	email: z.string().min(1),
	channel: z.string().min(1),
	callback_url: z.string().min(1).optional(),
	account: z.record(z.string(), z.unknown()).optional(),
	address: z.record(z.string(), z.unknown()).optional(),
});
export type CustomersInitializeauthorizationInput = z.infer<
	typeof CustomersInitializeauthorizationInputSchema
>;

export const TransactionsInitializeInputSchema = z.object({
	email: z.string().min(1),
	amount: z.number().int(),
	currency: z.string().min(1).optional(),
	reference: z.string().min(1).optional(),
	channels: z.array(z.string()).optional(),
	callback_url: z.string().min(1).optional(),
	plan: z.string().min(1).optional(),
	invoice_limit: z.number().int().optional(),
	split_code: z.string().min(1).optional(),
	split: z.record(z.string(), z.unknown()).optional(),
	subaccount: z.string().min(1).optional(),
	transaction_charge: z.string().min(1).optional(),
	bearer: z.string().min(1).optional(),
	label: z.string().min(1).optional(),
	metadata: z.record(z.string(), z.unknown()).optional(),
});
export type TransactionsInitializeInput = z.infer<
	typeof TransactionsInitializeInputSchema
>;

export const BulkchargesInitiatebulkchargeInputSchema = z.object({});
export type BulkchargesInitiatebulkchargeInput = z.infer<
	typeof BulkchargesInitiatebulkchargeInputSchema
>;

export const ApplepayListdomainsInputSchema = z.object({
	use_cursor: z.boolean().optional(),
	next: z.string().min(1).optional(),
	previous: z.string().min(1).optional(),
});
export type ApplepayListdomainsInput = z.infer<
	typeof ApplepayListdomainsInputSchema
>;

export const BanksListInputSchema = z.object({
	country: z.string().min(1).optional(),
	pay_with_bank_transfer: z.boolean().optional(),
	use_cursor: z.boolean().optional(),
	perPage: z.number().int().optional(),
	next: z.string().min(1).optional(),
	previous: z.string().min(1).optional(),
	gateway: z.string().min(1).optional(),
});
export type BanksListInput = z.infer<typeof BanksListInputSchema>;

export const BulkchargesListbulkchargebatchesInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	status: z.string().min(1).optional(),
});
export type BulkchargesListbulkchargebatchesInput = z.infer<
	typeof BulkchargesListbulkchargebatchesInputSchema
>;

export const BulkchargesListchargesinbatchInputSchema = z.object({
	code: z.string().min(1),
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	status: z.string().min(1).optional(),
});
export type BulkchargesListchargesinbatchInput = z.infer<
	typeof BulkchargesListchargesinbatchInputSchema
>;

export const CustomersListInputSchema = z.object({
	use_cursor: z.boolean().optional(),
	next: z.string().min(1).optional(),
	previous: z.string().min(1).optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
	perPage: z.string().min(1).optional(),
	page: z.string().min(1).optional(),
});
export type CustomersListInput = z.infer<typeof CustomersListInputSchema>;

export const DisputesListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	status: z.string().min(1).optional(),
	transaction: z.string().min(1).optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type DisputesListInput = z.infer<typeof DisputesListInputSchema>;

export const DirectdebitListmandateauthorizationsInputSchema = z.object({
	cursor: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
	per_page: z.number().int().optional(),
});
export type DirectdebitListmandateauthorizationsInput = z.infer<
	typeof DirectdebitListmandateauthorizationsInputSchema
>;

export const OrdersListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type OrdersListInput = z.infer<typeof OrdersListInputSchema>;

export const PagesListpaymentInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type PagesListpaymentInput = z.infer<typeof PagesListpaymentInputSchema>;

export const PaymentrequestsListpaymentrequestsInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	customer: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
	currency: z.string().min(1).optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type PaymentrequestsListpaymentrequestsInput = z.infer<
	typeof PaymentrequestsListpaymentrequestsInputSchema
>;

export const PlansListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	interval: z.string().min(1).optional(),
	amount: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type PlansListInput = z.infer<typeof PlansListInputSchema>;

export const ProductsListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	active: z.boolean().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type ProductsListInput = z.infer<typeof ProductsListInputSchema>;

export const RefundsListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type RefundsListInput = z.infer<typeof RefundsListInputSchema>;

export const SettlementsListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
});
export type SettlementsListInput = z.infer<typeof SettlementsListInputSchema>;

export const SplitsListInputSchema = z.object({
	name: z.string().min(1).optional(),
	active: z.boolean().optional(),
	per_page: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
	subaccount_code: z.string().min(1).optional(),
});
export type SplitsListInput = z.infer<typeof SplitsListInputSchema>;

export const StorefrontsListproductsInputSchema = z.object({
	id: z.string().min(1),
});
export type StorefrontsListproductsInput = z.infer<
	typeof StorefrontsListproductsInputSchema
>;

export const StorefrontsListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	status: z.string().min(1).optional(),
});
export type StorefrontsListInput = z.infer<typeof StorefrontsListInputSchema>;

export const SubaccountsListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	active: z.boolean().optional(),
});
export type SubaccountsListInput = z.infer<typeof SubaccountsListInputSchema>;

export const SubscriptionsListInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
	plan: z.string().min(1).optional(),
	customer: z.string().min(1).optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
});
export type SubscriptionsListInput = z.infer<
	typeof SubscriptionsListInputSchema
>;

export const TransactionsListInputSchema = z.object({
	use_cursor: z.boolean().optional(),
	next: z.string().min(1).optional(),
	previous: z.string().min(1).optional(),
	per_page: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
	source: z.string().min(1).optional(),
	terminal_id: z.string().min(1).optional(),
	virtual_account_number: z.string().min(1).optional(),
	customer_code: z.string().min(1).optional(),
	amount: z.number().int().optional(),
	settlement: z.number().int().optional(),
	channel: z.string().min(1).optional(),
	subaccount_code: z.string().min(1).optional(),
	split_code: z.string().min(1).optional(),
});
export type TransactionsListInput = z.infer<typeof TransactionsListInputSchema>;

export const TransferrecipientsListtransferrecipientsInputSchema = z.object({
	use_cursor: z.boolean().optional(),
	next: z.string().min(1).optional(),
	previous: z.string().min(1).optional(),
	per_page: z.number().int().optional(),
	page: z.number().int().optional(),
});
export type TransferrecipientsListtransferrecipientsInput = z.infer<
	typeof TransferrecipientsListtransferrecipientsInputSchema
>;

export const TransfersListInputSchema = z.object({
	use_cursor: z.boolean().optional(),
	next: z.string().min(1).optional(),
	previous: z.string().min(1).optional(),
	per_page: z.number().int().optional(),
	page: z.number().int().optional(),
	from: z.string().min(1).optional(),
	to: z.string().min(1).optional(),
	recipient: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
});
export type TransfersListInput = z.infer<typeof TransfersListInputSchema>;

export const VirtualterminalsListvirtualterminalsInputSchema = z.object({
	perPage: z.number().int().optional(),
	page: z.number().int().optional(),
});
export type VirtualterminalsListvirtualterminalsInput = z.infer<
	typeof VirtualterminalsListvirtualterminalsInputSchema
>;

export const CountriesListInputSchema = z.object({});
export type CountriesListInput = z.infer<typeof CountriesListInputSchema>;

export const AddressverificationListstatesavsInputSchema = z.object({
	type: z.string().min(1).optional(),
	country: z.string().min(1).optional(),
	currency: z.string().min(1).optional(),
});
export type AddressverificationListstatesavsInput = z.infer<
	typeof AddressverificationListstatesavsInputSchema
>;

export const BulkchargesPausebulkchargeInputSchema = z.object({
	code: z.string().min(1),
});
export type BulkchargesPausebulkchargeInput = z.infer<
	typeof BulkchargesPausebulkchargeInputSchema
>;

export const StorefrontsPublishInputSchema = z.object({
	id: z.string().min(1),
});
export type StorefrontsPublishInput = z.infer<
	typeof StorefrontsPublishInputSchema
>;

export const SplitsRemovesubaccountfromInputSchema = z.object({
	id: z.string().min(1),
	subaccount: z.string().min(1).optional(),
	share: z.string().min(1).optional(),
});
export type SplitsRemovesubaccountfromInput = z.infer<
	typeof SplitsRemovesubaccountfromInputSchema
>;

export const TransfersResendotpInputSchema = z.object({
	transfer_code: z.string().min(1),
	reason: z.string().min(1),
});
export type TransfersResendotpInput = z.infer<
	typeof TransfersResendotpInputSchema
>;

export const DecisionsResolvecardbinInputSchema = z.object({
	bin: z.string().min(1),
});
export type DecisionsResolvecardbinInput = z.infer<
	typeof DecisionsResolvecardbinInputSchema
>;

export const BulkchargesResumebulkchargebatchInputSchema = z.object({
	code: z.string().min(1),
});
export type BulkchargesResumebulkchargebatchInput = z.infer<
	typeof BulkchargesResumebulkchargebatchInputSchema
>;

export const PaymentrequestsSendpaymentrequestnotificationInputSchema =
	z.object({
		id: z.string().min(1),
	});
export type PaymentrequestsSendpaymentrequestnotificationInput = z.infer<
	typeof PaymentrequestsSendpaymentrequestnotificationInputSchema
>;

export const SubscriptionsSendupdatelinkInputSchema = z.object({
	code: z.string().min(1),
});
export type SubscriptionsSendupdatelinkInput = z.infer<
	typeof SubscriptionsSendupdatelinkInputSchema
>;

export const CustomersSetriskactionInputSchema = z.object({
	customer: z.string().min(1),
	risk_action: z.string().min(1).optional(),
});
export type CustomersSetriskactionInput = z.infer<
	typeof CustomersSetriskactionInputSchema
>;

export const ChargesSubmitphoneInputSchema = z.object({
	phone: z.string().min(1),
	reference: z.string().min(1),
});
export type ChargesSubmitphoneInput = z.infer<
	typeof ChargesSubmitphoneInputSchema
>;

export const DirectdebitTriggerdirectdebitactivationchargeInputSchema =
	z.object({
		customer_ids: z.array(z.number().int()),
	});
export type DirectdebitTriggerdirectdebitactivationchargeInput = z.infer<
	typeof DirectdebitTriggerdirectdebitactivationchargeInputSchema
>;

export const VirtualterminalsUnassigndestinationfromvirtualterminalInputSchema =
	z.object({
		code: z.string().min(1),
		targets: z.array(z.string()),
	});
export type VirtualterminalsUnassigndestinationfromvirtualterminalInput =
	z.infer<
		typeof VirtualterminalsUnassigndestinationfromvirtualterminalInputSchema
	>;

export const ApplepayUnregisterapplepaydomainInputSchema = z.object({
	domainName: z.string().min(1),
});
export type ApplepayUnregisterapplepaydomainInput = z.infer<
	typeof ApplepayUnregisterapplepaydomainInputSchema
>;

export const CustomersUpdateInputSchema = z.object({
	code: z.string().min(1),
	first_name: z.string().min(1).optional(),
	last_name: z.string().min(1).optional(),
	phone: z.string().min(1).optional(),
	metadata: z.string().min(1).optional(),
});
export type CustomersUpdateInput = z.infer<typeof CustomersUpdateInputSchema>;

export const PagesUpdatepaymentInputSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
	amount: z.number().int().optional(),
	active: z.boolean().optional(),
});
export type PagesUpdatepaymentInput = z.infer<
	typeof PagesUpdatepaymentInputSchema
>;

export const PaymentrequestsUpdatepaymentrequestInputSchema = z.object({
	id: z.string().min(1),
	customer: z.string().min(1).optional(),
	amount: z.number().int().optional(),
	currency: z.string().min(1).optional(),
	due_date: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
	line_items: z.array(z.record(z.string(), z.unknown())).optional(),
	tax: z.array(z.record(z.string(), z.unknown())).optional(),
	send_notification: z.boolean().optional(),
	draft: z.boolean().optional(),
	has_invoice: z.boolean().optional(),
	invoice_number: z.number().int().optional(),
	split_code: z.string().min(1).optional(),
});
export type PaymentrequestsUpdatepaymentrequestInput = z.infer<
	typeof PaymentrequestsUpdatepaymentrequestInputSchema
>;

export const IntegrationUpdatepaymentsessiontimeoutInputSchema = z.object({
	timeout: z.string().min(1),
});
export type IntegrationUpdatepaymentsessiontimeoutInput = z.infer<
	typeof IntegrationUpdatepaymentsessiontimeoutInputSchema
>;

export const PlansUpdateInputSchema = z.object({
	code: z.string().min(1),
	name: z.string().min(1).optional(),
	amount: z.number().int().optional(),
	interval: z.string().min(1).optional(),
	description: z.boolean().optional(),
	send_invoices: z.boolean().optional(),
	send_sms: z.boolean().optional(),
	currency: z.string().min(1).optional(),
	invoice_limit: z.number().int().optional(),
});
export type PlansUpdateInput = z.infer<typeof PlansUpdateInputSchema>;

export const ProductsUpdateInputSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
	price: z.number().int().optional(),
	currency: z.string().min(1).optional(),
	unlimited: z.boolean().optional(),
	quantity: z.number().int().optional(),
	split_code: z.string().min(1).optional(),
	metadata: z.record(z.string(), z.unknown()).optional(),
});
export type ProductsUpdateInput = z.infer<typeof ProductsUpdateInputSchema>;

export const SplitsUpdateInputSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
	active: z.boolean().optional(),
	bearer_type: z.string().min(1).optional(),
	bearer_subaccount: z.string().min(1).optional(),
});
export type SplitsUpdateInput = z.infer<typeof SplitsUpdateInputSchema>;

export const StorefrontsUpdateInputSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
	slug: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
});
export type StorefrontsUpdateInput = z.infer<
	typeof StorefrontsUpdateInputSchema
>;

export const SubaccountsUpdateInputSchema = z.object({
	code: z.string().min(1),
	business_name: z.string().min(1).optional(),
	settlement_bank: z.string().min(1).optional(),
	account_number: z.string().min(1).optional(),
	active: z.boolean().optional(),
	percentage_charge: z.number().optional(),
	description: z.string().min(1).optional(),
	primary_contact_email: z.string().min(1).optional(),
	primary_contact_name: z.string().min(1).optional(),
	primary_contact_phone: z.string().min(1).optional(),
	metadata: z.string().min(1).optional(),
});
export type SubaccountsUpdateInput = z.infer<
	typeof SubaccountsUpdateInputSchema
>;

export const TransferrecipientsUpdatetransferrecipientInputSchema = z.object({
	code: z.string().min(1),
	name: z.string().min(1).optional(),
	email: z.string().min(1).optional(),
});
export type TransferrecipientsUpdatetransferrecipientInput = z.infer<
	typeof TransferrecipientsUpdatetransferrecipientInputSchema
>;

export const BanksValidateaccountInputSchema = z.object({
	account_name: z.string().min(1),
	account_number: z.string().min(1),
	account_type: z.string().min(1),
	bank_code: z.string().min(1),
	country_code: z.string().min(1),
	document_type: z.string().min(1),
	document_number: z.string().min(1).optional(),
});
export type BanksValidateaccountInput = z.infer<
	typeof BanksValidateaccountInputSchema
>;

export const CustomersValidateInputSchema = z.object({
	code: z.string().min(1),
	first_name: z.string().min(1),
	middle_name: z.string().min(1).optional(),
	last_name: z.string().min(1),
	type: z.string().min(1),
	value: z.string().min(1).optional(),
	country: z.string().min(1),
	bvn: z.string().min(1),
	bank_code: z.string().min(1),
	account_number: z.string().min(1),
});
export type CustomersValidateInput = z.infer<
	typeof CustomersValidateInputSchema
>;

export const OrdersValidateInputSchema = z.object({
	code: z.string().min(1),
});
export type OrdersValidateInput = z.infer<typeof OrdersValidateInputSchema>;

export const PaymentrequestsVerifypaymentrequestInputSchema = z.object({
	id: z.string().min(1),
});
export type PaymentrequestsVerifypaymentrequestInput = z.infer<
	typeof PaymentrequestsVerifypaymentrequestInputSchema
>;

export const StorefrontsVerifyslugInputSchema = z.object({
	slug: z.string().min(1),
});
export type StorefrontsVerifyslugInput = z.infer<
	typeof StorefrontsVerifyslugInputSchema
>;

export const TransactionsVerifyInputSchema = z.object({
	reference: z.string().min(1),
});
export type TransactionsVerifyInput = z.infer<
	typeof TransactionsVerifyInputSchema
>;

export const EndpointInputSchemas = {
	'pages.addProducts': PagesAddproductsInputSchema,
	'storefronts.addProducts': StorefrontsAddproductsInputSchema,
	'virtualTerminals.addSplitCodeVirtualTerminal':
		VirtualterminalsAddsplitcodevirtualterminalInputSchema,
	'splits.addSubaccount': SplitsAddsubaccountInputSchema,
	'paymentRequests.archivePaymentRequest':
		PaymentrequestsArchivepaymentrequestInputSchema,
	'virtualTerminals.assignDestinationVirtualTerminal':
		VirtualterminalsAssigndestinationvirtualterminalInputSchema,
	'transferRecipients.createBulkTransferRecipient':
		TransferrecipientsCreatebulktransferrecipientInputSchema,
	'charges.checkPending': ChargesCheckpendingInputSchema,
	'pages.checkSlugAvailability': PagesCheckslugavailabilityInputSchema,
	'charges.create': ChargesCreateInputSchema,
	'customers.create': CustomersCreateInputSchema,
	'pages.createPayment': PagesCreatepaymentInputSchema,
	'paymentRequests.createPaymentRequest':
		PaymentrequestsCreatepaymentrequestInputSchema,
	'plans.create': PlansCreateInputSchema,
	'refunds.create': RefundsCreateInputSchema,
	'splits.create': SplitsCreateInputSchema,
	'storefronts.create': StorefrontsCreateInputSchema,
	'subaccounts.create': SubaccountsCreateInputSchema,
	'transferRecipients.createTransferRecipient':
		TransferrecipientsCreatetransferrecipientInputSchema,
	'virtualTerminals.createVirtualTerminal':
		VirtualterminalsCreatevirtualterminalInputSchema,
	'customers.deactivateAuthorization':
		CustomersDeactivateauthorizationInputSchema,
	'virtualTerminals.deactivateVirtualTerminal':
		VirtualterminalsDeactivatevirtualterminalInputSchema,
	'products.delete': ProductsDeleteInputSchema,
	'storefronts.delete': StorefrontsDeleteInputSchema,
	'transferRecipients.deleteTransferRecipient':
		TransferrecipientsDeletetransferrecipientInputSchema,
	'transfers.disableOtp': TransfersDisableotpInputSchema,
	'subscriptions.disable': SubscriptionsDisableInputSchema,
	'storefronts.duplicate': StorefrontsDuplicateInputSchema,
	'transfers.enableOtpRequirement': TransfersEnableotprequirementInputSchema,
	'transactions.export': TransactionsExportInputSchema,
	'balance.fetch': BalanceFetchInputSchema,
	'bulkCharges.fetchBulkChargeBatch':
		BulkchargesFetchbulkchargebatchInputSchema,
	'customers.fetch': CustomersFetchInputSchema,
	'customers.fetchMandateAuthorizations':
		CustomersFetchmandateauthorizationsInputSchema,
	'pages.fetchPayment': PagesFetchpaymentInputSchema,
	'paymentRequests.fetchPaymentRequest':
		PaymentrequestsFetchpaymentrequestInputSchema,
	'integration.fetchPaymentSessionTimeout':
		IntegrationFetchpaymentsessiontimeoutInputSchema,
	'plans.fetch': PlansFetchInputSchema,
	'products.fetch': ProductsFetchInputSchema,
	'orders.fetchProduct': OrdersFetchproductInputSchema,
	'refunds.fetch': RefundsFetchInputSchema,
	'splits.fetch': SplitsFetchInputSchema,
	'storefronts.fetch': StorefrontsFetchInputSchema,
	'storefronts.fetchOrders': StorefrontsFetchordersInputSchema,
	'subaccounts.fetch': SubaccountsFetchInputSchema,
	'subscriptions.fetch': SubscriptionsFetchInputSchema,
	'transactions.fetch': TransactionsFetchInputSchema,
	'transactions.fetchTimeline': TransactionsFetchtimelineInputSchema,
	'transferRecipients.fetchTransferRecipient':
		TransferrecipientsFetchtransferrecipientInputSchema,
	'virtualTerminals.fetchVirtualTerminal':
		VirtualterminalsFetchvirtualterminalInputSchema,
	'balance.fetchLedger': BalanceFetchledgerInputSchema,
	'paymentRequests.finalizePaymentRequest':
		PaymentrequestsFinalizepaymentrequestInputSchema,
	'subscriptions.generateUpdateLink':
		SubscriptionsGenerateupdatelinkInputSchema,
	'paymentRequests.getPaymentRequestTotals':
		PaymentrequestsGetpaymentrequesttotalsInputSchema,
	'transactions.getTotals': TransactionsGettotalsInputSchema,
	'customers.initializeAuthorization':
		CustomersInitializeauthorizationInputSchema,
	'transactions.initialize': TransactionsInitializeInputSchema,
	'bulkCharges.initiateBulkCharge': BulkchargesInitiatebulkchargeInputSchema,
	'applePay.listDomains': ApplepayListdomainsInputSchema,
	'banks.list': BanksListInputSchema,
	'bulkCharges.listBulkChargeBatches':
		BulkchargesListbulkchargebatchesInputSchema,
	'bulkCharges.listChargesInBatch': BulkchargesListchargesinbatchInputSchema,
	'customers.list': CustomersListInputSchema,
	'disputes.list': DisputesListInputSchema,
	'directDebit.listMandateAuthorizations':
		DirectdebitListmandateauthorizationsInputSchema,
	'orders.list': OrdersListInputSchema,
	'pages.listPayment': PagesListpaymentInputSchema,
	'paymentRequests.listPaymentRequests':
		PaymentrequestsListpaymentrequestsInputSchema,
	'plans.list': PlansListInputSchema,
	'products.list': ProductsListInputSchema,
	'refunds.list': RefundsListInputSchema,
	'settlements.list': SettlementsListInputSchema,
	'splits.list': SplitsListInputSchema,
	'storefronts.listProducts': StorefrontsListproductsInputSchema,
	'storefronts.list': StorefrontsListInputSchema,
	'subaccounts.list': SubaccountsListInputSchema,
	'subscriptions.list': SubscriptionsListInputSchema,
	'transactions.list': TransactionsListInputSchema,
	'transferRecipients.listTransferRecipients':
		TransferrecipientsListtransferrecipientsInputSchema,
	'transfers.list': TransfersListInputSchema,
	'virtualTerminals.listVirtualTerminals':
		VirtualterminalsListvirtualterminalsInputSchema,
	'countries.list': CountriesListInputSchema,
	'addressVerification.listStatesAvs':
		AddressverificationListstatesavsInputSchema,
	'bulkCharges.pauseBulkCharge': BulkchargesPausebulkchargeInputSchema,
	'storefronts.publish': StorefrontsPublishInputSchema,
	'splits.removeSubaccountFrom': SplitsRemovesubaccountfromInputSchema,
	'transfers.resendOtp': TransfersResendotpInputSchema,
	'decisions.resolveCardBin': DecisionsResolvecardbinInputSchema,
	'bulkCharges.resumeBulkChargeBatch':
		BulkchargesResumebulkchargebatchInputSchema,
	'paymentRequests.sendPaymentRequestNotification':
		PaymentrequestsSendpaymentrequestnotificationInputSchema,
	'subscriptions.sendUpdateLink': SubscriptionsSendupdatelinkInputSchema,
	'customers.setRiskAction': CustomersSetriskactionInputSchema,
	'charges.submitPhone': ChargesSubmitphoneInputSchema,
	'directDebit.triggerDirectDebitActivationCharge':
		DirectdebitTriggerdirectdebitactivationchargeInputSchema,
	'virtualTerminals.unassignDestinationFromVirtualTerminal':
		VirtualterminalsUnassigndestinationfromvirtualterminalInputSchema,
	'applePay.unregisterApplePayDomain':
		ApplepayUnregisterapplepaydomainInputSchema,
	'customers.update': CustomersUpdateInputSchema,
	'pages.updatePayment': PagesUpdatepaymentInputSchema,
	'paymentRequests.updatePaymentRequest':
		PaymentrequestsUpdatepaymentrequestInputSchema,
	'integration.updatePaymentSessionTimeout':
		IntegrationUpdatepaymentsessiontimeoutInputSchema,
	'plans.update': PlansUpdateInputSchema,
	'products.update': ProductsUpdateInputSchema,
	'splits.update': SplitsUpdateInputSchema,
	'storefronts.update': StorefrontsUpdateInputSchema,
	'subaccounts.update': SubaccountsUpdateInputSchema,
	'transferRecipients.updateTransferRecipient':
		TransferrecipientsUpdatetransferrecipientInputSchema,
	'banks.validateAccount': BanksValidateaccountInputSchema,
	'customers.validate': CustomersValidateInputSchema,
	'orders.validate': OrdersValidateInputSchema,
	'paymentRequests.verifyPaymentRequest':
		PaymentrequestsVerifypaymentrequestInputSchema,
	'storefronts.verifySlug': StorefrontsVerifyslugInputSchema,
	'transactions.verify': TransactionsVerifyInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'pages.addProducts': PaystackResultSchema,
	'storefronts.addProducts': PaystackResultSchema,
	'virtualTerminals.addSplitCodeVirtualTerminal': PaystackResultSchema,
	'splits.addSubaccount': PaystackResultSchema,
	'paymentRequests.archivePaymentRequest': PaystackResultSchema,
	'virtualTerminals.assignDestinationVirtualTerminal': PaystackResultSchema,
	'transferRecipients.createBulkTransferRecipient': PaystackResultSchema,
	'charges.checkPending': PaystackResultSchema,
	'pages.checkSlugAvailability': PaystackResultSchema,
	'charges.create': PaystackResultSchema,
	'customers.create': PaystackResultSchema,
	'pages.createPayment': PaystackResultSchema,
	'paymentRequests.createPaymentRequest': PaystackResultSchema,
	'plans.create': PaystackResultSchema,
	'refunds.create': PaystackResultSchema,
	'splits.create': PaystackResultSchema,
	'storefronts.create': PaystackResultSchema,
	'subaccounts.create': PaystackResultSchema,
	'transferRecipients.createTransferRecipient': PaystackResultSchema,
	'virtualTerminals.createVirtualTerminal': PaystackResultSchema,
	'customers.deactivateAuthorization': PaystackResultSchema,
	'virtualTerminals.deactivateVirtualTerminal': PaystackResultSchema,
	'products.delete': PaystackResultSchema,
	'storefronts.delete': PaystackResultSchema,
	'transferRecipients.deleteTransferRecipient': PaystackResultSchema,
	'transfers.disableOtp': PaystackResultSchema,
	'subscriptions.disable': PaystackResultSchema,
	'storefronts.duplicate': PaystackResultSchema,
	'transfers.enableOtpRequirement': PaystackResultSchema,
	'transactions.export': PaystackResultSchema,
	'balance.fetch': PaystackResultSchema,
	'bulkCharges.fetchBulkChargeBatch': PaystackResultSchema,
	'customers.fetch': PaystackResultSchema,
	'customers.fetchMandateAuthorizations': PaystackResultSchema,
	'pages.fetchPayment': PaystackResultSchema,
	'paymentRequests.fetchPaymentRequest': PaystackResultSchema,
	'integration.fetchPaymentSessionTimeout': PaystackResultSchema,
	'plans.fetch': PaystackResultSchema,
	'products.fetch': PaystackResultSchema,
	'orders.fetchProduct': PaystackResultSchema,
	'refunds.fetch': PaystackResultSchema,
	'splits.fetch': PaystackResultSchema,
	'storefronts.fetch': PaystackResultSchema,
	'storefronts.fetchOrders': PaystackResultSchema,
	'subaccounts.fetch': PaystackResultSchema,
	'subscriptions.fetch': PaystackResultSchema,
	'transactions.fetch': PaystackResultSchema,
	'transactions.fetchTimeline': PaystackResultSchema,
	'transferRecipients.fetchTransferRecipient': PaystackResultSchema,
	'virtualTerminals.fetchVirtualTerminal': PaystackResultSchema,
	'balance.fetchLedger': PaystackResultSchema,
	'paymentRequests.finalizePaymentRequest': PaystackResultSchema,
	'subscriptions.generateUpdateLink': PaystackResultSchema,
	'paymentRequests.getPaymentRequestTotals': PaystackResultSchema,
	'transactions.getTotals': PaystackResultSchema,
	'customers.initializeAuthorization': PaystackResultSchema,
	'transactions.initialize': PaystackResultSchema,
	'bulkCharges.initiateBulkCharge': PaystackResultSchema,
	'applePay.listDomains': PaystackResultSchema,
	'banks.list': PaystackResultSchema,
	'bulkCharges.listBulkChargeBatches': PaystackResultSchema,
	'bulkCharges.listChargesInBatch': PaystackResultSchema,
	'customers.list': PaystackResultSchema,
	'disputes.list': PaystackResultSchema,
	'directDebit.listMandateAuthorizations': PaystackResultSchema,
	'orders.list': PaystackResultSchema,
	'pages.listPayment': PaystackResultSchema,
	'paymentRequests.listPaymentRequests': PaystackResultSchema,
	'plans.list': PaystackResultSchema,
	'products.list': PaystackResultSchema,
	'refunds.list': PaystackResultSchema,
	'settlements.list': PaystackResultSchema,
	'splits.list': PaystackResultSchema,
	'storefronts.listProducts': PaystackResultSchema,
	'storefronts.list': PaystackResultSchema,
	'subaccounts.list': PaystackResultSchema,
	'subscriptions.list': PaystackResultSchema,
	'transactions.list': PaystackResultSchema,
	'transferRecipients.listTransferRecipients': PaystackResultSchema,
	'transfers.list': PaystackResultSchema,
	'virtualTerminals.listVirtualTerminals': PaystackResultSchema,
	'countries.list': PaystackResultSchema,
	'addressVerification.listStatesAvs': PaystackResultSchema,
	'bulkCharges.pauseBulkCharge': PaystackResultSchema,
	'storefronts.publish': PaystackResultSchema,
	'splits.removeSubaccountFrom': PaystackResultSchema,
	'transfers.resendOtp': PaystackResultSchema,
	'decisions.resolveCardBin': PaystackResultSchema,
	'bulkCharges.resumeBulkChargeBatch': PaystackResultSchema,
	'paymentRequests.sendPaymentRequestNotification': PaystackResultSchema,
	'subscriptions.sendUpdateLink': PaystackResultSchema,
	'customers.setRiskAction': PaystackResultSchema,
	'charges.submitPhone': PaystackResultSchema,
	'directDebit.triggerDirectDebitActivationCharge': PaystackResultSchema,
	'virtualTerminals.unassignDestinationFromVirtualTerminal':
		PaystackResultSchema,
	'applePay.unregisterApplePayDomain': PaystackResultSchema,
	'customers.update': PaystackResultSchema,
	'pages.updatePayment': PaystackResultSchema,
	'paymentRequests.updatePaymentRequest': PaystackResultSchema,
	'integration.updatePaymentSessionTimeout': PaystackResultSchema,
	'plans.update': PaystackResultSchema,
	'products.update': PaystackResultSchema,
	'splits.update': PaystackResultSchema,
	'storefronts.update': PaystackResultSchema,
	'subaccounts.update': PaystackResultSchema,
	'transferRecipients.updateTransferRecipient': PaystackResultSchema,
	'banks.validateAccount': PaystackResultSchema,
	'customers.validate': PaystackResultSchema,
	'orders.validate': PaystackResultSchema,
	'paymentRequests.verifyPaymentRequest': PaystackResultSchema,
	'storefronts.verifySlug': PaystackResultSchema,
	'transactions.verify': PaystackResultSchema,
} as const;
