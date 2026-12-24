import { z } from 'zod';

const identifier = z.union([z.string().min(1), z.number().int()]);
// One path segment: refuse only what could change the route.
const segment = z
	.union([z.string().min(1), z.number().int()])
	.refine(
		(v) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
		'Use a single ID',
	);
const value = z.union([z.string(), z.number()]);
// Hotmart can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);

// Fields typed `unknown` hold data whose shape Hotmart or its customer decides, so nothing stricter would be true.

export const hotmartEndpointInputSchemas = {
	'account.me': z.strictObject({}),
	'sales.list': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		start_date: z
			.number()
			.int()
			.describe('Start of the period, in milliseconds since 1970 UTC')
			.optional(),
		end_date: z
			.number()
			.int()
			.describe('End of the period, in milliseconds since 1970 UTC')
			.optional(),
		sales_source: z
			.string()
			.describe(
				'SRC code used in the link on the product payment page to track the origin. E.g., pay.hotmart.com/B00000000T?src=campaignname',
			)
			.optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		buyer_name: z.string().describe('Buyer Name.').optional(),
		buyer_email: z
			.string()
			.describe(
				'Email address of the buyer. You can use this information to search for specific purchases.',
			)
			.optional(),
		transaction_status: z
			.enum([
				'APPROVED',
				'BLOCKED',
				'CANCELLED',
				'CHARGEBACK',
				'COMPLETE',
				'EXPIRED',
				'NO_FUNDS',
				'OVERDUE',
				'PARTIALLY_REFUNDED',
				'PRE_ORDER',
				'PRINTED_BILLET',
				'PROCESSING_TRANSACTION',
				'PROTESTED',
				'REFUNDED',
				'STARTED',
				'UNDER_ANALISYS',
				'WAITING_PAYMENT',
			])
			.describe(
				'Sale status. Without it, or transaction, only APPROVED and COMPLETE sales are returned',
			)
			.optional(),
		payment_type: z
			.enum([
				'BILLET',
				'CASH_PAYMENT',
				'CREDIT_CARD',
				'DIRECT_BANK_TRANSFER',
				'DIRECT_DEBIT',
				'FINANCED_BILLET',
				'FINANCED_INSTALLMENT',
				'GOOGLE_PAY',
				'HOTCARD',
				'HYBRID',
				'MANUAL_TRANSFER',
				'PAYPAL',
				'PAYPAL_INTERNACIONAL',
				'PICPAY',
				'PIX',
				'SAMSUNG_PAY',
				'WALLET',
			])
			.describe('How the buyer paid')
			.optional(),
		offer_code: z.string().describe('Offer code of the product.').optional(),
		commission_as: z
			.enum(['PRODUCER', 'COPRODUCER', 'AFFILIATE'])
			.describe('The role you earned the commission in')
			.optional(),
	}),
	'sales.listCommissions': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		start_date: z
			.number()
			.int()
			.describe('Start of the period, in milliseconds since 1970 UTC')
			.optional(),
		end_date: z
			.number()
			.int()
			.describe('End of the period, in milliseconds since 1970 UTC')
			.optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		commission_as: z
			.enum(['PRODUCER', 'COPRODUCER', 'AFFILIATE'])
			.describe('The role you earned the commission in')
			.optional(),
		transaction_status: z
			.enum([
				'APPROVED',
				'BLOCKED',
				'CANCELLED',
				'CHARGEBACK',
				'COMPLETE',
				'EXPIRED',
				'NO_FUNDS',
				'OVERDUE',
				'PARTIALLY_REFUNDED',
				'PRE_ORDER',
				'PRINTED_BILLET',
				'PROCESSING_TRANSACTION',
				'PROTESTED',
				'REFUNDED',
				'STARTED',
				'UNDER_ANALISYS',
				'WAITING_PAYMENT',
			])
			.describe(
				'Sale status. Without it, or transaction, only APPROVED and COMPLETE sales are returned',
			)
			.optional(),
	}),
	'sales.listParticipants': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		start_date: z
			.number()
			.int()
			.describe('Start of the period, in milliseconds since 1970 UTC')
			.optional(),
		end_date: z
			.number()
			.int()
			.describe('End of the period, in milliseconds since 1970 UTC')
			.optional(),
		buyer_email: z
			.string()
			.describe(
				'Email address of the buyer. You can use this data to search for purchases made by specific people.',
			)
			.optional(),
		sales_source: z
			.string()
			.describe(
				'SRC code used in the link of the product payment page to identify the origin. E.g., pay.hotmart.com/B00000000T?src=campaignname',
			)
			.optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		buyer_name: z.string().describe('Buyer Name.').optional(),
		affiliate_name: z
			.string()
			.describe(
				'Name of the affiliate responsible for the sale (when the sale is made by an affiliate of your product).',
			)
			.optional(),
		commission_as: z
			.enum(['PRODUCER', 'COPRODUCER', 'AFFILIATE'])
			.describe('The role you earned the commission in')
			.optional(),
		transaction_status: z
			.enum([
				'APPROVED',
				'BLOCKED',
				'CANCELLED',
				'CHARGEBACK',
				'COMPLETE',
				'EXPIRED',
				'NO_FUNDS',
				'OVERDUE',
				'PARTIALLY_REFUNDED',
				'PRE_ORDER',
				'PRINTED_BILLET',
				'PROCESSING_TRANSACTION',
				'PROTESTED',
				'REFUNDED',
				'STARTED',
				'UNDER_ANALISYS',
				'WAITING_PAYMENT',
			])
			.describe(
				'Sale status. Without it, or transaction, only APPROVED and COMPLETE sales are returned',
			)
			.optional(),
	}),
	'sales.listPriceDetails': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		start_date: z
			.number()
			.int()
			.describe('Start of the period, in milliseconds since 1970 UTC')
			.optional(),
		end_date: z
			.number()
			.int()
			.describe('End of the period, in milliseconds since 1970 UTC')
			.optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		transaction_status: z
			.enum([
				'STARTED',
				'COMPLETE',
				'PRINTED_BILLET',
				'WAITING_PAYMENT',
				'APPROVED',
				'UNDER_ANALISYS',
				'CANCELLED',
				'PROTESTED',
				'REFUNDED',
				'CHARGEBACK',
				'BLOCKED',
				'OVERDUE',
				'EXPIRED',
				'PARTIALLY_REFUNDED',
			])
			.describe(
				'Sale status. Without it, or transaction, only APPROVED and COMPLETE sales are returned',
			)
			.optional(),
		payment_type: z
			.enum([
				'BILLET',
				'CASH_PAYMENT',
				'CREDIT_CARD',
				'DIRECT_BANK_TRANSFER',
				'DIRECT_DEBIT',
				'FINANCED_BILLET',
				'FINANCED_INSTALLMENT',
				'GOOGLE_PAY',
				'HOTCARD',
				'HYBRID',
				'MANUAL_TRANSFER',
				'PAYPAL',
				'PAYPAL_INTERNACIONAL',
				'PICPAY',
				'PIX',
				'SAMSUNG_PAY',
				'WALLET',
			])
			.describe('How the buyer paid')
			.optional(),
	}),
	'sales.summarize': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		start_date: z
			.number()
			.int()
			.describe('Start of the period, in milliseconds since 1970 UTC')
			.optional(),
		end_date: z
			.number()
			.int()
			.describe('End of the period, in milliseconds since 1970 UTC')
			.optional(),
		sales_source: z
			.string()
			.describe(
				'SRC code used in the link of the product payment page to identify the origin. E.g., pay.hotmart.com/B00000000T?src=campaignname',
			)
			.optional(),
		affiliate_name: z
			.string()
			.describe(
				'Name of the affiliate responsible for the sale (when the sale is made by an affiliate of your product).',
			)
			.optional(),
		payment_type: z
			.enum([
				'BILLET',
				'CASH_PAYMENT',
				'CREDIT_CARD',
				'DIRECT_BANK_TRANSFER',
				'DIRECT_DEBIT',
				'FINANCED_BILLET',
				'FINANCED_INSTALLMENT',
				'GOOGLE_PAY',
				'HOTCARD',
				'HYBRID',
				'MANUAL_TRANSFER',
				'PAYPAL',
				'PAYPAL_INTERNACIONAL',
				'PICPAY',
				'PIX',
				'SAMSUNG_PAY',
				'WALLET',
			])
			.describe('How the buyer paid')
			.optional(),
		offer_code: z
			.string()
			.describe('Offer code of the product being sold.')
			.optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		transaction_status: z
			.enum([
				'APPROVED',
				'BLOCKED',
				'CANCELLED',
				'CHARGEBACK',
				'COMPLETE',
				'EXPIRED',
				'NO_FUNDS',
				'OVERDUE',
				'PARTIALLY_REFUNDED',
				'PRE_ORDER',
				'PRINTED_BILLET',
				'PROCESSING_TRANSACTION',
				'PROTESTED',
				'REFUNDED',
				'STARTED',
				'UNDER_ANALISYS',
				'WAITING_PAYMENT',
			])
			.describe(
				'Sale status. Without it, or transaction, only APPROVED and COMPLETE sales are returned',
			)
			.optional(),
	}),
	'sales.refund': z.strictObject({
		transaction: segment.describe('Sale code, such as HP17715690036014'),
	}),
	'sales.createBankSlip': z.strictObject({
		transaction: segment.describe('Sale code, such as HP17715690036014'),
	}),
	'subscriptions.list': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		plan: z.array(z.string()).describe('Plan names').optional(),
		plan_id: identifier
			.describe('Unique ID of the subscription plan.')
			.optional(),
		accession_date: z
			.number()
			.int()
			.describe(
				'Subscribed from this time, in milliseconds since 1970 UTC. Default: 30 days ago',
			)
			.optional(),
		end_accession_date: z
			.number()
			.int()
			.describe('Subscribed until this time, in milliseconds since 1970 UTC')
			.optional(),
		status: z
			.array(
				z.enum([
					'ACTIVE',
					'INACTIVE',
					'DELAYED',
					'CANCELLED_BY_CUSTOMER',
					'CANCELLED_BY_SELLER',
					'CANCELLED_BY_ADMIN',
					'STARTED',
					'OVERDUE',
				]),
			)
			.describe('Any of these statuses')
			.optional(),
		subscriber_code: z
			.string()
			.describe('Subscriber code from subscriptions.list')
			.optional(),
		subscriber_email: z
			.string()
			.describe("Shows the subscriber's email.")
			.optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		trial: z
			.boolean()
			.describe(
				'Shows whether the subscription you are looking for has a trial period or not. Some subscriptions may have a trial period at the beginning.',
			)
			.optional(),
		cancelation_date: z
			.number()
			.int()
			.describe('Canceled from this time, in milliseconds since 1970 UTC')
			.optional(),
		end_cancelation_date: z
			.number()
			.int()
			.describe('Canceled until this time, in milliseconds since 1970 UTC')
			.optional(),
		date_next_charge: z
			.number()
			.int()
			.describe('Next charge from this time, in milliseconds since 1970 UTC')
			.optional(),
		end_date_next_charge: z
			.number()
			.int()
			.describe('Next charge until this time, in milliseconds since 1970 UTC')
			.optional(),
	}),
	'subscriptions.summarize': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		subscriber_code: z
			.string()
			.describe('Subscriber code from subscriptions.list')
			.optional(),
		accession_date: z
			.number()
			.int()
			.describe(
				'Subscribed from this time, in milliseconds since 1970 UTC. Default: 30 days ago',
			)
			.optional(),
		end_accession_date: z
			.number()
			.int()
			.describe('Subscribed until this time, in milliseconds since 1970 UTC')
			.optional(),
		date_next_charge: z
			.number()
			.int()
			.describe('Next charge from this time, in milliseconds since 1970 UTC')
			.optional(),
	}),
	'subscriptions.listTransactions': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		transaction: z
			.string()
			.describe('Sale code, such as HP17715690036014')
			.optional(),
		subscriber_name: z
			.string()
			.describe('Name of the buyer involved in the transaction.')
			.optional(),
		subscriber_email: z
			.string()
			.describe('Email of the buyer involved in the transaction.')
			.optional(),
		billing_type: z
			.string()
			.describe(
				'The type of transaction indicates whether the subscriber_code is SUBSCRIPTION, SMART_INSTALLMENT or SMART_RECOVERY. This is mutually exclusive, i.e. the same subscription_id can only be one of the options.',
			)
			.optional(),
		subscription_status: z
			.string()
			.describe(
				'Related to the subscription type. It indicates the current status of the Subscription. The status can be: STARTED: the student has been charged for the first recurring payment of the subscription, but payment has not yet been confirmed. If a previous installment was missed but the subscriber paid a later one, access is restored, and the missed payment is typically "forgiven" and not charged by the creator. The installments charged during this period may all have been paid or some may be overdue. The status can be: STARTED : the student has been charged for the first recurring payment of the subscription, but payment has not yet been',
			)
			.optional(),
		recurrency_status: z
			.enum(['PAID', 'NOT_PAID', 'CLAIMED', 'REFUNDED', 'CHARGEBACK'])
			.describe('Describes the current payment status of a subscription')
			.optional(),
		purchase_status: z
			.string()
			.describe('Describes the status of a transaction.')
			.optional(),
		transaction_date: z
			.number()
			.int()
			.describe(
				'Start date of the filtered period. The date must be in milliseconds, from 1970-01-01 00:00:00 UTC.',
			)
			.optional(),
		end_transaction_date: z
			.number()
			.int()
			.describe(
				'End date of the filtered period. The date must be in milliseconds, from 1970-01-01 00:00:00 UTC.',
			)
			.optional(),
		offer_code: z
			.string()
			.describe(
				'The offer key is a subscription identifier. This can change if the subscription plan changes.',
			)
			.optional(),
		purchase_payment_type: z
			.enum([
				'BILLET',
				'CASH_PAYMENT',
				'CREDIT_CARD',
				'DIRECT_BANK_TRANSFER',
				'DIRECT_DEBIT',
				'FINANCED_BILLET',
				'FINANCED_INSTALLMENT',
				'GOOGLE_PAY',
				'HOTCARD',
				'HYBRID',
				'MANUAL_TRANSFER',
				'PAYPAL',
				'PAYPAL_INTERNACIONAL',
				'PICPAY',
				'PIX',
				'SAMSUNG_PAY',
				'WALLET',
			])
			.describe(
				'Type of payment method chosen by the buyer during the purchase',
			)
			.optional(),
		subscriber_code: z
			.string()
			.describe('Subscriber code from subscriptions.list')
			.optional(),
	}),
	'subscriptions.listPurchases': z.strictObject({
		subscriber_code: segment.describe(
			'Subscriber code from subscriptions.list',
		),
	}),
	'subscriptions.cancel': z.strictObject({
		subscriber_code: segment.describe(
			'Subscriber code from subscriptions.list',
		),
		send_mail: z
			.boolean()
			.describe(
				'Email the subscriber about the cancellation. Hotmart sends it unless this is false',
			)
			.optional(),
	}),
	'subscriptions.cancelMany': z.strictObject({
		subscriber_code: z
			.array(z.string())
			.min(1)
			.describe('Subscriber codes from subscriptions.list'),
		send_mail: z
			.boolean()
			.describe(
				'Email the subscriber about the cancellation. Hotmart sends it unless this is false',
			)
			.optional(),
	}),
	'subscriptions.reactivate': z.strictObject({
		subscriber_code: segment.describe(
			'Subscriber code from subscriptions.list',
		),
		charge: z
			.boolean()
			.describe(
				'Indicates whether to charge buyers again when reactivating subscriptions. It generates a new charge if you mark it as true, by default its value is false.',
			)
			.optional(),
	}),
	'subscriptions.reactivateMany': z.strictObject({
		subscriber_code: z
			.array(z.string())
			.min(1)
			.describe('Subscriber codes from subscriptions.list'),
		charge: z
			.boolean()
			.describe(
				'Indicates whether to charge buyers again when reactivating subscriptions. It generates a new charge if you mark it as true, by default its value is false.',
			)
			.optional(),
	}),
	'subscriptions.changeBillingDay': z.strictObject({
		subscriber_code: segment.describe(
			'Subscriber code from subscriptions.list',
		),
		due_day: z
			.number()
			.int()
			.min(1)
			.max(31)
			.describe('Day of the month, 1 to 31'),
	}),
	'subscriptions.listPlanOptions': z.strictObject({
		subscriber_codes: z
			.array(z.string())
			.describe("List with subscribers' unique codes.")
			.optional(),
		product_id: identifier.describe('Product ID from products.list').optional(),
		offer_codes: z
			.array(z.string())
			.describe("List of product's offer codes.")
			.optional(),
	}),
	'subscriptions.switchPlan': z.strictObject({
		subscriber_code: z
			.string()
			.describe('Subscriber code from subscriptions.list'),
		offer_code: z
			.string()
			.describe('Code of the new plan you want to switch to'),
	}),
	'installments.negotiate': z.strictObject({
		subscription_id: identifier.describe(
			'Numeric subscription_id from subscriptions.list, not the subscriber_code',
		),
		recurrences: z
			.array(z.number().int())
			.min(1)
			.max(5)
			.describe('Numbers of the instalments to renegotiate, 1 to 5 of them'),
		payment_type: z
			.string()
			.describe('PIX, BILLET (bank slip) or CASH_PAYMENT'),
		discount: z
			.strictObject({
				type: z
					.string()
					.describe(
						"This is the type of discount you want to offer. Currently, only the `CUSTOM' option is available, which means that you are offering a custom amount as discount.",
					)
					.optional(),
				value: z
					.number()
					.describe("This is the amount you're offering as a discount.")
					.optional(),
			})
			.describe(
				'This is the information about the discount, in case you want to offer any.',
			)
			.optional(),
		document: z
			.string()
			.describe("The buyer's CPF or CNPJ, needed for a bank slip")
			.optional(),
	}),
	'products.list': z.strictObject({
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		id: identifier
			.describe('Unique identifier (ID) of the product (7-digit number).')
			.optional(),
		status: z
			.enum([
				'DRAFT',
				'ACTIVE',
				'PAUSED',
				'NOT_APPROVED',
				'IN_REVIEW',
				'DELETED',
				'CHANGES_PENDING_ON_PRODUCT',
			])
			.describe('Product status')
			.optional(),
		format: z
			.enum([
				'EBOOK',
				'SOFTWARE',
				'MOBILE_APPS',
				'VIDEOS',
				'AUDIOS',
				'TEMPLATES',
				'IMAGES',
				'ONLINE_COURSE',
				'SERIAL_CODES',
				'ETICKET',
				'ONLINE_SERVICE',
				'ONLINE_EVENT',
				'BUNDLE',
				'COMMUNITY',
				'AGENT',
			])
			.describe('Product format')
			.optional(),
	}),
	'products.listOffers': z.strictObject({
		ucode: segment.describe('Product ucode from products.list'),
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
	}),
	'products.listPlans': z.strictObject({
		ucode: segment.describe('Product ucode from products.list'),
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
	}),
	'products.setBuyerEmails': z.strictObject({
		product_id: segment.describe('Product ID from products.list'),
		is_allowed_to_email_the_buyer: z
			.boolean()
			.describe('false stops the emails'),
	}),
	'coupons.list': z.strictObject({
		product_id: segment.describe('Product ID from products.list'),
		code: z
			.string()
			.describe('Text representing an operator parameter as a coupon code.')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
	}),
	'coupons.create': z.strictObject({
		product_id: segment.describe('Product ID from products.list'),
		code: z.string().max(25).describe('Coupon code (max length = 25)'),
		discount: z
			.number()
			.gt(0)
			.lt(0.99)
			.describe('Share taken off, above 0 and below 0.99'),
		start_date: z
			.number()
			.int()
			.describe('Start of the period, in milliseconds since 1970 UTC')
			.optional(),
		end_date: z
			.number()
			.int()
			.describe('End of the period, in milliseconds since 1970 UTC')
			.optional(),
		affiliate: z
			.number()
			.int()
			.describe('ID of the affiliate to share it with')
			.optional(),
		offer_ids: z
			.array(identifier)
			.describe('Offers the coupon works on')
			.optional(),
	}),
	'coupons.delete': z.strictObject({ coupon_id: segment }),
	'students.list': z.strictObject({
		subdomain: z
			.string()
			.describe(
				'Subdomain of the members area, as set in its administration page',
			),
		email: z
			.string()
			.describe(
				'Parameter that can be sent in the request for the data of a specific student by email. The value can be the complete email or part of it.',
			)
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
	}),
	'students.getProgress': z.strictObject({
		user_id: segment.describe('Student ID from students.list'),
		subdomain: z
			.string()
			.describe(
				'Subdomain of the members area, as set in its administration page',
			),
	}),
	'modules.list': z.strictObject({
		subdomain: z
			.string()
			.describe(
				'Subdomain of the members area, as set in its administration page',
			),
		is_extra: z
			.boolean()
			.describe(
				'Parameter to indicate if extra modules should be returned. The value true means that extra modules will be returned, false means that only main modules will be returned.',
			)
			.optional(),
	}),
	'modules.listPages': z.strictObject({
		module_id: segment.describe('Module ID from modules.list'),
		product_id: identifier.describe('Product ID from products.list'),
	}),
	'paymentLinks.list': z.strictObject({
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
	}),
	'paymentLinks.create': z.strictObject({
		name: z
			.string()
			.describe(
				'The name of your link and how it will be displayed in your reports, checkout page and notifications. Choose a name that makes sense to you and your customers.',
			),
		value: z
			.number()
			.min(0)
			.describe('Price in whole currency units, so 10.25 is 10.25'),
		currency: z
			.string()
			.describe(
				'Base currency, such as BRL, USD or EUR. The checkout converts it for the buyer',
			),
		checkout_configuration: z
			.strictObject({
				is_offer_pix: z
					.boolean()
					.describe(
						'When set to true, enables Pix as a payment method (for BRL sales only). Default: true',
					)
					.optional(),
				is_offer_paypal: z
					.boolean()
					.describe(
						'When set to true, enables PayPal as a payment method (for sales in BRL, EUR, GBP, JPY, MXN). Default: true',
					)
					.optional(),
				is_offer_balance: z
					.boolean()
					.describe(
						'When set to true, enables the Hotmart Balance as a payment method (only for sales in BRL). Default: false',
					)
					.optional(),
				is_hotmart_can_send_notification_for_buyer: z
					.boolean()
					.describe(
						'When set to true, allows Hotmart to communicate with buyers via email. Default: false',
					)
					.optional(),
				offer_billet: z
					.strictObject({
						is_offer_billet: z
							.boolean()
							.describe(
								'When set to true, enables bank payment slips as a payment method (only for sales in BRL). Default: false',
							)
							.optional(),
						weekdays: z
							.array(z.string())
							.describe(
								'Where you define on which days of the week, the bank payment slip will be available at checkout. Possible values for this field are: "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY".',
							)
							.optional(),
					})
					.describe(
						'Where you define the settings to enable bank payment slips at checkout.',
					)
					.optional(),
				custom_thanks_page: z
					.strictObject({
						purchase_approved_url: z
							.string()
							.describe(
								'Redirects the buyer to this URL when the purchase is approved (e.g., credit card)',
							)
							.optional(),
						purchase_waiting_payment_url: z
							.string()
							.describe(
								'Redirects the buyer to this URL when the purchase is awaiting payment (e.g., cash payment)',
							)
							.optional(),
						purchase_under_analysis_url: z
							.string()
							.describe(
								'Redirects the buyer to this URL when the purchase is under review (e.g. PayPal)',
							)
							.optional(),
					})
					.describe(
						'Where you customize thank you pages to redirect buyers after a purchase, depending on purchase status.',
					)
					.optional(),
				is_show_coupon_option: z
					.boolean()
					.describe(
						'When set to true, allows the checkout to show a coupon option. Default: true',
					)
					.optional(),
				is_request_buyer_address: z
					.boolean()
					.describe(
						"When set to true, enables the checkout to request for the buyer's address at checkout. Default: false",
					)
					.optional(),
				is_request_phone_number: z
					.boolean()
					.describe(
						"When set to true, enables the checkout to request for the buyer's phone number at checkout. Default: false",
					)
					.optional(),
				is_request_id_number: z
					.boolean()
					.describe(
						"When set to true, allows the checkout to request for the buyer's ID number at checkout. Default: false",
					)
					.optional(),
			})
			.describe(
				'Where you define various checkout settings, such as available payment methods, thank you page redirect (coming soon), form fields (coming soon) etc.',
			)
			.optional(),
		link_configuration: z
			.strictObject({
				link_callback_url: z
					.string()
					.describe(
						"Callback URL for receiving notifications when your link is ready to be used and for sending the transactional events from Hotmart's Webhook tool.",
					)
					.optional(),
			})
			.describe(
				'Where you define the callback URLs to receive payment link notifications.',
			)
			.optional(),
		subscription: z
			.strictObject({
				periodicity: z
					.enum([
						'WEEKLY',
						'MONTHLY',
						'BIMONTHLY',
						'QUARTERLY',
						'SEMIANNUAL',
						'ANNUAL',
					])
					.describe('Time between payments'),
				billing_configuration: z
					.strictObject({
						billing_type: z
							.enum(['PREDETERMINATED_RECURRENCY', 'UNTIL_CUSTOMER_CANCELS'])
							.describe(
								'A fixed number of payments, or until the customer cancels',
							),
						max_number_of_payments: z
							.number()
							.int()
							.min(1)
							.describe('Only with PREDETERMINATED_RECURRENCY')
							.optional(),
					})
					.describe('How often the subscriber is billed'),
				trial: z
					.strictObject({
						trial_type: z
							.enum(['FREE', 'TEST_DRIVE'])
							.describe(
								'FREE bills from the end of the trial, TEST_DRIVE from its start',
							)
							.optional(),
						trial_period: z
							.number()
							.int()
							.min(1)
							.describe(
								'Days. At most 7 for WEEKLY, 30 for MONTHLY and BIMONTHLY, 40 for QUARTERLY, 90 for SEMIANNUAL, 180 for ANNUAL',
							)
							.optional(),
					})
					.describe('A trial before the first payment')
					.optional(),
			})
			.describe('Makes the link sell a subscription')
			.optional(),
	}),
	'paymentLinks.addOffer': z.strictObject({
		payment_link_ucode: segment.describe(
			'Payment link ucode from paymentLinks.list',
		),
		name: z
			.string()
			.describe(
				'The name of your offer and how it will be displayed in your reports, checkout page and notifications. Choose a name that makes sense to you and your customers.',
			),
		value: z
			.number()
			.min(0)
			.describe('Price in whole currency units, so 10.25 is 10.25'),
		currency: z
			.string()
			.describe(
				'Base currency, such as BRL, USD or EUR. The checkout converts it for the buyer',
			),
		is_main_offer: z
			.boolean()
			.describe("Make this the link's default price")
			.optional(),
	}),
	'paymentLinks.addPlan': z.strictObject({
		payment_link_ucode: segment.describe(
			'Payment link ucode from paymentLinks.list',
		),
		name: z
			.string()
			.describe(
				'The name of your plan and how it will be displayed in your reports, checkout page and notifications. Choose a name that makes sense to you and your customers.',
			),
		value: z
			.number()
			.min(0)
			.describe('Price in whole currency units, so 10.25 is 10.25'),
		currency: z
			.string()
			.describe(
				'Base currency, such as BRL, USD or EUR. The checkout converts it for the buyer',
			),
		periodicity: z
			.enum([
				'WEEKLY',
				'MONTHLY',
				'BIMONTHLY',
				'QUARTERLY',
				'SEMIANNUAL',
				'ANNUAL',
			])
			.describe('Time between payments'),
		billing_configuration: z
			.strictObject({
				billing_type: z
					.enum(['PREDETERMINATED_RECURRENCY', 'UNTIL_CUSTOMER_CANCELS'])
					.describe(
						'A fixed number of payments, or until the customer cancels',
					),
				max_number_of_payments: z
					.number()
					.int()
					.min(1)
					.describe('Only with PREDETERMINATED_RECURRENCY')
					.optional(),
			})
			.describe('How often the subscriber is billed'),
		trial: z
			.strictObject({
				trial_type: z
					.enum(['FREE', 'TEST_DRIVE'])
					.describe(
						'FREE bills from the end of the trial, TEST_DRIVE from its start',
					)
					.optional(),
				trial_period: z
					.number()
					.int()
					.min(1)
					.describe(
						'Days. At most 7 for WEEKLY, 30 for MONTHLY and BIMONTHLY, 40 for QUARTERLY, 90 for SEMIANNUAL, 180 for ANNUAL',
					)
					.optional(),
			})
			.describe('A trial before the first payment')
			.optional(),
	}),
	'paymentLinks.chargeOffer': z.strictObject({
		token: z
			.string()
			.describe(
				'Payment token Hotmart sent to your link_callback_url for this customer',
			),
		sck: z
			.string()
			.describe('Your own label for this charge, such as recurrence2'),
		offer_code: z
			.string()
			.describe(
				'The offer code used for billing is usually an 8-character string, such as 20q1tm6p.',
			),
	}),
	'paymentLinks.chargeAmount': z.strictObject({
		token: z
			.string()
			.describe(
				'Payment token Hotmart sent to your link_callback_url for this customer',
			),
		sck: z
			.string()
			.describe('Your own label for this charge, such as recurrence2'),
		value: z
			.number()
			.min(0)
			.describe('Price in whole currency units, so 10.25 is 10.25'),
	}),
	'tickets.getEvent': z.strictObject({
		event_id: segment.describe('ID of a product in the Event Ticket format'),
	}),
	'tickets.listParticipants': z.strictObject({
		event_id: segment.describe('ID of a product in the Event Ticket format'),
		max_results: z
			.number()
			.int()
			.min(1)
			.describe('Most records to return on one page')
			.optional(),
		page_token: z
			.string()
			.describe(
				'page_info.next_page_token or prev_page_token from the previous reply',
			)
			.optional(),
		buyer_email: z.string().describe("Buyer's email address.").optional(),
		participant_email: z
			.string()
			.describe("Participant's email address.")
			.optional(),
		last_update: z
			.number()
			.int()
			.describe(
				'Date the ticket data was last updated. The date must be in milliseconds, from 1970-01-01 00:00:00 UTC.',
			)
			.optional(),
		id_lot: z
			.number()
			.int()
			.describe(
				"Sequential ID representing the batch of the ticket. It may also represent a ticket's category as defined by the event creator.",
			)
			.optional(),
		ticket_status: z
			.enum([
				'SOLD',
				'INVITE',
				'INVITE_CANCELED',
				'REFUNDED',
				'CHARGEBACK',
				'EXCLUDED',
				'AVAILABLE',
				'RESERVED',
			])
			.describe(
				'RESERVED is awaiting payment, EXCLUDED is deleted, AVAILABLE has no participant yet',
			)
			.optional(),
		ticket_type: z
			.enum(['PAID', 'FREE', 'ALL'])
			.describe('Paid tickets, free invitations, or both')
			.optional(),
		checkin_status: z
			.enum(['PENDING', 'PARTIAL', 'CONCLUDED', 'ALL'])
			.describe('Whether the participant checked in')
			.optional(),
		id_eticket: z
			.number()
			.int()
			.describe('Sequential ticket ID that can be used for internal control.')
			.optional(),
		ticket_qr_code: z
			.string()
			.describe(
				'Unique ticket code, which is randomly generated. It is represented by the QR Code displayed on the ticket and can be used for participant entry control at the event.',
			)
			.optional(),
	}),
} as const;

export const hotmartEndpointOutputSchemas = {
	'account.me': z.looseObject({
		id: z.union([value]).nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		address: z
			.looseObject({
				address: z.string().nullish(),
				neighborhood: z.string().nullish(),
				country: z.string().nullish(),
				number: z.string().nullish(),
				state: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				complement: z.string().nullish(),
			})
			.nullish(),
		currency_code_commission: z.string().nullish(),
		login: z.string().nullish(),
		ucode: z.string().nullish(),
		ddd_phone: z.string().nullish(),
		phone: z.string().nullish(),
		url_photo: z.string().nullish(),
		time_zone: z.string().nullish(),
		entity_type: z.string().nullish(),
		locale: z.string().nullish(),
	}),
	'sales.list': z.looseObject({
		items: z.array(
			z.looseObject({
				product: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([value]).nullish(),
					})
					.nullish(),
				buyer: z
					.looseObject({
						name: z.string().nullish(),
						ucode: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				producer: z
					.looseObject({
						name: z.string().nullish(),
						ucode: z.string().nullish(),
					})
					.nullish(),
				purchase: z
					.looseObject({
						transaction: z.string().nullish(),
						order_date: z.union([numeric]).nullish(),
						approved_date: z.union([numeric]).nullish(),
						status: z.string().nullish(),
						recurrency_number: z.union([numeric]).nullish(),
						is_subscription: z.boolean().nullish(),
						commission_as: z.string().nullish(),
						price: z
							.looseObject({
								currency_code: z.string().nullish(),
								value: numeric.nullish(),
							})
							.nullish(),
						payment: z
							.looseObject({
								method: z.string().nullish(),
								installments_number: z.union([numeric]).nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						tracking: z
							.looseObject({
								source: z.string().nullish(),
								source_sck: z.string().nullish(),
								external_code: z.string().nullish(),
							})
							.nullish(),
						warranty_expire_date: z.union([numeric]).nullish(),
						offer: z
							.looseObject({
								payment_mode: z.string().nullish(),
								code: z.string().nullish(),
							})
							.nullish(),
						hotmart_fee: z
							.looseObject({
								fixed: numeric.nullish(),
								base: numeric.nullish(),
								percentage: numeric.nullish(),
								total: numeric.nullish(),
								currency_code: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'sales.listCommissions': z.looseObject({
		items: z.array(
			z.looseObject({
				transaction: z.string().nullish(),
				product: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([value]).nullish(),
					})
					.nullish(),
				exchange_rate_currency_payout: numeric.nullish(),
				commissions: z
					.array(
						z.looseObject({
							commission: z
								.looseObject({
									currency_value: z.string().nullish(),
									value: numeric.nullish(),
								})
								.nullish(),
							user: z
								.looseObject({
									ucode: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							source: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'sales.listParticipants': z.looseObject({
		items: z.array(
			z.looseObject({
				transaction: z.string().nullish(),
				product: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([value]).nullish(),
					})
					.nullish(),
				users: z
					.array(
						z.looseObject({
							role: z.string().nullish(),
							user: z
								.looseObject({
									ucode: z.string().nullish(),
									locale: z.string().nullish(),
									name: z.string().nullish(),
									trade_name: z.string().nullish(),
									cellphone: z.string().nullish(),
									phone: z.string().nullish(),
									email: z.string().nullish(),
									documents: z
										.array(
											z.looseObject({
												value: z.string().nullish(),
												type: z.string().nullish(),
											}),
										)
										.nullish(),
									address: z
										.looseObject({
											city: z.string().nullish(),
											state: z.string().nullish(),
											country: z.string().nullish(),
											zip_code: z.string().nullish(),
											address: z.string().nullish(),
											complement: z.string().nullish(),
											neighborhood: z.string().nullish(),
											number: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'sales.listPriceDetails': z.looseObject({
		items: z.array(
			z.looseObject({
				transaction: z.string().nullish(),
				product: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([value]).nullish(),
					})
					.nullish(),
				base: z
					.looseObject({
						currency_code: z.string().nullish(),
						value: numeric.nullish(),
					})
					.nullish(),
				total: z
					.looseObject({
						currency_code: z.string().nullish(),
						value: numeric.nullish(),
					})
					.nullish(),
				vat: z
					.looseObject({
						currency_code: z.string().nullish(),
						value: numeric.nullish(),
					})
					.nullish(),
				fee: z
					.looseObject({
						currency_code: z.string().nullish(),
						value: numeric.nullish(),
					})
					.nullish(),
				coupon: z
					.looseObject({ code: z.string().nullish(), value: numeric.nullish() })
					.nullish(),
				real_conversion_rate: numeric.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'sales.summarize': z.looseObject({
		items: z.array(
			z.looseObject({
				total_items: z.union([numeric]).nullish(),
				total_value: z
					.looseObject({
						currency_code: z.string().nullish(),
						value: numeric.nullish(),
					})
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'sales.refund': z.null(),
	'sales.createBankSlip': z.looseObject({ billet_url: z.string().nullish() }),
	'subscriptions.list': z.looseObject({
		items: z.array(
			z.looseObject({
				subscriber_code: z.union([numeric, z.string()]).nullish(),
				subscription_id: z.union([value]).nullish(),
				status: z.string().nullish(),
				accession_date: z.union([numeric]).nullish(),
				end_accession_date: z.union([numeric]).nullish(),
				request_date: z.union([numeric]).nullish(),
				date_next_charge: z.union([numeric]).nullish(),
				trial: z.boolean().nullish(),
				transaction: z.string().nullish(),
				plan: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([value]).nullish(),
						recurrency_period: z.union([numeric]).nullish(),
						max_charge_cycles: z.union([numeric]).nullish(),
					})
					.nullish(),
				product: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
						ucode: z.string().nullish(),
					})
					.nullish(),
				price: z
					.looseObject({
						value: numeric.nullish(),
						currency_code: z.string().nullish(),
					})
					.nullish(),
				subscriber: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						ucode: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'subscriptions.summarize': z.looseObject({
		items: z.array(
			z.looseObject({
				subscriber_code: z.union([numeric, z.string()]).nullish(),
				subscription_id: z.union([value]).nullish(),
				status: z.string().nullish(),
				lifetime: z.union([numeric]).nullish(),
				accession_date: z.union([numeric]).nullish(),
				end_accession_date: z.union([numeric]).nullish(),
				trial: z.boolean().nullish(),
				plan: z
					.looseObject({
						name: z.string().nullish(),
						recurrency_period: z.union([numeric]).nullish(),
					})
					.nullish(),
				product: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				offer: z.looseObject({ code: z.string().nullish() }).nullish(),
				last_recurrency: z
					.looseObject({
						number: z.union([numeric]).nullish(),
						request_date: z.union([numeric]).nullish(),
						status: z.string().nullish(),
						transaction_number: z.union([numeric]).nullish(),
						billing_type: z.string().nullish(),
					})
					.nullish(),
				unpaid_recurrencies: z
					.array(
						z.looseObject({
							number: z.union([numeric]).nullish(),
							charge_date: z.union([numeric]).nullish(),
						}),
					)
					.nullish(),
				subscriber: z
					.looseObject({
						name: z.string().nullish(),
						id: z.union([value]).nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'subscriptions.listTransactions': z.looseObject({
		items: z.array(
			z.looseObject({
				subscription_id: z.union([value]).nullish(),
				last_update: z.union([numeric]).nullish(),
				subscriber_code: z.string().nullish(),
				status: z.string().nullish(),
				billing_type: z.string().nullish(),
				adoption_date: z.union([numeric]).nullish(),
				date_next_charge: z.union([numeric]).nullish(),
				last_recurrency_start_date: z.union([numeric]).nullish(),
				cancellation_date: z.union([numeric]).nullish(),
				max_cycles: z.union([numeric]).nullish(),
				last_recurrency_number: z.union([numeric]).nullish(),
				has_unpaid_recurrency: z.boolean().nullish(),
				has_credit_card_change: z.boolean().nullish(),
				is_paid_anticipation: z.boolean().nullish(),
				is_paid_negotiation: z.boolean().nullish(),
				product: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				trial_info: z
					.looseObject({
						trial: z.boolean().nullish(),
						trial_period: z.union([numeric]).nullish(),
						trial_end: z.union([numeric]).nullish(),
					})
					.nullish(),
				plan: z
					.looseObject({
						name: z.string().nullish(),
						recurrency_period: z.union([numeric]).nullish(),
						recurrency_type: z.string().nullish(),
						coupon_code: z.string().nullish(),
						offer: z
							.looseObject({
								key: z.string().nullish(),
								description: z.string().nullish(),
								code: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				recurrency: z
					.looseObject({
						status: z.string().nullish(),
						number: z.union([numeric]).nullish(),
						start_datetime: z.union([numeric]).nullish(),
						payment_delay_days: numeric.nullish(),
						transaction_type: z.string().nullish(),
						number_list: z.union([numeric, z.string()]).nullish(),
						transaction_sequence: z.union([numeric]).nullish(),
						is_current_purchase: z.boolean().nullish(),
						has_retry: z.boolean().nullish(),
						scheduled_retry: z.union([numeric]).nullish(),
						payment_delays_days: numeric.nullish(),
					})
					.nullish(),
				purchase: z
					.looseObject({
						transaction: z.string().nullish(),
						order_date: z.union([numeric]).nullish(),
						approved_date: z.union([numeric]).nullish(),
						status: z.string().nullish(),
						payment: z
							.looseObject({
								payment_type: z.string().nullish(),
								credit_card_flag: z.string().nullish(),
								refusal_message: z.string().nullish(),
								refund_chargeback_date: z.union([numeric]).nullish(),
								pix_expiration_date: z.union([numeric]).nullish(),
								billet_expiration_date: z.union([numeric]).nullish(),
								billet_reprint_code: z.string().nullish(),
								billet_recovery_type: z.string().nullish(),
							})
							.nullish(),
						installment: z
							.looseObject({
								installment_type: z.string().nullish(),
								installment_number: z.union([numeric]).nullish(),
							})
							.nullish(),
						price: z
							.looseObject({
								currency: z.string().nullish(),
								value: numeric.nullish(),
								total_value: numeric.nullish(),
							})
							.nullish(),
						commission: z
							.looseObject({
								conversion_rate: numeric.nullish(),
								currency: z.string().nullish(),
								original_value: numeric.nullish(),
								original_paid_value: numeric.nullish(),
								producer_value: numeric.nullish(),
								producer_paid_value: numeric.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				subscriber: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone_ddd: z.string().nullish(),
						phone: z.string().nullish(),
					})
					.nullish(),
				producer: z.looseObject({ name: z.string().nullish() }).nullish(),
			}),
		),
		page_info: z
			.looseObject({
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'subscriptions.listPurchases': z.array(
		z.looseObject({
			transaction: z.string().nullish(),
			approved_date: z.union([numeric]).nullish(),
			payment_engine: z.string().nullish(),
			status: z.string().nullish(),
			price: z
				.looseObject({
					value: numeric.nullish(),
					currency_code: z.string().nullish(),
				})
				.nullish(),
			payment_type: z.string().nullish(),
			payment_method: z.string().nullish(),
			recurrency_number: z.union([numeric]).nullish(),
			under_warranty: z.boolean().nullish(),
			purchase_subscription: z.boolean().nullish(),
		}),
	),
	'subscriptions.cancel': z.looseObject({
		status: z.string().nullish(),
		subscriber_code: z.string().nullish(),
		creation_date: z.string().nullish(),
		current_recurrence: z.union([numeric]).nullish(),
		date_last_recurrence: z.string().nullish(),
		date_next_charge: z.string().nullish(),
		due_day: z.union([numeric]).nullish(),
		trial_period: z.union([numeric]).nullish(),
		interval_type_between_charges: z.string().nullish(),
		interval_between_charges: z.union([numeric]).nullish(),
		max_charge_cycles: z.union([numeric]).nullish(),
		activation_date: z.string().nullish(),
		shopper: z
			.looseObject({ email: z.string().nullish(), phone: z.string().nullish() })
			.nullish(),
	}),
	'subscriptions.cancelMany': z.looseObject({
		success_subscriptions: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					subscriber_code: z.string().nullish(),
					creation_date: z.string().nullish(),
					current_recurrence: z.union([numeric]).nullish(),
					date_last_recurrence: z.string().nullish(),
					date_next_charge: z.string().nullish(),
					due_day: z.union([numeric]).nullish(),
					trial_period: z.union([numeric]).nullish(),
					interval_type_between_charges: z.string().nullish(),
					interval_between_charges: z.union([numeric]).nullish(),
					max_charge_cycles: z.union([numeric]).nullish(),
					activation_date: z.string().nullish(),
					shopper: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		fail_subscriptions: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					error: z.string().nullish(),
					subscriber_code: z.string().nullish(),
					creation_date: z.string().nullish(),
					current_recurrence: numeric.nullish(),
					date_last_recurrence: z.string().nullish(),
					date_next_charge: z.string().nullish(),
					due_day: numeric.nullish(),
					trial_period: numeric.nullish(),
					interval_type_between_charges: z.string().nullish(),
					interval_between_charges: z.union([numeric]).nullish(),
					max_charge_cycles: numeric.nullish(),
					activation_date: z.string().nullish(),
					shopper: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'subscriptions.reactivate': z.looseObject({
		status: z.string().nullish(),
		subscriber_code: z.string().nullish(),
		creation_date: z.string().nullish(),
		interval_between_charges: z.union([numeric]).nullish(),
		shopper: z
			.looseObject({ email: z.string().nullish(), phone: z.string().nullish() })
			.nullish(),
	}),
	'subscriptions.reactivateMany': z.looseObject({
		success_subscriptions: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					subscriber_code: z.string().nullish(),
					creation_date: z.string().nullish(),
					interval_between_charges: z.union([numeric]).nullish(),
					shopper: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		fail_subscriptions: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					error: z.string().nullish(),
					subscriber_code: z.string().nullish(),
					creation_date: z.string().nullish(),
					interval_between_charges: z.union([numeric]).nullish(),
					shopper: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'subscriptions.changeBillingDay': z.null(),
	'subscriptions.listPlanOptions': z.array(
		z.looseObject({
			subscriber_code: z.string().nullish(),
			status: z.string().nullish(),
			date_next_charge: z.union([numeric]).nullish(),
			recurrency: z
				.looseObject({ number: z.union([numeric]).nullish() })
				.nullish(),
			product: z.looseObject({ name: z.string().nullish() }).nullish(),
			subscriber: z
				.looseObject({
					name: z.string().nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			plans: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						frequency_recurrence_days: z.string().nullish(),
						max_charge_cycles: z.union([z.string(), numeric]).nullish(),
						offer: z.looseObject({ code: z.string().nullish() }).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'subscriptions.switchPlan': z.looseObject({
		subscriber_code: z.string().nullish(),
		status: z.string().nullish(),
		offer_code: z.string().nullish(),
	}),
	'installments.negotiate': z.looseObject({
		subscription_id: z.union([value]).nullish(),
		transaction: z.string().nullish(),
		payment: z
			.looseObject({
				type: z.string().nullish(),
				expiration_date: z.union([numeric]).nullish(),
				billet_url: z.string().nullish(),
				billet_barcode: z.string().nullish(),
				pix_code: z.string().nullish(),
				pix_qrcode: z.string().nullish(),
			})
			.nullish(),
	}),
	'products.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.union([value]).nullish(),
				name: z.string().nullish(),
				ucode: z.string().nullish(),
				status: z.string().nullish(),
				created_at: z.union([numeric]).nullish(),
				format: z.string().nullish(),
				is_subscription: z.boolean().nullish(),
				warranty_period: z.union([numeric]).nullish(),
			}),
		),
		page_info: z
			.looseObject({
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'products.listOffers': z.looseObject({
		items: z.array(
			z.looseObject({
				code: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				price: z
					.looseObject({
						value: numeric.nullish(),
						currency_code: z.string().nullish(),
					})
					.nullish(),
				payment_mode: z.string().nullish(),
				is_currency_conversion_enabled: z.boolean().nullish(),
				is_smart_recovery_enabled: z.boolean().nullish(),
				is_main_offer: z.boolean().nullish(),
				direct_offer_link_for_creator: z.string().nullish(),
			}),
		),
		page_info: z
			.looseObject({
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'products.listPlans': z.looseObject({
		items: z.array(
			z.looseObject({
				code: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				value: numeric.nullish(),
				periodicity: z.string().nullish(),
				max_installments: z.union([numeric]).nullish(),
				currency_code: z.string().nullish(),
				payment_mode: z.string().nullish(),
				trial_period: z.union([numeric]).nullish(),
				is_subscription_recovery_enabled: z
					.union([numeric, z.boolean()])
					.nullish(),
				is_switch_plan_enabled: z.union([numeric, z.boolean()]).nullish(),
				price: z
					.looseObject({
						currency_code: z.string().nullish(),
						value: numeric.nullish(),
					})
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'products.setBuyerEmails': z.looseObject({
		product_id: z.union([value]).nullish(),
		is_allowed_to_email_the_buyer: z.boolean().nullish(),
	}),
	'coupons.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.union([value]).nullish(),
				start_date: z.union([numeric]).nullish(),
				status: z.string().nullish(),
				time_zone: z
					.looseObject({
						offset: z.string().nullish(),
						description: z.string().nullish(),
						id: value.nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				name: z.string().nullish(),
				offset: z.string().nullish(),
				active: z.boolean().nullish(),
				coupon_code: z.string().nullish(),
				discount: numeric.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
			})
			.nullish(),
	}),
	'coupons.create': z.null(),
	'coupons.delete': z.null(),
	'students.list': z.looseObject({
		items: z.array(
			z.looseObject({
				user_id: value.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				role: z.string().nullish(),
				last_access_date: z.union([numeric]).nullish(),
				first_access_date: z.union([numeric]).nullish(),
				locale: z.string().nullish(),
				plus_access: z.string().nullish(),
				progress: z
					.looseObject({
						completed_percentage: numeric.nullish(),
						total: z.union([numeric]).nullish(),
						completed: z.union([numeric]).nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				purchase_date: z.union([numeric]).nullish(),
				access_count: z.union([numeric]).nullish(),
				is_deletable: z.boolean().nullish(),
				class_id: value.nullish(),
				type: z.string().nullish(),
				engagement: z.string().nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'students.getProgress': z.looseObject({
		lessons: z.array(
			z.looseObject({
				page_id: value.nullish(),
				page_name: z.string().nullish(),
				module_name: z.string().nullish(),
				is_module_extra: z.boolean().nullish(),
				is_completed: z.boolean().nullish(),
				completed_date: z.union([numeric]).nullish(),
			}),
		),
	}),
	'modules.list': z.array(
		z.looseObject({
			module_id: value.nullish(),
			name: z.string().nullish(),
			sequence: z.union([numeric]).nullish(),
			is_public: z.boolean().nullish(),
			is_extra: z.boolean().nullish(),
			is_extra_paid: z.boolean().nullish(),
			classes: z.array(z.string()).nullish(),
			total_pages: z.union([numeric]).nullish(),
		}),
	),
	'modules.listPages': z.array(
		z.looseObject({
			page_id: value.nullish(),
			name: z.string().nullish(),
			page_order: z.union([numeric]).nullish(),
			type: z.string().nullish(),
			published: z.boolean().nullish(),
			total_comments: z.union([numeric]).nullish(),
			rates_average: numeric.nullish(),
			rates: z.unknown().nullish(),
			has_media: z.boolean().nullish(),
			driping_configs: z
				.array(
					z.looseObject({
						liberation: z
							.looseObject({
								type: z.string().nullish(),
								liberation_date: z.string().nullish(),
								liberation_days: z.string().nullish(),
								page_id: value.nullish(),
							})
							.nullish(),
						expiration: z
							.looseObject({
								type: z.string().nullish(),
								duration_days: z.string().nullish(),
							})
							.nullish(),
						classes: z
							.array(
								z.looseObject({
									id: value.nullish(),
									name: z.string().nullish(),
									default_class: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			dripping_configs: z
				.array(
					z.looseObject({
						liberation: z
							.looseObject({
								type: z.string().nullish(),
								liberation_days: numeric.nullish(),
								liberation_date: z.string().nullish(),
								page_id: value.nullish(),
							})
							.nullish(),
						expiration: z
							.looseObject({
								type: z.string().nullish(),
								duration_days: numeric.nullish(),
							})
							.nullish(),
						classes: z
							.array(
								z.looseObject({
									id: value.nullish(),
									name: z.string().nullish(),
									default_class: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			page_dd: z.string().nullish(),
		}),
	),
	'paymentLinks.list': z.looseObject({
		items: z.array(
			z.looseObject({
				ucode: z.string().nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
			}),
		),
		page_info: z
			.looseObject({
				total_results: z.union([numeric]).nullish(),
				next_page_token: z.string().nullish(),
				prev_page_token: z.string().nullish(),
				results_per_page: z.union([numeric]).nullish(),
			})
			.nullish(),
	}),
	'paymentLinks.create': z.looseObject({
		ucode: z.string().nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'paymentLinks.addOffer': z.looseObject({
		ucode: z.string().nullish(),
		name: z.string().nullish(),
		offer_code: z.string().nullish(),
		offer_name: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'paymentLinks.addPlan': z.looseObject({
		plan_name: z.string().nullish(),
		plan_code: z.string().nullish(),
		ucode: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'paymentLinks.chargeOffer': z.null(),
	'paymentLinks.chargeAmount': z.null(),
	'tickets.getEvent': z.looseObject({
		product: z
			.looseObject({
				name: z.string().nullish(),
				id: z.union([value]).nullish(),
			})
			.nullish(),
		start_event_date: z.union([numeric]).nullish(),
		end_event_date: z.union([numeric]).nullish(),
		lots: z
			.array(
				z.looseObject({
					id: z.union([value]).nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'tickets.listParticipants': z.looseObject({
		items: z.array(
			z.looseObject({
				buyer: z
					.looseObject({
						ucode: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				participant: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						document: z.string().nullish(),
						phone: z.union([z.string(), numeric]).nullish(),
					})
					.nullish(),
				eticket: z
					.looseObject({
						ticket_qr_code: z.string().nullish(),
						current_update: z.union([numeric]).nullish(),
						checkin_status: z.string().nullish(),
						is_blocked: z.boolean().nullish(),
						ticket_status: z.string().nullish(),
						ticket_type: z.string().nullish(),
						id: z.union([value]).nullish(),
						checkin_url: z.string().nullish(),
					})
					.nullish(),
				lot: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				product: z
					.looseObject({
						id: z.union([value]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		page_info: z
			.looseObject({
				results_per_page: numeric.nullish(),
				next_page_token: z.string().nullish(),
				total_results: numeric.nullish(),
			})
			.nullish(),
	}),
} as const;
