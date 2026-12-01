import { z } from 'zod';

// Generated from MX Platform API v20260929 OpenAPI. Input variants are strict; response variants preserve documented extensibility.

export const BinaryStatementSchema = z
	.object({
		kind: z.literal('binary'),
		contentType: z.string().nullable(),
		base64: z.string(),
		byteLength: z.number().int().nonnegative(),
	})
	.strict();

export const ACHReturnCreateParamsV20111101Schema = z.lazy(() =>
	z.object({
		account_number_last_4: z.string().optional(),
		account_guid: z.string(),
		ach_initiated_at: z.string().nullable().optional(),
		corrected_account_number: z.string().nullable().optional(),
		corrected_routing_number: z.string().nullable().optional(),
		external_customer_guid: z.string().optional(),
		id: z.string(),
		member_guid: z.string(),
		return_account_number: z.string().optional(),
		return_code: z.string(),
		return_notes: z.string().optional(),
		return_routing_number: z.string().optional(),
		returned_at: z.string().optional(),
		sec_code: z.string().optional(),
		transaction_amount: z.number().optional(),
		transaction_amount_range: z.string().optional(),
		user_guid: z.string(),
	}),
);
export const ACHReturnCreateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_number_last_4: z.string().optional(),
			account_guid: z.string(),
			ach_initiated_at: z.string().nullable().optional(),
			corrected_account_number: z.string().nullable().optional(),
			corrected_routing_number: z.string().nullable().optional(),
			external_customer_guid: z.string().optional(),
			id: z.string(),
			member_guid: z.string(),
			return_account_number: z.string().optional(),
			return_code: z.string(),
			return_notes: z.string().optional(),
			return_routing_number: z.string().optional(),
			returned_at: z.string().optional(),
			sec_code: z.string().optional(),
			transaction_amount: z.number().optional(),
			transaction_amount_range: z.string().optional(),
			user_guid: z.string(),
		})
		.strict(),
);
export const ACHReturnListResponseSchema = z.lazy(() =>
	z
		.object({
			ach_returns: z.array(z.lazy(() => ACHReturnV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const ACHReturnListResponseInputSchema = z.lazy(() =>
	z
		.object({
			ach_returns: z.array(z.lazy(() => ACHReturnV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const ACHReturnResponseSchema = z.lazy(() =>
	z.object({ ach_return: z.lazy(() => ACHReturnV20111101Schema) }).strict(),
);
export const ACHReturnResponseInputSchema = z.lazy(() =>
	z
		.object({ ach_return: z.lazy(() => ACHReturnV20111101InputSchema) })
		.strict(),
);
export const ACHReturnV20111101Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			account_number_last_4: z.string().nullable(),
			account_type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			ach_initiated_at: z.string().nullable(),
			client_guid: z.string(),
			corrected_account_number: z.string().nullable(),
			corrected_routing_number: z.string().nullable(),
			created_at: z.string(),
			customer_id: z.string().nullable(),
			guid: z.string(),
			id: z.string(),
			institution_guid: z.string(),
			investigation_notes: z.string().nullable(),
			member_guid: z.string(),
			processing_errors: z.string().nullable(),
			resolution_code: z.string().nullable(),
			resolution_detail: z.string().nullable(),
			resolved_status_at: z.string().nullable(),
			return_account_number: z.string().nullable(),
			return_code: z.string(),
			return_notes: z.string().nullable(),
			return_routing_number: z.string().nullable(),
			return_status: z.string().nullable(),
			returned_at: z.string().nullable(),
			sec_code: z.string().nullable(),
			started_processing_at: z.string().nullable(),
			submitted_at: z.string().nullable(),
			transaction_amount: z.number().nullable(),
			updated_at: z.string(),
			user_guid: z.string(),
		})
		.strict(),
);
export const ACHReturnV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			account_number_last_4: z.string().nullable(),
			account_type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			ach_initiated_at: z.string().nullable(),
			client_guid: z.string(),
			corrected_account_number: z.string().nullable(),
			corrected_routing_number: z.string().nullable(),
			created_at: z.string(),
			customer_id: z.string().nullable(),
			guid: z.string(),
			id: z.string(),
			institution_guid: z.string(),
			investigation_notes: z.string().nullable(),
			member_guid: z.string(),
			processing_errors: z.string().nullable(),
			resolution_code: z.string().nullable(),
			resolution_detail: z.string().nullable(),
			resolved_status_at: z.string().nullable(),
			return_account_number: z.string().nullable(),
			return_code: z.string(),
			return_notes: z.string().nullable(),
			return_routing_number: z.string().nullable(),
			return_status: z.string().nullable(),
			returned_at: z.string().nullable(),
			sec_code: z.string().nullable(),
			started_processing_at: z.string().nullable(),
			submitted_at: z.string().nullable(),
			transaction_amount: z.number().nullable(),
			updated_at: z.string(),
			user_guid: z.string(),
		})
		.strict(),
);
export const AccountBalancesV20260929Schema = z.lazy(() =>
	z
		.object({
			available_balance: z.number().nullable(),
			balance: z.number().nullable(),
			cash_balance: z.number().nullable(),
			margin_balance: z.number().nullable(),
			minimum_balance: z.number().nullable(),
			original_balance: z.number().nullable(),
			payoff_balance: z.number().nullable(),
			statement_balance: z.number().nullable(),
		})
		.strict(),
);
export const AccountBalancesV20260929InputSchema = z.lazy(() =>
	z
		.object({
			available_balance: z.number().nullable(),
			balance: z.number().nullable(),
			cash_balance: z.number().nullable(),
			margin_balance: z.number().nullable(),
			minimum_balance: z.number().nullable(),
			original_balance: z.number().nullable(),
			payoff_balance: z.number().nullable(),
			statement_balance: z.number().nullable(),
		})
		.strict(),
);
export const AccountBaseV20260929Schema = z.lazy(() =>
	z.object({
		account_number_display: z.string().nullable(),
		current_balance: z.number().nullable(),
		subtype: z.string().nullable(),
		type: z.union([
			z.literal('ANY'),
			z.literal('CASH'),
			z.literal('CHECKING'),
			z.literal('CHECKING_LINE_OF_CREDIT'),
			z.literal('CREDIT_CARD'),
			z.literal('DIGITAL_WALLET'),
			z.literal('LOAN'),
			z.literal('LINE_OF_CREDIT'),
			z.literal('SAVINGS'),
			z.literal('INVESTMENT'),
			z.literal('MORTGAGE'),
			z.literal('INSURANCE'),
			z.literal('PREPAID'),
			z.literal('PROPERTY'),
			z.literal(null),
		]),
		guid: z.string().nullable(),
		id: z.string().nullable(),
		name: z.string().nullable(),
		nickname: z.string().nullable(),
		self: z.string(),
		metadata: z.string().nullable(),
	}),
);
export const AccountBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_number_display: z.string().nullable(),
			current_balance: z.number().nullable(),
			subtype: z.string().nullable(),
			type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			name: z.string().nullable(),
			nickname: z.string().nullable(),
			self: z.string(),
			metadata: z.string().nullable(),
		})
		.strict(),
);
export const AccountCreateParamsV20260929Schema = z.lazy(() =>
	z.object({
		account_subtype: z.string().nullable().optional(),
		account_type: z.union([
			z.literal('ANY'),
			z.literal('CASH'),
			z.literal('CHECKING'),
			z.literal('CHECKING_LINE_OF_CREDIT'),
			z.literal('CREDIT_CARD'),
			z.literal('DIGITAL_WALLET'),
			z.literal('LOAN'),
			z.literal('LINE_OF_CREDIT'),
			z.literal('SAVINGS'),
			z.literal('INVESTMENT'),
			z.literal('MORTGAGE'),
			z.literal('INSURANCE'),
			z.literal('PREPAID'),
			z.literal('PROPERTY'),
			z.literal(null),
		]),
		apr: z.number().optional(),
		apy: z.number().optional(),
		available_balance: z.number().optional(),
		balance: z.number().optional(),
		cash_surrender_value: z.number().optional(),
		credit_limit: z.number().optional(),
		currency_code: z.string().nullable().optional(),
		death_benefit: z.number().int().optional(),
		interest_rate: z.number().optional(),
		is_business: z.boolean().optional(),
		is_closed: z.boolean().optional(),
		is_hidden: z.boolean().optional(),
		loan_amount: z.number().optional(),
		metadata: z.string().optional(),
		name: z.string(),
		nickname: z.string().optional(),
		original_balance: z.number().optional(),
		property_type: z
			.union([
				z.literal('APPLIANCES'),
				z.literal('ART'),
				z.literal('COMPUTER'),
				z.literal('ELECTRONICS'),
				z.literal('FURNITURE'),
				z.literal('JEWELRY'),
				z.literal('MISCELLANEOUS'),
				z.literal('REAL_ESTATE'),
				z.literal('SPORTS_EQUIPMENT'),
				z.literal('VEHICLE'),
			])
			.optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const AccountCreateParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_subtype: z.string().nullable().optional(),
			account_type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			apr: z.number().optional(),
			apy: z.number().optional(),
			available_balance: z.number().optional(),
			balance: z.number().optional(),
			cash_surrender_value: z.number().optional(),
			credit_limit: z.number().optional(),
			currency_code: z.string().nullable().optional(),
			death_benefit: z.number().int().optional(),
			interest_rate: z.number().optional(),
			is_business: z.boolean().optional(),
			is_closed: z.boolean().optional(),
			is_hidden: z.boolean().optional(),
			loan_amount: z.number().optional(),
			metadata: z.string().optional(),
			name: z.string(),
			nickname: z.string().optional(),
			original_balance: z.number().optional(),
			property_type: z
				.union([
					z.literal('APPLIANCES'),
					z.literal('ART'),
					z.literal('COMPUTER'),
					z.literal('ELECTRONICS'),
					z.literal('FURNITURE'),
					z.literal('JEWELRY'),
					z.literal('MISCELLANEOUS'),
					z.literal('REAL_ESTATE'),
					z.literal('SPORTS_EQUIPMENT'),
					z.literal('VEHICLE'),
				])
				.optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const AccountListResponseSchema = z.lazy(() =>
	z
		.object({
			accounts: z.array(z.lazy(() => AccountV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const AccountListResponseInputSchema = z.lazy(() =>
	z
		.object({
			accounts: z.array(z.lazy(() => AccountV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const AccountNumberAchV20260929Schema = z.lazy(() =>
	z
		.object({
			account_number: z.string().nullable(),
			routing_number: z.string().nullable(),
		})
		.strict(),
);
export const AccountNumberAchV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_number: z.string().nullable(),
			routing_number: z.string().nullable(),
		})
		.strict(),
);
export const AccountNumberBaseV20260929Schema = z.lazy(() =>
	z.object({
		guid: z.string().nullable(),
		ach: z.union([
			z.lazy(() => AccountNumberAchV20260929Schema),
			/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
		]),
		eft: z.union([
			z.lazy(() => AccountNumberEftV20260929Schema),
			/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
		]),
	}),
);
export const AccountNumberBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			ach: z.union([
				z.lazy(() => AccountNumberAchV20260929InputSchema),
				/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
			]),
			eft: z.union([
				z.lazy(() => AccountNumberEftV20260929InputSchema),
				/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
			]),
		})
		.strict(),
);
export const AccountNumberDetailsV20260929Schema = z.lazy(() =>
	z
		.object({
			loan_guarantor: z.string().nullable(),
			loan_reference_number: z.string().nullable(),
			passed_validation: z.boolean().nullable(),
		})
		.strict(),
);
export const AccountNumberDetailsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			loan_guarantor: z.string().nullable(),
			loan_reference_number: z.string().nullable(),
			passed_validation: z.boolean().nullable(),
		})
		.strict(),
);
export const AccountNumberEftV20260929Schema = z.lazy(() =>
	z
		.object({
			account_number: z.string().nullable(),
			institution_number: z.string().nullable(),
			transit_number: z.string().nullable(),
		})
		.strict(),
);
export const AccountNumberEftV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_number: z.string().nullable(),
			institution_number: z.string().nullable(),
			transit_number: z.string().nullable(),
		})
		.strict(),
);
export const AccountNumberListResponseSchema = z.lazy(() =>
	z
		.object({
			account_numbers: z.array(z.lazy(() => AccountNumberV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const AccountNumberListResponseInputSchema = z.lazy(() =>
	z
		.object({
			account_numbers: z.array(z.lazy(() => AccountNumberV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const AccountNumberV20260929Schema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			ach: z.union([
				z.lazy(() => AccountNumberAchV20260929Schema),
				/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
			]),
			eft: z.union([
				z.lazy(() => AccountNumberEftV20260929Schema),
				/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
			]),
			details: z.lazy(() => AccountNumberDetailsV20260929Schema),
			account: z.lazy(() => AccountBaseV20260929Schema).optional(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const AccountNumberV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			ach: z.union([
				z.lazy(() => AccountNumberAchV20260929InputSchema),
				/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
			]),
			eft: z.union([
				z.lazy(() => AccountNumberEftV20260929InputSchema),
				/* `unknown` is needed because the OpenAPI contract has no constraining shape. */ z.unknown(),
			]),
			details: z.lazy(() => AccountNumberDetailsV20260929InputSchema),
			account: z.lazy(() => AccountBaseV20260929InputSchema).optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const AccountOwnerAddressV20260929Schema = z.lazy(() =>
	z
		.object({
			street: z.string().nullable(),
			city: z.string().nullable(),
			state: z.string().nullable(),
			postal_code: z.string().nullable(),
			country: z.string().nullable().optional(),
		})
		.strict(),
);
export const AccountOwnerAddressV20260929InputSchema = z.lazy(() =>
	z
		.object({
			street: z.string().nullable(),
			city: z.string().nullable(),
			state: z.string().nullable(),
			postal_code: z.string().nullable(),
			country: z.string().nullable().optional(),
		})
		.strict(),
);
export const AccountOwnerBaseV20260929Schema = z.lazy(() =>
	z.object({
		guid: z.string().nullable(),
		names: z.array(z.lazy(() => AccountOwnerNameV20260929Schema)),
		addresses: z.array(z.lazy(() => AccountOwnerAddressV20260929Schema)),
		phone_numbers: z.array(
			z.lazy(() => AccountOwnerPhoneNumberV20260929Schema),
		),
		emails: z.array(z.lazy(() => AccountOwnerEmailV20260929Schema)),
	}),
);
export const AccountOwnerBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			names: z.array(z.lazy(() => AccountOwnerNameV20260929InputSchema)),
			addresses: z.array(z.lazy(() => AccountOwnerAddressV20260929InputSchema)),
			phone_numbers: z.array(
				z.lazy(() => AccountOwnerPhoneNumberV20260929InputSchema),
			),
			emails: z.array(z.lazy(() => AccountOwnerEmailV20260929InputSchema)),
		})
		.strict(),
);
export const AccountOwnerEmailV20260929Schema = z.lazy(() =>
	z.object({ email: z.string() }).strict(),
);
export const AccountOwnerEmailV20260929InputSchema = z.lazy(() =>
	z.object({ email: z.string() }).strict(),
);
export const AccountOwnerListResponseSchema = z.lazy(() =>
	z
		.object({
			account_owners: z.array(z.lazy(() => AccountOwnerV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const AccountOwnerListResponseInputSchema = z.lazy(() =>
	z
		.object({
			account_owners: z.array(z.lazy(() => AccountOwnerV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const AccountOwnerNameV20260929Schema = z.lazy(() =>
	z
		.object({
			name: z.string().nullable(),
			first_name: z.string().nullable(),
			last_name: z.string().nullable(),
		})
		.strict(),
);
export const AccountOwnerNameV20260929InputSchema = z.lazy(() =>
	z
		.object({
			name: z.string().nullable(),
			first_name: z.string().nullable(),
			last_name: z.string().nullable(),
		})
		.strict(),
);
export const AccountOwnerPhoneNumberV20260929Schema = z.lazy(() =>
	z.object({ phone: z.string() }).strict(),
);
export const AccountOwnerPhoneNumberV20260929InputSchema = z.lazy(() =>
	z.object({ phone: z.string() }).strict(),
);
export const AccountOwnerV20260929Schema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			names: z.array(z.lazy(() => AccountOwnerNameV20260929Schema)),
			addresses: z.array(z.lazy(() => AccountOwnerAddressV20260929Schema)),
			phone_numbers: z.array(
				z.lazy(() => AccountOwnerPhoneNumberV20260929Schema),
			),
			emails: z.array(z.lazy(() => AccountOwnerEmailV20260929Schema)),
			account: z.lazy(() => AccountBaseV20260929Schema).optional(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const AccountOwnerV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			names: z.array(z.lazy(() => AccountOwnerNameV20260929InputSchema)),
			addresses: z.array(z.lazy(() => AccountOwnerAddressV20260929InputSchema)),
			phone_numbers: z.array(
				z.lazy(() => AccountOwnerPhoneNumberV20260929InputSchema),
			),
			emails: z.array(z.lazy(() => AccountOwnerEmailV20260929InputSchema)),
			account: z.lazy(() => AccountBaseV20260929InputSchema).optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const AccountResponseSchema = z.lazy(() =>
	z.object({ account: z.lazy(() => AccountV20260929Schema) }).strict(),
);
export const AccountResponseInputSchema = z.lazy(() =>
	z.object({ account: z.lazy(() => AccountV20260929InputSchema) }).strict(),
);
export const AccountUpdateParamsV20260929Schema = z.lazy(() =>
	z.object({
		account_subtype: z.string().nullable().optional(),
		account_type: z
			.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			])
			.optional(),
		apr: z.number().nullable().optional(),
		apy: z.number().optional(),
		available_balance: z.number().optional(),
		balance: z.number().optional(),
		cash_surrender_value: z.number().optional(),
		credit_limit: z.number().nullable().optional(),
		currency_code: z.string().nullable().optional(),
		death_benefit: z.number().int().optional(),
		interest_rate: z.number().optional(),
		is_business: z.boolean().optional(),
		is_closed: z.boolean().optional(),
		is_hidden: z.boolean().optional(),
		loan_amount: z.number().optional(),
		metadata: z.string().optional(),
		name: z.string().optional(),
		nickname: z.string().optional(),
		original_balance: z.number().optional(),
		property_type: z.string().optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const AccountUpdateParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_subtype: z.string().nullable().optional(),
			account_type: z
				.union([
					z.literal('ANY'),
					z.literal('CASH'),
					z.literal('CHECKING'),
					z.literal('CHECKING_LINE_OF_CREDIT'),
					z.literal('CREDIT_CARD'),
					z.literal('DIGITAL_WALLET'),
					z.literal('LOAN'),
					z.literal('LINE_OF_CREDIT'),
					z.literal('SAVINGS'),
					z.literal('INVESTMENT'),
					z.literal('MORTGAGE'),
					z.literal('INSURANCE'),
					z.literal('PREPAID'),
					z.literal('PROPERTY'),
					z.literal(null),
				])
				.optional(),
			apr: z.number().nullable().optional(),
			apy: z.number().optional(),
			available_balance: z.number().optional(),
			balance: z.number().optional(),
			cash_surrender_value: z.number().optional(),
			credit_limit: z.number().nullable().optional(),
			currency_code: z.string().nullable().optional(),
			death_benefit: z.number().int().optional(),
			interest_rate: z.number().optional(),
			is_business: z.boolean().optional(),
			is_closed: z.boolean().optional(),
			is_hidden: z.boolean().optional(),
			loan_amount: z.number().optional(),
			metadata: z.string().optional(),
			name: z.string().optional(),
			nickname: z.string().optional(),
			original_balance: z.number().optional(),
			property_type: z.string().optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const AccountV20111101Schema = z.lazy(() =>
	z
		.object({
			account_number: z.string().nullable(),
			account_number_set_by: z.number().int().nullable(),
			account_ownership: z.union([
				z.literal('UNKNOWN'),
				z.literal('INDIVIDUAL'),
				z.literal('JOINT'),
				z.literal('MULTIPLE'),
				z.literal(null),
			]),
			annuity_policy_to_date: z.string().nullable(),
			annuity_provider: z.string().nullable(),
			annuity_term_year: z.number().int().nullable(),
			apr: z.number().nullable(),
			apr_set_by: z.number().int().nullable(),
			apy: z.number().nullable(),
			apy_set_by: z.number().int().nullable(),
			available_balance: z.number().nullable(),
			available_balance_set_by: z.number().int().nullable(),
			available_credit: z.number().nullable(),
			available_credit_set_by: z.number().int().nullable(),
			balance: z.number().nullable(),
			balance_set_by: z.number().int().nullable(),
			calculated_apr: z.number().nullable(),
			cash_balance: z.number().nullable(),
			cash_balance_set_by: z.number().int().nullable(),
			cash_surrender_value: z.number().nullable(),
			cash_surrender_value_set_by: z.number().int().nullable(),
			created_at: z.string(),
			credit_limit: z.number().nullable(),
			credit_limit_set_by: z.number().int().nullable(),
			currency_code: z.string().nullable(),
			currency_code_set_by: z.number().int().nullable(),
			day_payment_is_due: z.number().int().nullable(),
			day_payment_is_due_set_by: z.number().int().nullable(),
			death_benefit: z.number().int().nullable(),
			death_benefit_set_by: z.number().int().nullable(),
			federal_insurance_status: z.union([
				z.literal('UNKNOWN_INSURED'),
				z.literal('INSURED'),
				z.literal('NOT_INSURED'),
				z.literal(null),
			]),
			feed_account_number: z.string().nullable(),
			feed_account_subtype: z.number().int().nullable(),
			feed_account_type: z.number().int().nullable(),
			feed_apr: z.number().nullable(),
			feed_apy: z.number().nullable(),
			feed_available_balance: z.number().nullable(),
			feed_balance: z.number().nullable(),
			feed_cash_balance: z.number().nullable(),
			feed_cash_surrender_value: z.number().nullable(),
			feed_credit_limit: z.number().nullable(),
			feed_currency_code: z.string().nullable(),
			feed_day_payment_is_due: z.number().int().nullable(),
			feed_death_benefit: z.number().int().nullable(),
			feed_holdings_value: z.number().nullable(),
			feed_interest_rate: z.number().nullable(),
			feed_is_business: z.boolean().nullable().optional(),
			feed_is_closed: z.boolean().nullable(),
			feed_last_payment: z.number().nullable(),
			feed_last_payment_at: z.string().nullable(),
			feed_loan_amount: z.number().nullable(),
			feed_matures_on: z.string().nullable(),
			feed_minimum_balance: z.number().nullable(),
			feed_minimum_payment: z.number().nullable(),
			feed_name: z.string().nullable(),
			feed_nickname: z.string().nullable(),
			feed_original_balance: z.number().nullable(),
			feed_payment_due_at: z.string().nullable(),
			feed_payoff_balance: z.number().nullable(),
			feed_routing_number: z.string().nullable(),
			feed_started_on: z.string().nullable(),
			feed_statement_balance: z.number().nullable(),
			feed_total_account_value: z.number().nullable(),
			guid: z.string().nullable(),
			holdings_value: z.number().nullable(),
			holdings_value_set_by: z.number().int().nullable(),
			id: z.string().nullable(),
			imported_at: z.string().nullable(),
			institution_code: z.string().nullable(),
			institution_guid: z.string().nullable(),
			insured_name: z.string().nullable(),
			interest_rate: z.number().nullable(),
			interest_rate_set_by: z.number().int().nullable(),
			is_business: z.boolean().nullable().optional(),
			is_closed: z.boolean(),
			is_closed_set_by: z.number().int().nullable(),
			is_hidden: z.boolean().nullable(),
			is_manual: z.boolean().nullable(),
			last_payment: z.number().nullable(),
			last_payment_at: z.string().nullable(),
			last_payment_at_set_by: z.number().int().nullable(),
			last_payment_set_by: z.number().int().nullable(),
			loan_amount: z.number().nullable(),
			loan_amount_set_by: z.number().int().nullable(),
			margin_balance: z.number().nullable(),
			matures_on: z.string().nullable(),
			matures_on_set_by: z.number().int().nullable(),
			member_guid: z.string().nullable(),
			member_id: z.string().nullable(),
			member_is_managed_by_user: z.boolean().nullable(),
			metadata: z.string().nullable(),
			minimum_balance: z.number().nullable(),
			minimum_balance_set_by: z.number().int().nullable(),
			minimum_payment: z.number().nullable(),
			minimum_payment_set_by: z.number().int().nullable(),
			name: z.string().nullable(),
			name_set_by: z.number().int().nullable(),
			nickname: z.string().nullable(),
			nickname_set_by: z.number().int().nullable(),
			original_balance: z.number().nullable(),
			original_balance_set_by: z.number().int().nullable(),
			pay_out_amount: z.number().nullable(),
			payment_due_at: z.string().nullable(),
			payment_due_at_set_by: z.number().int().nullable(),
			payoff_balance: z.number().nullable(),
			payoff_balance_set_by: z.number().int().nullable(),
			premium_amount: z.number().nullable(),
			property_type: z.union([
				z.literal('APPLIANCES'),
				z.literal('ART'),
				z.literal('COMPUTER'),
				z.literal('ELECTRONICS'),
				z.literal('FURNITURE'),
				z.literal('JEWELRY'),
				z.literal('MISCELLANEOUS'),
				z.literal('REAL_ESTATE'),
				z.literal('SPORTS_EQUIPMENT'),
				z.literal('VEHICLE'),
				z.literal(null),
			]),
			routing_number: z.string().nullable(),
			started_on: z.string().nullable(),
			started_on_set_by: z.number().int().nullable(),
			statement_balance: z.number().nullable(),
			statement_balance_set_by: z.number().int().nullable(),
			subtype: z.string().nullable(),
			subtype_set_by: z.number().int().nullable(),
			today_ugl_amount: z.number().nullable(),
			today_ugl_percentage: z.number().nullable(),
			total_account_value: z.number().nullable(),
			total_account_value_set_by: z.number().int().nullable(),
			total_account_value_ugl: z.number().nullable(),
			type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			type_set_by: z.number().int().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
			user_id: z.string().nullable(),
		})
		.strict(),
);
export const AccountV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_number: z.string().nullable(),
			account_number_set_by: z.number().int().nullable(),
			account_ownership: z.union([
				z.literal('UNKNOWN'),
				z.literal('INDIVIDUAL'),
				z.literal('JOINT'),
				z.literal('MULTIPLE'),
				z.literal(null),
			]),
			annuity_policy_to_date: z.string().nullable(),
			annuity_provider: z.string().nullable(),
			annuity_term_year: z.number().int().nullable(),
			apr: z.number().nullable(),
			apr_set_by: z.number().int().nullable(),
			apy: z.number().nullable(),
			apy_set_by: z.number().int().nullable(),
			available_balance: z.number().nullable(),
			available_balance_set_by: z.number().int().nullable(),
			available_credit: z.number().nullable(),
			available_credit_set_by: z.number().int().nullable(),
			balance: z.number().nullable(),
			balance_set_by: z.number().int().nullable(),
			calculated_apr: z.number().nullable(),
			cash_balance: z.number().nullable(),
			cash_balance_set_by: z.number().int().nullable(),
			cash_surrender_value: z.number().nullable(),
			cash_surrender_value_set_by: z.number().int().nullable(),
			created_at: z.string(),
			credit_limit: z.number().nullable(),
			credit_limit_set_by: z.number().int().nullable(),
			currency_code: z.string().nullable(),
			currency_code_set_by: z.number().int().nullable(),
			day_payment_is_due: z.number().int().nullable(),
			day_payment_is_due_set_by: z.number().int().nullable(),
			death_benefit: z.number().int().nullable(),
			death_benefit_set_by: z.number().int().nullable(),
			federal_insurance_status: z.union([
				z.literal('UNKNOWN_INSURED'),
				z.literal('INSURED'),
				z.literal('NOT_INSURED'),
				z.literal(null),
			]),
			feed_account_number: z.string().nullable(),
			feed_account_subtype: z.number().int().nullable(),
			feed_account_type: z.number().int().nullable(),
			feed_apr: z.number().nullable(),
			feed_apy: z.number().nullable(),
			feed_available_balance: z.number().nullable(),
			feed_balance: z.number().nullable(),
			feed_cash_balance: z.number().nullable(),
			feed_cash_surrender_value: z.number().nullable(),
			feed_credit_limit: z.number().nullable(),
			feed_currency_code: z.string().nullable(),
			feed_day_payment_is_due: z.number().int().nullable(),
			feed_death_benefit: z.number().int().nullable(),
			feed_holdings_value: z.number().nullable(),
			feed_interest_rate: z.number().nullable(),
			feed_is_business: z.boolean().nullable().optional(),
			feed_is_closed: z.boolean().nullable(),
			feed_last_payment: z.number().nullable(),
			feed_last_payment_at: z.string().nullable(),
			feed_loan_amount: z.number().nullable(),
			feed_matures_on: z.string().nullable(),
			feed_minimum_balance: z.number().nullable(),
			feed_minimum_payment: z.number().nullable(),
			feed_name: z.string().nullable(),
			feed_nickname: z.string().nullable(),
			feed_original_balance: z.number().nullable(),
			feed_payment_due_at: z.string().nullable(),
			feed_payoff_balance: z.number().nullable(),
			feed_routing_number: z.string().nullable(),
			feed_started_on: z.string().nullable(),
			feed_statement_balance: z.number().nullable(),
			feed_total_account_value: z.number().nullable(),
			guid: z.string().nullable(),
			holdings_value: z.number().nullable(),
			holdings_value_set_by: z.number().int().nullable(),
			id: z.string().nullable(),
			imported_at: z.string().nullable(),
			institution_code: z.string().nullable(),
			institution_guid: z.string().nullable(),
			insured_name: z.string().nullable(),
			interest_rate: z.number().nullable(),
			interest_rate_set_by: z.number().int().nullable(),
			is_business: z.boolean().nullable().optional(),
			is_closed: z.boolean(),
			is_closed_set_by: z.number().int().nullable(),
			is_hidden: z.boolean().nullable(),
			is_manual: z.boolean().nullable(),
			last_payment: z.number().nullable(),
			last_payment_at: z.string().nullable(),
			last_payment_at_set_by: z.number().int().nullable(),
			last_payment_set_by: z.number().int().nullable(),
			loan_amount: z.number().nullable(),
			loan_amount_set_by: z.number().int().nullable(),
			margin_balance: z.number().nullable(),
			matures_on: z.string().nullable(),
			matures_on_set_by: z.number().int().nullable(),
			member_guid: z.string().nullable(),
			member_id: z.string().nullable(),
			member_is_managed_by_user: z.boolean().nullable(),
			metadata: z.string().nullable(),
			minimum_balance: z.number().nullable(),
			minimum_balance_set_by: z.number().int().nullable(),
			minimum_payment: z.number().nullable(),
			minimum_payment_set_by: z.number().int().nullable(),
			name: z.string().nullable(),
			name_set_by: z.number().int().nullable(),
			nickname: z.string().nullable(),
			nickname_set_by: z.number().int().nullable(),
			original_balance: z.number().nullable(),
			original_balance_set_by: z.number().int().nullable(),
			pay_out_amount: z.number().nullable(),
			payment_due_at: z.string().nullable(),
			payment_due_at_set_by: z.number().int().nullable(),
			payoff_balance: z.number().nullable(),
			payoff_balance_set_by: z.number().int().nullable(),
			premium_amount: z.number().nullable(),
			property_type: z.union([
				z.literal('APPLIANCES'),
				z.literal('ART'),
				z.literal('COMPUTER'),
				z.literal('ELECTRONICS'),
				z.literal('FURNITURE'),
				z.literal('JEWELRY'),
				z.literal('MISCELLANEOUS'),
				z.literal('REAL_ESTATE'),
				z.literal('SPORTS_EQUIPMENT'),
				z.literal('VEHICLE'),
				z.literal(null),
			]),
			routing_number: z.string().nullable(),
			started_on: z.string().nullable(),
			started_on_set_by: z.number().int().nullable(),
			statement_balance: z.number().nullable(),
			statement_balance_set_by: z.number().int().nullable(),
			subtype: z.string().nullable(),
			subtype_set_by: z.number().int().nullable(),
			today_ugl_amount: z.number().nullable(),
			today_ugl_percentage: z.number().nullable(),
			total_account_value: z.number().nullable(),
			total_account_value_set_by: z.number().int().nullable(),
			total_account_value_ugl: z.number().nullable(),
			type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			type_set_by: z.number().int().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
			user_id: z.string().nullable(),
		})
		.strict(),
);
export const AccountV20260929Schema = z.lazy(() =>
	z
		.object({
			account_number_display: z.string().nullable(),
			current_balance: z.number().nullable(),
			subtype: z.string().nullable(),
			type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			name: z.string().nullable(),
			nickname: z.string().nullable(),
			self: z.string(),
			metadata: z.string().nullable(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
			is_business: z.boolean().nullable().optional(),
			feed_is_business: z.boolean().nullable().optional(),
			balances: z.lazy(() => AccountBalancesV20260929Schema),
		})
		.strict(),
);
export const AccountV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_number_display: z.string().nullable(),
			current_balance: z.number().nullable(),
			subtype: z.string().nullable(),
			type: z.union([
				z.literal('ANY'),
				z.literal('CASH'),
				z.literal('CHECKING'),
				z.literal('CHECKING_LINE_OF_CREDIT'),
				z.literal('CREDIT_CARD'),
				z.literal('DIGITAL_WALLET'),
				z.literal('LOAN'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('SAVINGS'),
				z.literal('INVESTMENT'),
				z.literal('MORTGAGE'),
				z.literal('INSURANCE'),
				z.literal('PREPAID'),
				z.literal('PROPERTY'),
				z.literal(null),
			]),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			name: z.string().nullable(),
			nickname: z.string().nullable(),
			self: z.string(),
			metadata: z.string().nullable(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
			is_business: z.boolean().nullable().optional(),
			feed_is_business: z.boolean().nullable().optional(),
			balances: z.lazy(() => AccountBalancesV20260929InputSchema),
		})
		.strict(),
);
export const AccountVerificationListResponseSchema = z.lazy(() =>
	z
		.object({
			account_verifications: z.array(
				z.lazy(() => AccountVerificationV20111101Schema),
			),
		})
		.strict(),
);
export const AccountVerificationListResponseInputSchema = z.lazy(() =>
	z
		.object({
			account_verifications: z.array(
				z.lazy(() => AccountVerificationV20111101InputSchema),
			),
		})
		.strict(),
);
export const AccountVerificationV20111101Schema = z.lazy(() =>
	z
		.object({
			account_name: z.string(),
			account_number: z.string(),
			account_number_guid: z.string().nullable(),
			account_type: z.string(),
			created_at: z.string(),
			institution_code: z.string().nullable(),
			institution_name: z.string().nullable(),
			member_guid: z.string().nullable(),
			micro_deposit_guid: z.string().nullable(),
			routing_number: z.string().nullable(),
			updated_at: z.string(),
			verification_method: z.string(),
			verified_at: z.string().nullable(),
		})
		.strict(),
);
export const AccountVerificationV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_name: z.string(),
			account_number: z.string(),
			account_number_guid: z.string().nullable(),
			account_type: z.string(),
			created_at: z.string(),
			institution_code: z.string().nullable(),
			institution_name: z.string().nullable(),
			member_guid: z.string().nullable(),
			micro_deposit_guid: z.string().nullable(),
			routing_number: z.string().nullable(),
			updated_at: z.string(),
			verification_method: z.string(),
			verified_at: z.string().nullable(),
		})
		.strict(),
);
export const BudgetCreateParamsV20111101Schema = z.lazy(() =>
	z.object({
		category_guid: z.string(),
		parent_guid: z.string().optional(),
		amount: z.number().int().optional(),
		metadata: z.string().optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const BudgetCreateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			category_guid: z.string(),
			parent_guid: z.string().optional(),
			amount: z.number().int().optional(),
			metadata: z.string().optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const BudgetListResponseSchema = z.lazy(() =>
	z
		.object({
			budgets: z.array(z.lazy(() => BudgetV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const BudgetListResponseInputSchema = z.lazy(() =>
	z
		.object({
			budgets: z.array(z.lazy(() => BudgetV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const BudgetResponseSchema = z.lazy(() =>
	z.object({ budget: z.lazy(() => BudgetV20111101Schema) }).strict(),
);
export const BudgetResponseInputSchema = z.lazy(() =>
	z.object({ budget: z.lazy(() => BudgetV20111101InputSchema) }).strict(),
);
export const BudgetUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({
		amount: z.number().int().optional(),
		metadata: z.string().optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const BudgetUpdateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number().int().optional(),
			metadata: z.string().optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const BudgetV20111101Schema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			category_guid: z.string(),
			created_at: z.string(),
			guid: z.string(),
			is_exceeded: z.boolean(),
			is_off_track: z.boolean(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			parent_guid: z.string().nullable(),
			percent_spent: z.number().nullable(),
			projected_spending: z.number(),
			revision: z.number().int(),
			transaction_total: z.number().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const BudgetV20111101InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			category_guid: z.string(),
			created_at: z.string(),
			guid: z.string(),
			is_exceeded: z.boolean(),
			is_off_track: z.boolean(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			parent_guid: z.string().nullable(),
			percent_spent: z.number().nullable(),
			projected_spending: z.number(),
			revision: z.number().int(),
			transaction_total: z.number().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const CategoryCreateParamsV20111101Schema = z.lazy(() =>
	z.object({
		metadata: z.string().optional(),
		name: z.string(),
		parent_guid: z.string(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const CategoryCreateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			metadata: z.string().optional(),
			name: z.string(),
			parent_guid: z.string(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const CategoryListResponseSchema = z.lazy(() =>
	z
		.object({
			categories: z.array(z.lazy(() => CategoryV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const CategoryListResponseInputSchema = z.lazy(() =>
	z
		.object({
			categories: z.array(z.lazy(() => CategoryV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const CategoryResponseSchema = z.lazy(() =>
	z.object({ category: z.lazy(() => CategoryV20111101Schema) }).strict(),
);
export const CategoryResponseInputSchema = z.lazy(() =>
	z.object({ category: z.lazy(() => CategoryV20111101InputSchema) }).strict(),
);
export const CategoryUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({
		metadata: z.string().optional(),
		name: z.string().optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const CategoryUpdateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			metadata: z.string().optional(),
			name: z.string().optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const CategoryV20111101Schema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			is_default: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			parent_guid: z.string().nullable(),
			updated_at: z.string().nullable(),
		})
		.strict(),
);
export const CategoryV20111101InputSchema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			is_default: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			parent_guid: z.string().nullable(),
			updated_at: z.string().nullable(),
		})
		.strict(),
);
export const ChallengeListResponseSchema = z.lazy(() =>
	z
		.object({
			challenges: z.array(z.lazy(() => ChallengeV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const ChallengeListResponseInputSchema = z.lazy(() =>
	z
		.object({
			challenges: z.array(z.lazy(() => ChallengeV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const ChallengeV20111101Schema = z.lazy(() =>
	z
		.object({
			field_name: z.string().nullable(),
			guid: z.string().nullable(),
			image_data: z.string().nullable().optional(),
			image_options: z
				.array(z.lazy(() => ImageOptionV20111101Schema))
				.optional(),
			label: z.string().nullable(),
			options: z.array(z.lazy(() => OptionV20111101Schema)).optional(),
			type: z.string().nullable(),
		})
		.strict(),
);
export const ChallengeV20111101InputSchema = z.lazy(() =>
	z
		.object({
			field_name: z.string().nullable(),
			guid: z.string().nullable(),
			image_data: z.string().nullable().optional(),
			image_options: z
				.array(z.lazy(() => ImageOptionV20111101InputSchema))
				.optional(),
			label: z.string().nullable(),
			options: z.array(z.lazy(() => OptionV20111101InputSchema)).optional(),
			type: z.string().nullable(),
		})
		.strict(),
);
export const CreateACHReturnRequestSchema = z.lazy(() =>
	z.object({ ach_return: z.lazy(() => ACHReturnCreateParamsV20111101Schema) }),
);
export const CreateACHReturnRequestInputSchema = z.lazy(() =>
	z
		.object({
			ach_return: z.lazy(() => ACHReturnCreateParamsV20111101InputSchema),
		})
		.strict(),
);
export const CreateAccountRequestSchema = z.lazy(() =>
	z.object({ account: z.lazy(() => AccountCreateParamsV20260929Schema) }),
);
export const CreateAccountRequestInputSchema = z.lazy(() =>
	z
		.object({ account: z.lazy(() => AccountCreateParamsV20260929InputSchema) })
		.strict(),
);
export const CreateBudgetRequestSchema = z.lazy(() =>
	z.object({ budget: z.lazy(() => BudgetCreateParamsV20111101Schema) }),
);
export const CreateBudgetRequestInputSchema = z.lazy(() =>
	z
		.object({ budget: z.lazy(() => BudgetCreateParamsV20111101InputSchema) })
		.strict(),
);
export const CreateCategoryRequestSchema = z.lazy(() =>
	z.object({ category: z.lazy(() => CategoryCreateParamsV20111101Schema) }),
);
export const CreateCategoryRequestInputSchema = z.lazy(() =>
	z
		.object({
			category: z.lazy(() => CategoryCreateParamsV20111101InputSchema),
		})
		.strict(),
);
export const CreateGoalRequestSchema = z.lazy(() =>
	z.object({ goal: z.lazy(() => GoalCreateParamsV20111101Schema) }),
);
export const CreateGoalRequestInputSchema = z.lazy(() =>
	z
		.object({ goal: z.lazy(() => GoalCreateParamsV20111101InputSchema) })
		.strict(),
);
export const CreateMemberRequestSchema = z.lazy(() =>
	z.object({
		data_request: z.lazy(() => DataRequestParamsV20260929Schema).optional(),
		member: z.lazy(() => MemberCreateParamsV20260929Schema),
		oauth: z.lazy(() => OauthAuthorizationUrlParamsV20260929Schema).optional(),
	}),
);
export const CreateMemberRequestInputSchema = z.lazy(() =>
	z
		.object({
			data_request: z
				.lazy(() => DataRequestParamsV20260929InputSchema)
				.optional(),
			member: z.lazy(() => MemberCreateParamsV20260929InputSchema),
			oauth: z
				.lazy(() => OauthAuthorizationUrlParamsV20260929InputSchema)
				.optional(),
		})
		.strict(),
);
export const CreateMicrodepositRequestSchema = z.lazy(() =>
	z.object({
		micro_deposit: z.object({
			account_name: z.string().nullable().optional(),
			account_number: z.string().nullable().optional(),
			account_type: z
				.union([z.literal('CHECKING'), z.literal('SAVINGS')])
				.optional(),
			email: z.string().optional(),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			routing_number: z.string().nullable().optional(),
		}),
	}),
);
export const CreateMicrodepositRequestInputSchema = z.lazy(() =>
	z
		.object({
			micro_deposit: z
				.object({
					account_name: z.string().nullable().optional(),
					account_number: z.string().nullable().optional(),
					account_type: z
						.union([z.literal('CHECKING'), z.literal('SAVINGS')])
						.optional(),
					email: z.string().optional(),
					first_name: z.string().optional(),
					last_name: z.string().optional(),
					routing_number: z.string().nullable().optional(),
				})
				.strict(),
		})
		.strict(),
);
export const CreateNotificationRequestSchema = z.lazy(() =>
	z.object({ notification: z.lazy(() => NotificationParamsV20111101Schema) }),
);
export const CreateNotificationRequestInputSchema = z.lazy(() =>
	z
		.object({
			notification: z.lazy(() => NotificationParamsV20111101InputSchema),
		})
		.strict(),
);
export const CreateOauthAuthorizationUrlRequestSchema = z.lazy(() =>
	z.object({
		data_request: z.lazy(() => DataRequestParamsV20260929Schema).optional(),
		oauth: z.lazy(() => OauthAuthorizationUrlParamsV20260929Schema).optional(),
	}),
);
export const CreateOauthAuthorizationUrlRequestInputSchema = z.lazy(() =>
	z
		.object({
			data_request: z
				.lazy(() => DataRequestParamsV20260929InputSchema)
				.optional(),
			oauth: z
				.lazy(() => OauthAuthorizationUrlParamsV20260929InputSchema)
				.optional(),
		})
		.strict(),
);
export const CreateSpendingPlanIterationItemRequestSchema = z.lazy(() =>
	z.object({
		iteration_item: z.lazy(
			() => SpendingPlanIterationItemParamsV20111101Schema,
		),
	}),
);
export const CreateSpendingPlanIterationItemRequestInputSchema = z.lazy(() =>
	z
		.object({
			iteration_item: z.lazy(
				() => SpendingPlanIterationItemParamsV20111101InputSchema,
			),
		})
		.strict(),
);
export const CreateSpendingPlanRequestSchema = z.lazy(() =>
	z.object({
		spending_plan: z
			.object({ current_iteration_number: z.number().int().optional() })
			.optional(),
	}),
);
export const CreateSpendingPlanRequestInputSchema = z.lazy(() =>
	z
		.object({
			spending_plan: z
				.object({ current_iteration_number: z.number().int().optional() })
				.strict()
				.optional(),
		})
		.strict(),
);
export const CreateTagRequestSchema = z.lazy(() =>
	z.object({ tag: z.lazy(() => TagParamsV20111101Schema) }),
);
export const CreateTagRequestInputSchema = z.lazy(() =>
	z.object({ tag: z.lazy(() => TagParamsV20111101InputSchema) }).strict(),
);
export const CreateTaggingRequestSchema = z.lazy(() =>
	z.object({ tagging: z.lazy(() => TaggingCreateParamsV20111101Schema) }),
);
export const CreateTaggingRequestInputSchema = z.lazy(() =>
	z
		.object({ tagging: z.lazy(() => TaggingCreateParamsV20111101InputSchema) })
		.strict(),
);
export const CreateTransactionRequestSchema = z.lazy(() =>
	z.object({
		transaction: z.lazy(() => TransactionCreateParamsV20260929Schema),
	}),
);
export const CreateTransactionRequestInputSchema = z.lazy(() =>
	z
		.object({
			transaction: z.lazy(() => TransactionCreateParamsV20260929InputSchema),
		})
		.strict(),
);
export const CreateTransactionRuleRequestSchema = z.lazy(() =>
	z.object({
		transaction_rule: z.lazy(() => TransactionRuleCreateParamsV20111101Schema),
	}),
);
export const CreateTransactionRuleRequestInputSchema = z.lazy(() =>
	z
		.object({
			transaction_rule: z.lazy(
				() => TransactionRuleCreateParamsV20111101InputSchema,
			),
		})
		.strict(),
);
export const CreateUserRequestSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserParamsV20111101Schema) }),
);
export const CreateUserRequestInputSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserParamsV20111101InputSchema) }).strict(),
);
export const CreateWidgetUrlRequestSchema = z.lazy(() =>
	z.object({ widget_url: z.lazy(() => WidgetUrlParamsV20260929Schema) }),
);
export const CreateWidgetUrlRequestInputSchema = z.lazy(() =>
	z
		.object({ widget_url: z.lazy(() => WidgetUrlParamsV20260929InputSchema) })
		.strict(),
);
export const CredentialListResponseSchema = z.lazy(() =>
	z
		.object({
			credentials: z.array(z.lazy(() => CredentialV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const CredentialListResponseInputSchema = z.lazy(() =>
	z
		.object({
			credentials: z.array(z.lazy(() => CredentialV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const CredentialParamsV20260929Schema = z.lazy(() =>
	z.object({ guid: z.string().optional(), value: z.string().optional() }),
);
export const CredentialParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({ guid: z.string().optional(), value: z.string().optional() })
		.strict(),
);
export const CredentialV20111101Schema = z.lazy(() =>
	z
		.object({
			answer_field_type: z.string().nullable(),
			created_at: z.string().nullable(),
			display_name: z.string().nullable(),
			display_order: z.number().int().nullable(),
			editable: z.boolean().nullable(),
			escaped: z.boolean().nullable(),
			field_name: z.string().nullable(),
			field_type: z.string().nullable(),
			guid: z.string().nullable(),
			institution_guid: z.string().nullable(),
			label: z.string().nullable(),
			max_length: z.number().int().nullable(),
			meta_data: z.string().nullable(),
			mfa: z.boolean().nullable(),
			optional: z.boolean().nullable(),
			optional_mfa: z.boolean().nullable(),
			size: z.number().int().nullable(),
			type: z.string().nullable(),
			updated_at: z.string().nullable(),
			value_identifier: z.string().nullable(),
			value_mask: z.string().nullable(),
		})
		.strict(),
);
export const CredentialV20111101InputSchema = z.lazy(() =>
	z
		.object({
			answer_field_type: z.string().nullable(),
			created_at: z.string().nullable(),
			display_name: z.string().nullable(),
			display_order: z.number().int().nullable(),
			editable: z.boolean().nullable(),
			escaped: z.boolean().nullable(),
			field_name: z.string().nullable(),
			field_type: z.string().nullable(),
			guid: z.string().nullable(),
			institution_guid: z.string().nullable(),
			label: z.string().nullable(),
			max_length: z.number().int().nullable(),
			meta_data: z.string().nullable(),
			mfa: z.boolean().nullable(),
			optional: z.boolean().nullable(),
			optional_mfa: z.boolean().nullable(),
			size: z.number().int().nullable(),
			type: z.string().nullable(),
			updated_at: z.string().nullable(),
			value_identifier: z.string().nullable(),
			value_mask: z.string().nullable(),
		})
		.strict(),
);
export const CreditCardProductResponseSchema = z.lazy(() =>
	z
		.object({
			credit_card_product: z.lazy(() => CreditCardProductV20111101Schema),
		})
		.strict(),
);
export const CreditCardProductResponseInputSchema = z.lazy(() =>
	z
		.object({
			credit_card_product: z.lazy(() => CreditCardProductV20111101InputSchema),
		})
		.strict(),
);
export const CreditCardProductV20111101Schema = z.lazy(() =>
	z
		.object({
			annual_fee: z.number(),
			duration_of_introductory_rate_on_balance_transfer: z
				.number()
				.int()
				.nullable(),
			duration_of_introductory_rate_on_purchases: z.number().int().nullable(),
			guid: z.string(),
			has_cashback_rewards: z.boolean(),
			has_other_rewards: z.boolean(),
			has_travel_rewards: z.boolean(),
			has_zero_introductory_annual_fee: z.boolean(),
			has_zero_percent_introductory_rate: z.boolean(),
			has_zero_percent_introductory_rate_on_balance_transfer: z.boolean(),
			is_accepting_applicants: z.boolean(),
			is_active_credit_card_product: z.boolean(),
			is_small_business_card: z.boolean(),
			name: z.string(),
		})
		.strict(),
);
export const CreditCardProductV20111101InputSchema = z.lazy(() =>
	z
		.object({
			annual_fee: z.number(),
			duration_of_introductory_rate_on_balance_transfer: z
				.number()
				.int()
				.nullable(),
			duration_of_introductory_rate_on_purchases: z.number().int().nullable(),
			guid: z.string(),
			has_cashback_rewards: z.boolean(),
			has_other_rewards: z.boolean(),
			has_travel_rewards: z.boolean(),
			has_zero_introductory_annual_fee: z.boolean(),
			has_zero_percent_introductory_rate: z.boolean(),
			has_zero_percent_introductory_rate_on_balance_transfer: z.boolean(),
			is_accepting_applicants: z.boolean(),
			is_active_credit_card_product: z.boolean(),
			is_small_business_card: z.boolean(),
			name: z.string(),
		})
		.strict(),
);
export const DataExchangeTokenResponseSchema = z.lazy(() =>
	z.object({ token: z.string() }).strict(),
);
export const DataExchangeTokenResponseInputSchema = z.lazy(() =>
	z.object({ token: z.string() }).strict(),
);
export const DataExchangeUserListResponseSchema = z.lazy(() =>
	z
		.object({
			users: z.array(z.lazy(() => UserV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const DataExchangeUserListResponseInputSchema = z.lazy(() =>
	z
		.object({
			users: z.array(z.lazy(() => UserV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const DataExchangeUserResponseSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserV20260929Schema) }).strict(),
);
export const DataExchangeUserResponseInputSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserV20260929InputSchema) }).strict(),
);
export const DataRequestParamsV20260929Schema = z.lazy(() =>
	z.object({
		products: z.array(z.lazy(() => DataRequestProductsV20260929Schema)),
	}),
);
export const DataRequestParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			products: z.array(z.lazy(() => DataRequestProductsV20260929InputSchema)),
		})
		.strict(),
);
export const DataRequestProductsV20260929Schema = z.lazy(() =>
	z.union([
		z.literal('account_verification'),
		z.literal('identity_verification'),
		z.literal('transactions'),
		z.literal('transaction_history'),
		z.literal('statements'),
		z.literal('investments'),
		z.literal('rewards'),
	]),
);
export const DataRequestProductsV20260929InputSchema = z.lazy(() =>
	z.union([
		z.literal('account_verification'),
		z.literal('identity_verification'),
		z.literal('transactions'),
		z.literal('transaction_history'),
		z.literal('statements'),
		z.literal('investments'),
		z.literal('rewards'),
	]),
);
export const DateRangeCategoryTotalListResponseSchema = z.lazy(() =>
	z
		.object({
			date_range_category_totals: z.array(
				z.lazy(() => DateRangeCategoryTotalV20250224Schema),
			),
		})
		.strict(),
);
export const DateRangeCategoryTotalListResponseInputSchema = z.lazy(() =>
	z
		.object({
			date_range_category_totals: z.array(
				z.lazy(() => DateRangeCategoryTotalV20250224InputSchema),
			),
		})
		.strict(),
);
export const DateRangeCategoryTotalV20250224Schema = z.lazy(() =>
	z
		.object({
			category_guid: z.string(),
			end_date: z.number().int(),
			start_date: z.number().int(),
			total: z.number(),
			user_guid: z.string(),
		})
		.strict(),
);
export const DateRangeCategoryTotalV20250224InputSchema = z.lazy(() =>
	z
		.object({
			category_guid: z.string(),
			end_date: z.number().int(),
			start_date: z.number().int(),
			total: z.number(),
			user_guid: z.string(),
		})
		.strict(),
);
export const EnhanceTransactionsParamsV20111101Schema = z.lazy(() =>
	z.object({
		amount: z.number().nullable().optional(),
		description: z.string(),
		extended_transaction_type: z.string().optional(),
		id: z.string(),
		memo: z.string().optional(),
		merchant_category_code: z.number().int().optional(),
		type: z.union([z.literal('CREDIT'), z.literal('DEBIT')]).optional(),
	}),
);
export const EnhanceTransactionsParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number().nullable().optional(),
			description: z.string(),
			extended_transaction_type: z.string().optional(),
			id: z.string(),
			memo: z.string().optional(),
			merchant_category_code: z.number().int().optional(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT')]).optional(),
		})
		.strict(),
);
export const EnhanceTransactionsRequestSchema = z.lazy(() =>
	z.object({
		transactions: z.array(
			z.lazy(() => EnhanceTransactionsParamsV20111101Schema),
		),
	}),
);
export const EnhanceTransactionsRequestInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(
				z.lazy(() => EnhanceTransactionsParamsV20111101InputSchema),
			),
		})
		.strict(),
);
export const EnhanceTransactionsResponseSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(z.lazy(() => EnhancedTransactionV20111101Schema)),
		})
		.strict(),
);
export const EnhanceTransactionsResponseInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(
				z.lazy(() => EnhancedTransactionV20111101InputSchema),
			),
		})
		.strict(),
);
export const EnhancedTransactionV20111101Schema = z.lazy(() =>
	z
		.object({
			amount: z.number().nullable(),
			business_category: z.string().nullable().optional(),
			business_category_guid: z.string().nullable().optional(),
			categorized_by: z.number().int().nullable(),
			category: z.string().nullable(),
			category_guid: z.string().nullable(),
			described_by: z.number().int().nullable(),
			description: z.string().nullable(),
			extended_transaction_type: z.string().nullable(),
			id: z.string().nullable(),
			is_bill_pay: z.boolean().nullable(),
			is_direct_deposit: z.boolean().nullable(),
			is_expense: z.boolean().nullable(),
			is_fee: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			is_international: z.boolean().nullable(),
			is_overdraft_fee: z.boolean().nullable(),
			is_payroll_advance: z.boolean().nullable(),
			is_subscription: z.boolean().nullable(),
			memo: z.string().nullable(),
			merchant_category_code: z.number().int().nullable(),
			merchant_guid: z.string().nullable(),
			merchant_location_guid: z.string().nullable(),
			original_description: z.string().nullable(),
			top_level_category_guid: z.string().nullable(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const EnhancedTransactionV20111101InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number().nullable(),
			business_category: z.string().nullable().optional(),
			business_category_guid: z.string().nullable().optional(),
			categorized_by: z.number().int().nullable(),
			category: z.string().nullable(),
			category_guid: z.string().nullable(),
			described_by: z.number().int().nullable(),
			description: z.string().nullable(),
			extended_transaction_type: z.string().nullable(),
			id: z.string().nullable(),
			is_bill_pay: z.boolean().nullable(),
			is_direct_deposit: z.boolean().nullable(),
			is_expense: z.boolean().nullable(),
			is_fee: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			is_international: z.boolean().nullable(),
			is_overdraft_fee: z.boolean().nullable(),
			is_payroll_advance: z.boolean().nullable(),
			is_subscription: z.boolean().nullable(),
			memo: z.string().nullable(),
			merchant_category_code: z.number().int().nullable(),
			merchant_guid: z.string().nullable(),
			merchant_location_guid: z.string().nullable(),
			original_description: z.string().nullable(),
			top_level_category_guid: z.string().nullable(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const GenerateBudgetsResponseSchema = z.lazy(() =>
	z.object({ budgets: z.array(z.lazy(() => BudgetV20111101Schema)) }).strict(),
);
export const GenerateBudgetsResponseInputSchema = z.lazy(() =>
	z
		.object({ budgets: z.array(z.lazy(() => BudgetV20111101InputSchema)) })
		.strict(),
);
export const GoalCreateParamsV20111101Schema = z.lazy(() =>
	z.object({
		account_guid: z.string(),
		amount: z.number(),
		completed_at: z.string().optional(),
		goal_type_name: z.union([
			z.literal('SAVE_AMOUNT'),
			z.literal('PAYOFF'),
			z.literal(null),
		]),
		has_been_spent: z.boolean().optional(),
		is_complete: z.boolean().optional(),
		meta_type_name: z.union([
			z.literal('AUTOMOBILE'),
			z.literal('COLLEGE'),
			z.literal('CREDIT_CARD'),
			z.literal('ELECTRONIC'),
			z.literal('EMERGENCY_FUND'),
			z.literal('HOUSE'),
			z.literal('LINE_OF_CREDIT'),
			z.literal('LOANS'),
			z.literal('OTHER'),
			z.literal('RECREATIONAL_VEHICLE'),
			z.literal('RETIREMENT'),
			z.literal('SETUP_BUDGETS'),
			z.literal('START_MONEY_MANAGEMENT'),
			z.literal('VACATION'),
		]),
		metadata: z.string().optional(),
		name: z.string(),
		position: z.number().int().optional(),
		targeted_to_complete_at: z.string().optional(),
		track_type_name: z
			.union([
				z.literal('DEBT_TRACK'),
				z.literal('SAVINGS_TRACK'),
				z.literal('RETIREMENT_TRACK'),
				z.literal('EMERGENCY_FUND_TRACK'),
			])
			.optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const GoalCreateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			amount: z.number(),
			completed_at: z.string().optional(),
			goal_type_name: z.union([
				z.literal('SAVE_AMOUNT'),
				z.literal('PAYOFF'),
				z.literal(null),
			]),
			has_been_spent: z.boolean().optional(),
			is_complete: z.boolean().optional(),
			meta_type_name: z.union([
				z.literal('AUTOMOBILE'),
				z.literal('COLLEGE'),
				z.literal('CREDIT_CARD'),
				z.literal('ELECTRONIC'),
				z.literal('EMERGENCY_FUND'),
				z.literal('HOUSE'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('LOANS'),
				z.literal('OTHER'),
				z.literal('RECREATIONAL_VEHICLE'),
				z.literal('RETIREMENT'),
				z.literal('SETUP_BUDGETS'),
				z.literal('START_MONEY_MANAGEMENT'),
				z.literal('VACATION'),
			]),
			metadata: z.string().optional(),
			name: z.string(),
			position: z.number().int().optional(),
			targeted_to_complete_at: z.string().optional(),
			track_type_name: z
				.union([
					z.literal('DEBT_TRACK'),
					z.literal('SAVINGS_TRACK'),
					z.literal('RETIREMENT_TRACK'),
					z.literal('EMERGENCY_FUND_TRACK'),
				])
				.optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const GoalListResponseSchema = z.lazy(() =>
	z
		.object({
			goals: z.array(z.lazy(() => GoalV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const GoalListResponseInputSchema = z.lazy(() =>
	z
		.object({
			goals: z.array(z.lazy(() => GoalV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const GoalRepositionParamsV20111101Schema = z.lazy(() =>
	z.object({ guid: z.string(), position: z.number().int() }),
);
export const GoalRepositionParamsV20111101InputSchema = z.lazy(() =>
	z.object({ guid: z.string(), position: z.number().int() }).strict(),
);
export const GoalResponseSchema = z.lazy(() =>
	z.object({ goal: z.lazy(() => GoalV20111101Schema) }).strict(),
);
export const GoalResponseInputSchema = z.lazy(() =>
	z.object({ goal: z.lazy(() => GoalV20111101InputSchema) }).strict(),
);
export const GoalUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({
		account_guid: z.string().optional(),
		amount: z.number().optional(),
		completed_at: z.string().optional(),
		goal_type_name: z
			.union([z.literal('SAVE_AMOUNT'), z.literal('PAYOFF'), z.literal(null)])
			.optional(),
		has_been_spent: z.boolean().optional(),
		is_complete: z.boolean().optional(),
		meta_type_name: z
			.union([
				z.literal('AUTOMOBILE'),
				z.literal('COLLEGE'),
				z.literal('CREDIT_CARD'),
				z.literal('ELECTRONIC'),
				z.literal('EMERGENCY_FUND'),
				z.literal('HOUSE'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('LOANS'),
				z.literal('OTHER'),
				z.literal('RECREATIONAL_VEHICLE'),
				z.literal('RETIREMENT'),
				z.literal('SETUP_BUDGETS'),
				z.literal('START_MONEY_MANAGEMENT'),
				z.literal('VACATION'),
			])
			.optional(),
		metadata: z.string().optional(),
		name: z.string().optional(),
		position: z.number().int().optional(),
		targeted_to_complete_at: z.string().optional(),
		track_type_name: z
			.union([
				z.literal('DEBT_TRACK'),
				z.literal('SAVINGS_TRACK'),
				z.literal('RETIREMENT_TRACK'),
				z.literal('EMERGENCY_FUND_TRACK'),
			])
			.optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const GoalUpdateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string().optional(),
			amount: z.number().optional(),
			completed_at: z.string().optional(),
			goal_type_name: z
				.union([z.literal('SAVE_AMOUNT'), z.literal('PAYOFF'), z.literal(null)])
				.optional(),
			has_been_spent: z.boolean().optional(),
			is_complete: z.boolean().optional(),
			meta_type_name: z
				.union([
					z.literal('AUTOMOBILE'),
					z.literal('COLLEGE'),
					z.literal('CREDIT_CARD'),
					z.literal('ELECTRONIC'),
					z.literal('EMERGENCY_FUND'),
					z.literal('HOUSE'),
					z.literal('LINE_OF_CREDIT'),
					z.literal('LOANS'),
					z.literal('OTHER'),
					z.literal('RECREATIONAL_VEHICLE'),
					z.literal('RETIREMENT'),
					z.literal('SETUP_BUDGETS'),
					z.literal('START_MONEY_MANAGEMENT'),
					z.literal('VACATION'),
				])
				.optional(),
			metadata: z.string().optional(),
			name: z.string().optional(),
			position: z.number().int().optional(),
			targeted_to_complete_at: z.string().optional(),
			track_type_name: z
				.union([
					z.literal('DEBT_TRACK'),
					z.literal('SAVINGS_TRACK'),
					z.literal('RETIREMENT_TRACK'),
					z.literal('EMERGENCY_FUND_TRACK'),
				])
				.optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const GoalV20111101Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			amount: z.number(),
			completed_at: z.string(),
			current_amount: z.number(),
			goal_type_name: z.union([
				z.literal('SAVE_AMOUNT'),
				z.literal('PAYOFF'),
				z.literal(null),
			]),
			guid: z.string(),
			has_been_spent: z.boolean(),
			is_complete: z.boolean(),
			metadata: z.string(),
			meta_type_name: z.union([
				z.literal('AUTOMOBILE'),
				z.literal('COLLEGE'),
				z.literal('CREDIT_CARD'),
				z.literal('ELECTRONIC'),
				z.literal('EMERGENCY_FUND'),
				z.literal('HOUSE'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('LOANS'),
				z.literal('OTHER'),
				z.literal('RECREATIONAL_VEHICLE'),
				z.literal('RETIREMENT'),
				z.literal('SETUP_BUDGETS'),
				z.literal('START_MONEY_MANAGEMENT'),
				z.literal('VACATION'),
				z.literal(null),
			]),
			name: z.string(),
			position: z.number().int(),
			projected_to_complete_at: z.string(),
			targeted_to_complete_at: z.string(),
			track_type_name: z.union([
				z.literal('DEBT_TRACK'),
				z.literal('SAVINGS_TRACK'),
				z.literal('RETIREMENT_TRACK'),
				z.literal('EMERGENCY_FUND_TRACK'),
			]),
			user_guid: z.string(),
		})
		.strict(),
);
export const GoalV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			amount: z.number(),
			completed_at: z.string(),
			current_amount: z.number(),
			goal_type_name: z.union([
				z.literal('SAVE_AMOUNT'),
				z.literal('PAYOFF'),
				z.literal(null),
			]),
			guid: z.string(),
			has_been_spent: z.boolean(),
			is_complete: z.boolean(),
			metadata: z.string(),
			meta_type_name: z.union([
				z.literal('AUTOMOBILE'),
				z.literal('COLLEGE'),
				z.literal('CREDIT_CARD'),
				z.literal('ELECTRONIC'),
				z.literal('EMERGENCY_FUND'),
				z.literal('HOUSE'),
				z.literal('LINE_OF_CREDIT'),
				z.literal('LOANS'),
				z.literal('OTHER'),
				z.literal('RECREATIONAL_VEHICLE'),
				z.literal('RETIREMENT'),
				z.literal('SETUP_BUDGETS'),
				z.literal('START_MONEY_MANAGEMENT'),
				z.literal('VACATION'),
				z.literal(null),
			]),
			name: z.string(),
			position: z.number().int(),
			projected_to_complete_at: z.string(),
			targeted_to_complete_at: z.string(),
			track_type_name: z.union([
				z.literal('DEBT_TRACK'),
				z.literal('SAVINGS_TRACK'),
				z.literal('RETIREMENT_TRACK'),
				z.literal('EMERGENCY_FUND_TRACK'),
			]),
			user_guid: z.string(),
		})
		.strict(),
);
export const GrantBaseV20260929Schema = z.lazy(() =>
	z.object({
		data_scope: z.union([
			z.literal('DATA_SCOPE_UNKNOWN'),
			z.literal('HELD'),
			z.literal('AGGREGATED'),
			z.literal('ALL'),
			z.literal(null),
		]),
		expires_at: z.string(),
		guid: z.string(),
		revoked_at: z.string().nullable(),
		status: z.union([
			z.literal('STATUS_UNKNOWN'),
			z.literal('GRANTED'),
			z.literal('EXPIRED'),
			z.literal('REVOKED'),
			z.literal(null),
		]),
	}),
);
export const GrantBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			data_scope: z.union([
				z.literal('DATA_SCOPE_UNKNOWN'),
				z.literal('HELD'),
				z.literal('AGGREGATED'),
				z.literal('ALL'),
				z.literal(null),
			]),
			expires_at: z.string(),
			guid: z.string(),
			revoked_at: z.string().nullable(),
			status: z.union([
				z.literal('STATUS_UNKNOWN'),
				z.literal('GRANTED'),
				z.literal('EXPIRED'),
				z.literal('REVOKED'),
				z.literal(null),
			]),
		})
		.strict(),
);
export const GrantGranteeBaseV20260929Schema = z.lazy(() =>
	z.object({
		client_guid: z.string(),
		role: z.union([
			z.literal('UNKNOWN'),
			z.literal('RECIPIENT'),
			z.literal('DATA_COLLECTOR'),
			z.literal(null),
		]),
	}),
);
export const GrantGranteeBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			client_guid: z.string(),
			role: z.union([
				z.literal('UNKNOWN'),
				z.literal('RECIPIENT'),
				z.literal('DATA_COLLECTOR'),
				z.literal(null),
			]),
		})
		.strict(),
);
export const GrantIssuerBaseV20260929Schema = z.lazy(() =>
	z.object({ client_guid: z.string() }),
);
export const GrantIssuerBaseV20260929InputSchema = z.lazy(() =>
	z.object({ client_guid: z.string() }).strict(),
);
export const GrantListResponseSchema = z.lazy(() =>
	z
		.object({
			grants: z.array(z.lazy(() => GrantV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const GrantListResponseInputSchema = z.lazy(() =>
	z
		.object({
			grants: z.array(z.lazy(() => GrantV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const GrantResponseSchema = z.lazy(() =>
	z.object({ grant: z.lazy(() => GrantV20260929Schema) }).strict(),
);
export const GrantResponseInputSchema = z.lazy(() =>
	z.object({ grant: z.lazy(() => GrantV20260929InputSchema) }).strict(),
);
export const GrantV20260929Schema = z.lazy(() =>
	z
		.object({
			data_scope: z.union([
				z.literal('DATA_SCOPE_UNKNOWN'),
				z.literal('HELD'),
				z.literal('AGGREGATED'),
				z.literal('ALL'),
				z.literal(null),
			]),
			expires_at: z.string(),
			guid: z.string(),
			revoked_at: z.string().nullable(),
			status: z.union([
				z.literal('STATUS_UNKNOWN'),
				z.literal('GRANTED'),
				z.literal('EXPIRED'),
				z.literal('REVOKED'),
				z.literal(null),
			]),
			grantees: z
				.array(z.lazy(() => GrantGranteeBaseV20260929Schema))
				.optional(),
			issuer: z.lazy(() => GrantIssuerBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const GrantV20260929InputSchema = z.lazy(() =>
	z
		.object({
			data_scope: z.union([
				z.literal('DATA_SCOPE_UNKNOWN'),
				z.literal('HELD'),
				z.literal('AGGREGATED'),
				z.literal('ALL'),
				z.literal(null),
			]),
			expires_at: z.string(),
			guid: z.string(),
			revoked_at: z.string().nullable(),
			status: z.union([
				z.literal('STATUS_UNKNOWN'),
				z.literal('GRANTED'),
				z.literal('EXPIRED'),
				z.literal('REVOKED'),
				z.literal(null),
			]),
			grantees: z
				.array(z.lazy(() => GrantGranteeBaseV20260929InputSchema))
				.optional(),
			issuer: z.lazy(() => GrantIssuerBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const IdentityMatchAddressV20260929Schema = z.lazy(() =>
	z.object({
		line_1: z.string().nullable(),
		line_2: z.string().nullable().optional(),
		line_3: z.string().nullable().optional(),
		city: z.string().nullable(),
		region: z.string().nullable(),
		postal_code: z.string().nullable(),
		country: z.string().nullable(),
	}),
);
export const IdentityMatchAddressV20260929InputSchema = z.lazy(() =>
	z
		.object({
			line_1: z.string().nullable(),
			line_2: z.string().nullable().optional(),
			line_3: z.string().nullable().optional(),
			city: z.string().nullable(),
			region: z.string().nullable(),
			postal_code: z.string().nullable(),
			country: z.string().nullable(),
		})
		.strict(),
);
export const IdentityMatchBaseV20260929Schema = z.lazy(() =>
	z.object({
		composite_confidence_score: z.number().min(0).max(1),
		individual_scores: z.lazy(
			() => IdentityMatchIndividualScoresV20260929Schema,
		),
	}),
);
export const IdentityMatchBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			composite_confidence_score: z.number().min(0).max(1),
			individual_scores: z.lazy(
				() => IdentityMatchIndividualScoresV20260929InputSchema,
			),
		})
		.strict(),
);
export const IdentityMatchIndividualScoresV20260929Schema = z.lazy(() =>
	z.object({
		name_score: z.number().min(0).max(1),
		address_score: z.number().min(0).max(1),
		email_score: z.number().min(0).max(1),
		phone_score: z.number().min(0).max(1),
	}),
);
export const IdentityMatchIndividualScoresV20260929InputSchema = z.lazy(() =>
	z
		.object({
			name_score: z.number().min(0).max(1),
			address_score: z.number().min(0).max(1),
			email_score: z.number().min(0).max(1),
			phone_score: z.number().min(0).max(1),
		})
		.strict(),
);
export const IdentityMatchNameV20260929Schema = z.lazy(() =>
	z.object({
		first: z.string().nullable().optional(),
		middle: z.string().nullable().optional(),
		last: z.string().nullable().optional(),
		company: z.string().nullable().optional(),
	}),
);
export const IdentityMatchNameV20260929InputSchema = z.lazy(() =>
	z
		.object({
			first: z.string().nullable().optional(),
			middle: z.string().nullable().optional(),
			last: z.string().nullable().optional(),
			company: z.string().nullable().optional(),
		})
		.strict(),
);
export const IdentityMatchRequestSchema = z.lazy(() =>
	z.object({
		name: z.lazy(() => IdentityMatchNameV20260929Schema),
		address: z.lazy(() => IdentityMatchAddressV20260929Schema),
		email: z.string(),
		phone_number: z.string(),
	}),
);
export const IdentityMatchRequestInputSchema = z.lazy(() =>
	z
		.object({
			name: z.lazy(() => IdentityMatchNameV20260929InputSchema),
			address: z.lazy(() => IdentityMatchAddressV20260929InputSchema),
			email: z.string(),
			phone_number: z.string(),
		})
		.strict(),
);
export const IdentityMatchResponseSchema = z.lazy(() =>
	z
		.object({
			composite_confidence_score: z.number().min(0).max(1),
			individual_scores: z.lazy(
				() => IdentityMatchIndividualScoresV20260929Schema,
			),
			member: z.lazy(() => MemberBaseV20260929Schema),
			user: z.lazy(() => UserBaseV20260929Schema),
		})
		.strict(),
);
export const IdentityMatchResponseInputSchema = z.lazy(() =>
	z
		.object({
			composite_confidence_score: z.number().min(0).max(1),
			individual_scores: z.lazy(
				() => IdentityMatchIndividualScoresV20260929InputSchema,
			),
			member: z.lazy(() => MemberBaseV20260929InputSchema),
			user: z.lazy(() => UserBaseV20260929InputSchema),
		})
		.strict(),
);
export const IdentityMatchResponseBodyV20260929Schema = z.lazy(() =>
	z
		.object({ identity_match: z.lazy(() => IdentityMatchResponseSchema) })
		.strict(),
);
export const IdentityMatchResponseBodyV20260929InputSchema = z.lazy(() =>
	z
		.object({ identity_match: z.lazy(() => IdentityMatchResponseInputSchema) })
		.strict(),
);
export const ImageOptionV20111101Schema = z.lazy(() =>
	z
		.object({
			data_uri: z.string().nullable(),
			guid: z.string().nullable(),
			label: z.string().nullable(),
			value: z.string().nullable(),
		})
		.strict(),
);
export const ImageOptionV20111101InputSchema = z.lazy(() =>
	z
		.object({
			data_uri: z.string().nullable(),
			guid: z.string().nullable(),
			label: z.string().nullable(),
			value: z.string().nullable(),
		})
		.strict(),
);
export const InsightAccountListResponseSchema = z.lazy(() =>
	z
		.object({
			accounts: z.array(z.lazy(() => AccountV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const InsightAccountListResponseInputSchema = z.lazy(() =>
	z
		.object({
			accounts: z.array(z.lazy(() => AccountV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const InsightListResponseSchema = z.lazy(() =>
	z
		.object({
			insights: z.array(z.lazy(() => InsightV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const InsightListResponseInputSchema = z.lazy(() =>
	z
		.object({
			insights: z.array(z.lazy(() => InsightV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const InsightResponseSchema = z.lazy(() =>
	z.object({ insight: z.lazy(() => InsightV20111101Schema) }).strict(),
);
export const InsightResponseInputSchema = z.lazy(() =>
	z.object({ insight: z.lazy(() => InsightV20111101InputSchema) }).strict(),
);
export const InsightTransactionListResponseSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(z.lazy(() => TransactionV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const InsightTransactionListResponseInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(z.lazy(() => TransactionV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const InsightUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({
		cta_clicked_at: z.string().optional(),
		has_been_displayed: z.boolean().optional(),
		is_dismissed: z.boolean().optional(),
	}),
);
export const InsightUpdateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			cta_clicked_at: z.string().optional(),
			has_been_displayed: z.boolean().optional(),
			is_dismissed: z.boolean().optional(),
		})
		.strict(),
);
export const InsightV20111101Schema = z.lazy(() =>
	z
		.object({
			active_at: z.string().nullable(),
			client_guid: z.string(),
			created_at: z.string().nullable(),
			cta_clicked_at: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			has_associated_accounts: z.boolean().nullable(),
			has_associated_categories: z.boolean().nullable(),
			has_associated_merchants: z.boolean().nullable(),
			has_associated_repeating_transactions: z.boolean().nullable(),
			has_associated_scheduled_payments: z.boolean().nullable(),
			has_associated_transactions: z.boolean().nullable(),
			has_been_displayed: z.boolean().nullable(),
			is_dismissed: z.boolean().nullable(),
			micro_call_to_action: z.string().nullable(),
			micro_description: z.string().nullable(),
			micro_title: z.string().nullable(),
			template: z.string().nullable(),
			title: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string(),
			user_id: z.string().nullable(),
			localization_payload: z
				.union([
					z.lazy(() => LocalizationPayloadUnsupportedV20111101Schema),
					z.lazy(() => LocalizationPayloadBillAmountNotStandardV20111101Schema),
					z.lazy(
						() =>
							LocalizationPayloadMonthlySubscriptionAggregateV2V20111101Schema,
					),
					z.lazy(
						() => LocalizationPayloadSubscriptionPriceIncreaseV20111101Schema,
					),
				])
				.optional(),
		})
		.strict(),
);
export const InsightV20111101InputSchema = z.lazy(() =>
	z
		.object({
			active_at: z.string().nullable(),
			client_guid: z.string(),
			created_at: z.string().nullable(),
			cta_clicked_at: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			has_associated_accounts: z.boolean().nullable(),
			has_associated_categories: z.boolean().nullable(),
			has_associated_merchants: z.boolean().nullable(),
			has_associated_repeating_transactions: z.boolean().nullable(),
			has_associated_scheduled_payments: z.boolean().nullable(),
			has_associated_transactions: z.boolean().nullable(),
			has_been_displayed: z.boolean().nullable(),
			is_dismissed: z.boolean().nullable(),
			micro_call_to_action: z.string().nullable(),
			micro_description: z.string().nullable(),
			micro_title: z.string().nullable(),
			template: z.string().nullable(),
			title: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string(),
			user_id: z.string().nullable(),
			localization_payload: z
				.union([
					z.lazy(() => LocalizationPayloadUnsupportedV20111101InputSchema),
					z.lazy(
						() => LocalizationPayloadBillAmountNotStandardV20111101InputSchema,
					),
					z.lazy(
						() =>
							LocalizationPayloadMonthlySubscriptionAggregateV2V20111101InputSchema,
					),
					z.lazy(
						() =>
							LocalizationPayloadSubscriptionPriceIncreaseV20111101InputSchema,
					),
				])
				.optional(),
		})
		.strict(),
);
export const InstitutionBaseV20260929Schema = z.lazy(() =>
	z.object({
		code: z.string().nullable(),
		guid: z.string(),
		iso_country_code: z.union([z.literal('US'), z.literal('CA')]),
		name: z.string().nullable(),
		products: z.array(z.lazy(() => InstitutionProductsV20260929Schema)),
		self: z.string(),
		status: z.union([
			z.literal('OPERATIONAL'),
			z.literal('MAINTENANCE'),
			z.literal('DEGRADED'),
			z.literal('UNAVAILABLE'),
		]),
	}),
);
export const InstitutionBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			code: z.string().nullable(),
			guid: z.string(),
			iso_country_code: z.union([z.literal('US'), z.literal('CA')]),
			name: z.string().nullable(),
			products: z.array(z.lazy(() => InstitutionProductsV20260929InputSchema)),
			self: z.string(),
			status: z.union([
				z.literal('OPERATIONAL'),
				z.literal('MAINTENANCE'),
				z.literal('DEGRADED'),
				z.literal('UNAVAILABLE'),
			]),
		})
		.strict(),
);
export const InstitutionDetailsV20260929Schema = z.lazy(() =>
	z
		.object({
			is_disabled_by_client: z.boolean(),
			is_hidden: z.boolean(),
			supports_oauth: z.boolean(),
			supports_tax_document: z.boolean().nullable(),
		})
		.strict(),
);
export const InstitutionDetailsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			is_disabled_by_client: z.boolean(),
			is_hidden: z.boolean(),
			supports_oauth: z.boolean(),
			supports_tax_document: z.boolean().nullable(),
		})
		.strict(),
);
export const InstitutionListResponseSchema = z.lazy(() =>
	z
		.object({
			institutions: z.array(
				z.lazy(() => InstitutionWithIncludesV20260929Schema),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const InstitutionListResponseInputSchema = z.lazy(() =>
	z
		.object({
			institutions: z.array(
				z.lazy(() => InstitutionWithIncludesV20260929InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const InstitutionProductsV20260929Schema = z.lazy(() =>
	z.union([
		z.literal('account_verification'),
		z.literal('identity_verification'),
		z.literal('transactions'),
		z.literal('transaction_history'),
		z.literal('statements'),
		z.literal('investments'),
		z.literal('rewards'),
	]),
);
export const InstitutionProductsV20260929InputSchema = z.lazy(() =>
	z.union([
		z.literal('account_verification'),
		z.literal('identity_verification'),
		z.literal('transactions'),
		z.literal('transaction_history'),
		z.literal('statements'),
		z.literal('investments'),
		z.literal('rewards'),
	]),
);
export const InstitutionResponseSchema = z.lazy(() =>
	z
		.object({
			institution: z.lazy(() => InstitutionWithIncludesV20260929Schema),
		})
		.strict(),
);
export const InstitutionResponseInputSchema = z.lazy(() =>
	z
		.object({
			institution: z.lazy(() => InstitutionWithIncludesV20260929InputSchema),
		})
		.strict(),
);
export const InstitutionV20260929Schema = z.lazy(() =>
	z.object({
		code: z.string().nullable(),
		guid: z.string(),
		iso_country_code: z.union([z.literal('US'), z.literal('CA')]),
		name: z.string().nullable(),
		products: z.array(z.lazy(() => InstitutionProductsV20260929Schema)),
		self: z.string(),
		status: z.union([
			z.literal('OPERATIONAL'),
			z.literal('MAINTENANCE'),
			z.literal('DEGRADED'),
			z.literal('UNAVAILABLE'),
		]),
		details: z.lazy(() => InstitutionDetailsV20260929Schema),
		mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
	}),
);
export const InstitutionV20260929InputSchema = z.lazy(() =>
	z
		.object({
			code: z.string().nullable(),
			guid: z.string(),
			iso_country_code: z.union([z.literal('US'), z.literal('CA')]),
			name: z.string().nullable(),
			products: z.array(z.lazy(() => InstitutionProductsV20260929InputSchema)),
			self: z.string(),
			status: z.union([
				z.literal('OPERATIONAL'),
				z.literal('MAINTENANCE'),
				z.literal('DEGRADED'),
				z.literal('UNAVAILABLE'),
			]),
			details: z.lazy(() => InstitutionDetailsV20260929InputSchema),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const InstitutionWithIncludesV20260929Schema = z.lazy(() =>
	z
		.object({
			code: z.string().nullable(),
			guid: z.string(),
			iso_country_code: z.union([z.literal('US'), z.literal('CA')]),
			name: z.string().nullable(),
			products: z.array(z.lazy(() => InstitutionProductsV20260929Schema)),
			self: z.string(),
			status: z.union([
				z.literal('OPERATIONAL'),
				z.literal('MAINTENANCE'),
				z.literal('DEGRADED'),
				z.literal('UNAVAILABLE'),
			]),
			details: z.lazy(() => InstitutionDetailsV20260929Schema),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
			instructions: z
				.object({ steps: z.array(z.string()), text: z.string().nullable() })
				.strict()
				.optional(),
			logos: z
				.object({ medium_url: z.string(), small_url: z.string() })
				.strict()
				.optional(),
			urls: z
				.object({
					forgot_password: z.string().nullable(),
					forgot_username: z.string().nullable(),
					trouble_signing_in: z.string().nullable(),
					website: z.string().nullable(),
				})
				.strict()
				.optional(),
		})
		.strict(),
);
export const InstitutionWithIncludesV20260929InputSchema = z.lazy(() =>
	z
		.object({
			code: z.string().nullable(),
			guid: z.string(),
			iso_country_code: z.union([z.literal('US'), z.literal('CA')]),
			name: z.string().nullable(),
			products: z.array(z.lazy(() => InstitutionProductsV20260929InputSchema)),
			self: z.string(),
			status: z.union([
				z.literal('OPERATIONAL'),
				z.literal('MAINTENANCE'),
				z.literal('DEGRADED'),
				z.literal('UNAVAILABLE'),
			]),
			details: z.lazy(() => InstitutionDetailsV20260929InputSchema),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
			instructions: z
				.object({ steps: z.array(z.string()), text: z.string().nullable() })
				.strict()
				.optional(),
			logos: z
				.object({ medium_url: z.string(), small_url: z.string() })
				.strict()
				.optional(),
			urls: z
				.object({
					forgot_password: z.string().nullable(),
					forgot_username: z.string().nullable(),
					trouble_signing_in: z.string().nullable(),
					website: z.string().nullable(),
				})
				.strict()
				.optional(),
		})
		.strict(),
);
export const InvestmentHoldingDeactivationV20111101Schema = z.lazy(() =>
	z.object({ message: z.string(), status: z.number().int() }).strict(),
);
export const InvestmentHoldingDeactivationV20111101InputSchema = z.lazy(() =>
	z.object({ message: z.string(), status: z.number().int() }).strict(),
);
export const InvestmentHoldingListResponseSchema = z.lazy(() =>
	z
		.object({
			investment_holdings: z.array(
				z.lazy(() => InvestmentHoldingV20111101Schema),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const InvestmentHoldingListResponseInputSchema = z.lazy(() =>
	z
		.object({
			investment_holdings: z.array(
				z.lazy(() => InvestmentHoldingV20111101InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const InvestmentHoldingResponseSchema = z.lazy(() =>
	z
		.object({
			investment_holding: z.lazy(() => InvestmentHoldingV20111101Schema),
		})
		.strict(),
);
export const InvestmentHoldingResponseInputSchema = z.lazy(() =>
	z
		.object({
			investment_holding: z.lazy(() => InvestmentHoldingV20111101InputSchema),
		})
		.strict(),
);
export const InvestmentHoldingV20111101Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			cost_basis: z.number().nullable(),
			coupon_yield: z.number().nullable(),
			created_at: z.string().nullable(),
			currency_code: z.string().nullable(),
			current_price: z.number().nullable(),
			current_price_as_of: z.string().nullable(),
			daily_change: z.number().nullable(),
			description: z.string().nullable(),
			expiration: z.string().nullable(),
			face_value: z.number().nullable(),
			frequency: z.string().nullable(),
			guid: z.string().nullable(),
			holding_type: z.string().nullable(),
			issue_date: z.string().nullable(),
			market_value: z.number().nullable(),
			maturity_date: z.string().nullable(),
			member_guid: z.string().nullable(),
			percentage_change: z.number().nullable(),
			purchase_price: z.number().nullable(),
			put_or_call: z.string().nullable(),
			quantity: z.number().nullable(),
			rate: z.number().nullable(),
			strike_price: z.number().nullable(),
			symbol: z.string().nullable(),
			term: z.number().int().nullable(),
			term_unit: z.string().nullable(),
			today_ugl_amount: z.number().nullable(),
			today_ugl_percentage: z.number().nullable(),
			total_ugl_amount: z.number().nullable(),
			total_ugl_percentage: z.number().nullable(),
			unvested_quantity: z.number().nullable(),
			unvested_value: z.number().nullable(),
			user_guid: z.string().nullable(),
			vested_quantity: z.number().nullable(),
			vested_value: z.number().nullable(),
			vesting_end_date: z.string().nullable(),
			vesting_start_date: z.string().nullable(),
		})
		.strict(),
);
export const InvestmentHoldingV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			cost_basis: z.number().nullable(),
			coupon_yield: z.number().nullable(),
			created_at: z.string().nullable(),
			currency_code: z.string().nullable(),
			current_price: z.number().nullable(),
			current_price_as_of: z.string().nullable(),
			daily_change: z.number().nullable(),
			description: z.string().nullable(),
			expiration: z.string().nullable(),
			face_value: z.number().nullable(),
			frequency: z.string().nullable(),
			guid: z.string().nullable(),
			holding_type: z.string().nullable(),
			issue_date: z.string().nullable(),
			market_value: z.number().nullable(),
			maturity_date: z.string().nullable(),
			member_guid: z.string().nullable(),
			percentage_change: z.number().nullable(),
			purchase_price: z.number().nullable(),
			put_or_call: z.string().nullable(),
			quantity: z.number().nullable(),
			rate: z.number().nullable(),
			strike_price: z.number().nullable(),
			symbol: z.string().nullable(),
			term: z.number().int().nullable(),
			term_unit: z.string().nullable(),
			today_ugl_amount: z.number().nullable(),
			today_ugl_percentage: z.number().nullable(),
			total_ugl_amount: z.number().nullable(),
			total_ugl_percentage: z.number().nullable(),
			unvested_quantity: z.number().nullable(),
			unvested_value: z.number().nullable(),
			user_guid: z.string().nullable(),
			vested_quantity: z.number().nullable(),
			vested_value: z.number().nullable(),
			vesting_end_date: z.string().nullable(),
			vesting_start_date: z.string().nullable(),
		})
		.strict(),
);
export const LocalizationPayloadBillAmountNotStandardV20111101Schema = z.lazy(
	() =>
		z
			.object({
				is_enabled: z.boolean(),
				template: z.literal('BillAmountNotStandard'),
				scenario: z.string().nullable(),
				average_amount: z.number(),
				current_amount: z.number(),
				higher_or_lower: z.string(),
				merchant_name: z.string(),
				percentage_change: z.number(),
				transaction_month: z.string(),
			})
			.strict(),
);
export const LocalizationPayloadBillAmountNotStandardV20111101InputSchema =
	z.lazy(() =>
		z
			.object({
				is_enabled: z.boolean(),
				template: z.literal('BillAmountNotStandard'),
				scenario: z.string().nullable(),
				average_amount: z.number(),
				current_amount: z.number(),
				higher_or_lower: z.string(),
				merchant_name: z.string(),
				percentage_change: z.number(),
				transaction_month: z.string(),
			})
			.strict(),
	);
export const LocalizationPayloadMonthlySubscriptionAggregateV2V20111101Schema =
	z.lazy(() =>
		z
			.object({
				is_enabled: z.boolean(),
				template: z.literal('MonthlySubscriptionAggregateV2'),
				scenario: z.string().nullable(),
				amount_sum: z.number(),
				count: z.number().int(),
				date: z.string(),
			})
			.strict(),
	);
export const LocalizationPayloadMonthlySubscriptionAggregateV2V20111101InputSchema =
	z.lazy(() =>
		z
			.object({
				is_enabled: z.boolean(),
				template: z.literal('MonthlySubscriptionAggregateV2'),
				scenario: z.string().nullable(),
				amount_sum: z.number(),
				count: z.number().int(),
				date: z.string(),
			})
			.strict(),
	);
export const LocalizationPayloadSubscriptionPriceIncreaseV20111101Schema =
	z.lazy(() =>
		z
			.object({
				is_enabled: z.boolean(),
				template: z.literal('SubscriptionPriceIncrease'),
				scenario: z.string().nullable(),
				increase_amount: z.number(),
				merchant_name: z.string(),
			})
			.strict(),
	);
export const LocalizationPayloadSubscriptionPriceIncreaseV20111101InputSchema =
	z.lazy(() =>
		z
			.object({
				is_enabled: z.boolean(),
				template: z.literal('SubscriptionPriceIncrease'),
				scenario: z.string().nullable(),
				increase_amount: z.number(),
				merchant_name: z.string(),
			})
			.strict(),
	);
export const LocalizationPayloadUnsupportedV20111101Schema = z.lazy(() =>
	z.object({ is_enabled: z.literal(false) }).strict(),
);
export const LocalizationPayloadUnsupportedV20111101InputSchema = z.lazy(() =>
	z.object({ is_enabled: z.literal(false) }).strict(),
);
export const MemberBaseV20260929Schema = z.lazy(() =>
	z.object({
		guid: z.string(),
		id: z.string().nullable(),
		metadata: z.string().nullable(),
		name: z.string().nullable(),
		self: z.string(),
	}),
);
export const MemberBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			id: z.string().nullable(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			self: z.string(),
		})
		.strict(),
);
export const MemberCreateParamsV20260929Schema = z.lazy(() =>
	z
		.object({
			background_aggregation_is_disabled: z.boolean().optional(),
			credentials: z
				.array(z.lazy(() => CredentialParamsV20260929Schema))
				.optional(),
			id: z.string().optional(),
			institution_code: z.string(),
			is_oauth: z.boolean().optional(),
			metadata: z.string().optional(),
			use_cases: z
				.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
				.optional(),
		})
		.superRefine((value, context) => {
			if (value.is_oauth !== true && value.credentials === undefined)
				context.addIssue({
					code: 'custom',
					path: ['credentials'],
					message: 'Credentials are required unless is_oauth is true',
				});
		}),
);
export const MemberCreateParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			background_aggregation_is_disabled: z.boolean().optional(),
			credentials: z
				.array(z.lazy(() => CredentialParamsV20260929InputSchema))
				.optional(),
			id: z.string().optional(),
			institution_code: z.string(),
			is_oauth: z.boolean().optional(),
			metadata: z.string().optional(),
			use_cases: z
				.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
				.optional(),
		})
		.strict()
		.superRefine((value, context) => {
			if (value.is_oauth !== true && value.credentials === undefined)
				context.addIssue({
					code: 'custom',
					path: ['credentials'],
					message: 'Credentials are required unless is_oauth is true',
				});
		}),
);
export const MemberDetailsV20260929Schema = z.lazy(() =>
	z
		.object({
			background_aggregation_is_disabled: z.boolean(),
			is_manual: z.boolean().nullable(),
			is_managed_by_user: z.boolean().nullable(),
			use_cases: z
				.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
				.nullable(),
		})
		.strict(),
);
export const MemberDetailsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			background_aggregation_is_disabled: z.boolean(),
			is_manual: z.boolean().nullable(),
			is_managed_by_user: z.boolean().nullable(),
			use_cases: z
				.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
				.nullable(),
		})
		.strict(),
);
export const MemberListResponseSchema = z.lazy(() =>
	z
		.object({
			members: z.array(z.lazy(() => MemberV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const MemberListResponseInputSchema = z.lazy(() =>
	z
		.object({
			members: z.array(z.lazy(() => MemberV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const MemberResponseSchema = z.lazy(() =>
	z.object({ member: z.lazy(() => MemberV20260929Schema) }).strict(),
);
export const MemberResponseInputSchema = z.lazy(() =>
	z.object({ member: z.lazy(() => MemberV20260929InputSchema) }).strict(),
);
export const MemberResumeParamsV20260929Schema = z.lazy(() =>
	z.object({
		challenges: z
			.array(z.lazy(() => CredentialParamsV20260929Schema))
			.optional(),
	}),
);
export const MemberResumeParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			challenges: z
				.array(z.lazy(() => CredentialParamsV20260929InputSchema))
				.optional(),
		})
		.strict(),
);
export const MemberStatusBaseV20260929Schema = z.lazy(() =>
	z.object({
		status: z.union([
			z.literal('CREATED'),
			z.literal('PREVENTED'),
			z.literal('DENIED'),
			z.literal('CHALLENGED'),
			z.literal('REJECTED'),
			z.literal('LOCKED'),
			z.literal('CONNECTED'),
			z.literal('IMPEDED'),
			z.literal('RECONNECTED'),
			z.literal('DEGRADED'),
			z.literal('DISCONNECTED'),
			z.literal('DISCONTINUED'),
			z.literal('CLOSED'),
			z.literal('DELAYED'),
			z.literal('FAILED'),
			z.literal('UPDATED'),
			z.literal('DISABLED'),
			z.literal('IMPORTED'),
			z.literal('RESUMED'),
			z.literal('EXPIRED'),
			z.literal('IMPAIRED'),
			z.literal('PENDING'),
			z.literal(null),
		]),
		error: z
			.object({
				error_type: z.string(),
				error_code: z.string(),
				error_message: z.string(),
				user_message: z.string(),
				locale: z.string().nullable(),
			})
			.strict()
			.nullable(),
		self: z.string(),
	}),
);
export const MemberStatusBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			status: z.union([
				z.literal('CREATED'),
				z.literal('PREVENTED'),
				z.literal('DENIED'),
				z.literal('CHALLENGED'),
				z.literal('REJECTED'),
				z.literal('LOCKED'),
				z.literal('CONNECTED'),
				z.literal('IMPEDED'),
				z.literal('RECONNECTED'),
				z.literal('DEGRADED'),
				z.literal('DISCONNECTED'),
				z.literal('DISCONTINUED'),
				z.literal('CLOSED'),
				z.literal('DELAYED'),
				z.literal('FAILED'),
				z.literal('UPDATED'),
				z.literal('DISABLED'),
				z.literal('IMPORTED'),
				z.literal('RESUMED'),
				z.literal('EXPIRED'),
				z.literal('IMPAIRED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			error: z
				.object({
					error_type: z.string(),
					error_code: z.string(),
					error_message: z.string(),
					user_message: z.string(),
					locale: z.string().nullable(),
				})
				.strict()
				.nullable(),
			self: z.string(),
		})
		.strict(),
);
export const MemberStatusResponseSchema = z.lazy(() =>
	z
		.object({ member_status: z.lazy(() => MemberStatusV20260929Schema) })
		.strict(),
);
export const MemberStatusResponseInputSchema = z.lazy(() =>
	z
		.object({ member_status: z.lazy(() => MemberStatusV20260929InputSchema) })
		.strict(),
);
export const MemberStatusV20260929Schema = z.lazy(() =>
	z
		.object({
			status: z.union([
				z.literal('CREATED'),
				z.literal('PREVENTED'),
				z.literal('DENIED'),
				z.literal('CHALLENGED'),
				z.literal('REJECTED'),
				z.literal('LOCKED'),
				z.literal('CONNECTED'),
				z.literal('IMPEDED'),
				z.literal('RECONNECTED'),
				z.literal('DEGRADED'),
				z.literal('DISCONNECTED'),
				z.literal('DISCONTINUED'),
				z.literal('CLOSED'),
				z.literal('DELAYED'),
				z.literal('FAILED'),
				z.literal('UPDATED'),
				z.literal('DISABLED'),
				z.literal('IMPORTED'),
				z.literal('RESUMED'),
				z.literal('EXPIRED'),
				z.literal('IMPAIRED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			error: z
				.object({
					error_type: z.string(),
					error_code: z.string(),
					error_message: z.string(),
					user_message: z.string(),
					locale: z.string().nullable(),
				})
				.strict()
				.nullable(),
			self: z.string(),
			challenges: z.array(z.lazy(() => ChallengeV20111101Schema)).optional(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			products: z.lazy(() => ProductsBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const MemberStatusV20260929InputSchema = z.lazy(() =>
	z
		.object({
			status: z.union([
				z.literal('CREATED'),
				z.literal('PREVENTED'),
				z.literal('DENIED'),
				z.literal('CHALLENGED'),
				z.literal('REJECTED'),
				z.literal('LOCKED'),
				z.literal('CONNECTED'),
				z.literal('IMPEDED'),
				z.literal('RECONNECTED'),
				z.literal('DEGRADED'),
				z.literal('DISCONNECTED'),
				z.literal('DISCONTINUED'),
				z.literal('CLOSED'),
				z.literal('DELAYED'),
				z.literal('FAILED'),
				z.literal('UPDATED'),
				z.literal('DISABLED'),
				z.literal('IMPORTED'),
				z.literal('RESUMED'),
				z.literal('EXPIRED'),
				z.literal('IMPAIRED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			error: z
				.object({
					error_type: z.string(),
					error_code: z.string(),
					error_message: z.string(),
					user_message: z.string(),
					locale: z.string().nullable(),
				})
				.strict()
				.nullable(),
			self: z.string(),
			challenges: z
				.array(z.lazy(() => ChallengeV20111101InputSchema))
				.optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			products: z.lazy(() => ProductsBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const MemberUpdateParamsV20260929Schema = z.lazy(() =>
	z.object({
		background_aggregation_is_disabled: z.boolean().optional(),
		credentials: z
			.array(z.lazy(() => CredentialParamsV20260929Schema))
			.optional(),
		id: z.string().optional(),
		metadata: z.string().optional(),
		use_cases: z
			.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
			.optional(),
	}),
);
export const MemberUpdateParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			background_aggregation_is_disabled: z.boolean().optional(),
			credentials: z
				.array(z.lazy(() => CredentialParamsV20260929InputSchema))
				.optional(),
			id: z.string().optional(),
			metadata: z.string().optional(),
			use_cases: z
				.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
				.optional(),
		})
		.strict(),
);
export const MemberV20260929Schema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			id: z.string().nullable(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			self: z.string(),
			details: z.lazy(() => MemberDetailsV20260929Schema).optional(),
			institution: z.lazy(() => InstitutionBaseV20260929Schema).optional(),
			member_status: z.lazy(() => MemberStatusBaseV20260929Schema).optional(),
			oauth: z.lazy(() => OauthBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const MemberV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			id: z.string().nullable(),
			metadata: z.string().nullable(),
			name: z.string().nullable(),
			self: z.string(),
			details: z.lazy(() => MemberDetailsV20260929InputSchema).optional(),
			institution: z.lazy(() => InstitutionBaseV20260929InputSchema).optional(),
			member_status: z
				.lazy(() => MemberStatusBaseV20260929InputSchema)
				.optional(),
			oauth: z.lazy(() => OauthBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const MerchantListResponseSchema = z.lazy(() =>
	z
		.object({
			merchants: z.array(z.lazy(() => MerchantV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const MerchantListResponseInputSchema = z.lazy(() =>
	z
		.object({
			merchants: z.array(z.lazy(() => MerchantV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const MerchantLocationResponseSchema = z.lazy(() =>
	z
		.object({
			merchant_location: z.lazy(() => MerchantLocationV20111101Schema),
		})
		.strict(),
);
export const MerchantLocationResponseInputSchema = z.lazy(() =>
	z
		.object({
			merchant_location: z.lazy(() => MerchantLocationV20111101InputSchema),
		})
		.strict(),
);
export const MerchantLocationV20111101Schema = z.lazy(() =>
	z
		.object({
			city: z.string().nullable(),
			country: z.string().nullable(),
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			latitude: z.number().nullable(),
			longitude: z.number().nullable(),
			merchant_guid: z.string().nullable(),
			phone_number: z.string().nullable(),
			postal_code: z.string().nullable(),
			state: z.string().nullable(),
			street_address: z.string().nullable(),
			updated_at: z.string().nullable(),
		})
		.strict(),
);
export const MerchantLocationV20111101InputSchema = z.lazy(() =>
	z
		.object({
			city: z.string().nullable(),
			country: z.string().nullable(),
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			latitude: z.number().nullable(),
			longitude: z.number().nullable(),
			merchant_guid: z.string().nullable(),
			phone_number: z.string().nullable(),
			postal_code: z.string().nullable(),
			state: z.string().nullable(),
			street_address: z.string().nullable(),
			updated_at: z.string().nullable(),
		})
		.strict(),
);
export const MerchantResponseSchema = z.lazy(() =>
	z.object({ merchant: z.lazy(() => MerchantV20111101Schema) }).strict(),
);
export const MerchantResponseInputSchema = z.lazy(() =>
	z.object({ merchant: z.lazy(() => MerchantV20111101InputSchema) }).strict(),
);
export const MerchantV20111101Schema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			logo_updated_at: z.string().nullable(),
			logo_url: z.string().nullable(),
			name: z.string().nullable(),
			updated_at: z.string().nullable(),
			website_url: z.string().nullable(),
		})
		.strict(),
);
export const MerchantV20111101InputSchema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			logo_updated_at: z.string().nullable(),
			logo_url: z.string().nullable(),
			name: z.string().nullable(),
			updated_at: z.string().nullable(),
			website_url: z.string().nullable(),
		})
		.strict(),
);
export const MergeAccountResponseSchema = z.lazy(() =>
	z.object({ account: z.lazy(() => AccountV20111101Schema) }).strict(),
);
export const MergeAccountResponseInputSchema = z.lazy(() =>
	z.object({ account: z.lazy(() => AccountV20111101InputSchema) }).strict(),
);
export const MergeAccountsRequestSchema = z.lazy(() =>
	z.object({ account_guids: z.array(z.string()).min(2) }),
);
export const MergeAccountsRequestInputSchema = z.lazy(() =>
	z.object({ account_guids: z.array(z.string()).min(2) }).strict(),
);
export const MicrodepositElementsV20111101Schema = z.lazy(() =>
	z.object({
		account_name: z.string().nullable().optional(),
		account_number: z.string().nullable().optional(),
		account_type: z
			.union([
				z.literal('CHECKING'),
				z.literal('SAVINGS'),
				z.literal('UNKNOWN'),
				z.literal(null),
			])
			.optional(),
		email: z.string().optional(),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		routing_number: z.string().nullable().optional(),
	}),
);
export const MicrodepositElementsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_name: z.string().nullable().optional(),
			account_number: z.string().nullable().optional(),
			account_type: z
				.union([
					z.literal('CHECKING'),
					z.literal('SAVINGS'),
					z.literal('UNKNOWN'),
					z.literal(null),
				])
				.optional(),
			email: z.string().optional(),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			routing_number: z.string().nullable().optional(),
		})
		.strict(),
);
export const MicrodepositListResponseSchema = z.lazy(() =>
	z
		.object({
			micro_deposits: z.array(
				z
					.object({
						account_name: z.string().nullable(),
						account_number: z.string().nullable(),
						account_type: z.union([
							z.literal('CHECKING'),
							z.literal('SAVINGS'),
							z.literal('UNKNOWN'),
							z.literal(null),
						]),
						email: z.string(),
						first_name: z.string(),
						last_name: z.string(),
						routing_number: z.string().nullable(),
						created_at: z.string().nullable(),
						error_code: z.string().nullable(),
						error_message: z.string().nullable(),
						guid: z.string(),
						institution_code: z.string().nullable(),
						institution_name: z.string().nullable(),
						status: z.string(),
						updated_at: z.string(),
						verified_at: z.string().nullable(),
					})
					.strict(),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const MicrodepositListResponseInputSchema = z.lazy(() =>
	z
		.object({
			micro_deposits: z.array(
				z
					.object({
						account_name: z.string().nullable(),
						account_number: z.string().nullable(),
						account_type: z.union([
							z.literal('CHECKING'),
							z.literal('SAVINGS'),
							z.literal('UNKNOWN'),
							z.literal(null),
						]),
						email: z.string(),
						first_name: z.string(),
						last_name: z.string(),
						routing_number: z.string().nullable(),
						created_at: z.string().nullable(),
						error_code: z.string().nullable(),
						error_message: z.string().nullable(),
						guid: z.string(),
						institution_code: z.string().nullable(),
						institution_name: z.string().nullable(),
						status: z.string(),
						updated_at: z.string(),
						verified_at: z.string().nullable(),
					})
					.strict(),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const MicrodepositResponseSchema = z.lazy(() =>
	z
		.object({
			micro_deposit: z
				.object({
					account_name: z.string().nullable(),
					account_number: z.string().nullable(),
					account_type: z.union([
						z.literal('CHECKING'),
						z.literal('SAVINGS'),
						z.literal('UNKNOWN'),
						z.literal(null),
					]),
					email: z.string(),
					first_name: z.string(),
					last_name: z.string(),
					routing_number: z.string().nullable(),
					created_at: z.string().nullable(),
					error_code: z.string().nullable(),
					error_message: z.string().nullable(),
					guid: z.string(),
					institution_code: z.string().nullable(),
					institution_name: z.string().nullable(),
					status: z.string(),
					updated_at: z.string(),
					verified_at: z.string().nullable(),
				})
				.strict(),
		})
		.strict(),
);
export const MicrodepositResponseInputSchema = z.lazy(() =>
	z
		.object({
			micro_deposit: z
				.object({
					account_name: z.string().nullable(),
					account_number: z.string().nullable(),
					account_type: z.union([
						z.literal('CHECKING'),
						z.literal('SAVINGS'),
						z.literal('UNKNOWN'),
						z.literal(null),
					]),
					email: z.string(),
					first_name: z.string(),
					last_name: z.string(),
					routing_number: z.string().nullable(),
					created_at: z.string().nullable(),
					error_code: z.string().nullable(),
					error_message: z.string().nullable(),
					guid: z.string(),
					institution_code: z.string().nullable(),
					institution_name: z.string().nullable(),
					status: z.string(),
					updated_at: z.string(),
					verified_at: z.string().nullable(),
				})
				.strict(),
		})
		.strict(),
);
export const MicrodepositV20111101Schema = z.lazy(() =>
	z.object({
		created_at: z.string().nullable().optional(),
		error_code: z.string().nullable().optional(),
		error_message: z.string().nullable().optional(),
		guid: z.string().optional(),
		institution_code: z.string().nullable().optional(),
		institution_name: z.string().nullable().optional(),
		status: z.string().optional(),
		updated_at: z.string().optional(),
		verified_at: z.string().nullable().optional(),
	}),
);
export const MicrodepositV20111101InputSchema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable().optional(),
			error_code: z.string().nullable().optional(),
			error_message: z.string().nullable().optional(),
			guid: z.string().optional(),
			institution_code: z.string().nullable().optional(),
			institution_name: z.string().nullable().optional(),
			status: z.string().optional(),
			updated_at: z.string().optional(),
			verified_at: z.string().nullable().optional(),
		})
		.strict(),
);
export const MicrodepositVerifyParamsV20111101Schema = z.lazy(() =>
	z.object({
		deposit_amount_1: z.number().optional(),
		deposit_amount_2: z.number().optional(),
	}),
);
export const MicrodepositVerifyParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			deposit_amount_1: z.number().optional(),
			deposit_amount_2: z.number().optional(),
		})
		.strict(),
);
export const MonthlyAccountBalanceListResponseSchema = z.lazy(() =>
	z
		.object({
			monthly_account_balances: z.array(
				z.lazy(() => MonthlyAccountBalanceV20250224Schema),
			),
		})
		.strict(),
);
export const MonthlyAccountBalanceListResponseInputSchema = z.lazy(() =>
	z
		.object({
			monthly_account_balances: z.array(
				z.lazy(() => MonthlyAccountBalanceV20250224InputSchema),
			),
		})
		.strict(),
);
export const MonthlyAccountBalanceV20250224Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			balance: z.number(),
			month: z.number(),
			transaction_total: z.number().nullable(),
			user_guid: z.string(),
			year: z.number(),
		})
		.strict(),
);
export const MonthlyAccountBalanceV20250224InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			balance: z.number(),
			month: z.number(),
			transaction_total: z.number().nullable(),
			user_guid: z.string(),
			year: z.number(),
		})
		.strict(),
);
export const MonthlyCashFlowProfileUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({
		goals_contribution: z.number().optional(),
		uses_estimated_goals_contribution: z.boolean().optional(),
	}),
);
export const MonthlyCashFlowProfileUpdateParamsV20111101InputSchema = z.lazy(
	() =>
		z
			.object({
				goals_contribution: z.number().optional(),
				uses_estimated_goals_contribution: z.boolean().optional(),
			})
			.strict(),
);
export const MonthlyCashFlowResponseSchema = z.lazy(() =>
	z
		.object({
			monthly_cash_flow_profile: z.lazy(() => MonthlyCashFlowV20111101Schema),
		})
		.strict(),
);
export const MonthlyCashFlowResponseInputSchema = z.lazy(() =>
	z
		.object({
			monthly_cash_flow_profile: z.lazy(
				() => MonthlyCashFlowV20111101InputSchema,
			),
		})
		.strict(),
);
export const MonthlyCashFlowV20111101Schema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			user_guid: z.string(),
			budgeted_income: z.number(),
			budgeted_expenses: z.number(),
			goals_contribution: z.number(),
			estimated_goals_contribution: z.number().nullable(),
			uses_estimated_goals_contribution: z.boolean(),
		})
		.strict(),
);
export const MonthlyCashFlowV20111101InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			user_guid: z.string(),
			budgeted_income: z.number(),
			budgeted_expenses: z.number(),
			goals_contribution: z.number(),
			estimated_goals_contribution: z.number().nullable(),
			uses_estimated_goals_contribution: z.boolean(),
		})
		.strict(),
);
export const MxRecordBaseV20260929Schema = z.lazy(() =>
	z.object({
		created_at: z.string().nullable(),
		updated_at: z.string().nullable(),
	}),
);
export const MxRecordBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			updated_at: z.string().nullable(),
		})
		.strict(),
);
export const NotificationListResponseSchema = z.lazy(() =>
	z
		.object({
			notifications: z.array(z.lazy(() => NotificationV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const NotificationListResponseInputSchema = z.lazy(() =>
	z
		.object({
			notifications: z.array(z.lazy(() => NotificationV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const NotificationParamsV20111101Schema = z.lazy(() =>
	z.object({ content: z.string(), subject: z.string() }),
);
export const NotificationParamsV20111101InputSchema = z.lazy(() =>
	z.object({ content: z.string(), subject: z.string() }).strict(),
);
export const NotificationResponseSchema = z.lazy(() =>
	z
		.object({ notification: z.lazy(() => NotificationV20111101Schema) })
		.strict(),
);
export const NotificationResponseInputSchema = z.lazy(() =>
	z
		.object({ notification: z.lazy(() => NotificationV20111101InputSchema) })
		.strict(),
);
export const NotificationV20111101Schema = z.lazy(() =>
	z
		.object({
			channel: z.union([
				z.literal('EMAIL'),
				z.literal('SMS'),
				z.literal('PUSH'),
				z.literal('IN_APP'),
				z.literal('WEBHOOK'),
				z.literal(null),
			]),
			content: z.string(),
			created_at: z.string(),
			deep_link_guid: z.string().nullable(),
			delivered_at: z.string().nullable(),
			entity_guid: z.string().nullable(),
			guid: z.string().nullable(),
			has_been_delivered: z.boolean().nullable(),
			has_been_viewed: z.boolean().nullable(),
			notification_type: z.string().nullable(),
			subject: z.string().nullable(),
			threshold: z.number().int().nullable(),
		})
		.strict(),
);
export const NotificationV20111101InputSchema = z.lazy(() =>
	z
		.object({
			channel: z.union([
				z.literal('EMAIL'),
				z.literal('SMS'),
				z.literal('PUSH'),
				z.literal('IN_APP'),
				z.literal('WEBHOOK'),
				z.literal(null),
			]),
			content: z.string(),
			created_at: z.string(),
			deep_link_guid: z.string().nullable(),
			delivered_at: z.string().nullable(),
			entity_guid: z.string().nullable(),
			guid: z.string().nullable(),
			has_been_delivered: z.boolean().nullable(),
			has_been_viewed: z.boolean().nullable(),
			notification_type: z.string().nullable(),
			subject: z.string().nullable(),
			threshold: z.number().int().nullable(),
		})
		.strict(),
);
export const OauthAuthorizationUrlParamsV20260929Schema = z.lazy(() =>
	z.object({
		client_redirect_url: z.string().optional(),
		enable_app2app: z.boolean().optional(),
		referral_source: z.string().optional(),
		ui_message_webview_url_scheme: z.string().optional(),
	}),
);
export const OauthAuthorizationUrlParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			client_redirect_url: z.string().optional(),
			enable_app2app: z.boolean().optional(),
			referral_source: z.string().optional(),
			ui_message_webview_url_scheme: z.string().optional(),
		})
		.strict(),
);
export const OauthAuthorizationUrlResponseSchema = z.lazy(() =>
	z
		.object({ oauth: z.lazy(() => OauthAuthorizationUrlV20260929Schema) })
		.strict(),
);
export const OauthAuthorizationUrlResponseInputSchema = z.lazy(() =>
	z
		.object({ oauth: z.lazy(() => OauthAuthorizationUrlV20260929InputSchema) })
		.strict(),
);
export const OauthAuthorizationUrlV20260929Schema = z.lazy(() =>
	z
		.object({
			is_oauth: z.boolean().nullable(),
			authorization_url: z.string().nullable().optional(),
			self: z.string(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const OauthAuthorizationUrlV20260929InputSchema = z.lazy(() =>
	z
		.object({
			is_oauth: z.boolean().nullable(),
			authorization_url: z.string().nullable().optional(),
			self: z.string(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const OauthBaseV20260929Schema = z.lazy(() =>
	z.object({
		is_oauth: z.boolean().nullable(),
		authorization_url: z.string().nullable().optional(),
		self: z.string(),
	}),
);
export const OauthBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			is_oauth: z.boolean().nullable(),
			authorization_url: z.string().nullable().optional(),
			self: z.string(),
		})
		.strict(),
);
export const OptionV20111101Schema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			label: z.string().nullable(),
			value: z.string().nullable(),
		})
		.strict(),
);
export const OptionV20111101InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			label: z.string().nullable(),
			value: z.string().nullable(),
		})
		.strict(),
);
export const PaginationSchema = z.lazy(() =>
	z
		.object({
			current_page: z.number().int(),
			per_page: z.number().int(),
			total_entries: z.number().int(),
			total_pages: z.number().int(),
		})
		.strict(),
);
export const PaginationInputSchema = z.lazy(() =>
	z
		.object({
			current_page: z.number().int(),
			per_page: z.number().int(),
			total_entries: z.number().int(),
			total_pages: z.number().int(),
		})
		.strict(),
);
export const ProductSupportV20260929Schema = z.lazy(() =>
	z.object({ is_supported: z.boolean().nullable() }).strict(),
);
export const ProductSupportV20260929InputSchema = z.lazy(() =>
	z.object({ is_supported: z.boolean().nullable() }).strict(),
);
export const ProductsBaseV20260929Schema = z.lazy(() =>
	z.object({
		last_attempted_at: z.string().nullable(),
		last_updated_at: z.string().nullable(),
		account_verification: z.lazy(() => ProductSupportV20260929Schema),
		identity_verification: z.lazy(() => ProductSupportV20260929Schema),
		investments: z.lazy(() => ProductSupportV20260929Schema),
		rewards: z.lazy(() => ProductSupportV20260929Schema),
		statements: z.lazy(() => ProductSupportV20260929Schema),
		transaction_history: z.lazy(() => ProductSupportV20260929Schema),
		transactions: z.lazy(() => ProductSupportV20260929Schema),
	}),
);
export const ProductsBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			last_attempted_at: z.string().nullable(),
			last_updated_at: z.string().nullable(),
			account_verification: z.lazy(() => ProductSupportV20260929InputSchema),
			identity_verification: z.lazy(() => ProductSupportV20260929InputSchema),
			investments: z.lazy(() => ProductSupportV20260929InputSchema),
			rewards: z.lazy(() => ProductSupportV20260929InputSchema),
			statements: z.lazy(() => ProductSupportV20260929InputSchema),
			transaction_history: z.lazy(() => ProductSupportV20260929InputSchema),
			transactions: z.lazy(() => ProductSupportV20260929InputSchema),
		})
		.strict(),
);
export const RepeatingTransactionListResponseSchema = z.lazy(() =>
	z
		.object({
			repeating_transactions: z.array(
				z.lazy(() => RepeatingTransactionV20111101Schema),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const RepeatingTransactionListResponseInputSchema = z.lazy(() =>
	z
		.object({
			repeating_transactions: z.array(
				z.lazy(() => RepeatingTransactionV20111101InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const RepeatingTransactionResponseSchema = z.lazy(() =>
	z
		.object({
			repeating_transaction: z.lazy(() => RepeatingTransactionV20111101Schema),
		})
		.strict(),
);
export const RepeatingTransactionResponseInputSchema = z.lazy(() =>
	z
		.object({
			repeating_transaction: z.lazy(
				() => RepeatingTransactionV20111101InputSchema,
			),
		})
		.strict(),
);
export const RepeatingTransactionV20111101Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			amount: z.number().nullable(),
			description: z.string(),
			guid: z.string(),
			member_guid: z.string(),
			merchant_guid: z.string(),
			last_posted_date: z.string(),
			predicted_occurs_on: z.string(),
			recurrence_type: z.union([
				z.literal('EVERY_WEEK'),
				z.literal('EVERY_OTHER_WEEK'),
				z.literal('TWICE_A_MONTH'),
				z.literal('EVERY_MONTH'),
				z.literal('EVERY_OTHER_MONTH'),
				z.literal('EVERY_QUARTER'),
				z.literal('EVERY_OTHER_QUARTER'),
				z.literal('EVERY_YEAR'),
				z.literal('UNKNOWN'),
			]),
			user_guid: z.string(),
			repeating_transaction_type: z.union([
				z.literal('BILL'),
				z.literal('SUBSCRIPTION'),
				z.literal('INCOME'),
				z.literal('UNKNOWN'),
			]),
			transaction_type: z.union([z.literal('DEBIT'), z.literal('CREDIT')]),
		})
		.strict(),
);
export const RepeatingTransactionV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			amount: z.number().nullable(),
			description: z.string(),
			guid: z.string(),
			member_guid: z.string(),
			merchant_guid: z.string(),
			last_posted_date: z.string(),
			predicted_occurs_on: z.string(),
			recurrence_type: z.union([
				z.literal('EVERY_WEEK'),
				z.literal('EVERY_OTHER_WEEK'),
				z.literal('TWICE_A_MONTH'),
				z.literal('EVERY_MONTH'),
				z.literal('EVERY_OTHER_MONTH'),
				z.literal('EVERY_QUARTER'),
				z.literal('EVERY_OTHER_QUARTER'),
				z.literal('EVERY_YEAR'),
				z.literal('UNKNOWN'),
			]),
			user_guid: z.string(),
			repeating_transaction_type: z.union([
				z.literal('BILL'),
				z.literal('SUBSCRIPTION'),
				z.literal('INCOME'),
				z.literal('UNKNOWN'),
			]),
			transaction_type: z.union([z.literal('DEBIT'), z.literal('CREDIT')]),
		})
		.strict(),
);
export const RepositionGoalsRequestSchema = z.lazy(() =>
	z.object({
		goals: z.array(z.lazy(() => GoalRepositionParamsV20111101Schema)),
	}),
);
export const RepositionGoalsRequestInputSchema = z.lazy(() =>
	z
		.object({
			goals: z.array(z.lazy(() => GoalRepositionParamsV20111101InputSchema)),
		})
		.strict(),
);
export const RepositionGoalsResponseSchema = z.lazy(() =>
	z.object({ goals: z.array(z.lazy(() => GoalV20111101Schema)) }).strict(),
);
export const RepositionGoalsResponseInputSchema = z.lazy(() =>
	z.object({ goals: z.array(z.lazy(() => GoalV20111101InputSchema)) }).strict(),
);
export const ResumeMemberRequestSchema = z.lazy(() =>
	z.object({ member: z.lazy(() => MemberResumeParamsV20260929Schema) }),
);
export const ResumeMemberRequestInputSchema = z.lazy(() =>
	z
		.object({ member: z.lazy(() => MemberResumeParamsV20260929InputSchema) })
		.strict(),
);
export const RewardBaseV20260929Schema = z.lazy(() =>
	z.object({
		balance: z.number(),
		description: z.string(),
		guid: z.string(),
		unit_type: z.string(),
		self: z.string(),
	}),
);
export const RewardBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			balance: z.number(),
			description: z.string(),
			guid: z.string(),
			unit_type: z.string(),
			self: z.string(),
		})
		.strict(),
);
export const RewardListResponseSchema = z.lazy(() =>
	z
		.object({
			rewards: z.array(z.lazy(() => RewardV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const RewardListResponseInputSchema = z.lazy(() =>
	z
		.object({
			rewards: z.array(z.lazy(() => RewardV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const RewardResponseSchema = z.lazy(() =>
	z.object({ reward: z.lazy(() => RewardV20260929Schema) }).strict(),
);
export const RewardResponseInputSchema = z.lazy(() =>
	z.object({ reward: z.lazy(() => RewardV20260929InputSchema) }).strict(),
);
export const RewardV20260929Schema = z.lazy(() =>
	z
		.object({
			balance: z.number(),
			description: z.string(),
			guid: z.string(),
			unit_type: z.string(),
			self: z.string(),
			account: z.lazy(() => AccountBaseV20260929Schema).optional(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const RewardV20260929InputSchema = z.lazy(() =>
	z
		.object({
			balance: z.number(),
			description: z.string(),
			guid: z.string(),
			unit_type: z.string(),
			self: z.string(),
			account: z.lazy(() => AccountBaseV20260929InputSchema).optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const SpendingPlanAccountListResponseSchema = z.lazy(() =>
	z
		.object({
			spending_plan_accounts: z.array(
				z.lazy(() => SpendingPlanAccountV20111101Schema),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const SpendingPlanAccountListResponseInputSchema = z.lazy(() =>
	z
		.object({
			spending_plan_accounts: z.array(
				z.lazy(() => SpendingPlanAccountV20111101InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const SpendingPlanAccountResponseSchema = z.lazy(() =>
	z
		.object({
			spending_plan_account: z.lazy(() => SpendingPlanAccountV20111101Schema),
		})
		.strict(),
);
export const SpendingPlanAccountResponseInputSchema = z.lazy(() =>
	z
		.object({
			spending_plan_account: z.lazy(
				() => SpendingPlanAccountV20111101InputSchema,
			),
		})
		.strict(),
);
export const SpendingPlanAccountV20111101Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			created_at: z.string(),
			guid: z.string(),
			spending_plan_guid: z.string(),
			updated_at: z.string(),
			user_guid: z.string(),
		})
		.strict(),
);
export const SpendingPlanAccountV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			created_at: z.string(),
			guid: z.string(),
			spending_plan_guid: z.string(),
			updated_at: z.string(),
			user_guid: z.string(),
		})
		.strict(),
);
export const SpendingPlanIterationItemListResponseSchema = z.lazy(() =>
	z
		.object({
			iteration_items: z.array(
				z.lazy(() => SpendingPlanIterationItemV20111101Schema),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const SpendingPlanIterationItemListResponseInputSchema = z.lazy(() =>
	z
		.object({
			iteration_items: z.array(
				z.lazy(() => SpendingPlanIterationItemV20111101InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const SpendingPlanIterationItemParamsV20111101Schema = z.lazy(() =>
	z.object({
		category_guid: z.string().optional(),
		is_one_time: z.boolean().optional(),
		is_rollover: z.boolean().optional(),
		item_type: z.number().optional(),
		planned_amount: z.number(),
		rollover_amount: z.number().optional(),
		scheduled_payment_guid: z.string().optional(),
		top_level_category_guid: z.string().optional(),
	}),
);
export const SpendingPlanIterationItemParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			category_guid: z.string().optional(),
			is_one_time: z.boolean().optional(),
			is_rollover: z.boolean().optional(),
			item_type: z.number().optional(),
			planned_amount: z.number(),
			rollover_amount: z.number().optional(),
			scheduled_payment_guid: z.string().optional(),
			top_level_category_guid: z.string().optional(),
		})
		.strict(),
);
export const SpendingPlanIterationItemResponseSchema = z.lazy(() =>
	z
		.object({
			iteration_item: z.lazy(() => SpendingPlanIterationItemV20111101Schema),
		})
		.strict(),
);
export const SpendingPlanIterationItemResponseInputSchema = z.lazy(() =>
	z
		.object({
			iteration_item: z.lazy(
				() => SpendingPlanIterationItemV20111101InputSchema,
			),
		})
		.strict(),
);
export const SpendingPlanIterationItemV20111101Schema = z.lazy(() =>
	z
		.object({
			actual_amount: z.number().nullable(),
			category_guid: z.string().nullable(),
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			item_type: z.union([
				z.literal(0),
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(null),
			]),
			planned_amount: z.number().nullable(),
			scheduled_payment_guid: z.string().nullable(),
			spending_plan_iteration_guid: z.string().nullable(),
			top_level_category_guid: z.string().nullable(),
			transaction_guids: z.array(z.string().nullable()),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const SpendingPlanIterationItemV20111101InputSchema = z.lazy(() =>
	z
		.object({
			actual_amount: z.number().nullable(),
			category_guid: z.string().nullable(),
			created_at: z.string().nullable(),
			guid: z.string().nullable(),
			item_type: z.union([
				z.literal(0),
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(null),
			]),
			planned_amount: z.number().nullable(),
			scheduled_payment_guid: z.string().nullable(),
			spending_plan_iteration_guid: z.string().nullable(),
			top_level_category_guid: z.string().nullable(),
			transaction_guids: z.array(z.string().nullable()),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const SpendingPlanIterationListResponseSchema = z.lazy(() =>
	z
		.object({
			iterations: z.array(z.lazy(() => SpendingPlanIterationV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const SpendingPlanIterationListResponseInputSchema = z.lazy(() =>
	z
		.object({
			iterations: z.array(
				z.lazy(() => SpendingPlanIterationV20111101InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const SpendingPlanIterationResponseSchema = z.lazy(() =>
	z
		.object({ iteration: z.lazy(() => SpendingPlanIterationV20111101Schema) })
		.strict(),
);
export const SpendingPlanIterationResponseInputSchema = z.lazy(() =>
	z
		.object({
			iteration: z.lazy(() => SpendingPlanIterationV20111101InputSchema),
		})
		.strict(),
);
export const SpendingPlanIterationV20111101Schema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			end_on: z.string().nullable(),
			guid: z.string().nullable(),
			iteration_number: z.number().int().nullable(),
			spending_plan_guid: z.string().nullable(),
			start_on: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const SpendingPlanIterationV20111101InputSchema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			end_on: z.string().nullable(),
			guid: z.string().nullable(),
			iteration_number: z.number().int().nullable(),
			spending_plan_guid: z.string().nullable(),
			start_on: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const SpendingPlanListResponseSchema = z.lazy(() =>
	z
		.object({
			spending_plans: z.array(z.lazy(() => SpendingPlanV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const SpendingPlanListResponseInputSchema = z.lazy(() =>
	z
		.object({
			spending_plans: z.array(z.lazy(() => SpendingPlanV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const SpendingPlanResponseSchema = z.lazy(() =>
	z
		.object({ spending_plan: z.lazy(() => SpendingPlanV20111101Schema) })
		.strict(),
);
export const SpendingPlanResponseInputSchema = z.lazy(() =>
	z
		.object({ spending_plan: z.lazy(() => SpendingPlanV20111101InputSchema) })
		.strict(),
);
export const SpendingPlanV20111101Schema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			current_iteration_number: z.number().int().nullable(),
			guid: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const SpendingPlanV20111101InputSchema = z.lazy(() =>
	z
		.object({
			created_at: z.string().nullable(),
			current_iteration_number: z.number().int().nullable(),
			guid: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const SplitTransactionParamsV20260929Schema = z.lazy(() =>
	z.object({
		amount: z.number(),
		description: z.string().optional(),
		category_guid: z.string().nullable().optional(),
		memo: z.string().optional(),
	}),
);
export const SplitTransactionParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			description: z.string().optional(),
			category_guid: z.string().nullable().optional(),
			memo: z.string().optional(),
		})
		.strict(),
);
export const SplitTransactionRequestSchema = z.lazy(() =>
	z.object({
		transactions: z.array(z.lazy(() => SplitTransactionParamsV20260929Schema)),
	}),
);
export const SplitTransactionRequestInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(
				z.lazy(() => SplitTransactionParamsV20260929InputSchema),
			),
		})
		.strict(),
);
export const SplitTransactionResponseSchema = z.lazy(() =>
	z
		.object({ transactions: z.array(z.lazy(() => TransactionV20260929Schema)) })
		.strict(),
);
export const SplitTransactionResponseInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(z.lazy(() => TransactionV20260929InputSchema)),
		})
		.strict(),
);
export const StatementBaseV20260929Schema = z.lazy(() =>
	z.object({
		content_hash: z.string().nullable(),
		guid: z.string().nullable(),
		uri: z.string().nullable(),
	}),
);
export const StatementBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			content_hash: z.string().nullable(),
			guid: z.string().nullable(),
			uri: z.string().nullable(),
		})
		.strict(),
);
export const StatementListResponseSchema = z.lazy(() =>
	z
		.object({
			statements: z.array(z.lazy(() => StatementV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const StatementListResponseInputSchema = z.lazy(() =>
	z
		.object({
			statements: z.array(z.lazy(() => StatementV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const StatementResponseSchema = z.lazy(() =>
	z.object({ statement: z.lazy(() => StatementV20260929Schema) }).strict(),
);
export const StatementResponseInputSchema = z.lazy(() =>
	z.object({ statement: z.lazy(() => StatementV20260929InputSchema) }).strict(),
);
export const StatementV20260929Schema = z.lazy(() =>
	z
		.object({
			content_hash: z.string().nullable(),
			guid: z.string().nullable(),
			uri: z.string().nullable(),
			account: z.lazy(() => AccountBaseV20260929Schema).optional(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const StatementV20260929InputSchema = z.lazy(() =>
	z
		.object({
			content_hash: z.string().nullable(),
			guid: z.string().nullable(),
			uri: z.string().nullable(),
			account: z.lazy(() => AccountBaseV20260929InputSchema).optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const TagListResponseSchema = z.lazy(() =>
	z
		.object({
			tags: z.array(z.lazy(() => TagV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const TagListResponseInputSchema = z.lazy(() =>
	z
		.object({
			tags: z.array(z.lazy(() => TagV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const TagParamsV20111101Schema = z.lazy(() =>
	z.object({ name: z.string() }),
);
export const TagParamsV20111101InputSchema = z.lazy(() =>
	z.object({ name: z.string() }).strict(),
);
export const TagResponseSchema = z.lazy(() =>
	z.object({ tag: z.lazy(() => TagV20111101Schema) }).strict(),
);
export const TagResponseInputSchema = z.lazy(() =>
	z.object({ tag: z.lazy(() => TagV20111101InputSchema) }).strict(),
);
export const TagV20111101Schema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			name: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const TagV20111101InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			name: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const TaggingCreateParamsV20111101Schema = z.lazy(() =>
	z.object({ tag_guid: z.string(), transaction_guid: z.string() }),
);
export const TaggingCreateParamsV20111101InputSchema = z.lazy(() =>
	z.object({ tag_guid: z.string(), transaction_guid: z.string() }).strict(),
);
export const TaggingListResponseSchema = z.lazy(() =>
	z
		.object({
			taggings: z.array(z.lazy(() => TaggingV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const TaggingListResponseInputSchema = z.lazy(() =>
	z
		.object({
			taggings: z.array(z.lazy(() => TaggingV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const TaggingResponseSchema = z.lazy(() =>
	z.object({ tagging: z.lazy(() => TaggingV20111101Schema) }).strict(),
);
export const TaggingResponseInputSchema = z.lazy(() =>
	z.object({ tagging: z.lazy(() => TaggingV20111101InputSchema) }).strict(),
);
export const TaggingUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({ tag_guid: z.string() }),
);
export const TaggingUpdateParamsV20111101InputSchema = z.lazy(() =>
	z.object({ tag_guid: z.string() }).strict(),
);
export const TaggingV20111101Schema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			member_is_managed_by_user: z.boolean().nullable(),
			tag_guid: z.string().nullable(),
			transaction_guid: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const TaggingV20111101InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string().nullable(),
			member_is_managed_by_user: z.boolean().nullable(),
			tag_guid: z.string().nullable(),
			transaction_guid: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const TransactionBaseV20260929Schema = z.lazy(() =>
	z.object({
		amount: z.number(),
		currency_code: z.string().nullable(),
		date: z.string().nullable(),
		description: z.string().nullable(),
		guid: z.string().nullable(),
		id: z.string().nullable(),
		self: z.string(),
		status: z.union([
			z.literal('POSTED'),
			z.literal('PENDING'),
			z.literal(null),
		]),
		type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
	}),
);
export const TransactionBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			currency_code: z.string().nullable(),
			date: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			self: z.string(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
		})
		.strict(),
);
export const TransactionCreateParamsV20260929Schema = z.lazy(() =>
	z.object({
		amount: z.number().nullable(),
		date: z.string(),
		description: z.string(),
		type: z.union([z.literal('CREDIT'), z.literal('DEBIT')]),
		category_guid: z.string().nullable().optional(),
		currency_code: z.string().nullable().optional(),
		has_been_viewed: z.boolean().optional(),
		is_hidden: z.boolean().optional(),
		is_international: z.boolean().optional(),
		memo: z.string().optional(),
		metadata: z.string().optional(),
		skip_webhook: z.boolean().optional(),
	}),
);
export const TransactionCreateParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number().nullable(),
			date: z.string(),
			description: z.string(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT')]),
			category_guid: z.string().nullable().optional(),
			currency_code: z.string().nullable().optional(),
			has_been_viewed: z.boolean().optional(),
			is_hidden: z.boolean().optional(),
			is_international: z.boolean().optional(),
			memo: z.string().optional(),
			metadata: z.string().optional(),
			skip_webhook: z.boolean().optional(),
		})
		.strict(),
);
export const TransactionDetailsV20260929Schema = z.lazy(() =>
	z
		.object({
			check_number: z.string().nullable(),
			extended_transaction_type: z.string().nullable(),
			has_been_split: z.boolean(),
			has_been_viewed: z.boolean().nullable(),
			is_direct_deposit: z.boolean(),
			is_expense: z.boolean(),
			is_fee: z.boolean(),
			is_flagged: z.boolean().nullable(),
			is_hidden: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			is_international: z.boolean().nullable(),
			is_managed_by_user: z.boolean().nullable(),
			is_manual: z.boolean().nullable(),
			is_recurring: z.boolean().nullable(),
			is_subscription: z.boolean(),
			localized_description: z.string().nullable(),
			localized_memo: z.string().nullable(),
			memo: z.string().nullable(),
			posted_at: z.string().nullable(),
			transacted_at: z.string().nullable(),
		})
		.strict(),
);
export const TransactionDetailsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			check_number: z.string().nullable(),
			extended_transaction_type: z.string().nullable(),
			has_been_split: z.boolean(),
			has_been_viewed: z.boolean().nullable(),
			is_direct_deposit: z.boolean(),
			is_expense: z.boolean(),
			is_fee: z.boolean(),
			is_flagged: z.boolean().nullable(),
			is_hidden: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			is_international: z.boolean().nullable(),
			is_managed_by_user: z.boolean().nullable(),
			is_manual: z.boolean().nullable(),
			is_recurring: z.boolean().nullable(),
			is_subscription: z.boolean(),
			localized_description: z.string().nullable(),
			localized_memo: z.string().nullable(),
			memo: z.string().nullable(),
			posted_at: z.string().nullable(),
			transacted_at: z.string().nullable(),
		})
		.strict(),
);
export const TransactionFeedV20260929Schema = z.lazy(() =>
	z
		.object({
			amount: z.number().nullable(),
			check_number: z.string().nullable(),
			currency_code: z.string().nullable(),
			description: z.string().nullable(),
			is_international: z.boolean().nullable(),
			latitude: z.number().nullable(),
			longitude: z.number().nullable(),
			memo: z.string().nullable(),
			posted_at: z.string().nullable(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			transacted_at: z.string().nullable(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
		})
		.strict(),
);
export const TransactionFeedV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number().nullable(),
			check_number: z.string().nullable(),
			currency_code: z.string().nullable(),
			description: z.string().nullable(),
			is_international: z.boolean().nullable(),
			latitude: z.number().nullable(),
			longitude: z.number().nullable(),
			memo: z.string().nullable(),
			posted_at: z.string().nullable(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			transacted_at: z.string().nullable(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
		})
		.strict(),
);
export const TransactionListResponseSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(z.lazy(() => TransactionV20260929Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const TransactionListResponseInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(z.lazy(() => TransactionV20260929InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const TransactionResponseSchema = z.lazy(() =>
	z.object({ transaction: z.lazy(() => TransactionV20260929Schema) }).strict(),
);
export const TransactionResponseInputSchema = z.lazy(() =>
	z
		.object({ transaction: z.lazy(() => TransactionV20260929InputSchema) })
		.strict(),
);
export const TransactionRuleCreateParamsV20111101Schema = z.lazy(() =>
	z.object({
		category_guid: z.string().nullable(),
		description: z.string().optional(),
		match_description: z.string(),
	}),
);
export const TransactionRuleCreateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			category_guid: z.string().nullable(),
			description: z.string().optional(),
			match_description: z.string(),
		})
		.strict(),
);
export const TransactionRuleListResponseSchema = z.lazy(() =>
	z
		.object({
			transaction_rules: z.array(z.lazy(() => TransactionRuleV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const TransactionRuleListResponseInputSchema = z.lazy(() =>
	z
		.object({
			transaction_rules: z.array(
				z.lazy(() => TransactionRuleV20111101InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const TransactionRuleResponseSchema = z.lazy(() =>
	z
		.object({ transaction_rule: z.lazy(() => TransactionRuleV20111101Schema) })
		.strict(),
);
export const TransactionRuleResponseInputSchema = z.lazy(() =>
	z
		.object({
			transaction_rule: z.lazy(() => TransactionRuleV20111101InputSchema),
		})
		.strict(),
);
export const TransactionRuleUpdateParamsV20111101Schema = z.lazy(() =>
	z.object({
		category_guid: z.string().nullable().optional(),
		description: z.string().optional(),
		match_description: z.string().optional(),
	}),
);
export const TransactionRuleUpdateParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			category_guid: z.string().nullable().optional(),
			description: z.string().optional(),
			match_description: z.string().optional(),
		})
		.strict(),
);
export const TransactionRuleV20111101Schema = z.lazy(() =>
	z
		.object({
			category_guid: z.string().nullable(),
			created_at: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			match_description: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const TransactionRuleV20111101InputSchema = z.lazy(() =>
	z
		.object({
			category_guid: z.string().nullable(),
			created_at: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			match_description: z.string().nullable(),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
		})
		.strict(),
);
export const TransactionSetByV20260929Schema = z.lazy(() =>
	z
		.object({
			amount: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			category: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			currency_code: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			date: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			description: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			is_international: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			latitude: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			longitude: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			memo: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			posted_at: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			status: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			transacted_at: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			type: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
		})
		.strict(),
);
export const TransactionSetByV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			category: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			currency_code: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			date: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			description: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			is_international: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			latitude: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			longitude: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			memo: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			posted_at: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			status: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			transacted_at: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
			type: z.union([
				z.literal('FEED'),
				z.literal('USER'),
				z.literal('SYSTEM'),
				z.literal(null),
			]),
		})
		.strict(),
);
export const TransactionUpdateParamsV20260929Schema = z.lazy(() =>
	z.object({
		date: z.string().optional(),
		memo: z.string().optional(),
		category_guid: z.string().optional(),
		description: z.string().optional(),
	}),
);
export const TransactionUpdateParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			date: z.string().optional(),
			memo: z.string().optional(),
			category_guid: z.string().optional(),
			description: z.string().optional(),
		})
		.strict(),
);
export const TransactionV20111101Schema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			account_id: z.string().nullable(),
			amount: z.number(),
			amount_set_by: z.number().int().nullable(),
			business_category: z.string().nullable().optional(),
			business_category_guid: z.string().nullable().optional(),
			category: z.string().nullable(),
			category_guid: z.string().nullable(),
			category_set_by: z.number().int().nullable(),
			check_number_string: z.string().nullable(),
			classification: z
				.object({
					guid: z.string().nullable(),
					parent_class: z.string().nullable(),
				})
				.strict()
				.nullable(),
			created_at: z.string().nullable(),
			currency_code: z.string().nullable(),
			currency_code_set_by: z.number().int().nullable(),
			date: z.string().nullable(),
			date_set_by: z.number().int().nullable(),
			description: z.string().nullable(),
			description_set_by: z.number().int().nullable(),
			extended_transaction_type: z.string().nullable(),
			feed_amount: z.number().nullable(),
			feed_currency_code: z.string().nullable(),
			feed_description: z.string().nullable(),
			feed_is_international: z.boolean().nullable(),
			feed_latitude: z.number().nullable(),
			feed_longitude: z.number().nullable(),
			feed_memo: z.string().nullable(),
			feed_posted_at: z.string().nullable(),
			feed_status: z.number().int().nullable(),
			feed_transacted_at: z.string().nullable(),
			feed_transaction_type: z.number().int().nullable(),
			geolocation: z
				.object({
					city: z.string().nullable(),
					country: z.string().nullable(),
					postal_code: z.string().nullable(),
					state: z.string().nullable(),
				})
				.strict()
				.nullable(),
			guid: z.string().nullable(),
			has_been_split: z.boolean().nullable(),
			has_been_viewed: z.boolean().nullable(),
			id: z.string().nullable(),
			is_bill_pay: z.boolean().nullable(),
			is_business: z.boolean().nullable().optional(),
			is_direct_deposit: z.boolean().nullable(),
			is_expense: z.boolean().nullable(),
			is_fee: z.boolean().nullable(),
			is_flagged: z.boolean().nullable(),
			is_hidden: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			is_international: z.boolean().nullable(),
			is_international_set_by: z.number().int().nullable(),
			is_manual: z.boolean().nullable(),
			is_overdraft_fee: z.boolean().nullable(),
			is_payroll_advance: z.boolean().nullable(),
			is_recurring: z.boolean().nullable(),
			is_subscription: z.boolean().nullable(),
			latitude: z.number().nullable(),
			latitude_set_by: z.number().int().nullable(),
			localized_description: z.string().nullable(),
			localized_memo: z.string().nullable(),
			longitude: z.number().nullable(),
			longitude_set_by: z.number().int().nullable(),
			member_guid: z.string().nullable(),
			member_is_managed_by_user: z.boolean().nullable(),
			memo: z.string().nullable(),
			memo_set_by: z.number().int().nullable(),
			merchant: z
				.object({
					guid: z.string().nullable(),
					logo_url: z.string().nullable(),
					name: z.string().nullable(),
					website_url: z.string().nullable(),
				})
				.strict()
				.nullable(),
			merchant_category_code: z.number().int().nullable(),
			merchant_guid: z.string().nullable(),
			merchant_location_guid: z.string().nullable(),
			metadata: z.string().nullable(),
			original_description: z.string().nullable(),
			parent_guid: z.string().nullable(),
			posted_at: z.string().nullable(),
			posted_at_set_by: z.number().int().nullable(),
			repeating_transaction: z
				.object({
					guid: z.string().nullable(),
					recurrence_type: z.string().nullable(),
					repeating_transaction_type: z.string().nullable(),
				})
				.strict()
				.nullable(),
			scheduled_payment_guid: z.string().nullable(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			status_set_by: z.number().int().nullable(),
			top_level_category: z.string().nullable(),
			top_level_category_guid: z.string().nullable(),
			transacted_at: z.string().nullable(),
			transacted_at_set_by: z.number().int().nullable(),
			transaction_type: z.number().int().nullable(),
			transaction_type_set_by: z.number().int().nullable(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
			user_id: z.string().nullable(),
			user_transaction_rule_guid: z.string().nullable(),
		})
		.strict(),
);
export const TransactionV20111101InputSchema = z.lazy(() =>
	z
		.object({
			account_guid: z.string(),
			account_id: z.string().nullable(),
			amount: z.number(),
			amount_set_by: z.number().int().nullable(),
			business_category: z.string().nullable().optional(),
			business_category_guid: z.string().nullable().optional(),
			category: z.string().nullable(),
			category_guid: z.string().nullable(),
			category_set_by: z.number().int().nullable(),
			check_number_string: z.string().nullable(),
			classification: z
				.object({
					guid: z.string().nullable(),
					parent_class: z.string().nullable(),
				})
				.strict()
				.nullable(),
			created_at: z.string().nullable(),
			currency_code: z.string().nullable(),
			currency_code_set_by: z.number().int().nullable(),
			date: z.string().nullable(),
			date_set_by: z.number().int().nullable(),
			description: z.string().nullable(),
			description_set_by: z.number().int().nullable(),
			extended_transaction_type: z.string().nullable(),
			feed_amount: z.number().nullable(),
			feed_currency_code: z.string().nullable(),
			feed_description: z.string().nullable(),
			feed_is_international: z.boolean().nullable(),
			feed_latitude: z.number().nullable(),
			feed_longitude: z.number().nullable(),
			feed_memo: z.string().nullable(),
			feed_posted_at: z.string().nullable(),
			feed_status: z.number().int().nullable(),
			feed_transacted_at: z.string().nullable(),
			feed_transaction_type: z.number().int().nullable(),
			geolocation: z
				.object({
					city: z.string().nullable(),
					country: z.string().nullable(),
					postal_code: z.string().nullable(),
					state: z.string().nullable(),
				})
				.strict()
				.nullable(),
			guid: z.string().nullable(),
			has_been_split: z.boolean().nullable(),
			has_been_viewed: z.boolean().nullable(),
			id: z.string().nullable(),
			is_bill_pay: z.boolean().nullable(),
			is_business: z.boolean().nullable().optional(),
			is_direct_deposit: z.boolean().nullable(),
			is_expense: z.boolean().nullable(),
			is_fee: z.boolean().nullable(),
			is_flagged: z.boolean().nullable(),
			is_hidden: z.boolean().nullable(),
			is_income: z.boolean().nullable(),
			is_international: z.boolean().nullable(),
			is_international_set_by: z.number().int().nullable(),
			is_manual: z.boolean().nullable(),
			is_overdraft_fee: z.boolean().nullable(),
			is_payroll_advance: z.boolean().nullable(),
			is_recurring: z.boolean().nullable(),
			is_subscription: z.boolean().nullable(),
			latitude: z.number().nullable(),
			latitude_set_by: z.number().int().nullable(),
			localized_description: z.string().nullable(),
			localized_memo: z.string().nullable(),
			longitude: z.number().nullable(),
			longitude_set_by: z.number().int().nullable(),
			member_guid: z.string().nullable(),
			member_is_managed_by_user: z.boolean().nullable(),
			memo: z.string().nullable(),
			memo_set_by: z.number().int().nullable(),
			merchant: z
				.object({
					guid: z.string().nullable(),
					logo_url: z.string().nullable(),
					name: z.string().nullable(),
					website_url: z.string().nullable(),
				})
				.strict()
				.nullable(),
			merchant_category_code: z.number().int().nullable(),
			merchant_guid: z.string().nullable(),
			merchant_location_guid: z.string().nullable(),
			metadata: z.string().nullable(),
			original_description: z.string().nullable(),
			parent_guid: z.string().nullable(),
			posted_at: z.string().nullable(),
			posted_at_set_by: z.number().int().nullable(),
			repeating_transaction: z
				.object({
					guid: z.string().nullable(),
					recurrence_type: z.string().nullable(),
					repeating_transaction_type: z.string().nullable(),
				})
				.strict()
				.nullable(),
			scheduled_payment_guid: z.string().nullable(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			status_set_by: z.number().int().nullable(),
			top_level_category: z.string().nullable(),
			top_level_category_guid: z.string().nullable(),
			transacted_at: z.string().nullable(),
			transacted_at_set_by: z.number().int().nullable(),
			transaction_type: z.number().int().nullable(),
			transaction_type_set_by: z.number().int().nullable(),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			updated_at: z.string().nullable(),
			user_guid: z.string().nullable(),
			user_id: z.string().nullable(),
			user_transaction_rule_guid: z.string().nullable(),
		})
		.strict(),
);
export const TransactionV20260929Schema = z.lazy(() =>
	z.object({
		amount: z.number(),
		currency_code: z.string().nullable(),
		date: z.string().nullable(),
		description: z.string().nullable(),
		guid: z.string().nullable(),
		id: z.string().nullable(),
		self: z.string(),
		status: z.union([
			z.literal('POSTED'),
			z.literal('PENDING'),
			z.literal(null),
		]),
		type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
		details: z.lazy(() => TransactionDetailsV20260929Schema),
		account: z.lazy(() => AccountBaseV20260929Schema).optional(),
		member: z.lazy(() => MemberBaseV20260929Schema).optional(),
		user: z.lazy(() => UserBaseV20260929Schema).optional(),
		mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
	}),
);
export const TransactionV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			currency_code: z.string().nullable(),
			date: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			self: z.string(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			details: z.lazy(() => TransactionDetailsV20260929InputSchema),
			account: z.lazy(() => AccountBaseV20260929InputSchema).optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const TransactionWithIncludesListResponseSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(
				z.lazy(() => TransactionWithIncludesV20260929Schema),
			),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const TransactionWithIncludesListResponseInputSchema = z.lazy(() =>
	z
		.object({
			transactions: z.array(
				z.lazy(() => TransactionWithIncludesV20260929InputSchema),
			),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const TransactionWithIncludesResponseSchema = z.lazy(() =>
	z
		.object({
			transaction: z.lazy(() => TransactionWithIncludesV20260929Schema),
		})
		.strict(),
);
export const TransactionWithIncludesResponseInputSchema = z.lazy(() =>
	z
		.object({
			transaction: z.lazy(() => TransactionWithIncludesV20260929InputSchema),
		})
		.strict(),
);
export const TransactionWithIncludesV20260929Schema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			currency_code: z.string().nullable(),
			date: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			self: z.string(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			details: z.lazy(() => TransactionDetailsV20260929Schema),
			account: z.lazy(() => AccountBaseV20260929Schema).optional(),
			member: z.lazy(() => MemberBaseV20260929Schema).optional(),
			user: z.lazy(() => UserBaseV20260929Schema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
			feed: z.lazy(() => TransactionFeedV20260929Schema).optional(),
			set_by: z.lazy(() => TransactionSetByV20260929Schema).optional(),
			category: z
				.object({
					guid: z.string(),
					name: z.string(),
					top_level_category: z.string().nullable(),
					self: z.string().nullable(),
				})
				.strict()
				.nullable()
				.optional(),
			counterparties: z
				.array(
					z
						.object({
							confidence_level: z.string().nullable(),
							guid: z.string().nullable(),
							logo_url: z.string().nullable(),
							name: z.string(),
							self: z.string().nullable(),
							website_url: z.string().nullable(),
						})
						.strict(),
				)
				.nullable()
				.optional(),
			merchant: z
				.object({
					confidence_level: z.string().nullable(),
					guid: z.string().nullable(),
					logo_url: z.string().nullable(),
					name: z.string(),
					self: z.string().nullable(),
					website_url: z.string(),
				})
				.strict()
				.nullable()
				.optional(),
			repeating_transaction: z
				.object({
					frequency: z.union([
						z.literal('EVERY_WEEK'),
						z.literal('EVERY_OTHER_WEEK'),
						z.literal('TWICE_A_MONTH'),
						z.literal('EVERY_MONTH'),
						z.literal('EVERY_OTHER_MONTH'),
						z.literal('EVERY_QUARTER'),
						z.literal('EVERY_OTHER_QUARTER'),
						z.literal('EVERY_YEAR'),
						z.literal('UNKNOWN'),
					]),
					guid: z.string(),
					self: z.string().nullable(),
					type: z.union([
						z.literal('BILL'),
						z.literal('SUBSCRIPTION'),
						z.literal('INCOME'),
						z.literal('UNKNOWN'),
					]),
				})
				.strict()
				.nullable()
				.optional(),
		})
		.strict(),
);
export const TransactionWithIncludesV20260929InputSchema = z.lazy(() =>
	z
		.object({
			amount: z.number(),
			currency_code: z.string().nullable(),
			date: z.string().nullable(),
			description: z.string().nullable(),
			guid: z.string().nullable(),
			id: z.string().nullable(),
			self: z.string(),
			status: z.union([
				z.literal('POSTED'),
				z.literal('PENDING'),
				z.literal(null),
			]),
			type: z.union([z.literal('CREDIT'), z.literal('DEBIT'), z.literal(null)]),
			details: z.lazy(() => TransactionDetailsV20260929InputSchema),
			account: z.lazy(() => AccountBaseV20260929InputSchema).optional(),
			member: z.lazy(() => MemberBaseV20260929InputSchema).optional(),
			user: z.lazy(() => UserBaseV20260929InputSchema).optional(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
			feed: z.lazy(() => TransactionFeedV20260929InputSchema).optional(),
			set_by: z.lazy(() => TransactionSetByV20260929InputSchema).optional(),
			category: z
				.object({
					guid: z.string(),
					name: z.string(),
					top_level_category: z.string().nullable(),
					self: z.string().nullable(),
				})
				.strict()
				.nullable()
				.optional(),
			counterparties: z
				.array(
					z
						.object({
							confidence_level: z.string().nullable(),
							guid: z.string().nullable(),
							logo_url: z.string().nullable(),
							name: z.string(),
							self: z.string().nullable(),
							website_url: z.string().nullable(),
						})
						.strict(),
				)
				.nullable()
				.optional(),
			merchant: z
				.object({
					confidence_level: z.string().nullable(),
					guid: z.string().nullable(),
					logo_url: z.string().nullable(),
					name: z.string(),
					self: z.string().nullable(),
					website_url: z.string(),
				})
				.strict()
				.nullable()
				.optional(),
			repeating_transaction: z
				.object({
					frequency: z.union([
						z.literal('EVERY_WEEK'),
						z.literal('EVERY_OTHER_WEEK'),
						z.literal('TWICE_A_MONTH'),
						z.literal('EVERY_MONTH'),
						z.literal('EVERY_OTHER_MONTH'),
						z.literal('EVERY_QUARTER'),
						z.literal('EVERY_OTHER_QUARTER'),
						z.literal('EVERY_YEAR'),
						z.literal('UNKNOWN'),
					]),
					guid: z.string(),
					self: z.string().nullable(),
					type: z.union([
						z.literal('BILL'),
						z.literal('SUBSCRIPTION'),
						z.literal('INCOME'),
						z.literal('UNKNOWN'),
					]),
				})
				.strict()
				.nullable()
				.optional(),
		})
		.strict(),
);
export const UpdateAccountRequestSchema = z.lazy(() =>
	z.object({ account: z.lazy(() => AccountUpdateParamsV20260929Schema) }),
);
export const UpdateAccountRequestInputSchema = z.lazy(() =>
	z
		.object({ account: z.lazy(() => AccountUpdateParamsV20260929InputSchema) })
		.strict(),
);
export const UpdateBudgetRequestSchema = z.lazy(() =>
	z.object({ budget: z.lazy(() => BudgetUpdateParamsV20111101Schema) }),
);
export const UpdateBudgetRequestInputSchema = z.lazy(() =>
	z
		.object({ budget: z.lazy(() => BudgetUpdateParamsV20111101InputSchema) })
		.strict(),
);
export const UpdateCategoryRequestSchema = z.lazy(() =>
	z.object({ category: z.lazy(() => CategoryUpdateParamsV20111101Schema) }),
);
export const UpdateCategoryRequestInputSchema = z.lazy(() =>
	z
		.object({
			category: z.lazy(() => CategoryUpdateParamsV20111101InputSchema),
		})
		.strict(),
);
export const UpdateGoalRequestSchema = z.lazy(() =>
	z.object({ goal: z.lazy(() => GoalUpdateParamsV20111101Schema) }),
);
export const UpdateGoalRequestInputSchema = z.lazy(() =>
	z
		.object({ goal: z.lazy(() => GoalUpdateParamsV20111101InputSchema) })
		.strict(),
);
export const UpdateInsightRequestSchema = z.lazy(() =>
	z.object({ insight: z.lazy(() => InsightUpdateParamsV20111101Schema) }),
);
export const UpdateInsightRequestInputSchema = z.lazy(() =>
	z
		.object({ insight: z.lazy(() => InsightUpdateParamsV20111101InputSchema) })
		.strict(),
);
export const UpdateMemberRequestSchema = z.lazy(() =>
	z.object({ member: z.lazy(() => MemberUpdateParamsV20260929Schema) }),
);
export const UpdateMemberRequestInputSchema = z.lazy(() =>
	z
		.object({ member: z.lazy(() => MemberUpdateParamsV20260929InputSchema) })
		.strict(),
);
export const UpdateMonthlyCashFlowProfileRequestSchema = z.lazy(() =>
	z.object({
		monthly_cash_flow_profile: z.lazy(
			() => MonthlyCashFlowProfileUpdateParamsV20111101Schema,
		),
	}),
);
export const UpdateMonthlyCashFlowProfileRequestInputSchema = z.lazy(() =>
	z
		.object({
			monthly_cash_flow_profile: z.lazy(
				() => MonthlyCashFlowProfileUpdateParamsV20111101InputSchema,
			),
		})
		.strict(),
);
export const UpdateTagRequestSchema = z.lazy(() =>
	z.object({ tag: z.lazy(() => TagParamsV20111101Schema) }),
);
export const UpdateTagRequestInputSchema = z.lazy(() =>
	z.object({ tag: z.lazy(() => TagParamsV20111101InputSchema) }).strict(),
);
export const UpdateTaggingRequestSchema = z.lazy(() =>
	z.object({ tagging: z.lazy(() => TaggingUpdateParamsV20111101Schema) }),
);
export const UpdateTaggingRequestInputSchema = z.lazy(() =>
	z
		.object({ tagging: z.lazy(() => TaggingUpdateParamsV20111101InputSchema) })
		.strict(),
);
export const UpdateTransactionRequestSchema = z.lazy(() =>
	z.object({
		transaction: z.lazy(() => TransactionUpdateParamsV20260929Schema),
	}),
);
export const UpdateTransactionRequestInputSchema = z.lazy(() =>
	z
		.object({
			transaction: z.lazy(() => TransactionUpdateParamsV20260929InputSchema),
		})
		.strict(),
);
export const UpdateTransactionRuleRequestSchema = z.lazy(() =>
	z.object({
		transaction_rule: z.lazy(() => TransactionRuleUpdateParamsV20111101Schema),
	}),
);
export const UpdateTransactionRuleRequestInputSchema = z.lazy(() =>
	z
		.object({
			transaction_rule: z.lazy(
				() => TransactionRuleUpdateParamsV20111101InputSchema,
			),
		})
		.strict(),
);
export const UpdateUserRequestSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserParamsV20111101Schema) }),
);
export const UpdateUserRequestInputSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserParamsV20111101InputSchema) }).strict(),
);
export const UserBaseV20260929Schema = z.lazy(() =>
	z.object({
		guid: z.string(),
		id: z.string().nullable(),
		metadata: z.string().nullable(),
		self: z.string(),
	}),
);
export const UserBaseV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			id: z.string().nullable(),
			metadata: z.string().nullable(),
			self: z.string(),
		})
		.strict(),
);
export const UserListResponseSchema = z.lazy(() =>
	z
		.object({
			users: z.array(z.lazy(() => UserV20111101Schema)),
			pagination: z.lazy(() => PaginationSchema),
		})
		.strict(),
);
export const UserListResponseInputSchema = z.lazy(() =>
	z
		.object({
			users: z.array(z.lazy(() => UserV20111101InputSchema)),
			pagination: z.lazy(() => PaginationInputSchema),
		})
		.strict(),
);
export const UserParamsV20111101Schema = z.lazy(() =>
	z.object({
		email: z.string().optional(),
		id: z.string().optional(),
		is_disabled: z.boolean().optional(),
		metadata: z.string().optional(),
	}),
);
export const UserParamsV20111101InputSchema = z.lazy(() =>
	z
		.object({
			email: z.string().optional(),
			id: z.string().optional(),
			is_disabled: z.boolean().optional(),
			metadata: z.string().optional(),
		})
		.strict(),
);
export const UserResponseSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserV20111101Schema) }).strict(),
);
export const UserResponseInputSchema = z.lazy(() =>
	z.object({ user: z.lazy(() => UserV20111101InputSchema) }).strict(),
);
export const UserV20111101Schema = z.lazy(() =>
	z
		.object({
			accepted_terms_and_conditions_at: z.string().nullable(),
			born_on: z.number().int().nullable(),
			credit_score: z.number().int().nullable(),
			did: z.string().nullable().optional(),
			email: z.string(),
			email_is_verified: z.boolean().nullable(),
			failed_token_login_attempts_count: z.number().int().nullable(),
			first_name: z.string().nullable(),
			gender: z.union([
				z.literal('MALE'),
				z.literal('FEMALE'),
				z.literal(null),
			]),
			guid: z.string().nullable(),
			has_accepted_terms_and_conditions: z.boolean().nullable(),
			id: z.string().nullable(),
			is_disabled: z.boolean().nullable(),
			is_restricted: z.boolean().nullable(),
			last_name: z.string().nullable(),
			logged_in_at: z.string().nullable(),
			metadata: z.string().nullable(),
			phone: z.string().nullable(),
			postal_code: z.string().nullable(),
		})
		.strict(),
);
export const UserV20111101InputSchema = z.lazy(() =>
	z
		.object({
			accepted_terms_and_conditions_at: z.string().nullable(),
			born_on: z.number().int().nullable(),
			credit_score: z.number().int().nullable(),
			did: z.string().nullable().optional(),
			email: z.string(),
			email_is_verified: z.boolean().nullable(),
			failed_token_login_attempts_count: z.number().int().nullable(),
			first_name: z.string().nullable(),
			gender: z.union([
				z.literal('MALE'),
				z.literal('FEMALE'),
				z.literal(null),
			]),
			guid: z.string().nullable(),
			has_accepted_terms_and_conditions: z.boolean().nullable(),
			id: z.string().nullable(),
			is_disabled: z.boolean().nullable(),
			is_restricted: z.boolean().nullable(),
			last_name: z.string().nullable(),
			logged_in_at: z.string().nullable(),
			metadata: z.string().nullable(),
			phone: z.string().nullable(),
			postal_code: z.string().nullable(),
		})
		.strict(),
);
export const UserV20260929Schema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			id: z.string().nullable(),
			metadata: z.string().nullable(),
			self: z.string(),
			mx_record: z.lazy(() => MxRecordBaseV20260929Schema).optional(),
		})
		.strict(),
);
export const UserV20260929InputSchema = z.lazy(() =>
	z
		.object({
			guid: z.string(),
			id: z.string().nullable(),
			metadata: z.string().nullable(),
			self: z.string(),
			mx_record: z.lazy(() => MxRecordBaseV20260929InputSchema).optional(),
		})
		.strict(),
);
export const VerifiableCredentialV20111101Schema = z.lazy(() =>
	z.object({ verifiableCredential: z.string().optional() }),
);
export const VerifiableCredentialV20111101InputSchema = z.lazy(() =>
	z.object({ verifiableCredential: z.string().optional() }).strict(),
);
export const VerifyMicrodepositRequestSchema = z.lazy(() =>
	z.object({
		micro_deposit: z.lazy(() => MicrodepositVerifyParamsV20111101Schema),
	}),
);
export const VerifyMicrodepositRequestInputSchema = z.lazy(() =>
	z
		.object({
			micro_deposit: z.lazy(() => MicrodepositVerifyParamsV20111101InputSchema),
		})
		.strict(),
);
export const WidgetDeepLinkParamsV20260929Schema = z.lazy(() =>
	z.object({
		account_guids: z.array(z.string()).optional(),
		date_range: z
			.object({ from: z.string().optional(), to: z.string().optional() })
			.optional(),
		launch_integration: z.string().optional(),
		view: z.string().optional(),
		widget: z.string().optional(),
	}),
);
export const WidgetDeepLinkParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			account_guids: z.array(z.string()).optional(),
			date_range: z
				.object({ from: z.string().optional(), to: z.string().optional() })
				.strict()
				.optional(),
			launch_integration: z.string().optional(),
			view: z.string().optional(),
			widget: z.string().optional(),
		})
		.strict(),
);
export const WidgetStyleV20260929Schema = z.lazy(() =>
	z.object({ font_name: z.string() }),
);
export const WidgetStyleV20260929InputSchema = z.lazy(() =>
	z.object({ font_name: z.string() }).strict(),
);
export const WidgetUrlParamsV20260929Schema = z.lazy(() =>
	z.object({
		additional_product_option: z
			.union([z.literal('account_verification'), z.literal('transactions')])
			.optional(),
		client_redirect_url: z.string().optional(),
		color_scheme: z
			.union([
				z.literal('light'),
				z.literal('browser'),
				z.literal('dark'),
				z.literal(null),
			])
			.optional(),
		connections_use_case_filter: z.boolean().optional(),
		current_institution_code: z.string().nullable().optional(),
		current_institution_guid: z.string().optional(),
		current_member_guid: z.string().nullable().optional(),
		current_microdeposit_guid: z.string().optional(),
		data_request: z.lazy(() => DataRequestParamsV20260929Schema).optional(),
		deep_link_params: z
			.lazy(() => WidgetDeepLinkParamsV20260929Schema)
			.optional(),
		disable_background_agg: z.boolean().optional(),
		disable_institution_search: z.boolean().nullable().optional(),
		enable_app2app: z.boolean().optional(),
		include_identity: z.boolean().optional(),
		include_transactions: z.boolean().optional(),
		insight_guid: z.string().nullable().optional(),
		iso_country_code: z.array(z.string()).optional(),
		is_mobile_webview: z.boolean().optional(),
		microwidget_instance_id: z.string().nullable().optional(),
		locale: z.string().optional(),
		mode: z.string().optional(),
		oauth_referral_source: z.string().optional(),
		style: z.lazy(() => WidgetStyleV20260929Schema).optional(),
		target_origin_referrer: z.string().nullable().optional(),
		ui_message_webview_url_scheme: z.string().optional(),
		update_credentials: z.boolean().optional(),
		use_cases: z
			.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
			.optional(),
		widget_type: z.string(),
	}),
);
export const WidgetUrlParamsV20260929InputSchema = z.lazy(() =>
	z
		.object({
			additional_product_option: z
				.union([z.literal('account_verification'), z.literal('transactions')])
				.optional(),
			client_redirect_url: z.string().optional(),
			color_scheme: z
				.union([
					z.literal('light'),
					z.literal('browser'),
					z.literal('dark'),
					z.literal(null),
				])
				.optional(),
			connections_use_case_filter: z.boolean().optional(),
			current_institution_code: z.string().nullable().optional(),
			current_institution_guid: z.string().optional(),
			current_member_guid: z.string().nullable().optional(),
			current_microdeposit_guid: z.string().optional(),
			data_request: z
				.lazy(() => DataRequestParamsV20260929InputSchema)
				.optional(),
			deep_link_params: z
				.lazy(() => WidgetDeepLinkParamsV20260929InputSchema)
				.optional(),
			disable_background_agg: z.boolean().optional(),
			disable_institution_search: z.boolean().nullable().optional(),
			enable_app2app: z.boolean().optional(),
			include_identity: z.boolean().optional(),
			include_transactions: z.boolean().optional(),
			insight_guid: z.string().nullable().optional(),
			iso_country_code: z.array(z.string()).optional(),
			is_mobile_webview: z.boolean().optional(),
			microwidget_instance_id: z.string().nullable().optional(),
			locale: z.string().optional(),
			mode: z.string().optional(),
			oauth_referral_source: z.string().optional(),
			style: z.lazy(() => WidgetStyleV20260929InputSchema).optional(),
			target_origin_referrer: z.string().nullable().optional(),
			ui_message_webview_url_scheme: z.string().optional(),
			update_credentials: z.boolean().optional(),
			use_cases: z
				.array(z.union([z.literal('MONEY_MOVEMENT'), z.literal('PFM')]))
				.optional(),
			widget_type: z.string(),
		})
		.strict(),
);
export const WidgetUrlResponseSchema = z.lazy(() =>
	z.object({ widget_url: z.lazy(() => WidgetUrlV20260929Schema) }).strict(),
);
export const WidgetUrlResponseInputSchema = z.lazy(() =>
	z
		.object({ widget_url: z.lazy(() => WidgetUrlV20260929InputSchema) })
		.strict(),
);
export const WidgetUrlV20260929Schema = z.lazy(() =>
	z
		.object({
			type: z.union([
				z.literal('accounts_widget'),
				z.literal('mini_accounts_widget'),
				z.literal('actionable_integration_widget'),
				z.literal('budgets_widget'),
				z.literal('mini_budgets_widget'),
				z.literal('cash_flow_widget'),
				z.literal('mini_cash_flow_widget'),
				z.literal('connect_widget'),
				z.literal('connections_widget'),
				z.literal('debts_widget'),
				z.literal('finstrong_widget'),
				z.literal('mini_finstrong_widget'),
				z.literal('goals_widget'),
				z.literal('help_widget'),
				z.literal('master_widget'),
				z.literal('money_dashboard_widget'),
				z.literal('net_worth_widget'),
				z.literal('mini_net_worth_widget'),
				z.literal('notifications_settings_widget'),
				z.literal('recurringtransactions_widget'),
				z.literal('mini_recurringtransactions_widget'),
				z.literal('settings_widget'),
				z.literal('spending_widget'),
				z.literal('mini_spending_widget'),
				z.literal('spending_plan_widget'),
				z.literal('mini_spending_plan_widget'),
				z.literal('transaction_rules_widget'),
				z.literal('transactions_widget'),
				z.literal('trends_widget'),
				z.literal('mini_trends_widget'),
				z.literal(null),
			]),
			url: z.string().nullable(),
			user_id: z.string().nullable(),
		})
		.strict(),
);
export const WidgetUrlV20260929InputSchema = z.lazy(() =>
	z
		.object({
			type: z.union([
				z.literal('accounts_widget'),
				z.literal('mini_accounts_widget'),
				z.literal('actionable_integration_widget'),
				z.literal('budgets_widget'),
				z.literal('mini_budgets_widget'),
				z.literal('cash_flow_widget'),
				z.literal('mini_cash_flow_widget'),
				z.literal('connect_widget'),
				z.literal('connections_widget'),
				z.literal('debts_widget'),
				z.literal('finstrong_widget'),
				z.literal('mini_finstrong_widget'),
				z.literal('goals_widget'),
				z.literal('help_widget'),
				z.literal('master_widget'),
				z.literal('money_dashboard_widget'),
				z.literal('net_worth_widget'),
				z.literal('mini_net_worth_widget'),
				z.literal('notifications_settings_widget'),
				z.literal('recurringtransactions_widget'),
				z.literal('mini_recurringtransactions_widget'),
				z.literal('settings_widget'),
				z.literal('spending_widget'),
				z.literal('mini_spending_widget'),
				z.literal('spending_plan_widget'),
				z.literal('mini_spending_plan_widget'),
				z.literal('transaction_rules_widget'),
				z.literal('transactions_widget'),
				z.literal('trends_widget'),
				z.literal('mini_trends_widget'),
				z.literal(null),
			]),
			url: z.string().nullable(),
			user_id: z.string().nullable(),
		})
		.strict(),
);

export const MXTechnologiesEndpointInputSchemas = {
	achReturnsReadACHReturn: z
		.object({ path: z.object({ ach_return_guid: z.string() }).strict() })
		.strict(),
	achReturnsListACHReturns: z
		.object({
			query: z
				.object({
					institution_guid: z.string().optional(),
					returned_at: z.string().optional(),
					resolved_status_at: z.string().optional(),
					return_code: z.string().optional(),
					return_status: z.string().optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	achReturnsCreateACHReturn: z
		.object({ body: z.lazy(() => CreateACHReturnRequestInputSchema) })
		.strict(),
	categoriesListDefaultCategories: z
		.object({
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	categoriesReadDefaultCategory: z
		.object({ path: z.object({ category_guid: z.string() }).strict() })
		.strict(),
	dataExchangeListUsers: z
		.object({
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeReadUser: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeListAccounts: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeReadAccount: z
		.object({
			path: z
				.object({ user_identifier: z.string(), account_guid: z.string() })
				.strict(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeReadAccountPerMember: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
				})
				.strict(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeListGrantsByIssuer: z
		.object({
			path: z.object({ issuer_client_guid: z.string() }).strict(),
			query: z
				.object({
					include_inactive: z.boolean().optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	dataExchangeReadGrant: z
		.object({
			query: z
				.object({
					issuer_guid: z.string(),
					'grantee_guids[]': z.array(z.string()),
				})
				.strict(),
		})
		.strict(),
	dataExchangeListGrantsByGrantee: z
		.object({
			path: z.object({ grantee_client_guid: z.string() }).strict(),
			query: z
				.object({
					include_inactive: z.boolean().optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	dataExchangeCreateToken: z
		.object({
			path: z
				.object({ grantee_client_guid: z.string(), grant_guid: z.string() })
				.strict(),
		})
		.strict(),
	dataExchangeListTransactionsByUser: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeListTransactionsByAccount: z
		.object({
			path: z
				.object({ user_identifier: z.string(), account_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeListTransactionsByAccountPerMember: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
				})
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeReadTransaction: z
		.object({
			path: z
				.object({ user_identifier: z.string(), transaction_guid: z.string() })
				.strict(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	dataExchangeReadTransactionByAccountPerMember: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
					transaction_identifier: z.string(),
				})
				.strict(),
			headers: z.object({ 'MX-3DX-TOKEN': z.string() }).strict(),
		})
		.strict(),
	institutionsListInstitutions: z
		.object({
			query: z
				.object({
					name: z.string().optional(),
					iso_country_code: z.array(z.string()).optional(),
					include_blocked_institutions: z.boolean().optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					'products[]': z
						.array(z.lazy(() => InstitutionProductsV20260929InputSchema))
						.optional(),
					includes: z
						.array(
							z.union([
								z.literal('instructions'),
								z.literal('logos'),
								z.literal('urls'),
							]),
						)
						.optional(),
					website: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	institutionsListFavoriteInstitutions: z
		.object({
			query: z
				.object({
					iso_country_code: z.array(z.string()).optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	institutionsReadInstitution: z
		.object({
			path: z.object({ institution_identifier: z.string() }).strict(),
			query: z
				.object({
					includes: z
						.array(
							z.union([
								z.literal('instructions'),
								z.literal('logos'),
								z.literal('urls'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	institutionsListInstitutionCredentials: z
		.object({
			path: z.object({ institution_identifier: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	merchantsReadMerchantLocation: z
		.object({ path: z.object({ merchant_location_guid: z.string() }).strict() })
		.strict(),
	merchantsListMerchants: z
		.object({
			query: z
				.object({
					name: z.string().optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	merchantsReadMerchant: z
		.object({ path: z.object({ merchant_guid: z.string() }).strict() })
		.strict(),
	transactionsEnhanceTransactions: z
		.object({ body: z.lazy(() => EnhanceTransactionsRequestInputSchema) })
		.strict(),
	usersListUsers: z
		.object({
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					id: z.string().optional(),
					email: z.string().optional(),
					is_disabled: z.boolean().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	usersCreateUser: z
		.object({ body: z.lazy(() => CreateUserRequestInputSchema) })
		.strict(),
	usersReadUser: z
		.object({ path: z.object({ user_identifier: z.string() }).strict() })
		.strict(),
	usersUpdateUser: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			body: z.lazy(() => UpdateUserRequestInputSchema),
		})
		.strict(),
	usersDeleteUser: z
		.object({ path: z.object({ user_identifier: z.string() }).strict() })
		.strict(),
	accountsListUserAccounts: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			query: z
				.object({
					includes: z.array(z.literal('balances')).optional(),
					page: z.number().int().optional(),
					member_is_managed_by_user: z.boolean().optional(),
					is_manual: z.boolean().optional(),
					records_per_page: z.number().int().optional(),
					use_case: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	accountsCreateManualAccount: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			body: z.lazy(() => CreateAccountRequestInputSchema),
		})
		.strict(),
	accountsReadAccount: z
		.object({
			path: z
				.object({ account_guid: z.string(), user_guid: z.string() })
				.strict(),
			query: z
				.object({ includes: z.array(z.literal('balances')).optional() })
				.strict()
				.optional(),
		})
		.strict(),
	accountsDeleteManualAccount: z
		.object({
			path: z
				.object({ account_guid: z.string(), user_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	accountsListAccountNumbersByAccount: z
		.object({
			path: z
				.object({ account_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	accountsListAccountNumbersByAccountPerMember: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
				})
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	categoriesListDateRangeCategoryTotalsByAccount: z
		.object({
			path: z
				.object({ user_guid: z.string(), account_guid: z.string() })
				.strict(),
			query: z.object({ from_date: z.string(), to_date: z.string() }).strict(),
		})
		.strict(),
	categoriesListCategoryTotalsByUser: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z.object({ from_date: z.string(), to_date: z.string() }).strict(),
		})
		.strict(),
	accountsBlockAccount: z
		.object({
			path: z
				.object({ account_guid: z.string(), user_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	insightsListInsightsByAccount: z
		.object({
			path: z
				.object({ account_guid: z.string(), user_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					includes: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	accountsMergeAccounts: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => MergeAccountsRequestInputSchema),
		})
		.strict(),
	accountsListAccountBalancesByMonth: z
		.object({
			path: z
				.object({ user_guid: z.string(), account_guid: z.string() })
				.strict(),
			query: z.object({ from_date: z.string(), to_date: z.string() }).strict(),
		})
		.strict(),
	transactionsListTransactions: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					from_date: z.string().optional(),
					to_date: z.string().optional(),
					from_created_at: z.string().optional(),
					to_created_at: z.string().optional(),
					from_updated_at: z.string().optional(),
					to_updated_at: z.string().optional(),
					category_guid: z.string().optional(),
					'category_guid[]': z.array(z.string()).optional(),
					top_level_category_guid: z.string().optional(),
					'top_level_category_guid[]': z.array(z.string()).optional(),
					use_case: z.string().optional(),
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionsListTransactionsByAccount: z
		.object({
			path: z
				.object({ user_identifier: z.string(), account_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					from_date: z.string().optional(),
					to_date: z.string().optional(),
					from_created_at: z.string().optional(),
					to_created_at: z.string().optional(),
					from_updated_at: z.string().optional(),
					to_updated_at: z.string().optional(),
					category_guid: z.string().optional(),
					'category_guid[]': z.array(z.string()).optional(),
					top_level_category_guid: z.string().optional(),
					'top_level_category_guid[]': z.array(z.string()).optional(),
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionsCreateManualTransaction: z
		.object({
			path: z
				.object({ user_identifier: z.string(), account_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => CreateTransactionRequestInputSchema),
		})
		.strict(),
	transactionsListTransactionsByAccountPerMember: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					account_identifier: z.string(),
					member_identifier: z.string(),
				})
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					from_date: z.string().optional(),
					to_date: z.string().optional(),
					from_created_at: z.string().optional(),
					to_created_at: z.string().optional(),
					from_updated_at: z.string().optional(),
					to_updated_at: z.string().optional(),
					category_guid: z.string().optional(),
					'category_guid[]': z.array(z.string()).optional(),
					top_level_category_guid: z.string().optional(),
					'top_level_category_guid[]': z.array(z.string()).optional(),
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	categoriesListCategories: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	categoriesCreateCategory: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => CreateCategoryRequestInputSchema),
		})
		.strict(),
	categoriesListDefaultCategoriesByUser: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	categoriesReadCategory: z
		.object({
			path: z
				.object({ category_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	categoriesUpdateCategory: z
		.object({
			path: z
				.object({ category_guid: z.string(), user_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => UpdateCategoryRequestInputSchema),
		})
		.strict(),
	categoriesDeleteCategory: z
		.object({
			path: z
				.object({ category_guid: z.string(), user_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	insightsListInsightsUser: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					includes: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	insightsListCategoriesInsight: z
		.object({
			path: z
				.object({ user_guid: z.string(), insight_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	insightsListAccountsInsight: z
		.object({
			path: z
				.object({ user_guid: z.string(), insight_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	insightsListMerchantsInsight: z
		.object({
			path: z
				.object({ user_guid: z.string(), insight_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	insightsListRepeatingTransactionsInsight: z
		.object({
			path: z
				.object({ user_identifier: z.string(), insight_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	insightsListTransactionsInsight: z
		.object({
			path: z
				.object({ user_guid: z.string(), insight_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	insightsReadInsightUser: z
		.object({
			path: z
				.object({ user_guid: z.string(), insight_guid: z.string() })
				.strict(),
			query: z.object({ includes: z.string().optional() }).strict().optional(),
		})
		.strict(),
	insightsUpdateInsight: z
		.object({
			path: z
				.object({ user_guid: z.string(), insight_guid: z.string() })
				.strict(),
			body: z.lazy(() => UpdateInsightRequestInputSchema),
		})
		.strict(),
	membersListMembers: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					use_case: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	membersCreateMember: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			headers: z
				.object({ 'Accept-Language': z.string().optional() })
				.strict()
				.optional(),
			body: z
				.lazy(() => CreateMemberRequestInputSchema)
				.superRefine((request, context) => {
					if (request.data_request === undefined)
						context.addIssue({
							code: 'custom',
							path: ['data_request'],
							message:
								'data_request.products is required by MX member creation',
						});
				}),
		})
		.strict(),
	membersReadMember: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			headers: z
				.object({ 'Accept-Language': z.string().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	membersUpdateMember: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			headers: z
				.object({ 'Accept-Language': z.string().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => UpdateMemberRequestInputSchema),
		})
		.strict(),
	membersDeleteMember: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	accountsListAccountNumbersByMember: z
		.object({
			path: z
				.object({ member_guid: z.string(), user_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	accountsListAccountOwnersByMember: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	membersAccountVerification: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	identityMatchCreateIdentityMatch: z
		.object({
			path: z
				.object({ user_identifier: z.string(), member_identifier: z.string() })
				.strict(),
			body: z.lazy(() => IdentityMatchRequestInputSchema),
		})
		.strict(),
	accountsListMemberAccounts: z
		.object({
			path: z
				.object({ user_identifier: z.string(), member_identifier: z.string() })
				.strict(),
			query: z
				.object({
					includes: z.array(z.literal('balances')).optional(),
					member_is_managed_by_user: z.boolean().optional(),
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	accountsReadAccountByMember: z
		.object({
			path: z
				.object({
					account_identifier: z.string(),
					member_identifier: z.string(),
					user_identifier: z.string(),
				})
				.strict(),
			query: z
				.object({ includes: z.array(z.literal('balances')).optional() })
				.strict()
				.optional(),
		})
		.strict(),
	accountsUpdateAccountByMember: z
		.object({
			path: z
				.object({
					account_identifier: z.string(),
					member_identifier: z.string(),
					user_identifier: z.string(),
				})
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => UpdateAccountRequestInputSchema),
		})
		.strict(),
	membersAggregateAccountBalances: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	membersListMemberChallenges: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	membersListMemberCredentials: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	investmentHoldingsListHoldingsByMember: z
		.object({
			path: z
				.object({ member_guid: z.string(), user_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	investmentHoldingsListHoldings: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	investmentHoldingsReadHolding: z
		.object({
			path: z
				.object({ holding_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	investmentHoldingsListHoldingsByAccount: z
		.object({
			path: z
				.object({ account_guid: z.string(), user_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	investmentHoldingsDeactivateUser: z
		.object({ path: z.object({ user_guid: z.string() }).strict() })
		.strict(),
	membersIdentityVerification: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	widgetsCreateOauthAuthorizationUrl: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			body: z
				.lazy(() => CreateOauthAuthorizationUrlRequestInputSchema)
				.optional(),
		})
		.strict(),
	membersResumeAggregation: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			body: z.lazy(() => ResumeMemberRequestInputSchema),
		})
		.strict(),
	statementsListStatementsByMember: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	statementsAggregateStatements: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	statementsReadStatementByMember: z
		.object({
			path: z
				.object({
					member_identifier: z.string(),
					statement_guid: z.string(),
					user_identifier: z.string(),
				})
				.strict(),
		})
		.strict(),
	statementsDownloadStatementPDF: z
		.object({
			path: z
				.object({
					member_identifier: z.string(),
					statement_guid: z.string(),
					user_identifier: z.string(),
				})
				.strict(),
		})
		.strict(),
	membersReadMemberStatus: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
			headers: z
				.object({ 'Accept-Language': z.string().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	transactionsListTransactionsByMember: z
		.object({
			path: z
				.object({ user_identifier: z.string(), member_identifier: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					from_date: z.string().optional(),
					to_date: z.string().optional(),
					from_created_at: z.string().optional(),
					to_created_at: z.string().optional(),
					from_updated_at: z.string().optional(),
					to_updated_at: z.string().optional(),
					category_guid: z.string().optional(),
					'category_guid[]': z.array(z.string()).optional(),
					top_level_category_guid: z.string().optional(),
					'top_level_category_guid[]': z.array(z.string()).optional(),
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	membersAggregateTransactions: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	membersAggregateTransactionHistory: z
		.object({
			path: z
				.object({ member_identifier: z.string(), user_identifier: z.string() })
				.strict(),
		})
		.strict(),
	spendingPlansListSpendingPlanIterationItems: z
		.object({
			path: z
				.object({ user_guid: z.string(), spending_plan_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	spendingPlansCreateSpendingPlanIterationItem: z
		.object({
			path: z
				.object({ spending_plan_guid: z.string(), user_guid: z.string() })
				.strict(),
			body: z.lazy(() => CreateSpendingPlanIterationItemRequestInputSchema),
		})
		.strict(),
	spendingPlansListSpendingPlans: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	spendingPlansCreateSpendingPlan: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => CreateSpendingPlanRequestInputSchema).optional(),
		})
		.strict(),
	spendingPlansReadSpendingPlanAccount: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					spending_plan_guid: z.string(),
					spending_plan_account_guid: z.string(),
				})
				.strict(),
		})
		.strict(),
	spendingPlansDeleteSpendingPlanAccount: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					spending_plan_guid: z.string(),
					spending_plan_account_guid: z.string(),
				})
				.strict(),
		})
		.strict(),
	spendingPlansReadSpendingPlanIterationItem: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					spending_plan_guid: z.string(),
					iteration_item_guid: z.string(),
				})
				.strict(),
		})
		.strict(),
	spendingPlansUpdateSpendingPlanIterationItem: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					spending_plan_guid: z.string(),
					iteration_item_guid: z.string(),
				})
				.strict(),
			body: z.lazy(() => CreateSpendingPlanIterationItemRequestInputSchema),
		})
		.strict(),
	spendingPlansDeleteSpendingPlanIterationItem: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					spending_plan_guid: z.string(),
					iteration_item_guid: z.string(),
				})
				.strict(),
		})
		.strict(),
	spendingPlansReadSpendingPlanUser: z
		.object({
			path: z
				.object({ user_guid: z.string(), spending_plan_guid: z.string() })
				.strict(),
		})
		.strict(),
	spendingPlansDeleteSpendingPlan: z
		.object({
			path: z
				.object({ user_guid: z.string(), spending_plan_guid: z.string() })
				.strict(),
		})
		.strict(),
	spendingPlansListSpendingPlanAccounts: z
		.object({
			path: z
				.object({ user_guid: z.string(), spending_plan_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	spendingPlansListSpendingPlanIterations: z
		.object({
			path: z
				.object({ user_guid: z.string(), spending_plan_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	spendingPlansReadCurrentSpendingPlanIteration: z
		.object({
			path: z
				.object({ user_guid: z.string(), spending_plan_guid: z.string() })
				.strict(),
		})
		.strict(),
	spendingPlansReadSpendingPlanIteration: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					spending_plan_guid: z.string(),
					iteration_number: z.number().int(),
				})
				.strict(),
		})
		.strict(),
	taggingsListTaggings: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	taggingsCreateTagging: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => CreateTaggingRequestInputSchema),
		})
		.strict(),
	taggingsReadTagging: z
		.object({
			path: z
				.object({ tagging_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	taggingsUpdateTagging: z
		.object({
			path: z
				.object({ tagging_guid: z.string(), user_guid: z.string() })
				.strict(),
			body: z.lazy(() => UpdateTaggingRequestInputSchema),
		})
		.strict(),
	taggingsDeleteTagging: z
		.object({
			path: z
				.object({ tagging_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	tagsListTags: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	tagsCreateTag: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => CreateTagRequestInputSchema),
		})
		.strict(),
	tagsReadTag: z
		.object({
			path: z.object({ tag_guid: z.string(), user_guid: z.string() }).strict(),
		})
		.strict(),
	tagsUpdateTag: z
		.object({
			path: z.object({ tag_guid: z.string(), user_guid: z.string() }).strict(),
			body: z.lazy(() => UpdateTagRequestInputSchema),
		})
		.strict(),
	tagsDeleteTag: z
		.object({
			path: z.object({ tag_guid: z.string(), user_guid: z.string() }).strict(),
		})
		.strict(),
	transactionsListTransactionsByTag: z
		.object({
			path: z
				.object({ user_identifier: z.string(), tag_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					from_date: z.string().optional(),
					to_date: z.string().optional(),
					from_created_at: z.string().optional(),
					to_created_at: z.string().optional(),
					from_updated_at: z.string().optional(),
					to_updated_at: z.string().optional(),
					category_guid: z.string().optional(),
					'category_guid[]': z.array(z.string()).optional(),
					top_level_category_guid: z.string().optional(),
					'top_level_category_guid[]': z.array(z.string()).optional(),
					use_case: z.string().optional(),
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionRulesListTransactionRules: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionRulesCreateTransactionRule: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => CreateTransactionRuleRequestInputSchema),
		})
		.strict(),
	transactionRulesReadTransactionRule: z
		.object({
			path: z
				.object({ transaction_rule_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	transactionRulesUpdateTransactionRule: z
		.object({
			path: z
				.object({ transaction_rule_guid: z.string(), user_guid: z.string() })
				.strict(),
			body: z.lazy(() => UpdateTransactionRuleRequestInputSchema),
		})
		.strict(),
	transactionRulesDeleteTransactionRule: z
		.object({
			path: z
				.object({ transaction_rule_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	transactionsReadTransaction: z
		.object({
			path: z
				.object({ user_guid: z.string(), transaction_guid: z.string() })
				.strict(),
			query: z
				.object({
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionsUpdateTransaction: z
		.object({
			path: z
				.object({ user_guid: z.string(), transaction_guid: z.string() })
				.strict(),
			body: z.lazy(() => UpdateTransactionRequestInputSchema),
		})
		.strict(),
	transactionsDeleteManualTransactions: z
		.object({
			path: z
				.object({ user_guid: z.string(), transaction_guid: z.string() })
				.strict(),
		})
		.strict(),
	transactionsReadTransactionByAccount: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
					transaction_identifier: z.string(),
				})
				.strict(),
			query: z
				.object({
					includes: z
						.array(
							z.union([
								z.literal('category'),
								z.literal('counterparties'),
								z.literal('feed'),
								z.literal('merchant'),
								z.literal('repeating_transaction'),
								z.literal('set_by'),
							]),
						)
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionsUpdateTransactionByAccount: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
					transaction_identifier: z.string(),
				})
				.strict(),
			body: z.lazy(() => UpdateTransactionRequestInputSchema),
		})
		.strict(),
	widgetsRequestWidgetURL: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			headers: z
				.object({ 'Accept-Language': z.string().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => CreateWidgetUrlRequestInputSchema),
		})
		.strict(),
	budgetsAutoGenerateBudgets: z
		.object({ path: z.object({ user_guid: z.string() }).strict() })
		.strict(),
	budgetsListAllBudgets: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	budgetsCreateBudget: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => CreateBudgetRequestInputSchema),
		})
		.strict(),
	budgetsReadSpecificBudget: z
		.object({
			path: z
				.object({ user_guid: z.string(), budget_guid: z.string() })
				.strict(),
		})
		.strict(),
	budgetsUpdateSpecificBudget: z
		.object({
			path: z
				.object({ user_guid: z.string(), budget_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => UpdateBudgetRequestInputSchema).optional(),
		})
		.strict(),
	budgetsDeleteBudget: z
		.object({
			path: z
				.object({ user_guid: z.string(), budget_guid: z.string() })
				.strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	goalsListGoals: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	goalsCreateGoal: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => CreateGoalRequestInputSchema),
		})
		.strict(),
	goalsReadGoal: z
		.object({
			path: z.object({ goal_guid: z.string(), user_guid: z.string() }).strict(),
		})
		.strict(),
	goalsUpdateGoal: z
		.object({
			path: z.object({ goal_guid: z.string(), user_guid: z.string() }).strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
			body: z.lazy(() => UpdateGoalRequestInputSchema),
		})
		.strict(),
	goalsDeleteGoal: z
		.object({
			path: z.object({ goal_guid: z.string(), user_guid: z.string() }).strict(),
			headers: z
				.object({ 'MX-Skip-Webhook': z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	goalsRepositionGoals: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => RepositionGoalsRequestInputSchema),
		})
		.strict(),
	notificationsListNotifications: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	notificationsCreateNotification: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z.lazy(() => CreateNotificationRequestInputSchema),
		})
		.strict(),
	notificationsReadNotifications: z
		.object({
			path: z
				.object({ user_guid: z.string(), notification_guid: z.string() })
				.strict(),
		})
		.strict(),
	transactionsRepeatingTransactions: z
		.object({ path: z.object({ user_guid: z.string() }).strict() })
		.strict(),
	transactionsReadRepeatingTransaction: z
		.object({
			path: z
				.object({
					user_guid: z.string(),
					repeating_transaction_guid: z.string(),
				})
				.strict(),
		})
		.strict(),
	insightsListInsightsByTransaction: z
		.object({
			path: z
				.object({ transaction_guid: z.string(), user_guid: z.string() })
				.strict(),
			query: z
				.object({
					page: z.number().int().optional(),
					records_per_page: z.number().int().optional(),
					includes: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	transactionsCreateSplitTransactions: z
		.object({
			path: z
				.object({ transaction_guid: z.string(), user_guid: z.string() })
				.strict(),
			body: z.lazy(() => SplitTransactionRequestInputSchema).optional(),
		})
		.strict(),
	transactionsDeleteSplitTransactions: z
		.object({
			path: z
				.object({ transaction_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	transactionsCreateSplitTransactionsbyAccount: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
					transaction_identifier: z.string(),
				})
				.strict(),
			body: z.lazy(() => SplitTransactionRequestInputSchema).optional(),
		})
		.strict(),
	transactionsDeleteSplitTransactionsbyAccount: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					account_identifier: z.string(),
					transaction_identifier: z.string(),
				})
				.strict(),
		})
		.strict(),
	monthlyCashFlowProfilesReadMonthlyCashFlowProfile: z
		.object({ path: z.object({ user_identifier: z.string() }).strict() })
		.strict(),
	monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile: z
		.object({
			path: z.object({ user_identifier: z.string() }).strict(),
			body: z.lazy(() => UpdateMonthlyCashFlowProfileRequestInputSchema),
		})
		.strict(),
	microdepositsListUserMicrodeposits: z
		.object({ path: z.object({ user_guid: z.string() }).strict() })
		.strict(),
	microdepositsCreateMicrodeposit: z
		.object({
			path: z.object({ user_guid: z.string() }).strict(),
			body: z
				.lazy(() => CreateMicrodepositRequestInputSchema)
				.superRefine((request, context) => {
					const deposit = request.micro_deposit;
					const requiredFields =
						deposit.account_number !== undefined
							? [
									{
										path: 'account_type',
										missing: deposit.account_type == null,
									},
									{
										path: 'routing_number',
										missing: deposit.routing_number == null,
									},
									{ path: 'email', missing: deposit.email == null },
									{ path: 'first_name', missing: deposit.first_name == null },
									{ path: 'last_name', missing: deposit.last_name == null },
								]
							: [
									{ path: 'email', missing: deposit.email == null },
									{ path: 'first_name', missing: deposit.first_name == null },
									{ path: 'last_name', missing: deposit.last_name == null },
								];
					for (const field of requiredFields) {
						if (field.missing) {
							context.addIssue({
								code: 'custom',
								path: ['micro_deposit', field.path],
								message: `${field.path} is required for this microdeposit mode`,
							});
						}
					}
				}),
		})
		.strict(),
	microdepositsReadUserMicrodeposit: z
		.object({
			path: z
				.object({ micro_deposit_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	microdepositsDeleteMicrodeposit: z
		.object({
			path: z
				.object({ micro_deposit_guid: z.string(), user_guid: z.string() })
				.strict(),
		})
		.strict(),
	microdepositsListUserVerifications: z
		.object({ path: z.object({ user_guid: z.string() }).strict() })
		.strict(),
	rewardsListRewards: z
		.object({
			path: z
				.object({ user_identifier: z.string(), member_identifier: z.string() })
				.strict(),
		})
		.strict(),
	rewardsAggregateRewards: z
		.object({
			path: z
				.object({ user_identifier: z.string(), member_identifier: z.string() })
				.strict(),
		})
		.strict(),
	rewardsReadRewards: z
		.object({
			path: z
				.object({
					user_identifier: z.string(),
					member_identifier: z.string(),
					reward_guid: z.string(),
				})
				.strict(),
		})
		.strict(),
	rewardsCreditCard: z
		.object({
			path: z.object({ credit_card_product_guid: z.string() }).strict(),
		})
		.strict(),
	verifiableCredentialsGetIdentityData: z
		.object({
			path: z
				.object({ user_guid: z.string(), member_guid: z.string() })
				.strict(),
		})
		.strict(),
	verifiableCredentialsGetAccountsData: z
		.object({
			path: z
				.object({ user_guid: z.string(), member_guid: z.string() })
				.strict(),
		})
		.strict(),
	verifiableCredentialsGetTransactionsData: z
		.object({
			path: z
				.object({ user_guid: z.string(), account_guid: z.string() })
				.strict(),
			query: z
				.object({
					startTime: z.string().optional(),
					endTime: z.string().optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	microdepositsVerifyMicrodeposit: z
		.object({
			path: z
				.object({ user_guid: z.string(), micro_deposit_guid: z.string() })
				.strict(),
			body: z.lazy(() => VerifyMicrodepositRequestInputSchema).optional(),
		})
		.strict(),
} as const;

export const MXTechnologiesEndpointOutputSchemas = {
	achReturnsReadACHReturn: z.lazy(() => ACHReturnResponseSchema),
	achReturnsListACHReturns: z.lazy(() => ACHReturnListResponseSchema),
	achReturnsCreateACHReturn: z.lazy(() => ACHReturnResponseSchema),
	categoriesListDefaultCategories: z.lazy(() => CategoryListResponseSchema),
	categoriesReadDefaultCategory: z.lazy(() => CategoryResponseSchema),
	dataExchangeListUsers: z.lazy(() => DataExchangeUserListResponseSchema),
	dataExchangeReadUser: z.lazy(() => DataExchangeUserResponseSchema),
	dataExchangeListAccounts: z.lazy(() => AccountListResponseSchema),
	dataExchangeReadAccount: z.lazy(() => AccountResponseSchema),
	dataExchangeReadAccountPerMember: z.lazy(() => AccountResponseSchema),
	dataExchangeListGrantsByIssuer: z.lazy(() => GrantListResponseSchema),
	dataExchangeReadGrant: z.lazy(() => GrantResponseSchema),
	dataExchangeListGrantsByGrantee: z.lazy(() => GrantListResponseSchema),
	dataExchangeCreateToken: z.lazy(() => DataExchangeTokenResponseSchema),
	dataExchangeListTransactionsByUser: z.lazy(
		() => TransactionListResponseSchema,
	),
	dataExchangeListTransactionsByAccount: z.lazy(
		() => TransactionListResponseSchema,
	),
	dataExchangeListTransactionsByAccountPerMember: z.lazy(
		() => TransactionListResponseSchema,
	),
	dataExchangeReadTransaction: z.lazy(() => TransactionResponseSchema),
	dataExchangeReadTransactionByAccountPerMember: z.lazy(
		() => TransactionResponseSchema,
	),
	institutionsListInstitutions: z.lazy(() => InstitutionListResponseSchema),
	institutionsListFavoriteInstitutions: z.lazy(
		() => InstitutionListResponseSchema,
	),
	institutionsReadInstitution: z.lazy(() => InstitutionResponseSchema),
	institutionsListInstitutionCredentials: z.lazy(
		() => CredentialListResponseSchema,
	),
	merchantsReadMerchantLocation: z.lazy(() => MerchantLocationResponseSchema),
	merchantsListMerchants: z.lazy(() => MerchantListResponseSchema),
	merchantsReadMerchant: z.lazy(() => MerchantResponseSchema),
	transactionsEnhanceTransactions: z.lazy(
		() => EnhanceTransactionsResponseSchema,
	),
	usersListUsers: z.lazy(() => UserListResponseSchema),
	usersCreateUser: z.lazy(() => UserResponseSchema),
	usersReadUser: z.lazy(() => UserResponseSchema),
	usersUpdateUser: z.lazy(() => UserResponseSchema),
	usersDeleteUser: z.undefined(),
	accountsListUserAccounts: z.lazy(() => AccountListResponseSchema),
	accountsCreateManualAccount: z.lazy(() => AccountResponseSchema),
	accountsReadAccount: z.lazy(() => AccountResponseSchema),
	accountsDeleteManualAccount: z.undefined(),
	accountsListAccountNumbersByAccount: z.lazy(
		() => AccountNumberListResponseSchema,
	),
	accountsListAccountNumbersByAccountPerMember: z.lazy(
		() => AccountNumberListResponseSchema,
	),
	categoriesListDateRangeCategoryTotalsByAccount: z.lazy(
		() => DateRangeCategoryTotalListResponseSchema,
	),
	categoriesListCategoryTotalsByUser: z.lazy(
		() => DateRangeCategoryTotalListResponseSchema,
	),
	accountsBlockAccount: z.undefined(),
	insightsListInsightsByAccount: z.lazy(() => InsightListResponseSchema),
	accountsMergeAccounts: z.lazy(() => MergeAccountResponseSchema),
	accountsListAccountBalancesByMonth: z.lazy(
		() => MonthlyAccountBalanceListResponseSchema,
	),
	transactionsListTransactions: z.lazy(
		() => TransactionWithIncludesListResponseSchema,
	),
	transactionsListTransactionsByAccount: z.lazy(
		() => TransactionWithIncludesListResponseSchema,
	),
	transactionsCreateManualTransaction: z.lazy(() => TransactionResponseSchema),
	transactionsListTransactionsByAccountPerMember: z.lazy(
		() => TransactionWithIncludesListResponseSchema,
	),
	categoriesListCategories: z.lazy(() => CategoryListResponseSchema),
	categoriesCreateCategory: z.lazy(() => CategoryResponseSchema),
	categoriesListDefaultCategoriesByUser: z.lazy(
		() => CategoryListResponseSchema,
	),
	categoriesReadCategory: z.lazy(() => CategoryResponseSchema),
	categoriesUpdateCategory: z.lazy(() => CategoryResponseSchema),
	categoriesDeleteCategory: z.undefined(),
	insightsListInsightsUser: z.lazy(() => InsightListResponseSchema),
	insightsListCategoriesInsight: z.lazy(() => CategoryListResponseSchema),
	insightsListAccountsInsight: z.lazy(() => InsightAccountListResponseSchema),
	insightsListMerchantsInsight: z.lazy(() => MerchantListResponseSchema),
	insightsListRepeatingTransactionsInsight: z.lazy(
		() => RepeatingTransactionListResponseSchema,
	),
	insightsListTransactionsInsight: z.lazy(
		() => InsightTransactionListResponseSchema,
	),
	insightsReadInsightUser: z.lazy(() => InsightResponseSchema),
	insightsUpdateInsight: z.lazy(() => InsightResponseSchema),
	membersListMembers: z.lazy(() => MemberListResponseSchema),
	membersCreateMember: z.lazy(() => MemberResponseSchema),
	membersReadMember: z.lazy(() => MemberResponseSchema),
	membersUpdateMember: z.lazy(() => MemberResponseSchema),
	membersDeleteMember: z.undefined(),
	accountsListAccountNumbersByMember: z.lazy(
		() => AccountNumberListResponseSchema,
	),
	accountsListAccountOwnersByMember: z.lazy(
		() => AccountOwnerListResponseSchema,
	),
	membersAccountVerification: z.lazy(() => MemberStatusResponseSchema),
	identityMatchCreateIdentityMatch: z.lazy(
		() => IdentityMatchResponseBodyV20260929Schema,
	),
	accountsListMemberAccounts: z.lazy(() => AccountListResponseSchema),
	accountsReadAccountByMember: z.lazy(() => AccountResponseSchema),
	accountsUpdateAccountByMember: z.lazy(() => AccountResponseSchema),
	membersAggregateAccountBalances: z.lazy(() => MemberStatusResponseSchema),
	membersListMemberChallenges: z.lazy(() => ChallengeListResponseSchema),
	membersListMemberCredentials: z.lazy(() => CredentialListResponseSchema),
	investmentHoldingsListHoldingsByMember: z.lazy(
		() => InvestmentHoldingListResponseSchema,
	),
	investmentHoldingsListHoldings: z.lazy(
		() => InvestmentHoldingListResponseSchema,
	),
	investmentHoldingsReadHolding: z.lazy(() => InvestmentHoldingResponseSchema),
	investmentHoldingsListHoldingsByAccount: z.lazy(
		() => InvestmentHoldingListResponseSchema,
	),
	investmentHoldingsDeactivateUser: z.lazy(
		() => InvestmentHoldingDeactivationV20111101Schema,
	),
	membersIdentityVerification: z.lazy(() => MemberStatusResponseSchema),
	widgetsCreateOauthAuthorizationUrl: z.lazy(
		() => OauthAuthorizationUrlResponseSchema,
	),
	membersResumeAggregation: z.lazy(() => MemberResponseSchema),
	statementsListStatementsByMember: z.lazy(() => StatementListResponseSchema),
	statementsAggregateStatements: z.lazy(() => MemberStatusResponseSchema),
	statementsReadStatementByMember: z.lazy(() => StatementResponseSchema),
	statementsDownloadStatementPDF: BinaryStatementSchema,
	membersReadMemberStatus: z.lazy(() => MemberStatusResponseSchema),
	transactionsListTransactionsByMember: z.lazy(
		() => TransactionWithIncludesListResponseSchema,
	),
	membersAggregateTransactions: z.lazy(() => MemberStatusResponseSchema),
	membersAggregateTransactionHistory: z.lazy(() => MemberStatusResponseSchema),
	spendingPlansListSpendingPlanIterationItems: z.lazy(
		() => SpendingPlanIterationItemListResponseSchema,
	),
	spendingPlansCreateSpendingPlanIterationItem: z.lazy(
		() => SpendingPlanIterationItemResponseSchema,
	),
	spendingPlansListSpendingPlans: z.lazy(() => SpendingPlanListResponseSchema),
	spendingPlansCreateSpendingPlan: z.lazy(() => SpendingPlanResponseSchema),
	spendingPlansReadSpendingPlanAccount: z.lazy(
		() => SpendingPlanAccountResponseSchema,
	),
	spendingPlansDeleteSpendingPlanAccount: z.undefined(),
	spendingPlansReadSpendingPlanIterationItem: z.lazy(
		() => SpendingPlanIterationItemResponseSchema,
	),
	spendingPlansUpdateSpendingPlanIterationItem: z.lazy(
		() => SpendingPlanIterationItemResponseSchema,
	),
	spendingPlansDeleteSpendingPlanIterationItem: z.undefined(),
	spendingPlansReadSpendingPlanUser: z.lazy(() => SpendingPlanResponseSchema),
	spendingPlansDeleteSpendingPlan: z.undefined(),
	spendingPlansListSpendingPlanAccounts: z.lazy(
		() => SpendingPlanAccountListResponseSchema,
	),
	spendingPlansListSpendingPlanIterations: z.lazy(
		() => SpendingPlanIterationListResponseSchema,
	),
	spendingPlansReadCurrentSpendingPlanIteration: z.lazy(
		() => SpendingPlanIterationResponseSchema,
	),
	spendingPlansReadSpendingPlanIteration: z.lazy(
		() => SpendingPlanIterationResponseSchema,
	),
	taggingsListTaggings: z.lazy(() => TaggingListResponseSchema),
	taggingsCreateTagging: z.lazy(() => TaggingResponseSchema),
	taggingsReadTagging: z.lazy(() => TaggingResponseSchema),
	taggingsUpdateTagging: z.lazy(() => TaggingResponseSchema),
	taggingsDeleteTagging: z.undefined(),
	tagsListTags: z.lazy(() => TagListResponseSchema),
	tagsCreateTag: z.lazy(() => TagResponseSchema),
	tagsReadTag: z.lazy(() => TagResponseSchema),
	tagsUpdateTag: z.lazy(() => TagResponseSchema),
	tagsDeleteTag: z.undefined(),
	transactionsListTransactionsByTag: z.lazy(
		() => TransactionWithIncludesListResponseSchema,
	),
	transactionRulesListTransactionRules: z.lazy(
		() => TransactionRuleListResponseSchema,
	),
	transactionRulesCreateTransactionRule: z.lazy(
		() => TransactionRuleResponseSchema,
	),
	transactionRulesReadTransactionRule: z.lazy(
		() => TransactionRuleResponseSchema,
	),
	transactionRulesUpdateTransactionRule: z.lazy(
		() => TransactionRuleResponseSchema,
	),
	transactionRulesDeleteTransactionRule: z.undefined(),
	transactionsReadTransaction: z.lazy(
		() => TransactionWithIncludesResponseSchema,
	),
	transactionsUpdateTransaction: z.lazy(() => TransactionResponseSchema),
	transactionsDeleteManualTransactions: z.undefined(),
	transactionsReadTransactionByAccount: z.lazy(
		() => TransactionWithIncludesResponseSchema,
	),
	transactionsUpdateTransactionByAccount: z.lazy(
		() => TransactionResponseSchema,
	),
	widgetsRequestWidgetURL: z.lazy(() => WidgetUrlResponseSchema),
	budgetsAutoGenerateBudgets: z.lazy(() => GenerateBudgetsResponseSchema),
	budgetsListAllBudgets: z.lazy(() => BudgetListResponseSchema),
	budgetsCreateBudget: z.lazy(() => BudgetResponseSchema),
	budgetsReadSpecificBudget: z.lazy(() => BudgetResponseSchema),
	budgetsUpdateSpecificBudget: z.lazy(() => BudgetResponseSchema),
	budgetsDeleteBudget: z.undefined(),
	goalsListGoals: z.lazy(() => GoalListResponseSchema),
	goalsCreateGoal: z.lazy(() => GoalResponseSchema),
	goalsReadGoal: z.lazy(() => GoalResponseSchema),
	goalsUpdateGoal: z.lazy(() => GoalResponseSchema),
	goalsDeleteGoal: z.undefined(),
	goalsRepositionGoals: z.lazy(() => RepositionGoalsResponseSchema),
	notificationsListNotifications: z.lazy(() => NotificationListResponseSchema),
	notificationsCreateNotification: z.lazy(() => NotificationResponseSchema),
	notificationsReadNotifications: z.lazy(() => NotificationResponseSchema),
	transactionsRepeatingTransactions: z.lazy(
		() => RepeatingTransactionListResponseSchema,
	),
	transactionsReadRepeatingTransaction: z.lazy(
		() => RepeatingTransactionResponseSchema,
	),
	insightsListInsightsByTransaction: z.lazy(() => InsightListResponseSchema),
	transactionsCreateSplitTransactions: z.lazy(
		() => SplitTransactionResponseSchema,
	),
	transactionsDeleteSplitTransactions: z.undefined(),
	transactionsCreateSplitTransactionsbyAccount: z.lazy(
		() => SplitTransactionResponseSchema,
	),
	transactionsDeleteSplitTransactionsbyAccount: z.undefined(),
	monthlyCashFlowProfilesReadMonthlyCashFlowProfile: z.lazy(
		() => MonthlyCashFlowResponseSchema,
	),
	monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile: z.lazy(
		() => MonthlyCashFlowResponseSchema,
	),
	microdepositsListUserMicrodeposits: z.lazy(
		() => MicrodepositListResponseSchema,
	),
	microdepositsCreateMicrodeposit: z.lazy(() => MicrodepositResponseSchema),
	microdepositsReadUserMicrodeposit: z.lazy(() => MicrodepositResponseSchema),
	microdepositsDeleteMicrodeposit: z.undefined(),
	microdepositsListUserVerifications: z.lazy(
		() => AccountVerificationListResponseSchema,
	),
	rewardsListRewards: z.lazy(() => RewardListResponseSchema),
	rewardsAggregateRewards: z.lazy(() => MemberStatusResponseSchema),
	rewardsReadRewards: z.lazy(() => RewardResponseSchema),
	rewardsCreditCard: z.lazy(() => CreditCardProductResponseSchema),
	verifiableCredentialsGetIdentityData: z.lazy(
		() => VerifiableCredentialV20111101Schema,
	),
	verifiableCredentialsGetAccountsData: z.lazy(
		() => VerifiableCredentialV20111101Schema,
	),
	verifiableCredentialsGetTransactionsData: z.lazy(
		() => VerifiableCredentialV20111101Schema,
	),
	microdepositsVerifyMicrodeposit: z.lazy(() => MicrodepositResponseSchema),
} as const;

export type MXTechnologiesEndpointInputs = {
	achReturnsReadACHReturn: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['achReturnsReadACHReturn']
	>;
	achReturnsListACHReturns: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['achReturnsListACHReturns']
	>;
	achReturnsCreateACHReturn: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['achReturnsCreateACHReturn']
	>;
	categoriesListDefaultCategories: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesListDefaultCategories']
	>;
	categoriesReadDefaultCategory: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesReadDefaultCategory']
	>;
	dataExchangeListUsers: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListUsers']
	>;
	dataExchangeReadUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeReadUser']
	>;
	dataExchangeListAccounts: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListAccounts']
	>;
	dataExchangeReadAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeReadAccount']
	>;
	dataExchangeReadAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeReadAccountPerMember']
	>;
	dataExchangeListGrantsByIssuer: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListGrantsByIssuer']
	>;
	dataExchangeReadGrant: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeReadGrant']
	>;
	dataExchangeListGrantsByGrantee: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListGrantsByGrantee']
	>;
	dataExchangeCreateToken: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeCreateToken']
	>;
	dataExchangeListTransactionsByUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListTransactionsByUser']
	>;
	dataExchangeListTransactionsByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListTransactionsByAccount']
	>;
	dataExchangeListTransactionsByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeListTransactionsByAccountPerMember']
	>;
	dataExchangeReadTransaction: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeReadTransaction']
	>;
	dataExchangeReadTransactionByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['dataExchangeReadTransactionByAccountPerMember']
	>;
	institutionsListInstitutions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['institutionsListInstitutions']
	>;
	institutionsListFavoriteInstitutions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['institutionsListFavoriteInstitutions']
	>;
	institutionsReadInstitution: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['institutionsReadInstitution']
	>;
	institutionsListInstitutionCredentials: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['institutionsListInstitutionCredentials']
	>;
	merchantsReadMerchantLocation: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['merchantsReadMerchantLocation']
	>;
	merchantsListMerchants: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['merchantsListMerchants']
	>;
	merchantsReadMerchant: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['merchantsReadMerchant']
	>;
	transactionsEnhanceTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsEnhanceTransactions']
	>;
	usersListUsers: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['usersListUsers']
	>;
	usersCreateUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['usersCreateUser']
	>;
	usersReadUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['usersReadUser']
	>;
	usersUpdateUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['usersUpdateUser']
	>;
	usersDeleteUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['usersDeleteUser']
	>;
	accountsListUserAccounts: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListUserAccounts']
	>;
	accountsCreateManualAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsCreateManualAccount']
	>;
	accountsReadAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsReadAccount']
	>;
	accountsDeleteManualAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsDeleteManualAccount']
	>;
	accountsListAccountNumbersByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListAccountNumbersByAccount']
	>;
	accountsListAccountNumbersByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListAccountNumbersByAccountPerMember']
	>;
	categoriesListDateRangeCategoryTotalsByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesListDateRangeCategoryTotalsByAccount']
	>;
	categoriesListCategoryTotalsByUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesListCategoryTotalsByUser']
	>;
	accountsBlockAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsBlockAccount']
	>;
	insightsListInsightsByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListInsightsByAccount']
	>;
	accountsMergeAccounts: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsMergeAccounts']
	>;
	accountsListAccountBalancesByMonth: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListAccountBalancesByMonth']
	>;
	transactionsListTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsListTransactions']
	>;
	transactionsListTransactionsByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsListTransactionsByAccount']
	>;
	transactionsCreateManualTransaction: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsCreateManualTransaction']
	>;
	transactionsListTransactionsByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsListTransactionsByAccountPerMember']
	>;
	categoriesListCategories: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesListCategories']
	>;
	categoriesCreateCategory: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesCreateCategory']
	>;
	categoriesListDefaultCategoriesByUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesListDefaultCategoriesByUser']
	>;
	categoriesReadCategory: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesReadCategory']
	>;
	categoriesUpdateCategory: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesUpdateCategory']
	>;
	categoriesDeleteCategory: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['categoriesDeleteCategory']
	>;
	insightsListInsightsUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListInsightsUser']
	>;
	insightsListCategoriesInsight: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListCategoriesInsight']
	>;
	insightsListAccountsInsight: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListAccountsInsight']
	>;
	insightsListMerchantsInsight: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListMerchantsInsight']
	>;
	insightsListRepeatingTransactionsInsight: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListRepeatingTransactionsInsight']
	>;
	insightsListTransactionsInsight: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListTransactionsInsight']
	>;
	insightsReadInsightUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsReadInsightUser']
	>;
	insightsUpdateInsight: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsUpdateInsight']
	>;
	membersListMembers: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersListMembers']
	>;
	membersCreateMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersCreateMember']
	>;
	membersReadMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersReadMember']
	>;
	membersUpdateMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersUpdateMember']
	>;
	membersDeleteMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersDeleteMember']
	>;
	accountsListAccountNumbersByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListAccountNumbersByMember']
	>;
	accountsListAccountOwnersByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListAccountOwnersByMember']
	>;
	membersAccountVerification: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersAccountVerification']
	>;
	identityMatchCreateIdentityMatch: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['identityMatchCreateIdentityMatch']
	>;
	accountsListMemberAccounts: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsListMemberAccounts']
	>;
	accountsReadAccountByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsReadAccountByMember']
	>;
	accountsUpdateAccountByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['accountsUpdateAccountByMember']
	>;
	membersAggregateAccountBalances: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersAggregateAccountBalances']
	>;
	membersListMemberChallenges: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersListMemberChallenges']
	>;
	membersListMemberCredentials: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersListMemberCredentials']
	>;
	investmentHoldingsListHoldingsByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['investmentHoldingsListHoldingsByMember']
	>;
	investmentHoldingsListHoldings: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['investmentHoldingsListHoldings']
	>;
	investmentHoldingsReadHolding: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['investmentHoldingsReadHolding']
	>;
	investmentHoldingsListHoldingsByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['investmentHoldingsListHoldingsByAccount']
	>;
	investmentHoldingsDeactivateUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['investmentHoldingsDeactivateUser']
	>;
	membersIdentityVerification: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersIdentityVerification']
	>;
	widgetsCreateOauthAuthorizationUrl: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['widgetsCreateOauthAuthorizationUrl']
	>;
	membersResumeAggregation: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersResumeAggregation']
	>;
	statementsListStatementsByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['statementsListStatementsByMember']
	>;
	statementsAggregateStatements: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['statementsAggregateStatements']
	>;
	statementsReadStatementByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['statementsReadStatementByMember']
	>;
	statementsDownloadStatementPDF: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['statementsDownloadStatementPDF']
	>;
	membersReadMemberStatus: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersReadMemberStatus']
	>;
	transactionsListTransactionsByMember: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsListTransactionsByMember']
	>;
	membersAggregateTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersAggregateTransactions']
	>;
	membersAggregateTransactionHistory: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['membersAggregateTransactionHistory']
	>;
	spendingPlansListSpendingPlanIterationItems: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansListSpendingPlanIterationItems']
	>;
	spendingPlansCreateSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansCreateSpendingPlanIterationItem']
	>;
	spendingPlansListSpendingPlans: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansListSpendingPlans']
	>;
	spendingPlansCreateSpendingPlan: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansCreateSpendingPlan']
	>;
	spendingPlansReadSpendingPlanAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansReadSpendingPlanAccount']
	>;
	spendingPlansDeleteSpendingPlanAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansDeleteSpendingPlanAccount']
	>;
	spendingPlansReadSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansReadSpendingPlanIterationItem']
	>;
	spendingPlansUpdateSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansUpdateSpendingPlanIterationItem']
	>;
	spendingPlansDeleteSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansDeleteSpendingPlanIterationItem']
	>;
	spendingPlansReadSpendingPlanUser: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansReadSpendingPlanUser']
	>;
	spendingPlansDeleteSpendingPlan: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansDeleteSpendingPlan']
	>;
	spendingPlansListSpendingPlanAccounts: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansListSpendingPlanAccounts']
	>;
	spendingPlansListSpendingPlanIterations: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansListSpendingPlanIterations']
	>;
	spendingPlansReadCurrentSpendingPlanIteration: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansReadCurrentSpendingPlanIteration']
	>;
	spendingPlansReadSpendingPlanIteration: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['spendingPlansReadSpendingPlanIteration']
	>;
	taggingsListTaggings: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['taggingsListTaggings']
	>;
	taggingsCreateTagging: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['taggingsCreateTagging']
	>;
	taggingsReadTagging: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['taggingsReadTagging']
	>;
	taggingsUpdateTagging: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['taggingsUpdateTagging']
	>;
	taggingsDeleteTagging: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['taggingsDeleteTagging']
	>;
	tagsListTags: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['tagsListTags']
	>;
	tagsCreateTag: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['tagsCreateTag']
	>;
	tagsReadTag: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['tagsReadTag']
	>;
	tagsUpdateTag: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['tagsUpdateTag']
	>;
	tagsDeleteTag: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['tagsDeleteTag']
	>;
	transactionsListTransactionsByTag: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsListTransactionsByTag']
	>;
	transactionRulesListTransactionRules: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionRulesListTransactionRules']
	>;
	transactionRulesCreateTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionRulesCreateTransactionRule']
	>;
	transactionRulesReadTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionRulesReadTransactionRule']
	>;
	transactionRulesUpdateTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionRulesUpdateTransactionRule']
	>;
	transactionRulesDeleteTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionRulesDeleteTransactionRule']
	>;
	transactionsReadTransaction: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsReadTransaction']
	>;
	transactionsUpdateTransaction: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsUpdateTransaction']
	>;
	transactionsDeleteManualTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsDeleteManualTransactions']
	>;
	transactionsReadTransactionByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsReadTransactionByAccount']
	>;
	transactionsUpdateTransactionByAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsUpdateTransactionByAccount']
	>;
	widgetsRequestWidgetURL: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['widgetsRequestWidgetURL']
	>;
	budgetsAutoGenerateBudgets: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['budgetsAutoGenerateBudgets']
	>;
	budgetsListAllBudgets: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['budgetsListAllBudgets']
	>;
	budgetsCreateBudget: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['budgetsCreateBudget']
	>;
	budgetsReadSpecificBudget: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['budgetsReadSpecificBudget']
	>;
	budgetsUpdateSpecificBudget: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['budgetsUpdateSpecificBudget']
	>;
	budgetsDeleteBudget: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['budgetsDeleteBudget']
	>;
	goalsListGoals: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['goalsListGoals']
	>;
	goalsCreateGoal: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['goalsCreateGoal']
	>;
	goalsReadGoal: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['goalsReadGoal']
	>;
	goalsUpdateGoal: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['goalsUpdateGoal']
	>;
	goalsDeleteGoal: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['goalsDeleteGoal']
	>;
	goalsRepositionGoals: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['goalsRepositionGoals']
	>;
	notificationsListNotifications: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['notificationsListNotifications']
	>;
	notificationsCreateNotification: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['notificationsCreateNotification']
	>;
	notificationsReadNotifications: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['notificationsReadNotifications']
	>;
	transactionsRepeatingTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsRepeatingTransactions']
	>;
	transactionsReadRepeatingTransaction: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsReadRepeatingTransaction']
	>;
	insightsListInsightsByTransaction: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['insightsListInsightsByTransaction']
	>;
	transactionsCreateSplitTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsCreateSplitTransactions']
	>;
	transactionsDeleteSplitTransactions: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsDeleteSplitTransactions']
	>;
	transactionsCreateSplitTransactionsbyAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsCreateSplitTransactionsbyAccount']
	>;
	transactionsDeleteSplitTransactionsbyAccount: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['transactionsDeleteSplitTransactionsbyAccount']
	>;
	monthlyCashFlowProfilesReadMonthlyCashFlowProfile: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['monthlyCashFlowProfilesReadMonthlyCashFlowProfile']
	>;
	monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile']
	>;
	microdepositsListUserMicrodeposits: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['microdepositsListUserMicrodeposits']
	>;
	microdepositsCreateMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['microdepositsCreateMicrodeposit']
	>;
	microdepositsReadUserMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['microdepositsReadUserMicrodeposit']
	>;
	microdepositsDeleteMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['microdepositsDeleteMicrodeposit']
	>;
	microdepositsListUserVerifications: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['microdepositsListUserVerifications']
	>;
	rewardsListRewards: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['rewardsListRewards']
	>;
	rewardsAggregateRewards: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['rewardsAggregateRewards']
	>;
	rewardsReadRewards: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['rewardsReadRewards']
	>;
	rewardsCreditCard: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['rewardsCreditCard']
	>;
	verifiableCredentialsGetIdentityData: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['verifiableCredentialsGetIdentityData']
	>;
	verifiableCredentialsGetAccountsData: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['verifiableCredentialsGetAccountsData']
	>;
	verifiableCredentialsGetTransactionsData: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['verifiableCredentialsGetTransactionsData']
	>;
	microdepositsVerifyMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointInputSchemas)['microdepositsVerifyMicrodeposit']
	>;
};

export type MXTechnologiesEndpointOutputs = {
	achReturnsReadACHReturn: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['achReturnsReadACHReturn']
	>;
	achReturnsListACHReturns: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['achReturnsListACHReturns']
	>;
	achReturnsCreateACHReturn: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['achReturnsCreateACHReturn']
	>;
	categoriesListDefaultCategories: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesListDefaultCategories']
	>;
	categoriesReadDefaultCategory: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesReadDefaultCategory']
	>;
	dataExchangeListUsers: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListUsers']
	>;
	dataExchangeReadUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeReadUser']
	>;
	dataExchangeListAccounts: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListAccounts']
	>;
	dataExchangeReadAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeReadAccount']
	>;
	dataExchangeReadAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeReadAccountPerMember']
	>;
	dataExchangeListGrantsByIssuer: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListGrantsByIssuer']
	>;
	dataExchangeReadGrant: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeReadGrant']
	>;
	dataExchangeListGrantsByGrantee: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListGrantsByGrantee']
	>;
	dataExchangeCreateToken: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeCreateToken']
	>;
	dataExchangeListTransactionsByUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListTransactionsByUser']
	>;
	dataExchangeListTransactionsByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListTransactionsByAccount']
	>;
	dataExchangeListTransactionsByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeListTransactionsByAccountPerMember']
	>;
	dataExchangeReadTransaction: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeReadTransaction']
	>;
	dataExchangeReadTransactionByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['dataExchangeReadTransactionByAccountPerMember']
	>;
	institutionsListInstitutions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['institutionsListInstitutions']
	>;
	institutionsListFavoriteInstitutions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['institutionsListFavoriteInstitutions']
	>;
	institutionsReadInstitution: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['institutionsReadInstitution']
	>;
	institutionsListInstitutionCredentials: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['institutionsListInstitutionCredentials']
	>;
	merchantsReadMerchantLocation: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['merchantsReadMerchantLocation']
	>;
	merchantsListMerchants: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['merchantsListMerchants']
	>;
	merchantsReadMerchant: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['merchantsReadMerchant']
	>;
	transactionsEnhanceTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsEnhanceTransactions']
	>;
	usersListUsers: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['usersListUsers']
	>;
	usersCreateUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['usersCreateUser']
	>;
	usersReadUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['usersReadUser']
	>;
	usersUpdateUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['usersUpdateUser']
	>;
	usersDeleteUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['usersDeleteUser']
	>;
	accountsListUserAccounts: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListUserAccounts']
	>;
	accountsCreateManualAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsCreateManualAccount']
	>;
	accountsReadAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsReadAccount']
	>;
	accountsDeleteManualAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsDeleteManualAccount']
	>;
	accountsListAccountNumbersByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListAccountNumbersByAccount']
	>;
	accountsListAccountNumbersByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListAccountNumbersByAccountPerMember']
	>;
	categoriesListDateRangeCategoryTotalsByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesListDateRangeCategoryTotalsByAccount']
	>;
	categoriesListCategoryTotalsByUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesListCategoryTotalsByUser']
	>;
	accountsBlockAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsBlockAccount']
	>;
	insightsListInsightsByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListInsightsByAccount']
	>;
	accountsMergeAccounts: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsMergeAccounts']
	>;
	accountsListAccountBalancesByMonth: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListAccountBalancesByMonth']
	>;
	transactionsListTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsListTransactions']
	>;
	transactionsListTransactionsByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsListTransactionsByAccount']
	>;
	transactionsCreateManualTransaction: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsCreateManualTransaction']
	>;
	transactionsListTransactionsByAccountPerMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsListTransactionsByAccountPerMember']
	>;
	categoriesListCategories: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesListCategories']
	>;
	categoriesCreateCategory: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesCreateCategory']
	>;
	categoriesListDefaultCategoriesByUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesListDefaultCategoriesByUser']
	>;
	categoriesReadCategory: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesReadCategory']
	>;
	categoriesUpdateCategory: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesUpdateCategory']
	>;
	categoriesDeleteCategory: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['categoriesDeleteCategory']
	>;
	insightsListInsightsUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListInsightsUser']
	>;
	insightsListCategoriesInsight: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListCategoriesInsight']
	>;
	insightsListAccountsInsight: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListAccountsInsight']
	>;
	insightsListMerchantsInsight: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListMerchantsInsight']
	>;
	insightsListRepeatingTransactionsInsight: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListRepeatingTransactionsInsight']
	>;
	insightsListTransactionsInsight: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListTransactionsInsight']
	>;
	insightsReadInsightUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsReadInsightUser']
	>;
	insightsUpdateInsight: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsUpdateInsight']
	>;
	membersListMembers: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersListMembers']
	>;
	membersCreateMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersCreateMember']
	>;
	membersReadMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersReadMember']
	>;
	membersUpdateMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersUpdateMember']
	>;
	membersDeleteMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersDeleteMember']
	>;
	accountsListAccountNumbersByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListAccountNumbersByMember']
	>;
	accountsListAccountOwnersByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListAccountOwnersByMember']
	>;
	membersAccountVerification: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersAccountVerification']
	>;
	identityMatchCreateIdentityMatch: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['identityMatchCreateIdentityMatch']
	>;
	accountsListMemberAccounts: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsListMemberAccounts']
	>;
	accountsReadAccountByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsReadAccountByMember']
	>;
	accountsUpdateAccountByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['accountsUpdateAccountByMember']
	>;
	membersAggregateAccountBalances: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersAggregateAccountBalances']
	>;
	membersListMemberChallenges: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersListMemberChallenges']
	>;
	membersListMemberCredentials: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersListMemberCredentials']
	>;
	investmentHoldingsListHoldingsByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['investmentHoldingsListHoldingsByMember']
	>;
	investmentHoldingsListHoldings: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['investmentHoldingsListHoldings']
	>;
	investmentHoldingsReadHolding: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['investmentHoldingsReadHolding']
	>;
	investmentHoldingsListHoldingsByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['investmentHoldingsListHoldingsByAccount']
	>;
	investmentHoldingsDeactivateUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['investmentHoldingsDeactivateUser']
	>;
	membersIdentityVerification: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersIdentityVerification']
	>;
	widgetsCreateOauthAuthorizationUrl: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['widgetsCreateOauthAuthorizationUrl']
	>;
	membersResumeAggregation: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersResumeAggregation']
	>;
	statementsListStatementsByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['statementsListStatementsByMember']
	>;
	statementsAggregateStatements: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['statementsAggregateStatements']
	>;
	statementsReadStatementByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['statementsReadStatementByMember']
	>;
	statementsDownloadStatementPDF: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['statementsDownloadStatementPDF']
	>;
	membersReadMemberStatus: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersReadMemberStatus']
	>;
	transactionsListTransactionsByMember: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsListTransactionsByMember']
	>;
	membersAggregateTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersAggregateTransactions']
	>;
	membersAggregateTransactionHistory: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['membersAggregateTransactionHistory']
	>;
	spendingPlansListSpendingPlanIterationItems: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansListSpendingPlanIterationItems']
	>;
	spendingPlansCreateSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansCreateSpendingPlanIterationItem']
	>;
	spendingPlansListSpendingPlans: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansListSpendingPlans']
	>;
	spendingPlansCreateSpendingPlan: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansCreateSpendingPlan']
	>;
	spendingPlansReadSpendingPlanAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansReadSpendingPlanAccount']
	>;
	spendingPlansDeleteSpendingPlanAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansDeleteSpendingPlanAccount']
	>;
	spendingPlansReadSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansReadSpendingPlanIterationItem']
	>;
	spendingPlansUpdateSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansUpdateSpendingPlanIterationItem']
	>;
	spendingPlansDeleteSpendingPlanIterationItem: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansDeleteSpendingPlanIterationItem']
	>;
	spendingPlansReadSpendingPlanUser: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansReadSpendingPlanUser']
	>;
	spendingPlansDeleteSpendingPlan: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansDeleteSpendingPlan']
	>;
	spendingPlansListSpendingPlanAccounts: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansListSpendingPlanAccounts']
	>;
	spendingPlansListSpendingPlanIterations: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansListSpendingPlanIterations']
	>;
	spendingPlansReadCurrentSpendingPlanIteration: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansReadCurrentSpendingPlanIteration']
	>;
	spendingPlansReadSpendingPlanIteration: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['spendingPlansReadSpendingPlanIteration']
	>;
	taggingsListTaggings: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['taggingsListTaggings']
	>;
	taggingsCreateTagging: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['taggingsCreateTagging']
	>;
	taggingsReadTagging: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['taggingsReadTagging']
	>;
	taggingsUpdateTagging: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['taggingsUpdateTagging']
	>;
	taggingsDeleteTagging: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['taggingsDeleteTagging']
	>;
	tagsListTags: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['tagsListTags']
	>;
	tagsCreateTag: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['tagsCreateTag']
	>;
	tagsReadTag: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['tagsReadTag']
	>;
	tagsUpdateTag: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['tagsUpdateTag']
	>;
	tagsDeleteTag: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['tagsDeleteTag']
	>;
	transactionsListTransactionsByTag: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsListTransactionsByTag']
	>;
	transactionRulesListTransactionRules: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionRulesListTransactionRules']
	>;
	transactionRulesCreateTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionRulesCreateTransactionRule']
	>;
	transactionRulesReadTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionRulesReadTransactionRule']
	>;
	transactionRulesUpdateTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionRulesUpdateTransactionRule']
	>;
	transactionRulesDeleteTransactionRule: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionRulesDeleteTransactionRule']
	>;
	transactionsReadTransaction: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsReadTransaction']
	>;
	transactionsUpdateTransaction: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsUpdateTransaction']
	>;
	transactionsDeleteManualTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsDeleteManualTransactions']
	>;
	transactionsReadTransactionByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsReadTransactionByAccount']
	>;
	transactionsUpdateTransactionByAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsUpdateTransactionByAccount']
	>;
	widgetsRequestWidgetURL: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['widgetsRequestWidgetURL']
	>;
	budgetsAutoGenerateBudgets: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['budgetsAutoGenerateBudgets']
	>;
	budgetsListAllBudgets: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['budgetsListAllBudgets']
	>;
	budgetsCreateBudget: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['budgetsCreateBudget']
	>;
	budgetsReadSpecificBudget: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['budgetsReadSpecificBudget']
	>;
	budgetsUpdateSpecificBudget: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['budgetsUpdateSpecificBudget']
	>;
	budgetsDeleteBudget: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['budgetsDeleteBudget']
	>;
	goalsListGoals: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['goalsListGoals']
	>;
	goalsCreateGoal: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['goalsCreateGoal']
	>;
	goalsReadGoal: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['goalsReadGoal']
	>;
	goalsUpdateGoal: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['goalsUpdateGoal']
	>;
	goalsDeleteGoal: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['goalsDeleteGoal']
	>;
	goalsRepositionGoals: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['goalsRepositionGoals']
	>;
	notificationsListNotifications: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['notificationsListNotifications']
	>;
	notificationsCreateNotification: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['notificationsCreateNotification']
	>;
	notificationsReadNotifications: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['notificationsReadNotifications']
	>;
	transactionsRepeatingTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsRepeatingTransactions']
	>;
	transactionsReadRepeatingTransaction: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsReadRepeatingTransaction']
	>;
	insightsListInsightsByTransaction: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['insightsListInsightsByTransaction']
	>;
	transactionsCreateSplitTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsCreateSplitTransactions']
	>;
	transactionsDeleteSplitTransactions: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsDeleteSplitTransactions']
	>;
	transactionsCreateSplitTransactionsbyAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsCreateSplitTransactionsbyAccount']
	>;
	transactionsDeleteSplitTransactionsbyAccount: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['transactionsDeleteSplitTransactionsbyAccount']
	>;
	monthlyCashFlowProfilesReadMonthlyCashFlowProfile: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['monthlyCashFlowProfilesReadMonthlyCashFlowProfile']
	>;
	monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile']
	>;
	microdepositsListUserMicrodeposits: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['microdepositsListUserMicrodeposits']
	>;
	microdepositsCreateMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['microdepositsCreateMicrodeposit']
	>;
	microdepositsReadUserMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['microdepositsReadUserMicrodeposit']
	>;
	microdepositsDeleteMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['microdepositsDeleteMicrodeposit']
	>;
	microdepositsListUserVerifications: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['microdepositsListUserVerifications']
	>;
	rewardsListRewards: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['rewardsListRewards']
	>;
	rewardsAggregateRewards: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['rewardsAggregateRewards']
	>;
	rewardsReadRewards: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['rewardsReadRewards']
	>;
	rewardsCreditCard: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['rewardsCreditCard']
	>;
	verifiableCredentialsGetIdentityData: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['verifiableCredentialsGetIdentityData']
	>;
	verifiableCredentialsGetAccountsData: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['verifiableCredentialsGetAccountsData']
	>;
	verifiableCredentialsGetTransactionsData: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['verifiableCredentialsGetTransactionsData']
	>;
	microdepositsVerifyMicrodeposit: z.infer<
		(typeof MXTechnologiesEndpointOutputSchemas)['microdepositsVerifyMicrodeposit']
	>;
};

export type AchReturnsReadACHReturnInput =
	MXTechnologiesEndpointInputs['achReturnsReadACHReturn'];
export type AchReturnsReadACHReturnResponse =
	MXTechnologiesEndpointOutputs['achReturnsReadACHReturn'];
export type AchReturnsListACHReturnsInput =
	MXTechnologiesEndpointInputs['achReturnsListACHReturns'];
export type AchReturnsListACHReturnsResponse =
	MXTechnologiesEndpointOutputs['achReturnsListACHReturns'];
export type AchReturnsCreateACHReturnInput =
	MXTechnologiesEndpointInputs['achReturnsCreateACHReturn'];
export type AchReturnsCreateACHReturnResponse =
	MXTechnologiesEndpointOutputs['achReturnsCreateACHReturn'];
export type CategoriesListDefaultCategoriesInput =
	MXTechnologiesEndpointInputs['categoriesListDefaultCategories'];
export type CategoriesListDefaultCategoriesResponse =
	MXTechnologiesEndpointOutputs['categoriesListDefaultCategories'];
export type CategoriesReadDefaultCategoryInput =
	MXTechnologiesEndpointInputs['categoriesReadDefaultCategory'];
export type CategoriesReadDefaultCategoryResponse =
	MXTechnologiesEndpointOutputs['categoriesReadDefaultCategory'];
export type DataExchangeListUsersInput =
	MXTechnologiesEndpointInputs['dataExchangeListUsers'];
export type DataExchangeListUsersResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListUsers'];
export type DataExchangeReadUserInput =
	MXTechnologiesEndpointInputs['dataExchangeReadUser'];
export type DataExchangeReadUserResponse =
	MXTechnologiesEndpointOutputs['dataExchangeReadUser'];
export type DataExchangeListAccountsInput =
	MXTechnologiesEndpointInputs['dataExchangeListAccounts'];
export type DataExchangeListAccountsResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListAccounts'];
export type DataExchangeReadAccountInput =
	MXTechnologiesEndpointInputs['dataExchangeReadAccount'];
export type DataExchangeReadAccountResponse =
	MXTechnologiesEndpointOutputs['dataExchangeReadAccount'];
export type DataExchangeReadAccountPerMemberInput =
	MXTechnologiesEndpointInputs['dataExchangeReadAccountPerMember'];
export type DataExchangeReadAccountPerMemberResponse =
	MXTechnologiesEndpointOutputs['dataExchangeReadAccountPerMember'];
export type DataExchangeListGrantsByIssuerInput =
	MXTechnologiesEndpointInputs['dataExchangeListGrantsByIssuer'];
export type DataExchangeListGrantsByIssuerResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListGrantsByIssuer'];
export type DataExchangeReadGrantInput =
	MXTechnologiesEndpointInputs['dataExchangeReadGrant'];
export type DataExchangeReadGrantResponse =
	MXTechnologiesEndpointOutputs['dataExchangeReadGrant'];
export type DataExchangeListGrantsByGranteeInput =
	MXTechnologiesEndpointInputs['dataExchangeListGrantsByGrantee'];
export type DataExchangeListGrantsByGranteeResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListGrantsByGrantee'];
export type DataExchangeCreateTokenInput =
	MXTechnologiesEndpointInputs['dataExchangeCreateToken'];
export type DataExchangeCreateTokenResponse =
	MXTechnologiesEndpointOutputs['dataExchangeCreateToken'];
export type DataExchangeListTransactionsByUserInput =
	MXTechnologiesEndpointInputs['dataExchangeListTransactionsByUser'];
export type DataExchangeListTransactionsByUserResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListTransactionsByUser'];
export type DataExchangeListTransactionsByAccountInput =
	MXTechnologiesEndpointInputs['dataExchangeListTransactionsByAccount'];
export type DataExchangeListTransactionsByAccountResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListTransactionsByAccount'];
export type DataExchangeListTransactionsByAccountPerMemberInput =
	MXTechnologiesEndpointInputs['dataExchangeListTransactionsByAccountPerMember'];
export type DataExchangeListTransactionsByAccountPerMemberResponse =
	MXTechnologiesEndpointOutputs['dataExchangeListTransactionsByAccountPerMember'];
export type DataExchangeReadTransactionInput =
	MXTechnologiesEndpointInputs['dataExchangeReadTransaction'];
export type DataExchangeReadTransactionResponse =
	MXTechnologiesEndpointOutputs['dataExchangeReadTransaction'];
export type DataExchangeReadTransactionByAccountPerMemberInput =
	MXTechnologiesEndpointInputs['dataExchangeReadTransactionByAccountPerMember'];
export type DataExchangeReadTransactionByAccountPerMemberResponse =
	MXTechnologiesEndpointOutputs['dataExchangeReadTransactionByAccountPerMember'];
export type InstitutionsListInstitutionsInput =
	MXTechnologiesEndpointInputs['institutionsListInstitutions'];
export type InstitutionsListInstitutionsResponse =
	MXTechnologiesEndpointOutputs['institutionsListInstitutions'];
export type InstitutionsListFavoriteInstitutionsInput =
	MXTechnologiesEndpointInputs['institutionsListFavoriteInstitutions'];
export type InstitutionsListFavoriteInstitutionsResponse =
	MXTechnologiesEndpointOutputs['institutionsListFavoriteInstitutions'];
export type InstitutionsReadInstitutionInput =
	MXTechnologiesEndpointInputs['institutionsReadInstitution'];
export type InstitutionsReadInstitutionResponse =
	MXTechnologiesEndpointOutputs['institutionsReadInstitution'];
export type InstitutionsListInstitutionCredentialsInput =
	MXTechnologiesEndpointInputs['institutionsListInstitutionCredentials'];
export type InstitutionsListInstitutionCredentialsResponse =
	MXTechnologiesEndpointOutputs['institutionsListInstitutionCredentials'];
export type MerchantsReadMerchantLocationInput =
	MXTechnologiesEndpointInputs['merchantsReadMerchantLocation'];
export type MerchantsReadMerchantLocationResponse =
	MXTechnologiesEndpointOutputs['merchantsReadMerchantLocation'];
export type MerchantsListMerchantsInput =
	MXTechnologiesEndpointInputs['merchantsListMerchants'];
export type MerchantsListMerchantsResponse =
	MXTechnologiesEndpointOutputs['merchantsListMerchants'];
export type MerchantsReadMerchantInput =
	MXTechnologiesEndpointInputs['merchantsReadMerchant'];
export type MerchantsReadMerchantResponse =
	MXTechnologiesEndpointOutputs['merchantsReadMerchant'];
export type TransactionsEnhanceTransactionsInput =
	MXTechnologiesEndpointInputs['transactionsEnhanceTransactions'];
export type TransactionsEnhanceTransactionsResponse =
	MXTechnologiesEndpointOutputs['transactionsEnhanceTransactions'];
export type UsersListUsersInput =
	MXTechnologiesEndpointInputs['usersListUsers'];
export type UsersListUsersResponse =
	MXTechnologiesEndpointOutputs['usersListUsers'];
export type UsersCreateUserInput =
	MXTechnologiesEndpointInputs['usersCreateUser'];
export type UsersCreateUserResponse =
	MXTechnologiesEndpointOutputs['usersCreateUser'];
export type UsersReadUserInput = MXTechnologiesEndpointInputs['usersReadUser'];
export type UsersReadUserResponse =
	MXTechnologiesEndpointOutputs['usersReadUser'];
export type UsersUpdateUserInput =
	MXTechnologiesEndpointInputs['usersUpdateUser'];
export type UsersUpdateUserResponse =
	MXTechnologiesEndpointOutputs['usersUpdateUser'];
export type UsersDeleteUserInput =
	MXTechnologiesEndpointInputs['usersDeleteUser'];
export type UsersDeleteUserResponse =
	MXTechnologiesEndpointOutputs['usersDeleteUser'];
export type AccountsListUserAccountsInput =
	MXTechnologiesEndpointInputs['accountsListUserAccounts'];
export type AccountsListUserAccountsResponse =
	MXTechnologiesEndpointOutputs['accountsListUserAccounts'];
export type AccountsCreateManualAccountInput =
	MXTechnologiesEndpointInputs['accountsCreateManualAccount'];
export type AccountsCreateManualAccountResponse =
	MXTechnologiesEndpointOutputs['accountsCreateManualAccount'];
export type AccountsReadAccountInput =
	MXTechnologiesEndpointInputs['accountsReadAccount'];
export type AccountsReadAccountResponse =
	MXTechnologiesEndpointOutputs['accountsReadAccount'];
export type AccountsDeleteManualAccountInput =
	MXTechnologiesEndpointInputs['accountsDeleteManualAccount'];
export type AccountsDeleteManualAccountResponse =
	MXTechnologiesEndpointOutputs['accountsDeleteManualAccount'];
export type AccountsListAccountNumbersByAccountInput =
	MXTechnologiesEndpointInputs['accountsListAccountNumbersByAccount'];
export type AccountsListAccountNumbersByAccountResponse =
	MXTechnologiesEndpointOutputs['accountsListAccountNumbersByAccount'];
export type AccountsListAccountNumbersByAccountPerMemberInput =
	MXTechnologiesEndpointInputs['accountsListAccountNumbersByAccountPerMember'];
export type AccountsListAccountNumbersByAccountPerMemberResponse =
	MXTechnologiesEndpointOutputs['accountsListAccountNumbersByAccountPerMember'];
export type CategoriesListDateRangeCategoryTotalsByAccountInput =
	MXTechnologiesEndpointInputs['categoriesListDateRangeCategoryTotalsByAccount'];
export type CategoriesListDateRangeCategoryTotalsByAccountResponse =
	MXTechnologiesEndpointOutputs['categoriesListDateRangeCategoryTotalsByAccount'];
export type CategoriesListCategoryTotalsByUserInput =
	MXTechnologiesEndpointInputs['categoriesListCategoryTotalsByUser'];
export type CategoriesListCategoryTotalsByUserResponse =
	MXTechnologiesEndpointOutputs['categoriesListCategoryTotalsByUser'];
export type AccountsBlockAccountInput =
	MXTechnologiesEndpointInputs['accountsBlockAccount'];
export type AccountsBlockAccountResponse =
	MXTechnologiesEndpointOutputs['accountsBlockAccount'];
export type InsightsListInsightsByAccountInput =
	MXTechnologiesEndpointInputs['insightsListInsightsByAccount'];
export type InsightsListInsightsByAccountResponse =
	MXTechnologiesEndpointOutputs['insightsListInsightsByAccount'];
export type AccountsMergeAccountsInput =
	MXTechnologiesEndpointInputs['accountsMergeAccounts'];
export type AccountsMergeAccountsResponse =
	MXTechnologiesEndpointOutputs['accountsMergeAccounts'];
export type AccountsListAccountBalancesByMonthInput =
	MXTechnologiesEndpointInputs['accountsListAccountBalancesByMonth'];
export type AccountsListAccountBalancesByMonthResponse =
	MXTechnologiesEndpointOutputs['accountsListAccountBalancesByMonth'];
export type TransactionsListTransactionsInput =
	MXTechnologiesEndpointInputs['transactionsListTransactions'];
export type TransactionsListTransactionsResponse =
	MXTechnologiesEndpointOutputs['transactionsListTransactions'];
export type TransactionsListTransactionsByAccountInput =
	MXTechnologiesEndpointInputs['transactionsListTransactionsByAccount'];
export type TransactionsListTransactionsByAccountResponse =
	MXTechnologiesEndpointOutputs['transactionsListTransactionsByAccount'];
export type TransactionsCreateManualTransactionInput =
	MXTechnologiesEndpointInputs['transactionsCreateManualTransaction'];
export type TransactionsCreateManualTransactionResponse =
	MXTechnologiesEndpointOutputs['transactionsCreateManualTransaction'];
export type TransactionsListTransactionsByAccountPerMemberInput =
	MXTechnologiesEndpointInputs['transactionsListTransactionsByAccountPerMember'];
export type TransactionsListTransactionsByAccountPerMemberResponse =
	MXTechnologiesEndpointOutputs['transactionsListTransactionsByAccountPerMember'];
export type CategoriesListCategoriesInput =
	MXTechnologiesEndpointInputs['categoriesListCategories'];
export type CategoriesListCategoriesResponse =
	MXTechnologiesEndpointOutputs['categoriesListCategories'];
export type CategoriesCreateCategoryInput =
	MXTechnologiesEndpointInputs['categoriesCreateCategory'];
export type CategoriesCreateCategoryResponse =
	MXTechnologiesEndpointOutputs['categoriesCreateCategory'];
export type CategoriesListDefaultCategoriesByUserInput =
	MXTechnologiesEndpointInputs['categoriesListDefaultCategoriesByUser'];
export type CategoriesListDefaultCategoriesByUserResponse =
	MXTechnologiesEndpointOutputs['categoriesListDefaultCategoriesByUser'];
export type CategoriesReadCategoryInput =
	MXTechnologiesEndpointInputs['categoriesReadCategory'];
export type CategoriesReadCategoryResponse =
	MXTechnologiesEndpointOutputs['categoriesReadCategory'];
export type CategoriesUpdateCategoryInput =
	MXTechnologiesEndpointInputs['categoriesUpdateCategory'];
export type CategoriesUpdateCategoryResponse =
	MXTechnologiesEndpointOutputs['categoriesUpdateCategory'];
export type CategoriesDeleteCategoryInput =
	MXTechnologiesEndpointInputs['categoriesDeleteCategory'];
export type CategoriesDeleteCategoryResponse =
	MXTechnologiesEndpointOutputs['categoriesDeleteCategory'];
export type InsightsListInsightsUserInput =
	MXTechnologiesEndpointInputs['insightsListInsightsUser'];
export type InsightsListInsightsUserResponse =
	MXTechnologiesEndpointOutputs['insightsListInsightsUser'];
export type InsightsListCategoriesInsightInput =
	MXTechnologiesEndpointInputs['insightsListCategoriesInsight'];
export type InsightsListCategoriesInsightResponse =
	MXTechnologiesEndpointOutputs['insightsListCategoriesInsight'];
export type InsightsListAccountsInsightInput =
	MXTechnologiesEndpointInputs['insightsListAccountsInsight'];
export type InsightsListAccountsInsightResponse =
	MXTechnologiesEndpointOutputs['insightsListAccountsInsight'];
export type InsightsListMerchantsInsightInput =
	MXTechnologiesEndpointInputs['insightsListMerchantsInsight'];
export type InsightsListMerchantsInsightResponse =
	MXTechnologiesEndpointOutputs['insightsListMerchantsInsight'];
export type InsightsListRepeatingTransactionsInsightInput =
	MXTechnologiesEndpointInputs['insightsListRepeatingTransactionsInsight'];
export type InsightsListRepeatingTransactionsInsightResponse =
	MXTechnologiesEndpointOutputs['insightsListRepeatingTransactionsInsight'];
export type InsightsListTransactionsInsightInput =
	MXTechnologiesEndpointInputs['insightsListTransactionsInsight'];
export type InsightsListTransactionsInsightResponse =
	MXTechnologiesEndpointOutputs['insightsListTransactionsInsight'];
export type InsightsReadInsightUserInput =
	MXTechnologiesEndpointInputs['insightsReadInsightUser'];
export type InsightsReadInsightUserResponse =
	MXTechnologiesEndpointOutputs['insightsReadInsightUser'];
export type InsightsUpdateInsightInput =
	MXTechnologiesEndpointInputs['insightsUpdateInsight'];
export type InsightsUpdateInsightResponse =
	MXTechnologiesEndpointOutputs['insightsUpdateInsight'];
export type MembersListMembersInput =
	MXTechnologiesEndpointInputs['membersListMembers'];
export type MembersListMembersResponse =
	MXTechnologiesEndpointOutputs['membersListMembers'];
export type MembersCreateMemberInput =
	MXTechnologiesEndpointInputs['membersCreateMember'];
export type MembersCreateMemberResponse =
	MXTechnologiesEndpointOutputs['membersCreateMember'];
export type MembersReadMemberInput =
	MXTechnologiesEndpointInputs['membersReadMember'];
export type MembersReadMemberResponse =
	MXTechnologiesEndpointOutputs['membersReadMember'];
export type MembersUpdateMemberInput =
	MXTechnologiesEndpointInputs['membersUpdateMember'];
export type MembersUpdateMemberResponse =
	MXTechnologiesEndpointOutputs['membersUpdateMember'];
export type MembersDeleteMemberInput =
	MXTechnologiesEndpointInputs['membersDeleteMember'];
export type MembersDeleteMemberResponse =
	MXTechnologiesEndpointOutputs['membersDeleteMember'];
export type AccountsListAccountNumbersByMemberInput =
	MXTechnologiesEndpointInputs['accountsListAccountNumbersByMember'];
export type AccountsListAccountNumbersByMemberResponse =
	MXTechnologiesEndpointOutputs['accountsListAccountNumbersByMember'];
export type AccountsListAccountOwnersByMemberInput =
	MXTechnologiesEndpointInputs['accountsListAccountOwnersByMember'];
export type AccountsListAccountOwnersByMemberResponse =
	MXTechnologiesEndpointOutputs['accountsListAccountOwnersByMember'];
export type MembersAccountVerificationInput =
	MXTechnologiesEndpointInputs['membersAccountVerification'];
export type MembersAccountVerificationResponse =
	MXTechnologiesEndpointOutputs['membersAccountVerification'];
export type IdentityMatchCreateIdentityMatchInput =
	MXTechnologiesEndpointInputs['identityMatchCreateIdentityMatch'];
export type IdentityMatchCreateIdentityMatchResponse =
	MXTechnologiesEndpointOutputs['identityMatchCreateIdentityMatch'];
export type AccountsListMemberAccountsInput =
	MXTechnologiesEndpointInputs['accountsListMemberAccounts'];
export type AccountsListMemberAccountsResponse =
	MXTechnologiesEndpointOutputs['accountsListMemberAccounts'];
export type AccountsReadAccountByMemberInput =
	MXTechnologiesEndpointInputs['accountsReadAccountByMember'];
export type AccountsReadAccountByMemberResponse =
	MXTechnologiesEndpointOutputs['accountsReadAccountByMember'];
export type AccountsUpdateAccountByMemberInput =
	MXTechnologiesEndpointInputs['accountsUpdateAccountByMember'];
export type AccountsUpdateAccountByMemberResponse =
	MXTechnologiesEndpointOutputs['accountsUpdateAccountByMember'];
export type MembersAggregateAccountBalancesInput =
	MXTechnologiesEndpointInputs['membersAggregateAccountBalances'];
export type MembersAggregateAccountBalancesResponse =
	MXTechnologiesEndpointOutputs['membersAggregateAccountBalances'];
export type MembersListMemberChallengesInput =
	MXTechnologiesEndpointInputs['membersListMemberChallenges'];
export type MembersListMemberChallengesResponse =
	MXTechnologiesEndpointOutputs['membersListMemberChallenges'];
export type MembersListMemberCredentialsInput =
	MXTechnologiesEndpointInputs['membersListMemberCredentials'];
export type MembersListMemberCredentialsResponse =
	MXTechnologiesEndpointOutputs['membersListMemberCredentials'];
export type InvestmentHoldingsListHoldingsByMemberInput =
	MXTechnologiesEndpointInputs['investmentHoldingsListHoldingsByMember'];
export type InvestmentHoldingsListHoldingsByMemberResponse =
	MXTechnologiesEndpointOutputs['investmentHoldingsListHoldingsByMember'];
export type InvestmentHoldingsListHoldingsInput =
	MXTechnologiesEndpointInputs['investmentHoldingsListHoldings'];
export type InvestmentHoldingsListHoldingsResponse =
	MXTechnologiesEndpointOutputs['investmentHoldingsListHoldings'];
export type InvestmentHoldingsReadHoldingInput =
	MXTechnologiesEndpointInputs['investmentHoldingsReadHolding'];
export type InvestmentHoldingsReadHoldingResponse =
	MXTechnologiesEndpointOutputs['investmentHoldingsReadHolding'];
export type InvestmentHoldingsListHoldingsByAccountInput =
	MXTechnologiesEndpointInputs['investmentHoldingsListHoldingsByAccount'];
export type InvestmentHoldingsListHoldingsByAccountResponse =
	MXTechnologiesEndpointOutputs['investmentHoldingsListHoldingsByAccount'];
export type InvestmentHoldingsDeactivateUserInput =
	MXTechnologiesEndpointInputs['investmentHoldingsDeactivateUser'];
export type InvestmentHoldingsDeactivateUserResponse =
	MXTechnologiesEndpointOutputs['investmentHoldingsDeactivateUser'];
export type MembersIdentityVerificationInput =
	MXTechnologiesEndpointInputs['membersIdentityVerification'];
export type MembersIdentityVerificationResponse =
	MXTechnologiesEndpointOutputs['membersIdentityVerification'];
export type WidgetsCreateOauthAuthorizationUrlInput =
	MXTechnologiesEndpointInputs['widgetsCreateOauthAuthorizationUrl'];
export type WidgetsCreateOauthAuthorizationUrlResponse =
	MXTechnologiesEndpointOutputs['widgetsCreateOauthAuthorizationUrl'];
export type MembersResumeAggregationInput =
	MXTechnologiesEndpointInputs['membersResumeAggregation'];
export type MembersResumeAggregationResponse =
	MXTechnologiesEndpointOutputs['membersResumeAggregation'];
export type StatementsListStatementsByMemberInput =
	MXTechnologiesEndpointInputs['statementsListStatementsByMember'];
export type StatementsListStatementsByMemberResponse =
	MXTechnologiesEndpointOutputs['statementsListStatementsByMember'];
export type StatementsAggregateStatementsInput =
	MXTechnologiesEndpointInputs['statementsAggregateStatements'];
export type StatementsAggregateStatementsResponse =
	MXTechnologiesEndpointOutputs['statementsAggregateStatements'];
export type StatementsReadStatementByMemberInput =
	MXTechnologiesEndpointInputs['statementsReadStatementByMember'];
export type StatementsReadStatementByMemberResponse =
	MXTechnologiesEndpointOutputs['statementsReadStatementByMember'];
export type StatementsDownloadStatementPDFInput =
	MXTechnologiesEndpointInputs['statementsDownloadStatementPDF'];
export type StatementsDownloadStatementPDFResponse =
	MXTechnologiesEndpointOutputs['statementsDownloadStatementPDF'];
export type MembersReadMemberStatusInput =
	MXTechnologiesEndpointInputs['membersReadMemberStatus'];
export type MembersReadMemberStatusResponse =
	MXTechnologiesEndpointOutputs['membersReadMemberStatus'];
export type TransactionsListTransactionsByMemberInput =
	MXTechnologiesEndpointInputs['transactionsListTransactionsByMember'];
export type TransactionsListTransactionsByMemberResponse =
	MXTechnologiesEndpointOutputs['transactionsListTransactionsByMember'];
export type MembersAggregateTransactionsInput =
	MXTechnologiesEndpointInputs['membersAggregateTransactions'];
export type MembersAggregateTransactionsResponse =
	MXTechnologiesEndpointOutputs['membersAggregateTransactions'];
export type MembersAggregateTransactionHistoryInput =
	MXTechnologiesEndpointInputs['membersAggregateTransactionHistory'];
export type MembersAggregateTransactionHistoryResponse =
	MXTechnologiesEndpointOutputs['membersAggregateTransactionHistory'];
export type SpendingPlansListSpendingPlanIterationItemsInput =
	MXTechnologiesEndpointInputs['spendingPlansListSpendingPlanIterationItems'];
export type SpendingPlansListSpendingPlanIterationItemsResponse =
	MXTechnologiesEndpointOutputs['spendingPlansListSpendingPlanIterationItems'];
export type SpendingPlansCreateSpendingPlanIterationItemInput =
	MXTechnologiesEndpointInputs['spendingPlansCreateSpendingPlanIterationItem'];
export type SpendingPlansCreateSpendingPlanIterationItemResponse =
	MXTechnologiesEndpointOutputs['spendingPlansCreateSpendingPlanIterationItem'];
export type SpendingPlansListSpendingPlansInput =
	MXTechnologiesEndpointInputs['spendingPlansListSpendingPlans'];
export type SpendingPlansListSpendingPlansResponse =
	MXTechnologiesEndpointOutputs['spendingPlansListSpendingPlans'];
export type SpendingPlansCreateSpendingPlanInput =
	MXTechnologiesEndpointInputs['spendingPlansCreateSpendingPlan'];
export type SpendingPlansCreateSpendingPlanResponse =
	MXTechnologiesEndpointOutputs['spendingPlansCreateSpendingPlan'];
export type SpendingPlansReadSpendingPlanAccountInput =
	MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanAccount'];
export type SpendingPlansReadSpendingPlanAccountResponse =
	MXTechnologiesEndpointOutputs['spendingPlansReadSpendingPlanAccount'];
export type SpendingPlansDeleteSpendingPlanAccountInput =
	MXTechnologiesEndpointInputs['spendingPlansDeleteSpendingPlanAccount'];
export type SpendingPlansDeleteSpendingPlanAccountResponse =
	MXTechnologiesEndpointOutputs['spendingPlansDeleteSpendingPlanAccount'];
export type SpendingPlansReadSpendingPlanIterationItemInput =
	MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanIterationItem'];
export type SpendingPlansReadSpendingPlanIterationItemResponse =
	MXTechnologiesEndpointOutputs['spendingPlansReadSpendingPlanIterationItem'];
export type SpendingPlansUpdateSpendingPlanIterationItemInput =
	MXTechnologiesEndpointInputs['spendingPlansUpdateSpendingPlanIterationItem'];
export type SpendingPlansUpdateSpendingPlanIterationItemResponse =
	MXTechnologiesEndpointOutputs['spendingPlansUpdateSpendingPlanIterationItem'];
export type SpendingPlansDeleteSpendingPlanIterationItemInput =
	MXTechnologiesEndpointInputs['spendingPlansDeleteSpendingPlanIterationItem'];
export type SpendingPlansDeleteSpendingPlanIterationItemResponse =
	MXTechnologiesEndpointOutputs['spendingPlansDeleteSpendingPlanIterationItem'];
export type SpendingPlansReadSpendingPlanUserInput =
	MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanUser'];
export type SpendingPlansReadSpendingPlanUserResponse =
	MXTechnologiesEndpointOutputs['spendingPlansReadSpendingPlanUser'];
export type SpendingPlansDeleteSpendingPlanInput =
	MXTechnologiesEndpointInputs['spendingPlansDeleteSpendingPlan'];
export type SpendingPlansDeleteSpendingPlanResponse =
	MXTechnologiesEndpointOutputs['spendingPlansDeleteSpendingPlan'];
export type SpendingPlansListSpendingPlanAccountsInput =
	MXTechnologiesEndpointInputs['spendingPlansListSpendingPlanAccounts'];
export type SpendingPlansListSpendingPlanAccountsResponse =
	MXTechnologiesEndpointOutputs['spendingPlansListSpendingPlanAccounts'];
export type SpendingPlansListSpendingPlanIterationsInput =
	MXTechnologiesEndpointInputs['spendingPlansListSpendingPlanIterations'];
export type SpendingPlansListSpendingPlanIterationsResponse =
	MXTechnologiesEndpointOutputs['spendingPlansListSpendingPlanIterations'];
export type SpendingPlansReadCurrentSpendingPlanIterationInput =
	MXTechnologiesEndpointInputs['spendingPlansReadCurrentSpendingPlanIteration'];
export type SpendingPlansReadCurrentSpendingPlanIterationResponse =
	MXTechnologiesEndpointOutputs['spendingPlansReadCurrentSpendingPlanIteration'];
export type SpendingPlansReadSpendingPlanIterationInput =
	MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanIteration'];
export type SpendingPlansReadSpendingPlanIterationResponse =
	MXTechnologiesEndpointOutputs['spendingPlansReadSpendingPlanIteration'];
export type TaggingsListTaggingsInput =
	MXTechnologiesEndpointInputs['taggingsListTaggings'];
export type TaggingsListTaggingsResponse =
	MXTechnologiesEndpointOutputs['taggingsListTaggings'];
export type TaggingsCreateTaggingInput =
	MXTechnologiesEndpointInputs['taggingsCreateTagging'];
export type TaggingsCreateTaggingResponse =
	MXTechnologiesEndpointOutputs['taggingsCreateTagging'];
export type TaggingsReadTaggingInput =
	MXTechnologiesEndpointInputs['taggingsReadTagging'];
export type TaggingsReadTaggingResponse =
	MXTechnologiesEndpointOutputs['taggingsReadTagging'];
export type TaggingsUpdateTaggingInput =
	MXTechnologiesEndpointInputs['taggingsUpdateTagging'];
export type TaggingsUpdateTaggingResponse =
	MXTechnologiesEndpointOutputs['taggingsUpdateTagging'];
export type TaggingsDeleteTaggingInput =
	MXTechnologiesEndpointInputs['taggingsDeleteTagging'];
export type TaggingsDeleteTaggingResponse =
	MXTechnologiesEndpointOutputs['taggingsDeleteTagging'];
export type TagsListTagsInput = MXTechnologiesEndpointInputs['tagsListTags'];
export type TagsListTagsResponse =
	MXTechnologiesEndpointOutputs['tagsListTags'];
export type TagsCreateTagInput = MXTechnologiesEndpointInputs['tagsCreateTag'];
export type TagsCreateTagResponse =
	MXTechnologiesEndpointOutputs['tagsCreateTag'];
export type TagsReadTagInput = MXTechnologiesEndpointInputs['tagsReadTag'];
export type TagsReadTagResponse = MXTechnologiesEndpointOutputs['tagsReadTag'];
export type TagsUpdateTagInput = MXTechnologiesEndpointInputs['tagsUpdateTag'];
export type TagsUpdateTagResponse =
	MXTechnologiesEndpointOutputs['tagsUpdateTag'];
export type TagsDeleteTagInput = MXTechnologiesEndpointInputs['tagsDeleteTag'];
export type TagsDeleteTagResponse =
	MXTechnologiesEndpointOutputs['tagsDeleteTag'];
export type TransactionsListTransactionsByTagInput =
	MXTechnologiesEndpointInputs['transactionsListTransactionsByTag'];
export type TransactionsListTransactionsByTagResponse =
	MXTechnologiesEndpointOutputs['transactionsListTransactionsByTag'];
export type TransactionRulesListTransactionRulesInput =
	MXTechnologiesEndpointInputs['transactionRulesListTransactionRules'];
export type TransactionRulesListTransactionRulesResponse =
	MXTechnologiesEndpointOutputs['transactionRulesListTransactionRules'];
export type TransactionRulesCreateTransactionRuleInput =
	MXTechnologiesEndpointInputs['transactionRulesCreateTransactionRule'];
export type TransactionRulesCreateTransactionRuleResponse =
	MXTechnologiesEndpointOutputs['transactionRulesCreateTransactionRule'];
export type TransactionRulesReadTransactionRuleInput =
	MXTechnologiesEndpointInputs['transactionRulesReadTransactionRule'];
export type TransactionRulesReadTransactionRuleResponse =
	MXTechnologiesEndpointOutputs['transactionRulesReadTransactionRule'];
export type TransactionRulesUpdateTransactionRuleInput =
	MXTechnologiesEndpointInputs['transactionRulesUpdateTransactionRule'];
export type TransactionRulesUpdateTransactionRuleResponse =
	MXTechnologiesEndpointOutputs['transactionRulesUpdateTransactionRule'];
export type TransactionRulesDeleteTransactionRuleInput =
	MXTechnologiesEndpointInputs['transactionRulesDeleteTransactionRule'];
export type TransactionRulesDeleteTransactionRuleResponse =
	MXTechnologiesEndpointOutputs['transactionRulesDeleteTransactionRule'];
export type TransactionsReadTransactionInput =
	MXTechnologiesEndpointInputs['transactionsReadTransaction'];
export type TransactionsReadTransactionResponse =
	MXTechnologiesEndpointOutputs['transactionsReadTransaction'];
export type TransactionsUpdateTransactionInput =
	MXTechnologiesEndpointInputs['transactionsUpdateTransaction'];
export type TransactionsUpdateTransactionResponse =
	MXTechnologiesEndpointOutputs['transactionsUpdateTransaction'];
export type TransactionsDeleteManualTransactionsInput =
	MXTechnologiesEndpointInputs['transactionsDeleteManualTransactions'];
export type TransactionsDeleteManualTransactionsResponse =
	MXTechnologiesEndpointOutputs['transactionsDeleteManualTransactions'];
export type TransactionsReadTransactionByAccountInput =
	MXTechnologiesEndpointInputs['transactionsReadTransactionByAccount'];
export type TransactionsReadTransactionByAccountResponse =
	MXTechnologiesEndpointOutputs['transactionsReadTransactionByAccount'];
export type TransactionsUpdateTransactionByAccountInput =
	MXTechnologiesEndpointInputs['transactionsUpdateTransactionByAccount'];
export type TransactionsUpdateTransactionByAccountResponse =
	MXTechnologiesEndpointOutputs['transactionsUpdateTransactionByAccount'];
export type WidgetsRequestWidgetURLInput =
	MXTechnologiesEndpointInputs['widgetsRequestWidgetURL'];
export type WidgetsRequestWidgetURLResponse =
	MXTechnologiesEndpointOutputs['widgetsRequestWidgetURL'];
export type BudgetsAutoGenerateBudgetsInput =
	MXTechnologiesEndpointInputs['budgetsAutoGenerateBudgets'];
export type BudgetsAutoGenerateBudgetsResponse =
	MXTechnologiesEndpointOutputs['budgetsAutoGenerateBudgets'];
export type BudgetsListAllBudgetsInput =
	MXTechnologiesEndpointInputs['budgetsListAllBudgets'];
export type BudgetsListAllBudgetsResponse =
	MXTechnologiesEndpointOutputs['budgetsListAllBudgets'];
export type BudgetsCreateBudgetInput =
	MXTechnologiesEndpointInputs['budgetsCreateBudget'];
export type BudgetsCreateBudgetResponse =
	MXTechnologiesEndpointOutputs['budgetsCreateBudget'];
export type BudgetsReadSpecificBudgetInput =
	MXTechnologiesEndpointInputs['budgetsReadSpecificBudget'];
export type BudgetsReadSpecificBudgetResponse =
	MXTechnologiesEndpointOutputs['budgetsReadSpecificBudget'];
export type BudgetsUpdateSpecificBudgetInput =
	MXTechnologiesEndpointInputs['budgetsUpdateSpecificBudget'];
export type BudgetsUpdateSpecificBudgetResponse =
	MXTechnologiesEndpointOutputs['budgetsUpdateSpecificBudget'];
export type BudgetsDeleteBudgetInput =
	MXTechnologiesEndpointInputs['budgetsDeleteBudget'];
export type BudgetsDeleteBudgetResponse =
	MXTechnologiesEndpointOutputs['budgetsDeleteBudget'];
export type GoalsListGoalsInput =
	MXTechnologiesEndpointInputs['goalsListGoals'];
export type GoalsListGoalsResponse =
	MXTechnologiesEndpointOutputs['goalsListGoals'];
export type GoalsCreateGoalInput =
	MXTechnologiesEndpointInputs['goalsCreateGoal'];
export type GoalsCreateGoalResponse =
	MXTechnologiesEndpointOutputs['goalsCreateGoal'];
export type GoalsReadGoalInput = MXTechnologiesEndpointInputs['goalsReadGoal'];
export type GoalsReadGoalResponse =
	MXTechnologiesEndpointOutputs['goalsReadGoal'];
export type GoalsUpdateGoalInput =
	MXTechnologiesEndpointInputs['goalsUpdateGoal'];
export type GoalsUpdateGoalResponse =
	MXTechnologiesEndpointOutputs['goalsUpdateGoal'];
export type GoalsDeleteGoalInput =
	MXTechnologiesEndpointInputs['goalsDeleteGoal'];
export type GoalsDeleteGoalResponse =
	MXTechnologiesEndpointOutputs['goalsDeleteGoal'];
export type GoalsRepositionGoalsInput =
	MXTechnologiesEndpointInputs['goalsRepositionGoals'];
export type GoalsRepositionGoalsResponse =
	MXTechnologiesEndpointOutputs['goalsRepositionGoals'];
export type NotificationsListNotificationsInput =
	MXTechnologiesEndpointInputs['notificationsListNotifications'];
export type NotificationsListNotificationsResponse =
	MXTechnologiesEndpointOutputs['notificationsListNotifications'];
export type NotificationsCreateNotificationInput =
	MXTechnologiesEndpointInputs['notificationsCreateNotification'];
export type NotificationsCreateNotificationResponse =
	MXTechnologiesEndpointOutputs['notificationsCreateNotification'];
export type NotificationsReadNotificationsInput =
	MXTechnologiesEndpointInputs['notificationsReadNotifications'];
export type NotificationsReadNotificationsResponse =
	MXTechnologiesEndpointOutputs['notificationsReadNotifications'];
export type TransactionsRepeatingTransactionsInput =
	MXTechnologiesEndpointInputs['transactionsRepeatingTransactions'];
export type TransactionsRepeatingTransactionsResponse =
	MXTechnologiesEndpointOutputs['transactionsRepeatingTransactions'];
export type TransactionsReadRepeatingTransactionInput =
	MXTechnologiesEndpointInputs['transactionsReadRepeatingTransaction'];
export type TransactionsReadRepeatingTransactionResponse =
	MXTechnologiesEndpointOutputs['transactionsReadRepeatingTransaction'];
export type InsightsListInsightsByTransactionInput =
	MXTechnologiesEndpointInputs['insightsListInsightsByTransaction'];
export type InsightsListInsightsByTransactionResponse =
	MXTechnologiesEndpointOutputs['insightsListInsightsByTransaction'];
export type TransactionsCreateSplitTransactionsInput =
	MXTechnologiesEndpointInputs['transactionsCreateSplitTransactions'];
export type TransactionsCreateSplitTransactionsResponse =
	MXTechnologiesEndpointOutputs['transactionsCreateSplitTransactions'];
export type TransactionsDeleteSplitTransactionsInput =
	MXTechnologiesEndpointInputs['transactionsDeleteSplitTransactions'];
export type TransactionsDeleteSplitTransactionsResponse =
	MXTechnologiesEndpointOutputs['transactionsDeleteSplitTransactions'];
export type TransactionsCreateSplitTransactionsbyAccountInput =
	MXTechnologiesEndpointInputs['transactionsCreateSplitTransactionsbyAccount'];
export type TransactionsCreateSplitTransactionsbyAccountResponse =
	MXTechnologiesEndpointOutputs['transactionsCreateSplitTransactionsbyAccount'];
export type TransactionsDeleteSplitTransactionsbyAccountInput =
	MXTechnologiesEndpointInputs['transactionsDeleteSplitTransactionsbyAccount'];
export type TransactionsDeleteSplitTransactionsbyAccountResponse =
	MXTechnologiesEndpointOutputs['transactionsDeleteSplitTransactionsbyAccount'];
export type MonthlyCashFlowProfilesReadMonthlyCashFlowProfileInput =
	MXTechnologiesEndpointInputs['monthlyCashFlowProfilesReadMonthlyCashFlowProfile'];
export type MonthlyCashFlowProfilesReadMonthlyCashFlowProfileResponse =
	MXTechnologiesEndpointOutputs['monthlyCashFlowProfilesReadMonthlyCashFlowProfile'];
export type MonthlyCashFlowProfilesUpdateMonthlyCashFlowProfileInput =
	MXTechnologiesEndpointInputs['monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'];
export type MonthlyCashFlowProfilesUpdateMonthlyCashFlowProfileResponse =
	MXTechnologiesEndpointOutputs['monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'];
export type MicrodepositsListUserMicrodepositsInput =
	MXTechnologiesEndpointInputs['microdepositsListUserMicrodeposits'];
export type MicrodepositsListUserMicrodepositsResponse =
	MXTechnologiesEndpointOutputs['microdepositsListUserMicrodeposits'];
export type MicrodepositsCreateMicrodepositInput =
	MXTechnologiesEndpointInputs['microdepositsCreateMicrodeposit'];
export type MicrodepositsCreateMicrodepositResponse =
	MXTechnologiesEndpointOutputs['microdepositsCreateMicrodeposit'];
export type MicrodepositsReadUserMicrodepositInput =
	MXTechnologiesEndpointInputs['microdepositsReadUserMicrodeposit'];
export type MicrodepositsReadUserMicrodepositResponse =
	MXTechnologiesEndpointOutputs['microdepositsReadUserMicrodeposit'];
export type MicrodepositsDeleteMicrodepositInput =
	MXTechnologiesEndpointInputs['microdepositsDeleteMicrodeposit'];
export type MicrodepositsDeleteMicrodepositResponse =
	MXTechnologiesEndpointOutputs['microdepositsDeleteMicrodeposit'];
export type MicrodepositsListUserVerificationsInput =
	MXTechnologiesEndpointInputs['microdepositsListUserVerifications'];
export type MicrodepositsListUserVerificationsResponse =
	MXTechnologiesEndpointOutputs['microdepositsListUserVerifications'];
export type RewardsListRewardsInput =
	MXTechnologiesEndpointInputs['rewardsListRewards'];
export type RewardsListRewardsResponse =
	MXTechnologiesEndpointOutputs['rewardsListRewards'];
export type RewardsAggregateRewardsInput =
	MXTechnologiesEndpointInputs['rewardsAggregateRewards'];
export type RewardsAggregateRewardsResponse =
	MXTechnologiesEndpointOutputs['rewardsAggregateRewards'];
export type RewardsReadRewardsInput =
	MXTechnologiesEndpointInputs['rewardsReadRewards'];
export type RewardsReadRewardsResponse =
	MXTechnologiesEndpointOutputs['rewardsReadRewards'];
export type RewardsCreditCardInput =
	MXTechnologiesEndpointInputs['rewardsCreditCard'];
export type RewardsCreditCardResponse =
	MXTechnologiesEndpointOutputs['rewardsCreditCard'];
export type VerifiableCredentialsGetIdentityDataInput =
	MXTechnologiesEndpointInputs['verifiableCredentialsGetIdentityData'];
export type VerifiableCredentialsGetIdentityDataResponse =
	MXTechnologiesEndpointOutputs['verifiableCredentialsGetIdentityData'];
export type VerifiableCredentialsGetAccountsDataInput =
	MXTechnologiesEndpointInputs['verifiableCredentialsGetAccountsData'];
export type VerifiableCredentialsGetAccountsDataResponse =
	MXTechnologiesEndpointOutputs['verifiableCredentialsGetAccountsData'];
export type VerifiableCredentialsGetTransactionsDataInput =
	MXTechnologiesEndpointInputs['verifiableCredentialsGetTransactionsData'];
export type VerifiableCredentialsGetTransactionsDataResponse =
	MXTechnologiesEndpointOutputs['verifiableCredentialsGetTransactionsData'];
export type MicrodepositsVerifyMicrodepositInput =
	MXTechnologiesEndpointInputs['microdepositsVerifyMicrodeposit'];
export type MicrodepositsVerifyMicrodepositResponse =
	MXTechnologiesEndpointOutputs['microdepositsVerifyMicrodeposit'];
