// Generated from HitPay's OpenAPI spec (https://docs.hitpayapp.com/openapi.json,
// fetched 2026-12-11); hitpay-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type HitPayJsonValue =
	| null
	| boolean
	| number
	| string
	| HitPayJsonValue[]
	| { [key: string]: HitPayJsonValue | undefined };

export const HITPAY_OPERATION_IDS = [
	'account.getStatus',
	'balances.emailTransactionsExport',
	'balances.list',
	'balances.listTransactions',
	'beneficiaries.create',
	'beneficiaries.delete',
	'beneficiaries.get',
	'beneficiaries.getSchema',
	'beneficiaries.list',
	'beneficiaries.update',
	'billFiles.upload',
	'bills.cancel',
	'bills.create',
	'bills.get',
	'bills.list',
	'bills.update',
	'charges.get',
	'charges.list',
	'charges.listPaymentAttempts',
	'charges.listSucceededForExport',
	'charges.printReceipt',
	'coupons.create',
	'coupons.delete',
	'coupons.get',
	'coupons.list',
	'coupons.update',
	'coupons.updateFields',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'invoices.create',
	'invoices.delete',
	'invoices.list',
	'invoices.update',
	'locations.create',
	'locations.delete',
	'locations.get',
	'locations.list',
	'locations.setActive',
	'locations.update',
	'notifications.list',
	'notifications.update',
	'orders.create',
	'orders.delete',
	'orders.get',
	'orders.list',
	'orders.update',
	'paymentAttempts.get',
	'paymentRequests.create',
	'paymentRequests.delete',
	'paymentRequests.get',
	'paymentRequests.list',
	'paymentRequests.update',
	'payouts.get',
	'payouts.list',
	'payouts.listCharges',
	'payouts.mock',
	'plans.create',
	'plans.delete',
	'plans.get',
	'plans.list',
	'plans.update',
	'productCategories.list',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'readers.cancel',
	'readers.list',
	'refunds.create',
	'refunds.get',
	'remitters.create',
	'remitters.delete',
	'remitters.get',
	'remitters.list',
	'staff.get',
	'staff.list',
	'staticQr.create',
	'staticQr.delete',
	'staticQr.get',
	'staticQr.list',
	'staticQr.update',
	'subscriptions.chargeSavedMethod',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.update',
	'transfers.create',
	'transfers.estimate',
	'transfers.get',
	'transfers.list',
	'vendors.addPaymentMethod',
	'vendors.create',
	'vendors.get',
	'vendors.getPaymentMethodSchema',
	'vendors.list',
	'vendors.listPaymentMethods',
	'vendors.removePaymentMethod',
	'vendors.update',
	'virtualAccounts.create',
	'virtualAccounts.get',
	'virtualAccounts.list',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type HitPayOperationId = (typeof HITPAY_OPERATION_IDS)[number];

export type HitPayCoupon = {
	id?: string | null;
	business_id?: string | null;
	name?: string | null;
	code?: string | null;
	/** Fixed discount in minor units (cents). */
	fixed_amount?: number | null;
	/** Percentage discount as a fraction (`0.15` = 15%). */
	percentage?: number | null;
	/** Remaining uses; `null` = unlimited. */
	coupons_left?: number | null;
	is_promo_banner?: boolean | null;
	banner_text?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** UTC. */
	starts_at?: string | null;
	/** UTC. */
	ends_at?: string | null;
	coupon_type?: number | null;
	/** Minimum cart amount in minor units (cents). */
	minimum_cart_amount?: number | null;
	deleted_at?: string | null;
	/** Categories or products the coupon applies to. Empty for `coupon_type` 1. */
	applies_to_ids?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
};

/** A coupon as returned by the list endpoint (no `applies_to_ids`). */
export type HitPayCouponListItem = {
	id?: string | null;
	business_id?: string | null;
	name?: string | null;
	code?: string | null;
	/** Fixed discount in minor units (cents). */
	fixed_amount?: number | null;
	/** Percentage discount as a fraction (`0.15` = 15%). */
	percentage?: number | null;
	/** Remaining uses; `null` = unlimited. */
	coupons_left?: number | null;
	is_promo_banner?: boolean | null;
	banner_text?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** UTC. */
	starts_at?: string | null;
	/** UTC. */
	ends_at?: string | null;
	coupon_type?: number | null;
	/** Minimum cart amount in minor units (cents). */
	minimum_cart_amount?: number | null;
	deleted_at?: string | null;
};

/** One attempt to pay a charge. A charge has one attempt for each time the customer chose a payment method and tried to pay, so a charge can have several failed attempts before one succeeds. */
export type HitPayPaymentAttempt = {
	/** Payment attempt ID */
	id?: string | null;
	/** The charge the attempt was made on */
	charge_id?: string | null;
	/** The payment request of the charge. `null` when the charge has none. */
	payment_request_id?: string | null;
	/** * `succeeded` - the payment went through * `failed` - the payment was declined, blocked or could not be completed. See `failure` * `pending` - the customer has not completed the payment yet * `canceled` - the attempt was canceled * `expired` - the customer did not complete the payment in time */
	status?: string | null;
	/** Payment method of the attempt */
	payment_method?: string | null;
	/** Amount of the attempt, in the same format as the charge amount */
	amount?: number | null;
	currency?: string | null;
	/** Card used for the attempt. `null` for other payment methods and when the card is not known. */
	card?: {
		brand?: string | null;
		last4?: string | null;
		/** Country that issued the card */
		country_code?: string | null;
		funding?: string | null;
	} | null;
	/** 3D Secure result of the attempt, in the same shape as on the charge. A card payment that did not go through 3D Secure returns the object with `status: not_performed`. `null` for other payment methods, for card-present payments and for payment providers that report no result. */
	three_d_secure?: {
		/** * `successful` - the issuer authenticated the cardholder * `attempted` - the issuer acknowledged the attempt without authenticating the cardholder * `exempted` - the issuer granted an exemption from authentication * `failed` - authentication failed or could not be completed * `not_performed` -… */
		status?: string | null;
		/** How the issuer authenticated the cardholder */
		authentication_flow?: string | null;
		/** 3D Secure protocol version */
		version?: string | null;
		/** Electronic Commerce Indicator returned by the card network */
		eci?: string | null;
	} | null;
	/** Why the attempt failed. `null` unless `status` is `failed`. */
	failure?: {
		/** * `card_declined` - the card issuer declined the payment * `insufficient_funds` - the card has insufficient funds * `expired_card` - the card has expired * `incorrect_cvc` - the card security code is incorrect * `invalid_card_details` - the card number, expiry date, address or PIN is incorrect *… */
		code?: string | null;
		message?: string | null;
	} | null;
	client?: {
		/** Country of the IP address that started the attempt. On the hosted checkout this is the customer's country. */
		ip_country?: string | null;
	} | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** Settlement of the business's available balance to its linked bank account. */
export type HitPayPayout = {
	id?: string | null;
	status?: string | null;
	currency?: string | null;
	/** Payout amount in major units */
	amount?: number | null;
	source_currency?: string | null;
	source_amount?: number | null;
	bank_name?: string | null;
	/** Masked bank account number */
	bank_account?: string | null;
	remark?: string | null;
	reference?: string | null;
	/** Present when status is failed */
	failure_code?: string | null;
	failure_message?: string | null;
	arrival_date?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type HitPayPublicBill = {
	id?: string | null;
	/** `pending` until a person sends the bill for approval in the dashboard. Bills created through this API always start `pending`. */
	status?: string | null;
	funding_status?: string | null;
	/** Where the bill came from. `api` for bills created through this API. */
	source?: string | null;
	vendor_id?: string | null;
	/** The vendor payment method the bill pays to. */
	bank_account_id?: string | null;
	/** Amount in the currency's major unit. */
	amount?: number | null;
	currency?: string | null;
	invoice_number?: string | null;
	invoice_date?: string | null;
	due_date?: string | null;
	category_id?: string | null;
	description?: string | null;
	transfer_purpose?: string | null;
	transfer_purpose_note?: string | null;
	/** The preferred payment date. Through the API it is only stored — the bill is scheduled when a person pays or schedules it in the dashboard. */
	scheduled_for?: string | null;
	line_items?: Array<{
		description?: string | null;
		quantity?: string | null;
		unit_price?: number | null;
		tax_amount?: number | null;
		line_total?: number | null;
	}> | null;
	/** IDs of the bill's invoice files. */
	attachments?: Array<string> | null;
	/** True when the bill matches another bill of the business, such as the same invoice sent twice. */
	is_duplicated?: boolean | null;
	/** The bills this bill matches. */
	duplicates?: Array<{
		bill_id?: string | null;
		confidence_level?: number | null;
		signals?: Array<string> | null;
	}> | null;
	/** The bill in the HitPay dashboard. A person opens it to send the bill for approval, to approve it when its status is `need_approval`, or to pay it. */
	dashboard_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** An invoice file uploaded for a bill. Attach it to one bill within 24 hours, or it is deleted. */
export type HitPayPublicBillFile = {
	/** Pass this in a bill's `attachments` array. */
	id?: string | null;
	file_name?: string | null;
	mime_type?: string | null;
	/** Size in bytes. */
	size?: number | null;
	created_at?: string | null;
};

/** A Bill Pay vendor, the payee of the business's bills. */
export type HitPayPublicVendor = {
	id?: string | null;
	name?: string | null;
	tax_id?: string | null;
	email?: string | null;
	phone?: string | null;
	address?: {
		street?: string | null;
		city?: string | null;
		state?: string | null;
		postal_code?: string | null;
		country?: string | null;
	} | null;
	note?: string | null;
	/** `draft` vendors are created automatically from an unmatched bill and have no payment method yet. */
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** A vendor's payment method. The account number, or PayNow proxy, is cut to its last 4 characters — the full number is never returned. */
export type HitPayPublicVendorPaymentMethod = {
	/** Pass this as `bank_account_id` when you create a bill for the vendor. */
	id?: string | null;
	vendor_id?: string | null;
	is_primary?: boolean | null;
	country?: string | null;
	currency?: string | null;
	transfer_method?: string | null;
	holder_name?: string | null;
	bank_name?: string | null;
	account_last4?: string | null;
	created_at?: string | null;
};

export type HitPayOperationInputs = {
	'account.getStatus': Record<string, never>;
	'balances.emailTransactionsExport': {
		/** The balance provider. It only supports Adyen now. */
		balance_provider: string;
		/** The start day of Adyen transaction in range. */
		created_at_from?: string;
		/** The end day of Adyen transaction in range. Note: `created_at_to >= created_at_from` */
		created_at_to?: string;
	};
	'balances.list': Record<string, never>;
	'balances.listTransactions': {
		/** The balance provider */
		balance_provider: string;
		/** The start day of Adyen transaction in range. */
		created_at_from?: string;
		/** The end day of Adyen transaction in range. Note: `created_at_to >= created_at_from` */
		created_at_to?: string;
		/** It is used to fetch the next (or previous) set of results. */
		cursor?: string;
		per_page?: number;
	};
	'beneficiaries.create': {
		/** Beneficiary bank country/region */
		country: 'sg' | 'bd' | 'ph';
		/** The transfer method needs to be specified to ensure that accurate banking details are captured and validated for the specified transfer method. This is required for timely and accurate delivery of funds to the beneficiary account */
		transfer_method: 'bank_transfer' | 'upay' | 'bkash' | 'tap';
		transfer_type?: 'local';
		currency: 'sgd' | 'bdt' | string | 'php';
		/** The Holder Type */
		holder_type: 'individual';
		/** The Holder Name */
		holder_name: string;
		/** It's bank swift code. To obtain a list of supported SWIFT codes, call `Get the API schema` API with the following parameters: `country: sg`, currency: `sgd`,transfer_method: `bank_transfer`, transfer_type: `local` and holder_type: `individual`. */
		bank_swift_code?: string;
		/** The account number */
		account_number: string;
		/** Nickname */
		nickname?: string;
		/** Remark */
		remark?: string;
		is_favourite?: boolean;
		/** Email address */
		email?: string;
		bank_id?: string;
		/** Bank Rounting Number */
		bank_routing_number?: string;
		/** District */
		district?: string;
		address?: {
			street: string;
			postcode: string;
			city: string;
		};
	};
	'beneficiaries.delete': {
		/** The Beneficiary id */
		beneficiary_id: string;
	};
	'beneficiaries.get': {
		/** The Beneficiary id */
		beneficiary_id: string;
	};
	'beneficiaries.getSchema': {
		/** 2-letter ISO 3166-1 country code */
		country?: string;
		/** The transfer method needs to be specified to ensure that accurate banking details are captured and validated for the specified transfer method. This is required for timely and accurate delivery of funds to the beneficiary account */
		transfer_method?: string;
		/** The transfer type needs to be specified to ensure that accurate banking details are captured and validated for the specified transfer method. This is required for timely and accurate delivery of funds to the beneficiary account */
		transfer_type?: string;
		/** It is beneficiary bank account currency */
		currency?: string;
		/** The type of the account holder. Individual is for personal accounts, and company is for business accounts. */
		holder_type?: 'individual' | 'company';
		/** The bank swift code is a unique identifier for a specific bank. */
		bank_swift_code?: string;
	};
	'beneficiaries.list': {
		/** Page number from the pagination links. */
		page?: number;
		/** Search by holder name / nickname */
		query?: string;
		per_page?: number;
	};
	'beneficiaries.update': {
		/** The Beneficiary id */
		beneficiary_id: string;
		nickname?: string;
		remark?: string;
		/** Set to true to mark this beneficiary as favourite */
		is_favourite?: true | false;
	};
	'billFiles.upload': {
		/** The invoice, as a PDF, JPG or PNG up to 10 MB. */
		file: FileInput;
	};
	'bills.cancel': {
		/** The bill ID. */
		bill: string;
	};
	'bills.create': {
		/** Unique key, up to 255 bytes, that makes a retry safe. A repeat of the same request with the same key within 24 hours returns the first response instead of creating another one. */
		idempotencyKey?: string;
		vendor_id: string;
		/** ID of one of the vendor's payment methods. */
		bank_account_id: string;
		/** Amount in the currency's major unit, up to 2 decimals. */
		amount: number;
		/** Must match the currency of the payment method. */
		currency: string;
		invoice_number?: string | null;
		invoice_date?: string | null;
		due_date?: string | null;
		/** An active bill category of the business, or `null`. */
		category_id?: string | null;
		description?: string | null;
		/** Required by some payment corridors. */
		transfer_purpose?: string | null;
		/** Required when `transfer_purpose` is `others`. */
		transfer_purpose_note?: string | null;
		/** Store `scheduled_for` as the preferred payment date. The bill stays `pending`: it is scheduled only when a person pays or schedules it in the dashboard. */
		schedule_payment?: boolean;
		/** Required when `schedule_payment` is true. */
		scheduled_for?: string | null;
		/** Accepted only when the business has connected Xero. */
		line_items?: Array<{
			description?: string | null;
			quantity?: number | null;
			unit_price?: number | null;
			line_total: number;
			tax_amount?: number | null;
		}>;
		/** The `id` of an invoice file from `POST /v1/files`, uploaded in the last 24 hours and not attached to another bill. */
		attachments: Array<string>;
	};
	'bills.get': {
		/** The bill ID. */
		bill: string;
	};
	'bills.list': {
		/** Return bills with any of these statuses, for example `need_approval`. */
		'statuses[]'?: Array<string>;
		keywords?: string;
		amount_from?: number;
		amount_to?: number;
		/** Number of bills per page. Must be one of 5, 10, 20, 25, 50 or 100. */
		per_page?: 5 | 10 | 20 | 25 | 50 | 100;
		/** This endpoint uses cursor pagination, not page numbers (a `page` parameter is ignored). Leave `cursor` empty for the first page. For the next page, pass the `meta.next_cursor` value from the previous response (or follow `links.next`). Keep the same `per_page`, and stop when `meta.next_cursor` is… */
		cursor?: string | null;
	};
	'bills.update': {
		/** The bill ID. */
		bill: string;
		vendor_id: string;
		/** ID of one of the vendor's payment methods. */
		bank_account_id: string;
		/** Amount in the currency's major unit, up to 2 decimals. */
		amount: number;
		/** Must match the currency of the payment method. */
		currency: string;
		invoice_number: string | null;
		invoice_date: string | null;
		due_date: string | null;
		/** An active bill category of the business, or `null`. */
		category_id: string | null;
		description: string | null;
		/** Required by some payment corridors. */
		transfer_purpose?: string | null;
		/** Required when `transfer_purpose` is `others`. */
		transfer_purpose_note?: string | null;
		/** Store `scheduled_for` as the preferred payment date. The bill stays `pending`: it is scheduled only when a person pays or schedules it in the dashboard. */
		schedule_payment?: boolean;
		/** Required when `schedule_payment` is true. */
		scheduled_for?: string | null;
		/** Accepted only when the business has connected Xero. */
		line_items?: Array<{
			description?: string | null;
			quantity?: number | null;
			unit_price?: number | null;
			line_total: number;
			tax_amount?: number | null;
		}>;
	};
	'charges.get': {
		/** The charge id */
		charge_id: string;
	};
	'charges.list': {
		per_page?: number;
		/** The cursor parameter accepts a next_cursor value obtained from the previous response's meta object (meta.next_cursor). Use this parameter to fetch the next page of results when implementing pagination. */
		cursor?: string;
		/** Search for fields: amount ,charge_id ,customer_email, remark */
		keywords?: string;
		/** It's charge status */
		status?: 'succeeded' | 'failed' | 'refunded';
		/** The location ids */
		location_ids?: Array<string>;
		/** The user's id, support both uuid and number id */
		user_ids?: Array<string>;
		/** It's charge status. */
		statuses?: Array<
			| 'success'
			| 'succeeded_manually'
			| 'pending'
			| 'failed'
			| 'refunded'
			| 'cancelled'
			| 'partially_refunded'
			| 'void'
		>;
		/** The from of created order */
		date_from?: string;
		/** The to of created order */
		date_to?: string;
		/** The from of amount */
		amount_from?: number;
		/** The to of amount */
		amount_to?: number;
		/** The payment request id */
		payment_request_id?: string;
		/** The customer id */
		customer_id?: string;
		/** The payout id */
		payout_id?: string;
	};
	'charges.listPaymentAttempts': {
		/** The charge id */
		charge_id: string;
		/** Return attempts with this status only */
		status?: 'succeeded' | 'failed' | 'pending' | 'canceled' | 'expired';
		/** Return attempts made with this payment method only, for example `card` */
		payment_method?: string;
	};
	'charges.listSucceededForExport': {
		/** A charge id. Returns the page of charges newer than this charge. */
		before?: string;
		/** A charge id. Returns the page of charges older than this charge. */
		after?: string;
		/** Filter by payment method, e.g. card, alipay, paypal_card. */
		payment_method?: string;
		/** Filter by the buyer's email address. */
		buyer_email?: string;
	};
	'charges.printReceipt': {
		/** The charge_id belongs to the business. */
		charge_id: string;
		/** The terminal id belongs to the business. */
		terminal_id: string;
	};
	'coupons.create': {
		/** Coupon name, shown in the dashboard. */
		name: string;
		/** Code customers enter at checkout. Must be unique among the business's active coupons. */
		code: string;
		/** Fixed discount amount. Sent in major currency units (for example `5` = SGD 5.00). Responses return it in minor units (cents), for example `500`. Send `0` for a percentage-only coupon. `fixed_amount` and `percentage` cannot both be `0`. */
		fixed_amount: number;
		/** Percentage discount as a fraction, up to 4 decimal places (`0.15` = 15%). Send `0` for a fixed-amount-only coupon. */
		percentage: number;
		/** Show this coupon in the store's promo banner. Setting it to `true` turns the banner off for every other coupon and discount of the business. */
		is_promo_banner: boolean;
		/** Text for the promo banner. */
		banner_text?: string | null;
		/** How many times the coupon can still be used. Omit or send `null` for unlimited. */
		coupons_left?: number | null;
		/** What the coupon applies to: `1` = all products, `2` = specific categories, `3` = specific products. */
		coupon_type: 1 | 2 | 3;
		/** Category IDs (`coupon_type` 2) or product IDs (`coupon_type` 3). Required for types 2 and 3, ignored for type 1. */
		applies_to_ids?: Array<string>;
		/** Minimum cart amount for the coupon to apply. Sent in major currency units (for example `5` = SGD 5.00). Responses return it in minor units (cents), for example `500`. */
		minimum_cart_amount: number;
		/** When the coupon becomes valid, read in the business's timezone. Omit for no start date. */
		starts_at?: string | null;
		/** When the coupon expires, read in the business's timezone. Must be on or after `starts_at`. Omit for no end date. */
		ends_at?: string | null;
	};
	'coupons.delete': {
		/** The coupon ID. */
		coupon_id: string;
	};
	'coupons.get': {
		/** The coupon ID. */
		coupon_id: string;
	};
	'coupons.list': {
		/** Filter by coupon name (partial match). */
		keywords?: string;
		/** Coupons per page, from 1 to 100. Values outside that range are clamped. */
		per_page?: number;
		/** Page number. */
		page?: number;
	};
	'coupons.update': {
		/** The coupon ID. */
		coupon_id: string;
		/** Coupon name, shown in the dashboard. */
		name: string;
		/** Code customers enter at checkout. Must be unique among the business's active coupons. */
		code: string;
		/** Fixed discount amount. Sent in major currency units (for example `5` = SGD 5.00). Responses return it in minor units (cents), for example `500`. Send `0` for a percentage-only coupon. `fixed_amount` and `percentage` cannot both be `0`. */
		fixed_amount: number;
		/** Percentage discount as a fraction, up to 4 decimal places (`0.15` = 15%). Send `0` for a fixed-amount-only coupon. */
		percentage: number;
		/** Show this coupon in the store's promo banner. Setting it to `true` turns the banner off for every other coupon and discount of the business. */
		is_promo_banner: boolean;
		/** Text for the promo banner. */
		banner_text?: string | null;
		/** How many times the coupon can still be used. Omit or send `null` for unlimited. */
		coupons_left?: number | null;
		/** What the coupon applies to: `1` = all products, `2` = specific categories, `3` = specific products. */
		coupon_type: 1 | 2 | 3;
		/** Category IDs (`coupon_type` 2) or product IDs (`coupon_type` 3). Required for types 2 and 3, ignored for type 1. */
		applies_to_ids?: Array<string>;
		/** Minimum cart amount for the coupon to apply. Sent in major currency units (for example `5` = SGD 5.00). Responses return it in minor units (cents), for example `500`. */
		minimum_cart_amount: number;
		/** When the coupon becomes valid, read in the business's timezone. Omit for no start date. */
		starts_at?: string | null;
		/** When the coupon expires, read in the business's timezone. Must be on or after `starts_at`. Omit for no end date. */
		ends_at?: string | null;
	};
	'coupons.updateFields': {
		/** The coupon ID. */
		coupon_id: string;
		/** Coupon name, shown in the dashboard. */
		name: string;
		/** Code customers enter at checkout. Must be unique among the business's active coupons. */
		code: string;
		/** Fixed discount amount. Sent in major currency units (for example `5` = SGD 5.00). Responses return it in minor units (cents), for example `500`. Send `0` for a percentage-only coupon. `fixed_amount` and `percentage` cannot both be `0`. */
		fixed_amount: number;
		/** Percentage discount as a fraction, up to 4 decimal places (`0.15` = 15%). Send `0` for a fixed-amount-only coupon. */
		percentage: number;
		/** Show this coupon in the store's promo banner. Setting it to `true` turns the banner off for every other coupon and discount of the business. */
		is_promo_banner: boolean;
		/** Text for the promo banner. */
		banner_text?: string | null;
		/** How many times the coupon can still be used. Omit or send `null` for unlimited. */
		coupons_left?: number | null;
		/** What the coupon applies to: `1` = all products, `2` = specific categories, `3` = specific products. */
		coupon_type: 1 | 2 | 3;
		/** Category IDs (`coupon_type` 2) or product IDs (`coupon_type` 3). Required for types 2 and 3, ignored for type 1. */
		applies_to_ids?: Array<string>;
		/** Minimum cart amount for the coupon to apply. Sent in major currency units (for example `5` = SGD 5.00). Responses return it in minor units (cents), for example `500`. */
		minimum_cart_amount: number;
		/** When the coupon becomes valid, read in the business's timezone. Omit for no start date. */
		starts_at?: string | null;
		/** When the coupon expires, read in the business's timezone. Must be on or after `starts_at`. Omit for no end date. */
		ends_at?: string | null;
	};
	'customers.create': {
		/** The name of the customer */
		name?: string;
		/** The email of the customer */
		email: string;
		/** The phone number of the customer */
		phone_number: string;
		/** The country code of the phone number */
		phone_number_country_code?: string;
		/** The remark of the customer */
		remark?: string;
		/** The birth date of the customer */
		birth_date?: string;
		/** The gender of the customer */
		gender?: string;
		address?: {
			city: string;
			state: string;
			street: string;
			postal_code: string;
			country?: string;
		};
	};
	'customers.delete': {
		/** The Customer id */
		customer_id: string;
	};
	'customers.get': {
		/** The Customer id */
		customer_id: string;
	};
	'customers.list': {
		/** Number of customers per page. Must be one of 5, 10, 20, 25, 50 or 100. */
		per_page?: 5 | 10 | 20 | 25 | 50 | 100;
		/** This endpoint uses cursor pagination, not page numbers (a `page` parameter is ignored). Leave `cursor` empty for the first page. For the next page, pass the `meta.next_cursor` value from the previous response (or follow `links.next`). Keep the same `per_page`, and stop when `meta.next_cursor` is… */
		cursor?: string;
	};
	'customers.update': {
		/** The Customer id */
		customer_id: string;
		/** The name of the customer */
		name?: string;
		/** The email of the customer */
		email?: string;
		/** The phone number of the customer */
		phone_number?: string;
		/** The country code of the phone number */
		phone_number_country_code?: string;
		/** The remark of the customer */
		remark?: string;
		/** The birth date of the customer */
		birth_date?: string;
		/** The gender of the customer */
		gender?: string;
		address?: {
			city: string;
			state: string;
			street: string;
			postal_code: string;
			country?: string;
		};
	};
	'invoices.create': {
		customer?: {
			/** Customer's name. It's required field when customer id is not present. */
			name?: string;
			/** Customer's email. It's required field when customer id is not present. */
			email?: string;
			address?: {
				name?: HitPayJsonValue;
				city?: HitPayJsonValue;
				state?: HitPayJsonValue;
				postal_code?: HitPayJsonValue;
				country?: HitPayJsonValue;
			};
		};
		/** Customer id and it's required field if the customer's email and name are not present/ */
		customer_id?: string;
		/** The format(Y-m-d) is 2024-12-21 */
		invoice_date: string;
		/** Invoice Due Date, format Y-m-d. Example: 2024-12-21 */
		due_date?: string;
		/** auto_invoice_number */
		auto_invoice_number?: string;
		/** Invoice Number, required if auto_invoice_number set 0 */
		invoice_number?: string;
		/** Invoice currency */
		currency: string;
		/** The available payment methods support on your account and currency. */
		payment_methods?: Array<string>;
		/** Invoice amount, only required for payment by amount */
		amount: number;
		/** The subtotal field is required when payment by is amount. */
		subtotal?: number;
		/** Payment is by product or amount */
		payment_by: string;
		/** Tax id */
		tax_setting?: string;
		/** HitPay to send email receipts to the customer. Default value is 0 */
		send_email?: number;
		/** Optional URL value to which HitPay will send a POST request when there is a new charge or if there is an error charging the card */
		webhook?: string;
		/** Invoice Description */
		reference?: string;
		/** Invoice Footer */
		footer?: string;
		/** allow partial payment of invoice (0 or 1) */
		allow_partial_payments?: string;
		partial_payments?: Array<{
			/** It's required field if allow_partial_payments = 1 */
			amount?: number;
			/** It's required field if allow_partial_payments = 1 */
			due_date?: string;
		}>;
		products?: Array<{
			/** It's required field if payment_by = product */
			product_id: string;
			/** It's required field if payment_by = product */
			quantity?: string;
			/** It's required field if payment_by = product */
			variation_id?: string;
			/** It's required field if payment_by = product */
			discount?: string;
		}>;
		stackable_discounts?: Array<{
			/** Discount name. Max 255 chars */
			name: string;
			/** Discount value >= 0 */
			discount: string;
			/** Discount percentage must be between 0 and 1. */
			percentage_discount: string;
			/** The order of discount */
			order: string;
		}>;
		recipients?: Array<{
			/** The email address. The user can user either email or customer for recipients */
			email?: string;
			/** The customer id */
			customer_id?: string;
		}>;
	};
	'invoices.delete': {
		/** The invoice id belongs to business. */
		invoice_id: string;
	};
	'invoices.list': {
		customer_email?: string;
		/** Invoice status, options [draft, sent, pending, overdue, paid] */
		status?: string;
		reference?: string;
		/** Number of invoices per page. Must be one of 5, 10, 20, 25, 50, 100 or 1000. */
		per_page?: 5 | 10 | 20 | 25 | 50 | 100 | 1000;
		/** This endpoint uses cursor pagination, not page numbers (a `page` parameter is ignored). Leave `cursor` empty for the first page. For the next page, pass the `meta.next_cursor` value from the previous response (or follow `links.next`). Keep the same `per_page` and filters, and stop when… */
		cursor?: string;
	};
	'invoices.update': {
		/** The invoice id belongs to the business. */
		invoice_id: string;
		customer?: {
			/** Customer's name. It's required field when customer id is not present. */
			name?: string;
			/** Customer's email. It's required field when customer id is not present. */
			email?: string;
			address?: {
				name?: HitPayJsonValue;
				city?: HitPayJsonValue;
				state?: HitPayJsonValue;
				postal_code?: HitPayJsonValue;
				country?: HitPayJsonValue;
			};
		};
		/** Customer id and it's required field if the customer's email and name are not present/ */
		customer_id?: string;
		/** The format(Y-m-d) is 2024-12-21 */
		invoice_date: string;
		/** Invoice Due Date, format Y-m-d. Example: 2024-12-21 */
		due_date?: string;
		/** auto_invoice_number */
		auto_invoice_number?: string;
		/** Invoice Number, required if auto_invoice_number set 0 */
		invoice_number?: string;
		/** Invoice currency */
		currency: string;
		/** The available payment methods support on your account and currency. */
		payment_methods?: Array<string>;
		/** Invoice amount, only required for payment by amount */
		amount: number;
		/** The subtotal field is required when payment by is amount. */
		subtotal?: number;
		/** Payment is by product or amount */
		payment_by: string;
		/** Tax id */
		tax_setting?: string;
		/** HitPay to send email receipts to the customer. Default value is 0 */
		send_email?: number;
		/** Optional URL value to which HitPay will send a POST request when there is a new charge or if there is an error charging the card */
		webhook?: string;
		/** Invoice Description */
		reference?: string;
		/** Invoice Footer */
		footer?: string;
		/** allow partial payment of invoice (0 or 1) */
		allow_partial_payments?: string;
		partial_payments?: Array<{
			/** It's required field if allow_partial_payments = 1 */
			amount?: number;
			/** It's required field if allow_partial_payments = 1 */
			due_date?: string;
		}>;
		products?: Array<{
			/** It's required field if payment_by = product */
			product_id: string;
			/** It's required field if payment_by = product */
			quantity?: string;
			/** It's required field if payment_by = product */
			variation_id?: string;
			/** It's required field if payment_by = product */
			discount?: string;
		}>;
		stackable_discounts?: Array<{
			/** Discount name. Max 255 chars */
			name: string;
			/** Discount value >= 0 */
			discount: string;
			/** Discount percentage must be between 0 and 1. */
			percentage_discount: string;
			/** The order of discount */
			order: string;
		}>;
		recipients?: Array<{
			/** The email address. The user can user either email or customer for recipients */
			email?: string;
			/** The customer id */
			customer_id?: string;
		}>;
	};
	'locations.create': {
		/** Location name */
		name: string;
		/** Street address */
		street: string;
		/** City */
		city: string;
		/** State or region */
		state: string;
		/** Country code or name */
		country: string;
		/** Postal code */
		postal_code: string;
	};
	'locations.delete': {
		/** Location ID */
		location: string;
	};
	'locations.get': {
		/** Location ID */
		location: string;
	};
	'locations.list': {
		/** Page number from the pagination links. */
		page?: number;
		/** Filter by location name (space-separated keywords) or exact UUID */
		keywords?: string;
		/** Number of results per page */
		perPage?: number;
	};
	'locations.setActive': {
		/** Location ID */
		location: string;
		/** Set to `false` to deactivate, `true` to activate */
		active: boolean;
	};
	'locations.update': {
		/** Location ID */
		location: string;
		name: string;
		street: string;
		city: string;
		state: string;
		country: string;
		postal_code: string;
	};
	'notifications.list': Record<string, never>;
	'notifications.update': {
		'customer_receipt@email'?: boolean;
		'daily_collection@email'?: boolean;
		'daily_collection@push_notification'?: boolean;
		'daily_payout@email'?: boolean;
		'incoming_payment@email'?: boolean;
		'incoming_payment@push_notification'?: boolean;
		'new_order@email'?: boolean;
		'new_order@push_notification'?: boolean;
		'pending_order@email'?: boolean;
		'mall_gto_sync@email'?: boolean;
	};
	'orders.create': {
		/** The total amount of the order */
		amount: number;
		/** The currency of the order */
		currency: string;
		/** The remark of the order */
		remark: string;
		/** The location id of the order */
		location_id: string;
		/** The customer id of the order */
		customer_id: string;
		/** The customer pickup of the order */
		customer_pickup: boolean;
		/** The channel of the order */
		channel: string;
		/** The business user id of the order */
		business_user_id: string;
		/** The discount reason of the order */
		discount_reason: string;
		/** The discount amount of the order */
		discount_amount: number;
		/** The version of the order */
		version: string;
	};
	'orders.delete': {
		/** It's required field */
		order_id: string;
	};
	'orders.get': {
		/** It's required field */
		order_id: string;
	};
	'orders.list': {
		perPage?: number;
		/** Order version: 1.0 or 2.0. Return all orders as default */
		version?: '1.0' | '2.0';
		/** Search for fields: amount ,created_at ,order id, remark, customer_name */
		keywords?: string;
		/** The available status: completed, sent, draft, expired, canceled */
		'statuses[]'?: 'completed' | 'sent' | 'draft' | 'expired' | 'canceled';
		/** Example: 2023-04-18 */
		dateFrom?: string;
		/** Example: 2023-04-18 */
		dateTo?: string;
		/** If we want to show the product or charge detail=> add the value: products or charges. For both: products,charges */
		with?: string;
	};
	'orders.update': {
		/** It's required field */
		order_id: string;
		/** The total amount of the order */
		amount: number;
		/** The currency of the order */
		currency: string;
		/** The remark of the order */
		remark: string;
		/** The location id of the order */
		location_id: string;
		/** The customer id of the order */
		customer_id: string;
		/** The customer pickup of the order */
		customer_pickup: boolean;
		/** The channel of the order */
		channel: string;
		/** The business user id of the order */
		business_user_id: string;
		/** The discount reason of the order */
		discount_reason: string;
		/** The discount amount of the order */
		discount_amount: number;
		/** The version of the order */
		version: string;
	};
	'paymentAttempts.get': {
		/** The payment attempt id */
		payment_attempt_id: string;
	};
	'paymentRequests.create': {
		/** It's optional field. Amount related to the payment. Example: 2500. If we pass, it should be greater than 0.3 and less than 999999999.99 */
		amount?: number;
		/** It's required field. Currency related to the payment. */
		currency: string;
		/** They're available payment methods supported on your account.(Example: paynow_online , card, wechat, alipay, grabpay_direct, grabpay_paylater, shopee_pay ... etc.). If we don't pass, use the available methods */
		payment_methods?: Array<string>;
		/** Buyer’s email */
		email?: string;
		/** Buyer’s name */
		name?: string;
		/** Buyer’s phone number and should be in E.164 format. Example: +6591234567 */
		phone?: string;
		/** It's terminal id and it's required if payment method is wifi_card_reader */
		wifi_terminal_id?: string;
		/** It's active staff id from the dashboard */
		staff_id?: string;
		/** The active location belongs to business. Support both `location_id` and `business_location_id` for backward compatibility, but we recommend using `business_location_id` for future use. */
		location_id?: string;
		/** The active location belongs to business. */
		business_location_id?: string;
		/** Purpose of the Payment request. */
		purpose?: string;
		/** Arbitrary reference number that you can map to your internal reference number. This value cannot be edited by the customer */
		reference_number?: string;
		/** URL where we redirect the user after a payment. Query arguments reference (payment request id) and status are sent along */
		redirect_url?: string;
		/** If set to true, multiple payments can be paid on a payment request link. Default value is false */
		allow_repeated_payments?: 'true' | 'false';
		/** Time after which the payment link will be expired (time in SG with YYYY-MM-DD HH:mm:ss format). Applicable for repeated payments. */
		expiry_date?: string;
		/** E.g "30 mins" Other supported keys are "mins", "hours", "days" */
		expires_after?: string;
		/** It's "true" or "false". If set to true, an email receipt will be sent to the customer after the payment is completed. Default is false */
		send_email?: 'true' | 'false';
		/** It's "true" or "false". If set to "true", SMS will be sent to the customer after the payment is completed. Default is false */
		send_sms?: 'true' | 'false';
		address?: {
			line1: string;
			line2?: string;
			city: string;
			country: string;
			state: string;
			postal_code: string;
		};
		/** Only valid for paynow_online, qrph_netbank and shopee_pay if generate_qr was true */
		generate_qr?: boolean;
		/** Support the key-value. The value must be string type, and the max length of the value is 500 characters, up to 50 key-value. Example: {"car_model": "toyota", "car_color": "red"} */
		metadata?: Record<string, string>;
	};
	'paymentRequests.delete': {
		/** It's payment request id */
		request_id: string;
	};
	'paymentRequests.get': {
		/** It's required field */
		request_id: string;
	};
	'paymentRequests.list': {
		/** Page size */
		per_page?: number;
		/** Page number (not `page`) */
		current_page?: number;
		/** Partial match on email, id, or reference_number */
		search?: string;
		/** When set, returns only default payment links (channel = custom or link) */
		is_default?: boolean;
		/** Filter by metadata key/value (exact match); only the first key/value pair is used */
		metadata?: Record<string, string> | Array<string>;
	};
	'paymentRequests.update': {
		/** It's payment request id */
		request_id: string;
		/** It's required field. Amount related to the payment. */
		amount?: number;
		/** Currency related to the payment. */
		currency: string;
		/** Payment method type (paynow_online , card, wechat, alipay, grabpay_direct, grabpay_paylater, shopee_pay, zip, fpx). If we don't pass, use the available methods */
		payment_methods?: Array<string>;
		/** Buyer’s email */
		email?: string;
		/** Buyer’s name */
		name?: string;
		/** Buyer’s phone number */
		phone?: string;
		/** It's terminal id and it's required if payment method is wifi_card_reader */
		wifi_terminal_id?: string;
		/** It's active staff id from the dashboard */
		staff_id?: string;
		/** Purpose of the Payment request. */
		purpose?: string;
		/** Arbitrary reference number that you can map to your internal reference number. This value cannot be edited by the customer */
		reference_number?: string;
		/** URL where we redirect the user after a payment. Query arguments reference (payment request id) and status are sent along */
		redirect_url?: string;
		/** If set to true, multiple payments can be paid on a payment request link. Default value is false */
		allow_repeated_payments?: 'true' | 'false';
		/** Time after which the payment link will be expired(time in SG with YYYY-MM-DD HH:mm:ss format). Applicable for repeated payments. Default is Null */
		expiry_date?: string;
		/** E.g "30 mins" Other supported keys are "mins", "hours", "days" */
		expires_after?: string;
		/** It's "true" or "false". If set to true, an email receipt will be sent to the customer after the payment is completed. Default is false */
		send_email?: 'true' | 'false';
		/** It's "true" or "false". If set to "true", SMS will be sent to the customer after the payment is completed. Default is false */
		send_sms?: 'true' | 'false';
		address?: {
			line1: string;
			line2?: string;
			city: string;
			country: string;
			state: string;
			postal_code: string;
		};
		/** Only valid for payment methods: paynow_online, qrph_netbank and shopee_pay if generate_qr was true */
		generate_qr?: boolean;
	};
	'payouts.get': {
		/** Payout ID */
		payout_id: string;
	};
	'payouts.list': {
		/** Filter by the public payout status returned in the payload. */
		status?:
			| 'scheduled'
			| 'processing'
			| 'paid'
			| 'failed'
			| 'canceled'
			| 'pending';
		/** Include payouts created on or after this date (YYYY-MM-DD, business timezone). */
		created_at_from?: string;
		/** Include payouts created on or before this date (YYYY-MM-DD, business timezone). */
		created_at_to?: string;
		per_page?: number;
		/** The cursor parameter accepts a next_cursor value obtained from the previous response's meta object (meta.next_cursor). */
		cursor?: string;
	};
	'payouts.listCharges': {
		/** Payout ID */
		payout_id: string;
		per_page?: number;
		cursor?: string;
	};
	'payouts.mock': {
		/** Wallet currency to pay out. Defaults to the business home currency. */
		currency?: string;
	};
	'plans.create': {
		/** Plan name. It's required field */
		name: string;
		/** The description of subscription plan */
		description?: string;
		/** Billing frequency (weekly / monthly / yearly / custom). If cycle = custom then the user has to send the fields cycle_repeat and cycle_frequency */
		cycle: 'weekly' | 'monthly' | 'yearly' | 'custom';
		/** [This field is only applicable when cycle = custom] It's the frequency of the cycle [day / week / month / year] */
		cycle_frequency?: 'day' | 'week' | 'month' | 'year';
		/** [This field is only applicable when cycle = custom] It's the number of times the cycle will repeat. */
		cycle_repeat?: number;
		currency?: string;
		/** Min: Depend on the currency, Max: 999999.99. It's required field */
		amount: number;
		/** Arbitrary reference number that you can map to your internal reference number. This value cannot be edited by the customer */
		reference?: string;
		/** The redirected URL after the payment */
		redirect_url?: string;
		start_date_method?: 'sign_up_date' | 'customer_select_date' | 'fixed_date';
		/** it's required if start_date_method = fixed_date */
		fixed_date?: number;
		times_to_be_charged?: number;
	};
	'plans.delete': {
		/** The subscription id */
		plan_id: string;
	};
	'plans.get': {
		plan_id: string;
	};
	'plans.list': {
		/** The number of per page */
		per_page?: number;
		/** The page index */
		page?: number;
	};
	'plans.update': {
		plan_id: string;
		/** Plan name. It's required field */
		name: string;
		/** Min: Depend on the currency, Max: 999999.99. It's required field */
		amount: number;
		/** The description of subscription plan */
		description?: string;
		/** Billing frequency (weekly / monthly / yearly / custom / save_card). If cycle = custom then the user has to send the fields cycle_repeat and cycle_frequency */
		cycle: 'weekly' | 'monthly' | 'yearly' | 'custom' | 'save_card';
		/** [This field is only applicable when cycle = custom] It's the frequency of the cycle [day / week / month / year] */
		cycle_frequency?: 'day' | 'week' | 'month' | 'year';
		/** [This field is only applicable when cycle = custom] It's the number of times the cycle will repeat. */
		cycle_repeat?: number;
		currency?: string;
		/** Arbitrary reference number that you can map to your internal reference number. This value cannot be edited by the customer */
		reference?: string;
		/** The redirected URL after the payment */
		redirect_url?: string;
		start_date_method?: 'sign_up_date' | 'customer_select_date' | 'fixed_date';
		/** it's required if start_date_method = fixed_date */
		fixed_date?: number;
		times_to_be_charged?: number;
	};
	'productCategories.list': {
		perPage?: number;
		page?: number;
		/** Filter by active status */
		active?: boolean;
		/** The parent category id, to list all subcategories of a parent category */
		parent_id?: string;
		/** Filter by keywords, name */
		keywords?: string;
	};
	'products.create': {
		/** The name of the product */
		name: string;
		/** The description of the product */
		description?: string;
		/** The barcode of the product */
		barcode?: string;
		/** The headline of the product */
		headline?: string;
		/** The stock keeping unit of the product */
		stock_keeping_unit?: string;
		/** The quantity of the product */
		quantity?: number;
		/** The quantity alert level of the product. It is required when quantity alert level is present. */
		quantity_alert_level?: number;
		/** The currency of the product */
		currency?: string;
		/** The price of the product */
		price: number;
		/** The list of business product category ids of the product */
		category_ids?: Array<string>;
		channels?: Array<'online_store' | 'pos' | 'invoice'>;
		location_ids?: Array<string>;
		locations?: Array<{
			/** The location id of the product */
			id?: string;
			/** The manage inventory of the product */
			manage_inventory?: '1' | '0';
			/** The quantity of the product */
			quantity?: number;
			/** The quantity alert level of the product */
			quantity_alert_level?: number;
		}>;
		/** The open amount of the product */
		open_amount?: '1' | '0';
		/** The is manageable of the product */
		is_manageable?: '1' | '0';
		/** The is pinned of the product */
		is_pinned?: '1' | '0';
		/** Weight in gram */
		product_weight?: number;
		delivery_method_required?: boolean;
		variations?: Array<{
			image?: FileInput;
			price: number;
			quantity: number;
			quantity_alert_level: number;
			/** Weight in gram */
			product_variation_weight?: number | null;
			variation_value_1?: string;
			variation_value_2?: string | null;
			variation_value_3?: string | null;
		}>;
		image?: FileInput;
		publish?: '1' | '0';
	};
	'products.delete': {
		product_id: string;
	};
	'products.get': {
		product_id: string;
	};
	'products.list': {
		statuses?: Array<'draft' | 'published'>;
		categories?: Array<string>;
		source?: Array<'shopify' | 'wooCommerce'>;
		inventory?: Array<'in_stock' | 'out_of_stock'>;
		location_ids?: Array<string>;
		channels?: Array<'pos' | 'invoice' | 'online_store'>;
		keywords?: Array<string>;
		page?: number;
		per_page?: number;
	};
	'products.update': {
		product_id: string;
		/** The name of the product */
		name: string;
		/** The description of the product */
		description?: string;
		/** The headline of the product */
		headline?: string;
		/** The quantity of the product */
		quantity?: number;
		/** The quantity alert level of the product. It is required when quantity alert level is present. */
		quantity_alert_level?: number;
		/** The currency of the product */
		currency?: string;
		/** The price of the product */
		price: number;
		/** The list of business product category ids of the product */
		category_ids?: Array<string>;
		/** The is manageable of the product */
		is_manageable?: '1' | '0';
		/** The is pinned of the product */
		is_pinned?: '1' | '0';
		/** Weight in gram */
		product_weight?: number | null;
		delivery_method_required?: boolean | null;
		existing_variation?: Array<{
			id: string;
			image?: FileInput;
			price: number;
			quantity: number;
			quantity_alert_level: number;
			/** Weight in gram */
			product_variation_weight?: number | null;
			variation_value_1?: string;
			variation_value_2?: string | null;
			variation_value_3?: string | null;
		}>;
		images?: Array<{
			image?: FileInput;
		}>;
		publish?: '1' | '0';
		_method?: string;
	};
	'readers.cancel': {
		/** The reader id */
		reader_id: string;
	};
	'readers.list': {
		/** The number of items in page. */
		limit?: number;
		page?: number;
	};
	'refunds.create': {
		/** Unique key, up to 255 bytes, that makes a retry safe. A repeat of the same request with the same key within 24 hours returns the first response instead of refunding again. */
		idempotencyKey?: string;
		/** The remaining amount to be refunded. */
		amount: number;
		/** Payment ID for the successful payment request */
		payment_id: string;
		/** The webhook URL */
		webhook?: string;
		send_email?: 'true' | 'false';
		email?: string;
	};
	'refunds.get': {
		/** The refund id */
		refund_id: string;
	};
	'remitters.create': {
		entity_type: 'individual' | 'company';
		full_name: string;
		id_number?: string;
		id_type?: 'national_id' | 'passport' | 'driving_license';
		date_of_birth: string;
		place_of_birth?: string;
		nationality: string;
		contact_number: string;
		email?: string;
		address: {
			street_address: string;
			city: string;
			state: string;
			postal_code: string;
			country: string;
		};
		/** It's required if entity_type is company. */
		company_name?: string;
	};
	'remitters.delete': {
		/** Remitter id */
		remitter_id: string;
	};
	'remitters.get': {
		/** Remitter id */
		remitter_id: string;
	};
	'remitters.list': {
		/** Page number from the pagination links. */
		page?: number;
		per_page?: number;
	};
	'staff.get': {
		staff_id: string;
	};
	'staff.list': Record<string, never>;
	'staticQr.create': {
		/** Static QR name */
		name: string;
		/** The payment provider method that the static QR will use. The available methods: `paynow_online`, `upi_qr`, `qrph_netbank` */
		payment_provider_method: 'paynow_online' | 'upi_qr' | 'qrph_netbank';
		/** The device id that the static QR will use. */
		device_id?: string;
		/** The active location id that the static QR will use. */
		location_id?: string;
		/** The amount for static QR. */
		amount?: number;
		/** The currency for static QR. It's required field if the amount is present. */
		currency?: string;
	};
	'staticQr.delete': {
		/** The Static QR id */
		static_qr_id: string;
	};
	'staticQr.get': {
		/** Static QR id */
		static_qr_id: string;
	};
	'staticQr.list': Record<string, never>;
	'staticQr.update': {
		/** The static QR id */
		static_qr_id: string;
		/** Static QR name */
		name?: string;
		/** The active location id that the static QR will use. */
		location_id?: string;
		/** The amount for static QR. */
		amount?: number;
		/** The currency for static QR. It's required field if the amount is present. */
		currency?: string;
	};
	'subscriptions.chargeSavedMethod': {
		/** id value from the create recurring billing API */
		recurring_billing_id: string;
		/** Amount to charge the card. Minimum value: it depends on the currency */
		amount: number;
		/** The currency */
		currency: string;
	};
	'subscriptions.create': {
		/** Subscription plan id created from Create a Subscription Plan API. If you would like to create a subscription without a plan, plan_id should be null */
		plan_id?: string;
		/** Only set the value “true” if you wish to save the card and charge the customer later on. More details in “Save Card” section */
		save_card?: 'true' | 'false';
		/** It's new field that will replace save_card field in the future. Only set the value “true” if you wish to save the payment method and charge the customer later on. More details in “Save Payment Method” section */
		save_payment_method?: 'true' | 'false';
		/** It's an optional field and only applicable when save_payment_method is true. By default, the start_date_method is null. Options are sign_up_date or no_initial_charge */
		start_date_method?: 'sign_up_date' | 'no_initial_charge';
		/** It's is required when save card = true or plan_id = null. By default, the name from the subscription plan will be used. */
		name?: string;
		/** Required when save_card = true and plan_id = null for cards. By default, the amount from the subscription plan will be used. Optional when payment_methods contains only APMs (zalopay, shopee_pay, grabpay_direct, touch_n_go) and save_payment_method is true. Min: It depends on the currency, Max:… */
		amount?: number;
		/** It's is required when plan_id = null. By default, the cycle from the subscription plan will be used. Billing frequency (weekly / monthly / yearly / custom) */
		cycle?: 'weekly' | 'monthly' | 'yearly' | 'custom';
		/** It is required field when cycle is custom. New cycle will only be affective at the end of the current cycle */
		cycle_repeat?: number;
		/** It is required field when the cycle is custom. For cycle = custom, set the frequency for cycle repeat field options [day, week, month, year] */
		cycle_frequency?: 'day' | 'week' | 'month' | 'year';
		/** Customer's email. */
		customer_email: string;
		/** Customer's name. */
		customer_name?: string;
		/** Required when save_card is not true. Billing start date (YYYY-MM-DD) in SGT. Must be today or a future date. */
		start_date?: string;
		/** URL where HitPay redirects the user after the users enters the card details and the subscription is active. Query arguments reference (subscription id) and status are sent along */
		redirect_url?: string;
		reference?: string;
		/** The active Payment methods to be used for the subscription: card, giro, shopee_pay, gcash. gcash supports fixed billing cycles only. */
		payment_methods?: Array<'card' | 'giro' | 'shopee_pay' | 'gcash'>;
		/** HitPay to send email receipts to the customer. Default value is false */
		send_email?: 'true' | 'false';
		/** It's time to be charged. Default value is 1 */
		times_to_be_charged?: number;
	};
	'subscriptions.delete': {
		recurring_billing_id: string;
	};
	'subscriptions.get': {
		recurring_billing_id: string;
	};
	'subscriptions.list': {
		/** Customer Email */
		customer_email?: string;
		/** Reference number */
		reference?: string;
		/** Recurring Plan ID */
		business_recurring_plans_id?: string;
		/** Recurring billing status, options [active, scheduled, retrying, inactive, canceled] */
		status?: 'active' | 'scheduled' | 'retrying' | 'inactive' | 'canceled';
	};
	'subscriptions.update': {
		/** id value from the create recurring billing API */
		recurring_billing_id: string;
		/** The plan ID, if plan_id is not null it will update [cycle, cycle_repeat, cycle_frequency and amount] with the values from Subscription plan. if plan_id is null you can update each field individually. When save_card is true, you disallow to set plan_id */
		plan_id?: string;
		/** Plan name */
		name?: string;
		/** The description of subscription plan */
		description?: string;
		/** The active Payment methods to be used for the subscription: card, giro, shopee_pay, gcash. gcash supports fixed billing cycles only. */
		payment_methods?: Array<'card' | 'giro' | 'shopee_pay' | 'gcash'>;
		/** Billing frequency (weekly / monthly / yearly / custom) */
		cycle?: 'weekly' | 'monthly' | 'yearly' | 'custom';
		/** It is required field when cycle is custom. New cycle will only be affective at the end of the current cycle */
		cycle_repeat?: number;
		/** It is required field when the cycle is custom. For cycle = custom, set the frequency for cycle repeat field options [day, week, month, year] */
		cycle_frequency?: 'day' | 'week' | 'month' | 'year';
		/** Only set the value “true” if you wish to save the card and charge the customer later on. More details in “Save Card” section */
		save_card?: 'true' | 'false';
		/** It's new field that will replace save_card field in the future. Only set the value “true” if you wish to save the payment method and charge the customer later on. More details in “Save Payment Method” section */
		save_payment_method?: 'true' | 'false';
		/** It's an optional field and only applicable when save_payment_method is true. By default, the start_date_method is null. Options are sign_up_date or no_initial_charge */
		start_date_method?: 'sign_up_date' | 'no_initial_charge';
		/** Customer's email. */
		customer_email?: string;
		/** Customer's name. */
		customer_name?: string;
		/** The start date must be a date after or equal to today and Billing start date (YYYY-MM-DD) in SGT, only possible to change start date for recurring billing ID with status = scheduled or active */
		start_date?: string;
		/** URL where HitPay redirects the user after the users enters the card details and the subscription is active. Query arguments reference (subscription id) and status are sent along */
		redirect_url?: string;
		/** Arbitrary reference number that you can map to your internal reference number. This value cannot be edited by the customer */
		reference?: string;
		/** New amount, customer will be charged the new amount on the next cycle. Min: It depends on the currency, Max 999999.99 */
		amount?: number;
		/** Send the email */
		send_email?: 'true' | 'false';
	};
	'transfers.create': {
		/** The beneficiary information. Only required if 'beneficiary_id' is not set. The payload depends on the country and payment method. Please refer `Create Beneficiary` for addtional fields */
		beneficiary?: {
			/** The country code */
			country?: 'sg' | 'bd' | 'ph' | 'vn' | 'au';
			/** The currency code */
			currency?: 'sgd' | 'bdt' | 'php' | 'vnd' | 'aud';
			/** The transfer method */
			transfer_method?: string;
			/** The transfer type */
			transfer_type?: 'local';
			/** The Holder Type */
			holder_type?: 'individual';
			/** The Holder Name */
			holder_name?: string;
			/** It's bank swift code. To obtain a list of supported SWIFT codes, call `Get the API schema` API with the following parameters: `country: sg`, currency: `sgd`,transfer_method: `bank_transfer`, transfer_type: `local` and holder_type: `individual`. */
			bank_swift_code?: string;
			/** The account number */
			account_number?: string;
			/** Nickname */
			nickname?: string;
			/** Remark */
			remark?: string;
			is_favourite?: boolean;
			/** Email address */
			email?: string;
			bank_id?: string;
			/** Bank Rounting Number */
			bank_routing_number?: string;
			/** District */
			district?: string;
			address?: {
				street: string;
				postcode: string;
				city: string;
			};
		};
		/** The Beneficiary id. Only required if 'beneficiary' is not set. */
		beneficiary_id?: string;
		/** It is beneficiary bank account currency. */
		source_currency?: string;
		/** The amount to be transferred. Only required if 'payment_amount' is not set. */
		source_amount?: number;
		/** The amount to be transferred. Only required if `source_amount` is not set. */
		payment_amount?: number;
		/** The remitter id. Only pass either `remitter` or `remitter_id`. */
		remitter_id?: string;
		/** The remitter information. Only pass either `remitter` or `remitter_id`. */
		remitter?: {
			entity_type?: 'individual' | 'company';
			full_name?: string;
			id_number?: string;
			id_type?: 'passport' | 'national_id' | 'driving_license';
			date_of_birth?: string;
			place_of_birth?: string;
			/** 2 letter code, lowercase */
			nationality?: string;
			contact_number?: string;
			email?: string;
			address?: {
				street_address?: string;
				city: string;
				state: string;
				postal_code?: string;
				/** 2 letter code, lowercase */
				country?: string;
			};
			/** Only required if entity_type is company */
			company_name?: string;
		};
		/** Transfer note for internal use only */
		remark?: string;
		/** The reference for the transfer */
		reference?: string;
	};
	'transfers.estimate': {
		/** The Beneficiary id */
		beneficiary_id: string;
		/** The supported currency. */
		source_currency: string;
		/** The amount to be transferred. Only required if 'payment_amount' is not set. */
		source_amount?: number;
		/** The amount to be transferred. Only required if 'source_amount' is not set. */
		payment_amount?: number;
	};
	'transfers.get': {
		/** The Beneficiary id */
		transfer_id: string;
	};
	'transfers.list': {
		/** The next_cursor value from the previous response metadata. */
		cursor?: string;
		/** The Beneficiary id */
		beneficiary_id?: string;
		/** The keywords to search by ID, beneficiary name and remark */
		keywords?: string;
		/** The status of the transfer */
		status?: 'scheduled' | 'processing' | 'paid' | 'failed' | 'canceled';
		per_page?: number;
	};
	'vendors.addPaymentMethod': {
		/** The vendor ID. */
		vendor: string;
		/** Unique key, up to 255 bytes, that makes a retry safe. A repeat of the same request with the same key within 24 hours returns the first response instead of creating another one. */
		idempotencyKey?: string;
		country: string;
		currency: string;
		transfer_method: string;
		transfer_type?: string;
		holder_type: 'individual' | 'company';
		holder_name: string;
		account_number?: string;
		bank_swift_code?: string;
	} & { [key: string]: HitPayJsonValue | undefined };
	'vendors.create': {
		/** Unique key, up to 255 bytes, that makes a retry safe. A repeat of the same request with the same key within 24 hours returns the first response instead of creating another one. */
		idempotencyKey?: string;
		name: string;
		tax_id?: string | null;
		email?: string | null;
		phone?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		note?: string | null;
	};
	'vendors.get': {
		/** The vendor ID. */
		vendor: string;
	};
	'vendors.getPaymentMethodSchema': {
		country?: string;
		currency?: string;
		transfer_method?: string;
		transfer_type?: string;
		holder_type?: 'individual' | 'company';
	};
	'vendors.list': {
		/** Matches the vendor name, email or tax ID. */
		keywords?: string;
		/** Filter by vendor status. */
		status?: 'all' | 'active' | 'archived' | 'draft';
		/** Number of vendors per page. Must be one of 5, 10, 20, 25, 50 or 100. */
		per_page?: 5 | 10 | 20 | 25 | 50 | 100;
		/** This endpoint uses cursor pagination, not page numbers (a `page` parameter is ignored). Leave `cursor` empty for the first page. For the next page, pass the `meta.next_cursor` value from the previous response (or follow `links.next`). Keep the same `per_page`, and stop when `meta.next_cursor` is… */
		cursor?: string | null;
	};
	'vendors.listPaymentMethods': {
		/** The vendor ID. */
		vendor: string;
	};
	'vendors.removePaymentMethod': {
		/** The vendor ID. */
		vendor: string;
		/** The payment method ID. */
		payment_method: string;
	};
	'vendors.update': {
		/** The vendor ID. */
		vendor: string;
		name?: string;
		tax_id?: string | null;
		email?: string | null;
		phone?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		note?: string | null;
		status?: 'active' | 'archived';
	};
	'virtualAccounts.create': {
		/** Two-letter lowercase ISO 3166-1 code of the country the account is held in. See the table above. */
		bank_country: string;
		/** Optional. Pins the location to one payment method, e.g. `dbs_va`. Rejected with 400 if that method does not serve `bank_country`. */
		payment_provider_method?: string;
		/** Optional. The currency to receive, e.g. `sgd`. Only needed when more than one provider serves `bank_country` for the business. */
		currency?: string;
	};
	'virtualAccounts.get': {
		/** The virtual account ID */
		virtual_account_id: string;
	};
	'virtualAccounts.list': {
		/** Cursor for pagination */
		cursor?: string | null;
		/** Number of results per page */
		per_page?: 5 | 10 | 20 | 25 | 50 | 100;
		/** Only return virtual accounts held in this bank country (two-letter lowercase ISO 3166-1 code, e.g. `sg`) */
		bank_country?: string;
		/** Only return open or closed virtual accounts. A closed account is one that has been closed; this is separate from the `status` field in the response, which is the provisioning status. Omit to return both. */
		status?: 'open' | 'closed';
	};
	'webhookSubscriptions.create': {
		/** The name of the webhook event. */
		name: string;
		/** The URL of the webhook, must be a valid URL with `https` protocol */
		url: string;
		/** The event types that the webhook will listen to. The available events: charge.created, charge.updated, payout.created, payout.failed, order.created, order.updated, invoice.created, transfer.created, transfer.updated */
		event_types: Array<
			| 'charge.created'
			| 'charge.updated'
			| 'payout.created'
			| 'payout.failed'
			| 'order.created'
			| 'order.updated'
			| 'invoice.created'
			| 'invoice.updated'
			| 'transfer.created'
			| 'transfer.updated'
		>;
	};
	'webhookSubscriptions.delete': {
		/** The Webhook Event id */
		webhook_event_id: string;
	};
	'webhookSubscriptions.get': {
		/** The Webhook Event id */
		webhook_event_id: string;
	};
	'webhookSubscriptions.list': Record<string, never>;
	'webhookSubscriptions.update': {
		/** The Webhook Event id */
		webhook_event_id: string;
		/** The name of the webhook event. It is a required field. */
		name?: string;
		/** The URL of the webhook, must be a valid URL with `https` protocol. This is the URL that the webhook will send the event data to. It is a required field. */
		url?: string;
		/** The event types that the webhook will listen to. It is a required field. */
		event_types?: Array<
			| 'charge.created'
			| 'charge.updated'
			| 'payout.created'
			| 'payout.failed'
			| 'order.created'
			| 'order.updated'
			| 'invoice.created'
			| 'invoice.updated'
			| 'transfer.created'
			| 'transfer.updated'
			| 'transfer.scheduled'
			| 'transfer.processing'
			| 'transfer.paid'
			| 'transfer.failed'
			| 'transfer.canceled'
		>;
	};
};

type HitPayDocumentedOutputs = {
	'account.getStatus': {
		bank_account_status?: string | null;
		verification?: {
			overall_status?: string | null;
			owner_verification?: string | null;
			business_verification?: string | null;
		} | null;
		payment_providers?: Record<string, HitPayJsonValue> | null;
	};
	'balances.emailTransactionsExport': {
		success?: boolean | null;
	};
	'balances.list': Array<{
		currency?: string | null;
		wallets?: {
			available?: number | null;
			deposit?: number | null;
			pending?: number | null;
			reserve?: number | null;
		} | null;
	}>;
	'balances.listTransactions': {
		data?: Array<{
			datetime?: string | null;
			description?: string | null;
			charge_id?: string | null;
			order_id?: string | null;
			payout_id?: string | null;
			transfer_id?: string | null;
			debit?: number | null;
			credit?: number | null;
			currency?: string | null;
		}> | null;
		meta?: {
			per_page?: string | null;
			next_cursor?: string | null;
			prev_cursor?: HitPayJsonValue | null;
		} | null;
	};
	'beneficiaries.create': HitPayJsonValue;
	'beneficiaries.delete': {
		/** HitPay accepted the call; it answered with no body. */
		success: true;
	};
	'beneficiaries.get': {
		id?: string | null;
		status?: string | null;
		country?: string | null;
		currency?: string | null;
		transfer_method?: string | null;
		transfer_type?: string | null;
		nickname?: string | null;
		remark?: string | null;
		holder_name?: string | null;
		holder_type?: string | null;
		bank_branch_code?: string | null;
		account_number?: string | null;
		bank_name?: string | null;
		bank_id?: string | null;
		email?: string | null;
		bank_swift_code?: string | null;
		is_favourite?: boolean | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
		deleted_at?: string | null;
	};
	'beneficiaries.getSchema': HitPayJsonValue;
	'beneficiaries.list': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			country?: string | null;
			currency?: string | null;
			transfer_method?: string | null;
			transfer_type?: string | null;
			nickname?: string | null;
			remark?: string | null;
			holder_name?: string | null;
			holder_type?: string | null;
			bank_branch_code?: string | null;
			account_number?: string | null;
			bank_name?: string | null;
			bank_id?: string | null;
			email?: string | null;
			bank_swift_code?: string | null;
			is_favourite?: boolean | null;
			created_by?: {
				id?: string | null;
				display_name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'beneficiaries.update': {
		id?: string | null;
		status?: string | null;
		country?: string | null;
		currency?: string | null;
		transfer_method?: string | null;
		transfer_type?: string | null;
		nickname?: string | null;
		remark?: string | null;
		holder_name?: string | null;
		holder_type?: string | null;
		bank_branch_code?: string | null;
		account_number?: string | null;
		bank_name?: string | null;
		bank_id?: string | null;
		email?: string | null;
		bank_swift_code?: string | null;
		is_favourite?: boolean | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
		deleted_at?: string | null;
	};
	'billFiles.upload': HitPayPublicBillFile;
	'bills.cancel': HitPayPublicBill;
	'bills.create': HitPayPublicBill;
	'bills.get': HitPayPublicBill;
	'bills.list': {
		data?: Array<HitPayPublicBill> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: string | null;
		} | null;
	};
	'bills.update': HitPayPublicBill;
	'charges.get': {
		id?: string | null;
		currency?: string | null;
		home_currency?: string | null;
		exchange_rate?: string | null;
		amount?: number | null;
		amount_without_fees?: number | null;
		refunded_amount?: number | null;
		fixed_fee?: number | null;
		discount_fee?: number | null;
		discount_fee_rate?: number | null;
		remark?: string | null;
		status?: string | null;
		payment_method?: {
			code?: string | null;
			display_logo?: {
				sm?: string | null;
				md?: string | null;
				lg?: string | null;
				svg?: string | null;
				svg_square?: string | null;
				png_square?: string | null;
				method?: string | null;
				iconName?: string | null;
				displayName?: string | null;
			} | null;
			provider_reference?: string | null;
			type?: string | null;
			name?: string | null;
			method_logo?: {
				sm?: string | null;
				md?: string | null;
				lg?: string | null;
				svg?: string | null;
				svg_square?: string | null;
				png_square?: string | null;
				method?: string | null;
				iconName?: string | null;
				displayName?: string | null;
			} | null;
			data?: {
				brand?: string | null;
				last4?: string | null;
				country_code?: string | null;
				country?: string | null;
				/** 3D Secure result of an online card payment. A payment that did not go through 3D Secure returns the object with `status: not_performed`. `null` for card-present payments and for payment providers that do not report a result. */
				three_d_secure?: {
					/** * `successful` - the issuer authenticated the cardholder * `attempted` - the issuer acknowledged the attempt without authenticating the cardholder * `exempted` - the issuer granted an exemption from authentication * `failed` - authentication failed or could not be completed * `not_performed` -… */
					status?: string | null;
					/** How the issuer authenticated the cardholder */
					authentication_flow?: string | null;
					/** 3D Secure protocol version */
					version?: string | null;
					/** Electronic Commerce Indicator returned by the card network */
					eci?: string | null;
				} | null;
			} | null;
		} | null;
		customer_id?: string | null;
		customer?: {
			name?: string | null;
			email?: string | null;
			phone_number?: string | null;
		} | null;
		payment_request_id?: string | null;
		webhook_status?: boolean | null;
		order_reference_number?: string | null;
		target_id?: string | null;
		target_type?: string | null;
		executor?: string | null;
		location?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
		} | null;
		channel?: string | null;
		admin_fee?: boolean | null;
		refunds?: Array<Record<string, HitPayJsonValue>> | null;
		webhook_logs?: Array<Record<string, HitPayJsonValue>> | null;
		terminal_id?: string | null;
		closed_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'charges.list': {
		data?: Array<{
			id?: string | null;
			currency?: string | null;
			home_currency?: string | null;
			exchange_rate?: string | null;
			amount?: number | null;
			fixed_fee?: number | null;
			discount_fee?: number | null;
			discount_fee_rate?: number | null;
			remark?: HitPayJsonValue | null;
			status?: string | null;
			payment_method?: {
				name?: string | null;
				display_logo?: {
					sm?: string | null;
					md?: string | null;
					lg?: string | null;
					svg?: string | null;
					svg_square?: string | null;
					png_square?: string | null;
					method?: string | null;
					iconName?: string | null;
					displayName?: string | null;
				} | null;
				method_logo?: {
					sm?: string | null;
					md?: string | null;
					lg?: string | null;
					svg?: string | null;
					svg_square?: string | null;
					png_square?: string | null;
					method?: string | null;
					iconName?: string | null;
					displayName?: string | null;
				} | null;
				data?: {
					brand?: string | null;
					last4?: string | null;
					country_code?: string | null;
					country?: string | null;
				} | null;
			} | null;
			customer_id?: string | null;
			customer?: {
				name?: string | null;
				email?: string | null;
				phone_number?: HitPayJsonValue | null;
			} | null;
			payment_request_id?: HitPayJsonValue | null;
			webhook_status?: boolean | null;
			order_reference_number?: string | null;
			executor?: {
				id?: string | null;
				display_name?: string | null;
				email?: string | null;
			} | null;
			location?: {
				id?: string | null;
				name?: string | null;
				address?: string | null;
			} | null;
			channel?: string | null;
			admin_fee?: boolean | null;
			closed_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: HitPayJsonValue | null;
		} | null;
	};
	'charges.listPaymentAttempts': {
		data?: Array<HitPayPaymentAttempt> | null;
	};
	'charges.listSucceededForExport': {
		data?: Array<{
			id?: string | null;
			quantity?: number | null;
			status?: string | null;
			buyer_name?: string | null;
			buyer_phone?: string | null;
			buyer_email?: string | null;
			currency?: string | null;
			amount?: number | null;
			refunded_amount?: number | null;
			payment_type?: string | null;
			payment_method?: string | null;
			fees?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'charges.printReceipt':
		| HitPayJsonValue
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'coupons.create': HitPayCoupon;
	'coupons.delete': {
		/** HitPay accepted the call; it answered with no body. */
		success: true;
	};
	'coupons.get': HitPayCoupon;
	'coupons.list': {
		data?: Array<HitPayCouponListItem> | null;
		links?: Record<string, HitPayJsonValue> | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'coupons.update': HitPayCoupon;
	'coupons.updateFields': HitPayCoupon;
	'customers.create': {
		id?: string | null;
		name?: string | null;
		birth_date?: string | null;
		email?: string | null;
		phone_number?: string | null;
		address?: {
			city?: string | null;
			state?: string | null;
			street?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		gender?: string | null;
		remark?: string | null;
		phone_number_country_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customers.delete':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'customers.get': {
		id?: string | null;
		name?: string | null;
		birth_date?: string | null;
		email?: string | null;
		phone_number?: string | null;
		address?: {
			city?: string | null;
			state?: string | null;
			street?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		gender?: string | null;
		remark?: string | null;
		phone_number_country_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customers.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			birth_date?: string | null;
			gender?: string | null;
			email?: string | null;
			phone_number?: string | null;
			address?: {
				city?: string | null;
				state?: string | null;
				street?: string | null;
				postal_code?: string | null;
				country?: string | null;
			} | null;
			remark?: string | null;
			phone_number_country_code?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: HitPayJsonValue | null;
		} | null;
	};
	'customers.update': {
		id?: string | null;
		name?: string | null;
		birth_date?: string | null;
		email?: string | null;
		phone_number?: string | null;
		address?: {
			city?: string | null;
			state?: string | null;
			street?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		gender?: string | null;
		remark?: string | null;
		phone_number_country_code?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'invoices.create': Record<string, HitPayJsonValue>;
	'invoices.delete':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'invoices.list': {
		/** Invoices on this page. */
		data?: Array<{
			id?: string | null;
			invoice_number?: string | null;
			reference?: string | null;
			email?: string | null;
			currency?: string | null;
			amount?: number | null;
			invoice_date?: string | null;
			due_date?: string | null;
			invoice_link?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: string | null;
			/** URL of the next page, or null on the last page. */
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			/** Pass this as `cursor` to get the next page. `null` when there are no more invoices. */
			next_cursor?: string | null;
			prev_cursor?: string | null;
		} | null;
	};
	'invoices.update': Record<string, HitPayJsonValue>;
	'locations.create': {
		/** Location ID */
		id?: string | null;
		/** Business that owns this location */
		business_id?: string | null;
		/** Name of the location */
		name?: string | null;
		/** Street address */
		street?: string | null;
		/** City */
		city?: string | null;
		/** State or region */
		state?: string | null;
		/** Country code or name */
		country?: string | null;
		/** Postal code */
		postal_code?: string | null;
		/** Whether the location is active */
		active?: boolean | null;
		/** Pickup configurations linked to this location (empty when not loaded) */
		pickups?: Array<Record<string, HitPayJsonValue>> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'locations.delete': {
		/** HitPay accepted the call; it answered with no body. */
		success: true;
	};
	'locations.get': {
		/** Location ID */
		id?: string | null;
		/** Business that owns this location */
		business_id?: string | null;
		/** Name of the location */
		name?: string | null;
		/** Street address */
		street?: string | null;
		/** City */
		city?: string | null;
		/** State or region */
		state?: string | null;
		/** Country code or name */
		country?: string | null;
		/** Postal code */
		postal_code?: string | null;
		/** Whether the location is active */
		active?: boolean | null;
		/** Pickup configurations linked to this location (empty when not loaded) */
		pickups?: Array<Record<string, HitPayJsonValue>> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'locations.list': {
		data?: Array<{
			/** Location ID */
			id?: string | null;
			/** Business that owns this location */
			business_id?: string | null;
			/** Name of the location */
			name?: string | null;
			/** Street address */
			street?: string | null;
			/** City */
			city?: string | null;
			/** State or region */
			state?: string | null;
			/** Country code or name */
			country?: string | null;
			/** Postal code */
			postal_code?: string | null;
			/** Whether the location is active */
			active?: boolean | null;
			/** Pickup configurations linked to this location (empty when not loaded) */
			pickups?: Array<Record<string, HitPayJsonValue>> | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		/** pagination links according to current page and per_page value */
		links?: {
			/** the url of the first page according to current base url */
			first?: string | null;
			/** the url of the last page according to current `per_page` value */
			last?: string | null;
			/** the url of the previous page of the current `page`, NULL if not exists */
			prev?: string | null;
			/** the url of the next page of the current `page`, NULL if not exists */
			next?: string | null;
		} | null;
		/** meta values for listing operations */
		meta?: {
			/** the current page number */
			current_page?: number | null;
			/** the number of items for show for the current listing response */
			per_page?: number | null;
			/** the index that current listing page starts */
			from?: number | null;
			/** the index that current listing page ends */
			to?: number | null;
			/** the total of items found that match current listing filter */
			total?: number | null;
			/** the number that represents the last page of the listing according to the current `per_page` and filter */
			last_page?: number | null;
			/** the base listing url that doesn't contain params */
			path?: string | null;
			/** the array of pagination link */
			links?: Array<{
				/** the url of the paginated link */
				url?: string | null;
				/** label for this link */
				label?: string | null;
				/** is the current link the active page or not */
				active?: boolean | null;
			}> | null;
		} | null;
	};
	'locations.setActive': {
		/** Location ID */
		id?: string | null;
		/** Business that owns this location */
		business_id?: string | null;
		/** Name of the location */
		name?: string | null;
		/** Street address */
		street?: string | null;
		/** City */
		city?: string | null;
		/** State or region */
		state?: string | null;
		/** Country code or name */
		country?: string | null;
		/** Postal code */
		postal_code?: string | null;
		/** Whether the location is active */
		active?: boolean | null;
		/** Pickup configurations linked to this location (empty when not loaded) */
		pickups?: Array<Record<string, HitPayJsonValue>> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'locations.update': {
		/** Location ID */
		id?: string | null;
		/** Business that owns this location */
		business_id?: string | null;
		/** Name of the location */
		name?: string | null;
		/** Street address */
		street?: string | null;
		/** City */
		city?: string | null;
		/** State or region */
		state?: string | null;
		/** Country code or name */
		country?: string | null;
		/** Postal code */
		postal_code?: string | null;
		/** Whether the location is active */
		active?: boolean | null;
		/** Pickup configurations linked to this location (empty when not loaded) */
		pickups?: Array<Record<string, HitPayJsonValue>> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'notifications.list': Array<{
		event?: string | null;
		channel?: string | null;
	}>;
	'notifications.update': Array<{
		event?: string | null;
		channel?: string | null;
	}>;
	'orders.create': {
		id?: string | null;
		order_display_number?: number | null;
		business_id?: string | null;
		channel?: string | null;
		version?: string | null;
		customer_id?: null;
		business_customer_id?: null;
		customer?: null;
		customer_pickup?: boolean | null;
		currency?: string | null;
		order_discount_name?: null;
		status?: string | null;
		remark?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		closed_at?: null;
		location_id?: null;
		location?: null;
		business_user_id?: string | null;
		slot_date?: null;
		slot_time?: null;
		messages?: null;
		products?: Array<HitPayJsonValue> | null;
		charges?: Array<HitPayJsonValue> | null;
		line_items?: Array<HitPayJsonValue> | null;
		order_form?: {
			membership_id?: {
				type?: string | null;
				title?: string | null;
				deleted?: boolean | null;
				include?: boolean | null;
				required?: boolean | null;
			} | null;
		} | null;
		order_form_response?: Array<HitPayJsonValue> | null;
		coupon?: null;
		payment_status?: null;
		fulfilment_status?: string | null;
		line_items_total?: number | null;
		order_discount_amount?: number | null;
		line_item_discount_amount?: number | null;
		line_item_tax_amount?: number | null;
		additional_discount_amount?: number | null;
		total_discount_amount?: number | null;
		line_item_price?: number | null;
		shipping_amount?: number | null;
		total_coupon_amount?: number | null;
		amount?: number | null;
		subtotal?: number | null;
	};
	'orders.delete':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'orders.get': {
		id?: string | null;
		order_display_number?: number | null;
		business_id?: string | null;
		channel?: string | null;
		version?: string | null;
		customer_id?: null;
		business_customer_id?: null;
		customer?: null;
		customer_pickup?: boolean | null;
		currency?: string | null;
		order_discount_name?: null;
		status?: string | null;
		remark?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		closed_at?: null;
		location_id?: null;
		location?: null;
		business_user_id?: string | null;
		slot_date?: null;
		slot_time?: null;
		messages?: null;
		products?: Array<HitPayJsonValue> | null;
		charges?: Array<HitPayJsonValue> | null;
		line_items?: Array<HitPayJsonValue> | null;
		order_form?: {
			membership_id?: {
				type?: string | null;
				title?: string | null;
				deleted?: boolean | null;
				include?: boolean | null;
				required?: boolean | null;
			} | null;
		} | null;
		order_form_response?: Array<HitPayJsonValue> | null;
		coupon?: null;
		payment_status?: null;
		fulfilment_status?: string | null;
		line_items_total?: number | null;
		order_discount_amount?: number | null;
		line_item_discount_amount?: number | null;
		line_item_tax_amount?: number | null;
		additional_discount_amount?: number | null;
		total_discount_amount?: number | null;
		line_item_price?: number | null;
		shipping_amount?: number | null;
		total_coupon_amount?: number | null;
		amount?: number | null;
		subtotal?: number | null;
	};
	'orders.list': {
		id?: string | null;
		order_display_number?: number | null;
		business_id?: string | null;
		channel?: string | null;
		version?: string | null;
		customer_id?: null;
		business_customer_id?: null;
		customer?: null;
		customer_pickup?: boolean | null;
		currency?: string | null;
		order_discount_name?: null;
		status?: string | null;
		remark?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		closed_at?: null;
		location_id?: null;
		location?: null;
		business_user_id?: string | null;
		slot_date?: null;
		slot_time?: null;
		messages?: null;
		products?: Array<HitPayJsonValue> | null;
		charges?: Array<HitPayJsonValue> | null;
		line_items?: Array<HitPayJsonValue> | null;
		order_form?: {
			membership_id?: {
				type?: string | null;
				title?: string | null;
				deleted?: boolean | null;
				include?: boolean | null;
				required?: boolean | null;
			} | null;
		} | null;
		order_form_response?: Array<HitPayJsonValue> | null;
		coupon?: null;
		payment_status?: null;
		fulfilment_status?: string | null;
		line_items_total?: number | null;
		order_discount_amount?: number | null;
		line_item_discount_amount?: number | null;
		line_item_tax_amount?: number | null;
		additional_discount_amount?: number | null;
		total_discount_amount?: number | null;
		line_item_price?: number | null;
		shipping_amount?: number | null;
		total_coupon_amount?: number | null;
		amount?: number | null;
		subtotal?: number | null;
	};
	'orders.update': {
		id?: string | null;
		order_display_number?: number | null;
		business_id?: string | null;
		channel?: string | null;
		version?: string | null;
		customer_id?: null;
		business_customer_id?: null;
		customer?: null;
		customer_pickup?: boolean | null;
		currency?: string | null;
		order_discount_name?: null;
		status?: string | null;
		remark?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		closed_at?: null;
		location_id?: null;
		location?: null;
		business_user_id?: string | null;
		slot_date?: null;
		slot_time?: null;
		messages?: null;
		products?: Array<HitPayJsonValue> | null;
		charges?: Array<HitPayJsonValue> | null;
		line_items?: Array<HitPayJsonValue> | null;
		order_form?: {
			membership_id?: {
				type?: string | null;
				title?: string | null;
				deleted?: boolean | null;
				include?: boolean | null;
				required?: boolean | null;
			} | null;
		} | null;
		order_form_response?: Array<HitPayJsonValue> | null;
		coupon?: null;
		payment_status?: null;
		fulfilment_status?: string | null;
		line_items_total?: number | null;
		order_discount_amount?: number | null;
		line_item_discount_amount?: number | null;
		line_item_tax_amount?: number | null;
		additional_discount_amount?: number | null;
		total_discount_amount?: number | null;
		line_item_price?: number | null;
		shipping_amount?: number | null;
		total_coupon_amount?: number | null;
		amount?: number | null;
		subtotal?: number | null;
	};
	'paymentAttempts.get': {
		data?: HitPayPaymentAttempt | null;
	};
	'paymentRequests.create': {
		id?: string | null;
		name?: string | null;
		email?: string | null;
		phone?: string | null;
		amount?: string | null;
		currency?: string | null;
		status?: string | null;
		purpose?: string | null;
		reference_number?: string | null;
		payment_methods?: Array<string> | null;
		url?: string | null;
		redirect_url?: string | null;
		webhook?: string | null;
		send_sms?: boolean | null;
		send_email?: boolean | null;
		sms_status?: string | null;
		email_status?: string | null;
		allow_repeated_payments?: boolean | null;
		expiry_date?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		staff_id?: string | null;
		business_location_id?: string | null;
		metadata?: {
			key?: string | null;
		} | null;
	};
	'paymentRequests.delete': {
		success?: boolean | null;
	};
	'paymentRequests.get': {
		id?: string | null;
		name?: string | null;
		email?: string | null;
		phone?: string | null;
		amount?: string | null;
		currency?: string | null;
		/** The status of the payment request. The value can be pending, completed, failed, expired, canceled or inactive. `pending`: Default when a payment request is created: open for payment. `failed`: Payment did not complete successfully. `completed`: Payment succeeded, the request is treated as… */
		status?: string | null;
		purpose?: string | null;
		reference_number?: string | null;
		payment_methods?: Array<string> | null;
		url?: string | null;
		redirect_url?: string | null;
		webhook?: string | null;
		send_sms?: boolean | null;
		send_email?: boolean | null;
		sms_status?: string | null;
		email_status?: string | null;
		allow_repeated_payments?: boolean | null;
		expiry_date?: string | null;
		address?: {
			city?: string | null;
			line1?: string | null;
			line2?: string | null;
			state?: string | null;
			country?: string | null;
			postal_code?: string | null;
		} | null;
		line_items?: Array<{
			id?: string | null;
			sku?: string | null;
			url?: string | null;
			name?: string | null;
			price?: number | null;
			category?: string | null;
			quantity?: number | null;
			description?: string | null;
		}> | null;
		created_at?: string | null;
		updated_at?: string | null;
		payments?: Array<{
			id?: string | null;
			quantity?: number | null;
			status?: string | null;
			buyer_name?: string | null;
			buyer_phone?: string | null;
			buyer_email?: string | null;
			currency?: string | null;
			amount?: string | null;
			refunded_amount?: string | null;
			payment_type?: string | null;
			fees?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'paymentRequests.list': Record<string, HitPayJsonValue>;
	'paymentRequests.update': Record<string, HitPayJsonValue>;
	'payouts.get': HitPayPayout;
	'payouts.list': {
		data?: Array<HitPayPayout> | null;
		meta?: {
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: string | null;
		} | null;
	};
	'payouts.listCharges': Record<string, HitPayJsonValue>;
	'payouts.mock': HitPayPayout;
	'plans.create': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		cycle?: string | null;
		cycle_repeat?: HitPayJsonValue | null;
		cycle_frequency?: HitPayJsonValue | null;
		currency?: string | null;
		amount?: number | null;
		reference?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'plans.delete':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'plans.get': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		cycle?: string | null;
		cycle_repeat?: HitPayJsonValue | null;
		cycle_frequency?: HitPayJsonValue | null;
		currency?: string | null;
		amount?: number | null;
		reference?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'plans.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			cycle?: string | null;
			cycle_repeat?: number | null;
			cycle_frequency?: string | null;
			currency?: string | null;
			price?: number | null;
			amount?: number | null;
			reference?: HitPayJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: HitPayJsonValue | null;
			next?: HitPayJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: HitPayJsonValue | null;
				label?: string | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'plans.update': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		cycle?: string | null;
		cycle_repeat?: HitPayJsonValue | null;
		cycle_frequency?: HitPayJsonValue | null;
		currency?: string | null;
		amount?: number | null;
		reference?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'productCategories.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			is_active?: boolean | null;
			order?: number | null;
			children?: Array<Record<string, HitPayJsonValue>> | null;
			is_parent?: boolean | null;
			image?: {
				id?: string | null;
				caption?: string | null;
				alt_text?: string | null;
				group?: string | null;
				order?: number | null;
				extension?: string | null;
				status?: string | null;
				disk?: string | null;
				url?: string | null;
				other_dimensions?: Array<{
					size?: string | null;
					path?: string | null;
				}> | null;
				urls?: {
					icon?: string | null;
					large?: string | null;
					small?: string | null;
					medium?: string | null;
					thumbnail?: string | null;
				} | null;
			} | null;
			emoji?: string | null;
			pos_color?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: string | null;
			next?: string | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'products.create': {
		id?: string | null;
		business_id?: string | null;
		category_id?: Array<string> | null;
		name?: string | null;
		headline?: string | null;
		description?: string | null;
		currency?: string | null;
		price?: number | null;
		price_display?: string | null;
		price_stored?: number | null;
		tax_id?: string | null;
		is_manageable?: number | null;
		is_pinned?: boolean | null;
		status?: string | null;
		/** Weight in gram */
		product_weight?: number | null;
		delivery_method_required?: boolean | null;
		has_variations?: boolean | null;
		is_shopify?: boolean | null;
		product_url?: string | null;
		variations_count?: number | null;
		variations?: Array<{
			id?: string | null;
			stock_keeping_unit?: string | null;
			description?: string | null;
			weight?: string | null;
			length?: string | null;
			width?: string | null;
			depth?: string | null;
			price?: number | null;
			price_display?: string | null;
			price_stored?: number | null;
			quantity?: number | null;
			quantity_alert_level?: number | null;
			variation_value_1?: string | null;
			/** Weight in gram */
			product_variation_weight?: number | null;
			variation_value_2?: string | null;
			variation_value_3?: string | null;
		}> | null;
		variation_key_1?: string | null;
		variation_key_2?: string | null;
		variation_key_3?: string | null;
		images?: Array<{
			id?: string | null;
			caption?: string | null;
			url?: string | null;
			other_dimensions?: Array<{
				size?: string | null;
				path?: string | null;
			}> | null;
		}> | null;
		is_published?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
	};
	'products.delete':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'products.get': {
		id?: string | null;
		business_id?: string | null;
		category_id?: Array<string> | null;
		name?: string | null;
		headline?: string | null;
		description?: string | null;
		currency?: string | null;
		price?: number | null;
		price_display?: string | null;
		price_stored?: number | null;
		tax_id?: string | null;
		is_manageable?: number | null;
		is_pinned?: boolean | null;
		status?: string | null;
		/** Weight in gram */
		product_weight?: number | null;
		delivery_method_required?: boolean | null;
		has_variations?: boolean | null;
		is_shopify?: boolean | null;
		product_url?: string | null;
		variations_count?: number | null;
		variations?: Array<{
			id?: string | null;
			stock_keeping_unit?: string | null;
			description?: string | null;
			weight?: string | null;
			length?: string | null;
			width?: string | null;
			depth?: string | null;
			price?: number | null;
			price_display?: string | null;
			price_stored?: number | null;
			quantity?: number | null;
			quantity_alert_level?: number | null;
			/** Weight in gram */
			product_variation_weight?: number | null;
			variation_value_1?: string | null;
			variation_value_2?: string | null;
			variation_value_3?: string | null;
		}> | null;
		variation_key_1?: string | null;
		variation_key_2?: string | null;
		variation_key_3?: string | null;
		images?: Array<{
			id?: string | null;
			caption?: string | null;
			url?: string | null;
			other_dimensions?: Array<{
				size?: string | null;
				path?: string | null;
			}> | null;
		}> | null;
		is_published?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
	};
	'products.list': {
		data?: Array<{
			id?: string | null;
			business_id?: string | null;
			category_id?: Array<string> | null;
			name?: string | null;
			headline?: string | null;
			description?: string | null;
			currency?: string | null;
			price?: number | null;
			price_display?: string | null;
			price_stored?: number | null;
			tax_id?: string | null;
			is_manageable?: number | null;
			is_pinned?: boolean | null;
			status?: string | null;
			/** Weight in gram */
			product_weight?: number | null;
			delivery_method_required?: boolean | null;
			has_variations?: boolean | null;
			is_shopify?: boolean | null;
			product_url?: string | null;
			variations_count?: number | null;
			variations?: Array<{
				id?: string | null;
				stock_keeping_unit?: string | null;
				description?: string | null;
				weight?: string | null;
				length?: string | null;
				width?: string | null;
				depth?: string | null;
				price?: number | null;
				price_display?: string | null;
				price_stored?: number | null;
				quantity?: number | null;
				quantity_alert_level?: number | null;
				/** Weight in gram */
				product_variation_weight?: number | null;
				variation_value_1?: string | null;
				variation_value_2?: string | null;
				variation_value_3?: string | null;
			}> | null;
			variation_key_1?: string | null;
			variation_key_2?: string | null;
			variation_key_3?: string | null;
			images?: Array<{
				id?: string | null;
				caption?: string | null;
				url?: string | null;
				other_dimensions?: Array<{
					size?: string | null;
					path?: string | null;
				}> | null;
			}> | null;
			is_published?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			starts_at?: string | null;
			ends_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: string | null;
			next?: string | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'products.update': {
		id?: string | null;
		business_id?: string | null;
		category_id?: Array<string> | null;
		name?: string | null;
		headline?: string | null;
		description?: string | null;
		currency?: string | null;
		price?: number | null;
		price_display?: string | null;
		price_stored?: number | null;
		tax_id?: string | null;
		is_manageable?: number | null;
		is_pinned?: boolean | null;
		status?: string | null;
		has_variations?: boolean | null;
		is_shopify?: boolean | null;
		product_url?: string | null;
		variations_count?: number | null;
		variations?: Array<{
			id?: string | null;
			stock_keeping_unit?: string | null;
			description?: string | null;
			weight?: string | null;
			length?: string | null;
			width?: string | null;
			depth?: string | null;
			price?: number | null;
			price_display?: string | null;
			price_stored?: number | null;
			quantity?: number | null;
			quantity_alert_level?: number | null;
			variation_value_1?: string | null;
			variation_value_2?: string | null;
			variation_value_3?: string | null;
		}> | null;
		variation_key_1?: string | null;
		variation_key_2?: string | null;
		variation_key_3?: string | null;
		images?: Array<{
			id?: string | null;
			caption?: string | null;
			url?: string | null;
			other_dimensions?: Array<{
				size?: string | null;
				path?: string | null;
			}> | null;
		}> | null;
		is_published?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		starts_at?: string | null;
		ends_at?: string | null;
	};
	'readers.cancel':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'readers.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			device_type?: string | null;
			details?: {
				title?: string | null;
				image?: string | null;
			} | null;
			data?: {
				id?: string | null;
				serial_number?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: HitPayJsonValue | null;
			next?: HitPayJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'refunds.create': {
		id?: string | null;
		refunded_by?: string | null;
		payment_id?: string | null;
		amount_refunded?: number | null;
		total_amount?: number | null;
		currency?: string | null;
		status?: string | null;
		payment_method?: string | null;
		provider_fee?: number | null;
		provider_fee_currency?: string | null;
		refunded_at?: string | null;
		created_at?: string | null;
	};
	'refunds.get': {
		id?: string | null;
		refunded_by?: string | null;
		payment_id?: string | null;
		amount_refunded?: number | null;
		total_amount?: number | null;
		currency?: string | null;
		status?: string | null;
		payment_method?: string | null;
		provider_fee?: number | null;
		provider_fee_currency?: string | null;
		refunded_at?: string | null;
		created_at?: string | null;
	};
	'remitters.create': {
		id?: string | null;
		status?: string | null;
		entity_type?: string | null;
		full_name?: string | null;
		id_number?: string | null;
		id_type?: string | null;
		date_of_birth?: string | null;
		place_of_birth?: string | null;
		nationality?: string | null;
		contact_number?: string | null;
		email?: string | null;
		address?: {
			street_address?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		company_name?: string | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'remitters.delete':
		| HitPayJsonValue
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'remitters.get': {
		id?: string | null;
		status?: string | null;
		entity_type?: string | null;
		full_name?: string | null;
		id_number?: string | null;
		id_type?: string | null;
		date_of_birth?: string | null;
		place_of_birth?: string | null;
		nationality?: string | null;
		contact_number?: string | null;
		email?: string | null;
		address?: {
			street_address?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		company_name?: string | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'remitters.list': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			entity_type?: string | null;
			full_name?: string | null;
			email?: string | null;
			address?: {
				city?: string | null;
				state?: string | null;
				country?: string | null;
				postal_code?: string | null;
				street_address?: string | null;
			} | null;
			id_type?: string | null;
			id_number?: string | null;
			nationality?: string | null;
			company_name?: string | null;
			date_of_birth?: string | null;
			contact_number?: string | null;
			place_of_birth?: string | null;
			created_by?: {
				id?: string | null;
				display_name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: HitPayJsonValue | null;
			next?: HitPayJsonValue | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			links?: Array<{
				url?: string | null;
				label?: string | null;
				active?: boolean | null;
			}> | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'staff.get': {
		id?: string | null;
		name?: string | null;
		role?: {
			id?: string | null;
			title?: string | null;
		} | null;
		email?: string | null;
		invited_at?: string | null;
		locations?: Array<HitPayJsonValue> | null;
	};
	'staff.list': Array<{
		id?: string | null;
		name?: string | null;
		role?: {
			id?: string | null;
			title?: string | null;
		} | null;
	}>;
	'staticQr.create': {
		id?: string | null;
		name?: string | null;
		reference?: string | null;
		payment_provider?: string | null;
		payment_provider_method?: string | null;
		amount?: number | null;
		currency?: string | null;
		payment_provider_method_logos?: Array<{
			sm?: string | null;
			md?: string | null;
			lg?: string | null;
			svg?: string | null;
			svg_square?: string | null;
			png_square?: string | null;
			method?: string | null;
			iconName?: string | null;
			displayName?: string | null;
		}> | null;
		payment_provider_method_main_logo?: {
			sm?: string | null;
			md?: string | null;
			lg?: string | null;
			svg?: string | null;
			svg_square?: string | null;
			png_square?: string | null;
			method?: string | null;
			iconName?: string | null;
			displayName?: string | null;
		} | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		location_id?: string | null;
		location?: {
			name?: string | null;
			address?: string | null;
		} | null;
		device_id?: HitPayJsonValue | null;
		device?: HitPayJsonValue | null;
		qr_value?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'staticQr.delete': {
		message?: string | null;
	};
	'staticQr.get': {
		id?: string | null;
		name?: string | null;
		reference?: string | null;
		payment_provider?: string | null;
		payment_provider_method?: string | null;
		amount?: number | null;
		currency?: string | null;
		payment_provider_method_logos?: Array<{
			sm?: string | null;
			md?: string | null;
			lg?: string | null;
			svg?: string | null;
			svg_square?: string | null;
			png_square?: string | null;
			method?: string | null;
			iconName?: string | null;
			displayName?: string | null;
		}> | null;
		payment_provider_method_main_logo?: {
			sm?: string | null;
			md?: string | null;
			lg?: string | null;
			svg?: string | null;
			svg_square?: string | null;
			png_square?: string | null;
			method?: string | null;
			iconName?: string | null;
			displayName?: string | null;
		} | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		location_id?: string | null;
		location?: {
			name?: string | null;
			address?: string | null;
		} | null;
		device_id?: HitPayJsonValue | null;
		device?: HitPayJsonValue | null;
		qr_value?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'staticQr.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			reference?: string | null;
			payment_provider?: string | null;
			payment_provider_method?: string | null;
			amount?: number | null;
			currency?: string | null;
			payment_provider_method_logos?: Array<{
				sm?: string | null;
				md?: string | null;
				lg?: string | null;
				svg?: string | null;
				svg_square?: string | null;
				png_square?: string | null;
				method?: string | null;
				iconName?: string | null;
				displayName?: string | null;
			}> | null;
			payment_provider_method_main_logo?: {
				sm?: string | null;
				md?: string | null;
				lg?: string | null;
				svg?: string | null;
				svg_square?: string | null;
				png_square?: string | null;
				method?: string | null;
				iconName?: string | null;
				displayName?: string | null;
			} | null;
			created_by?: {
				id?: string | null;
				display_name?: string | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
			location_id?: string | null;
			location?: {
				name?: string | null;
				address?: string | null;
			} | null;
			device_id?: string | null;
			device?: {
				label?: string | null;
			} | null;
			qr_value?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: HitPayJsonValue | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: HitPayJsonValue | null;
			prev_cursor?: HitPayJsonValue | null;
		} | null;
	};
	'staticQr.update': {
		id?: string | null;
		name?: string | null;
		reference?: string | null;
		payment_provider?: string | null;
		payment_provider_method?: string | null;
		amount?: number | null;
		currency?: string | null;
		payment_provider_method_logos?: Array<{
			sm?: string | null;
			md?: string | null;
			lg?: string | null;
			svg?: string | null;
			svg_square?: string | null;
			png_square?: string | null;
			method?: string | null;
			iconName?: string | null;
			displayName?: string | null;
		}> | null;
		payment_provider_method_main_logo?: {
			sm?: string | null;
			md?: string | null;
			lg?: string | null;
			svg?: string | null;
			svg_square?: string | null;
			png_square?: string | null;
			method?: string | null;
			iconName?: string | null;
			displayName?: string | null;
		} | null;
		created_by?: {
			id?: string | null;
			display_name?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		} | null;
		location_id?: string | null;
		location?: {
			name?: string | null;
			address?: string | null;
		} | null;
		device_id?: HitPayJsonValue | null;
		device?: HitPayJsonValue | null;
		qr_value?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'subscriptions.chargeSavedMethod': {
		payment_id?: string | null;
		recurring_billing_id?: string | null;
		amount?: number | null;
		currency?: string | null;
		status?: string | null;
	};
	'subscriptions.create': Record<string, HitPayJsonValue>;
	'subscriptions.delete': {
		id?: string | null;
		business_recurring_plans_id?: string | null;
		customer_name?: string | null;
		customer_email?: string | null;
		name?: string | null;
		description?: string | null;
		reference?: string | null;
		cycle?: string | null;
		cycle_repeat?: HitPayJsonValue | null;
		cycle_frequency?: HitPayJsonValue | null;
		currency?: string | null;
		amount?: number | null;
		times_to_be_charged?: number | null;
		times_charged?: number | null;
		status?: string | null;
		send_email?: boolean | null;
		save_card?: number | null;
		redirect_url?: string | null;
		payment_methods?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
		expires_at?: string | null;
		url?: string | null;
	};
	'subscriptions.get': {
		id?: string | null;
		business_recurring_plans_id?: HitPayJsonValue | null;
		customer_name?: string | null;
		customer_email?: string | null;
		customer_phone_number?: HitPayJsonValue | null;
		customer_phone_number_country_code?: HitPayJsonValue | null;
		name?: string | null;
		description?: string | null;
		reference?: string | null;
		cycle?: string | null;
		cycle_repeat?: HitPayJsonValue | null;
		cycle_frequency?: HitPayJsonValue | null;
		currency?: string | null;
		price?: number | null;
		amount?: number | null;
		times_to_be_charged?: HitPayJsonValue | null;
		times_charged?: HitPayJsonValue | null;
		status?: string | null;
		send_email?: number | null;
		save_card?: number | null;
		redirect_url?: string | null;
		payment_methods?: Array<string> | null;
		payment_provider_charge_method?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		pause_from?: HitPayJsonValue | null;
		pause_until?: HitPayJsonValue | null;
		expires_at?: HitPayJsonValue | null;
		url?: string | null;
		total_charge?: number | null;
		payment_method?: {
			card?: {
				brand?: string | null;
				last4?: string | null;
			} | null;
		} | null;
	};
	'subscriptions.list': Record<string, HitPayJsonValue>;
	'subscriptions.update': {
		id?: string | null;
		business_recurring_plans_id?: string | null;
		customer_name?: string | null;
		customer_email?: string | null;
		name?: string | null;
		description?: string | null;
		reference?: string | null;
		cycle?: string | null;
		cycle_repeat?: HitPayJsonValue | null;
		cycle_frequency?: HitPayJsonValue | null;
		currency?: string | null;
		amount?: number | null;
		times_to_be_charged?: number | null;
		times_charged?: number | null;
		status?: string | null;
		send_email?: number | null;
		save_card?: number | null;
		redirect_url?: string | null;
		payment_methods?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
		expires_at?: HitPayJsonValue | null;
		url?: string | null;
	};
	'transfers.create': {
		id?: string | null;
		beneficiary?: {
			id?: string | null;
			status?: string | null;
			country?: string | null;
			currency?: string | null;
			transfer_method?: string | null;
			holder_name?: string | null;
			holder_type?: string | null;
			account_number?: string | null;
			bank_name?: string | null;
			bank_id?: string | null;
			email?: string | null;
			bank_routing_number?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		payment_currency?: string | null;
		payment_amount?: number | null;
		source_currency?: string | null;
		source_amount?: number | null;
		exchange_rate?: string | null;
		fee?: {
			amount?: number | null;
			currency?: string | null;
			paid_by?: string | null;
		} | null;
		status?: string | null;
		created_at?: string | null;
	};
	'transfers.estimate': {
		source_amount?: number | null;
		source_amount_fees?: number | null;
		source_currency?: string | null;
		exchange_rate?: string | null;
		fx_pair?: string | null;
		payment_amount?: number | null;
		payment_amount_fees?: number | null;
		fee_payer?: string | null;
		fee_currency?: string | null;
	};
	'transfers.get': {
		id?: string | null;
		beneficiary?: {
			id?: string | null;
			status?: string | null;
			country?: string | null;
			currency?: string | null;
			transfer_method?: string | null;
			transfer_type?: string | null;
			nickname?: string | null;
			remark?: string | null;
			holder_name?: string | null;
			holder_type?: string | null;
			bank_branch_code?: string | null;
			account_number?: string | null;
			bank_name?: string | null;
			bank_id?: string | null;
			email?: string | null;
			is_favourite?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted_at?: string | null;
		} | null;
		payment_currency?: string | null;
		payment_amount?: number | null;
		source_currency?: string | null;
		source_amount?: number | null;
		exchange_rate?: string | null;
		fee?: {
			amount?: number | null;
			currency?: string | null;
			paid_by?: string | null;
		} | null;
		discount_fee_rate?: number | null;
		fixed_fee?: number | null;
		discount_fee?: number | null;
		remark?: string | null;
		status?: string | null;
		attachment?: string | null;
		created_by?: Record<string, HitPayJsonValue> | null;
		approved_by?: Record<string, HitPayJsonValue> | null;
		rejected_by?: Record<string, HitPayJsonValue> | null;
		created_at?: string | null;
	};
	'transfers.list': {
		data?: Array<{
			id?: string | null;
			beneficiary?: {
				id?: string | null;
				status?: string | null;
				country?: string | null;
				currency?: string | null;
				transfer_method?: string | null;
				transfer_type?: string | null;
				nickname?: string | null;
				remark?: string | null;
				holder_name?: string | null;
				holder_type?: string | null;
				bank_branch_code?: string | null;
				bank_routing_number?: string | null;
				account_number?: string | null;
				bank_name?: string | null;
				bank_id?: string | null;
				email?: string | null;
				is_favourite?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				deleted_at?: HitPayJsonValue | null;
			} | null;
			payment_currency?: string | null;
			payment_amount?: number | null;
			source_currency?: string | null;
			source_amount?: number | null;
			exchange_rate?: string | null;
			fee?: {
				paid_by?: string | null;
				amount?: number | null;
				currency?: string | null;
			} | null;
			discount_fee_rate?: number | null;
			fixed_fee?: number | null;
			discount_fee?: number | null;
			remark?: string | null;
			status?: string | null;
			attachment?: string | null;
			created_at?: string | null;
		}> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: HitPayJsonValue | null;
		} | null;
	};
	'vendors.addPaymentMethod': HitPayPublicVendorPaymentMethod;
	'vendors.create': HitPayPublicVendor;
	'vendors.get': HitPayPublicVendor;
	'vendors.getPaymentMethodSchema': {
		data?: Array<Record<string, HitPayJsonValue>> | null;
	};
	'vendors.list': {
		data?: Array<HitPayPublicVendor> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: string | null;
		} | null;
	};
	'vendors.listPaymentMethods': {
		data?: Array<HitPayPublicVendorPaymentMethod> | null;
		links?: {
			first?: HitPayJsonValue | null;
			last?: HitPayJsonValue | null;
			prev?: HitPayJsonValue | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: string | null;
		} | null;
	};
	'vendors.removePaymentMethod': {
		/** HitPay accepted the call; it answered with no body. */
		success: true;
	};
	'vendors.update': HitPayPublicVendor;
	'virtualAccounts.create': {
		/** Virtual account ID */
		id?: string | null;
		/** Display name of the virtual account */
		name?: string | null;
		/** Virtual account reference issued by the bank. For DBS Singapore this is the 7-digit VA number that forms the tail of `account_number`. */
		reference?: string | null;
		/** Provisioning status of the virtual account: `pending`, `success`, or `rejected`. `pending` means the bank has acknowledged the request but has not activated the account yet. */
		status?: string | null;
		/** Two-letter lowercase ISO 3166-1 country code of the business the virtual account belongs to */
		country?: string | null;
		/** Uppercase currency codes that can be received into this virtual account */
		supported_currencies?: Array<string> | null;
		/** Account holder name, i.e. the registered name of the business */
		holder_name?: string | null;
		/** Full account number to transfer funds to. For DBS Singapore this is the VA prefix and corporate code prepended to `reference`. */
		account_number?: string | null;
		/** Name of the bank holding the virtual account */
		bank_name?: string | null;
		/** SWIFT/BIC code of the bank. `null` for providers that settle without one, such as Philippine accounts on InstaPay and PESONet. */
		bank_swift_code?: string | null;
		/** Two-letter lowercase ISO 3166-1 country code of the country the bank account is held in. Can differ from `country`, e.g. a Singapore business can hold an account in `gb`. */
		bank_country?: string | null;
		/** Bank details for paying into the account. `type` names the account identifier that applies (`local`, `iban`, `sort_code` or `bsb`) and the other keys depend on it. `null` while the bank is still issuing the account. */
		bank_attributes?: {
			type?: string | null;
			account_number?: string | null;
			bank_name?: string | null;
			bank_address?: string | null;
			swift_code?: string | null;
			iban?: string | null;
			sort_code?: string | null;
			bsb?: string | null;
			bic?: string | null;
			transfer_types?: Array<string> | null;
		} | null;
		/** Transfer rails the virtual account can receive funds over */
		transfer_types?: Array<string> | null;
		/** ISO 8601 timestamp of when the virtual account was created */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the virtual account was last updated */
		updated_at?: string | null;
	};
	'virtualAccounts.get': {
		/** Virtual account ID */
		id?: string | null;
		/** Display name of the virtual account */
		name?: string | null;
		/** Virtual account reference issued by the bank. For DBS Singapore this is the 7-digit VA number that forms the tail of `account_number`. */
		reference?: string | null;
		/** Provisioning status of the virtual account: `pending`, `success`, or `rejected`. `pending` means the bank has acknowledged the request but has not activated the account yet. */
		status?: string | null;
		/** Two-letter lowercase ISO 3166-1 country code of the business the virtual account belongs to */
		country?: string | null;
		/** Uppercase currency codes that can be received into this virtual account */
		supported_currencies?: Array<string> | null;
		/** Account holder name, i.e. the registered name of the business */
		holder_name?: string | null;
		/** Full account number to transfer funds to. For DBS Singapore this is the VA prefix and corporate code prepended to `reference`. */
		account_number?: string | null;
		/** Name of the bank holding the virtual account */
		bank_name?: string | null;
		/** SWIFT/BIC code of the bank. `null` for providers that settle without one, such as Philippine accounts on InstaPay and PESONet. */
		bank_swift_code?: string | null;
		/** Two-letter lowercase ISO 3166-1 country code of the country the bank account is held in. Can differ from `country`, e.g. a Singapore business can hold an account in `gb`. */
		bank_country?: string | null;
		/** Bank details for paying into the account. `type` names the account identifier that applies (`local`, `iban`, `sort_code` or `bsb`) and the other keys depend on it. `null` while the bank is still issuing the account. */
		bank_attributes?: {
			type?: string | null;
			account_number?: string | null;
			bank_name?: string | null;
			bank_address?: string | null;
			swift_code?: string | null;
			iban?: string | null;
			sort_code?: string | null;
			bsb?: string | null;
			bic?: string | null;
			transfer_types?: Array<string> | null;
		} | null;
		/** Transfer rails the virtual account can receive funds over */
		transfer_types?: Array<string> | null;
		/** ISO 8601 timestamp of when the virtual account was created */
		created_at?: string | null;
		/** ISO 8601 timestamp of when the virtual account was last updated */
		updated_at?: string | null;
	};
	'virtualAccounts.list': {
		data?: Array<{
			/** Virtual account ID */
			id?: string | null;
			/** Display name of the virtual account */
			name?: string | null;
			/** Virtual account reference issued by the bank. For DBS Singapore this is the 7-digit VA number that forms the tail of `account_number`. */
			reference?: string | null;
			/** Provisioning status of the virtual account: `pending`, `success`, or `rejected`. `pending` means the bank has acknowledged the request but has not activated the account yet. */
			status?: string | null;
			/** Two-letter lowercase ISO 3166-1 country code of the business the virtual account belongs to */
			country?: string | null;
			/** Uppercase currency codes that can be received into this virtual account */
			supported_currencies?: Array<string> | null;
			/** Account holder name, i.e. the registered name of the business */
			holder_name?: string | null;
			/** Full account number to transfer funds to. For DBS Singapore this is the VA prefix and corporate code prepended to `reference`. */
			account_number?: string | null;
			/** Name of the bank holding the virtual account */
			bank_name?: string | null;
			/** SWIFT/BIC code of the bank. `null` for providers that settle without one, such as Philippine accounts on InstaPay and PESONet. */
			bank_swift_code?: string | null;
			/** Two-letter lowercase ISO 3166-1 country code of the country the bank account is held in. Can differ from `country`, e.g. a Singapore business can hold an account in `gb`. */
			bank_country?: string | null;
			/** Bank details for paying into the account. `type` names the account identifier that applies (`local`, `iban`, `sort_code` or `bsb`) and the other keys depend on it. `null` while the bank is still issuing the account. */
			bank_attributes?: {
				type?: string | null;
				account_number?: string | null;
				bank_name?: string | null;
				bank_address?: string | null;
				swift_code?: string | null;
				iban?: string | null;
				sort_code?: string | null;
				bsb?: string | null;
				bic?: string | null;
				transfer_types?: Array<string> | null;
			} | null;
			/** Transfer rails the virtual account can receive funds over */
			transfer_types?: Array<string> | null;
			/** ISO 8601 timestamp of when the virtual account was created */
			created_at?: string | null;
			/** ISO 8601 timestamp of when the virtual account was last updated */
			updated_at?: string | null;
		}> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: string | null;
			next?: string | null;
		} | null;
		meta?: {
			path?: string | null;
			per_page?: number | null;
			next_cursor?: string | null;
			prev_cursor?: string | null;
		} | null;
	};
	'webhookSubscriptions.create': {
		id?: string | null;
		business_id?: string | null;
		name?: string | null;
		url?: string | null;
		event_types?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'webhookSubscriptions.delete':
		| number
		| {
				/** HitPay accepted the call; it answered with no body. */ success: true;
		  };
	'webhookSubscriptions.get': {
		id?: string | null;
		business_id?: string | null;
		name?: string | null;
		url?: string | null;
		event_types?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'webhookSubscriptions.list': Array<{
		id?: string | null;
		business_id?: string | null;
		name?: string | null;
		url?: string | null;
		event_types?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'webhookSubscriptions.update': {
		id?: string | null;
		business_id?: string | null;
		name?: string | null;
		url?: string | null;
		event_types?: Array<string> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
};

export type HitPayCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
export type HitPayOperationOutputs = {
	[Id in HitPayOperationId]:
		| HitPayDocumentedOutputs[Id]
		| HitPayCompletedResponse;
};
