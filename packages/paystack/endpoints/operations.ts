import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { paystackRequest, segment, toPublicResult } from '../client';
import type { PaystackContext } from '../context';
import type { PaystackResult } from './types';
import {
	AddressverificationListstatesavsInputSchema,
	ApplepayListdomainsInputSchema,
	ApplepayUnregisterapplepaydomainInputSchema,
	BalanceFetchInputSchema,
	BalanceFetchledgerInputSchema,
	BanksListInputSchema,
	BanksValidateaccountInputSchema,
	BulkchargesFetchbulkchargebatchInputSchema,
	BulkchargesInitiatebulkchargeInputSchema,
	BulkchargesListbulkchargebatchesInputSchema,
	BulkchargesListchargesinbatchInputSchema,
	BulkchargesPausebulkchargeInputSchema,
	BulkchargesResumebulkchargebatchInputSchema,
	ChargesCheckpendingInputSchema,
	ChargesCreateInputSchema,
	ChargesSubmitphoneInputSchema,
	CountriesListInputSchema,
	CustomersCreateInputSchema,
	CustomersDeactivateauthorizationInputSchema,
	CustomersFetchInputSchema,
	CustomersFetchmandateauthorizationsInputSchema,
	CustomersInitializeauthorizationInputSchema,
	CustomersListInputSchema,
	CustomersSetriskactionInputSchema,
	CustomersUpdateInputSchema,
	CustomersValidateInputSchema,
	DecisionsResolvecardbinInputSchema,
	DirectdebitListmandateauthorizationsInputSchema,
	DirectdebitTriggerdirectdebitactivationchargeInputSchema,
	DisputesListInputSchema,
	IntegrationFetchpaymentsessiontimeoutInputSchema,
	IntegrationUpdatepaymentsessiontimeoutInputSchema,
	OrdersFetchproductInputSchema,
	OrdersListInputSchema,
	OrdersValidateInputSchema,
	PagesAddproductsInputSchema,
	PagesCheckslugavailabilityInputSchema,
	PagesCreatepaymentInputSchema,
	PagesFetchpaymentInputSchema,
	PagesListpaymentInputSchema,
	PagesUpdatepaymentInputSchema,
	PaymentrequestsArchivepaymentrequestInputSchema,
	PaymentrequestsCreatepaymentrequestInputSchema,
	PaymentrequestsFetchpaymentrequestInputSchema,
	PaymentrequestsFinalizepaymentrequestInputSchema,
	PaymentrequestsGetpaymentrequesttotalsInputSchema,
	PaymentrequestsListpaymentrequestsInputSchema,
	PaymentrequestsSendpaymentrequestnotificationInputSchema,
	PaymentrequestsUpdatepaymentrequestInputSchema,
	PaymentrequestsVerifypaymentrequestInputSchema,
	PaystackResultSchema,
	PlansCreateInputSchema,
	PlansFetchInputSchema,
	PlansListInputSchema,
	PlansUpdateInputSchema,
	ProductsDeleteInputSchema,
	ProductsFetchInputSchema,
	ProductsListInputSchema,
	ProductsUpdateInputSchema,
	RefundsCreateInputSchema,
	RefundsFetchInputSchema,
	RefundsListInputSchema,
	SettlementsListInputSchema,
	SplitsAddsubaccountInputSchema,
	SplitsCreateInputSchema,
	SplitsFetchInputSchema,
	SplitsListInputSchema,
	SplitsRemovesubaccountfromInputSchema,
	SplitsUpdateInputSchema,
	StorefrontsAddproductsInputSchema,
	StorefrontsCreateInputSchema,
	StorefrontsDeleteInputSchema,
	StorefrontsDuplicateInputSchema,
	StorefrontsFetchInputSchema,
	StorefrontsFetchordersInputSchema,
	StorefrontsListInputSchema,
	StorefrontsListproductsInputSchema,
	StorefrontsPublishInputSchema,
	StorefrontsUpdateInputSchema,
	StorefrontsVerifyslugInputSchema,
	SubaccountsCreateInputSchema,
	SubaccountsFetchInputSchema,
	SubaccountsListInputSchema,
	SubaccountsUpdateInputSchema,
	SubscriptionsDisableInputSchema,
	SubscriptionsFetchInputSchema,
	SubscriptionsGenerateupdatelinkInputSchema,
	SubscriptionsListInputSchema,
	SubscriptionsSendupdatelinkInputSchema,
	TransactionsExportInputSchema,
	TransactionsFetchInputSchema,
	TransactionsFetchtimelineInputSchema,
	TransactionsGettotalsInputSchema,
	TransactionsInitializeInputSchema,
	TransactionsListInputSchema,
	TransactionsVerifyInputSchema,
	TransferrecipientsCreatebulktransferrecipientInputSchema,
	TransferrecipientsCreatetransferrecipientInputSchema,
	TransferrecipientsDeletetransferrecipientInputSchema,
	TransferrecipientsFetchtransferrecipientInputSchema,
	TransferrecipientsListtransferrecipientsInputSchema,
	TransferrecipientsUpdatetransferrecipientInputSchema,
	TransfersDisableotpInputSchema,
	TransfersEnableotprequirementInputSchema,
	TransfersListInputSchema,
	TransfersResendotpInputSchema,
	VirtualterminalsAddsplitcodevirtualterminalInputSchema,
	VirtualterminalsAssigndestinationvirtualterminalInputSchema,
	VirtualterminalsCreatevirtualterminalInputSchema,
	VirtualterminalsDeactivatevirtualterminalInputSchema,
	VirtualterminalsFetchvirtualterminalInputSchema,
	VirtualterminalsListvirtualterminalsInputSchema,
	VirtualterminalsUnassigndestinationfromvirtualterminalInputSchema,
} from './types';

export const pagesAddProducts: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PagesAddproductsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PagesAddproductsInputSchema.parse(input);
	let url = '/page/{id}/product';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['product'] !== undefined) body['product'] = parsed['product'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.pages.addProducts',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsAddProducts: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsAddproductsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsAddproductsInputSchema.parse(input);
	let url = '/storefront/{id}/product';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['products'] !== undefined) body['products'] = parsed['products'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.addProducts',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsAddSplitCodeVirtualTerminal: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof VirtualterminalsAddsplitcodevirtualterminalInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		VirtualterminalsAddsplitcodevirtualterminalInputSchema.parse(input);
	let url = '/virtual_terminal/{code}/split_code';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.addSplitCodeVirtualTerminal',
		{ count },
		'completed',
	);
	return result;
};

export const splitsAddSubaccount: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SplitsAddsubaccountInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SplitsAddsubaccountInputSchema.parse(input);
	let url = '/split/{id}/subaccount/add';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['subaccount'] !== undefined)
		body['subaccount'] = parsed['subaccount'];
	if (parsed['share'] !== undefined) body['share'] = parsed['share'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.splits.addSubaccount',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsArchivePaymentRequest: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsArchivepaymentrequestInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsArchivepaymentrequestInputSchema.parse(input);
	let url = '/paymentrequest/archive/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.archivePaymentRequest',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsAssignDestinationVirtualTerminal: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof VirtualterminalsAssigndestinationvirtualterminalInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		VirtualterminalsAssigndestinationvirtualterminalInputSchema.parse(input);
	let url = '/virtual_terminal/{code}/destination/assign';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['destinations'] !== undefined)
		body['destinations'] = parsed['destinations'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.assignDestinationVirtualTerminal',
		{ count },
		'completed',
	);
	return result;
};

export const transferRecipientsCreateBulkTransferRecipient: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransferrecipientsCreatebulktransferrecipientInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		TransferrecipientsCreatebulktransferrecipientInputSchema.parse(input);
	let url = '/transferrecipient/bulk';
	const body: Record<string, unknown> = {};
	if (parsed['batch'] !== undefined) body['batch'] = parsed['batch'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transferRecipients.createBulkTransferRecipient',
		{ count },
		'completed',
	);
	return result;
};

export const chargesCheckPending: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ChargesCheckpendingInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ChargesCheckpendingInputSchema.parse(input);
	let url = '/charge/{reference}';
	url = url.replace('{reference}', segment(String(parsed['reference'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.charges.checkPending',
		{ count },
		'completed',
	);
	return result;
};

export const pagesCheckSlugAvailability: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PagesCheckslugavailabilityInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PagesCheckslugavailabilityInputSchema.parse(input);
	let url = '/page/check_slug_availability/{slug}';
	url = url.replace('{slug}', segment(String(parsed['slug'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.pages.checkSlugAvailability',
		{ count },
		'completed',
	);
	return result;
};

export const chargesCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ChargesCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ChargesCreateInputSchema.parse(input);
	let url = '/charge';
	const body: Record<string, unknown> = {};
	if (parsed['email'] !== undefined) body['email'] = parsed['email'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['authorization_code'] !== undefined)
		body['authorization_code'] = parsed['authorization_code'];
	if (parsed['pin'] !== undefined) body['pin'] = parsed['pin'];
	if (parsed['reference'] !== undefined)
		body['reference'] = parsed['reference'];
	if (parsed['birthday'] !== undefined) body['birthday'] = parsed['birthday'];
	if (parsed['device_id'] !== undefined)
		body['device_id'] = parsed['device_id'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	if (parsed['bank'] !== undefined) body['bank'] = parsed['bank'];
	if (parsed['mobile_money'] !== undefined)
		body['mobile_money'] = parsed['mobile_money'];
	if (parsed['ussd'] !== undefined) body['ussd'] = parsed['ussd'];
	if (parsed['eft'] !== undefined) body['eft'] = parsed['eft'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.charges.create',
		{ count },
		'completed',
	);
	return result;
};

export const customersCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersCreateInputSchema.parse(input);
	let url = '/customer';
	const body: Record<string, unknown> = {};
	if (parsed['email'] !== undefined) body['email'] = parsed['email'];
	if (parsed['first_name'] !== undefined)
		body['first_name'] = parsed['first_name'];
	if (parsed['last_name'] !== undefined)
		body['last_name'] = parsed['last_name'];
	if (parsed['phone'] !== undefined) body['phone'] = parsed['phone'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.create',
		{ count },
		'completed',
	);
	return result;
};

export const pagesCreatePayment: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PagesCreatepaymentInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PagesCreatepaymentInputSchema.parse(input);
	let url = '/page';
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['slug'] !== undefined) body['slug'] = parsed['slug'];
	if (parsed['type'] !== undefined) body['type'] = parsed['type'];
	if (parsed['plan'] !== undefined) body['plan'] = parsed['plan'];
	if (parsed['fixed_amount'] !== undefined)
		body['fixed_amount'] = parsed['fixed_amount'];
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	if (parsed['redirect_url'] !== undefined)
		body['redirect_url'] = parsed['redirect_url'];
	if (parsed['success_message'] !== undefined)
		body['success_message'] = parsed['success_message'];
	if (parsed['notification_email'] !== undefined)
		body['notification_email'] = parsed['notification_email'];
	if (parsed['collect_phone'] !== undefined)
		body['collect_phone'] = parsed['collect_phone'];
	if (parsed['custom_fields'] !== undefined)
		body['custom_fields'] = parsed['custom_fields'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.pages.createPayment',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsCreatePaymentRequest: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsCreatepaymentrequestInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsCreatepaymentrequestInputSchema.parse(input);
	let url = '/paymentrequest';
	const body: Record<string, unknown> = {};
	if (parsed['customer'] !== undefined) body['customer'] = parsed['customer'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['due_date'] !== undefined) body['due_date'] = parsed['due_date'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['line_items'] !== undefined)
		body['line_items'] = parsed['line_items'];
	if (parsed['tax'] !== undefined) body['tax'] = parsed['tax'];
	if (parsed['send_notification'] !== undefined)
		body['send_notification'] = parsed['send_notification'];
	if (parsed['draft'] !== undefined) body['draft'] = parsed['draft'];
	if (parsed['has_invoice'] !== undefined)
		body['has_invoice'] = parsed['has_invoice'];
	if (parsed['invoice_number'] !== undefined)
		body['invoice_number'] = parsed['invoice_number'];
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.createPaymentRequest',
		{ count },
		'completed',
	);
	return result;
};

export const plansCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PlansCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PlansCreateInputSchema.parse(input);
	let url = '/plan';
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['interval'] !== undefined) body['interval'] = parsed['interval'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['send_invoices'] !== undefined)
		body['send_invoices'] = parsed['send_invoices'];
	if (parsed['send_sms'] !== undefined) body['send_sms'] = parsed['send_sms'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['invoice_limit'] !== undefined)
		body['invoice_limit'] = parsed['invoice_limit'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.plans.create',
		{ count },
		'completed',
	);
	return result;
};

export const refundsCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof RefundsCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = RefundsCreateInputSchema.parse(input);
	let url = '/refund';
	const body: Record<string, unknown> = {};
	if (parsed['transaction'] !== undefined)
		body['transaction'] = parsed['transaction'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['customer_note'] !== undefined)
		body['customer_note'] = parsed['customer_note'];
	if (parsed['merchant_note'] !== undefined)
		body['merchant_note'] = parsed['merchant_note'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.refunds.create',
		{ count },
		'completed',
	);
	return result;
};

export const splitsCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SplitsCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SplitsCreateInputSchema.parse(input);
	let url = '/split';
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['type'] !== undefined) body['type'] = parsed['type'];
	if (parsed['subaccounts'] !== undefined)
		body['subaccounts'] = parsed['subaccounts'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['bearer_type'] !== undefined)
		body['bearer_type'] = parsed['bearer_type'];
	if (parsed['bearer_subaccount'] !== undefined)
		body['bearer_subaccount'] = parsed['bearer_subaccount'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.splits.create',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsCreateInputSchema.parse(input);
	let url = '/storefront';
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['slug'] !== undefined) body['slug'] = parsed['slug'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.create',
		{ count },
		'completed',
	);
	return result;
};

export const subaccountsCreate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubaccountsCreateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubaccountsCreateInputSchema.parse(input);
	let url = '/subaccount';
	const body: Record<string, unknown> = {};
	if (parsed['business_name'] !== undefined)
		body['business_name'] = parsed['business_name'];
	if (parsed['settlement_bank'] !== undefined)
		body['settlement_bank'] = parsed['settlement_bank'];
	if (parsed['account_number'] !== undefined)
		body['account_number'] = parsed['account_number'];
	if (parsed['percentage_charge'] !== undefined)
		body['percentage_charge'] = parsed['percentage_charge'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['primary_contact_email'] !== undefined)
		body['primary_contact_email'] = parsed['primary_contact_email'];
	if (parsed['primary_contact_name'] !== undefined)
		body['primary_contact_name'] = parsed['primary_contact_name'];
	if (parsed['primary_contact_phone'] !== undefined)
		body['primary_contact_phone'] = parsed['primary_contact_phone'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subaccounts.create',
		{ count },
		'completed',
	);
	return result;
};

export const transferRecipientsCreateTransferRecipient: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransferrecipientsCreatetransferrecipientInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		TransferrecipientsCreatetransferrecipientInputSchema.parse(input);
	let url = '/transferrecipient';
	const body: Record<string, unknown> = {};
	if (parsed['type'] !== undefined) body['type'] = parsed['type'];
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['account_number'] !== undefined)
		body['account_number'] = parsed['account_number'];
	if (parsed['bank_code'] !== undefined)
		body['bank_code'] = parsed['bank_code'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['authorization_code'] !== undefined)
		body['authorization_code'] = parsed['authorization_code'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transferRecipients.createTransferRecipient',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsCreateVirtualTerminal: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof VirtualterminalsCreatevirtualterminalInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = VirtualterminalsCreatevirtualterminalInputSchema.parse(input);
	let url = '/virtual_terminal';
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['destinations'] !== undefined)
		body['destinations'] = parsed['destinations'];
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.createVirtualTerminal',
		{ count },
		'completed',
	);
	return result;
};

export const customersDeactivateAuthorization: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersDeactivateauthorizationInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersDeactivateauthorizationInputSchema.parse(input);
	let url = '/customer/deactivate_authorization';
	const body: Record<string, unknown> = {};
	if (parsed['authorization_code'] !== undefined)
		body['authorization_code'] = parsed['authorization_code'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.deactivateAuthorization',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsDeactivateVirtualTerminal: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof VirtualterminalsDeactivatevirtualterminalInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		VirtualterminalsDeactivatevirtualterminalInputSchema.parse(input);
	let url = '/virtual_terminal/{code}/deactivate';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.deactivateVirtualTerminal',
		{ count },
		'completed',
	);
	return result;
};

export const productsDelete: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ProductsDeleteInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ProductsDeleteInputSchema.parse(input);
	let url = '/product/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'DELETE', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.products.delete',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsDelete: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsDeleteInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsDeleteInputSchema.parse(input);
	let url = '/storefront/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'DELETE', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.delete',
		{ count },
		'completed',
	);
	return result;
};

export const transferRecipientsDeleteTransferRecipient: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransferrecipientsDeletetransferrecipientInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		TransferrecipientsDeletetransferrecipientInputSchema.parse(input);
	let url = '/transferrecipient/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'DELETE', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transferRecipients.deleteTransferRecipient',
		{ count },
		'completed',
	);
	return result;
};

export const transfersDisableOtp: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransfersDisableotpInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransfersDisableotpInputSchema.parse(input);
	let url = '/transfer/disable_otp';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transfers.disableOtp',
		{ count },
		'completed',
	);
	return result;
};

export const subscriptionsDisable: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubscriptionsDisableInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubscriptionsDisableInputSchema.parse(input);
	let url = '/subscription/disable';
	const body: Record<string, unknown> = {};
	if (parsed['code'] !== undefined) body['code'] = parsed['code'];
	if (parsed['token'] !== undefined) body['token'] = parsed['token'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subscriptions.disable',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsDuplicate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsDuplicateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsDuplicateInputSchema.parse(input);
	let url = '/storefront/{id}/duplicate';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.duplicate',
		{ count },
		'completed',
	);
	return result;
};

export const transfersEnableOtpRequirement: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransfersEnableotprequirementInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransfersEnableotprequirementInputSchema.parse(input);
	let url = '/transfer/enable_otp';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transfers.enableOtpRequirement',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsExport: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsExportInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsExportInputSchema.parse(input);
	let url = '/transaction/export';
	const query = new URLSearchParams();
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	if (parsed['customer'] !== undefined)
		query.set('customer', String(parsed['customer']));
	if (parsed['subaccount_code'] !== undefined)
		query.set('subaccount_code', String(parsed['subaccount_code']));
	if (parsed['settlement'] !== undefined)
		query.set('settlement', String(parsed['settlement']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.export',
		{ count },
		'completed',
	);
	return result;
};

export const balanceFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BalanceFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BalanceFetchInputSchema.parse(input);
	let url = '/balance';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.balance.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const bulkChargesFetchBulkChargeBatch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BulkchargesFetchbulkchargebatchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BulkchargesFetchbulkchargebatchInputSchema.parse(input);
	let url = '/bulkcharge/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.bulkCharges.fetchBulkChargeBatch',
		{ count },
		'completed',
	);
	return result;
};

export const customersFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersFetchInputSchema.parse(input);
	let url = '/customer/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const customersFetchMandateAuthorizations: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersFetchmandateauthorizationsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersFetchmandateauthorizationsInputSchema.parse(input);
	let url = '/customer/{id}/directdebit-mandate-authorizations';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.fetchMandateAuthorizations',
		{ count },
		'completed',
	);
	return result;
};

export const pagesFetchPayment: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PagesFetchpaymentInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PagesFetchpaymentInputSchema.parse(input);
	let url = '/page/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.pages.fetchPayment',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsFetchPaymentRequest: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsFetchpaymentrequestInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsFetchpaymentrequestInputSchema.parse(input);
	let url = '/paymentrequest/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.fetchPaymentRequest',
		{ count },
		'completed',
	);
	return result;
};

export const integrationFetchPaymentSessionTimeout: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof IntegrationFetchpaymentsessiontimeoutInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = IntegrationFetchpaymentsessiontimeoutInputSchema.parse(input);
	let url = '/integration/payment_session_timeout';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.integration.fetchPaymentSessionTimeout',
		{ count },
		'completed',
	);
	return result;
};

export const plansFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PlansFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PlansFetchInputSchema.parse(input);
	let url = '/plan/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.plans.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const productsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ProductsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ProductsFetchInputSchema.parse(input);
	let url = '/product/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.products.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const ordersFetchProduct: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof OrdersFetchproductInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = OrdersFetchproductInputSchema.parse(input);
	let url = '/order/product/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.orders.fetchProduct',
		{ count },
		'completed',
	);
	return result;
};

export const refundsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof RefundsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = RefundsFetchInputSchema.parse(input);
	let url = '/refund/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.refunds.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const splitsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SplitsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SplitsFetchInputSchema.parse(input);
	let url = '/split/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.splits.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsFetchInputSchema.parse(input);
	let url = '/storefront/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsFetchOrders: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsFetchordersInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsFetchordersInputSchema.parse(input);
	let url = '/storefront/{id}/order';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.fetchOrders',
		{ count },
		'completed',
	);
	return result;
};

export const subaccountsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubaccountsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubaccountsFetchInputSchema.parse(input);
	let url = '/subaccount/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subaccounts.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const subscriptionsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubscriptionsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubscriptionsFetchInputSchema.parse(input);
	let url = '/subscription/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subscriptions.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsFetch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsFetchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsFetchInputSchema.parse(input);
	let url = '/transaction/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.fetch',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsFetchTimeline: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsFetchtimelineInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsFetchtimelineInputSchema.parse(input);
	let url = '/transaction/timeline/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.fetchTimeline',
		{ count },
		'completed',
	);
	return result;
};

export const transferRecipientsFetchTransferRecipient: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransferrecipientsFetchtransferrecipientInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		TransferrecipientsFetchtransferrecipientInputSchema.parse(input);
	let url = '/transferrecipient/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transferRecipients.fetchTransferRecipient',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsFetchVirtualTerminal: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof VirtualterminalsFetchvirtualterminalInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = VirtualterminalsFetchvirtualterminalInputSchema.parse(input);
	let url = '/virtual_terminal/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.fetchVirtualTerminal',
		{ count },
		'completed',
	);
	return result;
};

export const balanceFetchLedger: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BalanceFetchledgerInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BalanceFetchledgerInputSchema.parse(input);
	let url = '/balance/ledger';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.balance.fetchLedger',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsFinalizePaymentRequest: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsFinalizepaymentrequestInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsFinalizepaymentrequestInputSchema.parse(input);
	let url = '/paymentrequest/finalize/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.finalizePaymentRequest',
		{ count },
		'completed',
	);
	return result;
};

export const subscriptionsGenerateUpdateLink: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubscriptionsGenerateupdatelinkInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubscriptionsGenerateupdatelinkInputSchema.parse(input);
	let url = '/subscription/{code}/manage/link';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subscriptions.generateUpdateLink',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsGetPaymentRequestTotals: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsGetpaymentrequesttotalsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsGetpaymentrequesttotalsInputSchema.parse(input);
	let url = '/paymentrequest/totals';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.getPaymentRequestTotals',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsGetTotals: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsGettotalsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsGettotalsInputSchema.parse(input);
	let url = '/transaction/totals';
	const query = new URLSearchParams();
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.getTotals',
		{ count },
		'completed',
	);
	return result;
};

export const customersInitializeAuthorization: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersInitializeauthorizationInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersInitializeauthorizationInputSchema.parse(input);
	let url = '/customer/authorization/initialize';
	const body: Record<string, unknown> = {};
	if (parsed['email'] !== undefined) body['email'] = parsed['email'];
	if (parsed['channel'] !== undefined) body['channel'] = parsed['channel'];
	if (parsed['callback_url'] !== undefined)
		body['callback_url'] = parsed['callback_url'];
	if (parsed['account'] !== undefined) body['account'] = parsed['account'];
	if (parsed['address'] !== undefined) body['address'] = parsed['address'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.initializeAuthorization',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsInitialize: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsInitializeInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsInitializeInputSchema.parse(input);
	let url = '/transaction/initialize';
	const body: Record<string, unknown> = {};
	if (parsed['email'] !== undefined) body['email'] = parsed['email'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['reference'] !== undefined)
		body['reference'] = parsed['reference'];
	if (parsed['channels'] !== undefined) body['channels'] = parsed['channels'];
	if (parsed['callback_url'] !== undefined)
		body['callback_url'] = parsed['callback_url'];
	if (parsed['plan'] !== undefined) body['plan'] = parsed['plan'];
	if (parsed['invoice_limit'] !== undefined)
		body['invoice_limit'] = parsed['invoice_limit'];
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	if (parsed['split'] !== undefined) body['split'] = parsed['split'];
	if (parsed['subaccount'] !== undefined)
		body['subaccount'] = parsed['subaccount'];
	if (parsed['transaction_charge'] !== undefined)
		body['transaction_charge'] = parsed['transaction_charge'];
	if (parsed['bearer'] !== undefined) body['bearer'] = parsed['bearer'];
	if (parsed['label'] !== undefined) body['label'] = parsed['label'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.initialize',
		{ count },
		'completed',
	);
	return result;
};

export const bulkChargesInitiateBulkCharge: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BulkchargesInitiatebulkchargeInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BulkchargesInitiatebulkchargeInputSchema.parse(input);
	let url = '/bulkcharge';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.bulkCharges.initiateBulkCharge',
		{ count },
		'completed',
	);
	return result;
};

export const applePayListDomains: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ApplepayListdomainsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ApplepayListdomainsInputSchema.parse(input);
	let url = '/apple-pay/domain';
	const query = new URLSearchParams();
	if (parsed['use_cursor'] !== undefined)
		query.set('use_cursor', String(parsed['use_cursor']));
	if (parsed['next'] !== undefined) query.set('next', String(parsed['next']));
	if (parsed['previous'] !== undefined)
		query.set('previous', String(parsed['previous']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.applePay.listDomains',
		{ count },
		'completed',
	);
	return result;
};

export const banksList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BanksListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BanksListInputSchema.parse(input);
	let url = '/bank';
	const query = new URLSearchParams();
	if (parsed['country'] !== undefined)
		query.set('country', String(parsed['country']));
	if (parsed['pay_with_bank_transfer'] !== undefined)
		query.set(
			'pay_with_bank_transfer',
			String(parsed['pay_with_bank_transfer']),
		);
	if (parsed['use_cursor'] !== undefined)
		query.set('use_cursor', String(parsed['use_cursor']));
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['next'] !== undefined) query.set('next', String(parsed['next']));
	if (parsed['previous'] !== undefined)
		query.set('previous', String(parsed['previous']));
	if (parsed['gateway'] !== undefined)
		query.set('gateway', String(parsed['gateway']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(ctx, 'paystack.banks.list', { count }, 'completed');
	return result;
};

export const bulkChargesListBulkChargeBatches: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BulkchargesListbulkchargebatchesInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BulkchargesListbulkchargebatchesInputSchema.parse(input);
	let url = '/bulkcharge';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.bulkCharges.listBulkChargeBatches',
		{ count },
		'completed',
	);
	return result;
};

export const bulkChargesListChargesInBatch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BulkchargesListchargesinbatchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BulkchargesListchargesinbatchInputSchema.parse(input);
	let url = '/bulkcharge/{code}/charges';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.bulkCharges.listChargesInBatch',
		{ count },
		'completed',
	);
	return result;
};

export const customersList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersListInputSchema.parse(input);
	let url = '/customer';
	const query = new URLSearchParams();
	if (parsed['use_cursor'] !== undefined)
		query.set('use_cursor', String(parsed['use_cursor']));
	if (parsed['next'] !== undefined) query.set('next', String(parsed['next']));
	if (parsed['previous'] !== undefined)
		query.set('previous', String(parsed['previous']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.list',
		{ count },
		'completed',
	);
	return result;
};

export const disputesList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof DisputesListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = DisputesListInputSchema.parse(input);
	let url = '/dispute';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	if (parsed['transaction'] !== undefined)
		query.set('transaction', String(parsed['transaction']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.disputes.list',
		{ count },
		'completed',
	);
	return result;
};

export const directDebitListMandateAuthorizations: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof DirectdebitListmandateauthorizationsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = DirectdebitListmandateauthorizationsInputSchema.parse(input);
	let url = '/directdebit/mandate-authorizations';
	const query = new URLSearchParams();
	if (parsed['cursor'] !== undefined)
		query.set('cursor', String(parsed['cursor']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	if (parsed['per_page'] !== undefined)
		query.set('per_page', String(parsed['per_page']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.directDebit.listMandateAuthorizations',
		{ count },
		'completed',
	);
	return result;
};

export const ordersList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof OrdersListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = OrdersListInputSchema.parse(input);
	let url = '/order';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.orders.list',
		{ count },
		'completed',
	);
	return result;
};

export const pagesListPayment: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PagesListpaymentInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PagesListpaymentInputSchema.parse(input);
	let url = '/page';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.pages.listPayment',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsListPaymentRequests: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsListpaymentrequestsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsListpaymentrequestsInputSchema.parse(input);
	let url = '/paymentrequest';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['customer'] !== undefined)
		query.set('customer', String(parsed['customer']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	if (parsed['currency'] !== undefined)
		query.set('currency', String(parsed['currency']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.listPaymentRequests',
		{ count },
		'completed',
	);
	return result;
};

export const plansList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PlansListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PlansListInputSchema.parse(input);
	let url = '/plan';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['interval'] !== undefined)
		query.set('interval', String(parsed['interval']));
	if (parsed['amount'] !== undefined)
		query.set('amount', String(parsed['amount']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(ctx, 'paystack.plans.list', { count }, 'completed');
	return result;
};

export const productsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ProductsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ProductsListInputSchema.parse(input);
	let url = '/product';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['active'] !== undefined)
		query.set('active', String(parsed['active']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.products.list',
		{ count },
		'completed',
	);
	return result;
};

export const refundsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof RefundsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = RefundsListInputSchema.parse(input);
	let url = '/refund';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.refunds.list',
		{ count },
		'completed',
	);
	return result;
};

export const settlementsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SettlementsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SettlementsListInputSchema.parse(input);
	let url = '/settlement';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.settlements.list',
		{ count },
		'completed',
	);
	return result;
};

export const splitsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SplitsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SplitsListInputSchema.parse(input);
	let url = '/split';
	const query = new URLSearchParams();
	if (parsed['name'] !== undefined) query.set('name', String(parsed['name']));
	if (parsed['active'] !== undefined)
		query.set('active', String(parsed['active']));
	if (parsed['per_page'] !== undefined)
		query.set('per_page', String(parsed['per_page']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	if (parsed['subaccount_code'] !== undefined)
		query.set('subaccount_code', String(parsed['subaccount_code']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.splits.list',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsListProducts: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsListproductsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsListproductsInputSchema.parse(input);
	let url = '/storefront/{id}/product';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.listProducts',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsListInputSchema.parse(input);
	let url = '/storefront';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.list',
		{ count },
		'completed',
	);
	return result;
};

export const subaccountsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubaccountsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubaccountsListInputSchema.parse(input);
	let url = '/subaccount';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['active'] !== undefined)
		query.set('active', String(parsed['active']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subaccounts.list',
		{ count },
		'completed',
	);
	return result;
};

export const subscriptionsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubscriptionsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubscriptionsListInputSchema.parse(input);
	let url = '/subscription';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['plan'] !== undefined) query.set('plan', String(parsed['plan']));
	if (parsed['customer'] !== undefined)
		query.set('customer', String(parsed['customer']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subscriptions.list',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsListInputSchema.parse(input);
	let url = '/transaction';
	const query = new URLSearchParams();
	if (parsed['use_cursor'] !== undefined)
		query.set('use_cursor', String(parsed['use_cursor']));
	if (parsed['next'] !== undefined) query.set('next', String(parsed['next']));
	if (parsed['previous'] !== undefined)
		query.set('previous', String(parsed['previous']));
	if (parsed['per_page'] !== undefined)
		query.set('per_page', String(parsed['per_page']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	if (parsed['source'] !== undefined)
		query.set('source', String(parsed['source']));
	if (parsed['terminal_id'] !== undefined)
		query.set('terminal_id', String(parsed['terminal_id']));
	if (parsed['virtual_account_number'] !== undefined)
		query.set(
			'virtual_account_number',
			String(parsed['virtual_account_number']),
		);
	if (parsed['customer_code'] !== undefined)
		query.set('customer_code', String(parsed['customer_code']));
	if (parsed['amount'] !== undefined)
		query.set('amount', String(parsed['amount']));
	if (parsed['settlement'] !== undefined)
		query.set('settlement', String(parsed['settlement']));
	if (parsed['channel'] !== undefined)
		query.set('channel', String(parsed['channel']));
	if (parsed['subaccount_code'] !== undefined)
		query.set('subaccount_code', String(parsed['subaccount_code']));
	if (parsed['split_code'] !== undefined)
		query.set('split_code', String(parsed['split_code']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.list',
		{ count },
		'completed',
	);
	return result;
};

export const transferRecipientsListTransferRecipients: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransferrecipientsListtransferrecipientsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		TransferrecipientsListtransferrecipientsInputSchema.parse(input);
	let url = '/transferrecipient';
	const query = new URLSearchParams();
	if (parsed['use_cursor'] !== undefined)
		query.set('use_cursor', String(parsed['use_cursor']));
	if (parsed['next'] !== undefined) query.set('next', String(parsed['next']));
	if (parsed['previous'] !== undefined)
		query.set('previous', String(parsed['previous']));
	if (parsed['per_page'] !== undefined)
		query.set('per_page', String(parsed['per_page']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transferRecipients.listTransferRecipients',
		{ count },
		'completed',
	);
	return result;
};

export const transfersList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransfersListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransfersListInputSchema.parse(input);
	let url = '/transfer';
	const query = new URLSearchParams();
	if (parsed['use_cursor'] !== undefined)
		query.set('use_cursor', String(parsed['use_cursor']));
	if (parsed['next'] !== undefined) query.set('next', String(parsed['next']));
	if (parsed['previous'] !== undefined)
		query.set('previous', String(parsed['previous']));
	if (parsed['per_page'] !== undefined)
		query.set('per_page', String(parsed['per_page']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	if (parsed['from'] !== undefined) query.set('from', String(parsed['from']));
	if (parsed['to'] !== undefined) query.set('to', String(parsed['to']));
	if (parsed['recipient'] !== undefined)
		query.set('recipient', String(parsed['recipient']));
	if (parsed['status'] !== undefined)
		query.set('status', String(parsed['status']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transfers.list',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsListVirtualTerminals: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof VirtualterminalsListvirtualterminalsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = VirtualterminalsListvirtualterminalsInputSchema.parse(input);
	let url = '/virtual_terminal';
	const query = new URLSearchParams();
	if (parsed['perPage'] !== undefined)
		query.set('perPage', String(parsed['perPage']));
	if (parsed['page'] !== undefined) query.set('page', String(parsed['page']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.listVirtualTerminals',
		{ count },
		'completed',
	);
	return result;
};

export const countriesList: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CountriesListInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CountriesListInputSchema.parse(input);
	let url = '/country';
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.countries.list',
		{ count },
		'completed',
	);
	return result;
};

export const addressVerificationListStatesAvs: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof AddressverificationListstatesavsInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = AddressverificationListstatesavsInputSchema.parse(input);
	let url = '/address_verification/states';
	const query = new URLSearchParams();
	if (parsed['type'] !== undefined) query.set('type', String(parsed['type']));
	if (parsed['country'] !== undefined)
		query.set('country', String(parsed['country']));
	if (parsed['currency'] !== undefined)
		query.set('currency', String(parsed['currency']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.addressVerification.listStatesAvs',
		{ count },
		'completed',
	);
	return result;
};

export const bulkChargesPauseBulkCharge: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BulkchargesPausebulkchargeInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BulkchargesPausebulkchargeInputSchema.parse(input);
	let url = '/bulkcharge/pause/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.bulkCharges.pauseBulkCharge',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsPublish: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsPublishInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsPublishInputSchema.parse(input);
	let url = '/storefront/{id}/publish';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.publish',
		{ count },
		'completed',
	);
	return result;
};

export const splitsRemoveSubaccountFrom: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SplitsRemovesubaccountfromInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SplitsRemovesubaccountfromInputSchema.parse(input);
	let url = '/split/{id}/subaccount/remove';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['subaccount'] !== undefined)
		body['subaccount'] = parsed['subaccount'];
	if (parsed['share'] !== undefined) body['share'] = parsed['share'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.splits.removeSubaccountFrom',
		{ count },
		'completed',
	);
	return result;
};

export const transfersResendOtp: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransfersResendotpInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransfersResendotpInputSchema.parse(input);
	let url = '/transfer/resend_otp';
	const body: Record<string, unknown> = {};
	if (parsed['transfer_code'] !== undefined)
		body['transfer_code'] = parsed['transfer_code'];
	if (parsed['reason'] !== undefined) body['reason'] = parsed['reason'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transfers.resendOtp',
		{ count },
		'completed',
	);
	return result;
};

export const decisionsResolveCardBin: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof DecisionsResolvecardbinInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = DecisionsResolvecardbinInputSchema.parse(input);
	let url = '/decision/bin/{bin}';
	url = url.replace('{bin}', segment(String(parsed['bin'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.decisions.resolveCardBin',
		{ count },
		'completed',
	);
	return result;
};

export const bulkChargesResumeBulkChargeBatch: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BulkchargesResumebulkchargebatchInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BulkchargesResumebulkchargebatchInputSchema.parse(input);
	let url = '/bulkcharge/resume/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.bulkCharges.resumeBulkChargeBatch',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsSendPaymentRequestNotification: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsSendpaymentrequestnotificationInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		PaymentrequestsSendpaymentrequestnotificationInputSchema.parse(input);
	let url = '/paymentrequest/notify/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.sendPaymentRequestNotification',
		{ count },
		'completed',
	);
	return result;
};

export const subscriptionsSendUpdateLink: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubscriptionsSendupdatelinkInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubscriptionsSendupdatelinkInputSchema.parse(input);
	let url = '/subscription/{code}/manage/email';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subscriptions.sendUpdateLink',
		{ count },
		'completed',
	);
	return result;
};

export const customersSetRiskAction: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersSetriskactionInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersSetriskactionInputSchema.parse(input);
	let url = '/customer/set_risk_action';
	const body: Record<string, unknown> = {};
	if (parsed['customer'] !== undefined) body['customer'] = parsed['customer'];
	if (parsed['risk_action'] !== undefined)
		body['risk_action'] = parsed['risk_action'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.setRiskAction',
		{ count },
		'completed',
	);
	return result;
};

export const chargesSubmitPhone: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ChargesSubmitphoneInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ChargesSubmitphoneInputSchema.parse(input);
	let url = '/charge/submit_phone';
	const body: Record<string, unknown> = {};
	if (parsed['phone'] !== undefined) body['phone'] = parsed['phone'];
	if (parsed['reference'] !== undefined)
		body['reference'] = parsed['reference'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.charges.submitPhone',
		{ count },
		'completed',
	);
	return result;
};

export const directDebitTriggerDirectDebitActivationCharge: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof DirectdebitTriggerdirectdebitactivationchargeInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		DirectdebitTriggerdirectdebitactivationchargeInputSchema.parse(input);
	let url = '/directdebit/activation-charge';
	const body: Record<string, unknown> = {};
	if (parsed['customer_ids'] !== undefined)
		body['customer_ids'] = parsed['customer_ids'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.directDebit.triggerDirectDebitActivationCharge',
		{ count },
		'completed',
	);
	return result;
};

export const virtualTerminalsUnassignDestinationFromVirtualTerminal: CorsairEndpoint<
	PaystackContext,
	z.infer<
		typeof VirtualterminalsUnassigndestinationfromvirtualterminalInputSchema
	>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		VirtualterminalsUnassigndestinationfromvirtualterminalInputSchema.parse(
			input,
		);
	let url = '/virtual_terminal/{code}/destination/unassign';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['targets'] !== undefined) body['targets'] = parsed['targets'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.virtualTerminals.unassignDestinationFromVirtualTerminal',
		{ count },
		'completed',
	);
	return result;
};

export const applePayUnregisterApplePayDomain: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ApplepayUnregisterapplepaydomainInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ApplepayUnregisterapplepaydomainInputSchema.parse(input);
	let url = '/apple-pay/domain';
	const body: Record<string, unknown> = {};
	if (parsed['domainName'] !== undefined)
		body['domainName'] = parsed['domainName'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'DELETE', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.applePay.unregisterApplePayDomain',
		{ count },
		'completed',
	);
	return result;
};

export const customersUpdate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersUpdateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersUpdateInputSchema.parse(input);
	let url = '/customer/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['first_name'] !== undefined)
		body['first_name'] = parsed['first_name'];
	if (parsed['last_name'] !== undefined)
		body['last_name'] = parsed['last_name'];
	if (parsed['phone'] !== undefined) body['phone'] = parsed['phone'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.update',
		{ count },
		'completed',
	);
	return result;
};

export const pagesUpdatePayment: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PagesUpdatepaymentInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PagesUpdatepaymentInputSchema.parse(input);
	let url = '/page/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['active'] !== undefined) body['active'] = parsed['active'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.pages.updatePayment',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsUpdatePaymentRequest: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsUpdatepaymentrequestInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsUpdatepaymentrequestInputSchema.parse(input);
	let url = '/paymentrequest/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['customer'] !== undefined) body['customer'] = parsed['customer'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['due_date'] !== undefined) body['due_date'] = parsed['due_date'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['line_items'] !== undefined)
		body['line_items'] = parsed['line_items'];
	if (parsed['tax'] !== undefined) body['tax'] = parsed['tax'];
	if (parsed['send_notification'] !== undefined)
		body['send_notification'] = parsed['send_notification'];
	if (parsed['draft'] !== undefined) body['draft'] = parsed['draft'];
	if (parsed['has_invoice'] !== undefined)
		body['has_invoice'] = parsed['has_invoice'];
	if (parsed['invoice_number'] !== undefined)
		body['invoice_number'] = parsed['invoice_number'];
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.updatePaymentRequest',
		{ count },
		'completed',
	);
	return result;
};

export const integrationUpdatePaymentSessionTimeout: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof IntegrationUpdatepaymentsessiontimeoutInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = IntegrationUpdatepaymentsessiontimeoutInputSchema.parse(input);
	let url = '/integration/payment_session_timeout';
	const body: Record<string, unknown> = {};
	if (parsed['timeout'] !== undefined) body['timeout'] = parsed['timeout'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.integration.updatePaymentSessionTimeout',
		{ count },
		'completed',
	);
	return result;
};

export const plansUpdate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PlansUpdateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PlansUpdateInputSchema.parse(input);
	let url = '/plan/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['amount'] !== undefined) body['amount'] = parsed['amount'];
	if (parsed['interval'] !== undefined) body['interval'] = parsed['interval'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['send_invoices'] !== undefined)
		body['send_invoices'] = parsed['send_invoices'];
	if (parsed['send_sms'] !== undefined) body['send_sms'] = parsed['send_sms'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['invoice_limit'] !== undefined)
		body['invoice_limit'] = parsed['invoice_limit'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.plans.update',
		{ count },
		'completed',
	);
	return result;
};

export const productsUpdate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof ProductsUpdateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = ProductsUpdateInputSchema.parse(input);
	let url = '/product/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['price'] !== undefined) body['price'] = parsed['price'];
	if (parsed['currency'] !== undefined) body['currency'] = parsed['currency'];
	if (parsed['unlimited'] !== undefined)
		body['unlimited'] = parsed['unlimited'];
	if (parsed['quantity'] !== undefined) body['quantity'] = parsed['quantity'];
	if (parsed['split_code'] !== undefined)
		body['split_code'] = parsed['split_code'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.products.update',
		{ count },
		'completed',
	);
	return result;
};

export const splitsUpdate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SplitsUpdateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SplitsUpdateInputSchema.parse(input);
	let url = '/split/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['active'] !== undefined) body['active'] = parsed['active'];
	if (parsed['bearer_type'] !== undefined)
		body['bearer_type'] = parsed['bearer_type'];
	if (parsed['bearer_subaccount'] !== undefined)
		body['bearer_subaccount'] = parsed['bearer_subaccount'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.splits.update',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsUpdate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsUpdateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsUpdateInputSchema.parse(input);
	let url = '/storefront/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['slug'] !== undefined) body['slug'] = parsed['slug'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.update',
		{ count },
		'completed',
	);
	return result;
};

export const subaccountsUpdate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof SubaccountsUpdateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = SubaccountsUpdateInputSchema.parse(input);
	let url = '/subaccount/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['business_name'] !== undefined)
		body['business_name'] = parsed['business_name'];
	if (parsed['settlement_bank'] !== undefined)
		body['settlement_bank'] = parsed['settlement_bank'];
	if (parsed['account_number'] !== undefined)
		body['account_number'] = parsed['account_number'];
	if (parsed['active'] !== undefined) body['active'] = parsed['active'];
	if (parsed['percentage_charge'] !== undefined)
		body['percentage_charge'] = parsed['percentage_charge'];
	if (parsed['description'] !== undefined)
		body['description'] = parsed['description'];
	if (parsed['primary_contact_email'] !== undefined)
		body['primary_contact_email'] = parsed['primary_contact_email'];
	if (parsed['primary_contact_name'] !== undefined)
		body['primary_contact_name'] = parsed['primary_contact_name'];
	if (parsed['primary_contact_phone'] !== undefined)
		body['primary_contact_phone'] = parsed['primary_contact_phone'];
	if (parsed['metadata'] !== undefined) body['metadata'] = parsed['metadata'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.subaccounts.update',
		{ count },
		'completed',
	);
	return result;
};

export const transferRecipientsUpdateTransferRecipient: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransferrecipientsUpdatetransferrecipientInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed =
		TransferrecipientsUpdatetransferrecipientInputSchema.parse(input);
	let url = '/transferrecipient/{code}';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['name'] !== undefined) body['name'] = parsed['name'];
	if (parsed['email'] !== undefined) body['email'] = parsed['email'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'PUT', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transferRecipients.updateTransferRecipient',
		{ count },
		'completed',
	);
	return result;
};

export const banksValidateAccount: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof BanksValidateaccountInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = BanksValidateaccountInputSchema.parse(input);
	let url = '/bank/validate';
	const body: Record<string, unknown> = {};
	if (parsed['account_name'] !== undefined)
		body['account_name'] = parsed['account_name'];
	if (parsed['account_number'] !== undefined)
		body['account_number'] = parsed['account_number'];
	if (parsed['account_type'] !== undefined)
		body['account_type'] = parsed['account_type'];
	if (parsed['bank_code'] !== undefined)
		body['bank_code'] = parsed['bank_code'];
	if (parsed['country_code'] !== undefined)
		body['country_code'] = parsed['country_code'];
	if (parsed['document_type'] !== undefined)
		body['document_type'] = parsed['document_type'];
	if (parsed['document_number'] !== undefined)
		body['document_number'] = parsed['document_number'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.banks.validateAccount',
		{ count },
		'completed',
	);
	return result;
};

export const customersValidate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof CustomersValidateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = CustomersValidateInputSchema.parse(input);
	let url = '/customer/{code}/identification';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const body: Record<string, unknown> = {};
	if (parsed['first_name'] !== undefined)
		body['first_name'] = parsed['first_name'];
	if (parsed['middle_name'] !== undefined)
		body['middle_name'] = parsed['middle_name'];
	if (parsed['last_name'] !== undefined)
		body['last_name'] = parsed['last_name'];
	if (parsed['type'] !== undefined) body['type'] = parsed['type'];
	if (parsed['value'] !== undefined) body['value'] = parsed['value'];
	if (parsed['country'] !== undefined) body['country'] = parsed['country'];
	if (parsed['bvn'] !== undefined) body['bvn'] = parsed['bvn'];
	if (parsed['bank_code'] !== undefined)
		body['bank_code'] = parsed['bank_code'];
	if (parsed['account_number'] !== undefined)
		body['account_number'] = parsed['account_number'];
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'POST', url, body)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.customers.validate',
		{ count },
		'completed',
	);
	return result;
};

export const ordersValidate: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof OrdersValidateInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = OrdersValidateInputSchema.parse(input);
	let url = '/order/{code}/validate';
	url = url.replace('{code}', segment(String(parsed['code'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.orders.validate',
		{ count },
		'completed',
	);
	return result;
};

export const paymentRequestsVerifyPaymentRequest: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof PaymentrequestsVerifypaymentrequestInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = PaymentrequestsVerifypaymentrequestInputSchema.parse(input);
	let url = '/paymentrequest/verify/{id}';
	url = url.replace('{id}', segment(String(parsed['id'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.paymentRequests.verifyPaymentRequest',
		{ count },
		'completed',
	);
	return result;
};

export const storefrontsVerifySlug: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof StorefrontsVerifyslugInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = StorefrontsVerifyslugInputSchema.parse(input);
	let url = '/storefront/verify/{slug}';
	url = url.replace('{slug}', segment(String(parsed['slug'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.storefronts.verifySlug',
		{ count },
		'completed',
	);
	return result;
};

export const transactionsVerify: CorsairEndpoint<
	PaystackContext,
	z.infer<typeof TransactionsVerifyInputSchema>,
	PaystackResult
> = async (ctx, input) => {
	const parsed = TransactionsVerifyInputSchema.parse(input);
	let url = '/transaction/verify/{reference}';
	url = url.replace('{reference}', segment(String(parsed['reference'])));
	const result = PaystackResultSchema.parse(
		toPublicResult(await paystackRequest(ctx.key, 'GET', url)),
	);
	const count = Array.isArray(result.data)
		? result.data.length
		: result.data
			? 1
			: 0;
	await logEventFromContext(
		ctx,
		'paystack.transactions.verify',
		{ count },
		'completed',
	);
	return result;
};
