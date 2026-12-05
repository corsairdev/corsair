import { z } from 'zod';

export const FRAUDLABSPRO_PAYMENT_MODES = [
	'creditcard',
	'paypal',
	'cod',
	'bankdeposit',
	'giftcard',
	'crypto',
	'wired',
	'others',
] as const;

export const FRAUDLABSPRO_SHIP_METHODS = [
	'standard_delivery',
	'local_pickup',
] as const;

export const FRAUDLABSPRO_ORDER_FEEDBACK_ACTIONS = [
	'APPROVE',
	'REJECT',
	'REJECT_BLACKLIST',
	'IGNORE',
] as const;

export const FRAUDLABSPRO_USER_FEEDBACK_ACTIONS = [
	'APPROVE',
	'REJECT',
	'REJECT_BLACKLIST',
] as const;

const OrderItemInputSchema = z.object({
	sku: z.string().min(1).describe('Product SKU.'),
	quantity: z
		.number()
		.int()
		.positive()
		.describe('Quantity purchased for this item.'),
	price: z.number().nonnegative().describe('Unit price of the item.'),
	type: z
		.string()
		.optional()
		.describe('Item type such as physical, virtual, or downloadable.'),
	name: z.string().optional().describe('Product name.'),
	purchase_type: z
		.string()
		.optional()
		.describe(
			'Custom purchase category such as one-time purchase, subscription, or renewal.',
		),
});

export type OrderItemInput = z.input<typeof OrderItemInputSchema>;

const IpGeolocationSchema = z
	.object({
		ip: z.string().nullish(),
		continent: z.string().nullish(),
		country_code: z.string().nullish(),
		country_name: z.string().nullish(),
		region: z.string().nullish(),
		city: z.string().nullish(),
		latitude: z.union([z.number(), z.string()]).nullish(),
		longitude: z.union([z.number(), z.string()]).nullish(),
		zip_code: z.string().nullish(),
		timezone: z.string().nullish(),
		isp_name: z.string().nullish(),
		domain: z.string().nullish(),
		netspeed: z.string().nullish(),
		mobile_mnc: z.string().nullish(),
		mobile_mcc: z.string().nullish(),
		mobile_brand: z.string().nullish(),
		elevation: z.union([z.number(), z.string()]).nullish(),
		usage_type: z.union([z.string(), z.array(z.string())]).nullish(),
		is_proxy: z.boolean().nullish(),
		proxy_type: z.string().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const BillingAddressResultSchema = z
	.object({
		ip_distance_in_km: z.union([z.number(), z.string()]).nullish(),
		ip_distance_in_mile: z.union([z.number(), z.string()]).nullish(),
		distance_in_km: z.union([z.number(), z.string()]).nullish(),
		distance_in_mile: z.union([z.number(), z.string()]).nullish(),
		is_ip_country_match: z.boolean().nullish(),
	})
	.loose();

const ShippingAddressResultSchema = z
	.object({
		is_address_ship_forward: z.boolean().nullish(),
		is_bill_city_match: z.boolean().nullish(),
		is_bill_state_match: z.boolean().nullish(),
		is_bill_country_match: z.boolean().nullish(),
		is_bill_postcode_match: z.boolean().nullish(),
		is_export_controlled_country: z.boolean().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const EmailAddressResultSchema = z
	.object({
		is_free: z.boolean().nullish(),
		is_disposable: z.boolean().nullish(),
		is_domain_exist: z.boolean().nullish(),
		is_domain_exists: z.boolean().nullish(),
		is_new_domain_name: z.boolean().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const PhoneNumberResultSchema = z
	.object({
		is_disposable: z.boolean().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const UsernameResultSchema = z
	.object({
		is_high_risk: z.boolean().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const CreditCardResultSchema = z
	.object({
		card_brand: z.string().nullish(),
		card_type: z.string().nullish(),
		card_subtype: z.string().nullish(),
		card_issuing_bank: z.string().nullish(),
		card_issuing_country: z.string().nullish(),
		is_prepaid: z.boolean().nullish(),
		is_bin_exist: z.boolean().nullish(),
		is_bin_country_match: z.boolean().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const DeviceResultSchema = z
	.object({
		browser: z.string().nullish(),
		device_type: z.string().nullish(),
		operating_system: z.string().nullish(),
		is_malware_exploit: z.boolean().nullish(),
		is_in_blacklist: z.boolean().nullish(),
	})
	.loose();

const CountryCodeSchema = z
	.string()
	.regex(/^[A-Za-z]{2}$/, 'Must be a 2-letter ISO-3166 alpha-2 country code');

const OrdersScreenInputSchema = z.object({
	ip: z
		.string()
		.min(1)
		.describe('IPv4 or IPv6 address of the online transaction.'),
	last_name: z.string().optional(),
	first_name: z.string().optional(),
	bill_to: z.string().optional().describe('Billing recipient or company name.'),
	bill_addr: z.string().optional(),
	bill_city: z.string().optional(),
	bill_state: z.string().optional(),
	bill_country: CountryCodeSchema.optional().describe(
		'ISO-3166 alpha-2 billing country code, such as US.',
	),
	bill_zip_code: z.string().optional(),
	ship_last_name: z.string().optional(),
	ship_first_name: z.string().optional(),
	ship_addr: z.string().optional(),
	ship_city: z.string().optional(),
	ship_state: z.string().optional(),
	ship_country: CountryCodeSchema.optional().describe(
		'ISO-3166 alpha-2 shipping country code, such as US.',
	),
	ship_zip_code: z.string().optional(),
	ship_method: z
		.enum(FRAUDLABSPRO_SHIP_METHODS)
		.optional()
		.describe('Order shipping method.'),
	user_phone: z
		.string()
		.optional()
		.describe(
			'User phone number in international format, such as +11234567890.',
		),
	email: z.string().optional().describe('User email address.'),
	email_hash: z
		.string()
		.optional()
		.describe('SHA2 hash of the user email address when email is omitted.'),
	email_domain: z
		.string()
		.optional()
		.describe('Domain of the user email address when email is omitted.'),
	username: z.string().optional(),
	bin_no: z
		.string()
		.regex(/^(?:\d{6}|\d{8})$/, 'BIN must be 6 or 8 digits')
		.optional()
		.describe('First 6 or 8 digits of the credit card number.'),
	card_hash: z
		.string()
		.optional()
		.describe('SHA2 hash of the credit card number.'),
	avs_result: z
		.string()
		.length(1)
		.optional()
		.describe('Single-character AVS result from the card processor.'),
	cvv_result: z
		.string()
		.length(1)
		.optional()
		.describe(
			'Single-character CVV2 result from the card processor (not the card CVV code).',
		),
	user_order_id: z
		.string()
		.min(1)
		.max(15)
		.optional()
		.describe('Merchant order identifier (maximum 15 characters).'),
	amount: z
		.number()
		.min(0)
		.max(10_000_000)
		.optional()
		.describe('Transaction amount (maximum 10,000,000).'),
	quantity: z
		.number()
		.int()
		.min(0)
		.max(100_000)
		.optional()
		.describe('Total item quantity (maximum 100,000).'),
	currency: z
		.string()
		.regex(/^[A-Za-z]{3}$/, 'Must be a 3-letter ISO-4217 currency code')
		.optional()
		.describe('ISO-4217 3-letter currency code, such as USD.'),
	department: z.string().optional(),
	items: z
		.array(OrderItemInputSchema)
		.min(1)
		.optional()
		.describe(
			'Items purchased in the order. Free Micro plan supports up to 3 items.',
		),
	payment_gateway: z.string().optional(),
	payment_mode: z
		.enum(FRAUDLABSPRO_PAYMENT_MODES)
		.optional()
		.describe('Payment method used for the transaction.'),
	coupon_code: z.string().optional(),
	flp_checksum: z
		.string()
		.optional()
		.describe(
			'Device validation checksum from FraudLabs Pro Agent JavaScript.',
		),
});

export type OrdersScreenInput = z.input<typeof OrdersScreenInputSchema>;

const OrdersScreenResponseSchema = z
	.object({
		ip_geolocation: IpGeolocationSchema.nullish(),
		billing_address: BillingAddressResultSchema.nullish(),
		shipping_address: ShippingAddressResultSchema.nullish(),
		email_address: EmailAddressResultSchema.nullish(),
		phone_number: PhoneNumberResultSchema.nullish(),
		username: UsernameResultSchema.nullish(),
		credit_card: CreditCardResultSchema.nullish(),
		device: DeviceResultSchema.nullish(),
		user_order_id: z.string().nullish(),
		fraudlabspro_id: z.string().nullish(),
		fraudlabspro_score: z.number().nullish(),
		fraudlabspro_status: z.string().nullish(),
		fraudlabspro_rules: z.array(z.string()).nullish(),
		api_version: z.string().nullish(),
		remaining_credits: z.number().nullish(),
	})
	.loose();

export type OrdersScreenResponse = z.output<typeof OrdersScreenResponseSchema>;

const OrdersGetResultInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('FraudLabs Pro transaction ID or merchant order ID.'),
});

export type OrdersGetResultInput = z.input<typeof OrdersGetResultInputSchema>;

const OrdersGetResultResponseSchema = OrdersScreenResponseSchema;

export type OrdersGetResultResponse = z.output<
	typeof OrdersGetResultResponseSchema
>;

const OrdersFeedbackInputSchema = z.object({
	id: z.string().min(1).describe('FraudLabs Pro transaction ID to update.'),
	action: z
		.enum(FRAUDLABSPRO_ORDER_FEEDBACK_ACTIONS)
		.describe('Review decision for the transaction.'),
	note: z
		.string()
		.optional()
		.describe('Optional note for the feedback request.'),
});

export type OrdersFeedbackInput = z.input<typeof OrdersFeedbackInputSchema>;

const OrdersFeedbackResponseSchema = z
	.object({
		fraudlabspro_id: z.string().nullish(),
	})
	.loose();

export type OrdersFeedbackResponse = z.output<
	typeof OrdersFeedbackResponseSchema
>;

const PaymentsFeedbackInputSchema = z.object({
	email: z
		.string()
		.min(1)
		.describe('Email address associated with the payment order.'),
	status: z
		.string()
		.min(1)
		.describe(
			'Final payment status from the payment gateway, such as declined or approved.',
		),
	message: z
		.string()
		.min(1)
		.describe('Message returned by the payment gateway.'),
	fraudlabspro_id: z
		.string()
		.min(1)
		.optional()
		.describe('FraudLabs Pro transaction ID generated by orders.screen.'),
});

export type PaymentsFeedbackInput = z.input<typeof PaymentsFeedbackInputSchema>;

const PaymentsFeedbackResponseSchema = z
	.object({
		result: z.string().nullish(),
	})
	.loose();

export type PaymentsFeedbackResponse = z.output<
	typeof PaymentsFeedbackResponseSchema
>;

const UsersScreenInputSchema = z.object({
	email: z.string().min(1).describe('User email address.'),
	ip: z.string().min(1).describe('IPv4 or IPv6 address of the user.'),
	flp_checksum: z
		.string()
		.optional()
		.describe(
			'Device validation checksum from FraudLabs Pro Agent JavaScript.',
		),
	last_name: z.string().optional(),
	first_name: z.string().optional(),
	phone: z
		.string()
		.optional()
		.describe(
			'User phone number in international format, such as +11234567890.',
		),
});

export type UsersScreenInput = z.input<typeof UsersScreenInputSchema>;

const UsersScreenResponseSchema = z
	.object({
		user_score: z.number().nullish(),
		user_transaction_id: z.string().nullish(),
		user_transaction_status: z.string().nullish(),
		reason: z.array(z.string()).nullish(),
	})
	.loose();

export type UsersScreenResponse = z.output<typeof UsersScreenResponseSchema>;

const UsersGetResultInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('Unique user screening transaction ID returned by users.screen.'),
});

export type UsersGetResultInput = z.input<typeof UsersGetResultInputSchema>;

const UsersGetResultResponseSchema = z
	.object({
		ip_geolocation: IpGeolocationSchema.nullish(),
		email_address: EmailAddressResultSchema.nullish(),
		phone_number: PhoneNumberResultSchema.nullish(),
		device: DeviceResultSchema.nullish(),
		user_score: z.number().nullish(),
		user_transaction_id: z.string().nullish(),
		user_transaction_status: z.string().nullish(),
		user_transaction_rules: z.array(z.string()).nullish(),
	})
	.loose();

export type UsersGetResultResponse = z.output<
	typeof UsersGetResultResponseSchema
>;

const UsersFeedbackInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('Unique user screening transaction ID returned by users.screen.'),
	action: z
		.enum(FRAUDLABSPRO_USER_FEEDBACK_ACTIONS)
		.describe('Review decision for the user transaction.'),
	reason: z.string().min(1).describe('Reason for the feedback decision.'),
});

export type UsersFeedbackInput = z.input<typeof UsersFeedbackInputSchema>;

const UsersFeedbackResponseSchema = z
	.object({
		user_transaction_id: z.string().nullish(),
	})
	.loose();

export type UsersFeedbackResponse = z.output<
	typeof UsersFeedbackResponseSchema
>;

const VerificationSendInputSchema = z.object({
	tel: z
		.string()
		.regex(
			/^\+\d{2,15}$/,
			'Phone number must be in E.164 format starting with + and digits only',
		)
		.describe(
			'Recipient mobile phone number in E.164 format, such as +12015550123. Use +11 for sandbox testing.',
		),
	mesg: z
		.string()
		.min(1)
		.max(140)
		.refine(
			(value) => value.includes('<otp>'),
			'Message template must include the <otp> placeholder',
		)
		.refine(
			(value) => !/https?:\/\//i.test(value),
			'Message template must not contain a URL',
		)
		.describe(
			'SMS message template containing the <otp> placeholder (max 140 characters, no URLs).',
		),
	country_code: CountryCodeSchema.optional().describe(
		'Optional ISO-3166 alpha-2 country code for phone validation.',
	),
	otp_timeout: z
		.number()
		.int()
		.min(15)
		.max(86400)
		.optional()
		.describe('OTP expiration in seconds (15 to 86400). Defaults to 3600.'),
});

export type VerificationSendInput = z.input<typeof VerificationSendInputSchema>;

const VerificationSendResponseSchema = z
	.object({
		tran_id: z.string().nullish(),
		credits_remaining: z.union([z.string(), z.number()]).nullish(),
	})
	.loose();

export type VerificationSendResponse = z.output<
	typeof VerificationSendResponseSchema
>;

const VerificationGetResultInputSchema = z.object({
	tran_id: z
		.string()
		.min(1)
		.describe('20-character transaction ID returned by verification.send.'),
	otp: z.string().min(1).describe('OTP code entered by the recipient.'),
});

export type VerificationGetResultInput = z.input<
	typeof VerificationGetResultInputSchema
>;

const VerificationGetResultResponseSchema = z
	.object({
		result: z.string().nullish(),
	})
	.loose();

export type VerificationGetResultResponse = z.output<
	typeof VerificationGetResultResponseSchema
>;

export type FraudLabsProEndpointInputs = {
	ordersScreen: OrdersScreenInput;
	ordersGetResult: OrdersGetResultInput;
	ordersFeedback: OrdersFeedbackInput;
	paymentsFeedback: PaymentsFeedbackInput;
	usersScreen: UsersScreenInput;
	usersGetResult: UsersGetResultInput;
	usersFeedback: UsersFeedbackInput;
	verificationSend: VerificationSendInput;
	verificationGetResult: VerificationGetResultInput;
};

export type FraudLabsProEndpointOutputs = {
	ordersScreen: OrdersScreenResponse;
	ordersGetResult: OrdersGetResultResponse;
	ordersFeedback: OrdersFeedbackResponse;
	paymentsFeedback: PaymentsFeedbackResponse;
	usersScreen: UsersScreenResponse;
	usersGetResult: UsersGetResultResponse;
	usersFeedback: UsersFeedbackResponse;
	verificationSend: VerificationSendResponse;
	verificationGetResult: VerificationGetResultResponse;
};

export const FraudLabsProEndpointInputSchemas = {
	ordersScreen: OrdersScreenInputSchema,
	ordersGetResult: OrdersGetResultInputSchema,
	ordersFeedback: OrdersFeedbackInputSchema,
	paymentsFeedback: PaymentsFeedbackInputSchema,
	usersScreen: UsersScreenInputSchema,
	usersGetResult: UsersGetResultInputSchema,
	usersFeedback: UsersFeedbackInputSchema,
	verificationSend: VerificationSendInputSchema,
	verificationGetResult: VerificationGetResultInputSchema,
} as const;

export const FraudLabsProEndpointOutputSchemas = {
	ordersScreen: OrdersScreenResponseSchema,
	ordersGetResult: OrdersGetResultResponseSchema,
	ordersFeedback: OrdersFeedbackResponseSchema,
	paymentsFeedback: PaymentsFeedbackResponseSchema,
	usersScreen: UsersScreenResponseSchema,
	usersGetResult: UsersGetResultResponseSchema,
	usersFeedback: UsersFeedbackResponseSchema,
	verificationSend: VerificationSendResponseSchema,
	verificationGetResult: VerificationGetResultResponseSchema,
} as const;
