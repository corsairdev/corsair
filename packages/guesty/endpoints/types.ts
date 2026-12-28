import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. What could lead to another route is refused, encoded or not,
// and encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) &&
		!/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// Below, z.json() and open records stand where the reference gives no fixed shape,
// or where the keys are the customer's own.
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
const address = z
	.string()
	.refine((v) => !v.includes('***'), 'Send the real address');
// Dates in order, a change to make, and no price or minimum stay beside its reset.
const sound = (v: {
	startDate: string;
	endDate: string;
	price?: number;
	isBasePrice?: boolean;
	minNights?: number;
	isBaseMinNights?: boolean;
}) =>
	Date.parse(v.startDate) <= Date.parse(v.endDate) &&
	!(v.isBasePrice && v.price !== undefined) &&
	!(v.isBaseMinNights && v.minNights !== undefined) &&
	Object.entries(v).some(
		([name, value]) =>
			value !== undefined &&
			!['listingId', 'startDate', 'endDate', 'useChildValues'].includes(name),
	);
const soundText =
	'Give the dates in order and at least one change, without a price or minimum stay next to its own reset';
const outFetchRequest = z.looseObject({
	fetchAllListings: z.boolean().nullish(),
	externalListingIds: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	finishedTime: z.string().nullish(),
});
const outMigration = z.looseObject({
	status: z.string().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	finishedTime: z.string().nullish(),
	steps: z.array(z.json()).nullish(),
	discrepancyStepExecuted: z.boolean().nullish(),
	discrepancyResolution: z.string().nullish(),
	listingQuantityDiscrepancyStepExecuted: z.boolean().nullish(),
	error: z
		.looseObject({
			at: z.string().nullish(),
			code: z.string().nullish(),
			message: z.string().nullish(),
			raw: z.json().nullish(),
		})
		.nullish(),
	notes: z.string().nullish(),
	isRollingBack: z.boolean().nullish(),
});
const outIntegration = z.looseObject({
	_id: reference.nullish(),
	airbnb2: z
		.looseObject({
			forwardEmails: z
				.looseObject({
					all: z.boolean().nullish(),
					emails: z.array(z.string()).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			ignored: z
				.looseObject({
					reservations: z.array(z.json()).nullish(),
					listings: z.array(z.json()).nullish(),
				})
				.nullish(),
			emailsFromSupport: z.array(z.json()).nullish(),
		})
		.nullish(),
	forwardEmails: z
		.looseObject({
			all: z.boolean().nullish(),
			emails: z.array(z.string()).nullish(),
		})
		.nullish(),
	active: z.boolean().nullish(),
	platform: z.string().nullish(),
	listings: z.array(z.json()).nullish(),
	complexes: z.array(z.json()).nullish(),
	nickname: z.string().nullish(),
	channelId: reference.nullish(),
	activatedAt: z.string().nullish(),
	disconnectedAt: z.string().nullish(),
	proxyEmail: z.string().nullish(),
	incomingEmail: z.string().nullish(),
	externalAccountId: reference.nullish(),
	id: reference.nullish(),
	companyName: z.string().nullish(),
	fetchRequests: z.array(outFetchRequest).nullish(),
	status: z.string().nullish(),
	migration: outMigration.nullish(),
	userId: reference.nullish(),
	accountId: reference.nullish(),
	tripAdvisor: z.json().nullish(),
	homeaway2: z.json().nullish(),
	bookingCom: z.looseObject({ legalEntityId: reference.nullish() }).nullish(),
	createdAt: z.string().nullish(),
	missingStep: z.string().nullish(),
	steps: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				status: z.string().nullish(),
				createTime: z.string().nullish(),
				updateTime: z.string().nullish(),
			}),
		)
		.nullish(),
	threadIdsMigrated: z.boolean().nullish(),
	isDeleted: z.boolean().nullish(),
	deletedAt: z.string().nullish(),
});
const outView = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	title: z.string().nullish(),
	filters: z
		.array(
			z.looseObject({
				field: z.string().nullish(),
				operator: z.string().nullish(),
				value: z.string().nullish(),
				context: z.string().nullish(),
			}),
		)
		.nullish(),
	fields: z.string().nullish(),
	sort: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	scheduledEmails: z
		.array(
			z.looseObject({
				days: z.array(numeric).nullish(),
				recipient: z.string().nullish(),
				hour: numeric.nullish(),
			}),
		)
		.nullish(),
	shares: z.array(z.looseObject({ contactId: reference.nullish() })).nullish(),
});
const outChannelConfiguration = z.looseObject({
	channel: z.string().nullish(),
	type: z.string().nullish(),
	isEnabled: z.boolean().nullish(),
	isPercentage: z.boolean().nullish(),
	targetFee: z.string().nullish(),
	multiplier: z.string().nullish(),
	value: numeric.nullish(),
	minAmount: numeric.nullish(),
	maxAmount: numeric.nullish(),
	isMinMaxEnabled: z.boolean().nullish(),
	isBundled: z.boolean().nullish(),
	isOverrideConditions: z.boolean().nullish(),
	conditions: z
		.array(
			z.union([
				z.looseObject({
					type: z.string().nullish(),
					value: z.array(z.string()).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					isRecurring: z.boolean().nullish(),
					value: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
					overrides: z.looseObject({ value: numeric.nullish() }).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					value: z
						.array(
							z.looseObject({ from: numeric.nullish(), to: numeric.nullish() }),
						)
						.nullish(),
					overrides: z.looseObject({ value: numeric.nullish() }).nullish(),
				}),
			]),
		)
		.nullish(),
});
const outSourcesConfiguration = z.looseObject({
	_id: reference.nullish(),
	sources: z.array(z.string()).nullish(),
	isEnabled: z.boolean().nullish(),
	isPercentage: z.boolean().nullish(),
	targetFee: z.string().nullish(),
	multiplier: z.string().nullish(),
	value: numeric.nullish(),
	minAmount: numeric.nullish(),
	maxAmount: numeric.nullish(),
	isMinMaxEnabled: z.boolean().nullish(),
	isBundled: z.boolean().nullish(),
	isOverrideConditions: z.boolean().nullish(),
	conditions: z
		.array(
			z.union([
				z.looseObject({
					type: z.string().nullish(),
					value: z.array(z.string()).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					isRecurring: z.boolean().nullish(),
					value: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
					overrides: z.looseObject({ value: numeric.nullish() }).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					value: z
						.array(
							z.looseObject({ from: numeric.nullish(), to: numeric.nullish() }),
						)
						.nullish(),
					overrides: z.looseObject({ value: numeric.nullish() }).nullish(),
				}),
			]),
		)
		.nullish(),
});
const outAccount = z.looseObject({
	listingId: reference.nullish(),
	targetFee: z.string().nullish(),
	multiplier: z.string().nullish(),
	minAmount: numeric.nullish(),
	maxAmount: numeric.nullish(),
	isMinMaxEnabled: z.boolean().nullish(),
	isSyncToSupportedChannelsEnabled: z.boolean().nullish(),
	isDeducted: z.boolean().nullish(),
	isBundled: z.boolean().nullish(),
	isUpsell: z.boolean().nullish(),
	channelConfigurations: z.array(outChannelConfiguration).nullish(),
	sourcesConfigurations: z.array(outSourcesConfiguration).nullish(),
	deductedConfiguration: z
		.looseObject({
			isApplyToAll: z.boolean().nullish(),
			sources: z.array(z.string()).nullish(),
			channels: z.array(z.string()).nullish(),
		})
		.nullish(),
	conditions: z
		.array(
			z.union([
				z.looseObject({
					type: z.string().nullish(),
					value: z.array(z.string()).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					isRecurring: z.boolean().nullish(),
					value: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
					overrides: z.looseObject({ value: numeric.nullish() }).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					value: z
						.array(
							z.looseObject({ from: numeric.nullish(), to: numeric.nullish() }),
						)
						.nullish(),
					overrides: z.looseObject({ value: numeric.nullish() }).nullish(),
				}),
			]),
		)
		.nullish(),
	upsell: z
		.looseObject({
			description: z.string().nullish(),
			images: z
				.array(
					z.looseObject({
						url: z.string().nullish(),
						fileName: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	value: numeric.nullish(),
	isPercentage: z.boolean().nullish(),
	_id: reference.nullish(),
	accountId: reference.nullish(),
});
const inChannelConfiguration = z.strictObject({
	channel: z
		.string()
		.describe('Channel / platform this pricing override applies to.'),
	type: z
		.string()
		.optional()
		.describe('Optional channel-specific fee type override.'),
	isEnabled: z
		.boolean()
		.optional()
		.describe('When false, this channel override is ignored.'),
	isPercentage: z
		.boolean()
		.optional()
		.describe(
			'When true, `value` is a percent of `targetFee`; when false, `value` is a fixed amount.',
		),
	targetFee: z
		.enum(['PAYOUT', 'CLEANING_FEE', 'ACCOMMODATION_FARE', 'TOTAL_PAYOUT'])
		.optional()
		.describe(
			'Fee that `value` is a percentage of. Required when `isPercentage` is true; not allowed when it is false.',
		),
	multiplier: z
		.enum([
			'PER_NIGHT',
			'PER_GUEST',
			'PER_GUEST_PER_NIGHT',
			'PER_STAY',
			'PER_PET_PER_STAY',
			'PER_PET_PER_NIGHT',
		])
		.optional()
		.describe(
			'How a fixed channel amount is multiplied across the stay. Required when `isPercentage` is false; not allowed when it is true.',
		),
	value: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Fixed amount (when `isPercentage` is false). Listing-level fees use the listing currency; PAC / account-level fees use the account currency.',
		),
	minAmount: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
		),
	maxAmount: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
		),
	isMinMaxEnabled: z
		.boolean()
		.optional()
		.describe(
			'[Beta] Whether `minAmount` / `maxAmount` apply. Absent = `false` (limits are stored but not applied). On a channel or source row an absent value follows the fee root. When `true`, at least one of `minAmount` / `maxAmount` is required.',
		),
	isBundled: z
		.boolean()
		.optional()
		.describe(
			'When true, this channel fee is bundled into the channel accommodation price.',
		),
	isOverrideConditions: z
		.boolean()
		.optional()
		.describe(
			'When true, `conditions` on this row replace the fee-level conditions for this channel.',
		),
	conditions: z
		.array(
			z.union([
				z.strictObject({
					type: z
						.enum(['feeTypesExclusion'])
						.optional()
						.describe('Condition type.'),
					value: z
						.array(
							z.enum([
								'ACTIVITIES',
								'ADDITIONAL_BED',
								'ADDITIONAL_CHARGE',
								'AIR_CONDITIONING',
								'BABY_BED',
								'BEVERAGE',
								'BOOKING_FEE',
								'BREAKFAST',
								'BUSINESS_CENTER',
								'CAR_RENTAL',
								'CHEF',
								'CLEANING',
								'CLUB_CARD',
								'COMMISSION_CHARGE',
								'COMMUNITY',
								'CONCIERGE',
								'CREDIT_CARD_PROCESSING_FEE',
								'DAMAGE_CHARGE',
								'DAMAGE_WAIVER',
								'DEPOSIT',
								'DIRECT_SERVICE',
								'DOCK_FEE',
								'EARLY_CHECK_IN',
								'EARLY_CHECKOUT',
								'ELECTRICITY',
								'EQUIPMENT_RENTAL',
								'FLIGHTS',
								'FOOD',
								'GIFT_BASKET',
								'GOLF_CART_RENTAL',
								'GUEST_SERVICE',
								'GUESTY_BASIC_TRAVEL_COVERAGE',
								'GUESTY_EXTENDED_TRAVEL_COVERAGE',
								'GUESTY_SHIELD',
								'HEATING',
								'HOMEOWNERS_ASSOCIATION',
								'HOT_TUB',
								'HOUSEKEEPING',
								'INSURANCE',
								'PROPERTY_INSURANCE',
								'INTERNET',
								'LATE_CHECK_IN',
								'LATE_CHECKOUT',
								'LAUNDRY',
								'LINENS',
								'MANAGEMENT',
								'MEAL',
								'MEET_AND_GREET',
								'MINIBAR',
								'MISCELLANEOUS',
								'OIL',
								'PARKING',
								'PAYMENT_FEE',
								'PET',
								'POOL',
								'POOL_HEATING',
								'RESERVATION_FEE',
								'RESORT',
								'SERVICE',
								'SHIPPING',
								'SPA',
								'TOILETRIES',
								'TOTAL_PAYOUT_BASED',
								'TOUR',
								'TOWELS',
								'TRANSFER',
								'TRANSPORTATION',
								'UTILITY_FEE',
								'VALET',
								'VIP_SERVICES',
								'WATER',
								'WELLNESS',
								'WIFI',
								'WOOD',
							]),
						)
						.optional()
						.describe(
							'Additional fee types to check on the reservation. The fee is applied only when none of these types are already present as additional-fee invoice items.',
						),
				}),
				z.strictObject({
					type: z.enum(['dateRange']).describe('Condition type.'),
					isRecurring: z
						.boolean()
						.describe(
							'When true, date ranges repeat annually for each reservation year between check-in and check-out. When false, `from` and `to` are fixed calendar boundaries.',
						),
					value: z
						.array(
							z.strictObject({
								from: day.describe('Range start date in YYYY-MM-DD format.'),
								to: day.describe(
									'Range end date in YYYY-MM-DD format (inclusive).',
								),
							}),
						)
						.describe(
							'One or more calendar ranges (maximum 10 per condition). Ranges within the same condition and across all `dateRange` conditions must not overlap.',
						),
					overrides: z
						.strictObject({
							value: z
								.number()
								.min(0)
								.describe(
									'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
								),
						})
						.describe(
							'Fee value applied to each reservation night inside a matching range.',
						),
				}),
				z.strictObject({
					type: z.enum(['lengthOfStay']).describe('Condition type.'),
					value: z
						.array(
							z.strictObject({
								from: z
									.number()
									.int()
									.min(1)
									.describe(
										'Minimum reservation length of stay in nights, inclusive.',
									),
								to: z
									.number()
									.int()
									.min(1)
									.describe(
										'Maximum reservation length of stay in nights, inclusive. Must be greater than or equal to `from`.',
									),
							}),
						)
						.describe(
							'One or more stay-length ranges in nights (inclusive). LOS ranges within the same condition and across all `lengthOfStay` conditions must not overlap.',
						),
					overrides: z
						.strictObject({
							value: z
								.number()
								.min(0)
								.describe(
									'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
								),
						})
						.describe(
							'Default fee value when the reservation length of stay matches a configured range, and as the fallback for nights not covered by `dateRange` overrides.',
						),
				}),
			]),
		)
		.optional()
		.describe(
			'Optional rules that control when an additional fee is applied and what value is charged. Each array item must use exactly one condition type (`dateRange`, `lengthOfStay`, or `feeTypesExclusion`).',
		),
});
const inSourcesConfiguration = z.strictObject({
	_id: identifier
		.optional()
		.describe('Existing source-configuration row ID when updating.'),
	sources: z
		.array(z.string())
		.describe('Booking sources this pricing override applies to.'),
	isEnabled: z
		.boolean()
		.optional()
		.describe('When false, this source override is ignored.'),
	isPercentage: z
		.boolean()
		.optional()
		.describe(
			'When true, `value` is a percent of `targetFee`; when false, `value` is a fixed amount.',
		),
	targetFee: z
		.enum(['PAYOUT', 'CLEANING_FEE', 'ACCOMMODATION_FARE', 'TOTAL_PAYOUT'])
		.optional()
		.describe(
			'Fee that `value` is a percentage of. Required when `isPercentage` is true; not allowed when it is false.',
		),
	multiplier: z
		.enum([
			'PER_NIGHT',
			'PER_GUEST',
			'PER_GUEST_PER_NIGHT',
			'PER_STAY',
			'PER_PET_PER_STAY',
			'PER_PET_PER_NIGHT',
		])
		.optional()
		.describe(
			'How a fixed source amount is multiplied across the stay. Required when `isPercentage` is false; not allowed when it is true.',
		),
	value: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Fixed amount (when `isPercentage` is false). Listing-level fees use the listing currency; PAC / account-level fees use the account currency.',
		),
	minAmount: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
		),
	maxAmount: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
		),
	isMinMaxEnabled: z
		.boolean()
		.optional()
		.describe(
			'[Beta] Whether `minAmount` / `maxAmount` apply. Absent = `false` (limits are stored but not applied). On a channel or source row an absent value follows the fee root. When `true`, at least one of `minAmount` / `maxAmount` is required.',
		),
	isBundled: z
		.boolean()
		.optional()
		.describe(
			'When true, this source fee is bundled into the accommodation price for these sources.',
		),
	isOverrideConditions: z
		.boolean()
		.optional()
		.describe(
			'When true, `conditions` on this row replace the fee-level conditions for these sources.',
		),
	conditions: z
		.array(
			z.union([
				z.strictObject({
					type: z
						.enum(['feeTypesExclusion'])
						.optional()
						.describe('Condition type.'),
					value: z
						.array(
							z.enum([
								'ACTIVITIES',
								'ADDITIONAL_BED',
								'ADDITIONAL_CHARGE',
								'AIR_CONDITIONING',
								'BABY_BED',
								'BEVERAGE',
								'BOOKING_FEE',
								'BREAKFAST',
								'BUSINESS_CENTER',
								'CAR_RENTAL',
								'CHEF',
								'CLEANING',
								'CLUB_CARD',
								'COMMISSION_CHARGE',
								'COMMUNITY',
								'CONCIERGE',
								'CREDIT_CARD_PROCESSING_FEE',
								'DAMAGE_CHARGE',
								'DAMAGE_WAIVER',
								'DEPOSIT',
								'DIRECT_SERVICE',
								'DOCK_FEE',
								'EARLY_CHECK_IN',
								'EARLY_CHECKOUT',
								'ELECTRICITY',
								'EQUIPMENT_RENTAL',
								'FLIGHTS',
								'FOOD',
								'GIFT_BASKET',
								'GOLF_CART_RENTAL',
								'GUEST_SERVICE',
								'GUESTY_BASIC_TRAVEL_COVERAGE',
								'GUESTY_EXTENDED_TRAVEL_COVERAGE',
								'GUESTY_SHIELD',
								'HEATING',
								'HOMEOWNERS_ASSOCIATION',
								'HOT_TUB',
								'HOUSEKEEPING',
								'INSURANCE',
								'PROPERTY_INSURANCE',
								'INTERNET',
								'LATE_CHECK_IN',
								'LATE_CHECKOUT',
								'LAUNDRY',
								'LINENS',
								'MANAGEMENT',
								'MEAL',
								'MEET_AND_GREET',
								'MINIBAR',
								'MISCELLANEOUS',
								'OIL',
								'PARKING',
								'PAYMENT_FEE',
								'PET',
								'POOL',
								'POOL_HEATING',
								'RESERVATION_FEE',
								'RESORT',
								'SERVICE',
								'SHIPPING',
								'SPA',
								'TOILETRIES',
								'TOTAL_PAYOUT_BASED',
								'TOUR',
								'TOWELS',
								'TRANSFER',
								'TRANSPORTATION',
								'UTILITY_FEE',
								'VALET',
								'VIP_SERVICES',
								'WATER',
								'WELLNESS',
								'WIFI',
								'WOOD',
							]),
						)
						.optional()
						.describe(
							'Additional fee types to check on the reservation. The fee is applied only when none of these types are already present as additional-fee invoice items.',
						),
				}),
				z.strictObject({
					type: z.enum(['dateRange']).describe('Condition type.'),
					isRecurring: z
						.boolean()
						.describe(
							'When true, date ranges repeat annually for each reservation year between check-in and check-out. When false, `from` and `to` are fixed calendar boundaries.',
						),
					value: z
						.array(
							z.strictObject({
								from: day.describe('Range start date in YYYY-MM-DD format.'),
								to: day.describe(
									'Range end date in YYYY-MM-DD format (inclusive).',
								),
							}),
						)
						.describe(
							'One or more calendar ranges (maximum 10 per condition). Ranges within the same condition and across all `dateRange` conditions must not overlap.',
						),
					overrides: z
						.strictObject({
							value: z
								.number()
								.min(0)
								.describe(
									'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
								),
						})
						.describe(
							'Fee value applied to each reservation night inside a matching range.',
						),
				}),
				z.strictObject({
					type: z.enum(['lengthOfStay']).describe('Condition type.'),
					value: z
						.array(
							z.strictObject({
								from: z
									.number()
									.int()
									.min(1)
									.describe(
										'Minimum reservation length of stay in nights, inclusive.',
									),
								to: z
									.number()
									.int()
									.min(1)
									.describe(
										'Maximum reservation length of stay in nights, inclusive. Must be greater than or equal to `from`.',
									),
							}),
						)
						.describe(
							'One or more stay-length ranges in nights (inclusive). LOS ranges within the same condition and across all `lengthOfStay` conditions must not overlap.',
						),
					overrides: z
						.strictObject({
							value: z
								.number()
								.min(0)
								.describe(
									'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
								),
						})
						.describe(
							'Default fee value when the reservation length of stay matches a configured range, and as the fallback for nights not covered by `dateRange` overrides.',
						),
				}),
			]),
		)
		.optional()
		.describe(
			'Optional rules that control when an additional fee is applied and what value is charged. Each array item must use exactly one condition type (`dateRange`, `lengthOfStay`, or `feeTypesExclusion`).',
		),
});
const outAddres2 = z.looseObject({
	full: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	location: z
		.looseObject({ lat: numeric.nullish(), lng: numeric.nullish() })
		.nullish(),
	state: z.string().nullish(),
	street: z.string().nullish(),
	zipcode: z.union([z.string(), z.number()]).nullish(),
	apartment: z.string().nullish(),
	county: z.string().nullish(),
	floor: z.string().nullish(),
	unitNumber: z.string().nullish(),
	neighborhood: z.string().nullish(),
	searchable: z.string().nullish(),
	buildingName: z.string().nullish(),
});
const outAddres = z.looseObject({
	full: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	location: z
		.looseObject({ lat: numeric.nullish(), lng: numeric.nullish() })
		.nullish(),
	state: z.string().nullish(),
	street: z.string().nullish(),
	zipcode: z.union([z.string(), z.number()]).nullish(),
});
const inAddres3 = z.strictObject({
	full: z.string().optional(),
	apartment: z.string().optional(),
	city: z.string().optional(),
	country: z.string().optional(),
	county: z.string().optional(),
	floor: z.string().optional(),
	unitNumber: z.string().optional(),
	location: z.strictObject({
		lat: z.number().optional(),
		lng: z.number().optional(),
	}),
	neighborhood: z.string().optional(),
	searchable: z.string().optional(),
	state: z.string().optional(),
	street: z.string().optional(),
	zipcode: z.string().optional(),
	buildingName: z.string().optional(),
});
const outId3 = z.looseObject({
	_id: reference.nullish(),
	internalListingId: reference.nullish(),
	externalListingId: reference.nullish(),
	integrationId: reference.nullish(),
	airbnbData: z
		.array(z.union([z.string(), z.record(z.string(), z.json())]))
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outId = z.looseObject({
	date: z.string().nullish(),
	listingId: reference.nullish(),
	currency: z.string().nullish(),
	price: numeric.nullish(),
	isBasePrice: z.boolean().nullish(),
	minNights: numeric.nullish(),
	isBaseMinNights: z.boolean().nullish(),
	status: z.string().nullish(),
	allotment: numeric.nullish(),
	blocks: z.json().nullish(),
	blockRefs: z
		.array(z.union([z.string(), z.record(z.string(), z.json())]))
		.nullish(),
	reservationId: reference.nullish(),
	reservation: z.json().nullish(),
	cta: z.boolean().nullish(),
	ctd: z.boolean().nullish(),
});
const outExportedCalendar = z.looseObject({
	id: reference.nullish(),
	listingId: reference.nullish(),
	accountId: reference.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	url: z.string().nullish(),
	lastSyncedAt: z.string().nullish(),
	adjustmentValueStart: numeric.nullish(),
	adjustmentValueEnd: numeric.nullish(),
});
const outImportedCalendar = z.looseObject({
	id: reference.nullish(),
	listingId: reference.nullish(),
	accountId: reference.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	status: z.string().nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	lastSyncedAt: z.string().nullish(),
	adjustmentValueStart: numeric.nullish(),
	adjustmentValueEnd: numeric.nullish(),
});
const outAccount2 = z.looseObject({
	_id: reference.nullish(),
	commission: z
		.looseObject({
			value: numeric.nullish(),
			of: z.array(z.string()).nullish(),
		})
		.nullish(),
	tax: numeric.nullish(),
	source: z.string().nullish(),
	channel: z.string().nullish(),
	isPreDeduct: z.boolean().nullish(),
	levelEntityType: z.string().nullish(),
});
const inChannelCommissionsV2 = z.strictObject({
	unitTypeId: identifier
		.optional()
		.describe(
			'Listing / unit type ID. Omit for an account-level entry; provide to create or update a listing-level entry. Must be a unit type (parent listing), not a sub-unit.',
		),
	commission: z
		.strictObject({
			value: z.number().min(0).describe('Commission percentage (0–100)'),
			of: z
				.array(z.string())
				.describe(
					'Which charges the commission applies to. Use these API enum values (for example `ACCOMMODATION_FARE`, `CLEANING_FEE`, `PAYOUT`) — not the Valid Enumerations guide’s legacy names `fareAccommodation` / `fareCleaning`. Allowed values: PAYOUT, ACCOMMODATION_FARE, CLEANING_FEE, CANCELLATION_FEE, ACTIVITIES, ADDITIONAL_BED, ADDITIONAL_CHARGE, AIR_CONDITIONING, BABY_BED, BEVERAGE, BOOKING_FEE, BREAKFAST, BUSINESS_CENTER, CAR_RENTAL, CHEF, CLEANING, CLUB_CARD, COMMISSION_CHARGE, COMMUNITY, CONCIERGE, CREDIT_CARD_PROCESSING_FEE, DAMAGE_CHARGE, DAMAGE_WAIVER, DEPOSIT, DIRECT_SERVICE, DOCK_FEE, EARLY_CHECK_IN, EARLY_CHECKOUT, ELECTRICITY, EQUIPMENT_RENTAL, FLIGHTS, FOOD, GIFT_BASKET, GOLF_CART_RENTAL, GUEST_SERVICE, GUESTY_BASIC_TRAVEL_COVERAGE, GUESTY_EXTENDED_TRAVEL_COVERAGE, GUESTY_SHIELD, HEATING, HOMEOWNERS_ASSOCIATION, HOT_TUB, HOUSEKEEPING, INSURANCE, PROPERTY_INSURANCE, INTERNET, LATE_CHECK_IN, LATE_CHECKOUT, LAUNDRY, LINENS, MANAGEMENT, MEAL, MEET_AND_GREET, MINIBAR, MISCELLANEOUS, OIL, PARKING, PAYMENT_FEE, PET, POOL, POOL_HEATING, RESERVATION_FEE, RESORT, SERVICE, SHIPPING, SPA, TOILETRIES, TOTAL_PAYOUT_BASED, TOUR, TOWELS, TRANSFER, TRANSPORTATION, UTILITY_FEE, VALET, VIP_SERVICES, WATER, WELLNESS, WIFI, WOOD, LOCAL_TAX, CITY_TAX, VAT, GOODS_AND_SERVICES_TAX, TOURISM_TAX, OTHER, STATE_TAX, COUNTY_TAX, OCCUPANCY_TAX, TRANSIENT_OCCUPANCY_TAX, HOME_SHARING_TAX, HARMONIZED_SALES_TAX, MINIMUM_ALTERNATE_TAX. The guide’s “Applies to” column is a product overview and may list fewer or differently named charges.',
				),
		})
		.optional()
		.describe(
			'Commission percentage (`value`) and which charges it applies to (`of`). On create, omit to save the entry without a commission. On update, omit to remove the existing commission from this entry.',
		),
	tax: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Tax percentage on the channel commission (0–100). On create, omit to save the entry without tax. On update, omit to remove the existing tax from this entry.',
		),
	channel: z
		.string()
		.describe(
			'Booking channel name (for example `bookingCom`, `airbnb2`, `homeaway2`, or `manual`). Must form a valid pair with `source`: either `manual` (always allowed), or an **active** pair from the channel-commission configurations catalog.',
		),
	source: z
		.string()
		.describe(
			'Booking source within the channel. Often the same as `channel` for direct channels; can differ for channel managers (for example channel `rentalsUnited` with source `homeAway`). Must form a valid pair with `channel` (see `channel` for the catalog rule).',
		),
	isPreDeduct: z
		.boolean()
		.optional()
		.describe(
			'When `true`, Guesty automatically deducts the channel commission from the host payout for reservations from this source (adds a negative host channel fee on the folio). Defaults to `false` when omitted.',
		),
});
const outChannelCommissionsV22 = z.looseObject({
	_id: reference.nullish(),
	commission: z
		.looseObject({
			value: numeric.nullish(),
			of: z.array(z.string()).nullish(),
		})
		.nullish(),
	tax: numeric.nullish(),
	source: z.string().nullish(),
	channel: z.string().nullish(),
	isPreDeduct: z.boolean().nullish(),
});
const inAccount3 = z.strictObject({
	commission: z
		.strictObject({
			value: z.number().min(0).describe('Commission percentage (0–100)'),
			of: z
				.array(z.string())
				.describe(
					'Which charges the commission applies to. Use these API enum values (for example `ACCOMMODATION_FARE`, `CLEANING_FEE`, `PAYOUT`) — not the Valid Enumerations guide’s legacy names `fareAccommodation` / `fareCleaning`. Allowed values: PAYOUT, ACCOMMODATION_FARE, CLEANING_FEE, CANCELLATION_FEE, ACTIVITIES, ADDITIONAL_BED, ADDITIONAL_CHARGE, AIR_CONDITIONING, BABY_BED, BEVERAGE, BOOKING_FEE, BREAKFAST, BUSINESS_CENTER, CAR_RENTAL, CHEF, CLEANING, CLUB_CARD, COMMISSION_CHARGE, COMMUNITY, CONCIERGE, CREDIT_CARD_PROCESSING_FEE, DAMAGE_CHARGE, DAMAGE_WAIVER, DEPOSIT, DIRECT_SERVICE, DOCK_FEE, EARLY_CHECK_IN, EARLY_CHECKOUT, ELECTRICITY, EQUIPMENT_RENTAL, FLIGHTS, FOOD, GIFT_BASKET, GOLF_CART_RENTAL, GUEST_SERVICE, GUESTY_BASIC_TRAVEL_COVERAGE, GUESTY_EXTENDED_TRAVEL_COVERAGE, GUESTY_SHIELD, HEATING, HOMEOWNERS_ASSOCIATION, HOT_TUB, HOUSEKEEPING, INSURANCE, PROPERTY_INSURANCE, INTERNET, LATE_CHECK_IN, LATE_CHECKOUT, LAUNDRY, LINENS, MANAGEMENT, MEAL, MEET_AND_GREET, MINIBAR, MISCELLANEOUS, OIL, PARKING, PAYMENT_FEE, PET, POOL, POOL_HEATING, RESERVATION_FEE, RESORT, SERVICE, SHIPPING, SPA, TOILETRIES, TOTAL_PAYOUT_BASED, TOUR, TOWELS, TRANSFER, TRANSPORTATION, UTILITY_FEE, VALET, VIP_SERVICES, WATER, WELLNESS, WIFI, WOOD, LOCAL_TAX, CITY_TAX, VAT, GOODS_AND_SERVICES_TAX, TOURISM_TAX, OTHER, STATE_TAX, COUNTY_TAX, OCCUPANCY_TAX, TRANSIENT_OCCUPANCY_TAX, HOME_SHARING_TAX, HARMONIZED_SALES_TAX, MINIMUM_ALTERNATE_TAX. The guide’s “Applies to” column is a product overview and may list fewer or differently named charges.',
				),
		})
		.optional()
		.describe(
			'Commission percentage (`value`) and which charges it applies to (`of`). Omit to save the entry without a commission.',
		),
	tax: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Tax percentage on the channel commission (0–100). Omit to save the entry without tax (same optional behavior as POST/PATCH create and update).',
		),
	channel: z
		.string()
		.describe(
			'Booking channel name (for example `bookingCom`, `airbnb2`, `homeaway2`, or `manual`). Must form a valid pair with `source`: either `manual` (always allowed), or an **active** pair from the channel-commission configurations catalog.',
		),
	source: z
		.string()
		.describe(
			'Booking source within the channel. Often the same as `channel` for direct channels; can differ for channel managers (for example channel `rentalsUnited` with source `homeAway`). Must form a valid pair with `channel` (see `channel` for the catalog rule).',
		),
	isPreDeduct: z
		.boolean()
		.optional()
		.describe(
			'When `true`, Guesty automatically deducts the channel commission from the host payout for reservations from this source (adds a negative host channel fee on the folio). Defaults to `false` when omitted.',
		),
});
const outChannel = z.looseObject({
	commission: z
		.looseObject({
			value: numeric.nullish(),
			of: z.array(z.string()).nullish(),
		})
		.nullish(),
	tax: numeric.nullish(),
	channel: z.string().nullish(),
	source: z.string().nullish(),
	isPreDeduct: z.boolean().nullish(),
	_id: reference.nullish(),
});
const outContact2 = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	fullName: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	nickname: z.string().nullish(),
	title: z.string().nullish(),
	company: z.string().nullish(),
	picture: z
		.looseObject({
			thumbnail: z.string().nullish(),
			regular: z.string().nullish(),
			large: z.string().nullish(),
		})
		.nullish(),
	emails: z.array(z.string()).nullish(),
	phones: z.array(z.string()).nullish(),
	preferredContactMethod: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	notes: z.string().nullish(),
});
const inContact = z.strictObject({
	firstName: z.string().optional().describe('First name of the contact'),
	lastName: z.string().optional().describe('Last name of the contact'),
	nickname: z.string().optional().describe('Nickname of the contact'),
	title: z
		.string()
		.optional()
		.describe('Title of the contact (e.g. Dr., Mr., Mrs.)'),
	company: z.string().optional().describe('Company name'),
	picture: z
		.strictObject({
			thumbnail: z.string().optional().describe('Thumbnail URL of the picture'),
			regular: z
				.string()
				.optional()
				.describe('Regular size URL of the picture'),
			large: z.string().optional().describe('Large size URL of the picture'),
		})
		.optional()
		.describe('Contact pictures'),
	emails: z.array(z.string()).optional().describe('List of email addresses'),
	phones: z.array(z.string()).optional().describe('List of phone numbers'),
	preferredContactMethod: z
		.string()
		.optional()
		.describe('Preferred contact method'),
	email: z.string().optional().describe('Primary email address'),
	phone: z.string().optional().describe('Primary phone number'),
	notes: z.string().optional().describe('Additional notes about the contact'),
});
const outListing = z.looseObject({
	tags: z.array(z.string()).nullish(),
	active: z.boolean().nullish(),
	_id: reference.nullish(),
	picture: z
		.looseObject({ _id: reference.nullish(), thumbnail: z.string().nullish() })
		.nullish(),
	address: z
		.looseObject({
			full: z.string().nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
		})
		.nullish(),
	nickname: z.string().nullish(),
	title: z.string().nullish(),
	customFields: z.array(z.json()).nullish(),
});
const outReservation = z.looseObject({
	_id: reference.nullish(),
	status: z.string().nullish(),
	checkIn: z.string().nullish(),
	checkOut: z.string().nullish(),
	customFields: z.array(z.json()).nullish(),
	listing: outListing.nullish(),
	confirmationCode: z.string().nullish(),
});
const outData5 = z.looseObject({
	_id: reference.nullish(),
	assignee: z.looseObject({ _id: reference.nullish() }).nullish(),
	priority: numeric.nullish(),
	meta: z
		.looseObject({
			reservations: z.array(outReservation).nullish(),
			guest: z
				.looseObject({
					_id: reference.nullish(),
					email: z.string().nullish(),
					isReturning: z.boolean().nullish(),
					fullName: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	accountId: reference.nullish(),
	createdAt: z.string().nullish(),
	state: z
		.looseObject({ read: z.boolean().nullish(), status: z.string().nullish() })
		.nullish(),
});
const outModule = z.looseObject({
	to: z.array(z.json()).nullish(),
	cc: z.array(z.json()).nullish(),
	bcc: z.array(z.json()).nullish(),
	templateValues: z.array(z.json()).nullish(),
	type: z.string().nullish(),
});
const outPost = z.looseObject({
	module: outModule.nullish(),
	from: z
		.looseObject({ type: z.string().nullish(), fullName: z.string().nullish() })
		.nullish(),
	isFromMigration: z.boolean().nullish(),
	_id: reference.nullish(),
	body: z.string().nullish(),
	attachments: z.array(z.json()).nullish(),
	conversationId: reference.nullish(),
	createdAt: z.string().nullish(),
	__v: numeric.nullish(),
	sentBy: z.string().nullish(),
});
const inCreatePost = z.strictObject({
	module: z.strictObject({
		type: z
			.enum(['sms', 'email', 'note', 'log', 'whatsapp', 'airbnb2', 'platform'])
			.describe(
				'`sms`, `email`, `note`, `log`, `whatsapp`, `airbnb2`, `platform`',
			),
		to: z.union([z.array(z.json()), z.string()]).optional(),
		cc: z.union([z.array(z.json()), z.string()]).optional(),
		bcc: z.union([z.array(z.json()), z.string()]).optional(),
	}),
	body: z.string().regex(/\S/).describe('The message itself'),
});
const outDescriptionSet = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	accountId: reference.nullish(),
	listingId: reference.nullish(),
	channels: z.array(z.string()).nullish(),
});
const outEnU = z.looseObject({
	active: z.boolean().nullish(),
	title: z.string().nullish(),
	summary: z.string().nullish(),
	space: z.string().nullish(),
	access: z.string().nullish(),
	neighborhood: z.string().nullish(),
	transit: z.string().nullish(),
	notes: z.string().nullish(),
	interactionWithGuests: z.string().nullish(),
	checkInInstructions: z
		.looseObject({
			primaryCheckIn: z.string().nullish(),
			alternativeCheckIn: z.string().nullish(),
			notes: z.string().nullish(),
			welcomeMessage: z.string().nullish(),
		})
		.nullish(),
});
const outId2 = z.looseObject({
	listingId: reference.nullish(),
	en_us: outEnU.nullish(),
	en_gb: outEnU.nullish(),
	en_au: outEnU.nullish(),
	en_nz: outEnU.nullish(),
	en_ca: outEnU.nullish(),
	da_dk: outEnU.nullish(),
	es_ar: outEnU.nullish(),
	es_es: outEnU.nullish(),
	es_mx: outEnU.nullish(),
	hu_hu: outEnU.nullish(),
	nl_nl: outEnU.nullish(),
	pt_pt: outEnU.nullish(),
	pt_br: outEnU.nullish(),
	de_de: outEnU.nullish(),
	fr_fr: outEnU.nullish(),
	fr_ca: outEnU.nullish(),
	it_it: outEnU.nullish(),
	pl_pl: outEnU.nullish(),
	ru_ru: outEnU.nullish(),
	hr_hr: outEnU.nullish(),
	ga_gp: outEnU.nullish(),
	zh_chs: outEnU.nullish(),
});
const outAttachment5 = z.looseObject({
	url: z.string().nullish(),
	urlThumbnail: z.string().nullish(),
	publicId: reference.nullish(),
	originalExtension: z.string().nullish(),
	originalFilename: z.string().nullish(),
	bytes: numeric.nullish(),
	id: reference.nullish(),
});
const outData4 = z.looseObject({
	attachments: z.array(outAttachment5).nullish(),
	id: reference.nullish(),
	customerAccountId: reference.nullish(),
	currentVersionId: reference.nullish(),
	createdBy: z.string().nullish(),
	type: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	vendorId: reference.nullish(),
	currency: z.string().nullish(),
	listingId: reference.nullish(),
	ownerId: reference.nullish(),
	taskId: reference.nullish(),
	reservationId: reference.nullish(),
	expenseRuleId: reference.nullish(),
	originType: z.string().nullish(),
	name: z.string().nullish(),
	categoryId: reference.nullish(),
	description: z.string().nullish(),
	expenseRuleShare: z.array(z.json()).nullish(),
	taxCategoryCode: z.string().nullish(),
	taxName: z.string().nullish(),
	taxDescription: z.string().nullish(),
	taxPayeeTypes: z.array(z.string()).nullish(),
	externalRefId: reference.nullish(),
	currentVersion: z
		.looseObject({
			amount: numeric.nullish(),
			expenseDate: z.string().nullish(),
			status: z.string().nullish(),
			taxAmount: numeric.nullish(),
		})
		.nullish(),
});
const outChargeable = z.looseObject({
	amountType: z.string().nullish(),
	amount: numeric.nullish(),
	perType: z.string().nullish(),
	per: z.string().nullish(),
	recognition: z.string().nullish(),
});
const outTax = z.looseObject({
	isTaxEnabled: z.boolean().nullish(),
	taxCategoryCode: z.string().nullish(),
	taxCategoryId: reference.nullish(),
	taxCategory: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
	taxName: z.string().nullish(),
	taxDescription: z.string().nullish(),
	taxAmountType: z.string().nullish(),
	taxAmount: numeric.nullish(),
	taxPayeeTypes: z.array(z.string()).nullish(),
});
const outCleaningFee = z.looseObject({
	value: z
		.looseObject({
			valueType: z.string().nullish(),
			multiplier: z.string().nullish(),
			formula: numeric.nullish(),
		})
		.nullish(),
	lastUpdatedAt: z.string().nullish(),
	airbnb: z
		.looseObject({
			value: z
				.looseObject({
					valueType: z.string().nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	rentalsUnited: z
		.looseObject({
			value: z
				.looseObject({
					valueType: z.string().nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	homeAway: z
		.looseObject({
			value: z
				.looseObject({
					valueType: z.string().nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	expedia: z
		.looseObject({
			value: z
				.looseObject({
					valueType: z.string().nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	despegar: z
		.looseObject({
			value: z
				.looseObject({
					valueType: z.string().nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	bookingCom: z
		.looseObject({
			value: z
				.looseObject({
					valueType: z.string().nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outId5 = z.looseObject({
	guestsIncludedInRegularFee: numeric.nullish(),
	extraPersonFee: numeric.nullish(),
	basePrice: numeric.nullish(),
	basePriceUSD: numeric.nullish(),
	monthlyPriceFactor: numeric.nullish(),
	weeklyPriceFactor: numeric.nullish(),
	weekendBasePrice: numeric.nullish(),
	securityDepositFee: numeric.nullish(),
	currency: z.string().nullish(),
	cleaningFee: outCleaningFee.nullish(),
});
const outPerStayTotal = z.looseObject({
	rawAccommodationFare: numeric.nullish(),
	accommodationFareNet: numeric.nullish(),
	totalFees: numeric.nullish(),
	subTotalPrice: numeric.nullish(),
	hostPayout: numeric.nullish(),
	hostPayoutUsd: numeric.nullish(),
	totalTaxes: numeric.nullish(),
	listingId: reference.nullish(),
	stayIndex: numeric.nullish(),
	netIncomeFormula: z.string().nullish(),
	netIncome: numeric.nullish(),
	commissionFormula: z.string().nullish(),
	commission: numeric.nullish(),
	commissionTaxPercentage: numeric.nullish(),
	commissionTax: numeric.nullish(),
	commissionIncTax: numeric.nullish(),
	ownerRevenueFormula: z.string().nullish(),
	ownerRevenue: numeric.nullish(),
});
const outGuestsCrud = z.looseObject({
	_id: reference.nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	hometown: z.string().nullish(),
	createdAt: z.string().nullish(),
	address: z.json().nullish(),
	picture: z.json().nullish(),
	email: z.string().nullish(),
	emails: z.array(z.string()).nullish(),
	phone: z.string().nullish(),
	phones: z.array(z.string()).nullish(),
	notes: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	goodToKnowNotes: z.string().nullish(),
	preferredLanguage: z.union([z.string(), z.array(z.json())]).nullish(),
	birthday: z.string().nullish(),
	gender: z.string().nullish(),
	maritalStatus: z.string().nullish(),
	dietaryPreferences: z.array(z.string()).nullish(),
	allergies: z.array(z.string()).nullish(),
	interests: z.array(z.string()).nullish(),
	pronouns: z.string().nullish(),
	otaLinks: z
		.array(
			z.looseObject({ type: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	kids: numeric.nullish(),
	passportNumber: z.string().nullish(),
	identityNumber: z.string().nullish(),
	nationality: z.string().nullish(),
	contactType: z.string().nullish(),
	airbnb2: z.json().nullish(),
	rentalsUnited: z.json().nullish(),
	bookingCom: z.json().nullish(),
	homeAway: z.json().nullish(),
	tripAdvisor: z.json().nullish(),
	policy: z.json().nullish(),
	returningGuest: z.boolean().nullish(),
});
const inAddres4 = z.strictObject({
	street: z
		.string()
		.optional()
		.describe(
			'The street address, including the house number and street name. It can also be a PO Box',
		),
	zipCode: z
		.string()
		.optional()
		.describe('The postal code or ZIP code of the address'),
	state: z.string().optional().describe('The state or province name'),
	city: z.string().optional().describe('The name of the city/town/village'),
	country: z
		.string()
		.optional()
		.describe(
			'The [full name](https://www.iban.com/country-codes) of the country',
		),
	countryCode: z
		.string()
		.optional()
		.describe(
			'The two-letter [ISO 3166 Alpha-2](https://www.iban.com/country-codes) country code',
		),
});
const outUnitTypeId = z.looseObject({
	suitableForChildren: z.boolean().nullish(),
	suitableForInfants: z.boolean().nullish(),
	petsAllowed: z.boolean().nullish(),
	petsCharged: z.boolean().nullish(),
	smokingAllowed: z.boolean().nullish(),
	partiesAllowed: z.boolean().nullish(),
	additionalRules: z.string().nullish(),
	quietHours: z
		.looseObject({
			set: z.boolean().nullish(),
			start: z.string().nullish(),
			end: z.string().nullish(),
		})
		.nullish(),
	minimumAge: numeric.nullish(),
});
const inUnitTypeId = z.strictObject({
	suitableForChildren: z.boolean().optional(),
	suitableForInfants: z.boolean().optional(),
	petsAllowed: z
		.union([z.boolean(), z.record(z.string(), z.json())])
		.optional(),
	petsCharged: z.boolean().optional(),
	smokingAllowed: z
		.union([z.boolean(), z.record(z.string(), z.json())])
		.optional(),
	partiesAllowed: z.boolean().optional(),
	additionalRules: z.string().optional(),
	quietHours: z
		.strictObject({
			set: z.boolean().optional(),
			start: z.string().optional(),
			end: z.string().optional(),
		})
		.optional(),
	minimumAge: z.number().int().optional(),
	childrenRules: z
		.strictObject({
			suitableForChildren: z.boolean().optional(),
			suitableForInfants: z.boolean().optional(),
			reason: z.string().optional(),
		})
		.optional(),
	suitableForEvents: z
		.strictObject({ enabled: z.boolean().optional() })
		.optional(),
	quietBetween: z
		.strictObject({
			enabled: z.boolean().optional(),
			hours: z
				.strictObject({
					start: z.string().optional(),
					end: z.string().optional(),
				})
				.optional(),
		})
		.optional(),
});
const outAddres6 = z.looseObject({
	full: z.string().nullish(),
	lng: numeric.nullish(),
	lat: numeric.nullish(),
	street: z.string().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
});
const outCheckInInstruction = z.looseObject({
	primaryCheckIn: z.string().nullish(),
	alternativeCheckIn: z.string().nullish(),
	notes: z.string().nullish(),
	pictureUrl: z.string().nullish(),
	pictureUrls: z.array(z.string()).nullish(),
});
const outPicture = z.looseObject({
	regular: z.string().nullish(),
	thumbnail: z.string().nullish(),
	large: z.string().nullish(),
	caption: z.string().nullish(),
	height: numeric.nullish(),
	original: z.string().nullish(),
	size: numeric.nullish(),
	width: numeric.nullish(),
});
const outPrice = z.looseObject({
	guestsIncludedInRegularFee: numeric.nullish(),
	extraPersonFee: numeric.nullish(),
	basePrice: numeric.nullish(),
	basePriceUSD: numeric.nullish(),
	monthlyPriceFactor: numeric.nullish(),
	weeklyPriceFactor: numeric.nullish(),
	weekendBasePrice: numeric.nullish(),
	securityDepositFee: numeric.nullish(),
	currency: z.string().nullish(),
	cleaningFee: numeric.nullish(),
});
const outPayload = z.looseObject({
	id: reference.nullish(),
	livemode: z.boolean().nullish(),
	token_type: z.string().nullish(),
	stripe_publishable_key: z.string().nullish(),
	stripe_user_id: reference.nullish(),
	scope: z.string().nullish(),
});
const outStripe = z.looseObject({
	active: z.boolean().nullish(),
	status: z.string().nullish(),
	accountName: z.string().nullish(),
	defaultCurrency: z.string().nullish(),
	syncedAt: z.string().nullish(),
	payload: outPayload.nullish(),
});
const outPm = z.looseObject({
	active: z.boolean().nullish(),
	automation: z
		.looseObject({
			autoList: z
				.looseObject({
					active: z.boolean().nullish(),
					config: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	inbox: z.looseObject({ customSignature: z.string().nullish() }).nullish(),
	cleaningStatus: z
		.looseObject({
			value: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	paymentProcessing: z
		.looseObject({
			active: z.boolean().nullish(),
			paymentProviders: z
				.looseObject({ stripe: outStripe.nullish() })
				.nullish(),
		})
		.nullish(),
	autoPayments: z
		.looseObject({ policy: z.array(z.json()).nullish() })
		.nullish(),
});
const outListing2 = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	createdAt: z.string().nullish(),
	integrations: z.array(outIntegration).nullish(),
	isVirtual: z.boolean().nullish(),
	nickname: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	isListed: z.boolean().nullish(),
	title: z.string().nullish(),
	propertyType: z.string().nullish(),
	roomType: z.string().nullish(),
	bedType: z.string().nullish(),
	accommodates: numeric.nullish(),
	bedrooms: numeric.nullish(),
	areaSquareFeet: numeric.nullish(),
	address: outAddres6.nullish(),
	publishedAddress: outAddres6.nullish(),
	timezone: z.string().nullish(),
	defaultCheckInTime: z.string().nullish(),
	defaultCheckOutTime: z.string().nullish(),
	checkInInstructions: outCheckInInstruction.nullish(),
	cleaning: z
		.looseObject({
			defaultCleaningTime: z.string().nullish(),
			instructions: z.string().nullish(),
		})
		.nullish(),
	cleaningStatus: z
		.looseObject({
			value: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	picture: outPicture.nullish(),
	pictures: z.array(outPicture).nullish(),
	amenities: z.array(z.string()).nullish(),
	amenitiesNotIncluded: z.array(z.string()).nullish(),
	terms: z
		.looseObject({
			minNights: numeric.nullish(),
			maxNights: numeric.nullish(),
			cancellation: z.string().nullish(),
		})
		.nullish(),
	prices: outPrice.nullish(),
	netIncomeFormula: z.string().nullish(),
	commissionFormula: z.string().nullish(),
	commissionTaxPrecentage: z.string().nullish(),
	pms: outPm.nullish(),
	receptionistsService: z
		.looseObject({
			receptionDesk: z
				.looseObject({ ittt: z.array(z.json()).nullish() })
				.nullish(),
			screening: z
				.looseObject({ checklist: z.array(z.json()).nullish() })
				.nullish(),
			contactPersonUserId: reference.nullish(),
		})
		.nullish(),
	active: z.boolean().nullish(),
	customFields: z.json().nullish(),
	calendarRules: z.json().nullish(),
	publicDescription: z.json().nullish(),
	privateDescription: z.json().nullish(),
	markups: z.json().nullish(),
	isTest: z.boolean().nullish(),
});
const inPicture = z.strictObject({
	regular: z.string().optional(),
	thumbnail: z
		.string()
		.optional()
		.describe(
			'The web optimized thumbnail image URL. Guesty will automatically generate a thumbnail image for each uploaded image. The thumbnail is a 200x200px square image, cropped from the center of the original image.',
		),
	large: z
		.string()
		.optional()
		.describe(
			'The web optimized large image URL. Guesty will automatically generate a large image for each uploaded image. The large image is a 756px wide image, with the height scaled proportionally to the original image.',
		),
	caption: z.string().optional().describe('The caption of the image, if any'),
	height: z.number().optional(),
	original: z
		.string()
		.optional()
		.describe('The web optimized full-size image URL'),
	size: z.number().optional(),
	width: z.number().optional(),
});
const inPayload = z.strictObject({
	id: identifier.optional(),
	livemode: z.boolean().optional(),
	token_type: z.string().optional(),
	stripe_publishable_key: z.string().optional(),
	stripe_user_id: identifier.optional(),
	scope: z.string().optional(),
});
const inStripe = z.strictObject({
	active: z.boolean().optional(),
	status: z.string().optional(),
	accountName: z.string().optional(),
	defaultCurrency: z.string().optional(),
	syncedAt: day.optional(),
	payload: inPayload.optional(),
});
const outCustomField2 = z.looseObject({
	fieldId: reference.nullish(),
	value: z.string().nullish(),
	fullText: z.string().nullish(),
	displayName: z.string().nullish(),
	key: z.string().nullish(),
	type: z.string().nullish(),
	options: z.array(z.string()).nullish(),
	object: z.string().nullish(),
	isPublic: z.boolean().nullish(),
	propertyId: reference.nullish(),
	customFields: z
		.array(
			z.looseObject({
				fieldId: reference.nullish(),
				displayName: z.string().nullish(),
				key: z.string().nullish(),
				type: z.string().nullish(),
				options: z.array(z.string()).nullish(),
				isPublic: z.boolean().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outDocument = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	ownerId: reference.nullish(),
	originalFileName: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	isShared: z.boolean().nullish(),
	startDate: z.string().nullish(),
	endDate: z.string().nullish(),
	createdAt: z.string().nullish(),
	deletedAt: z.string().nullish(),
});
const outConfirmed = z.looseObject({
	reservationId: reference.nullish(),
	quoteId: reference.nullish(),
	confirmationCode: z.string().nullish(),
	status: z.string().nullish(),
	guestId: reference.nullish(),
	numberOfGuests: z
		.looseObject({
			numberOfChildren: numeric.nullish(),
			numberOfInfants: numeric.nullish(),
			numberOfPets: numeric.nullish(),
			numberOfAdults: numeric.nullish(),
		})
		.nullish(),
	creationTime: z.string().nullish(),
	bookingDate: z.string().nullish(),
	reservedExpiresAt: z.string().nullish(),
	checkInDate: z.string().nullish(),
	checkOutDate: z.string().nullish(),
	unitTypeId: reference.nullish(),
	unitId: reference.nullish(),
	source: z.string().nullish(),
	channel: z.string().nullish(),
	guestsCount: numeric.nullish(),
	guests: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				assignedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	creationInfo: z.json().nullish(),
	propertyLock: z.looseObject({ locked: z.boolean().nullish() }).nullish(),
});
const outAddres7 = z.looseObject({
	street: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zipcode: z.string().nullish(),
	country: z.string().nullish(),
	full: z.string().nullish(),
});
const outOwnersPortalSetting2 = z.looseObject({
	revenue: z.boolean().nullish(),
	accommodationFare: z.boolean().nullish(),
	netRentalIncome: z.boolean().nullish(),
	rentalIncome: z.boolean().nullish(),
	netAccommodationFare: z.boolean().nullish(),
	revPal: z.boolean().nullish(),
	occupancy: z.boolean().nullish(),
	bookedNights: z.boolean().nullish(),
	bookingInquiresCount: z.boolean().nullish(),
	avgNightlyRate: z.boolean().nullish(),
	avgBookingValue: z.boolean().nullish(),
	avgGuestStay: z.boolean().nullish(),
	platformBreakdown: z.boolean().nullish(),
	nightlyRate: z.boolean().nullish(),
	minNights: z.boolean().nullish(),
	showInternalNotesForBlocks: z.boolean().nullish(),
	bookingSource: z.boolean().nullish(),
	hostPayout: z.boolean().nullish(),
	showReservedReservations: z.boolean().nullish(),
	showReservationTooltips: z.boolean().nullish(),
	showGuestFullName: z.boolean().nullish(),
	showGuestEmail: z.boolean().nullish(),
	showGuestPhone: z.boolean().nullish(),
	allowReservations: z.boolean().nullish(),
	allowChangeCheckinCheckoutTime: z.boolean().nullish(),
	showNotesForCoOwnerReservations: z.boolean().nullish(),
	ownerReservationRevenueLoss: z.boolean().nullish(),
	ownerReservationBookedNights: z.boolean().nullish(),
	upcomingReservations: z.boolean().nullish(),
	showOptionalCleaningService: z.boolean().nullish(),
	showOptionalLinenService: z.boolean().nullish(),
	guestsReports: z.boolean().nullish(),
	guestsReportsViewId: reference.nullish(),
	showHelpCenter: z.boolean().nullish(),
	showOverallGuestRating: z.boolean().nullish(),
	showGuestReviews: z.boolean().nullish(),
	showGuestReviewsHigherThan4: z.boolean().nullish(),
	showInspectionTasks: z.boolean().nullish(),
	showCleaningTasks: z.boolean().nullish(),
});
const outBusinessInformation2 = z.looseObject({
	businessType: z
		.looseObject({ type: z.string().nullish(), other: z.string().nullish() })
		.nullish(),
	address: outAddres7.nullish(),
	businessName: z.string().nullish(),
	vatIdentificationNumber: z.string().nullish(),
	vatRate: numeric.nullish(),
	ownerCommission: numeric.nullish(),
});
const outCompanyInformation = z.looseObject({
	name: z.string().nullish(),
	contactEmail: z.string().nullish(),
	country: z.string().nullish(),
	city: z.string().nullish(),
	address: z.string().nullish(),
	zipCode: z.string().nullish(),
	contactPhone: z.string().nullish(),
	contactFirstname: z.string().nullish(),
	contactLastname: z.string().nullish(),
	vatNum: z.string().nullish(),
	businessType: z.string().nullish(),
});
const outBulk2 = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	guestId: reference.nullish(),
	guestIds: z.array(z.string()).nullish(),
	listings: z.union([z.json(), z.array(z.json())]).nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	notes: z.string().nullish(),
	address: z.string().nullish(),
	personalAddress: outAddres7.nullish(),
	phone: z.string().nullish(),
	active: z.boolean().nullish(),
	locale: z.string().nullish(),
	createdAt: z.string().nullish(),
	deletedAt: z.string().nullish(),
	allowReservations: z.boolean().nullish(),
	showReservationTooltips: z.boolean().nullish(),
	ownersPortalSettings: outOwnersPortalSetting2.nullish(),
	businessInformation: outBusinessInformation2.nullish(),
	birthday: z.string().nullish(),
	anniversary: z.string().nullish(),
	picture: z
		.looseObject({
			regular: z.string().nullish(),
			thumbnail: z.string().nullish(),
			large: z.string().nullish(),
		})
		.nullish(),
	hasLoggedInAtLeastOnce: z.boolean().nullish(),
	roles: z.string().nullish(),
	account: z
		.union([
			z.string(),
			z.looseObject({
				_id: reference.nullish(),
				accountCategorization: numeric.nullish(),
				active: z.boolean().nullish(),
				createdAt: z.string().nullish(),
				currency: z.string().nullish(),
				name: z.string().nullish(),
				companyLogo: z.string().nullish(),
				companyInformation: outCompanyInformation.nullish(),
			}),
		])
		.nullish(),
});
const inAddres7 = z.strictObject({
	street: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	zipcode: z.string().optional(),
	country: z.string().optional(),
	full: z.string().optional(),
});
const inOwnersPortalSetting2 = z.strictObject({
	revenue: z.boolean().optional(),
	accommodationFare: z.boolean().optional(),
	netRentalIncome: z.boolean().optional(),
	rentalIncome: z.boolean().optional(),
	netAccommodationFare: z.boolean().optional(),
	revPal: z.boolean().optional(),
	occupancy: z.boolean().optional(),
	bookedNights: z.boolean().optional(),
	bookingInquiresCount: z.boolean().optional(),
	avgNightlyRate: z.boolean().optional(),
	avgBookingValue: z.boolean().optional(),
	avgGuestStay: z.boolean().optional(),
	platformBreakdown: z.boolean().optional(),
	nightlyRate: z.boolean().optional(),
	minNights: z.boolean().optional(),
	showInternalNotesForBlocks: z.boolean().optional(),
	bookingSource: z.boolean().optional(),
	hostPayout: z.boolean().optional(),
	showReservedReservations: z.boolean().optional(),
	showReservationTooltips: z.boolean().optional(),
	showGuestFullName: z.boolean().optional(),
	showGuestEmail: z.boolean().optional(),
	showGuestPhone: z.boolean().optional(),
	allowReservations: z.boolean().optional(),
	allowChangeCheckinCheckoutTime: z.boolean().optional(),
	showNotesForCoOwnerReservations: z.boolean().optional(),
	ownerReservationRevenueLoss: z.boolean().optional(),
	ownerReservationBookedNights: z.boolean().optional(),
	upcomingReservations: z.boolean().optional(),
	showOptionalCleaningService: z.boolean().optional(),
	showOptionalLinenService: z.boolean().optional(),
	guestsReports: z.boolean().optional(),
	guestsReportsViewId: identifier.optional(),
	showHelpCenter: z.boolean().optional(),
	showOverallGuestRating: z.boolean().optional(),
	showGuestReviews: z.boolean().optional(),
	showGuestReviewsHigherThan4: z.boolean().optional(),
	showInspectionTasks: z.boolean().optional(),
	showCleaningTasks: z.boolean().optional(),
});
const inBusinessInformation2 = z.strictObject({
	businessType: z
		.strictObject({
			type: z
				.enum([
					'INDIVIDUAL',
					'LLC_LTD',
					'CORPORATION',
					'PARTNERSHIP',
					'TRUST',
					'OTHER',
				])
				.optional()
				.describe('Business type classification'),
			other: z
				.string()
				.optional()
				.describe('Custom business type description when type is OTHER'),
		})
		.optional(),
	address: inAddres7.optional(),
	businessName: z.string().optional(),
	vatIdentificationNumber: z.string().optional(),
	vatRate: z.number().min(0).optional(),
	ownerCommission: z.number().min(0).optional(),
});
const inBulk = z.strictObject({
	email: z.string(),
	firstName: z.string(),
	lastName: z.string(),
	fullName: z.string().optional(),
	phone: z.string().optional(),
	notes: z.string().optional(),
	address: z.string().optional(),
	personalAddress: inAddres7.optional(),
	active: z.boolean().optional(),
	locale: z
		.enum([
			'en-US',
			'en-US-nonAmericanDates',
			'de-DE',
			'es-ES',
			'fr-FR',
			'it-IT',
			'pl-PL',
			'pt-PT',
		])
		.optional(),
	ownersPortalSettings: inOwnersPortalSetting2.optional(),
	businessInformation: inBusinessInformation2.optional(),
	birthday: moment.optional(),
	anniversary: moment.optional(),
	listings: z.array(z.string()).optional(),
	picture: z
		.strictObject({
			regular: z.string().optional(),
			thumbnail: z.string().optional(),
			large: z.string().optional(),
		})
		.optional(),
	guestId: identifier.optional(),
	guestIds: z.array(z.string()).optional(),
});
const outOwnership = z.looseObject({
	accountId: reference.nullish(),
	listingId: reference.nullish(),
	ownerships: z
		.array(
			z.looseObject({ ownerId: reference.nullish(), share: numeric.nullish() }),
		)
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outPayoutMethod2 = z.looseObject({
	type: z.string().nullish(),
	ownerId: reference.nullish(),
	accountHolderName: z.string().nullish(),
	accountHolderType: z.string().nullish(),
	bankName: z.string().nullish(),
	accountNumber: z.string().nullish(),
	routingNumber: z.string().nullish(),
	accountType: z.string().nullish(),
	IBAN: z.string().nullish(),
	code: z.string().nullish(),
	bsbCode: z.string().nullish(),
	sortCode: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const inAddres5 = z.strictObject({
	street: z.string(),
	country: z.string(),
	city: z.string(),
	stateProvince: z.string(),
	zipCode: z.string(),
});
const inPayoutMethod = z.strictObject({
	type: z.string(),
	accountHolderName: z.string(),
	accountHolderType: z.string().optional(),
	bankName: z.string(),
	accountNumber: z.string(),
	routingNumber: z.string().optional(),
	accountType: z.string(),
	IBAN: z.string(),
	code: z.string(),
	abaRoutingNumber: z.string().optional(),
	bsbCode: z.string().optional(),
	address: inAddres5.optional(),
	sortCode: z.string().optional(),
});
const outPaymentMethod2 = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	guestId: reference.nullish(),
	paymentProviderId: reference.nullish(),
	method: z.string().nullish(),
	payload: z.json().nullish(),
	saveForFutureUse: z.boolean().nullish(),
	reuse: z.boolean().nullish(),
	last4: z.string().nullish(),
	brand: z.string().nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	confirmationCode: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outProviderId = z.looseObject({
	_id: reference.nullish(),
	accountName: z.string().nullish(),
	status: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	listingsCount: numeric.nullish(),
	paymentMethodsCount: numeric.nullish(),
});
const outAuthorizationHoldCapture = z.looseObject({
	_id: reference.nullish(),
	amount: numeric.nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	note: z.string().nullish(),
});
const outRefund = z.looseObject({
	_id: reference.nullish(),
	amount: numeric.nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	refundedAt: z.string().nullish(),
	note: z.string().nullish(),
	paymentMethodId: reference.nullish(),
	processorError: z
		.looseObject({ code: z.string().nullish(), message: z.string().nullish() })
		.nullish(),
});
const outChargeback = z.looseObject({
	_id: reference.nullish(),
	amount: numeric.nullish(),
	type: z.string().nullish(),
	chargebackAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	source: z.string().nullish(),
	reason: z.string().nullish(),
	reasonCode: z.string().nullish(),
	reasonDescription: z.string().nullish(),
	note: z.string().nullish(),
	caseId: reference.nullish(),
	transactionId: reference.nullish(),
});
const outAttempt = z.looseObject({
	_id: reference.nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	error: z.string().nullish(),
	processorError: z
		.looseObject({ code: z.string().nullish(), message: z.string().nullish() })
		.nullish(),
});
const outRecord = z.looseObject({
	_id: reference.nullish(),
	reservationId: reference.nullish(),
	accountId: reference.nullish(),
	paymentMethodId: reference.nullish(),
	paymentMethodStatus: z.string().nullish(),
	status: z.string().nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	isAuthorizationHold: z.boolean().nullish(),
	isSecurityDeposit: z.boolean().nullish(),
	type: z.string().nullish(),
	confirmationCode: z.string().nullish(),
	shouldBePaidAt: z.string().nullish(),
	paidAt: z.string().nullish(),
	cancelledAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	note: z.string().nullish(),
	receiptId: reference.nullish(),
	createdBy: z.string().nullish(),
	error: z.string().nullish(),
	processorError: z
		.looseObject({ code: z.string().nullish(), message: z.string().nullish() })
		.nullish(),
	authenticationRequiredData: z
		.looseObject({
			lastAuthMsgSentDate: z.string().nullish(),
			authenticationUrl: z.string().nullish(),
		})
		.nullish(),
	captureAuthorizationHold: z
		.looseObject({
			amount: numeric.nullish(),
			status: z.string().nullish(),
			shouldTriggerAt: z.string().nullish(),
			cancelledAt: z.string().nullish(),
			note: z.string().nullish(),
		})
		.nullish(),
	releaseAuthorizationHold: z
		.looseObject({
			amount: numeric.nullish(),
			status: z.string().nullish(),
			shouldTriggerAt: z.string().nullish(),
			cancelledAt: z.string().nullish(),
			note: z.string().nullish(),
		})
		.nullish(),
	authorizationHoldCaptures: z.array(outAuthorizationHoldCapture).nullish(),
	refunds: z.array(outRefund).nullish(),
	chargebacksData: z
		.looseObject({
			chargebackPaymentMethodId: reference.nullish(),
			chargebacks: z.array(outChargeback).nullish(),
		})
		.nullish(),
	attempts: z.array(outAttempt).nullish(),
	fees: z
		.array(
			z.looseObject({ _id: reference.nullish(), amount: numeric.nullish() }),
		)
		.nullish(),
	isInstantCharge: z.boolean().nullish(),
	payoutId: reference.nullish(),
});
const outPhotoId = z.looseObject({
	_id: reference.nullish(),
	source: z.string().nullish(),
	original: z.string().nullish(),
	thumbnail: z.string().nullish(),
	caption: z.string().nullish(),
	index: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outStay = z.looseObject({
	_id: reference.nullish(),
	unitTypeId: reference.nullish(),
	unitId: reference.nullish(),
	eta: z.string().nullish(),
	etd: z.string().nullish(),
	numberOfGuests: z
		.looseObject({
			numberOfChildren: numeric.nullish(),
			numberOfInfants: numeric.nullish(),
			numberOfPets: numeric.nullish(),
			numberOfAdults: numeric.nullish(),
		})
		.nullish(),
	checkInDateLocalized: z.string().nullish(),
	checkOutDateLocalized: z.string().nullish(),
	guestsCount: numeric.nullish(),
	ratePlanId: reference.nullish(),
	earlyCheckIn: z.json().nullish(),
	lateCheckOut: z.json().nullish(),
});
const outAlterationPayload = z.looseObject({
	dates: z
		.looseObject({
			checkInDateLocalized: z.string().nullish(),
			checkOutDateLocalized: z.string().nullish(),
		})
		.nullish(),
	unit: z
		.looseObject({
			unitId: reference.nullish(),
			unitTypeId: reference.nullish(),
			unassign: z.boolean().nullish(),
		})
		.nullish(),
	guestsCount: numeric.nullish(),
	ratePlanId: reference.nullish(),
	reservationId: reference.nullish(),
	status: z.string().nullish(),
	numberOfGuests: z
		.looseObject({
			numberOfChildren: numeric.nullish(),
			numberOfInfants: numeric.nullish(),
			numberOfAdults: numeric.nullish(),
		})
		.nullish(),
});
const outCoupon = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	reservationId: reference.nullish(),
	status: z.string().nullish(),
	guestsCount: numeric.nullish(),
	channel: z.string().nullish(),
	source: z.string().nullish(),
	stay: z.array(outStay).nullish(),
	createdAt: z.string().nullish(),
	expiresAt: z.string().nullish(),
	unitTypeId: reference.nullish(),
	unitId: reference.nullish(),
	unassign: z.boolean().nullish(),
	checkInDateLocalized: z.string().nullish(),
	checkOutDateLocalized: z.string().nullish(),
	rates: z.json().nullish(),
	bookerId: reference.nullish(),
	coupons: z.array(z.json()).nullish(),
	promotions: z.json().nullish(),
	alterationPayload: outAlterationPayload.nullish(),
	numberOfGuests: z
		.looseObject({
			numberOfChildren: numeric.nullish(),
			numberOfInfants: numeric.nullish(),
			numberOfPets: numeric.nullish(),
			numberOfAdults: numeric.nullish(),
		})
		.nullish(),
	pointOfSale: z.string().nullish(),
});
const outRatePlan = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	cancellationPolicy: z.string().nullish(),
	cancellationFee: z.union([z.string(), z.number()]).nullish(),
	mealPlans: z.array(numeric).nullish(),
	availabilityRules: z
		.looseObject({
			advanceNotice: numeric.nullish(),
			bookingWindow: numeric.nullish(),
			dateRange: z
				.looseObject({
					to: z.string().nullish(),
					from: z.string().nullish(),
					repeatedDays: z
						.looseObject({
							'0': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
							'1': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
							'2': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
							'3': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
							'4': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
							'5': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
							'6': z
								.looseObject({ available: z.boolean().nullish() })
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			restrictedDates: z.array(z.string()).nullish(),
		})
		.nullish(),
	pricingModel: z.string().nullish(),
	channelSync: z.array(z.string()).nullish(),
	active: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outSeasonal = z.looseObject({
	_id: z.union([z.json(), z.string()]).nullish(),
	name: z.string().nullish(),
	from: z.union([z.json(), z.string()]).nullish(),
	to: z.union([z.json(), z.string()]).nullish(),
	restriction: z
		.looseObject({
			active: z.boolean().nullish(),
			checkInWeekDays: z.array(numeric).nullish(),
			checkOutWeekDays: z.array(numeric).nullish(),
		})
		.nullish(),
	adjustmentPercentage: numeric.nullish(),
	minNights: numeric.nullish(),
	isAnnual: z.boolean().nullish(),
	weekDays: z.array(numeric).nullish(),
});
const outEvent = z.looseObject({
	_id: z.union([z.json(), z.string()]).nullish(),
	name: z.string().nullish(),
	from: z.union([z.json(), z.string()]).nullish(),
	to: z.union([z.json(), z.string()]).nullish(),
	restriction: z
		.looseObject({
			active: z.boolean().nullish(),
			checkInWeekDays: z.array(numeric).nullish(),
			checkOutWeekDays: z.array(numeric).nullish(),
		})
		.nullish(),
	adjustmentPercentage: numeric.nullish(),
	minNights: numeric.nullish(),
	isAnnual: z.boolean().nullish(),
});
const outUpcomingAvailability = z.looseObject({
	name: z.string().nullish(),
	fromDays: numeric.nullish(),
	toDays: numeric.nullish(),
	weekDays: z.array(numeric).nullish(),
	adjustmentPercentage: numeric.nullish(),
	minNights: numeric.nullish(),
});
const outCustomizedGap = z.looseObject({
	_id: z.union([z.json(), z.string()]).nullish(),
	name: z.string().nullish(),
	fromDays: numeric.nullish(),
	toDays: numeric.nullish(),
	adjustmentPercentage: numeric.nullish(),
	maxGap: numeric.nullish(),
});
const outRateStrategy = z.looseObject({
	_id: z.union([z.json(), z.string()]).nullish(),
	accountId: z.union([z.json(), z.string()]).nullish(),
	name: z.string().nullish(),
	assignedListingCount: numeric.nullish(),
	rules: z
		.looseObject({
			seasonal: z.array(outSeasonal).nullish(),
			events: z.array(outEvent).nullish(),
			upcomingAvailability: z.array(outUpcomingAvailability).nullish(),
			customizedGaps: z.array(outCustomizedGap).nullish(),
			lengthOfStay: z
				.array(
					z.looseObject({
						_id: z.union([z.json(), z.string()]).nullish(),
						length: z
							.looseObject({ from: numeric.nullish(), to: numeric.nullish() })
							.nullish(),
						adjustmentPercentage: numeric.nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			repeatedDays: z
				.looseObject({
					'0': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
					'1': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
					'2': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
					'3': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
					'4': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
					'5': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
					'6': z
						.looseObject({
							_id: z.union([z.json(), z.string()]).nullish(),
							adjustmentPercentage: numeric.nullish(),
							minNights: numeric.nullish(),
							cta: z.boolean().nullish(),
							ctd: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	singleUnitsCount: numeric.nullish(),
	multiUnitsCount: numeric.nullish(),
	subUnitsCount: numeric.nullish(),
	minAdjustmentPercentage: numeric.nullish(),
	maxAdjustmentPercentage: numeric.nullish(),
	minNights: numeric.nullish(),
	isOptimized: z.boolean().nullish(),
	pendingSync: z.boolean().nullish(),
	createdAt: z.union([z.json(), z.string()]).nullish(),
	updatedAt: z.union([z.json(), z.string()]).nullish(),
});
const outGuestContact = z.looseObject({
	state: z.string().nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
	hasTemporaryPhoneNumbers: z.boolean().nullish(),
	expiresAt: z.string().nullish(),
	suggestedDoorCode: z.string().nullish(),
	registeredSmsSenders: z.array(z.string()).nullish(),
	phoneNumbersClearedAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outNote2 = z.looseObject({
	other: z.string().nullish(),
	cleaning: z.string().nullish(),
	guest: z.string().nullish(),
	specialRequests: z.string().nullish(),
	keyCode: z.string().nullish(),
});
const outInvoiceItem = z.looseObject({
	_id: z.json().nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	isLocked: z.boolean().nullish(),
	normalType: z.string().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	isTax: z.boolean().nullish(),
	isDeducted: z.boolean().nullish(),
	metadata: z.boolean().nullish(),
	evaluatedPercent: numeric.nullish(),
	baseAmount: numeric.nullish(),
	isAutoAdditionalFee: z.boolean().nullish(),
	secondIdentifier: z.string().nullish(),
});
const outMoney = z.looseObject({
	invoiceItems: z.array(outInvoiceItem).nullish(),
	_id: z.json().nullish(),
	reservationId: reference.nullish(),
	fareAccommodationAdjustment: numeric.nullish(),
	fareAccommodationDiscount: numeric.nullish(),
	currency: z.string().nullish(),
	fareAccommodation: numeric.nullish(),
	guestTotalPrice: numeric.nullish(),
	fareAccommodationAdjusted: numeric.nullish(),
	fareCleaning: numeric.nullish(),
	hostServiceFee: numeric.nullish(),
	hostServiceFeeTax: numeric.nullish(),
	hostServiceFeeIncTax: numeric.nullish(),
	subTotalPrice: numeric.nullish(),
	hostPayout: numeric.nullish(),
	hostPayoutUsd: numeric.nullish(),
	totalTaxes: numeric.nullish(),
	payments: z.array(z.string()).nullish(),
	totalRefunded: numeric.nullish(),
	totalPaid: numeric.nullish(),
	paymentsDue: numeric.nullish(),
	balanceDue: numeric.nullish(),
	isFullyPaid: z.boolean().nullish(),
	settingsSnapshot: z.json().nullish(),
	netIncomeFormula: z.string().nullish(),
	commissionFormula: z.string().nullish(),
	commissionTaxPercentage: numeric.nullish(),
	ownerRevenueFormula: z.string().nullish(),
	useAccountRevenueShare: z.boolean().nullish(),
});
const outTransportation = z.looseObject({
	train: z.boolean().nullish(),
	car: z.boolean().nullish(),
	flight: z.boolean().nullish(),
	other: z.boolean().nullish(),
	publicTransport: z.boolean().nullish(),
	flightNumber: z.string().nullish(),
});
const outReplie = z.looseObject({
	_id: reference.nullish(),
	reservationId: reference.nullish(),
	accountId: reference.nullish(),
	author: z
		.looseObject({
			_id: reference.nullish(),
			fullName: z.string().nullish(),
			picture: z
				.looseObject({
					_id: reference.nullish(),
					thumbnail: z.string().nullish(),
					regular: z.string().nullish(),
				})
				.nullish(),
			authorType: z.string().nullish(),
		})
		.nullish(),
	body: z.string().nullish(),
	mentions: z.array(z.string()).nullish(),
	edited: z.boolean().nullish(),
	deleted: z.boolean().nullish(),
	deletedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	parentCommentId: reference.nullish(),
	reactions: z
		.record(
			z.string(),
			z.looseObject({
				count: numeric.nullish(),
				reactors: z
					.array(
						z.looseObject({
							_id: reference.nullish(),
							fullName: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const outComment = z.looseObject({
	_id: reference.nullish(),
	reservationId: reference.nullish(),
	accountId: reference.nullish(),
	author: z
		.looseObject({
			_id: reference.nullish(),
			fullName: z.string().nullish(),
			picture: z
				.looseObject({
					_id: reference.nullish(),
					thumbnail: z.string().nullish(),
					regular: z.string().nullish(),
				})
				.nullish(),
			authorType: z.string().nullish(),
		})
		.nullish(),
	body: z.string().nullish(),
	mentions: z.array(z.string()).nullish(),
	edited: z.boolean().nullish(),
	deleted: z.boolean().nullish(),
	deletedAt: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	parentCommentId: reference.nullish(),
	reactions: z
		.record(
			z.string(),
			z.looseObject({
				count: numeric.nullish(),
				reactors: z
					.array(
						z.looseObject({
							_id: reference.nullish(),
							fullName: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	replies: z.array(outReplie).nullish(),
});
const outCustomChannelReview = z.looseObject({
	_id: z.json().nullish(),
	accountId: z.json().nullish(),
	externalReviewId: reference.nullish(),
	channelId: reference.nullish(),
	customChannelName: z.string().nullish(),
	subListingId: z.json().nullish(),
	listingId: z.json().nullish(),
	complexId: z.json().nullish(),
	externalListingId: reference.nullish(),
	externalComplexId: reference.nullish(),
	reservationId: z.json().nullish(),
	externalReservationId: reference.nullish(),
	guestId: z.json().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdAtGuesty: z.string().nullish(),
	updatedAtGuesty: z.string().nullish(),
	rawReview: z.json().nullish(),
	contents: z
		.looseObject({
			body: z.string().nullish(),
			reviewerName: z.string().nullish(),
			title: z.string().nullish(),
			locale: z.string().nullish(),
			rating: numeric.nullish(),
		})
		.nullish(),
	reviewReplies: z
		.array(
			z.looseObject({
				status: z.string().nullish(),
				reviewReply: z.string().nullish(),
				replyAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outRoomPhoto = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	spaceId: reference.nullish(),
	photoId: reference.nullish(),
	photoUrl: z.string().nullish(),
});
const outBed = z.looseObject({
	KING_BED: numeric.nullish(),
	QUEEN_BED: numeric.nullish(),
	DOUBLE_BED: numeric.nullish(),
	SINGLE_BED: numeric.nullish(),
	SOFA_BED: numeric.nullish(),
	AIR_MATTRESS: numeric.nullish(),
	BUNK_BED: numeric.nullish(),
});
const outSpace = z.looseObject({
	unitTypeId: reference.nullish(),
	accountId: reference.nullish(),
	name: z.string().nullish(),
	roomIds: z.looseObject({ airbnb: z.string().nullish() }).nullish(),
	beds: outBed.nullish(),
	other: z
		.looseObject({
			FLOOR_MATTRESS: numeric.nullish(),
			WATER_BED: numeric.nullish(),
			TODDLER_BED: numeric.nullish(),
			CRIB: numeric.nullish(),
		})
		.nullish(),
});
const outAttachment = z.looseObject({
	_id: reference.nullish(),
	url: z.string().nullish(),
	title: z.string().nullish(),
	mimetype: z.string().nullish(),
	size: z.string().nullish(),
	client: z.string().nullish(),
});
const outAttachment2 = z.union([
	z.looseObject({
		title: z.string().nullish(),
		url: z.string().nullish(),
		mimetype: z.string().nullish(),
		size: numeric.nullish(),
		client: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const outAttachment3 = z.looseObject({
	url: z.string().nullish(),
	originalExtension: z.string().nullish(),
	originalFilename: z.string().nullish(),
	uploadedAt: z.string().nullish(),
	uploadedBy: z.string().nullish(),
});
const outPendingExpense = z.looseObject({
	_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	shareSplit: numeric.nullish(),
	shareType: z.json().nullish(),
	accounting: z.looseObject({ charges: z.array(numeric).nullish() }).nullish(),
	category: z.json().nullish(),
	chargeable: z.looseObject({ amount: numeric.nullish() }).nullish(),
	payTo: z.looseObject({ id: reference.nullish() }).nullish(),
	attachments: outAttachment3.nullish(),
});
const outPostedExpense = z.looseObject({
	_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	shareSplit: numeric.nullish(),
	shareType: z.json().nullish(),
	accounting: z
		.looseObject({
			charges: z.array(numeric).nullish(),
			failureCode: numeric.nullish(),
			requestId: reference.nullish(),
		})
		.nullish(),
	category: z.json().nullish(),
	chargeable: z.looseObject({ amount: numeric.nullish() }).nullish(),
	payTo: z.looseObject({ id: reference.nullish() }).nullish(),
	attachments: outAttachment3.nullish(),
});
const outTaskId = z.looseObject({
	_id: reference.nullish(),
	shortTaskId: z.array(z.json()).nullish(),
	assigneeGroup: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	checklistFinished: z.array(z.string()).nullish(),
	checklist: z.array(z.string()).nullish(),
	checklistAggregated: z.array(z.json()).nullish(),
	tags: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	comment: z
		.looseObject({
			_id: reference.nullish(),
			text: z.string().nullish(),
			by: z.string().nullish(),
			date: z.string().nullish(),
		})
		.nullish(),
	accountId: reference.nullish(),
	createdBy: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	priority: z.string().nullish(),
	assigneeId: reference.nullish(),
	supervisorId: reference.nullish(),
	timezone: z.string().nullish(),
	afterEffects: z
		.union([
			z.looseObject({
				action: z.string().nullish(),
				_id: reference.nullish(),
				payload: z
					.looseObject({
						target: z.string().nullish(),
						targetId: reference.nullish(),
						message: z
							.looseObject({
								subject: z.string().nullish(),
								body: z.string().nullish(),
								attachments: outAttachment.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	attachments: z.union([outAttachment2, z.array(z.json())]).nullish(),
	timing: z
		.looseObject({
			type: z.string().nullish(),
			startTime: z.string().nullish(),
			canStartAfter: z.string().nullish(),
			mustFinishBefore: z.string().nullish(),
		})
		.nullish(),
	apply: z
		.looseObject({
			type: z.string().nullish(),
			listingId: reference.nullish(),
			reservationId: reference.nullish(),
			ownerReservationId: reference.nullish(),
		})
		.nullish(),
	plannedDuration: numeric.nullish(),
	pendingExpenses: z.array(outPendingExpense).nullish(),
	postedExpenses: z.array(outPostedExpense).nullish(),
	comments: z.array(z.json()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	startedAt: z.string().nullish(),
	enumeratedStatus: numeric.nullish(),
	endTime: z.string().nullish(),
	assignedToMyGroup: z.boolean().nullish(),
});
const inAttachment4 = z.strictObject({
	url: z.string().optional().describe('URL location of the attached file.'),
	title: z.string().optional().describe('Title name of the attached file.'),
	mimetype: z.string().optional().describe('State the kind of file attached'),
	size: z.number().optional().describe('The storage size of the attachment'),
	client: z
		.string()
		.optional()
		.describe(
			'Left out, it becomes "cbt". Add any additional information needed to define the task.',
		),
	mimetyoe: z.string().optional(),
});
const outChannelOverride = z.looseObject({
	channel: z.string().nullish(),
	isEnabled: z.boolean().nullish(),
	name: z.string().nullish(),
	isInclusive: z.boolean().nullish(),
	isAppliedByDefault: z.boolean().nullish(),
	appliedByDefaultOnChannels: z.array(z.string()).nullish(),
});
const outTaxe = z.looseObject({
	_id: reference.nullish(),
	unitTypeId: reference.nullish(),
	accountId: reference.nullish(),
	type: z.string().nullish(),
	amount: numeric.nullish(),
	name: z.string().nullish(),
	units: z.string().nullish(),
	quantifier: z.string().nullish(),
	appliedToAllFees: z.boolean().nullish(),
	appliedOnFees: z.array(z.string()).nullish(),
	isAppliedByDefault: z.boolean().nullish(),
	appliedByDefaultOnChannels: z.array(z.string()).nullish(),
	conditionalOverrides: z
		.looseObject({
			viewType: z.string().nullish(),
			rules: z
				.array(
					z.looseObject({
						dateRange: z
							.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							})
							.nullish(),
						nightRanges: z
							.array(
								z.looseObject({
									from: numeric.nullish(),
									to: numeric.nullish(),
									amount: numeric.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			maxNightCountToApplyOn: numeric.nullish(),
		})
		.nullish(),
	channelConfig: z
		.array(
			z.looseObject({
				channel: z.string().nullish(),
				userConfig: z
					.looseObject({ syncSelection: z.string().nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	channelOverrides: z.array(outChannelOverride).nullish(),
	isInclusive: z.boolean().nullish(),
	isDeleted: z.boolean().nullish(),
});
const inChannelOverride = z.strictObject({
	channel: z
		.enum([
			'manual',
			'airbnb',
			'airbnb2',
			'rentalsUnited',
			'bookingCom',
			'expedia',
			'homeAway',
			'agoda',
			'tripAdvisor',
			'homeaway2',
			'siteMinder',
			'bookingPal',
			'vrboLite',
			'homesVillasByMarriott',
			'aabode',
			'alephStay',
			'alohacamp',
			'amaSelections',
			'allogio',
			'altoVita',
			'alluraDirect',
			'angells',
			'anystaysCom',
			'avantiFloridaVillas',
			'awaze',
			'beachguide',
			'belVilla',
			'bluegroundNestpick',
			'bnbFinder',
			'boarding',
			'bookingPalGcm',
			'bookripe',
			'boutiquehomeCom',
			'bydays',
			'byndhomesCom',
			'bynd',
			'capitalOne',
			'casago',
			'cityReference',
			'cockpit',
			'cocoonr',
			'check24',
			'crewDogs',
			'cuddlyNest',
			'desVu',
			'dormis',
			'easyReserve',
			'ecbyo',
			'emeraldCoast',
			'etravel',
			'feratel',
			'findRentals',
			'flato',
			'floridaPanhandleCom',
			'floridaRentals',
			'flowOne',
			'furnishedFinder',
			'gensDeConfiance',
			'getawayGoGo',
			'glampingHub',
			'golfhom',
			'golivly',
			'gonesto',
			'googleVacationRentals',
			'got2Go',
			'groupRentals',
			'guestSmiles',
			'hawaiianIslandsCom',
			'helloLanding',
			'hiSite',
			'holidaySwap',
			'holidu',
			'homeToGo',
			'hopper',
			'hostelworld',
			'hotelbeds',
			'hotelsCombined',
			'houfy',
			'housingAnywhere',
			'houseStay',
			'housingPanda',
			'HVN',
			'hyperguest',
			'inntopia',
			'invenioHomes',
			'jet2',
			'keyCo',
			'lakeCom',
			'leaderstay',
			'lively',
			'livianaCo',
			'livily',
			'livjaza',
			'luxico',
			'luxuryEscapes',
			'maeva',
			'makeMyTrip',
			'mirai',
			'mrMrsSmith',
			'muchosol',
			'mysaGlobal',
			'nesto',
			'netAffinity',
			'nezt',
			'nuitee',
			'ohStay',
			'oliversTravels',
			'onefinestay',
			'onsStay',
			'papVacances',
			'perDiemPads',
			'plumGuide',
			'priceTravelCom',
			'radius',
			'rakutenStayInc',
			'reconline',
			'rentalsCombined',
			'rentalEscapes',
			'rentalz',
			'renters',
			'reserva',
			'revato',
			'roibos',
			'roomly',
			'roveTravel',
			'sabreSynxis',
			'silverdoor',
			'situCom',
			'skiCom',
			'skyesCottages',
			'smilingHouse',
			'smokyMountainCom',
			'snowbird',
			'soujourn',
			'spacestCom',
			'square',
			'stay',
			'staythereAi',
			'stayHvn',
			'stayLonger',
			'stayOne',
			'staySense',
			'stugaCa',
			'szallas',
			'theDyrt',
			'theMaimonGroup',
			'theQuintessCollection',
			'topVillas',
			'torontoBoutiqueApartments',
			'traveloka',
			'travelStaytion',
			'travelWithAspectCom',
			'travina',
			'tripco',
			'tripCom',
			'tripCom2',
			'traum',
			'tropicalEscape',
			'trustedStays',
			'tuiVillas',
			'unwindLuxury',
			'vacasa',
			'vacationFinder',
			'vacationRenter',
			'vacayHome',
			'vacayMyWay',
			'viajesElCorteIngles',
			'vidle',
			'villaFinder',
			'villaway',
			'villaTracker',
			'vivreStays',
			'wander',
			'weski',
			'weChalet',
			'whimstay',
			'yourIdealOffice',
			'zaaer',
		])
		.describe(
			'The booking channel this override applies to (e.g. Airbnb, Booking.com). Each channel can only appear once per tax.',
		),
	isEnabled: z
		.boolean()
		.optional()
		.describe(
			'Whether this tax is active for the specified channel. When set to false, the tax will not be applied to reservations from this channel. Defaults to true if not provided.',
		),
	name: z
		.string()
		.optional()
		.describe(
			"A custom display name for this tax on the specified channel. If not provided, the tax's default name is used.",
		),
	isInclusive: z
		.boolean()
		.optional()
		.describe(
			"Whether the tax should be treated as inclusive for this channel. If not provided, the tax's default inclusive setting is used.",
		),
	isAppliedByDefault: z
		.boolean()
		.optional()
		.describe(
			"Whether the tax is automatically pre-deducted from the accommodation fare for this channel override. If not provided, the tax's default setting is used. Only allowed when this override's channel is 'airbnb2' or 'manual'.",
		),
	appliedByDefaultOnChannels: z.array(z.enum(['manual', 'airbnb2'])).optional(),
});
const outUser = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	email: z.string().nullish(),
	emails: z.array(z.string()).nullish(),
	firstName: z.string().nullish(),
	userStartedUpdateEmailFlow: z.boolean().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	title: z.string().nullish(),
	timezone: z.string().nullish(),
	picture: z
		.looseObject({
			thumbnail: z.string().nullish(),
			regular: z.string().nullish(),
			large: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.string()).nullish(),
	lastActivityTime: numeric.nullish(),
	phone: z.string().nullish(),
	phones: z.array(z.string()).nullish(),
	preferredContactMethod: z.string().nullish(),
	noteBeforeContacting: z.string().nullish(),
	notes: z.string().nullish(),
	favs: z.looseObject({ views: z.array(z.string()).nullish() }).nullish(),
	displayLanguage: z.string().nullish(),
	settings: z
		.looseObject({
			notifications: z
				.looseObject({
					subscriptions: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								name: z.string().nullish(),
								targets: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	roles: z
		.array(
			z.looseObject({
				roleId: reference.nullish(),
				listingIds: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const outRole = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	updatedAt: z.string().nullish(),
	icon: numeric.nullish(),
});
const outPayoutMethod4 = z.looseObject({
	accountHolderName: z.string().nullish(),
	bankName: z.string().nullish(),
	accountNumber: z.string().nullish(),
	routingNumber: z.string().nullish(),
	type: z.string().nullish(),
	accountType: z.string().nullish(),
	accountHolderType: z.string().nullish(),
	bsbCode: z.string().nullish(),
	sortCode: z.string().nullish(),
	businessAddress: z
		.looseObject({
			street: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
			stateProvince: z.string().nullish(),
			zipCode: z.string().nullish(),
		})
		.nullish(),
});
const outResult = z.looseObject({
	id: reference.nullish(),
	company: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	phone: z.array(z.string()).nullish(),
	email: z.array(z.string()).nullish(),
	address: z.string().nullish(),
	code: z.string().nullish(),
	notes: z.string().nullish(),
	payoutMethod: outPayoutMethod4.nullish(),
});
const outVendor = z.looseObject({
	_id: reference.nullish(),
	company: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	fullName: z.string().nullish(),
	phone: z.array(z.string()).nullish(),
	email: z.array(z.string()).nullish(),
	address: z.string().nullish(),
	code: z.string().nullish(),
	notes: z.string().nullish(),
	payoutMethod: z
		.looseObject({
			accountHolderName: z.string().nullish(),
			bankName: z.string().nullish(),
			accountNumber: z.string().nullish(),
			routingNumber: z.string().nullish(),
			type: z.string().nullish(),
			accountType: z.string().nullish(),
			accountHolderType: z.string().nullish(),
			bsbCode: z.string().nullish(),
			sortCode: z.string().nullish(),
			businessAddress: z
				.looseObject({
					street: z.string().nullish(),
					country: z.string().nullish(),
					city: z.string().nullish(),
					stateProvince: z.string().nullish(),
					zipCode: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const inBusinessAddres = z.strictObject({
	street: z.string().describe('Street address.'),
	country: z.string().describe('Country code or full country name.'),
	city: z.string().describe('City name.'),
	stateProvince: z.string().describe('State, province or region.'),
	zipCode: z.string().describe('ZIP code.'),
});
const outData2 = z.looseObject({
	id: reference.nullish(),
	payoutDate: z.string().nullish(),
	createdAt: z.string().nullish(),
	entityName: z.string().nullish(),
	cashAccount: z.string().nullish(),
	checkNumber: z.string().nullish(),
	payoutMethod: z.string().nullish(),
	payoutStatus: z.string().nullish(),
	referenceNumber: z.string().nullish(),
	accountNumber: z.string().nullish(),
	bankNumber: z.string().nullish(),
});
const outAttachment6 = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	urlThumbnail: z.string().nullish(),
	uploadedBy: z.string().nullish(),
	uploadedAt: numeric.nullish(),
	originalFilename: z.string().nullish(),
	originalExtension: z.string().nullish(),
});
const outNriComposition2 = z.looseObject({
	id: reference.nullish(),
	label: z.string().nullish(),
	normalType: z.string().nullish(),
	secondIdentifier: z.string().nullish(),
	directionalType: z.string().nullish(),
	externalId: reference.nullish(),
});
const outSplit2 = z.looseObject({
	id: reference.nullish(),
	leftEntityType: z.string().nullish(),
	leftEntityId: reference.nullish(),
	leftAmount: z.string().nullish(),
	rightEntityType: z.string().nullish(),
	rightEntityId: reference.nullish(),
	rightAmount: z.string().nullish(),
	amountType: z.string().nullish(),
	matchingReservationStatus: z.string().nullish(),
	matchingReservationSource: z.string().nullish(),
	matchingReservationPlatform: z.string().nullish(),
	matchingReservationPersona: z.string().nullish(),
	revenueRecognitionDateType: z.string().nullish(),
	payOwnersInSameCalendarYear: z.boolean().nullish(),
	isCancellationSplit: z.boolean().nullish(),
	pmcMarkupAmount: z.string().nullish(),
});
const outVatOcConfig2 = z.looseObject({
	id: reference.nullish(),
	percent: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	categoryId: reference.nullish(),
	categoryName: z.string().nullish(),
	isCancellationConfig: z.boolean().nullish(),
});
const outDefaultRule2 = z.looseObject({
	id: reference.nullish(),
	clientUid: z.string().nullish(),
	ruleType: z.string().nullish(),
	label: z.string().nullish(),
	normalType: z.string().nullish(),
	secondIdentifier: z.string().nullish(),
	directionalType: z.string().nullish(),
	splits: z.array(outSplit2).nullish(),
	vatOcConfigs: z.array(outVatOcConfig2).nullish(),
});
const outPillar2 = z.looseObject({
	id: reference.nullish(),
	businessModelId: reference.nullish(),
	pillarType: z.string().nullish(),
	customerAccountId: reference.nullish(),
	createdAt: z.string().nullish(),
	nriCompositions: z.array(outNriComposition2).nullish(),
	defaultRule: z
		.looseObject({
			id: reference.nullish(),
			clientUid: z.string().nullish(),
			ruleType: z.string().nullish(),
			label: z.string().nullish(),
			normalType: z.string().nullish(),
			secondIdentifier: z.string().nullish(),
			directionalType: z.string().nullish(),
			splits: z.array(outSplit2).nullish(),
			vatOcConfigs: z.array(outVatOcConfig2).nullish(),
		})
		.nullish(),
	rules: z.array(outDefaultRule2).nullish(),
});
const inNriComposition = z.strictObject({
	id: identifier.optional().describe('Composition row id. Omit on create.'),
	label: z
		.string()
		.nullable()
		.optional()
		.describe('Display label for the NRI line.'),
	normalType: z
		.enum([
			'AF',
			'AFO',
			'CF',
			'CMS',
			'LT',
			'CT',
			'TT',
			'GST',
			'VAT',
			'TAX',
			'LGT',
			'OT',
			'TOT',
			'ST',
			'COT',
			'OCT',
			'TRT',
			'HSHAT',
			'HST',
			'MAT',
			'TAF',
			'PCM',
			'CM',
			'AFE',
			'CCP',
			'GPC',
			'RR',
			'BPF',
			'PR',
			'RF',
			'PE',
			'OC',
			'EXNRI',
			'PI',
			'CFE',
			'VATOC',
			'VATOCA',
			'VATPE',
			'SDC',
			'SDCP',
			'ARC',
			'LOSD',
			'GCD',
			'CO',
			'PRO',
			'TAXD',
			'AFED',
			'EPF',
			'AFWD',
			'MAR',
			'MARF',
		])
		.nullable()
		.optional()
		.describe(
			'Charge code included in this NRI line (e.g. `AF` for accommodation fare, `CF` for cleaning fee).',
		),
	secondIdentifier: z
		.enum([
			'ACTIVITIES',
			'ADDITIONAL_BED',
			'ADDITIONAL_CHARGE',
			'AIR_CONDITIONING',
			'BABY_BED',
			'BEVERAGE',
			'BOOKING_FEE',
			'BREAKFAST',
			'BUSINESS_CENTER',
			'CAR_RENTAL',
			'CHEF',
			'CLEANING',
			'CLUB_CARD',
			'COMMISSION_CHARGE',
			'COMMUNITY',
			'CONCIERGE',
			'CREDIT_CARD_PROCESSING_FEE',
			'DAMAGE_CHARGE',
			'DAMAGE_WAIVER',
			'DEPOSIT',
			'DIRECT_SERVICE',
			'DOCK_FEE',
			'EARLY_CHECK_IN',
			'EARLY_CHECKOUT',
			'ELECTRICITY',
			'EQUIPMENT_RENTAL',
			'FLIGHTS',
			'FOOD',
			'GIFT_BASKET',
			'GOLF_CART_RENTAL',
			'GUEST_SERVICE',
			'GUESTY_BASIC_TRAVEL_COVERAGE',
			'GUESTY_EXTENDED_TRAVEL_COVERAGE',
			'GUESTY_SHIELD',
			'HEATING',
			'HOMEOWNERS_ASSOCIATION',
			'HOT_TUB',
			'HOUSEKEEPING',
			'INSURANCE',
			'PROPERTY_INSURANCE',
			'INTERNET',
			'LATE_CHECK_IN',
			'LATE_CHECKOUT',
			'LAUNDRY',
			'LINENS',
			'MANAGEMENT',
			'MEAL',
			'MEET_AND_GREET',
			'MINIBAR',
			'MISCELLANEOUS',
			'OIL',
			'PARKING',
			'PAYMENT_FEE',
			'PET',
			'POOL',
			'POOL_HEATING',
			'RESERVATION_FEE',
			'RESORT',
			'SERVICE',
			'SHIPPING',
			'SPA',
			'TOILETRIES',
			'TOTAL_PAYOUT_BASED',
			'TOUR',
			'TOWELS',
			'TRANSFER',
			'TRANSPORTATION',
			'UTILITY_FEE',
			'VALET',
			'VIP_SERVICES',
			'WATER',
			'WELLNESS',
			'WIFI',
			'WOOD',
			'OTHER',
		])
		.nullable()
		.optional()
		.describe(
			'Additional-fee identifier when `normalType` is `AFE` (e.g. `PET`, `WIFI`, `EARLY_CHECK_IN`).',
		),
	directionalType: z
		.enum(['income', 'expense'])
		.describe('Whether the NRI line is income or expense.'),
	externalId: identifier
		.nullable()
		.optional()
		.describe('Identifier of this NRI line in an external system.'),
});
const inSplit = z.strictObject({
	id: identifier.optional().describe('Split row id. Omit on create.'),
	leftEntityType: z
		.enum(['Guest', 'Owner', 'PMC', 'Vendor', 'GOV', 'Channel'])
		.describe(
			'Party type. `Guest`: the guest of the reservation. `Owner`: the property owner. `PMC`: the property management company running the business model. `Vendor`: an external vendor, identified by the entity id. `GOV`: government, the destination of tax charges.',
		),
	leftEntityId: identifier
		.nullable()
		.optional()
		.describe(
			'Id of the left party entity, when the party is a specific entity.',
		),
	leftAmount: z
		.string()
		.describe(
			'Left party share. For `percent` splits, a fraction of 1 (`0.7000` = 70%); for `fixed` splits, an amount in the account currency. Decimal string with 4 decimals; numbers are accepted on write.',
		),
	rightEntityType: z
		.enum(['Guest', 'Owner', 'PMC', 'Vendor', 'GOV', 'Channel'])
		.describe(
			'Party type. `Guest`: the guest of the reservation. `Owner`: the property owner. `PMC`: the property management company running the business model. `Vendor`: an external vendor, identified by the entity id. `GOV`: government, the destination of tax charges.',
		),
	rightEntityId: identifier
		.nullable()
		.optional()
		.describe(
			'Id of the right party entity, when the party is a specific entity.',
		),
	rightAmount: z
		.string()
		.describe(
			'Right party share. For `percent` splits, a fraction of 1 (`0.7000` = 70%); for `fixed` splits, an amount in the account currency. Decimal string with 4 decimals; numbers are accepted on write.',
		),
	amountType: z
		.enum(['fixed', 'percent', 'tpli_proportional'])
		.describe(
			'Split mode: `fixed` (monetary amount in the account currency), `percent` (fraction of 1), or `tpli_proportional` (party shares taken from the base invoice item the tax applies to).',
		),
	matchingReservationSource: z
		.string()
		.nullable()
		.optional()
		.describe('Reservation source this split matches.'),
	matchingReservationPlatform: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Reservation platform this split matches, or null for any platform.',
		),
	revenueRecognitionDateType: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Date that triggers revenue recognition for this split, or null when not set.',
		),
	payOwnersInSameCalendarYear: z
		.boolean()
		.optional()
		.describe(
			'Left out, it becomes false. When true, owner payout for this split stays in the reservation calendar year.',
		),
	isCancellationSplit: z
		.boolean()
		.optional()
		.describe(
			'Left out, it becomes false. When true, this split applies to cancelled reservations.',
		),
	pmcMarkupAmount: z
		.string()
		.nullable()
		.optional()
		.describe(
			"PMC markup amount on this split, as a decimal string. Amount in the account's currency.",
		),
});
const inVatOcConfig = z.strictObject({
	id: identifier
		.optional()
		.describe('VAT owner-charge config row id. Omit on create.'),
	percent: z
		.string()
		.describe(
			'VAT rate applied to the owner charge as a fraction of 1 (`0.12000` = 12%). Decimal string with up to 5 decimals; numbers are accepted on write.',
		),
	name: z
		.string()
		.describe('Display name of the VAT owner-charge configuration.'),
	description: z
		.string()
		.nullable()
		.optional()
		.describe('Optional description of the VAT configuration.'),
	categoryId: identifier
		.nullable()
		.optional()
		.describe('Accounting category id for the VAT owner charge.'),
	categoryName: z
		.string()
		.nullable()
		.optional()
		.describe('Display name of the accounting category.'),
});
const inDefaultRule = z.strictObject({
	id: identifier.optional().describe('Rule row id. Omit on create.'),
	clientUid: z
		.string()
		.describe('Stable client-side key for this rule within the pillar.'),
	ruleType: z
		.enum([
			'accommodation_fare_split',
			'cleaning_fee_markup',
			'generic_split',
			'expense_split',
			'net_rental_income',
			'security_deposit_charge',
			'air_bnb_resolution_center',
			'nightly_discount',
			'nightly_deduction',
		])
		.describe(
			'Charge-engine strategy for this rule (e.g. `accommodation_fare_split` for accommodation fare, `cleaning_fee_markup` for the cleaning fee, `generic_split` for additional fees).',
		),
	label: z
		.string()
		.nullable()
		.optional()
		.describe('Display label for the rule.'),
	normalType: z
		.enum([
			'AF',
			'AFO',
			'CF',
			'CMS',
			'LT',
			'CT',
			'TT',
			'GST',
			'VAT',
			'TAX',
			'LGT',
			'OT',
			'TOT',
			'ST',
			'COT',
			'OCT',
			'TRT',
			'HSHAT',
			'HST',
			'MAT',
			'TAF',
			'PCM',
			'CM',
			'AFE',
			'CCP',
			'GPC',
			'RR',
			'BPF',
			'PR',
			'RF',
			'PE',
			'OC',
			'EXNRI',
			'PI',
			'CFE',
			'VATOC',
			'VATOCA',
			'VATPE',
			'SDC',
			'SDCP',
			'ARC',
			'LOSD',
			'GCD',
			'CO',
			'PRO',
			'TAXD',
			'AFED',
			'EPF',
			'AFWD',
			'MAR',
			'MARF',
		])
		.nullable()
		.optional()
		.describe(
			'Guesty invoice / charge code this rule applies to (e.g. `AF` for accommodation fare, `CF` for cleaning fee).',
		),
	secondIdentifier: z
		.enum([
			'ACTIVITIES',
			'ADDITIONAL_BED',
			'ADDITIONAL_CHARGE',
			'AIR_CONDITIONING',
			'BABY_BED',
			'BEVERAGE',
			'BOOKING_FEE',
			'BREAKFAST',
			'BUSINESS_CENTER',
			'CAR_RENTAL',
			'CHEF',
			'CLEANING',
			'CLUB_CARD',
			'COMMISSION_CHARGE',
			'COMMUNITY',
			'CONCIERGE',
			'CREDIT_CARD_PROCESSING_FEE',
			'DAMAGE_CHARGE',
			'DAMAGE_WAIVER',
			'DEPOSIT',
			'DIRECT_SERVICE',
			'DOCK_FEE',
			'EARLY_CHECK_IN',
			'EARLY_CHECKOUT',
			'ELECTRICITY',
			'EQUIPMENT_RENTAL',
			'FLIGHTS',
			'FOOD',
			'GIFT_BASKET',
			'GOLF_CART_RENTAL',
			'GUEST_SERVICE',
			'GUESTY_BASIC_TRAVEL_COVERAGE',
			'GUESTY_EXTENDED_TRAVEL_COVERAGE',
			'GUESTY_SHIELD',
			'HEATING',
			'HOMEOWNERS_ASSOCIATION',
			'HOT_TUB',
			'HOUSEKEEPING',
			'INSURANCE',
			'PROPERTY_INSURANCE',
			'INTERNET',
			'LATE_CHECK_IN',
			'LATE_CHECKOUT',
			'LAUNDRY',
			'LINENS',
			'MANAGEMENT',
			'MEAL',
			'MEET_AND_GREET',
			'MINIBAR',
			'MISCELLANEOUS',
			'OIL',
			'PARKING',
			'PAYMENT_FEE',
			'PET',
			'POOL',
			'POOL_HEATING',
			'RESERVATION_FEE',
			'RESORT',
			'SERVICE',
			'SHIPPING',
			'SPA',
			'TOILETRIES',
			'TOTAL_PAYOUT_BASED',
			'TOUR',
			'TOWELS',
			'TRANSFER',
			'TRANSPORTATION',
			'UTILITY_FEE',
			'VALET',
			'VIP_SERVICES',
			'WATER',
			'WELLNESS',
			'WIFI',
			'WOOD',
			'OTHER',
		])
		.nullable()
		.optional()
		.describe(
			'Additional-fee identifier that narrows the charge when `normalType` is `AFE` (e.g. `PET`, `WIFI`, `EARLY_CHECK_IN`). Used with the `generic_split` rule type.',
		),
	directionalType: z
		.enum(['income', 'expense'])
		.optional()
		.describe('Whether the rule is income or expense.'),
	splits: z
		.array(inSplit)
		.describe(
			'At least one split required per rule. Immutable: the submitted array replaces the whole list; omitted splits are not kept in the new version.',
		),
	vatOcConfigs: z
		.array(inVatOcConfig)
		.optional()
		.describe(
			"VAT configuration of the rule's owner charges, one entry per configuration. Immutable: the submitted array replaces the whole list; omitted entries are not kept in the new version.",
		),
});
const inPillar = z.strictObject({
	id: identifier
		.optional()
		.describe('Pillar row id. Omit on create; present on GET/POST responses.'),
	businessModelId: identifier
		.optional()
		.describe('Parent business model version id (read-only on responses).'),
	pillarType: z
		.enum(['nri', 'commission', 'fees', 'taxes', 'deductions'])
		.describe('One of the five fixed pillar types.'),
	nriCompositions: z
		.array(inNriComposition)
		.optional()
		.describe(
			'Required for `nri` pillar; defines net-rent line items. Immutable: the submitted array replaces the whole list; omitted items are not kept in the new version.',
		),
	defaultRule: z
		.strictObject({
			id: identifier.optional().describe('Rule row id. Omit on create.'),
			clientUid: z
				.string()
				.describe('Stable client-side key for this rule within the pillar.'),
			ruleType: z
				.enum([
					'accommodation_fare_split',
					'cleaning_fee_markup',
					'generic_split',
					'expense_split',
					'net_rental_income',
					'security_deposit_charge',
					'air_bnb_resolution_center',
					'nightly_discount',
					'nightly_deduction',
				])
				.describe(
					'Charge-engine strategy for this rule (e.g. `accommodation_fare_split` for accommodation fare, `cleaning_fee_markup` for the cleaning fee, `generic_split` for additional fees).',
				),
			label: z
				.string()
				.nullable()
				.optional()
				.describe('Display label for the rule.'),
			normalType: z
				.enum([
					'AF',
					'AFO',
					'CF',
					'CMS',
					'LT',
					'CT',
					'TT',
					'GST',
					'VAT',
					'TAX',
					'LGT',
					'OT',
					'TOT',
					'ST',
					'COT',
					'OCT',
					'TRT',
					'HSHAT',
					'HST',
					'MAT',
					'TAF',
					'PCM',
					'CM',
					'AFE',
					'CCP',
					'GPC',
					'RR',
					'BPF',
					'PR',
					'RF',
					'PE',
					'OC',
					'EXNRI',
					'PI',
					'CFE',
					'VATOC',
					'VATOCA',
					'VATPE',
					'SDC',
					'SDCP',
					'ARC',
					'LOSD',
					'GCD',
					'CO',
					'PRO',
					'TAXD',
					'AFED',
					'EPF',
					'AFWD',
					'MAR',
					'MARF',
				])
				.nullable()
				.optional()
				.describe(
					'Guesty invoice / charge code this rule applies to (e.g. `AF` for accommodation fare, `CF` for cleaning fee).',
				),
			secondIdentifier: z
				.enum([
					'ACTIVITIES',
					'ADDITIONAL_BED',
					'ADDITIONAL_CHARGE',
					'AIR_CONDITIONING',
					'BABY_BED',
					'BEVERAGE',
					'BOOKING_FEE',
					'BREAKFAST',
					'BUSINESS_CENTER',
					'CAR_RENTAL',
					'CHEF',
					'CLEANING',
					'CLUB_CARD',
					'COMMISSION_CHARGE',
					'COMMUNITY',
					'CONCIERGE',
					'CREDIT_CARD_PROCESSING_FEE',
					'DAMAGE_CHARGE',
					'DAMAGE_WAIVER',
					'DEPOSIT',
					'DIRECT_SERVICE',
					'DOCK_FEE',
					'EARLY_CHECK_IN',
					'EARLY_CHECKOUT',
					'ELECTRICITY',
					'EQUIPMENT_RENTAL',
					'FLIGHTS',
					'FOOD',
					'GIFT_BASKET',
					'GOLF_CART_RENTAL',
					'GUEST_SERVICE',
					'GUESTY_BASIC_TRAVEL_COVERAGE',
					'GUESTY_EXTENDED_TRAVEL_COVERAGE',
					'GUESTY_SHIELD',
					'HEATING',
					'HOMEOWNERS_ASSOCIATION',
					'HOT_TUB',
					'HOUSEKEEPING',
					'INSURANCE',
					'PROPERTY_INSURANCE',
					'INTERNET',
					'LATE_CHECK_IN',
					'LATE_CHECKOUT',
					'LAUNDRY',
					'LINENS',
					'MANAGEMENT',
					'MEAL',
					'MEET_AND_GREET',
					'MINIBAR',
					'MISCELLANEOUS',
					'OIL',
					'PARKING',
					'PAYMENT_FEE',
					'PET',
					'POOL',
					'POOL_HEATING',
					'RESERVATION_FEE',
					'RESORT',
					'SERVICE',
					'SHIPPING',
					'SPA',
					'TOILETRIES',
					'TOTAL_PAYOUT_BASED',
					'TOUR',
					'TOWELS',
					'TRANSFER',
					'TRANSPORTATION',
					'UTILITY_FEE',
					'VALET',
					'VIP_SERVICES',
					'WATER',
					'WELLNESS',
					'WIFI',
					'WOOD',
					'OTHER',
				])
				.nullable()
				.optional()
				.describe(
					'Additional-fee identifier that narrows the charge when `normalType` is `AFE` (e.g. `PET`, `WIFI`, `EARLY_CHECK_IN`). Used with the `generic_split` rule type.',
				),
			directionalType: z
				.enum(['income', 'expense'])
				.optional()
				.describe('Whether the rule is income or expense.'),
			splits: z
				.array(inSplit)
				.describe(
					'At least one split required per rule. Immutable: the submitted array replaces the whole list; omitted splits are not kept in the new version.',
				),
			vatOcConfigs: z
				.array(inVatOcConfig)
				.optional()
				.describe(
					"VAT configuration of the rule's owner charges, one entry per configuration. Immutable: the submitted array replaces the whole list; omitted entries are not kept in the new version.",
				),
		})
		.describe('Canonical default rule for this pillar (exactly one).'),
	rules: z
		.array(inDefaultRule)
		.describe(
			'Additional non-default rules for this pillar, may be empty. Immutable: the submitted array replaces the whole list; omitted rules are not kept in the new version.',
		),
});
const inBusinessModel = z.strictObject({
	id: identifier
		.optional()
		.describe(
			'Version id. Read-only: ignored on write, so a GET response can be sent back as is.',
		),
	customerAccountId: identifier
		.optional()
		.describe('Read-only. The account is always taken from the access token.'),
	name: z
		.string()
		.describe(
			'Display name for the business model. Must be unique per account (case-insensitive).',
		),
	description: z
		.string()
		.nullable()
		.optional()
		.describe('Free-text description of the business model.'),
	category: z
		.string()
		.nullable()
		.optional()
		.describe('Category of the business model.'),
	version: z
		.number()
		.int()
		.optional()
		.describe(
			'Read-only. Assigned by the server: 1 on create, then the next number in the chain.',
		),
	status: z
		.enum(['active', 'inactive', 'archived'])
		.optional()
		.describe(
			'Status of the version being created. Defaults to `active`; `inactive` is rejected (older versions become `inactive` automatically). On create only `active` is allowed.',
		),
	scopeMode: z
		.enum(['CHECK_IN', 'CHECK_OUT', 'NIGHTLY'])
		.optional()
		.describe(
			'Which reservation date decides whether the business model applies, compared with `activationDate`: the check-in date for `CHECK_IN`, the check-out date for `CHECK_OUT` and `NIGHTLY`. `NIGHTLY` also withholds the charges recognized before the activation day, one by one (excluding payment and cash charges).',
		),
	nriCalculationBasis: z
		.enum(['NET', 'GROSS'])
		.optional()
		.describe(
			'Whether net rental income is based on amounts that exclude taxes (`NET`) or include the taxes derived from the included items (`GROSS`). Defaults to `NET`.',
		),
	includeGstAndVatForAf: z
		.boolean()
		.optional()
		.describe(
			'Left out, it becomes false. Whether GST and VAT on the accommodation fare are included in net rental income. Ignored (stored as false) when `nriCalculationBasis` is `GROSS`.',
		),
	minimumPmcCommission: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Minimum PMC commission amount, as a decimal string (numbers are accepted on write). Amount in the account's currency.",
		),
	activationDate: moment
		.optional()
		.describe(
			'ISO-8601 date-time from which the business model applies to reservations (see `scopeMode`). Check-in and check-out dates are read in the listing timezone; the activation day is read in the account timezone, or in the listing timezone when the account has none.',
		),
	createdAt: moment.optional().describe('Read-only. Ignored on write.'),
	updatedAt: moment.optional().describe('Read-only. Ignored on write.'),
	createdByUserId: identifier
		.optional()
		.describe(
			'Read-only. Author of this version, taken from the access token on every write: the id of the user of the token, or a fixed system id when the token has no user.',
		),
	createdByUser: z
		.string()
		.optional()
		.describe(
			'Read-only. Display name of the author of this version (`Open API` when the token carries no user).',
		),
	pillars: z
		.array(inPillar)
		.describe(
			'Exactly five pillars (`nri`, `commission`, `fees`, `taxes`, `deductions`). Each must include `defaultRule` with at least one split; NRI requires `nriCompositions`. Immutable: the submitted array replaces the whole list; omitted pillars are not kept in the new version.',
		),
});
const outData = z.looseObject({
	businessModelId: reference.nullish(),
	reservationId: reference.nullish(),
	listingId: reference.nullish(),
	accountingRecognitionMode: z.string().nullish(),
	processingTrigger: z.string().nullish(),
	processedAt: z.string().nullish(),
});

const accountGetInput = z.strictObject({});
const accountCustomFieldsListInput = z.strictObject({
	id: segment.describe('Guesty account ID or `me`'),
});
const accountCustomFieldsGetInput = z.strictObject({
	id: segment.describe('Guesty account ID or `me`'),
	field_id: segment.describe('Custom field id'),
});
const accountCustomFieldsCreateInput = z.strictObject({
	id: segment.describe('Guesty account ID or `me`'),
	body: z.strictObject({
		customFields: z
			.array(
				z.union([
					z.strictObject({
						isPublic: z
							.boolean()
							.describe(
								'Indicates whether the custom field is visible to all users or only those with custom field permissions.',
							),
						isRequired: z
							.boolean()
							.optional()
							.describe(
								'Whether a value must be supplied for this field. Applies to reservation custom fields only — it is ignored for listing custom fields, which the Guesty UI always creates with `isRequired: false`. Sending `isRequired: true` together with `isPublic: false` is rejected with a 400.',
							),
						key: z
							.string()
							.describe('The plain text display name of the custom field'),
						object: z
							.enum(['listing', 'reservation'])
							.describe(
								'Whether the custom field is for listings or reservations',
							),
						options: z
							.array(z.string())
							.describe('Your custom list of options for the enum field type.'),
						type: z
							.enum(['enum'])
							.describe(
								"Indicates that this custom field accepts a value from list of options that you've defined. The 'options' property will contain the list of available options.",
							),
					}),
					z.strictObject({
						isPublic: z
							.boolean()
							.describe(
								'Indicates whether the custom field is visible to all users or only those with custom field permissions.',
							),
						isRequired: z
							.boolean()
							.optional()
							.describe(
								'Whether a value must be supplied for this field. Applies to reservation custom fields only — it is ignored for listing custom fields, which the Guesty UI always creates with `isRequired: false`. Sending `isRequired: true` together with `isPublic: false` is rejected with a 400.',
							),
						key: z
							.string()
							.describe('The plain text display name of the custom field'),
						object: z
							.enum(['listing', 'reservation'])
							.describe(
								'Whether the custom field is for listings or reservations',
							),
						options: z
							.array(z.string())
							.optional()
							.describe(
								"Not supplied by the caller for these field types. For `type: user` the system populates the options internally with the account's users; the API response still returns an empty array for such fields, which does not mean the account has no users.",
							),
						type: z
							.enum([
								'boolean',
								'contact',
								'date',
								'dayofweek',
								'longtext',
								'number',
								'text',
								'time',
								'user',
							])
							.describe(
								'The data type of the custom field. Indicates the type of content that can be input into the field. The "Team member" option in the Guesty UI creates a field of type `user` — there is no separate `team_member` type, and both produce the same result.',
							),
					}),
				]),
			)
			.optional()
			.describe('Custom Fields Array: all new fields'),
	}),
});
const accountCustomFieldsReplaceAllInput = z.strictObject({
	id: segment.describe('Guesty account ID or `me`'),
	body: z.strictObject({
		customFields: z
			.array(
				z.strictObject({
					isPublic: z
						.boolean()
						.optional()
						.describe(
							'Indicates whether the custom field is visible to all users or only those with custom field permissions.',
						),
					isRequired: z
						.boolean()
						.optional()
						.describe(
							'Whether a value must be supplied for this field. Applies to reservation custom fields only — it is ignored for listing custom fields, which the Guesty UI always creates with `isRequired: false`. Sending `isRequired: true` together with `isPublic: false` is rejected with a 400.',
						),
					key: z
						.string()
						.optional()
						.describe('The plain text display name of the custom field'),
					object: z
						.enum(['listing', 'reservation'])
						.optional()
						.describe(
							'Whether the custom field is for listings or reservations',
						),
					options: z
						.array(z.string())
						.optional()
						.describe('Your custom list of options for the enum field type.'),
					type: z
						.enum(['enum'])
						.optional()
						.describe(
							"Indicates that this custom field accepts a value from list of options that you've defined. The 'options' property will contain the list of available options.",
						),
					fieldId: identifier.describe(
						'The unique identifier of the custom field being updated.',
					),
				}),
			)
			.min(1)
			.describe(
				'**IMPORTANT NOTE:** every existing custom field must be included, not only the ones you are changing. In practice only `options`, `isPublic` and `isRequired` can be modified — `key`, `type` and `object` are immutable and are read from the stored field.',
			),
	}),
});
const accountCustomFieldsDeleteInput = z.strictObject({
	id: segment.describe('Guesty account ID or `me`'),
	field_id: segment.describe('Custom field id'),
});
const integrationsListInput = z.strictObject({
	fields: z
		.string()
		.optional()
		.describe('Selection of fields, separated by space'),
	limit: z
		.number()
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z
		.number()
		.optional()
		.describe(
			'Skip number of records. In case nothing provided so nothing will be skipped',
		),
	sort: z
		.string()
		.optional()
		.describe(
			'Ascending alphabetical sort , use - to descending sort. Default `-active nickname`',
		),
});
const integrationsGetInput = z.strictObject({
	id: segment.describe('Integration ID'),
	fields: z
		.string()
		.optional()
		.describe(
			"Selection of fields, separated by space. When null retrieve the main properties of the object. We recommend always specifying the specific fields you'd like to receive to ensure that you get them. Please see the full list above",
		),
});
const viewsListInput = z.strictObject({
	section: z.string().describe('One of listings, reservations'),
	fields: z
		.string()
		.optional()
		.describe(
			'Selection of fields, separated by space. When null retrieves all object.',
		),
	limit: z.number().optional().describe('25 if you leave it out.'),
	skip: z.number().optional().describe('Pagination'),
});
const viewsGetInput = z.strictObject({
	id: segment.describe('View ID'),
	fields: z
		.string()
		.optional()
		.describe('Selection of fields, separated by space'),
});
const viewsCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().describe('Title for the view.'),
		section: z.string().describe('one of: listings or reservations'),
	}),
});
const viewsUpdateInput = z.strictObject({
	id: segment.describe('View ID'),
	body: z.strictObject({
		title: z.string().optional().describe('Title for the view'),
		filters: z
			.array(
				z.strictObject({
					field: z.string().describe('Subject of the filter'),
					operator: z
						.string()
						.describe(
							'Enhanced comparison operator: $eq, $not, $contains, $notcontains, $gt, $lt, $between',
						),
					value: z.string().describe('Value to filter by.'),
					context: z
						.string()
						.optional()
						.describe(
							'Optional preprocessing. Options are `now`, `createdAt`, `confirmedAt`, `canceledAt`, and `alteredAt`. When given, the date in value is relative to the context.',
						),
				}),
			)
			.optional()
			.describe('Filters applied by this view.'),
		fields: z
			.string()
			.optional()
			.describe('Selection of fields, separated by space'),
		sort: z
			.string()
			.optional()
			.describe("ascending sort, use '-' for descending sort"),
	}),
});
const viewsUpdateSharingInput = z.strictObject({
	id: segment.describe('View ID'),
	body: z.strictObject({
		title: z.string().optional().describe('Title for the view'),
		filters: z
			.array(
				z.strictObject({
					field: z.string().describe('Subject of the filter'),
					operator: z
						.string()
						.describe(
							'Enhanced comparison operator: $eq, $not, $contains, $notcontains, $gt, $lt, $between',
						),
					value: z.string().describe('Value to filter by.'),
					context: z
						.string()
						.optional()
						.describe(
							'Optional preprocessing. Options are `now`, `createdAt`, `confirmedAt`, `canceledAt`, and `alteredAt`. When given, the date in value is relative to the context.',
						),
				}),
			)
			.optional()
			.describe('Filters applied by this view.'),
		fields: z
			.string()
			.optional()
			.describe('Selection of fields, separated by space'),
		sort: z
			.string()
			.optional()
			.describe("ascending sort, use '-' for descending sort"),
		scheduledEmails: z
			.array(
				z.strictObject({
					days: z
						.array(z.number().min(0))
						.optional()
						.describe(
							'Array of numbers 0-6, representing days of the week, where 0 is Sunday and 6 is Saturday',
						),
					recipient: z
						.string()
						.optional()
						.describe('Emails separated by comma'),
					hour: z
						.number()
						.describe('when the report should be sent. E.g, 14 (send at 2pm)'),
				}),
			)
			.optional()
			.describe('Scheduled email reports configured for this view.'),
		shares: z
			.array(
				z.strictObject({
					contactId: identifier
						.optional()
						.describe('Required Contact ID to share with'),
				}),
			)
			.optional()
			.describe('Contacts this view is shared with.'),
	}),
});
const viewsDeleteInput = z.strictObject({ id: segment.describe('View ID') });
const webhooksListInput = z.strictObject({});
const webhooksGetInput = z.strictObject({
	id: segment.describe('Webhook unique Id'),
});
const webhooksCreateInput = z.strictObject({
	body: z.strictObject({
		url: address.describe(
			'The endpoint URL that webhook event payloads are sent to.',
		),
		events: z
			.array(
				z.enum([
					'calendar.updated.v2',
					'guest.created',
					'guest.deleted',
					'guest.updated',
					'listing.new',
					'listing.removed',
					'listing.updated',
					'listing.calendar.updated',
					'payments.authenticationRequired',
					'payments.authorizationHoldFailed',
					'payments.disputes',
					'payments.failed',
					'payments.method.received',
					'payments.overcharged',
					'payments.overcharge.expected',
					'payments.invalidPaymentMethod',
					'payments.overdue',
					'payments.received',
					'payments.refunded',
					'payments.refund.failed',
					'payments.authenticationFailed',
					'payments.invalidBcomCard',
					'payments.invalidSecondBcomCard',
					'reservation.created.v2',
					'reservation.messageSent',
					'reservation.messageReceived',
					'reservation.new',
					'reservation.updated',
					'reservation_update_shortlist',
					'reservation.updated.v2',
					'guest-folio.created',
					'guest-folio.updated',
					'reservation.payments.updated',
					'task.created',
					'task.deleted',
					'task.updated',
				]),
			)
			.min(1)
			.describe(
				'add list of event to register for the provided url. Legacy reservation events (reservation.new, reservation.updated, reservation_update_shortlist) are deprecated and may require temporary allowlist approval.',
			),
	}),
});
const webhooksUpdateInput = z.strictObject({
	id: segment.describe('Webhook ID'),
	body: z.strictObject({
		url: address
			.optional()
			.describe('The endpoint URL that webhook event payloads are sent to.'),
		events: z
			.array(
				z.enum([
					'calendar.updated.v2',
					'guest.created',
					'guest.deleted',
					'guest.updated',
					'listing.new',
					'listing.removed',
					'listing.updated',
					'listing.calendar.updated',
					'payments.authenticationRequired',
					'payments.authorizationHoldFailed',
					'payments.disputes',
					'payments.failed',
					'payments.method.received',
					'payments.overcharged',
					'payments.overcharge.expected',
					'payments.invalidPaymentMethod',
					'payments.overdue',
					'payments.received',
					'payments.refunded',
					'payments.refund.failed',
					'payments.authenticationFailed',
					'payments.invalidBcomCard',
					'payments.invalidSecondBcomCard',
					'reservation.created.v2',
					'reservation.messageSent',
					'reservation.messageReceived',
					'reservation.new',
					'reservation.updated',
					'reservation_update_shortlist',
					'reservation.updated.v2',
					'guest-folio.created',
					'guest-folio.updated',
					'reservation.payments.updated',
					'task.created',
					'task.deleted',
					'task.updated',
				]),
			)
			.min(1)
			.describe(
				'add list of event to register for the provided url. Legacy reservation events (reservation.new, reservation.updated, reservation_update_shortlist) are deprecated and may require temporary allowlist approval.',
			),
	}),
});
const webhooksDeleteInput = z.strictObject({
	id: segment.describe('Webhook ID'),
});
const brandsGetByPropertyInput = z.strictObject({
	propertyId: segment.describe('Property(listing) Id.'),
});
const additionalFeesListForAccountInput = z.strictObject({
	accountPriority: z
		.boolean()
		.optional()
		.describe(
			'When true, the result is reduced to at most one fee per `type`.',
		),
	listingIds: z
		.array(z.string())
		.optional()
		.describe(
			'Requires PAC to be enabled. Returns only account fees assigned to at least one of these listings. Use repeated or comma-separated IDs. Omit to skip filtering; with PAC enabled, an empty value also skips filtering.',
		),
});
const additionalFeesListForListingInput = z.strictObject({
	listingId: segment.describe('Listing ID.'),
});
const additionalFeesCreateForAccountInput = z.strictObject({
	body: z.strictObject({
		targetFee: z
			.enum(['PAYOUT', 'CLEANING_FEE', 'ACCOMMODATION_FARE', 'TOTAL_PAYOUT'])
			.optional()
			.describe(
				'Fee that `value` is a percentage of. Required when `isPercentage` is true; not allowed when it is false.',
			),
		multiplier: z
			.enum([
				'PER_NIGHT',
				'PER_GUEST',
				'PER_GUEST_PER_NIGHT',
				'PER_STAY',
				'PER_PET_PER_STAY',
				'PER_PET_PER_NIGHT',
			])
			.optional()
			.describe(
				'How a fixed fee amount is multiplied across the stay. Required when `isPercentage` is false; not allowed when it is true.',
			),
		minAmount: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
			),
		maxAmount: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
			),
		isMinMaxEnabled: z
			.boolean()
			.optional()
			.describe(
				'[Beta] Whether `minAmount` / `maxAmount` apply. Absent = `false` (limits are stored but not applied). On a channel or source row an absent value follows the fee root. When `true`, at least one of `minAmount` / `maxAmount` is required.',
			),
		isSyncToSupportedChannelsEnabled: z
			.boolean()
			.optional()
			.describe(
				'When true, sync this fee to OTAs/channels that support additional-fee sync.',
			),
		isDeducted: z
			.boolean()
			.optional()
			.describe(
				'When true, the fee is deducted from the accommodation fare (host payout) instead of being charged to the guest on top of it, so the guest total stays the same and the host receives the fare minus this fee (e.g. a management fee withheld from the owner payout).',
			),
		isBundled: z
			.boolean()
			.optional()
			.describe(
				'When true, the fee is bundled into the accommodation price. Without `channelConfigurations`, requires both `isDeducted` and `isSyncToSupportedChannelsEnabled`.',
			),
		isUpsell: z
			.boolean()
			.optional()
			.describe(
				'When true, this fee is offered as a guest upsell; pair with `upsell` content.',
			),
		channelConfigurations: z
			.array(inChannelConfiguration)
			.optional()
			.describe(
				'Per-channel pricing/bundling overrides. When present (even empty), root deduct/bundle rules are skipped and enforced per channel instead. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		sourcesConfigurations: z
			.array(inSourcesConfiguration)
			.optional()
			.describe(
				'Per-source pricing overrides. Each booking source may appear in at most one entry. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		deductedConfiguration: z
			.strictObject({
				isApplyToAll: z
					.boolean()
					.describe(
						'When true, deduction applies to all sources and channels listed below are ignored as filters.',
					),
				sources: z
					.array(z.string())
					.describe(
						'Booking sources where the fee is deducted when `isApplyToAll` is false. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
					),
				channels: z
					.array(z.string())
					.describe(
						'Channels where the fee is deducted when `isApplyToAll` is false. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
					),
			})
			.optional()
			.describe(
				'Which sources/channels the deduction applies to when `isDeducted` is true. On update, the submitted object replaces the stored one, so its `sources` and `channels` lists are replaced, not merged.',
			),
		conditions: z
			.array(
				z.union([
					z.strictObject({
						type: z.enum(['feeTypesExclusion']).describe('Condition type.'),
						value: z
							.array(
								z.enum([
									'ACTIVITIES',
									'ADDITIONAL_BED',
									'ADDITIONAL_CHARGE',
									'AIR_CONDITIONING',
									'BABY_BED',
									'BEVERAGE',
									'BOOKING_FEE',
									'BREAKFAST',
									'BUSINESS_CENTER',
									'CAR_RENTAL',
									'CHEF',
									'CLEANING',
									'CLUB_CARD',
									'COMMISSION_CHARGE',
									'COMMUNITY',
									'CONCIERGE',
									'CREDIT_CARD_PROCESSING_FEE',
									'DAMAGE_CHARGE',
									'DAMAGE_WAIVER',
									'DEPOSIT',
									'DIRECT_SERVICE',
									'DOCK_FEE',
									'EARLY_CHECK_IN',
									'EARLY_CHECKOUT',
									'ELECTRICITY',
									'EQUIPMENT_RENTAL',
									'FLIGHTS',
									'FOOD',
									'GIFT_BASKET',
									'GOLF_CART_RENTAL',
									'GUEST_SERVICE',
									'GUESTY_BASIC_TRAVEL_COVERAGE',
									'GUESTY_EXTENDED_TRAVEL_COVERAGE',
									'GUESTY_SHIELD',
									'HEATING',
									'HOMEOWNERS_ASSOCIATION',
									'HOT_TUB',
									'HOUSEKEEPING',
									'INSURANCE',
									'PROPERTY_INSURANCE',
									'INTERNET',
									'LATE_CHECK_IN',
									'LATE_CHECKOUT',
									'LAUNDRY',
									'LINENS',
									'MANAGEMENT',
									'MEAL',
									'MEET_AND_GREET',
									'MINIBAR',
									'MISCELLANEOUS',
									'OIL',
									'PARKING',
									'PAYMENT_FEE',
									'PET',
									'POOL',
									'POOL_HEATING',
									'RESERVATION_FEE',
									'RESORT',
									'SERVICE',
									'SHIPPING',
									'SPA',
									'TOILETRIES',
									'TOTAL_PAYOUT_BASED',
									'TOUR',
									'TOWELS',
									'TRANSFER',
									'TRANSPORTATION',
									'UTILITY_FEE',
									'VALET',
									'VIP_SERVICES',
									'WATER',
									'WELLNESS',
									'WIFI',
									'WOOD',
								]),
							)
							.describe(
								'Additional fee types to check on the reservation. The fee is applied only when none of these types are already present as additional-fee invoice items.',
							),
					}),
					z.strictObject({
						type: z.enum(['dateRange']).describe('Condition type.'),
						isRecurring: z
							.boolean()
							.describe(
								'When true, date ranges repeat annually for each reservation year between check-in and check-out. When false, `from` and `to` are fixed calendar boundaries.',
							),
						value: z
							.array(
								z.strictObject({
									from: day.describe('Range start date in YYYY-MM-DD format.'),
									to: day.describe(
										'Range end date in YYYY-MM-DD format (inclusive).',
									),
								}),
							)
							.describe(
								'One or more calendar ranges (maximum 10 per condition). Ranges within the same condition and across all `dateRange` conditions must not overlap.',
							),
						overrides: z
							.strictObject({
								value: z
									.number()
									.min(0)
									.describe(
										'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
									),
							})
							.describe(
								'Fee value applied to each reservation night inside a matching range.',
							),
					}),
					z.strictObject({
						type: z.enum(['lengthOfStay']).describe('Condition type.'),
						value: z
							.array(
								z.strictObject({
									from: z
										.number()
										.int()
										.min(1)
										.describe(
											'Minimum reservation length of stay in nights, inclusive.',
										),
									to: z
										.number()
										.int()
										.min(1)
										.describe(
											'Maximum reservation length of stay in nights, inclusive. Must be greater than or equal to `from`.',
										),
								}),
							)
							.describe(
								'One or more stay-length ranges in nights (inclusive). LOS ranges within the same condition and across all `lengthOfStay` conditions must not overlap.',
							),
						overrides: z
							.strictObject({
								value: z
									.number()
									.min(0)
									.describe(
										'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
									),
							})
							.describe(
								'Default fee value when the reservation length of stay matches a configured range, and as the fallback for nights not covered by `dateRange` overrides.',
							),
					}),
				]),
			)
			.optional()
			.describe(
				'Optional rules that control when an additional fee is applied and what value is charged. Each array item must use exactly one condition type (`dateRange`, `lengthOfStay`, or `feeTypesExclusion`). On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		upsell: z
			.strictObject({
				description: z
					.string()
					.optional()
					.describe(
						'Guest-facing upsell description (required when `isUpsell` is true). Maximum 350 characters, counting only the visible text of Markdown links (`[text](url)`), not their URLs.',
					),
				images: z
					.array(
						z.strictObject({
							url: z.string().describe('Public URL of the upsell image.'),
							fileName: z
								.string()
								.optional()
								.describe('Original file name of the upsell image.'),
						}),
					)
					.optional()
					.describe(
						'Optional upsell images (at most one). On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it. Because `upsell` is itself replaced as a whole object, omitting `images` while updating `upsell` removes the stored images.',
					),
			})
			.optional()
			.describe(
				'Guest-facing upsell copy and image. Required content when `isUpsell` is true. On update, the submitted object replaces the stored one; fields and `images` left out of it are removed, not kept.',
			),
		name: z.string().describe('Display name of the additional fee.'),
		type: z
			.enum([
				'ACTIVITIES',
				'ADDITIONAL_BED',
				'ADDITIONAL_CHARGE',
				'AIR_CONDITIONING',
				'BABY_BED',
				'BEVERAGE',
				'BOOKING_FEE',
				'BREAKFAST',
				'BUSINESS_CENTER',
				'CAR_RENTAL',
				'CHEF',
				'CLEANING',
				'CLUB_CARD',
				'COMMISSION_CHARGE',
				'COMMUNITY',
				'CONCIERGE',
				'CREDIT_CARD_PROCESSING_FEE',
				'DAMAGE_CHARGE',
				'DAMAGE_WAIVER',
				'DEPOSIT',
				'DIRECT_SERVICE',
				'DOCK_FEE',
				'EARLY_CHECK_IN',
				'EARLY_CHECKOUT',
				'ELECTRICITY',
				'EQUIPMENT_RENTAL',
				'FLIGHTS',
				'FOOD',
				'GIFT_BASKET',
				'GOLF_CART_RENTAL',
				'GUEST_SERVICE',
				'GUESTY_BASIC_TRAVEL_COVERAGE',
				'GUESTY_EXTENDED_TRAVEL_COVERAGE',
				'GUESTY_SHIELD',
				'HEATING',
				'HOMEOWNERS_ASSOCIATION',
				'HOT_TUB',
				'HOUSEKEEPING',
				'INSURANCE',
				'PROPERTY_INSURANCE',
				'INTERNET',
				'LATE_CHECK_IN',
				'LATE_CHECKOUT',
				'LAUNDRY',
				'LINENS',
				'MANAGEMENT',
				'MEAL',
				'MEET_AND_GREET',
				'MINIBAR',
				'MISCELLANEOUS',
				'OIL',
				'PARKING',
				'PAYMENT_FEE',
				'PET',
				'POOL',
				'POOL_HEATING',
				'RESERVATION_FEE',
				'RESORT',
				'SERVICE',
				'SHIPPING',
				'SPA',
				'TOILETRIES',
				'TOTAL_PAYOUT_BASED',
				'TOUR',
				'TOWELS',
				'TRANSFER',
				'TRANSPORTATION',
				'UTILITY_FEE',
				'VALET',
				'VIP_SERVICES',
				'WATER',
				'WELLNESS',
				'WIFI',
				'WOOD',
			])
			.describe('Additional fee type.'),
		value: z
			.number()
			.min(0)
			.describe(
				'Fee magnitude. When `isPercentage` is true, a percent of `targetFee` (≤ 100). When false, a fixed amount — Listing-level fees use the listing currency; PAC / account-level fees use the account currency.',
			),
		isPercentage: z
			.boolean()
			.describe(
				'When true, `value` is a percent of `targetFee`; when false, `value` is a fixed amount.',
			),
	}),
});
const additionalFeesCreateForListingInput = z.strictObject({
	listingId: segment.describe('Listing ID.'),
	body: z.strictObject({
		listingId: identifier
			.optional()
			.describe(
				'When set, the fee is listing-level (listing currency). When omitted, the fee is PAC / account-level (account currency).',
			),
		targetFee: z
			.enum(['PAYOUT', 'CLEANING_FEE', 'ACCOMMODATION_FARE', 'TOTAL_PAYOUT'])
			.optional()
			.describe(
				'Fee that `value` is a percentage of. Required when `isPercentage` is true; not allowed when it is false.',
			),
		multiplier: z
			.enum([
				'PER_NIGHT',
				'PER_GUEST',
				'PER_GUEST_PER_NIGHT',
				'PER_STAY',
				'PER_PET_PER_STAY',
				'PER_PET_PER_NIGHT',
			])
			.optional()
			.describe(
				'How a fixed fee amount is multiplied across the stay. Required when `isPercentage` is false; not allowed when it is true.',
			),
		minAmount: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
			),
		maxAmount: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
			),
		isMinMaxEnabled: z
			.boolean()
			.optional()
			.describe(
				'[Beta] Whether `minAmount` / `maxAmount` apply. Absent = `false` (limits are stored but not applied). On a channel or source row an absent value follows the fee root. When `true`, at least one of `minAmount` / `maxAmount` is required.',
			),
		isSyncToSupportedChannelsEnabled: z
			.boolean()
			.optional()
			.describe(
				'When true, sync this fee to OTAs/channels that support additional-fee sync.',
			),
		isDeducted: z
			.boolean()
			.optional()
			.describe(
				'When true, the fee is deducted from the accommodation fare (host payout) instead of being charged to the guest on top of it, so the guest total stays the same and the host receives the fare minus this fee (e.g. a management fee withheld from the owner payout).',
			),
		isBundled: z
			.boolean()
			.optional()
			.describe(
				'When true, the fee is bundled into the accommodation price. Without `channelConfigurations`, requires both `isDeducted` and `isSyncToSupportedChannelsEnabled`.',
			),
		isUpsell: z
			.boolean()
			.optional()
			.describe(
				'When true, this fee is offered as a guest upsell; pair with `upsell` content.',
			),
		channelConfigurations: z
			.array(inChannelConfiguration)
			.optional()
			.describe(
				'Per-channel pricing/bundling overrides. When present (even empty), root deduct/bundle rules are skipped and enforced per channel instead. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		sourcesConfigurations: z
			.array(inSourcesConfiguration)
			.optional()
			.describe(
				'Per-source pricing overrides. Each booking source may appear in at most one entry. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		deductedConfiguration: z
			.strictObject({
				isApplyToAll: z
					.boolean()
					.describe(
						'When true, deduction applies to all sources and channels listed below are ignored as filters.',
					),
				sources: z
					.array(z.string())
					.describe(
						'Booking sources where the fee is deducted when `isApplyToAll` is false. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
					),
				channels: z
					.array(z.string())
					.describe(
						'Channels where the fee is deducted when `isApplyToAll` is false. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
					),
			})
			.optional()
			.describe(
				'Which sources/channels the deduction applies to when `isDeducted` is true. On update, the submitted object replaces the stored one, so its `sources` and `channels` lists are replaced, not merged.',
			),
		conditions: z
			.array(
				z.union([
					z.strictObject({
						type: z.enum(['feeTypesExclusion']).describe('Condition type.'),
						value: z
							.array(
								z.enum([
									'ACTIVITIES',
									'ADDITIONAL_BED',
									'ADDITIONAL_CHARGE',
									'AIR_CONDITIONING',
									'BABY_BED',
									'BEVERAGE',
									'BOOKING_FEE',
									'BREAKFAST',
									'BUSINESS_CENTER',
									'CAR_RENTAL',
									'CHEF',
									'CLEANING',
									'CLUB_CARD',
									'COMMISSION_CHARGE',
									'COMMUNITY',
									'CONCIERGE',
									'CREDIT_CARD_PROCESSING_FEE',
									'DAMAGE_CHARGE',
									'DAMAGE_WAIVER',
									'DEPOSIT',
									'DIRECT_SERVICE',
									'DOCK_FEE',
									'EARLY_CHECK_IN',
									'EARLY_CHECKOUT',
									'ELECTRICITY',
									'EQUIPMENT_RENTAL',
									'FLIGHTS',
									'FOOD',
									'GIFT_BASKET',
									'GOLF_CART_RENTAL',
									'GUEST_SERVICE',
									'GUESTY_BASIC_TRAVEL_COVERAGE',
									'GUESTY_EXTENDED_TRAVEL_COVERAGE',
									'GUESTY_SHIELD',
									'HEATING',
									'HOMEOWNERS_ASSOCIATION',
									'HOT_TUB',
									'HOUSEKEEPING',
									'INSURANCE',
									'PROPERTY_INSURANCE',
									'INTERNET',
									'LATE_CHECK_IN',
									'LATE_CHECKOUT',
									'LAUNDRY',
									'LINENS',
									'MANAGEMENT',
									'MEAL',
									'MEET_AND_GREET',
									'MINIBAR',
									'MISCELLANEOUS',
									'OIL',
									'PARKING',
									'PAYMENT_FEE',
									'PET',
									'POOL',
									'POOL_HEATING',
									'RESERVATION_FEE',
									'RESORT',
									'SERVICE',
									'SHIPPING',
									'SPA',
									'TOILETRIES',
									'TOTAL_PAYOUT_BASED',
									'TOUR',
									'TOWELS',
									'TRANSFER',
									'TRANSPORTATION',
									'UTILITY_FEE',
									'VALET',
									'VIP_SERVICES',
									'WATER',
									'WELLNESS',
									'WIFI',
									'WOOD',
								]),
							)
							.describe(
								'Additional fee types to check on the reservation. The fee is applied only when none of these types are already present as additional-fee invoice items.',
							),
					}),
					z.strictObject({
						type: z.enum(['dateRange']).describe('Condition type.'),
						isRecurring: z
							.boolean()
							.describe(
								'When true, date ranges repeat annually for each reservation year between check-in and check-out. When false, `from` and `to` are fixed calendar boundaries.',
							),
						value: z
							.array(
								z.strictObject({
									from: day.describe('Range start date in YYYY-MM-DD format.'),
									to: day.describe(
										'Range end date in YYYY-MM-DD format (inclusive).',
									),
								}),
							)
							.describe(
								'One or more calendar ranges (maximum 10 per condition). Ranges within the same condition and across all `dateRange` conditions must not overlap.',
							),
						overrides: z
							.strictObject({
								value: z
									.number()
									.min(0)
									.describe(
										'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
									),
							})
							.describe(
								'Fee value applied to each reservation night inside a matching range.',
							),
					}),
					z.strictObject({
						type: z.enum(['lengthOfStay']).describe('Condition type.'),
						value: z
							.array(
								z.strictObject({
									from: z
										.number()
										.int()
										.min(1)
										.describe(
											'Minimum reservation length of stay in nights, inclusive.',
										),
									to: z
										.number()
										.int()
										.min(1)
										.describe(
											'Maximum reservation length of stay in nights, inclusive. Must be greater than or equal to `from`.',
										),
								}),
							)
							.describe(
								'One or more stay-length ranges in nights (inclusive). LOS ranges within the same condition and across all `lengthOfStay` conditions must not overlap.',
							),
						overrides: z
							.strictObject({
								value: z
									.number()
									.min(0)
									.describe(
										'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
									),
							})
							.describe(
								'Default fee value when the reservation length of stay matches a configured range, and as the fallback for nights not covered by `dateRange` overrides.',
							),
					}),
				]),
			)
			.optional()
			.describe(
				'Optional rules that control when an additional fee is applied and what value is charged. Each array item must use exactly one condition type (`dateRange`, `lengthOfStay`, or `feeTypesExclusion`). On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		upsell: z
			.strictObject({
				description: z
					.string()
					.optional()
					.describe(
						'Guest-facing upsell description (required when `isUpsell` is true). Maximum 350 characters, counting only the visible text of Markdown links (`[text](url)`), not their URLs.',
					),
				images: z
					.array(
						z.strictObject({
							url: z.string().describe('Public URL of the upsell image.'),
							fileName: z
								.string()
								.optional()
								.describe('Original file name of the upsell image.'),
						}),
					)
					.optional()
					.describe(
						'Optional upsell images (at most one). On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it. Because `upsell` is itself replaced as a whole object, omitting `images` while updating `upsell` removes the stored images.',
					),
			})
			.optional()
			.describe(
				'Guest-facing upsell copy and image. Required content when `isUpsell` is true. On update, the submitted object replaces the stored one; fields and `images` left out of it are removed, not kept.',
			),
		name: z.string().describe('Display name of the additional fee.'),
		type: z
			.enum([
				'ACTIVITIES',
				'ADDITIONAL_BED',
				'ADDITIONAL_CHARGE',
				'AIR_CONDITIONING',
				'BABY_BED',
				'BEVERAGE',
				'BOOKING_FEE',
				'BREAKFAST',
				'BUSINESS_CENTER',
				'CAR_RENTAL',
				'CHEF',
				'CLEANING',
				'CLUB_CARD',
				'COMMISSION_CHARGE',
				'COMMUNITY',
				'CONCIERGE',
				'CREDIT_CARD_PROCESSING_FEE',
				'DAMAGE_CHARGE',
				'DAMAGE_WAIVER',
				'DEPOSIT',
				'DIRECT_SERVICE',
				'DOCK_FEE',
				'EARLY_CHECK_IN',
				'EARLY_CHECKOUT',
				'ELECTRICITY',
				'EQUIPMENT_RENTAL',
				'FLIGHTS',
				'FOOD',
				'GIFT_BASKET',
				'GOLF_CART_RENTAL',
				'GUEST_SERVICE',
				'GUESTY_BASIC_TRAVEL_COVERAGE',
				'GUESTY_EXTENDED_TRAVEL_COVERAGE',
				'GUESTY_SHIELD',
				'HEATING',
				'HOMEOWNERS_ASSOCIATION',
				'HOT_TUB',
				'HOUSEKEEPING',
				'INSURANCE',
				'PROPERTY_INSURANCE',
				'INTERNET',
				'LATE_CHECK_IN',
				'LATE_CHECKOUT',
				'LAUNDRY',
				'LINENS',
				'MANAGEMENT',
				'MEAL',
				'MEET_AND_GREET',
				'MINIBAR',
				'MISCELLANEOUS',
				'OIL',
				'PARKING',
				'PAYMENT_FEE',
				'PET',
				'POOL',
				'POOL_HEATING',
				'RESERVATION_FEE',
				'RESORT',
				'SERVICE',
				'SHIPPING',
				'SPA',
				'TOILETRIES',
				'TOTAL_PAYOUT_BASED',
				'TOUR',
				'TOWELS',
				'TRANSFER',
				'TRANSPORTATION',
				'UTILITY_FEE',
				'VALET',
				'VIP_SERVICES',
				'WATER',
				'WELLNESS',
				'WIFI',
				'WOOD',
			])
			.describe('Additional fee type.'),
		value: z
			.number()
			.min(0)
			.describe(
				'Fee magnitude. When `isPercentage` is true, a percent of `targetFee` (≤ 100). When false, a fixed amount — Listing-level fees use the listing currency; PAC / account-level fees use the account currency.',
			),
		isPercentage: z
			.boolean()
			.describe(
				'When true, `value` is a percent of `targetFee`; when false, `value` is a fixed amount.',
			),
	}),
});
const additionalFeesUpdateInput = z.strictObject({
	additionalFeeId: segment.describe('Additional fee ID.'),
	body: z.strictObject({
		listingId: identifier
			.optional()
			.describe(
				'When set, the fee is listing-level (listing currency). When omitted, the fee is PAC / account-level (account currency).',
			),
		targetFee: z
			.enum(['PAYOUT', 'CLEANING_FEE', 'ACCOMMODATION_FARE', 'TOTAL_PAYOUT'])
			.optional()
			.describe(
				'Fee that `value` is a percentage of. Required when `isPercentage` is true; not allowed when it is false.',
			),
		multiplier: z
			.enum([
				'PER_NIGHT',
				'PER_GUEST',
				'PER_GUEST_PER_NIGHT',
				'PER_STAY',
				'PER_PET_PER_STAY',
				'PER_PET_PER_NIGHT',
			])
			.optional()
			.describe(
				'How a fixed fee amount is multiplied across the stay. Required when `isPercentage` is false; not allowed when it is true.',
			),
		minAmount: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
			),
		maxAmount: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'[Beta] Optional amount bound applied after the fee is computed. Listing-level fees use the listing currency; PAC / account-level fees use the account currency. Available only to customers with min/max limits enabled.',
			),
		isMinMaxEnabled: z
			.boolean()
			.optional()
			.describe(
				'[Beta] Whether `minAmount` / `maxAmount` apply. Absent = `false` (limits are stored but not applied). On a channel or source row an absent value follows the fee root. When `true`, at least one of `minAmount` / `maxAmount` is required.',
			),
		isSyncToSupportedChannelsEnabled: z
			.boolean()
			.optional()
			.describe(
				'When true, sync this fee to OTAs/channels that support additional-fee sync.',
			),
		isDeducted: z
			.boolean()
			.optional()
			.describe(
				'When true, the fee is deducted from the accommodation fare (host payout) instead of being charged to the guest on top of it, so the guest total stays the same and the host receives the fare minus this fee (e.g. a management fee withheld from the owner payout).',
			),
		isBundled: z
			.boolean()
			.optional()
			.describe(
				'When true, the fee is bundled into the accommodation price. Without `channelConfigurations`, requires both `isDeducted` and `isSyncToSupportedChannelsEnabled`.',
			),
		isUpsell: z
			.boolean()
			.optional()
			.describe(
				'When true, this fee is offered as a guest upsell; pair with `upsell` content.',
			),
		channelConfigurations: z
			.array(inChannelConfiguration)
			.optional()
			.describe(
				'Per-channel pricing/bundling overrides. When present (even empty), root deduct/bundle rules are skipped and enforced per channel instead. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		sourcesConfigurations: z
			.array(inSourcesConfiguration)
			.optional()
			.describe(
				'Per-source pricing overrides. Each booking source may appear in at most one entry. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		deductedConfiguration: z
			.strictObject({
				isApplyToAll: z
					.boolean()
					.describe(
						'When true, deduction applies to all sources and channels listed below are ignored as filters.',
					),
				sources: z
					.array(z.string())
					.describe(
						'Booking sources where the fee is deducted when `isApplyToAll` is false. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
					),
				channels: z
					.array(z.string())
					.describe(
						'Channels where the fee is deducted when `isApplyToAll` is false. On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
					),
			})
			.optional()
			.describe(
				'Which sources/channels the deduction applies to when `isDeducted` is true. On update, the submitted object replaces the stored one, so its `sources` and `channels` lists are replaced, not merged.',
			),
		conditions: z
			.array(
				z.union([
					z.strictObject({
						type: z.enum(['feeTypesExclusion']).describe('Condition type.'),
						value: z
							.array(
								z.enum([
									'ACTIVITIES',
									'ADDITIONAL_BED',
									'ADDITIONAL_CHARGE',
									'AIR_CONDITIONING',
									'BABY_BED',
									'BEVERAGE',
									'BOOKING_FEE',
									'BREAKFAST',
									'BUSINESS_CENTER',
									'CAR_RENTAL',
									'CHEF',
									'CLEANING',
									'CLUB_CARD',
									'COMMISSION_CHARGE',
									'COMMUNITY',
									'CONCIERGE',
									'CREDIT_CARD_PROCESSING_FEE',
									'DAMAGE_CHARGE',
									'DAMAGE_WAIVER',
									'DEPOSIT',
									'DIRECT_SERVICE',
									'DOCK_FEE',
									'EARLY_CHECK_IN',
									'EARLY_CHECKOUT',
									'ELECTRICITY',
									'EQUIPMENT_RENTAL',
									'FLIGHTS',
									'FOOD',
									'GIFT_BASKET',
									'GOLF_CART_RENTAL',
									'GUEST_SERVICE',
									'GUESTY_BASIC_TRAVEL_COVERAGE',
									'GUESTY_EXTENDED_TRAVEL_COVERAGE',
									'GUESTY_SHIELD',
									'HEATING',
									'HOMEOWNERS_ASSOCIATION',
									'HOT_TUB',
									'HOUSEKEEPING',
									'INSURANCE',
									'PROPERTY_INSURANCE',
									'INTERNET',
									'LATE_CHECK_IN',
									'LATE_CHECKOUT',
									'LAUNDRY',
									'LINENS',
									'MANAGEMENT',
									'MEAL',
									'MEET_AND_GREET',
									'MINIBAR',
									'MISCELLANEOUS',
									'OIL',
									'PARKING',
									'PAYMENT_FEE',
									'PET',
									'POOL',
									'POOL_HEATING',
									'RESERVATION_FEE',
									'RESORT',
									'SERVICE',
									'SHIPPING',
									'SPA',
									'TOILETRIES',
									'TOTAL_PAYOUT_BASED',
									'TOUR',
									'TOWELS',
									'TRANSFER',
									'TRANSPORTATION',
									'UTILITY_FEE',
									'VALET',
									'VIP_SERVICES',
									'WATER',
									'WELLNESS',
									'WIFI',
									'WOOD',
								]),
							)
							.describe(
								'Additional fee types to check on the reservation. The fee is applied only when none of these types are already present as additional-fee invoice items.',
							),
					}),
					z.strictObject({
						type: z.enum(['dateRange']).describe('Condition type.'),
						isRecurring: z
							.boolean()
							.describe(
								'When true, date ranges repeat annually for each reservation year between check-in and check-out. When false, `from` and `to` are fixed calendar boundaries.',
							),
						value: z
							.array(
								z.strictObject({
									from: day.describe('Range start date in YYYY-MM-DD format.'),
									to: day.describe(
										'Range end date in YYYY-MM-DD format (inclusive).',
									),
								}),
							)
							.describe(
								'One or more calendar ranges (maximum 10 per condition). Ranges within the same condition and across all `dateRange` conditions must not overlap.',
							),
						overrides: z
							.strictObject({
								value: z
									.number()
									.min(0)
									.describe(
										'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
									),
							})
							.describe(
								'Fee value applied to each reservation night inside a matching range.',
							),
					}),
					z.strictObject({
						type: z.enum(['lengthOfStay']).describe('Condition type.'),
						value: z
							.array(
								z.strictObject({
									from: z
										.number()
										.int()
										.min(1)
										.describe(
											'Minimum reservation length of stay in nights, inclusive.',
										),
									to: z
										.number()
										.int()
										.min(1)
										.describe(
											'Maximum reservation length of stay in nights, inclusive. Must be greater than or equal to `from`.',
										),
								}),
							)
							.describe(
								'One or more stay-length ranges in nights (inclusive). LOS ranges within the same condition and across all `lengthOfStay` conditions must not overlap.',
							),
						overrides: z
							.strictObject({
								value: z
									.number()
									.min(0)
									.describe(
										'Override amount or percentage (depending on `isPercentage`). Must be greater than or equal to 0.',
									),
							})
							.describe(
								'Default fee value when the reservation length of stay matches a configured range, and as the fallback for nights not covered by `dateRange` overrides.',
							),
					}),
				]),
			)
			.optional()
			.describe(
				'Optional rules that control when an additional fee is applied and what value is charged. Each array item must use exactly one condition type (`dateRange`, `lengthOfStay`, or `feeTypesExclusion`). On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it.',
			),
		upsell: z
			.strictObject({
				description: z
					.string()
					.optional()
					.describe(
						'Guest-facing upsell description (required when `isUpsell` is true). Maximum 350 characters, counting only the visible text of Markdown links (`[text](url)`), not their URLs.',
					),
				images: z
					.array(
						z.strictObject({
							url: z.string().describe('Public URL of the upsell image.'),
							fileName: z
								.string()
								.optional()
								.describe('Original file name of the upsell image.'),
						}),
					)
					.optional()
					.describe(
						'Optional upsell images (at most one). On update, the submitted array replaces the stored array in full; items are not merged with existing ones, so include every item you want to keep. Omit the field to leave it unchanged; send `[]` to clear it. Because `upsell` is itself replaced as a whole object, omitting `images` while updating `upsell` removes the stored images.',
					),
			})
			.optional()
			.describe(
				'Guest-facing upsell copy and image. Required content when `isUpsell` is true. On update, the submitted object replaces the stored one; fields and `images` left out of it are removed, not kept.',
			),
		name: z.string().optional().describe('Display name of the additional fee.'),
		type: z
			.enum([
				'ACTIVITIES',
				'ADDITIONAL_BED',
				'ADDITIONAL_CHARGE',
				'AIR_CONDITIONING',
				'BABY_BED',
				'BEVERAGE',
				'BOOKING_FEE',
				'BREAKFAST',
				'BUSINESS_CENTER',
				'CAR_RENTAL',
				'CHEF',
				'CLEANING',
				'CLUB_CARD',
				'COMMISSION_CHARGE',
				'COMMUNITY',
				'CONCIERGE',
				'CREDIT_CARD_PROCESSING_FEE',
				'DAMAGE_CHARGE',
				'DAMAGE_WAIVER',
				'DEPOSIT',
				'DIRECT_SERVICE',
				'DOCK_FEE',
				'EARLY_CHECK_IN',
				'EARLY_CHECKOUT',
				'ELECTRICITY',
				'EQUIPMENT_RENTAL',
				'FLIGHTS',
				'FOOD',
				'GIFT_BASKET',
				'GOLF_CART_RENTAL',
				'GUEST_SERVICE',
				'GUESTY_BASIC_TRAVEL_COVERAGE',
				'GUESTY_EXTENDED_TRAVEL_COVERAGE',
				'GUESTY_SHIELD',
				'HEATING',
				'HOMEOWNERS_ASSOCIATION',
				'HOT_TUB',
				'HOUSEKEEPING',
				'INSURANCE',
				'PROPERTY_INSURANCE',
				'INTERNET',
				'LATE_CHECK_IN',
				'LATE_CHECKOUT',
				'LAUNDRY',
				'LINENS',
				'MANAGEMENT',
				'MEAL',
				'MEET_AND_GREET',
				'MINIBAR',
				'MISCELLANEOUS',
				'OIL',
				'PARKING',
				'PAYMENT_FEE',
				'PET',
				'POOL',
				'POOL_HEATING',
				'RESERVATION_FEE',
				'RESORT',
				'SERVICE',
				'SHIPPING',
				'SPA',
				'TOILETRIES',
				'TOTAL_PAYOUT_BASED',
				'TOUR',
				'TOWELS',
				'TRANSFER',
				'TRANSPORTATION',
				'UTILITY_FEE',
				'VALET',
				'VIP_SERVICES',
				'WATER',
				'WELLNESS',
				'WIFI',
				'WOOD',
			])
			.optional()
			.describe('Additional fee type.'),
		value: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Fee magnitude. When `isPercentage` is true, a percent of `targetFee` (≤ 100). When false, a fixed amount — Listing-level fees use the listing currency; PAC / account-level fees use the account currency.',
			),
		isPercentage: z
			.boolean()
			.optional()
			.describe(
				'When true, `value` is a percent of `targetFee`; when false, `value` is a fixed amount.',
			),
	}),
});
const additionalFeesDeleteInput = z.strictObject({
	additionalFeeId: segment.describe('Additional fee ID.'),
});
const additionalFeesQuoteAmountsInput = z.strictObject({
	quoteId: segment.describe(
		'Financials quote ID. The top-level `_id` from `POST`/`GET /quotes` is not accepted here and returns 404.',
	),
	body: z.strictObject({
		ids: z
			.array(identifier)
			.describe(
				'Non-empty unique additional fee ObjectIds to compute amounts for against the quote.',
			),
	}),
});
const additionalFeesSetInquiryUpsellsInput = z.strictObject({
	inquiryId: segment.describe('Inquiry ID.'),
	body: z.strictObject({
		additionalFeeIds: z
			.array(z.string())
			.describe(
				'The complete set of upsell additional fee ObjectIds the inquiry quotes should hold; it replaces the upsell fees currently on them. Repeat an ID to set that many units of the fee; leave an ID out to remove it. An empty array removes all upsell fees.',
			),
		ratePlanIds: z
			.array(z.string())
			.optional()
			.describe(
				'Rate plan IDs to update. When omitted or empty, every rate plan on the inquiry is updated. May include the sentinel `default-rateplan-id`.',
			),
	}),
});
const additionalFeesListAssignedListingsInput = z.strictObject({
	additionalFeeId: segment.describe('Account-level additional fee ID.'),
});
const additionalFeesAssignListingsInput = z.strictObject({
	additionalFeeId: segment.describe('Account-level additional fee ID.'),
	body: z.strictObject({
		listingIds: z
			.array(z.string())
			.min(1)
			.describe(
				'Non-empty unique listing ObjectIds (24-hex MongoIds) to assign or unassign. Include `000000000000000000000001` in `listingIds` to target all listings.',
			),
	}),
});
const additionalFeesUnassignListingsInput = z.strictObject({
	additionalFeeId: segment.describe('Account-level additional fee ID.'),
	body: z.strictObject({
		listingIds: z
			.array(z.string())
			.min(1)
			.describe(
				'Non-empty unique listing ObjectIds (24-hex MongoIds) to assign or unassign. Include `000000000000000000000001` in `listingIds` to target all listings.',
			),
	}),
});
const addressesGetInput = z.strictObject({
	id: segment.describe(
		'The Guesty ID of the property for which you would like to retrieve the address.',
	),
});
const addressesGeocodeInput = z.strictObject({
	body: z.strictObject({
		address: z.strictObject({ full: z.string().optional() }),
		publishedAddress: z.strictObject({ full: z.string().optional() }),
	}),
});
const addressesUpdateInput = z.strictObject({
	id: segment.describe(
		'The Guesty ID of the property for which you would like to edit the address. If it is a multi-unit parent, all sub-units will be updated too.',
	),
	body: z.strictObject({
		address: inAddres3,
		publishedAddress: inAddres3,
		isPublishedAddressEnabled: z.boolean(),
	}),
});
const addressesUpdateComplexInput = z.strictObject({
	id: segment.describe(
		'The Guesty ID of the complex for which you would like to edit the address.',
	),
	body: z.strictObject({
		address: inAddres3,
		publishedAddress: inAddres3,
		isPublishedAddressEnabled: z.boolean(),
	}),
});
const airbnbResolutionsListInput = z.strictObject({
	from: z.string().describe('Created at from'),
	to: z.string().describe('Created at to'),
	guestyReservationId: segment.describe('Reservation id in Guesty'),
});
const airbnbExpectationsGetInput = z.strictObject({
	id: segment.describe('Guesty listing id'),
});
const airbnbExpectationsReplaceInput = z.strictObject({
	id: segment.describe('Guesty listing id'),
	body: z.strictObject({
		listingExpectationsForGuests: z
			.array(
				z.strictObject({
					type: z
						.enum([
							'requires_stairs',
							'potential_noise',
							'has_pets',
							'limited_parking',
							'shared_spaces',
							'limited_amenities',
							'surveillance',
							'weapons',
							'animals',
							'pool_or_jacuzzi_with_no_fence',
							'lake_or_river_or_water_body',
							'climbing_or_play_structure',
							'heights_with_no_fence',
						])
						.describe('Listing expectations type'),
					added_details: z
						.string()
						.describe('Listing expectations added_details'),
				}),
			)
			.describe('Listing expectations for guests'),
	}),
});
const amenitiesListSupportedInput = z.strictObject({});
const amenitiesListGroupsInput = z.strictObject({});
const amenitiesGetInput = z.strictObject({
	propertyId: segment.describe(
		'The id of the property to retrieve a list of amenities',
	),
});
const amenitiesReplaceInput = z.strictObject({
	propertyId: segment.describe('The id of the property to set amenities to'),
	body: z.strictObject({
		amenities: z
			.array(z.string())
			.describe(
				'An array containing supported amenities to set to the property',
			),
	}),
});
const basicFeesListInput = z.strictObject({
	listingIds: z
		.array(z.string())
		.describe(
			'Listing IDs to fetch (maximum 50 per request; for more, split into batches of up to 50). Listing IDs with no basic fees configured are omitted from the 200 array (not 404).',
		),
});
const basicFeesGetInput = z.strictObject({
	listingId: segment.describe(
		'Listing id (for example `5f8d0d55b54764421b7156c9`).',
	),
});
const basicFeesGetForChannelInput = z.strictObject({
	listingId: segment.describe(
		'Listing id (for example `5f8d0d55b54764421b7156c9`).',
	),
	channel: segment.describe(
		'OTA (for example `airbnb2`, `bookingCom`, `homeaway2`) or Guesty Distribution Hub (GDH) channel to resolve the listing cleaning fee for. Same values as channel overrides on PUT.',
	),
});
const basicFeesReplaceInput = z.strictObject({
	listingId: segment.describe(
		'Listing id (for example `5f8d0d55b54764421b7156c9`).',
	),
	shouldUpdateSubUnits: z
		.boolean()
		.optional()
		.describe(
			"When `true`, overwrites child listings with the same payload as this request (not a merge of each child's previous settings). Example: `false`.",
		),
	body: z.strictObject({
		cleaningFee: z
			.strictObject({
				value: z
					.strictObject({
						multiplier: z
							.enum([
								'PER_STAY',
								'PER_GUEST',
								'PER_NIGHT',
								'PER_GUEST_PER_NIGHT',
							])
							.describe(
								'Always required on this API. FIXED: PER_STAY, PER_NIGHT, PER_GUEST, or PER_GUEST_PER_NIGHT. PERCENTAGE: only PER_STAY.',
							),
						formula: z
							.number()
							.describe(
								'FIXED: amount in the listing currency. PERCENTAGE: percent of the accommodation fare.',
							),
						valueType: z
							.enum(['PERCENTAGE', 'FIXED'])
							.describe(
								'Whether formula is a fixed amount (FIXED) or a percent of accommodation fare (PERCENTAGE).',
							),
					})
					.describe('Cleaning fee value details'),
				occupantTypes: z
					.array(z.enum(['guest', 'owner', 'owner-guest']))
					.nullable()
					.optional()
					.describe(
						'Listing default only: the reservation types this cleaning fee applies to. Values must be unique and always include "guest". On write, omitted or null defaults to ["guest"]; an empty array or an array without "guest" is 400.',
					),
			})
			.optional()
			.describe(
				'Listing-default cleaning fee (currently the only basic fee supported). Send to set or replace the default. Omit to leave the stored default unchanged. This PUT cannot clear only the listing default while keeping channel overrides — use DELETE `listings/{listingId}` to remove all basic fees for the listing (default and overrides).',
			),
		channelConfigurations: z
			.array(
				z.strictObject({
					cleaningFee: z
						.strictObject({
							value: z
								.strictObject({
									multiplier: z
										.enum([
											'PER_STAY',
											'PER_GUEST',
											'PER_NIGHT',
											'PER_GUEST_PER_NIGHT',
										])
										.describe(
											'Always required on this API. FIXED: PER_STAY, PER_NIGHT, PER_GUEST, or PER_GUEST_PER_NIGHT. PERCENTAGE: only PER_STAY.',
										),
									formula: z
										.number()
										.describe(
											'FIXED: amount in the listing currency. PERCENTAGE: percent of the accommodation fare.',
										),
									valueType: z
										.enum(['PERCENTAGE', 'FIXED'])
										.describe(
											'Whether formula is a fixed amount (FIXED) or a percent of accommodation fare (PERCENTAGE).',
										),
								})
								.describe('Cleaning fee value details'),
							occupantTypes: z
								.array(z.enum(['guest', 'owner', 'owner-guest']))
								.nullable()
								.optional()
								.describe(
									'Listing default only: the reservation types this cleaning fee applies to. Values must be unique and always include "guest". On write, omitted or null defaults to ["guest"]; an empty array or an array without "guest" is 400.',
								),
						})
						.optional()
						.describe(
							'Channel-specific cleaning fee. Omit to store an override entry with no fee — GET `listings/{listingId}/channels/{channel}` then falls back to the listing default (same effective fee as having no override for that channel).',
						),
					channel: z
						.enum([
							'airbnb2',
							'bookingCom',
							'homeaway2',
							'aabode',
							'alephStay',
							'alohacamp',
							'amaSelections',
							'allogio',
							'altoVita',
							'alluraDirect',
							'angells',
							'anystaysCom',
							'avantiFloridaVillas',
							'awaze',
							'beachguide',
							'belVilla',
							'bluegroundNestpick',
							'bnbFinder',
							'boarding',
							'bookingPalGcm',
							'bookripe',
							'boutiquehomeCom',
							'bydays',
							'byndhomesCom',
							'bynd',
							'capitalOne',
							'casago',
							'cityReference',
							'cockpit',
							'cocoonr',
							'check24',
							'crewDogs',
							'cuddlyNest',
							'desVu',
							'dormis',
							'easyReserve',
							'ecbyo',
							'emeraldCoast',
							'etravel',
							'feratel',
							'findRentals',
							'flato',
							'floridaPanhandleCom',
							'floridaRentals',
							'flowOne',
							'furnishedFinder',
							'gensDeConfiance',
							'getawayGoGo',
							'glampingHub',
							'golfhom',
							'golivly',
							'gonesto',
							'googleVacationRentals',
							'got2Go',
							'groupRentals',
							'guestSmiles',
							'hawaiianIslandsCom',
							'helloLanding',
							'hiSite',
							'holidaySwap',
							'holidu',
							'homesVillasByMarriott',
							'homeToGo',
							'hopper',
							'hostelworld',
							'hotelbeds',
							'hotelsCombined',
							'houfy',
							'housingAnywhere',
							'houseStay',
							'housingPanda',
							'HVN',
							'hyperguest',
							'inntopia',
							'invenioHomes',
							'jet2',
							'keyCo',
							'lakeCom',
							'leaderstay',
							'lively',
							'livianaCo',
							'livily',
							'livjaza',
							'luxico',
							'luxuryEscapes',
							'maeva',
							'makeMyTrip',
							'mirai',
							'mrMrsSmith',
							'muchosol',
							'mysaGlobal',
							'nesto',
							'netAffinity',
							'nezt',
							'nuitee',
							'ohStay',
							'oliversTravels',
							'onefinestay',
							'onsStay',
							'papVacances',
							'perDiemPads',
							'plumGuide',
							'priceTravelCom',
							'radius',
							'rakutenStayInc',
							'reconline',
							'rentalsCombined',
							'rentalEscapes',
							'rentalz',
							'renters',
							'reserva',
							'revato',
							'roibos',
							'roomly',
							'roveTravel',
							'sabreSynxis',
							'silverdoor',
							'situCom',
							'skiCom',
							'skyesCottages',
							'smilingHouse',
							'smokyMountainCom',
							'snowbird',
							'soujourn',
							'spacestCom',
							'square',
							'stay',
							'staythereAi',
							'stayHvn',
							'stayLonger',
							'stayOne',
							'staySense',
							'stugaCa',
							'szallas',
							'theDyrt',
							'theMaimonGroup',
							'theQuintessCollection',
							'topVillas',
							'torontoBoutiqueApartments',
							'traveloka',
							'travelStaytion',
							'travelWithAspectCom',
							'travina',
							'tripco',
							'tripCom',
							'tripCom2',
							'traum',
							'tropicalEscape',
							'trustedStays',
							'tuiVillas',
							'unwindLuxury',
							'vacasa',
							'vacationFinder',
							'vacationRenter',
							'vacayHome',
							'vacayMyWay',
							'viajesElCorteIngles',
							'vidle',
							'villaFinder',
							'villaway',
							'villaTracker',
							'vivreStays',
							'vrboLite',
							'wander',
							'weski',
							'weChalet',
							'whimstay',
							'yourIdealOffice',
							'zaaer',
						])
						.describe(
							'OTA (for example airbnb2, bookingCom, homeaway2) or Guesty Distribution Hub (GDH) channel this override applies to. Values match the channel path parameter on GET listings/{listingId}/channels/{channel}.',
						),
				}),
			)
			.describe(
				'Per-channel cleaning fee overrides. Required on PUT. Send [] for no overrides — that replaces any stored overrides. Omitting the field is 400. An entry may omit `cleaningFee` (channel only); effective fee then falls back to the listing default.',
			),
	}),
});
const basicFeesDeleteInput = z.strictObject({
	listingId: segment.describe(
		'Listing id (for example `5f8d0d55b54764421b7156c9`).',
	),
});
const calendarGetInput = z.strictObject({
	id: segment.describe('Listing ID'),
	startDate: day.describe('First day to be returned (format: YYYY-MM-DD)'),
	endDate: day.describe('Last day to be returned (format: YYYY-MM-DD)'),
	includeAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe('Return day objects including allotment'),
	ignoreInactiveChildAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe(
			'Specify ignoreInactiveChildAllotment=true to exclude inactive sub-units from the allotment calculation. Default value is false.',
		),
	ignoreUnlistedChildAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe(
			'Specify ignoreUnlistedChildAllotment=true to exclude unlisted sub-units from the allotment calculation. Default value is false.',
		),
});
const calendarGetMinifiedInput = z.strictObject({
	listingId: segment.describe('Listing ID'),
	startDate: day.describe('First day to be returned (format: YYYY-MM-DD)'),
	endDate: day.describe('Last day to be returned (format: YYYY-MM-DD)'),
	includeAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe('Return day objects including allotment'),
	ignoreInactiveChildAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe(
			'Specify ignoreInactiveChildAllotment=true to exclude inactive sub-units from the allotment calculation. Default value is false.',
		),
	ignoreUnlistedChildAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe(
			'Specify ignoreUnlistedChildAllotment=true to exclude unlisted sub-units from the allotment calculation. Default value is false.',
		),
	view: z
		.enum(['compact', 'full'])
		.optional()
		.describe('Calendar view type for optimized response'),
});
const calendarListForListingsInput = z.strictObject({
	listingIds: z.string().describe('Listing IDs (comma separated)'),
	startDate: day.describe('First day to be returned (format: YYYY-MM-DD)'),
	endDate: day.describe('Last day to be returned (format: YYYY-MM-DD)'),
	includeAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe('Return day objects including allotment'),
	ignoreInactiveChildAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe(
			'Specify ignoreInactiveChildAllotment=true to exclude inactive sub-units from the allotment calculation. Default value is false.',
		),
	ignoreUnlistedChildAllotment: z
		.union([z.boolean(), z.string()])
		.optional()
		.describe(
			'Specify ignoreUnlistedChildAllotment=true to exclude unlisted sub-units from the allotment calculation. Default value is false.',
		),
});
const calendarUpdateInput = z.strictObject({
	id: segment.describe('Listing ID'),
	body: z
		.strictObject({
			startDate: day.describe(
				'First day affected by changes (format: YYYY-MM-DD)',
			),
			endDate: day.describe(
				'Last date affected by changes (format: YYYY-MM-DD)',
			),
			status: z
				.enum(['available', 'unavailable'])
				.optional()
				.describe('New status, enum: available, unavailable.'),
			price: z
				.number()
				.positive()
				.optional()
				.describe("New price, in the listing's currency."),
			isBasePrice: z
				.boolean()
				.optional()
				.describe(
					"Whether to reset prices for the range to the listing's base price",
				),
			minNights: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('New min nights value'),
			isBaseMinNights: z
				.boolean()
				.optional()
				.describe(
					"Whether to reset min nights for the range to the listing's base min nights",
				),
			note: z.string().optional().describe('Note to add to those dates.'),
			cta: z
				.boolean()
				.optional()
				.describe('Set Closed To Arrival for the date range.'),
			ctd: z
				.boolean()
				.optional()
				.describe('Set Closed To Departure for the date range.'),
			useChildValues: z
				.boolean()
				.optional()
				.describe('Accept changes to minNights on sub-unit'),
			blockReason: z
				.enum([
					'Owner block',
					'Offboarded',
					'Migrated unit block',
					'Maintenance',
					'Onboarding',
					'Emergency out of order',
					'Do not sell',
					'Deactivated',
					'Other',
				])
				.optional()
				.describe(
					'Reason for blocking, enum: Owner block, Offboarded, Migrated unit block, Maintenance, Onboarding, Emergency out of order, Do not sell, Deactivated, Other.',
				),
		})
		.refine(sound, soundText),
});
const calendarUpdateManyInput = z.strictObject({
	body: z
		.array(
			z
				.strictObject({
					listingId: identifier.describe('The listing id to update'),
					startDate: day.describe(
						'First day affected by changes (format: YYYY-MM-DD)',
					),
					endDate: day.describe(
						'Last date affected by changes (format: YYYY-MM-DD)',
					),
					status: z
						.enum(['available', 'unavailable'])
						.optional()
						.describe('New status, enum: available, unavailable.'),
					price: z
						.number()
						.positive()
						.optional()
						.describe("New price, in the listing's currency."),
					isBasePrice: z
						.boolean()
						.optional()
						.describe(
							"Whether to reset prices for the range to the listing's base price",
						),
					minNights: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('New min nights value'),
					isBaseMinNights: z
						.boolean()
						.optional()
						.describe(
							"Whether to reset min nights for the range to the listing's base min nights",
						),
					note: z.string().optional().describe('Note to add to those dates.'),
					cta: z
						.boolean()
						.optional()
						.describe('Set Closed To Arrival for the date range.'),
					ctd: z
						.boolean()
						.optional()
						.describe('Set Closed To Departure for the date range.'),
				})
				.refine(sound, soundText),
		)
		.min(1),
});
const calendarListBlockLogsInput = z.strictObject({
	listingId: identifier
		.optional()
		.describe('Filters the logs by the Guesty listing ID.'),
	userName: z
		.string()
		.optional()
		.describe('Filter logs based on the user who created the block.'),
	startDate: day
		.optional()
		.describe("Filter logs based on the block's start date."),
	endDate: day
		.optional()
		.describe("Filter logs based on the block's end date."),
	blockType: z
		.enum(['manual', 'preparation_time'])
		.optional()
		.describe(
			'Filters logs by the type of block (manual or preparation_time).',
		),
	eventType: z
		.enum(['created', 'updated', 'removed'])
		.optional()
		.describe('Filters logs by the event type (created, updated, removed).'),
});
const exportedCalendarsGetInput = z.strictObject({
	exportedCalendarId: segment.describe('Id of an exported calendars'),
});
const exportedCalendarsGetActiveInput = z.strictObject({
	listingId: identifier.describe(
		'Id of a listing to get exported calendars for',
	),
});
const exportedCalendarsCreateInput = z.strictObject({
	body: z.strictObject({
		listingId: identifier.describe('Listing id'),
		adjustmentValueStart: z
			.union([
				z.literal(-2),
				z.literal(-1),
				z.literal(0),
				z.literal(1),
				z.literal(2),
			])
			.describe('Start date offset'),
		adjustmentValueEnd: z
			.union([
				z.literal(-2),
				z.literal(-1),
				z.literal(0),
				z.literal(1),
				z.literal(2),
			])
			.describe('End date offset'),
	}),
});
const exportedCalendarsUpdateInput = z.strictObject({
	exportedCalendarId: segment.describe('Id of an exported calendars'),
	body: z.strictObject({
		adjustmentValueStart: z.union([
			z.literal(-2),
			z.literal(-1),
			z.literal(0),
			z.literal(1),
			z.literal(2),
		]),
		adjustmentValueEnd: z.union([
			z.literal(-2),
			z.literal(-1),
			z.literal(0),
			z.literal(1),
			z.literal(2),
		]),
	}),
});
const exportedCalendarsDeleteInput = z.strictObject({
	exportedCalendarId: segment.describe('Id of an exported calendars'),
});
const importedCalendarsListInput = z.strictObject({
	listingId: identifier.describe(
		'Id of a listing to get imported calendars for',
	),
});
const importedCalendarsGetInput = z.strictObject({
	importedCalendarId: segment.describe('Id of an imported calendars'),
});
const importedCalendarsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string(),
		url: address,
		listingId: identifier,
		adjustmentValueStart: z.union([
			z.literal(-2),
			z.literal(-1),
			z.literal(0),
			z.literal(1),
			z.literal(2),
		]),
		adjustmentValueEnd: z.union([
			z.literal(-2),
			z.literal(-1),
			z.literal(0),
			z.literal(1),
			z.literal(2),
		]),
	}),
});
const importedCalendarsUpdateInput = z.strictObject({
	importedCalendarId: segment.describe('Id of an imported calendars'),
	body: z.strictObject({
		name: z.string(),
		adjustmentValueStart: z.union([
			z.literal(-2),
			z.literal(-1),
			z.literal(0),
			z.literal(1),
			z.literal(2),
		]),
		adjustmentValueEnd: z.union([
			z.literal(-2),
			z.literal(-1),
			z.literal(0),
			z.literal(1),
			z.literal(2),
		]),
	}),
});
const importedCalendarsPauseInput = z.strictObject({
	importedCalendarId: segment.describe('Id of an imported calendars'),
});
const importedCalendarsResumeInput = z.strictObject({
	importedCalendarId: segment.describe('Id of an imported calendars'),
});
const importedCalendarsDeleteInput = z.strictObject({
	strategy: z
		.enum([
			'remove_all_channel_events',
			'remove_past_channel_events',
			'remove_future_channel_events',
			'preserve_channel_events',
		])
		.describe('One of allowed approaches for deletion of imported calendar'),
	importedCalendarId: segment.describe('Id of an imported calendars'),
});
const channelCommissionsListForAccountInput = z.strictObject({});
const channelCommissionsListForListingInput = z.strictObject({
	unitTypeId: segment.describe(
		'Listing / unit type ID (for example `623892d57f4f56afcb25587c`). A sub-unit ID is remapped to its parent unit type for lookup (not rejected). Prefer the parent unit type ID so this matches PUT storage.',
	),
});
const channelCommissionsListEffectiveInput = z.strictObject({
	unitTypeId: segment.describe(
		'Listing / unit type ID (for example `623892d57f4f56afcb25587c`). A sub-unit ID is resolved to its parent unit type (not rejected).',
	),
});
const channelCommissionsGetLevelInput = z.strictObject({
	unitTypeId: segment.describe(
		'Listing / unit type ID (for example `623892d57f4f56afcb25587c`). Accepted as-is — no parent remapping and no 400 for sub-units (prefer the parent unit type ID).',
	),
});
const channelCommissionsSetLevelInput = z.strictObject({
	unitTypeId: segment.describe(
		'Listing / unit type ID (for example `623892d57f4f56afcb25587c`). Stored as-is — no parent remapping and no 400 for sub-units (prefer the parent unit type ID).',
	),
	body: z.strictObject({
		levelEntityType: z
			.enum(['ACCOUNT', 'UNIT_TYPE'])
			.describe(
				'Which settings level supplies channel commissions for reservations on this listing: `ACCOUNT` inherits account-level commissions; `UNIT_TYPE` uses listing-level commissions.',
			),
	}),
});
const channelCommissionsCreateInput = z.strictObject({
	body: inChannelCommissionsV2,
});
const channelCommissionsUpdateInput = z.strictObject({
	channelCommissionId: segment.describe(
		'Channel commission ID (for example `5f3f7b2f5d7b9b001f6f6c9d`) — the `_id` of an item from GET `/account`, GET `/unit-type/{unitTypeId}`, or GET `/unit-type/{unitTypeId}/actual`',
	),
	body: inChannelCommissionsV2,
});
const channelCommissionsDeleteInput = z.strictObject({
	channelCommissionId: segment.describe(
		'Channel commission ID (for example `5f3f7b2f5d7b9b001f6f6c9d`) — the `_id` of an item from GET `/account`, GET `/unit-type/{unitTypeId}`, or GET `/unit-type/{unitTypeId}/actual`',
	),
});
const channelCommissionsReplaceForAccountInput = z.strictObject({
	body: z.array(inAccount3),
});
const channelCommissionsReplaceForListingInput = z.strictObject({
	unitTypeId: segment.describe(
		'Listing / unit type ID to store under (for example `623892d57f4f56afcb25587c`). Not remapped to a parent (unlike GET on this path) and not rejected for sub-units. Prefer the parent unit type ID.',
	),
	body: z.array(inAccount3),
});
const channelCommissionsSetForReservationInput = z.strictObject({
	reservationId: segment.describe(
		'Reservation ID (for example `64a1f2c3e4b0a1b2c3d4e5f6`).',
	),
	body: z.strictObject({
		realizationDates: z
			.union([
				z.strictObject({
					date: day.describe(
						'Single date (`YYYY-MM-DD`) when the channel commission should be recognized for accounting. Evaluated in the listing timezone; must fall inside the allowed recognition window for this reservation.',
					),
				}),
				z.strictObject({
					from: day.describe(
						'Start date (`YYYY-MM-DD`) of the recognition range. Required together with `to`. Evaluated in the listing timezone; must fall inside the allowed recognition window for this reservation.',
					),
					to: day.describe(
						'End date (`YYYY-MM-DD`) of the recognition range. Required together with `from`. Evaluated in the listing timezone; must fall inside the allowed recognition window for this reservation.',
					),
				}),
			])
			.describe(
				'When this channel commission should be recognized for accounting. Send exactly one of the two shapes: `{ date }`, or `{ from, to }` (not both styles, and not an empty object). Invalid or empty values return 400.',
			),
		amount: z
			.number()
			.min(0)
			.describe(
				'New channel commission amount in the reservation currency (for example USD or EUR). There is no separate currency field — send the amount already in that currency.',
			),
	}),
});
const complexesListInput = z.strictObject({});
const complexesGetInput = z.strictObject({
	id: segment.describe('The id of the complex to retrieve'),
});
const complexesCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().describe('The title of the Complex'),
		nickname: z
			.string()
			.describe('The nickname of the Complex. Useful in searches'),
		propertyIds: z
			.array(z.string())
			.optional()
			.describe(
				'An array that contains Ids for propertyIds that belong to this Complex. Could be an empty array [] (default)',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('An array containing Tags for this Complex'),
	}),
});
const complexesUpdateInput = z.strictObject({
	id: segment.describe('The id of the complex to update'),
	body: z.strictObject({
		title: z.string().optional().describe('The title of the Complex'),
		nickname: z
			.string()
			.optional()
			.describe('The nickname of the Complex. Useful in searches'),
		tags: z
			.array(z.string())
			.optional()
			.describe('An array containing Tags for this Complex'),
	}),
});
const complexesAssignPropertiesInput = z.strictObject({
	id: segment.describe('The id of the complex to update'),
	body: z.array(z.string()).min(1),
});
const complexesUnassignPropertiesInput = z.strictObject({
	id: segment.describe('The id of the complex to update'),
	body: z.array(z.string()).min(1),
});
const complexesDeleteInput = z.strictObject({
	id: segment.describe('The id of the complex to delete'),
});
const contactsListInput = z.strictObject({
	q: z
		.string()
		.optional()
		.describe('Search term for fullName, emails, or phones'),
	fields: z.string().optional().describe('Fields to include in the response'),
	sort: z.string().optional().describe('Field to sort by, e.g., "fullName"'),
	skip: z.number().min(0).optional().describe('Number of records to skip'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('200 if you leave it out, 400 at most.'),
	ids: z
		.union([identifier, z.array(identifier)])
		.optional()
		.describe(
			'Limit results to these ids (can be provided as comma-separated string or as multiple values)',
		),
});
const contactsGetInput = z.strictObject({
	contactId: segment.describe('The ID of the contact to retrieve.'),
	fields: z
		.string()
		.optional()
		.describe('Comma-separated list of fields to include in the response.'),
});
const contactsCreateInput = z.strictObject({ body: inContact });
const contactsUpdateInput = z.strictObject({
	contactId: segment.describe('The ID of the contact to update.'),
	body: inContact,
});
const contactsDeleteInput = z.strictObject({
	contactId: segment.describe('The ID of the contact to delete.'),
});
const conversationsListInput = z.strictObject({
	filters: z
		.array(
			z.strictObject({
				field: z.string(),
				operator: z.enum([
					'$eq',
					'$exists',
					'$not',
					'$contains',
					'$notcontains',
					'$gt',
					'$lt',
					'$between',
					'$in',
					'$nin',
				]),
				value: z.json(),
			}),
		)
		.optional()
		.describe(
			'Fields: status, type, guest._id, owner._id, reservation._id, reservation.status, read, assignee._id, listing._id.',
		),
	fields: z
		.string()
		.optional()
		.describe('Selection of fields, separated by space'),
	sort: z.string().optional().describe('Sorting, default: `-createdAt`'),
	limit: z
		.union([z.number().int(), z.string()])
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	cursorAfter: z
		.string()
		.optional()
		.describe(
			"Pagination cursor, default:`''`, `cursorAfter` and `cursorBefore` are not allowed to be used at the same time in one request. First request will require only limit parameter and in response you will get cursor object.",
		),
	cursorBefore: z
		.string()
		.optional()
		.describe('Pagination cursor, default:`null`'),
	type: z
		.enum(['guest', 'owner', 'owner-direct'])
		.optional()
		.describe(
			'The conversations API supports guest, owner, and owner-direct conversations. The query parameter `type` (`guest`, `owner`, or `owner-direct`; default: `guest`) determines which conversations are returned. - `guest` — guest inbox conversations - `owner` — owner conversations (includes owner and owner-guest records) - `owner-direct` — direct owner conversations Owner and owner-direct conversations do not support `airbnb2` module type; messages sent with `platform` module type are delivered through Email.',
		),
});
const conversationsGetInput = z.strictObject({
	conversationId: segment.describe('Saved Conversation Id'),
	fields: z
		.string()
		.optional()
		.describe(
			"Selection of fields, separated by space. When `null` retrieve the main properties of the object. We recommend always specifying the specific fields you'd like to receive to ensure that you get them. Please see the full list above.",
		),
});
const conversationsListPostsInput = z.strictObject({
	conversationId: segment.describe('Saved Conversation Id'),
	sort: z.string().optional().describe('Sorting, default: `-createdAt`'),
	cursorAfter: z
		.string()
		.optional()
		.describe(
			"Pagination cursor, default:`''`. First request will require only limit parameter and in response you will get cursor object. Use `cursor.after` to send in query params `cursorAfter` parameter in order to move forward.",
		),
	cursorBefore: z
		.string()
		.optional()
		.describe('Pagination cursor, default:`null`.'),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
});
const conversationsAddPostInput = z.strictObject({
	conversationId: segment.describe('Saved Conversation Id'),
	body: z.strictObject({
		module: z.strictObject({
			type: z
				.string()
				.describe('`sms`, `email`, `note`, `log`, `whatsapp`, `airbnb2`'),
		}),
		body: z.string().describe('The message itself'),
		sentBy: z.string().optional().describe('`host`, `guest`, default: `host`'),
	}),
});
const conversationsSendMessageInput = z.strictObject({
	conversationId: segment.describe('Saved Conversation Id'),
	body: inCreatePost,
});
const descriptionSetsListInput = z.strictObject({
	listingId: segment.describe(
		'The listing ID whose description sets you wish to retrieve.',
	),
});
const descriptionSetsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().optional().describe('Name of the Description Set.'),
		listingId: identifier.describe('The id of the Listing.'),
		channels: z
			.array(z.string())
			.describe('An array containing channels for this Description Set.'),
	}),
});
const descriptionSetsUpdateInput = z.strictObject({
	id: segment.describe('The Description Set ID to update.'),
	body: z.strictObject({
		name: z.string().optional().describe('Name of the description set.'),
		channels: z
			.array(z.string())
			.describe('An array containing channels for this description set.'),
	}),
});
const descriptionSetsDeleteInput = z.strictObject({
	id: segment.describe('The Description Set ID to delete.'),
});
const descriptionsListChannelsInput = z.strictObject({});
const descriptionsListLanguagesInput = z.strictObject({});
const descriptionsListListingLanguagesInput = z.strictObject({
	id: segment.describe(
		'The listing ID whose languages you wish to retrieve or upsert',
	),
});
const descriptionsSetListingLanguagesInput = z.strictObject({
	id: segment.describe(
		'The listing ID whose languages you wish to retrieve or upsert',
	),
	updateSubUnits: z
		.boolean()
		.optional()
		.describe(
			'If the list of active languages should be applied to all subunits',
		),
	body: z.strictObject({
		activeLanguages: z
			.array(z.string())
			.describe('An array of locale codes (languages) for specific listing.'),
	}),
});
const descriptionsGetInput = z.strictObject({
	language: z
		.string()
		.describe(
			'Language slug for retrieving the translation. To get all translations for a specific listing, please use language=all.',
		),
	id: segment.describe(
		'The listing ID whose translations you wish to retrieve.',
	),
});
const descriptionsGetForChannelInput = z.strictObject({
	language: z
		.string()
		.describe(
			'Language slug for retrieving the translation. To get all translations for a specific listing, please use language=all.',
		),
	channel: segment.describe('Channel whose translations you wish to retrieve'),
	id: segment.describe(
		'The listing ID whose translations you wish to retrieve.',
	),
});
const descriptionsGetForSetInput = z.strictObject({
	language: z
		.string()
		.describe(
			'Language slug for retrieving the translation. To get all translations for a specific listing, please use language=all.',
		),
	descriptionSetId: segment.describe(
		'The Description Set ID whose translations you wish to retrieve.',
	),
	id: segment.describe(
		'The listing ID whose translations you wish to retrieve.',
	),
});
const descriptionsUpdateInput = z.strictObject({
	language: z.string().describe('Language slug for the translation'),
	id: segment.describe('The listing ID whose translations you wish to upsert.'),
	body: z.strictObject({
		active: z.boolean().optional().describe('Show if translation is active'),
		title: z.string().optional().describe('Listing title'),
		summary: z.string().optional().describe('Listing description'),
		space: z.string().optional().describe('Listing space description'),
		access: z.string().optional().describe('Listing access description'),
		neighborhood: z
			.string()
			.optional()
			.describe('Listing neighborhood description'),
		transit: z.string().optional().describe('Listing transit description'),
		notes: z.string().optional().describe('Listing notes'),
		interactionWithGuests: z
			.string()
			.optional()
			.describe('Interaction with guests description'),
		checkInInstructions: z
			.strictObject({
				primaryCheckIn: z.string(),
				alternativeCheckIn: z.string(),
				notes: z.string(),
				welcomeMessage: z.string(),
			})
			.optional()
			.describe('Details about check-in process'),
		descriptionSetId: z
			.array(identifier)
			.optional()
			.describe('An Id of a description set.'),
	}),
});
const expensesListInput = z.strictObject({
	status: z
		.array(
			z.enum([
				'scheduled',
				'submitted',
				'insufficient_funds',
				'paid',
				'canceled',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Comma-separated expense statuses to filter by. Valid values: scheduled, submitted, insufficient_funds, paid, canceled',
		),
	categoryId: identifier
		.optional()
		.describe('Category ID to filter expenses by'),
	vendorId: identifier
		.optional()
		.describe('Vendor ID to filter expenses by (MongoDB ObjectId)'),
	ownerId: identifier
		.optional()
		.describe('Owner ID to filter expenses by (MongoDB ObjectId)'),
	listingId: identifier
		.optional()
		.describe('Listing ID to filter expenses by (MongoDB ObjectId)'),
	reservationId: identifier
		.optional()
		.describe('Reservation ID to filter expenses by (MongoDB ObjectId)'),
	expenseRuleId: identifier
		.optional()
		.describe('Expense Rule ID to filter expenses by'),
	expenseDateFrom: z
		.string()
		.optional()
		.describe('Filter expenses from this date (inclusive, ISO date format)'),
	expenseDateTo: z
		.string()
		.optional()
		.describe('Filter expenses to this date (inclusive, ISO date format)'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('50 if you leave it out, 100 at most.'),
	skip: z
		.number()
		.min(0)
		.optional()
		.describe('Number of expenses to skip for pagination'),
	sortBy: z
		.enum(['expenseDate', 'createdAt', 'amount'])
		.optional()
		.describe('Field to sort expenses by'),
	sortOrder: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe('Sort order for the results'),
});
const expensesGetInput = z.strictObject({
	id: segment.describe('Expense ID (UUID)'),
});
const expensesCreateInput = z.strictObject({
	body: z.strictObject({
		type: z
			.enum(['owner_charge', 'pmc_expense'])
			.optional()
			.describe(
				'Expense type. If not provided, will be automatically calculated from shares array. If provided, must match the calculated type from shares.',
			),
		name: z.string(),
		expenseDate: day.describe(
			'Date of the expense in ISO 8601 format (YYYY-MM-DD)',
		),
		categoryId: identifier,
		description: z.string().optional(),
		chargeableAmount: z.number(),
		currency: z.string(),
		paymentShareAmountType: z.enum(['fixed', 'percent']),
		revenueShareAmountType: z.enum(['fixed', 'percent']),
		taxCategoryCode: z
			.enum(['vat', 'gst'])
			.optional()
			.describe('Legacy; prefer taxCategoryId when specifying tax category.'),
		taxCategoryId: identifier.optional(),
		taxName: z.string().optional(),
		taxDescription: z.string().optional(),
		taxAmountType: z.enum(['percent']).optional(),
		taxAmount: z
			.number()
			.min(0)
			.optional()
			.describe('Tax amount as a decimal between 0 and 1 (e.g., 0.2 for 20%)'),
		taxPayeeTypes: z
			.array(z.enum(['VENDOR', 'PMC', 'OWNER']))
			.optional()
			.describe(
				'Business entity types that pay the tax (e.g., ["OWNER"], ["OWNER", "PMC"])',
			),
		isPmcAsVendor: z.boolean().optional(),
		vendorId: identifier.optional(),
		reservationId: identifier.optional(),
		externalRefId: identifier
			.optional()
			.describe(
				'A unique identifier that serves as a reference to an external object. This ID can be used to link the current resource to a related entity in another system',
			),
		owners: z
			.array(
				z.strictObject({
					ownerId: identifier,
					listingId: identifier.optional(),
				}),
			)
			.optional()
			.describe(
				'Required when `listingIds` property is not in use. Can only be provided when OWNER has a payment share in the shares array.',
			),
		listingIds: z
			.array(z.string())
			.optional()
			.describe(
				'Required when `owners` property is not in use. Each item must be a valid MongoDB ObjectId.',
			),
		shares: z.array(
			z.strictObject({
				type: z.enum(['revenue', 'payment']),
				businessEntityType: z.enum([
					'OWNER',
					'GUEST',
					'PMC',
					'VENDOR',
					'CHANNEL',
					'GOV',
				]),
				share: z
					.number()
					.describe(
						'Share value for percentage between 0 and 1. For fixed any value',
					),
			}),
		),
		shareOption: z.enum([
			'pmc_pays_to_vendor',
			'owner_pays_to_vendor',
			'pmc_and_owner_pay_to_vendor',
			'owner_pays_to_pmc_and_vendor',
			'owner_pays_to_pmc',
		]),
		attachments: z
			.array(
				z.strictObject({
					url: z
						.string()
						.describe(
							'URL to CDN where attachment is stored. Max length is 2048 characters',
						),
					urlThumbnail: z
						.string()
						.describe(
							'URL to CDN where attachment thumbnail is stored. Max length is 2048 characters',
						),
					extension: z
						.string()
						.describe(
							'Attachment file extension. Max length is 10 characters. At runtime only PDF and image types are accepted (`pdf`, `png`, `jpg`, `jpeg`, `gif`, `webp`, `heic`, `bmp`, `tif`, `tiff`); values are trimmed and normalized.',
						),
					fileName: z
						.string()
						.describe('Original file name. Max length is 255 characters.'),
				}),
			)
			.optional()
			.describe(
				'Optional expense attachments (PDF or image files only). Each item must include `url`, `urlThumbnail`, `extension`, and `fileName`. Unsupported or empty `extension` values are rejected.',
			),
	}),
});
const expensesCancelInput = z.strictObject({
	id: segment.describe('Expense ID (UUID) to cancel'),
});
const expensesAddAttachmentsInput = z.strictObject({
	id: segment.describe('Expense ID (UUID)'),
	body: z.strictObject({
		attachments: z
			.array(
				z.strictObject({
					url: z
						.string()
						.describe(
							'URL to CDN where attachment is stored. Max length is 2048 characters',
						),
					urlThumbnail: z
						.string()
						.describe(
							'URL to CDN where attachment thumbnail is stored. Max length is 2048 characters',
						),
					extension: z
						.string()
						.describe(
							'Attachment file extension. Max length is 10 characters. At runtime only PDF and image types are accepted (`pdf`, `png`, `jpg`, `jpeg`, `gif`, `webp`, `heic`, `bmp`, `tif`, `tiff`); values are trimmed and normalized.',
						),
					fileName: z
						.string()
						.describe('Original file name. Max length is 255 characters.'),
				}),
			)
			.describe(
				'Add up to 10 attachments to an expense. **Note**: PDFs attached via the Open API cannot be previewed in your Guesty dashboard.',
			),
	}),
});
const expensesDeleteAttachmentInput = z.strictObject({
	id: segment.describe('Expense ID (UUID)'),
	attachmentId: segment.describe('Attachment ID (string)'),
});
const expenseRulesListInput = z.strictObject({
	status: z
		.array(z.enum(['active', 'inactive', 'draft', 'archived']))
		.optional()
		.describe(
			'Expense rule statuses to filter by. Send a comma-separated list (`status=active,draft`) or repeat the parameter. Defaults to `active` and `draft`.',
		),
	listingId: identifier
		.optional()
		.describe(
			'Return only rules currently assigned to this listing (MongoDB ObjectId)',
		),
	categoryId: identifier.optional().describe('Category ID to filter by'),
	vendorId: identifier
		.optional()
		.describe('Vendor ID to filter by (MongoDB ObjectId)'),
	name: z
		.string()
		.optional()
		.describe('Case-insensitive contains search on rule name'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('50 if you leave it out, 100 at most.'),
	skip: z
		.number()
		.min(0)
		.optional()
		.describe('Number of expense rules to skip'),
	sortBy: z
		.enum(['createdAt', 'updatedAt', 'name', 'activatedAt'])
		.optional()
		.describe('Field to sort by'),
	sortOrder: z.enum(['ASC', 'DESC']).optional().describe('Sort order'),
});
const expenseRulesGetInput = z.strictObject({
	id: segment.describe('Expense rule ID (UUID v4)'),
});
const expenseRulesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Name of the expense rule'),
		status: z.enum(['draft', 'active']).describe('Status of the expense rule'),
		categoryId: identifier
			.optional()
			.describe('Category ID. Required when status is `active`.'),
		description: z
			.string()
			.optional()
			.describe('Description of the expense rule'),
		chargeable: z
			.strictObject({
				amountType: z
					.enum(['fixed', 'percent'])
					.optional()
					.describe('Required when status is `active`.'),
				amount: z
					.number()
					.optional()
					.describe(
						'Chargeable amount. When `amountType` is `fixed`, a non-negative amount in the account currency. When `percent`, a value from 0 to 100. Required when status is `active`.',
					),
				perType: z
					.enum(['reservation', 'calendar', 'payment_method'])
					.optional()
					.describe('Required when status is `active`.'),
				per: z
					.enum([
						'per_stay',
						'per_guest',
						'per_night',
						'per_guest_per_night',
						'stripe_payment',
						'guesty_payment',
						'bcom_payment',
						'all_payments',
						'per_month',
						'per_quarter',
						'total',
						'subtotal',
						'AF_CODE',
						'CF_CODE',
						'CC_CODE',
						'net_rental_income',
					])
					.optional()
					.describe('Required when status is `active`.'),
				recognition: z
					.enum([
						'checkinDate',
						'checkoutDate',
						'nightly',
						'upon_payment',
						'end_of_period',
						'start_of_period',
					])
					.optional()
					.describe('Required when status is `active`.'),
			})
			.optional(),
		share: z
			.strictObject({
				option: z
					.enum([
						'pmc_pays_to_vendor',
						'owner_pays_to_vendor',
						'pmc_and_owner_pay_to_vendor',
						'owner_pays_to_pmc_and_vendor',
						'owner_pays_to_pmc',
					])
					.optional()
					.describe('Required when status is `active`.'),
				paymentAmountType: z
					.enum(['percent'])
					.optional()
					.describe('Required when status is `active`.'),
				revenueAmountType: z
					.enum(['percent'])
					.optional()
					.describe('Required when status is `active`.'),
				items: z
					.array(
						z.strictObject({
							type: z.enum(['revenue', 'payment']),
							businessEntityType: z.enum(['VENDOR', 'PMC', 'OWNER']),
							share: z.number().describe('Share amount'),
						}),
					)
					.optional()
					.describe(
						'Payment and revenue shares; each business entity type may appear once. Required when status is `active`.',
					),
			})
			.optional(),
		vendor: z
			.strictObject({
				isPmcAsVendor: z
					.boolean()
					.optional()
					.describe(
						'Whether PMC is the vendor. Required when status is `active`.',
					),
				vendorId: identifier
					.optional()
					.describe('Vendor ID. Required when `isPmcAsVendor` is false.'),
			})
			.optional(),
		channels: z
			.strictObject({
				isApplyToAllChannels: z
					.boolean()
					.optional()
					.describe(
						'Whether to apply to all channels. Required when status is `active`.',
					),
				items: z
					.array(
						z.strictObject({
							name: z
								.string()
								.describe(
									'Channel name, or reservation source name when type is `source`',
								),
							type: z.enum(['channel', 'source']),
						}),
					)
					.optional()
					.describe(
						'Channels to apply the rule to. Required when status is `active`.',
					),
			})
			.optional(),
		tax: z
			.strictObject({
				isTaxEnabled: z
					.boolean()
					.optional()
					.describe(
						'Whether tax is enabled for this rule. Required when status is `active`.',
					),
				taxCategoryCode: z
					.enum(['vat', 'gst'])
					.optional()
					.describe('Category code of tax: VAT, GST'),
				taxCategoryId: identifier
					.optional()
					.describe(
						'Tax category ID (uses the same categories as `categoryId`)',
					),
				taxName: z.string().optional().describe('Name of the tax'),
				taxDescription: z
					.string()
					.optional()
					.describe('Description of the tax'),
				taxAmountType: z
					.enum(['percent'])
					.optional()
					.describe('Type of tax amount'),
				taxAmount: z
					.number()
					.optional()
					.describe(
						'Tax rate as a fraction from 0 to 1, with up to 4 decimal places (for example, `0.17` is 17%).',
					),
				taxPayeeTypes: z
					.array(z.enum(['VENDOR', 'PMC', 'OWNER']))
					.optional()
					.describe('Business entity types that pay the tax'),
			})
			.optional(),
		listingIds: z
			.array(z.string())
			.optional()
			.describe(
				'Listing IDs to assign to the expense rule. Required and non-empty when status is `active`; optional when `draft`. Assignment is processed asynchronously and is reflected in `GET /expense-rules/{id}` within a few seconds.',
			),
	}),
});
const externalLinksListInput = z.strictObject({
	propertyId: segment.describe(
		'The property (listing) ID. A 24-character hexadecimal string.',
	),
});
const externalLinksCreateInput = z.strictObject({
	propertyId: segment.describe(
		'The property (listing) ID. A 24-character hexadecimal string.',
	),
	body: z.strictObject({
		url: z
			.string()
			.describe(
				'Full URL opened when the user clicks the link. Must include protocol (e.g. https://).',
			),
		name: z
			.string()
			.describe(
				'Label shown for the link (e.g. "House manual", "Check-in guide"). Required; 1–500 characters.',
			),
	}),
});
const externalLinksUpdateInput = z.strictObject({
	propertyId: segment.describe(
		'The property (listing) ID. A 24-character hexadecimal string.',
	),
	linkId: segment.describe(
		'ID of the external link to update or delete. Use an id from the list (GET) or from a create response. Must be 24 hexadecimal characters.',
	),
	body: z.strictObject({
		url: z
			.string()
			.optional()
			.describe(
				'New URL for the link. Omit to leave unchanged. Must include protocol if set.',
			),
		name: z
			.string()
			.optional()
			.describe(
				'New display name. Omit to leave unchanged. 1–500 characters if set.',
			),
	}),
});
const externalLinksReorderInput = z.strictObject({
	propertyId: segment.describe(
		'The property (listing) ID. A 24-character hexadecimal string.',
	),
	body: z.strictObject({
		linkIds: z
			.array(z.string())
			.describe(
				'Link ids in the order you want them to appear. These move to the top; other links for the property stay at the bottom. All ids must exist for this property; no duplicates. Get ids from GET :propertyId.',
			),
	}),
});
const externalLinksDeleteInput = z.strictObject({
	propertyId: segment.describe(
		'The property (listing) ID. A 24-character hexadecimal string.',
	),
	linkId: segment.describe(
		'ID of the external link to update or delete. Use an id from the list (GET) or from a create response. Must be 24 hexadecimal characters.',
	),
});
const financialsGetInput = z.strictObject({
	id: segment.describe('Listing id'),
});
const financialsUpdateInput = z.strictObject({
	id: segment.describe('Listing id'),
	body: z.strictObject({
		guestsIncludedInRegularFee: z
			.number()
			.optional()
			.describe(
				'The maximum number of guests accommodated before the `extraPersonFee` applies',
			),
		extraPersonFee: z
			.number()
			.optional()
			.describe(
				'The amount of charged for each extra person, above the accommodation default (`guestsIncludedInRegularFee`)',
			),
		basePrice: z
			.number()
			.optional()
			.describe(
				'The [default rate](https://help.guesty.com/hc/en-gb/articles/9371527371421-Setting-a-listing-s-base-price#01HRPKA06GYDDY0J1BGDETZ3YF) per night. This will apply to the weekend if no weekend price is defined.',
			),
		basePriceUSD: z
			.number()
			.optional()
			.describe('The default per night in USD'),
		monthlyPriceFactor: z
			.number()
			.optional()
			.describe(
				'The [monthly length of stay discount](https://help.guesty.com/hc/en-gb/articles/9371253961501-Setting-up-weekly-or-monthly-discounts). It is written as a decimal and represented as 100% less the discount. E.g.,0.8 grants a 20% discount.',
			),
		weeklyPriceFactor: z
			.number()
			.optional()
			.describe(
				'The [weekly length of stay discount](https://help.guesty.com/hc/en-gb/articles/9371253961501-Setting-up-weekly-or-monthly-discounts). It is written as a decimal and represented as 100% less the discount. E.g. 0.95 grants a 5% discount.',
			),
		weekendBasePrice: z
			.number()
			.optional()
			.describe(
				'The [base price](https://help.guesty.com/hc/en-gb/articles/9371527371421-Setting-a-listing-s-base-price#h_01HRPK6TGD5P6G3G50N84ZAME5)for weekend stays',
			),
		securityDepositFee: z
			.number()
			.optional()
			.describe(
				'The [security deposit fee](https://help.guesty.com/hc/en-gb/articles/9360948779037-Setting-up-a-listing-s-security-deposit) charged for reservations at this listing.',
			),
		currency: z
			.string()
			.optional()
			.describe(
				'The currency to be used for bookings at the property. Choose from [this list](https://open-api-docs.guesty.com/docs/valid-enumerations#supported-currencies) of ISO 4217 alphabetic codes. E.g., USD.',
			),
		cleaningFee: z
			.strictObject({
				value: z
					.strictObject({
						valueType: z
							.enum(['FIXED', 'PERCENTAGE'])
							.optional()
							.describe(
								'Define whether the value is a fixed number or percentage',
							),
						multiplier: z
							.enum([
								'PER_STAY',
								'PER_GUEST',
								'PER_NIGHT',
								'PER_GUEST_PER_NIGHT',
							])
							.optional()
							.describe(
								'Sets the factor by which cleaning fee value will be multiplied',
							),
						formula: z
							.number()
							.optional()
							.describe(
								"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
							),
					})
					.optional()
					.describe('Default settings for cleaning fee'),
				lastUpdatedAt: day.optional().describe('Last update date'),
				airbnb: z
					.strictObject({
						value: z
							.strictObject({
								valueType: z
									.enum(['FIXED', 'PERCENTAGE'])
									.optional()
									.describe(
										'Defines whether the value is calculated as a fixed number or percentage',
									),
								multiplier: z
									.enum([
										'PER_STAY',
										'PER_GUEST',
										'PER_NIGHT',
										'PER_GUEST_PER_NIGHT',
									])
									.optional()
									.describe(
										'Sets the factor by which cleaning fee value will be multiplied',
									),
								formula: z
									.number()
									.optional()
									.describe(
										"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
									),
								_id: identifier.optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						"For channel specific cleaningFee settings, the 'value' field will be saved under the channel name",
					),
				rentalsUnited: z
					.strictObject({
						value: z
							.strictObject({
								valueType: z
									.enum(['FIXED', 'PERCENTAGE'])
									.optional()
									.describe(
										'Defines whether the value is calculated as a fixed number or percentage',
									),
								multiplier: z
									.enum([
										'PER_STAY',
										'PER_GUEST',
										'PER_NIGHT',
										'PER_GUEST_PER_NIGHT',
									])
									.optional()
									.describe(
										'Sets the factor by which cleaning fee value will be multiplied',
									),
								formula: z
									.number()
									.optional()
									.describe(
										"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
									),
								_id: identifier.optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						"For channel specific cleaningFee settings, the 'value' field will be saved under the channel name",
					),
				homeAway: z
					.strictObject({
						value: z
							.strictObject({
								valueType: z
									.enum(['FIXED', 'PERCENTAGE'])
									.optional()
									.describe(
										'Defines whether the value is calculated as a fixed number or percentage',
									),
								multiplier: z
									.enum([
										'PER_STAY',
										'PER_GUEST',
										'PER_NIGHT',
										'PER_GUEST_PER_NIGHT',
									])
									.optional()
									.describe(
										'Sets the factor by which cleaning fee value will be multiplied',
									),
								formula: z
									.number()
									.optional()
									.describe(
										"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
									),
								_id: identifier.optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						"For channel specific cleaningFee settings, the 'value' field will be saved under the channel name",
					),
				expedia: z
					.strictObject({
						value: z
							.strictObject({
								valueType: z
									.enum(['FIXED', 'PERCENTAGE'])
									.optional()
									.describe(
										'Defines whether the value is calculated as a fixed number or percentage',
									),
								multiplier: z
									.enum([
										'PER_STAY',
										'PER_GUEST',
										'PER_NIGHT',
										'PER_GUEST_PER_NIGHT',
									])
									.optional()
									.describe(
										'Sets the factor by which cleaning fee value will be multiplied',
									),
								formula: z
									.number()
									.optional()
									.describe(
										"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
									),
								_id: identifier.optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						"For channel specific cleaningFee settings, the 'value' field will be saved under the channel name",
					),
				despegar: z
					.strictObject({
						value: z
							.strictObject({
								valueType: z
									.enum(['FIXED', 'PERCENTAGE'])
									.optional()
									.describe(
										'Defines whether the value is calculated as a fixed number or percentage',
									),
								multiplier: z
									.enum([
										'PER_STAY',
										'PER_GUEST',
										'PER_NIGHT',
										'PER_GUEST_PER_NIGHT',
									])
									.optional()
									.describe(
										'Sets the factor by which cleaning fee value will be multiplied',
									),
								formula: z
									.number()
									.optional()
									.describe(
										"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
									),
								_id: identifier.optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						"For channel specific cleaningFee settings, the 'value' field will be saved under the channel name",
					),
				bookingCom: z
					.strictObject({
						value: z
							.strictObject({
								valueType: z
									.enum(['FIXED', 'PERCENTAGE'])
									.optional()
									.describe(
										'Defines whether the value is calculated as a fixed number or percentage',
									),
								multiplier: z
									.enum([
										'PER_STAY',
										'PER_GUEST',
										'PER_NIGHT',
										'PER_GUEST_PER_NIGHT',
									])
									.optional()
									.describe(
										'Sets the factor by which cleaning fee value will be multiplied',
									),
								formula: z
									.number()
									.optional()
									.describe(
										"Defines the cleaningFee value, as fixed or as a percentage according to 'valueType'",
									),
								_id: identifier.optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						"For channel specific cleaningFee settings, the 'value' field will be saved under the channel name",
					),
			})
			.optional()
			.describe('Per booking channel cleaning fee settings.'),
	}),
});
const groupsListInput = z.strictObject({
	type: z
		.enum(['COMBO', 'DUPLICATES'])
		.optional()
		.describe('Optional filter by group type'),
	offset: z.number().int().min(0).optional().describe('Pagination offset'),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('50 if you leave it out, 200 at most.'),
});
const groupsGetInput = z.strictObject({
	id: segment.describe('The ID of the group'),
});
const groupsCreateInput = z.strictObject({
	body: z.strictObject({
		type: z.enum(['COMBO', 'DUPLICATES']).describe('Type of the group'),
		primary: z.string().describe('Primary listing ID'),
		members: z
			.array(z.string())
			.describe('Array of listing IDs to be added to the group'),
	}),
});
const groupsUpdateInput = z.strictObject({
	id: segment.describe('The ID of the group'),
	body: z.strictObject({
		primary: z
			.string()
			.optional()
			.describe(
				'Primary listing ID (optional - only required when changing primary)',
			),
		members: z
			.array(z.string())
			.describe('Array of listing IDs representing all members after update'),
	}),
});
const groupsDeleteInput = z.strictObject({
	id: segment.describe('The ID of the group'),
});
const groupReservationsGetInput = z.strictObject({
	groupId: segment.describe('The ID of the group reservation to fetch'),
});
const groupReservationsCreateInput = z.strictObject({
	body: z.strictObject({
		quoteAndRatePlanIds: z
			.array(
				z.strictObject({
					quoteId: identifier.describe('The quote ID'),
					ratePlanId: identifier.describe('The rate plan ID'),
					status: z
						.enum(['inquiry', 'awaiting_payment', 'reserved', 'confirmed'])
						.optional()
						.describe(
							'Writable on create: "inquiry", "awaiting_payment", "reserved", or "confirmed". Other reservation statuses are system-managed and cannot be set here. If omitted, the group status is used.',
						),
					booker: z
						.strictObject({
							_id: identifier.describe('The booker ID'),
							fullName: z.string().describe("The booker's full name"),
						})
						.optional()
						.describe('The booker for specific reservation'),
				}),
			)
			.describe('An array of objects containing quote IDs and rate plan IDs'),
		name: z.string(),
		source: z.string().optional().describe('Source of reservation'),
		status: z
			.enum(['inquiry', 'awaiting_payment', 'reserved', 'confirmed'])
			.optional()
			.describe(
				'Writable on create: "inquiry", "awaiting_payment", "reserved", or "confirmed". Other reservation statuses are system-managed and cannot be set here.',
			),
		reservedUntil: z
			.union([
				z.literal(-1),
				z.literal(0.5),
				z.literal(0.25),
				z.literal(0.17),
				z.literal(12),
				z.literal(24),
				z.literal(36),
				z.literal(48),
				z.literal(72),
			])
			.optional()
			.describe(
				'Indicates for how long a reservation is valid after creation (in hours)',
			),
		note: z.string().optional().describe('The reservation notes'),
		groupBooker: z
			.strictObject({
				_id: identifier.describe('The booker ID'),
				fullName: z.string().describe("The booker's full name"),
			})
			.optional()
			.describe('The default booker for group reservation'),
		coupons: z.array(z.string()).optional().describe('List of coupons'),
		chargeMethod: z
			.enum(['PER_GROUP', 'PER_RESERVATION'])
			.describe(
				'The charge method for the group reservation (PER_GROUP method is not applicable to to accounting users)',
			),
	}),
});
const guestAppGetCheckInSummaryInput = z.strictObject({
	reservationId: segment.describe('Reservation id'),
	moduleType: segment.describe('Module type'),
});
const guestFolioGetOverviewInput = z.strictObject({
	reservationIds: z
		.array(z.string())
		.describe(
			'Comma-separated reservation IDs (for example `64a1f2c3e4b0a1b2c3d4e5f6,64a1f2c3e4b0a1b2c3d4e5f7`). Maximum 200 per request.',
		),
	fields: z
		.array(
			z.enum([
				'id',
				'reservationId',
				'groupReservationId',
				'listingId',
				'accountId',
				'platform',
				'source',
				'currency',
				'createdAt',
				'updatedAt',
				'canceledAt',
				'rawAccommodationFare',
				'accommodationFareNet',
				'accommodationFareIncTax',
				'totalBundledFees',
				'rawCleaningFee',
				'cleaningFeeIncTax',
				'totalFees',
				'totalFeesIncTax',
				'totalTaxes',
				'guestFeeBase',
				'guestFeeVat',
				'channelCommission',
				'channelCommissionTax',
				'channelCommissionIncTax',
				'channelCommissionTaxType',
				'subTotalPrice',
				'hostPayout',
				'hostPayoutUsd',
				'hostOriginalPayout',
				'useAccountRevenueShare',
				'netIncomeFormula',
				'netIncome',
				'commissionFormula',
				'commission',
				'commissionTaxPercentage',
				'commissionTax',
				'commissionIncTax',
				'ownerRevenueFormula',
				'ownerRevenue',
				'perStayTotals.rawAccommodationFare',
				'perStayTotals.accommodationFareNet',
				'perStayTotals.totalFees',
				'perStayTotals.subTotalPrice',
				'perStayTotals.hostPayout',
				'perStayTotals.hostPayoutUsd',
				'perStayTotals.totalTaxes',
				'perStayTotals.listingId',
				'perStayTotals.stayIndex',
				'perStayTotals.netIncomeFormula',
				'perStayTotals.netIncome',
				'perStayTotals.commissionFormula',
				'perStayTotals.commission',
				'perStayTotals.commissionTaxPercentage',
				'perStayTotals.commissionTax',
				'perStayTotals.commissionIncTax',
				'perStayTotals.ownerRevenueFormula',
				'perStayTotals.ownerRevenue',
				'originalPerStayTotals.rawAccommodationFare',
				'originalPerStayTotals.accommodationFareNet',
				'originalPerStayTotals.totalFees',
				'originalPerStayTotals.subTotalPrice',
				'originalPerStayTotals.hostPayout',
				'originalPerStayTotals.hostPayoutUsd',
				'originalPerStayTotals.totalTaxes',
				'originalPerStayTotals.listingId',
				'originalPerStayTotals.stayIndex',
				'originalPerStayTotals.netIncomeFormula',
				'originalPerStayTotals.netIncome',
				'originalPerStayTotals.commissionFormula',
				'originalPerStayTotals.commission',
				'originalPerStayTotals.commissionTaxPercentage',
				'originalPerStayTotals.commissionTax',
				'originalPerStayTotals.commissionIncTax',
				'originalPerStayTotals.ownerRevenueFormula',
				'originalPerStayTotals.ownerRevenue',
				'bundledFees.title',
				'bundledFees.type',
				'bundledFees.appliedAmount',
				'bundledFees.originalAmount',
				'bundledFees.multiplier',
				'bundledFees.targetFee',
				'bundledFees.isPercentage',
				'deductedFees.title',
				'deductedFees.type',
				'deductedFees.appliedAmount',
			]),
		)
		.describe(
			'Comma-separated field names to include in the response (for example `hostPayout,currency,totalTaxes`). Must specify at least one. `reservationId` is always returned. Unrecognized values result in HTTP 400. Nested array fields (e.g.',
		),
});
const guestFolioListInvoiceItemsInput = z.strictObject({
	reservationIds: z
		.array(z.string())
		.describe(
			'Comma-separated reservation IDs (for example `64a1f2c3e4b0a1b2c3d4e5f6,64a1f2c3e4b0a1b2c3d4e5f7`). Maximum 200 per request.',
		),
	fields: z
		.array(
			z.enum([
				'normalType',
				'origin',
				'title',
				'description',
				'secondIdentifier',
				'totalPrice',
				'nightsSubtotal',
				'isDeducted',
				'isDeductedV2',
				'stayIndex',
				'listingId',
				'realizationDates.date',
				'realizationDates.to',
				'markupBreakdown.invoiceItemId',
				'markupBreakdown.normalType',
				'markupBreakdown.secondIdentifier',
				'markupBreakdown.amount',
				'logs.createdAt',
				'logs.updatedAt',
				'logs.createdBy',
				'logs.updatedBy',
				'nightsBreakdown.date',
				'nightsBreakdown.basePrice',
				'adjustments.amount',
				'adjustments.creationMethod',
				'adjustments.type',
				'adjustments.userName',
				'adjustments.createdAt',
				'adjustments.description',
				'adjustments.nightsBreakdown.date',
				'adjustments.nightsBreakdown.basePrice',
			]),
		)
		.describe(
			'Comma-separated field names to include in each invoice item in the response (for example `normalType,totalPrice,nightsBreakdown.date,nightsBreakdown.basePrice`). Must specify at least one. Unrecognized values result in HTTP 400. Nested array fields (e.g.',
		),
});
const guestFolioListSettingsSnapshotsInput = z.strictObject({
	reservationIds: z
		.array(z.string())
		.describe(
			'Comma-separated reservation IDs (for example `64a1f2c3e4b0a1b2c3d4e5f6,64a1f2c3e4b0a1b2c3d4e5f7`). Maximum 200 per request.',
		),
	fields: z
		.array(
			z.enum([
				'id',
				'reservationId',
				'stayIndex',
				'listingId',
				'createdAt',
				'updatedAt',
				'extraPersonFee',
				'guestsIncludedInBaseRate',
				'monthlyPriceFactor',
				'weeklyPriceFactor',
				'cleaningFeeConfig',
				'markup',
				'currencyConversion',
				'channelCommission',
				'useAccountRevenueShare',
				'useAccountAdditionalFees',
				'taxes.id',
				'taxes.name',
				'taxes.type',
				'taxes.unit',
				'taxes.multiplier',
				'taxes.amount',
				'taxes.appliedToAllFees',
				'taxes.appliedOnFees',
				'taxes.isInclusive',
				'taxes.isDeductedEnabled',
				'taxes.deductedEnabledOnChannels',
				'taxes.conditionalOverrides',
				'additionalFees.id',
				'additionalFees.name',
				'additionalFees.type',
				'additionalFees.value',
				'additionalFees.minAmount',
				'additionalFees.maxAmount',
				'additionalFees.isMinMaxEnabled',
				'additionalFees.isPercentage',
				'additionalFees.targetFee',
				'additionalFees.multiplier',
				'additionalFees.isBundled',
				'additionalFees.isDeducted',
				'additionalFees.convertedValue',
				'additionalFees.isUpsell',
				'additionalFees.listingId',
				'additionalFees.upsell.description',
				'additionalFees.upsell.images',
				'additionalFees.conditions',
				'additionalFees.channelConfigurations.channel',
				'additionalFees.channelConfigurations.isEnabled',
				'additionalFees.channelConfigurations.type',
				'additionalFees.channelConfigurations.value',
				'additionalFees.channelConfigurations.minAmount',
				'additionalFees.channelConfigurations.maxAmount',
				'additionalFees.channelConfigurations.isMinMaxEnabled',
				'additionalFees.channelConfigurations.convertedValue',
				'additionalFees.channelConfigurations.isPercentage',
				'additionalFees.channelConfigurations.targetFee',
				'additionalFees.channelConfigurations.multiplier',
				'additionalFees.channelConfigurations.isBundled',
				'additionalFees.channelConfigurations.isOverrideConditions',
				'additionalFees.channelConfigurations.conditions',
				'additionalFees.sourcesConfigurations.sources',
				'additionalFees.sourcesConfigurations.isEnabled',
				'additionalFees.sourcesConfigurations.value',
				'additionalFees.sourcesConfigurations.minAmount',
				'additionalFees.sourcesConfigurations.maxAmount',
				'additionalFees.sourcesConfigurations.isMinMaxEnabled',
				'additionalFees.sourcesConfigurations.convertedValue',
				'additionalFees.sourcesConfigurations.isPercentage',
				'additionalFees.sourcesConfigurations.targetFee',
				'additionalFees.sourcesConfigurations.multiplier',
				'additionalFees.sourcesConfigurations.isBundled',
				'additionalFees.sourcesConfigurations.isOverrideConditions',
				'additionalFees.sourcesConfigurations.conditions',
				'additionalFees.deductedConfiguration.isApplyToAll',
				'additionalFees.deductedConfiguration.channels',
				'additionalFees.deductedConfiguration.sources',
			]),
		)
		.describe(
			'Comma-separated field names to include in each snapshot (for example `taxes.name,taxes.amount,additionalFees.value,currencyConversion`). Must specify at least one. `reservationId` (result level) and `stayIndex` (per snapshot) are always returned.',
		),
});
const guestFolioCreateInvoiceItemInput = z.strictObject({
	reservationId: segment.describe(
		'Reservation ID (for example `64a1f2c3e4b0a1b2c3d4e5f6`).',
	),
	body: z.strictObject({
		title: z.string().describe('Title of the invoice item'),
		amount: z
			.number()
			.describe(
				'Amount to charge for the invoice item, in the reservation currency (ISO 4217, for example USD or EUR). There is no separate currency field — the server uses the reservation folio currency.',
			),
		description: z
			.string()
			.optional()
			.describe('Description of the invoice item'),
		secondIdentifier: z
			.enum([
				'ACTIVITIES',
				'ADDITIONAL_BED',
				'ADDITIONAL_CHARGE',
				'AIR_CONDITIONING',
				'BABY_BED',
				'BEVERAGE',
				'BOOKING_FEE',
				'BREAKFAST',
				'BUSINESS_CENTER',
				'CAR_RENTAL',
				'CHEF',
				'CLEANING',
				'CLUB_CARD',
				'COMMISSION_CHARGE',
				'COMMUNITY',
				'CONCIERGE',
				'CREDIT_CARD_PROCESSING_FEE',
				'DAMAGE_CHARGE',
				'DAMAGE_WAIVER',
				'DEPOSIT',
				'DIRECT_SERVICE',
				'DOCK_FEE',
				'EARLY_CHECK_IN',
				'EARLY_CHECKOUT',
				'ELECTRICITY',
				'EQUIPMENT_RENTAL',
				'FLIGHTS',
				'FOOD',
				'GIFT_BASKET',
				'GOLF_CART_RENTAL',
				'GUEST_SERVICE',
				'GUESTY_BASIC_TRAVEL_COVERAGE',
				'GUESTY_EXTENDED_TRAVEL_COVERAGE',
				'GUESTY_SHIELD',
				'HEATING',
				'HOMEOWNERS_ASSOCIATION',
				'HOT_TUB',
				'HOUSEKEEPING',
				'INSURANCE',
				'PROPERTY_INSURANCE',
				'INTERNET',
				'LATE_CHECK_IN',
				'LATE_CHECKOUT',
				'LAUNDRY',
				'LINENS',
				'MANAGEMENT',
				'MEAL',
				'MEET_AND_GREET',
				'MINIBAR',
				'MISCELLANEOUS',
				'OIL',
				'PARKING',
				'PAYMENT_FEE',
				'PET',
				'POOL',
				'POOL_HEATING',
				'RESERVATION_FEE',
				'RESORT',
				'SERVICE',
				'SHIPPING',
				'SPA',
				'TOILETRIES',
				'TOTAL_PAYOUT_BASED',
				'TOUR',
				'TOWELS',
				'TRANSFER',
				'TRANSPORTATION',
				'UTILITY_FEE',
				'VALET',
				'VIP_SERVICES',
				'WATER',
				'WELLNESS',
				'WIFI',
				'WOOD',
			])
			.optional()
			.describe(
				"When normalType AFE (Additional Fee) is selected, secondIdentifier is required, else it's forbidden. Second identifier is the type of the additional fee",
			),
		normalType: z
			.enum([
				'CF',
				'CFE',
				'PCM',
				'LT',
				'CT',
				'VAT',
				'GST',
				'TT',
				'TAX',
				'ST',
				'COT',
				'OCT',
				'TOT',
				'HSHAT',
				'HST',
				'MAT',
				'AFE',
			])
			.describe(
				'Invoice item type identifier. Read more about valid enums <a href="https://open-api-docs.guesty.com/docs/valid-enumerations">here</a>',
			),
		realizationDates: z
			.array(
				z.strictObject({
					date: day
						.optional()
						.describe(
							'The date in which the invoice item fee is to be realized. Provide if you want to set a single date for the realization date. Allowed only if "from" and "to" are not provided.',
						),
					from: day
						.optional()
						.describe(
							'The start date of the realization date range. Provide if you want to set a range for the realization dates, If you provide the "from" date, you must provide the "to" date.',
						),
					to: day
						.optional()
						.describe(
							'The end date of the realization date range. Provide if you want to set a range for the realization dates, If you provide the "to" date, you must provide the "from" date.',
						),
				}),
			)
			.optional()
			.describe(
				'The date in which the invoice item fee is to be realized. If not provided, the system sets a default based on the earliest available date.',
			),
		stayIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Which stay this charge belongs to when a guest changes units during one reservation (`0` = first stay, `1` = second, and so on). - **Single-stay** (folio has no mid-stay `perStayTotals`): omit `stayIndex`. If sent, it is ignored and not stored.',
			),
		isUpsellFee: z
			.boolean()
			.optional()
			.describe(
				'When `true`, marks this invoice item as an upsell fee (sold after booking). Only allowed when `normalType` is `AFE`; any other normal type returns 400.',
			),
	}),
});
const guestsListInput = z.strictObject({
	columns: z.string().describe('Selection of columns, separated by space'),
	filters: z
		.record(z.string(), z.json())
		.optional()
		.describe('Field and condition, such as {"tags":{"@in":["vip"]}}.'),
	limit: z.number().min(0).optional().describe('25 if you leave it out.'),
	skip: z.number().min(0).optional().describe('Pagination skip'),
});
const guestsGetInput = z.strictObject({
	guestId: segment.describe('Guest id'),
	fields: z.string().describe('Fields'),
});
const guestsCreateInput = z.strictObject({
	body: z.strictObject({
		firstName: z.string(),
		lastName: z.string(),
		hometown: z.string().optional(),
		address: inAddres4.optional(),
		picture: z
			.record(z.string(), z.json())
			.optional()
			.describe('A link to guest’s picture in different sizes'),
		email: z
			.string()
			.optional()
			.describe('The main contact email of the guest'),
		emails: z
			.array(z.string())
			.optional()
			.describe('List of additional emails of the guest'),
		phone: z.string().optional().describe('The main contact phone number'),
		phones: z
			.array(z.string())
			.optional()
			.describe('List of additional phone numbers of the guest'),
		notes: z
			.string()
			.optional()
			.describe(
				'Attention notes about the guest, describing important pieces of information about the guest, to review for all reservations (e.g. “Requires accessibility equipment”). Displayed as “Attention notes” in the user interface.',
			),
		contactType: z.enum(['guest', 'owner']).optional(),
		tags: z
			.array(
				z.enum([
					'vip',
					'friendsAndFamily',
					'staff',
					'management',
					'blocklisted',
					'loyaltyProgram',
				]),
			)
			.optional()
			.describe(
				'Tags for describing the guest at a glance + show the enum for the field to show the allowed options',
			),
		goodToKnowNotes: z
			.string()
			.optional()
			.describe(
				'“Good to know” notes about the guest. Notes to help capture facts about the guest that will help the team to personalize the guest’s stays (e.g. “Big football fan”)',
			),
		preferredLanguage: z
			.enum([
				'en',
				'es',
				'fr',
				'ma',
				'aa',
				'ab',
				'ae',
				'af',
				'ak',
				'am',
				'an',
				'ar',
				'as',
				'av',
				'ay',
				'az',
				'ba',
				'be',
				'bg',
				'bh',
				'bi',
				'bm',
				'bn',
				'bo',
				'br',
				'bs',
				'ca',
				'ce',
				'ch',
				'co',
				'cr',
				'cs',
				'cu',
				'cv',
				'cy',
				'da',
				'de',
				'dv',
				'dz',
				'ee',
				'el',
				'eo',
				'et',
				'eu',
				'fa',
				'ff',
				'fi',
				'fj',
				'fo',
				'fy',
				'ga',
				'gd',
				'gl',
				'gn',
				'gu',
				'gv',
				'ha',
				'he',
				'hi',
				'ho',
				'hr',
				'ht',
				'hu',
				'hy',
				'hz',
				'ia',
				'id',
				'ie',
				'ig',
				'ii',
				'ik',
				'io',
				'is',
				'it',
				'iu',
				'ja',
				'jv',
				'ka',
				'kg',
				'ki',
				'kj',
				'kk',
				'kl',
				'km',
				'kn',
				'ko',
				'kr',
				'ks',
				'ku',
				'kv',
				'kw',
				'ky',
				'la',
				'lb',
				'lg',
				'li',
				'ln',
				'lo',
				'lt',
				'lu',
				'lv',
				'mg',
				'mh',
				'mi',
				'mk',
				'ml',
				'mn',
				'mr',
				'ms',
				'mt',
				'my',
				'na',
				'nb',
				'nd',
				'ne',
				'ng',
				'nl',
				'nn',
				'no',
				'nr',
				'nv',
				'ny',
				'oc',
				'oj',
				'om',
				'or',
				'os',
				'pa',
				'pi',
				'pl',
				'ps',
				'pt',
				'qu',
				'rm',
				'rn',
				'ro',
				'ru',
				'rw',
				'sa',
				'sc',
				'sd',
				'se',
				'sg',
				'si',
				'sk',
				'sl',
				'sm',
				'sn',
				'so',
				'sq',
				'sr',
				'ss',
				'st',
				'su',
				'sv',
				'sw',
				'ta',
				'te',
				'tg',
				'th',
				'ti',
				'tk',
				'tl',
				'tn',
				'to',
				'tr',
				'ts',
				'tt',
				'tw',
				'ty',
				'ug',
				'uk',
				'ur',
				'uz',
				've',
				'vi',
				'vo',
				'wa',
				'wo',
				'xh',
				'yi',
				'yo',
				'za',
				'zh',
				'zu',
			])
			.optional(),
		birthday: moment.optional(),
		gender: z.enum(['male', 'female', 'other']).optional(),
		maritalStatus: z
			.enum(['single', 'married', 'widowed', 'separated', 'divorced'])
			.optional(),
		dietaryPreferences: z
			.array(z.string())
			.optional()
			.describe(
				'You can pick one of the predefined options, or create a new one for your account',
			),
		allergies: z
			.array(z.string())
			.optional()
			.describe(
				'You can pick one of the predefined options, or create a new one for your account',
			),
		interests: z
			.array(z.string())
			.optional()
			.describe(
				'You can pick one of the predefined options, or create a new one for your account',
			),
		pronouns: z
			.enum(['he/him/his', 'she/her/hers', 'they/them/their', 'xe/xem/xyr'])
			.optional(),
		kids: z.number().min(0).optional(),
		passportNumber: z.string().optional(),
		identityNumber: z.string().optional().describe('Identity Card Number'),
		nationality: z
			.enum([
				'af',
				'ax',
				'al',
				'dz',
				'as',
				'ad',
				'ao',
				'ai',
				'aq',
				'ag',
				'ar',
				'am',
				'aw',
				'au',
				'at',
				'az',
				'bs',
				'bh',
				'bd',
				'bb',
				'by',
				'be',
				'bz',
				'bj',
				'bm',
				'bt',
				'bo',
				'bq',
				'ba',
				'bw',
				'bv',
				'br',
				'io',
				'bn',
				'bg',
				'bf',
				'bi',
				'kh',
				'cm',
				'ca',
				'cv',
				'ky',
				'cf',
				'td',
				'cl',
				'cn',
				'cx',
				'cc',
				'co',
				'km',
				'cg',
				'cd',
				'ck',
				'cr',
				'ci',
				'hr',
				'cu',
				'cw',
				'cy',
				'cz',
				'dk',
				'dj',
				'dm',
				'do',
				'ec',
				'eg',
				'sv',
				'gq',
				'er',
				'ee',
				'et',
				'fk',
				'fo',
				'fj',
				'fi',
				'fr',
				'gf',
				'pf',
				'tf',
				'ga',
				'gm',
				'ge',
				'de',
				'gh',
				'gi',
				'gr',
				'gl',
				'gd',
				'gp',
				'gu',
				'gt',
				'gg',
				'gn',
				'gw',
				'gy',
				'ht',
				'hm',
				'va',
				'hn',
				'hk',
				'hu',
				'is',
				'in',
				'id',
				'ir',
				'iq',
				'ie',
				'im',
				'il',
				'it',
				'jm',
				'jp',
				'je',
				'jo',
				'kz',
				'ke',
				'ki',
				'kp',
				'kr',
				'xk',
				'kw',
				'kg',
				'la',
				'lv',
				'lb',
				'ls',
				'lr',
				'ly',
				'li',
				'lt',
				'lu',
				'mo',
				'mk',
				'mg',
				'mw',
				'my',
				'mv',
				'ml',
				'mt',
				'mh',
				'mq',
				'mr',
				'mu',
				'yt',
				'mx',
				'fm',
				'md',
				'mc',
				'mn',
				'me',
				'ms',
				'ma',
				'mz',
				'mm',
				'na',
				'nr',
				'np',
				'nl',
				'an',
				'nc',
				'nz',
				'ni',
				'ne',
				'ng',
				'nu',
				'nf',
				'mp',
				'no',
				'om',
				'pk',
				'pw',
				'ps',
				'pa',
				'pg',
				'py',
				'pe',
				'ph',
				'pn',
				'pl',
				'pt',
				'pr',
				'qa',
				're',
				'ro',
				'ru',
				'rw',
				'bl',
				'sh',
				'kn',
				'lc',
				'mf',
				'pm',
				'vc',
				'ws',
				'sm',
				'st',
				'sa',
				'sn',
				'rs',
				'cs',
				'sc',
				'sl',
				'sg',
				'sx',
				'sk',
				'si',
				'sb',
				'so',
				'za',
				'gs',
				'ss',
				'es',
				'lk',
				'sd',
				'sr',
				'sj',
				'sz',
				'se',
				'ch',
				'sy',
				'tw',
				'tj',
				'tz',
				'th',
				'tl',
				'tg',
				'tk',
				'to',
				'tt',
				'tn',
				'tr',
				'tm',
				'tc',
				'tv',
				'ug',
				'ua',
				'ae',
				'gb',
				'us',
				'um',
				'uy',
				'uz',
				'vu',
				've',
				'vn',
				'vg',
				'vi',
				'wf',
				'eh',
				'ye',
				'zm',
				'zw',
			])
			.optional(),
		otaLinks: z
			.array(
				z.strictObject({
					type: z.enum(['airbnb']).optional(),
					url: z
						.enum(['https://www.airbnb.com'])
						.optional()
						.describe('The url must include “https://” prefix'),
				}),
			)
			.optional()
			.describe('A link to the guest’s profile on an OTA'),
	}),
});
const guestsUpdateInput = z.strictObject({
	guestId: segment.describe('Guest id'),
	body: z.strictObject({
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		hometown: z.string().optional(),
		address: inAddres4.optional(),
		picture: z
			.record(z.string(), z.json())
			.optional()
			.describe('A link to guest’s picture in different sizes'),
		email: z
			.string()
			.optional()
			.describe('The main contact email of the guest'),
		emails: z
			.array(z.string())
			.optional()
			.describe('List of additional emails of the guest'),
		phone: z.string().optional().describe('The main contact phone number'),
		phones: z
			.array(z.string())
			.optional()
			.describe('List of additional phone numbers of the guest'),
		notes: z
			.string()
			.optional()
			.describe(
				'Attention notes about the guest, describing important pieces of information about the guest, to review for all reservations (e.g. “Requires accessibility equipment”). Displayed as “Attention notes” in the user interface.',
			),
		tags: z
			.array(
				z.enum([
					'vip',
					'friendsAndFamily',
					'staff',
					'management',
					'blocklisted',
					'loyaltyProgram',
				]),
			)
			.describe(
				'Tags for describing the guest at a glance + show the enum for the field to show the allowed options',
			),
		goodToKnowNotes: z
			.string()
			.optional()
			.describe(
				'“Good to know” notes about the guest. Notes to help capture facts about the guest that will help the team to personalize the guest’s stays (e.g. “Big football fan”)',
			),
		preferredLanguage: z
			.enum([
				'en',
				'es',
				'fr',
				'ma',
				'aa',
				'ab',
				'ae',
				'af',
				'ak',
				'am',
				'an',
				'ar',
				'as',
				'av',
				'ay',
				'az',
				'ba',
				'be',
				'bg',
				'bh',
				'bi',
				'bm',
				'bn',
				'bo',
				'br',
				'bs',
				'ca',
				'ce',
				'ch',
				'co',
				'cr',
				'cs',
				'cu',
				'cv',
				'cy',
				'da',
				'de',
				'dv',
				'dz',
				'ee',
				'el',
				'eo',
				'et',
				'eu',
				'fa',
				'ff',
				'fi',
				'fj',
				'fo',
				'fy',
				'ga',
				'gd',
				'gl',
				'gn',
				'gu',
				'gv',
				'ha',
				'he',
				'hi',
				'ho',
				'hr',
				'ht',
				'hu',
				'hy',
				'hz',
				'ia',
				'id',
				'ie',
				'ig',
				'ii',
				'ik',
				'io',
				'is',
				'it',
				'iu',
				'ja',
				'jv',
				'ka',
				'kg',
				'ki',
				'kj',
				'kk',
				'kl',
				'km',
				'kn',
				'ko',
				'kr',
				'ks',
				'ku',
				'kv',
				'kw',
				'ky',
				'la',
				'lb',
				'lg',
				'li',
				'ln',
				'lo',
				'lt',
				'lu',
				'lv',
				'mg',
				'mh',
				'mi',
				'mk',
				'ml',
				'mn',
				'mr',
				'ms',
				'mt',
				'my',
				'na',
				'nb',
				'nd',
				'ne',
				'ng',
				'nl',
				'nn',
				'no',
				'nr',
				'nv',
				'ny',
				'oc',
				'oj',
				'om',
				'or',
				'os',
				'pa',
				'pi',
				'pl',
				'ps',
				'pt',
				'qu',
				'rm',
				'rn',
				'ro',
				'ru',
				'rw',
				'sa',
				'sc',
				'sd',
				'se',
				'sg',
				'si',
				'sk',
				'sl',
				'sm',
				'sn',
				'so',
				'sq',
				'sr',
				'ss',
				'st',
				'su',
				'sv',
				'sw',
				'ta',
				'te',
				'tg',
				'th',
				'ti',
				'tk',
				'tl',
				'tn',
				'to',
				'tr',
				'ts',
				'tt',
				'tw',
				'ty',
				'ug',
				'uk',
				'ur',
				'uz',
				've',
				'vi',
				'vo',
				'wa',
				'wo',
				'xh',
				'yi',
				'yo',
				'za',
				'zh',
				'zu',
			])
			.optional(),
		birthday: moment.optional(),
		gender: z.enum(['male', 'female', 'other']).optional(),
		maritalStatus: z
			.enum(['single', 'married', 'widowed', 'separated', 'divorced'])
			.optional(),
		dietaryPreferences: z
			.array(z.string())
			.optional()
			.describe(
				'You can pick one of the predefined options, or create a new one for your account',
			),
		allergies: z
			.array(z.string())
			.optional()
			.describe(
				'You can pick one of the predefined options, or create a new one for your account',
			),
		interests: z
			.array(z.string())
			.optional()
			.describe(
				'You can pick one of the predefined options, or create a new one for your account',
			),
		pronouns: z
			.enum(['he/him/his', 'she/her/hers', 'they/them/their', 'xe/xem/xyr'])
			.optional(),
		kids: z.number().min(0).optional(),
		passportNumber: z.string().optional(),
		identityNumber: z.string().optional().describe('Identity Card Number'),
		nationality: z
			.enum([
				'af',
				'ax',
				'al',
				'dz',
				'as',
				'ad',
				'ao',
				'ai',
				'aq',
				'ag',
				'ar',
				'am',
				'aw',
				'au',
				'at',
				'az',
				'bs',
				'bh',
				'bd',
				'bb',
				'by',
				'be',
				'bz',
				'bj',
				'bm',
				'bt',
				'bo',
				'bq',
				'ba',
				'bw',
				'bv',
				'br',
				'io',
				'bn',
				'bg',
				'bf',
				'bi',
				'kh',
				'cm',
				'ca',
				'cv',
				'ky',
				'cf',
				'td',
				'cl',
				'cn',
				'cx',
				'cc',
				'co',
				'km',
				'cg',
				'cd',
				'ck',
				'cr',
				'ci',
				'hr',
				'cu',
				'cw',
				'cy',
				'cz',
				'dk',
				'dj',
				'dm',
				'do',
				'ec',
				'eg',
				'sv',
				'gq',
				'er',
				'ee',
				'et',
				'fk',
				'fo',
				'fj',
				'fi',
				'fr',
				'gf',
				'pf',
				'tf',
				'ga',
				'gm',
				'ge',
				'de',
				'gh',
				'gi',
				'gr',
				'gl',
				'gd',
				'gp',
				'gu',
				'gt',
				'gg',
				'gn',
				'gw',
				'gy',
				'ht',
				'hm',
				'va',
				'hn',
				'hk',
				'hu',
				'is',
				'in',
				'id',
				'ir',
				'iq',
				'ie',
				'im',
				'il',
				'it',
				'jm',
				'jp',
				'je',
				'jo',
				'kz',
				'ke',
				'ki',
				'kp',
				'kr',
				'xk',
				'kw',
				'kg',
				'la',
				'lv',
				'lb',
				'ls',
				'lr',
				'ly',
				'li',
				'lt',
				'lu',
				'mo',
				'mk',
				'mg',
				'mw',
				'my',
				'mv',
				'ml',
				'mt',
				'mh',
				'mq',
				'mr',
				'mu',
				'yt',
				'mx',
				'fm',
				'md',
				'mc',
				'mn',
				'me',
				'ms',
				'ma',
				'mz',
				'mm',
				'na',
				'nr',
				'np',
				'nl',
				'an',
				'nc',
				'nz',
				'ni',
				'ne',
				'ng',
				'nu',
				'nf',
				'mp',
				'no',
				'om',
				'pk',
				'pw',
				'ps',
				'pa',
				'pg',
				'py',
				'pe',
				'ph',
				'pn',
				'pl',
				'pt',
				'pr',
				'qa',
				're',
				'ro',
				'ru',
				'rw',
				'bl',
				'sh',
				'kn',
				'lc',
				'mf',
				'pm',
				'vc',
				'ws',
				'sm',
				'st',
				'sa',
				'sn',
				'rs',
				'cs',
				'sc',
				'sl',
				'sg',
				'sx',
				'sk',
				'si',
				'sb',
				'so',
				'za',
				'gs',
				'ss',
				'es',
				'lk',
				'sd',
				'sr',
				'sj',
				'sz',
				'se',
				'ch',
				'sy',
				'tw',
				'tj',
				'tz',
				'th',
				'tl',
				'tg',
				'tk',
				'to',
				'tt',
				'tn',
				'tr',
				'tm',
				'tc',
				'tv',
				'ug',
				'ua',
				'ae',
				'gb',
				'us',
				'um',
				'uy',
				'uz',
				'vu',
				've',
				'vn',
				'vg',
				'vi',
				'wf',
				'eh',
				'ye',
				'zm',
				'zw',
			])
			.optional(),
		otaLinks: z
			.array(
				z.strictObject({
					type: z.enum(['airbnb']).optional(),
					url: z
						.enum(['https://www.airbnb.com'])
						.optional()
						.describe('The url must include “https://” prefix'),
				}),
			)
			.optional()
			.describe('A link to the guest’s profile on an OTA'),
	}),
});
const guestCodesGetInput = z.strictObject({
	reservationId: identifier.describe(
		'Reservation ID for which the guest code is needed',
	),
});
const houseRulesListInput = z.strictObject({
	propertyIds: z.array(z.string()).describe('IDs of the requested unitTypes'),
});
const houseRulesGetInput = z.strictObject({
	unitTypeId: segment.describe('ID of the requested unitType'),
});
const houseRulesUpdateInput = z.strictObject({
	unitTypeId: segment.describe('ID of the requested unitType'),
	body: z.strictObject({
		additionalRules: z.string().optional(),
		childrenRules: z
			.strictObject({
				suitableForChildren: z.boolean().optional(),
				suitableForInfants: z.boolean().optional(),
				reason: z.string().optional(),
			})
			.optional(),
		petsAllowed: z
			.strictObject({
				enabled: z.boolean().optional(),
				chargeType: z.string().optional(),
			})
			.optional(),
		quietBetween: z
			.strictObject({
				enabled: z.boolean().optional(),
				hours: z
					.strictObject({
						start: z.string().optional(),
						end: z.string().optional(),
					})
					.optional(),
			})
			.optional(),
		smokingAllowed: z
			.strictObject({ enabled: z.boolean().optional() })
			.optional(),
		suitableForEvents: z
			.strictObject({ enabled: z.boolean().optional() })
			.optional(),
		minimumAge: z.number().int().optional(),
	}),
});
const houseRulesUpdateManyInput = z.strictObject({
	body: z.array(
		z.strictObject({
			unitTypeId: identifier.optional(),
			houseRules: inUnitTypeId.optional(),
		}),
	),
});
const listingsListInput = z.strictObject({
	ids: identifier
		.optional()
		.describe('Limit results to these ids, comma separated'),
	nids: z
		.string()
		.optional()
		.describe('Limit results to not include these ids, comma separated'),
	viewId: identifier
		.optional()
		.describe(
			'Retrieve a specific saved listings view (a view is a saved custom report)',
		),
	q: z
		.string()
		.optional()
		.describe(
			'Search query string. Searches in title, internalNote, address.full',
		),
	city: z.string().optional().describe('Limit results to city'),
	active: z
		.boolean()
		.optional()
		.describe(
			"Limit results to active state. Boolean, true for only active, false for only inactive, don't include for all.",
		),
	pmsActive: z
		.boolean()
		.optional()
		.describe(
			"Limit results to listings with the feature pms active. Boolean, true for only active, false for only inactive, don't include for all.",
		),
	integrationId: identifier
		.optional()
		.describe('Limit results to specific integration'),
	listed: z
		.boolean()
		.optional()
		.describe(
			"Limit results to listed state. Boolean, true for only listed, false for only unlisted, don't include for all.",
		),
	available: z
		.strictObject({
			checkIn: day,
			checkOut: day,
			minOccupancy: z.number().int().min(1).optional(),
		})
		.optional()
		.describe('Only listings that are free on these dates.'),
	ignoreFlexibleBlocks: z
		.boolean()
		.optional()
		.describe('Shows available listings and listings with flexible blocks.'),
	tags: z
		.string()
		.optional()
		.describe('Limit results to listings with specific tag'),
	fields: z
		.string()
		.optional()
		.describe('Selection of fields, separated by space'),
	sort: z
		.string()
		.optional()
		.describe("ascending alphabetical sort, use '-' for descending sort"),
	limit: z.number().optional().describe('25 if you leave it out.'),
	skip: z.number().optional().describe('Pagination skip'),
});
const listingsGetInput = z.strictObject({
	id: segment.describe('Listing ID'),
	fields: z
		.string()
		.optional()
		.describe(
			"Listings fields to retrieve, separated by space. E.g. use 'paymentProviderId' to retrieve the listing's Stripe providerAccountId.",
		),
});
const listingsCreateInput = z.strictObject({
	body: z.strictObject({
		address: z
			.strictObject({
				zipcode: z.string().optional(),
				state: z.string().optional(),
				full: z.string().optional().describe('full address'),
				lng: z.number().optional(),
				lat: z.number().optional(),
				street: z.string().optional(),
				city: z.string().optional(),
				country: z.string().optional(),
			})
			.describe(
				'Listing address. Any full address will do (the data will be parsed into the rest of the address fields). Use the [Address endpoints](https://open-api-docs.guesty.com/reference/addresscontroller_updateaddress) to manage address details.',
			),
		title: z.string().describe('Listing title. Must be 3-50 characters long'),
		origin: z
			.string()
			.optional()
			.describe('Marks the origin platform that the listing was migrated from'),
		originId: identifier
			.optional()
			.describe('Marks the origin platform listing ID'),
		accommodates: z
			.number()
			.optional()
			.describe(
				'Maximum number of guests the listing accommodates. Defaults to 2.',
			),
		bathrooms: z
			.number()
			.optional()
			.describe(
				'Starting March 4th 2025, the bathroom field will be deprecated. Please use the [Spaces endpoints](https://open-api-docs.guesty.com/reference/post_properties-spaces-unit-type-unittypeid-add) to add and manage bathroom details moving forward.',
			),
		minimumAge: z
			.number()
			.optional()
			.describe(
				'Minimum age required for the primary guest of a reservation at this listing.',
			),
		prices: z
			.strictObject({
				guestsIncludedInRegularFee: z
					.number()
					.optional()
					.describe(
						'The number of guests covered by the price. The `extraPersonFee` will be applied for each additional guest beyond this number.',
					),
				extraPersonFee: z
					.number()
					.optional()
					.describe(
						'The amount of fee which is added for each extra person, above `guestsIncludedInRegularFee`, in the reservation',
					),
				basePrice: z
					.number()
					.optional()
					.describe(
						'The [default rate](https://help.guesty.com/hc/en-gb/articles/9371527371421-Setting-a-listing-s-base-price) per night. This will apply to the weekend if no weekend price is defined.',
					),
				basePriceUSD: z
					.number()
					.optional()
					.describe('The default rate per night in USD for the listing'),
				monthlyPriceFactor: z
					.number()
					.optional()
					.describe(
						'The [monthly length of stay discount](https://help.guesty.com/hc/en-gb/articles/9371253961501-Setting-up-weekly-or-monthly-discounts). It is written as a decimal and represented as 100% less the discount. E.g.,0.8 grants a 20% discount.',
					),
				weeklyPriceFactor: z
					.number()
					.optional()
					.describe(
						'The [weekly length of stay discount](https://help.guesty.com/hc/en-gb/articles/9371253961501-Setting-up-weekly-or-monthly-discounts). It is written as a decimal and represented as 100% less the discount. E.g. 0.95 grants a 5% discount.',
					),
				weekendBasePrice: z
					.number()
					.optional()
					.describe(
						'The default [weekend rate](https://help.guesty.com/hc/en-gb/articles/9371527371421-Setting-a-listing-s-base-price#h_01HRPK6TGD5P6G3G50N84ZAME5) per night.',
					),
				securityDepositFee: z
					.number()
					.optional()
					.describe(
						'Set the [security deposit](https://help.guesty.com/hc/en-gb/articles/9360948779037-Setting-up-a-listing-s-security-deposit) for the property.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency to be used for bookings at the property. Choose from [this list](https://open-api-docs.guesty.com/docs/valid-enumerations#supported-currencies) of ISO 4217 alphabetic codes. E.g., USD.',
					),
				cleaningFee: z
					.number()
					.optional()
					.describe(
						'The price charged to the guest for [cleaning](https://help.guesty.com/hc/en-gb/articles/9371268634013-Adding-or-editing-a-listing-s-cleaning-fee) the property between stays. Not to be confused with the additional fee cleaning fee option, which is a separate fee that can be set and charged to the guest for additional cleaning services.',
					),
			})
			.describe(
				'Listing pricing configuration, such as base price, currency, and extra guest fees.',
			),
		terms: z
			.strictObject({
				minNights: z
					.number()
					.optional()
					.describe('The default minimum stay length for this listing.'),
				maxNights: z
					.number()
					.optional()
					.describe('The default maximum stay length for this listing.'),
				cancellation: z.string().optional(),
			})
			.describe(
				'Booking terms for the listing, such as minimum and maximum nights.',
			),
		timezone: z
			.string()
			.describe(
				'IANA time zone of the listing. Guesty would set Asia/Jerusalem without one.',
			),
		propertyType: z
			.enum([
				'Aparthotel',
				'Apartment',
				'Barn',
				'Bed & Breakfast',
				'Boat',
				'Boutique hotel',
				'Bungalow',
				'Cabin',
				'Camper/RV',
				'Casa particular (Cuba)',
				'Castle',
				'Cave',
				'Chalet',
				'Condominium',
				'Cottage',
				'Cycladic house (Greece)',
				'Dammuso',
				'Dome house',
				'Dorm',
				'Earth house',
				'Farm stay',
				'Guest suite',
				'Guesthouse',
				'Heritage hotel (India)',
				'Holiday home',
				'Hostel',
				'Hotel',
				'House',
				'Houseboat',
				'Hut',
				'Igloo',
				'In-law',
				'Inn',
				'Island',
				'Lighthouse',
				'Loft',
				'Minsu',
				'Nature lodge',
				'Other',
				'Parking Space',
				'Pension (South Korea)',
				'Plane',
				'Resort',
				'Rv',
				'Ryokan (Japan)',
				'Serviced apartment',
				'Shepherds hut',
				'Studio',
				'Tent',
				'Timeshare',
				'Tiny house',
				'Tipi',
				'Townhouse',
				'Train',
				'Treehouse',
				'Trullo (Italy)',
				'Vacation home',
				'Villa',
				'Windmill',
				'Yurt',
			])
			.optional()
			.describe(
				'Describes the kind of property where your guest will stay (e.g., Apartment, House, Villa, Boat, Tent, etc.). Corresponds to the Property type in the UI',
			),
		roomType: z
			.enum(['Entire home/apt', 'Private room', 'Shared room'])
			.optional()
			.describe(
				'Indicates the level of privacy your guest will have during their stay (e.g., Entire home/apt, Private room, or Shared room). Corresponds to the Listing type in the UI',
			),
		otaRoomType: z
			.enum([
				'Apartment',
				'Bed in dormitory',
				'Bungalow',
				'Chalet',
				'Dormitory room',
				'Double',
				'Family',
				'Holiday home',
				'Mobile home',
				'Quadruple',
				'Single',
				'Studio',
				'Suite',
				'Tent',
				'Triple',
				'Twin',
				'Villa',
			])
			.optional()
			.describe(
				'A Booking.com-specific field that defines either the property type or room capacity, depending on whether the stay is in a full unit or a single-room setup (e.g., Suite, Double, Villa, Bed in dormitory). Corresponds to the Room type in the UI',
			),
		pictures: z.array(inPicture).describe('Array of listing pictures.'),
		defaultCheckInTime: z
			.string()
			.optional()
			.describe(
				'Default check-in time for reservations at this listing, in HH:mm format.',
			),
		defaultCheckOutTime: z
			.string()
			.optional()
			.describe(
				'Default check-out time for reservations at this listing, in HH:mm format.',
			),
		type: z.enum(['SINGLE', 'MTL']).optional().describe('Listing type'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Array of free-text tags associated with the listing.'),
		pms: z
			.strictObject({
				active: z.boolean().optional(),
				automation: z
					.strictObject({
						autoList: z
							.strictObject({
								active: z.boolean().optional(),
								config: z.array(z.string()).optional(),
							})
							.optional(),
					})
					.optional(),
				inbox: z
					.strictObject({ customSignature: z.string().optional() })
					.optional(),
				cleaningStatus: z
					.strictObject({
						value: z
							.enum(['clean', 'waitingForInspection', 'dirty', 'unknown'])
							.optional(),
						updatedAt: moment
							.optional()
							.describe(
								'The date and time when the cleaning status was last updated.',
							),
					})
					.optional(),
				paymentProcessing: z
					.strictObject({
						active: z.boolean().optional(),
						paymentProviders: z
							.strictObject({ stripe: inStripe.optional() })
							.optional(),
					})
					.optional(),
				autoPayments: z
					.strictObject({
						policy: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			})
			.optional()
			.describe(
				'Property management system (PMS) configuration for the listing.',
			),
		owners: z
			.array(
				z.union([
					z.string(),
					z.strictObject({
						_id: identifier.describe('Unique Guesty owner ID.'),
					}),
				]),
			)
			.optional()
			.describe('Left out, it becomes empty. Owners assigned to the listing'),
		nickname: z
			.string()
			.describe('Listing nickname. Must be 1-20 characters long.'),
		amenities: z
			.array(z.string())
			.optional()
			.describe(
				'Array of amenity names available at the listing. Manage amenities via the [Amenities endpoints](https://open-api-docs.guesty.com/reference/getsupportedamenities).',
			),
		mtl: z
			.strictObject({
				aas: z
					.string()
					.optional()
					.describe(
						"Choose when to assign a reservation to a unit. It can be one of the following: 'oc'(on create), 'm'(manual), or 'bc'(before check-in)",
					),
				aao: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Defines the automatic assignment rules for the selected multi-unit - it is not relevant for listings that have manual assignment logic (`"aas": "m"`).',
					),
				bc: z
					.number()
					.nullable()
					.optional()
					.describe(
						'When `"aas": "bc"`, set the number of days before check-in to assign the reservation to a unit.',
					),
				c: z
					.array(z.string())
					.nullable()
					.optional()
					.describe(
						'Array with the listing IDs of sub-units linked with the multi-unit. This field is only relevant for multi-unit listings.',
					),
				p: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The listing ID of the multiunit the sub-unit listing is linked with. This field is only relevant for sub-unit listings.',
					),
				hdb4: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Defines the number of days before check-in to highlight unassigned upcoming reservations on the multi-calendar.',
					),
				lmcn: z
					.boolean()
					.optional()
					.describe(
						'Set to `true` if the availability should be calculated according to max consecutive nights. Otherwise it will be calculated according to the number of vacant sub-units (`false`).',
					),
			})
			.optional()
			.describe(
				'The multi-unit settings for onboarding a multi-unit property.',
			),
		manageSubunitPictures: z
			.boolean()
			.optional()
			.describe(
				"Whether pictures are managed at the sub-unit level for multi-unit (MTL) listings. Set as true for the sub-units to inherit the multi-unit's pictures, or false to manage the pictures on the unit level.",
			),
		isListed: z
			.boolean()
			.optional()
			.describe('Whether the listing is published and visible.'),
		numberOfChildrenToCreate: z
			.number()
			.optional()
			.describe(
				'Number of child/sub-unit listings to create when creating a multi-unit (MTL) listing.',
			),
		isTest: z
			.boolean()
			.optional()
			.describe(
				"Marks the listing as a test property. Test property titles must include the 'Test_' prefix. Only SINGLE-type listings can be selected.",
			),
		areaSquareFeet: z.number().optional(),
	}),
});
const listingsUpdateDetailsInput = z.strictObject({
	id: segment.describe('Listing ID'),
	body: z.strictObject({
		tags: z
			.array(z.string())
			.optional()
			.describe('Array of free-text tags associated with the listing.'),
		nickname: z.string().optional().describe('Listing nickname.'),
		trashCollectedOn: z
			.string()
			.optional()
			.describe('Day(s) on which trash is collected at the listing.'),
		wifiName: z
			.string()
			.optional()
			.describe('WiFi network name (SSID) at the listing.'),
		wifiPassword: z
			.string()
			.optional()
			.describe('WiFi network password at the listing.'),
		cleaning: z
			.strictObject({
				defaultCleaningTime: z
					.string()
					.optional()
					.describe('The default cleaning time in HH:mm format.'),
				instructions: z.string().optional(),
			})
			.optional()
			.describe('Cleaning configuration for the listing.'),
	}),
});
const listingsUpdateInput = z.strictObject({
	id: segment.describe('Listing ID'),
	body: z.strictObject({
		accommodates: z
			.number()
			.optional()
			.describe('Maximum number of guests the listing accommodates.'),
		bathrooms: z
			.number()
			.optional()
			.describe(
				'Starting March 4th 2025, the bathroom field will be deprecated. Please use the Spaces endpoints to add and manage bathroom details moving forward.',
			),
		minimumAge: z
			.number()
			.optional()
			.describe(
				'Minimum age required for the primary guest of a reservation at this listing.',
			),
		defaultCheckInTime: z
			.string()
			.optional()
			.describe(
				'Default check-in time for reservations at this listing, in HH:mm format.',
			),
		defaultCheckOutTime: z
			.string()
			.optional()
			.describe(
				'Default check-out time for reservations at this listing, in HH:mm format.',
			),
		timezone: z
			.string()
			.optional()
			.describe('IANA timezone identifier for the listing.'),
		propertyType: z
			.enum([
				'Aparthotel',
				'Apartment',
				'Barn',
				'Bed & Breakfast',
				'Boat',
				'Boutique hotel',
				'Bungalow',
				'Cabin',
				'Camper/RV',
				'Casa particular (Cuba)',
				'Castle',
				'Cave',
				'Chalet',
				'Condominium',
				'Cottage',
				'Cycladic house (Greece)',
				'Dammuso',
				'Dome house',
				'Dorm',
				'Earth house',
				'Farm stay',
				'Guest suite',
				'Guesthouse',
				'Heritage hotel (India)',
				'Holiday home',
				'Hostel',
				'Hotel',
				'House',
				'Houseboat',
				'Hut',
				'Igloo',
				'In-law',
				'Inn',
				'Island',
				'Lighthouse',
				'Loft',
				'Minsu',
				'Nature lodge',
				'Other',
				'Parking Space',
				'Pension (South Korea)',
				'Plane',
				'Resort',
				'Rv',
				'Ryokan (Japan)',
				'Serviced apartment',
				'Shepherds hut',
				'Studio',
				'Tent',
				'Timeshare',
				'Tiny house',
				'Tipi',
				'Townhouse',
				'Train',
				'Treehouse',
				'Trullo (Italy)',
				'Vacation home',
				'Villa',
				'Windmill',
				'Yurt',
			])
			.optional()
			.describe(
				'Describes the kind of property where your guest will stay (e.g., Apartment, House, Villa, Boat, Tent, etc.). Corresponds to the Property type in the UI',
			),
		roomType: z
			.enum(['Entire home/apt', 'Private room', 'Shared room'])
			.optional()
			.describe(
				'Indicates the level of privacy your guest will have during their stay (e.g., Entire home/apt, Private room, or Shared room). Corresponds to the Listing type in the UI',
			),
		otaRoomType: z
			.enum([
				'Apartment',
				'Bed in dormitory',
				'Bungalow',
				'Chalet',
				'Dormitory room',
				'Double',
				'Family',
				'Holiday home',
				'Mobile home',
				'Quadruple',
				'Single',
				'Studio',
				'Suite',
				'Tent',
				'Triple',
				'Twin',
				'Villa',
			])
			.optional()
			.describe(
				'A Booking.com-specific field that defines either the property type or room capacity, depending on whether the stay is in a full unit or a single-room setup (e.g., Suite, Double, Villa, Bed in dormitory). Corresponds to the Room type in the UI',
			),
		childrenToConnect: z
			.array(z.string())
			.optional()
			.describe('Array with children ids that are supposed to be connected'),
		childrenToDisconnect: z
			.array(z.string())
			.optional()
			.describe('Array with children ids that are supposed to be disconnected'),
		numberOfChildrenToCreate: z
			.number()
			.optional()
			.describe('Number of children to create automatically'),
		address: z
			.strictObject({
				full: z.string().optional().describe('full address'),
				lng: z.number().optional(),
				lat: z.number().optional(),
				street: z.string().optional(),
				city: z.string().optional(),
				country: z.string().optional(),
			})
			.optional()
			.describe('Listing address.'),
		pms: z
			.strictObject({
				active: z.boolean().optional(),
				automation: z
					.strictObject({
						autoList: z
							.strictObject({
								active: z.boolean().optional(),
								config: z.array(z.string()).optional(),
							})
							.optional(),
						hooks: z
							.strictObject({ active: z.boolean().optional() })
							.optional(),
						answeringMachine: z
							.strictObject({ active: z.boolean().optional() })
							.optional(),
						calendarSmartRules: z
							.strictObject({ active: z.boolean().optional() })
							.optional(),
						autoReviews: z
							.strictObject({ active: z.boolean().optional() })
							.optional(),
						autoPricing: z
							.strictObject({ active: z.boolean().optional() })
							.optional(),
						homeAutomation: z
							.strictObject({
								buzzer: z
									.strictObject({ active: z.boolean().optional() })
									.optional(),
							})
							.optional(),
					})
					.optional(),
				inbox: z
					.strictObject({ customSignature: z.string().optional() })
					.optional(),
				cleaningStatus: z
					.strictObject({
						value: z
							.enum(['clean', 'waitingForInspection', 'dirty', 'unknown'])
							.optional(),
						updatedAt: moment
							.optional()
							.describe(
								'The date and time when the cleaning status was last updated.',
							),
						active: z.boolean().optional(),
					})
					.optional(),
				paymentProcessing: z
					.strictObject({
						active: z.boolean().optional(),
						paymentProviders: z
							.strictObject({ stripe: inStripe.optional() })
							.optional(),
					})
					.optional(),
				autoPayments: z
					.strictObject({
						policy: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			})
			.optional()
			.describe(
				'Property management system (PMS) configuration for the listing.',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Array of free-text tags associated with the listing.'),
		nickname: z.string().optional().describe('Listing nickname.'),
		publicDescription: z
			.strictObject({
				summary: z.string().optional(),
				space: z.string().optional(),
				access: z.string().optional(),
				interactionWithGuests: z.string().optional(),
				neighborhood: z.string().optional(),
				transit: z.string().optional(),
				notes: z.string().optional(),
				houseRules: z.string().optional(),
			})
			.optional()
			.describe('Public-facing description sections for the listing.'),
		hostName: z
			.string()
			.optional()
			.describe('Name of the host displayed to guests.'),
		houseManual: z
			.string()
			.optional()
			.describe('House manual text shown to guests.'),
		parkingInstructions: z
			.string()
			.optional()
			.describe('Parking instructions shown to guests.'),
		trashCollectedOn: z
			.string()
			.optional()
			.describe('Day(s) on which trash is collected at the listing.'),
		wifiName: z
			.string()
			.optional()
			.describe('WiFi network name (SSID) at the listing.'),
		wifiPassword: z
			.string()
			.optional()
			.describe('WiFi network password at the listing.'),
		cleaning: z
			.strictObject({
				defaultCleaningTime: z
					.string()
					.optional()
					.describe('The default cleaning time in HH:mm format.'),
				instructions: z.string().optional(),
			})
			.optional()
			.describe('Cleaning configuration for the listing.'),
		isTest: z
			.boolean()
			.optional()
			.describe(
				"Marks the listing as a test property. Test property titles must include the 'Test_' prefix. Only SINGLE-type listings can be selected.",
			),
		active: z.boolean().optional(),
		receptionistsService: z
			.strictObject({ active: z.boolean().optional() })
			.optional(),
		postBookingService: z
			.strictObject({
				monitorReservations: z.boolean().optional(),
				manualWork: z.boolean().optional(),
				findServiceProvider: z.boolean().optional(),
				handleEmergencies: z.boolean().optional(),
				reservationTask: z.boolean().optional(),
			})
			.optional(),
		isListed: z.boolean().optional(),
		title: z.string().optional(),
		terms: z
			.strictObject({
				minNights: z.number().optional(),
				maxNights: z.number().optional(),
			})
			.optional(),
	}),
});
const listingsDeleteInput = z.strictObject({
	id: segment.describe('Listing ID'),
});
const listingsUpdateAvailabilitySettingsInput = z.strictObject({
	id: segment.describe('Listing ID'),
	body: z.strictObject({
		calendarRules: z
			.strictObject({
				weekendMinNights: z.number().optional(),
				defaultAvailability: z.enum(['AVAILABLE', 'BLOCKED']).optional(),
				seasonalMinNights: z
					.array(
						z.strictObject({
							from: day.optional().describe('date of the format YYYY-MM-DD'),
							to: day.optional().describe('date of the format YYYY-MM-DD'),
							minNights: z.number().optional(),
						}),
					)
					.optional(),
				preparationTime: z
					.strictObject({
						defaultSettings: z
							.strictObject({
								days: z.number().optional(),
								when: z.enum(['BEFORE', 'AFTER']).optional(),
							})
							.optional(),
					})
					.optional()
					.describe(
						'To set the preparation time to none, send the preparation time in the following way: \'"preparationTime":{"defaultSettings":{"days":0}}\'',
					),
				rentalPeriods: z
					.array(
						z.strictObject({
							from: day.optional().describe('date of the format YYYY-MM-DD'),
							to: day.optional().describe('date of the format YYYY-MM-DD'),
						}),
					)
					.optional(),
				advanceNotice: z
					.strictObject({
						defaultSettings: z
							.strictObject({
								hours: z
									.number()
									.optional()
									.describe(
										'one, two, three, or seven days in hours. E.g., 72 hours = 3 days, 168 hours = 7 days',
									),
								allowRequestToBook: z.boolean().optional(),
							})
							.optional(),
					})
					.optional(),
				bookingWindow: z
					.strictObject({
						defaultSettings: z
							.strictObject({
								days: z
									.number()
									.optional()
									.describe(
										'Defines how far ahead guests can book the property.',
									),
							})
							.optional(),
					})
					.optional(),
				dynamicCheckin: z
					.strictObject({
						defaultSettings: z
							.strictObject({
								days: z
									.number()
									.optional()
									.describe(
										'The minimum number of days after checkout before a new check-in is allowed, to minimize unbooked gaps between reservations.',
									),
							})
							.optional(),
					})
					.optional()
					.describe(
						'Adjust the time between reservations to optimize occupancy.',
					),
			})
			.describe("Availability rules for the listing's calendar."),
	}),
});
const listingsListCitiesInput = z.strictObject({});
const listingsListTagsInput = z.strictObject({});
const listingsExportCsvInput = z.strictObject({});
const listingsEmailReportInput = z.strictObject({
	body: z.strictObject({ to: email.describe('Who gets the report.') }),
});
const listingCustomFieldsListInput = z.strictObject({
	propertyId: segment.describe('The Guesty property ID.'),
});
const listingCustomFieldsGetInput = z.strictObject({
	propertyId: segment.describe('The Guesty property ID.'),
	fieldId: segment.describe('The custom field ID.'),
});
const listingCustomFieldsUpdateInput = z.strictObject({
	propertyId: segment.describe('The Guesty property ID.'),
	body: z.strictObject({
		customFields: z
			.array(
				z.strictObject({
					fieldId: identifier.describe('Custom Field ID'),
					value: z
						.union([z.string(), z.number(), z.boolean(), moment])
						.describe('Value'),
				}),
			)
			.describe('List of custom fields to update'),
	}),
});
const listingCustomFieldsUpdateWithSubUnitsInput = z.strictObject({
	propertyId: segment.describe('The Guesty property ID.'),
	body: z.strictObject({
		customFields: z
			.array(
				z.strictObject({
					fieldId: identifier.describe('Custom Field ID'),
					value: z
						.union([z.string(), z.number(), z.boolean(), moment])
						.describe('Value'),
				}),
			)
			.describe('List of custom fields to update'),
	}),
});
const listingCustomFieldsDeleteInput = z.strictObject({
	propertyId: segment.describe('The Guesty property ID.'),
	fieldId: segment.describe('The custom field ID.'),
	updateSubUnits: z
		.boolean()
		.optional()
		.describe(
			'Should also update MultiUnit SubUnits (if applicable)? False by default.',
		),
});
const listingLogsListInput = z.strictObject({
	id: segment.describe('Property ID (MongoDB ObjectId)'),
	user: z.string().optional().describe('Filter by user ID (MongoDB ObjectId)'),
	fields: z
		.string()
		.optional()
		.describe('Filter by updated fields, comma separated'),
	from: z
		.string()
		.optional()
		.describe('Filter logs from this date (ISO 8601 format)'),
	to: z
		.string()
		.optional()
		.describe('Filter logs until this date (ISO 8601 format)'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('20 if you leave it out, 20 at most.'),
	skip: z
		.number()
		.min(0)
		.optional()
		.describe('Number of logs to skip for pagination'),
});
const ownerDocumentsListInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	skip: z.number().min(0).optional().describe('Pagination start index'),
	limit: z.number().min(1).optional().describe('10 if you leave it out.'),
	sort: z
		.string()
		.optional()
		.describe('Ordered list of field names to sort by, separated by spaces'),
	q: z.string().optional().describe('Filter expression'),
	type: z.array(z.string()).optional().describe('Type of document'),
	isShared: z.boolean().optional().describe('Include shared documents'),
	isExpired: z.boolean().optional().describe('Include expired documents'),
	minEndDate: z
		.string()
		.optional()
		.describe('Minimum end date in YYYY-MM-DD format'),
	maxEndDate: z
		.string()
		.optional()
		.describe('Maximum end date in YYYY-MM-DD format'),
	includeDeleted: z
		.boolean()
		.optional()
		.describe('Include deleted documents, default is false'),
});
const ownerDocumentsGetInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	documentId: segment.describe('Document id'),
});
const ownerDocumentsUpdateDetailsInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	documentId: segment.describe('Document id'),
	body: z.strictObject({
		name: z.string().optional(),
		description: z.string().optional(),
		type: z
			.enum(['DOCUMENT', 'CONTRACT', 'OWNER1099_COPYB', 'OWNER1099_COPY2'])
			.optional(),
		startDate: z.string().optional().describe('Date in YYYY-MM-DD format'),
		endDate: z.string().optional().describe('Date in YYYY-MM-DD format'),
	}),
});
const ownerDocumentsSetSharingInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	documentId: segment.describe('Document id'),
	body: z.strictObject({ isShared: z.boolean() }),
});
const ownerDocumentsDeleteInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	documentId: segment.describe('Document id'),
});
const ownerReservationsCreateConfirmedInput = z.strictObject({
	body: z.strictObject({
		checkInDateLocalized: day.describe(
			'The date when the Owner will check in - with the format of YYYY-MM-DD',
		),
		checkOutDateLocalized: day.describe(
			'The date when the Owner will check out - with the format of YYYY-MM-DD',
		),
		listingId: identifier.describe(
			'Listing Id of the unit that the Owner will be staying in',
		),
		guestId: identifier
			.optional()
			.describe('Guest id of the guest that will be staying in'),
		guest: z
			.strictObject({
				firstName: z.string().describe("Guest's first name"),
				lastName: z.string().describe("Guest's last name"),
				phones: z
					.array(z.string())
					.describe(
						'The guest’s phone numbers written in E.164 format: [+] [country code] [subscriber number including area code]',
					),
				email: z.string().describe("Guest's primary email address"),
				address: z
					.strictObject({
						street: z
							.string()
							.optional()
							.describe(
								'The street address, including house number and street name. It can also be a PO Box',
							),
						zipCode: z
							.string()
							.optional()
							.describe('The postal code or ZIP code of the address'),
						city: z
							.string()
							.optional()
							.describe('The name of the city or town or village'),
						state: z.string().optional().describe('The state or province name'),
						country: z
							.string()
							.optional()
							.describe(
								'The [full name](https://www.iban.com/country-codes) of the country',
							),
						countryCode: z
							.string()
							.optional()
							.describe(
								'The two-letter [ISO 3166 Alpha-2](https://www.iban.com/country-codes) country code',
							),
					})
					.optional()
					.describe("Guest's address"),
				preferredLanguage: z.string().optional(),
			})
			.optional()
			.describe("The Owner or Owner's guest for specific reservation"),
		numberOfGuests: z
			.strictObject({
				numberOfChildren: z
					.number()
					.min(0)
					.optional()
					.describe('Number of children in the reservation. It can be zero'),
				numberOfInfants: z
					.number()
					.min(0)
					.optional()
					.describe('Number of infants in the reservation. It can be zero'),
				numberOfPets: z
					.number()
					.min(0)
					.optional()
					.describe('Number of pets in the reservation. It can be zero'),
				numberOfAdults: z
					.number()
					.min(1)
					.optional()
					.describe('Count of adults, must be > 0'),
			})
			.optional()
			.describe('Total number of guests with breakdown'),
		source: z
			.enum(['owner', 'owner-guest'])
			.describe(
				'Source of reservation. "owner" for owner reservations, "owner-guest" for owner friends & family reservations',
			),
		guestsCount: z.number().min(1).optional().describe('Count of guests'),
		notes: z
			.strictObject({
				other: z.string().optional().describe('Other notes'),
				cleaning: z.string().optional().describe('Notes for cleaning'),
				guest: z.string().optional().describe('For notes about the guest'),
				specialRequests: z
					.string()
					.optional()
					.describe("For recording the guest's special requests"),
				keyCode: z
					.string()
					.optional()
					.describe(
						'Store the relevant key code for using with workflow automation',
					),
				doneBy: z.string().optional().describe('The name of the Guesty user'),
			})
			.optional()
			.describe('The reservation notes'),
		creationInfo: z
			.strictObject({
				owner: z.strictObject({
					_id: identifier.describe('The owner ID'),
					fullName: z.string().optional().describe("The owner's full name"),
					email: z.string().optional().describe("The owner's email"),
					phone: z.string().optional().describe("The owner's phone number"),
					locale: z.string().optional().describe("The owner's locale"),
				}),
			})
			.describe('Keeps info about who created the reservation.'),
		bookingDate: moment
			.optional()
			.describe(
				'Real-world booking/creation date. Must be provided in UTC (UTC+0). Defaults to createdAt when omitted.',
			),
	}),
});
const ownerStatementsListInput = z.strictObject({
	skip: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Offset: number of matching statements to skip before returning results. Echoed in the response `skip` field. Defaults to 0.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('25 if you leave it out, 100 at most.'),
	ownerId: identifier
		.optional()
		.describe('Filter results to a specific owner by their ID'),
	periodMode: z
		.enum([
			'month',
			'year',
			'monthRange',
			'yearRange',
			'fiscalYear',
			'fiscalYearRange',
		])
		.optional()
		.describe(
			'How to interpret period filter fields. - When omitted and no period fields are sent: no period filter is applied; statements are returned across all periods (subject to other filters and pagination). - When omitted but any period field is sent (e.g.',
		),
	year: z
		.number()
		.int()
		.optional()
		.describe(
			'Calendar year. Required for periodMode=month and periodMode=year.',
		),
	month: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Calendar month 1–12. Required for periodMode=month.'),
	fromYear: z
		.number()
		.int()
		.optional()
		.describe(
			'Range start year. Required for periodMode=monthRange and periodMode=yearRange.',
		),
	fromMonth: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Range start month 1–12. Required for periodMode=monthRange.'),
	toYear: z
		.number()
		.int()
		.optional()
		.describe(
			'Range end year. Required for periodMode=monthRange and periodMode=yearRange.',
		),
	toMonth: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Range end month 1–12. Required for periodMode=monthRange.'),
	fiscalYear: z
		.number()
		.int()
		.optional()
		.describe('Fiscal year. Required for periodMode=fiscalYear.'),
	fromFiscalYear: z
		.number()
		.int()
		.optional()
		.describe('Fiscal range start. Required for periodMode=fiscalYearRange.'),
	toFiscalYear: z
		.number()
		.int()
		.optional()
		.describe('Fiscal range end. Required for periodMode=fiscalYearRange.'),
	updatedSince: moment
		.optional()
		.describe(
			'Return statements created or updated after this ISO-8601 timestamp. Highly recommended for incremental sync.',
		),
	statementType: z
		.enum(['MONTHLY', 'ANNUAL', 'ANNUAL_SUMMARY', 'ANNUAL_SUMMARY_BY_MONTH'])
		.optional()
		.describe('Filter by statement type'),
	status: z
		.array(
			z.enum([
				'PENDING',
				'REGENERATING',
				'REGENERATION_FAILED',
				'REGENERATION_REQUIRED',
				'APPROVED',
				'FLAGGED',
				'ARCHIVED',
				'GENERATING',
				'GENERATION_FAILED',
			]),
		)
		.optional()
		.describe(
			'Filter by lifecycle status. Repeat the query param to match any of the given values (e.g. `status=APPROVED&status=PENDING`).',
		),
	sharedVia: z
		.array(z.enum(['OWNERS_PORTAL', 'EMAIL', 'OFFLINE']))
		.optional()
		.describe(
			'Filter by sharing channel. Repeat the query param to match statements shared via any given channel (e.g. `sharedVia=EMAIL&sharedVia=OWNERS_PORTAL`).',
		),
	listingId: z
		.array(identifier)
		.optional()
		.describe(
			'Filter to statements covering the given listing ID(s). Repeat the query param for multiple listings.',
		),
	businessModelId: z
		.array(identifier)
		.optional()
		.describe(
			'Filter to statements under the given business model ID(s). Repeat the query param for multiple business models.',
		),
	generatedAtFrom: moment
		.optional()
		.describe(
			'Return statements with `generatedAt` on or after this ISO-8601 timestamp.',
		),
	generatedAtTo: moment
		.optional()
		.describe(
			'Return statements with `generatedAt` on or before this ISO-8601 timestamp.',
		),
});
const ownersListInput = z.strictObject({
	skip: z.number().min(0).optional().describe('Pagination start index'),
	limit: z.number().min(1).optional().describe('10 if you leave it out.'),
	sort: z
		.string()
		.optional()
		.describe('Ordered list of field names to sort by, separated by spaces'),
	q: z.string().optional().describe('Filter expression'),
	fields: z
		.array(z.string())
		.optional()
		.describe(
			'Selection of fields, separated by space. If fields are not provided, the response will return with all fields. Possible values depend on the response type.',
		),
	pagination: z.boolean().optional().describe('Paginated response'),
});
const ownersGetInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	fields: z
		.array(z.string())
		.optional()
		.describe(
			'Selection of fields, separated by space. If fields are not provided, the response will return with all fields. Possible values depend on the response type.',
		),
});
const ownersCreateInput = z.strictObject({ body: inBulk });
const ownersCreateManyInput = z.strictObject({ body: z.array(inBulk) });
const ownersUpdateInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	body: z.strictObject({
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		fullName: z.string().optional(),
		email: z.string().optional(),
		phone: z.string().optional(),
		notes: z.string().optional(),
		address: z.string().optional(),
		personalAddress: inAddres7.optional(),
		active: z.boolean().optional(),
		locale: z
			.enum([
				'en-US',
				'en-US-nonAmericanDates',
				'de-DE',
				'es-ES',
				'fr-FR',
				'it-IT',
				'pl-PL',
				'pt-PT',
			])
			.optional(),
		ownersPortalSettings: inOwnersPortalSetting2.optional(),
		businessInformation: inBusinessInformation2.optional(),
		birthday: moment.optional(),
		anniversary: moment.optional(),
		listings: z.array(z.string()).optional(),
		picture: z
			.strictObject({
				regular: z.string().optional(),
				thumbnail: z.string().optional(),
				large: z.string().optional(),
			})
			.optional(),
		guestId: identifier.optional(),
		guestIds: z.array(z.string()).optional(),
	}),
});
const ownersUpdateNotesInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
	body: z.strictObject({
		phone: z.string().optional(),
		notes: z.string().optional(),
		address: z.string().optional(),
		personalAddress: inAddres7.optional(),
	}),
});
const ownersDeleteInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
});
const ownersCreateGuestInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
});
const ownershipsGetForListingInput = z.strictObject({
	listingId: segment.describe('Listing id'),
});
const ownershipsGetForOwnerInput = z.strictObject({
	ownerId: segment.describe('Owner id'),
});
const ownershipsReplaceForListingInput = z.strictObject({
	listingId: segment.describe('Listing id'),
	body: z.strictObject({
		ownerships: z
			.array(
				z.strictObject({
					ownerId: identifier.describe('Owner Id'),
					share: z.number().min(0).describe('Owner share in percentage'),
				}),
			)
			.min(1)
			.describe('ownerships list'),
	}),
});
const ownerCapitalGetInput = z.strictObject({
	ownerId: segment.describe(
		'ID of the owner, e.g. `5d6e7a7ebf8e3800207735ae`.',
	),
});
const ownerCapitalSetInput = z.strictObject({
	ownerId: segment.describe(
		'ID of the owner, e.g. `5d6e7a7ebf8e3800207735ae`.',
	),
	body: z.strictObject({
		workingCapital: z
			.number()
			.describe(
				'New working capital amount in the account currency (the owner reserve balance used in owner accounting). Required.',
			),
	}),
});
const ownerPayoutsGetInput = z.strictObject({
	ownerId: segment.describe('Owner identifier to fetch payout method for.'),
});
const ownerPayoutsCreateInput = z.strictObject({
	ownerId: segment.describe('Owner identifier.'),
	body: inPayoutMethod,
});
const ownerPayoutsUpdateInput = z.strictObject({
	ownerId: segment.describe('Owner identifier.'),
	body: inPayoutMethod,
});
const ownerPayoutsCreateManyInput = z.strictObject({
	body: z.strictObject({
		items: z.array(
			z.strictObject({ entityId: identifier, payoutMethod: inPayoutMethod }),
		),
	}),
});
const paymentMethodsListInput = z.strictObject({
	guestId: identifier
		.optional()
		.describe(
			'Guesty guest id. Provide exactly one of `guestId` or `reservationId`.',
		),
	reservationId: identifier
		.optional()
		.describe(
			'Guesty reservation id. Provide exactly one of `guestId` or `reservationId`.',
		),
});
const paymentMethodsGetInput = z.strictObject({
	paymentMethodId: segment.describe('Guesty payment method id'),
});
const paymentMethodsCreateInput = z.strictObject({
	body: z
		.strictObject({
			guestId: identifier.describe(
				'Guesty guest id of the guest who owns the payment method',
			),
			_id: identifier
				.optional()
				.describe(
					'Payment method id returned by GuestyPay tokenization. Send exactly one of `_id` or `stripeCardToken`.',
				),
			paymentProviderId: identifier.describe(
				'Provider used when the card was tokenized',
			),
			stripeCardToken: z
				.string()
				.optional()
				.describe(
					'Token returned by direct tokenization with Stripe (`pm_…` or `tok_…`), for Stripe providers only. Send exactly one of `_id` or `stripeCardToken`.',
				),
			confirmationCode: z
				.string()
				.describe(
					'Booking confirmation code of the reservation this payment method is added for (for example `GY-123456`). It links the payment method to that reservation.',
				),
			reuse: z
				.boolean()
				.optional()
				.describe(
					'Left out, it becomes false. Whether the payment method can be reused for other reservations belonging to the same guest',
				),
		})
		.refine(
			(v) => (v._id === undefined) !== (v.stripeCardToken === undefined),
			{ path: ['_id'], message: 'Send either _id or stripeCardToken' },
		),
});
const paymentProvidersGetDefaultInput = z.strictObject({});
const paymentProvidersGetInput = z.strictObject({ providerId: segment });
const paymentProvidersGetForListingInput = z.strictObject({
	includeInactiveProviders: z
		.boolean()
		.optional()
		.describe('include inactive providers in the response.'),
	listingId: identifier.describe('listing id'),
	fields: z
		.string()
		.optional()
		.describe(
			"Selection of fields, separated by space. When null retrieve the main properties of the object. We recommend always specifying the specific fields you'd like to receive to ensure that you get them.",
		),
});
const paymentProvidersGetStatsInput = z.strictObject({});
const paymentProvidersGetSummaryInput = z.strictObject({});
const paymentProvidersAssignListingsInput = z.strictObject({
	id: segment.describe('Stripe payment provider'),
	body: z.strictObject({
		listingIds: z
			.array(z.string())
			.min(1)
			.describe(
				'An array of listing IDs to assign, with a maximum limit of 100 listings at a time',
			),
	}),
});
const paymentsListInput = z.strictObject({
	reservationId: identifier.describe('Guesty reservation id'),
});
const paymentsGetInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
});
const paymentsCreateInput = z.strictObject({
	body: z
		.strictObject({
			reservationId: identifier.describe('Guesty reservation id'),
			paymentMethodId: identifier.describe(
				'Guesty payment method id. Recorded payment methods must use the recorded-payment endpoints.',
			),
			amount: z
				.number()
				.min(1)
				.describe(
					'Amount to charge, in the reservation currency. Must be at least 1. Cannot exceed the reservation balance unless `isSecurityDeposit` is true.',
				),
			shouldBePaidAt: moment
				.optional()
				.describe(
					'When to charge. Must not be in the past. Omit to charge immediately. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
				),
			isAuthorizationHold: z
				.boolean()
				.optional()
				.describe(
					'When true, creates an authorization hold instead of a charge. Cannot be true together with `isSecurityDeposit`. Capture a non-deposit hold with `POST /payments/{paymentId}/capture`.',
				),
			isSecurityDeposit: z
				.boolean()
				.optional()
				.describe(
					'When true, creates a security deposit authorization hold. Requires `releaseAuthorizationHold`, released at `releaseAuthorizationHold.shouldTriggerAt`. Cannot be true together with `isAuthorizationHold`.',
				),
			releaseAuthorizationHold: z
				.strictObject({
					shouldTriggerAt: moment.describe(
						'When to release the security deposit authorization hold. Must not be in the past. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
					),
				})
				.optional()
				.describe(
					'Release schedule for a security deposit. Required when isSecurityDeposit is true.',
				),
			note: z.string().optional().describe('Note stored on the payment'),
		})
		.refine((v) => !v.isAuthorizationHold || !v.isSecurityDeposit, {
			path: ['isSecurityDeposit'],
			message: 'Choose a hold or a security deposit, not both',
		})
		.refine((v) => !v.isSecurityDeposit || v.releaseAuthorizationHold, {
			path: ['releaseAuthorizationHold'],
			message: 'Say when to release the deposit',
		}),
});
const paymentsUpdateInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	body: z.strictObject({
		paymentMethodId: identifier
			.optional()
			.describe(
				'Guesty payment method id. Recorded payment methods must use the recorded-payment endpoints.',
			),
		amount: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Updated payment amount, in the reservation currency. Must be at least 1.',
			),
		shouldBePaidAt: moment
			.optional()
			.describe(
				'New scheduled payment date. Omit to leave the existing date unchanged. This update does not charge. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
			),
		note: z.string().optional().describe('Note stored on the payment'),
	}),
});
const paymentsChargeInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
});
const paymentsCaptureInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	body: z.strictObject({
		amount: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Amount to capture from the authorization hold, in the reservation currency. Must be at least 1. Only one capture is supported; it can be full or partial. Omit to capture the full authorization hold amount.',
			),
		note: z.string().optional().describe('Note stored on the capture'),
	}),
});
const paymentsCancelInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
});
const paymentsRefundInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	body: z.strictObject({
		amount: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Amount to refund, in the reservation currency. Must be at least 1. Omit to refund the original payment amount. After a partial refund, send the remaining amount explicitly.',
			),
		note: z.string().optional().describe('Note stored on the refund'),
	}),
});
const paymentsRecordChargebackInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	body: z.strictObject({
		amount: z
			.number()
			.min(1)
			.describe(
				'Chargeback amount, in the reservation currency. Must be at least 1 and cannot exceed the payment balance.',
			),
		chargebackAt: moment
			.optional()
			.describe(
				'When the chargeback occurred. Must be in the past. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
			),
		reason: z.string().optional().describe('Reason stored on the chargeback'),
		note: z.string().optional().describe('Note stored on the chargeback'),
		caseId: identifier
			.optional()
			.describe('Processor dispute case id. This is not a Guesty id.'),
	}),
});
const recordedPaymentsCreateInput = z.strictObject({
	body: z.strictObject({
		reservationId: identifier.describe('Guesty reservation id'),
		shouldBePaidAt: moment
			.optional()
			.describe(
				'When to record the payment. On create, omit this field or send a past date to record it now (`SUCCEEDED`, `paidAt` set to that time, or the current date and time when omitted). A future date schedules it as `PENDING`. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
			),
		amount: z
			.number()
			.min(1)
			.describe(
				'Recorded payment amount, in the reservation currency. Must be at least 1.',
			),
		paymentMethod: z
			.strictObject({
				method: z
					.enum([
						'RECORDED_CASH',
						'ECHECK',
						'DEBIT',
						'CREDIT',
						'BANK_TRANSFER',
						'CREDIT_NOTE',
						'VOUCHER',
						'CHECK',
						'OTHER',
					])
					.describe(
						'Recorded payment method. `RECORDED_CASH` is cash. The legacy `CASH` method is not accepted.',
					),
			})
			.describe('Recorded payment method'),
		confirmationCode: z
			.string()
			.optional()
			.describe(
				'Booking confirmation code of the reservation (for example `GY-123456`). This is not a processor payment id.',
			),
		note: z.string().optional().describe('Note stored on the recorded payment'),
	}),
});
const recordedPaymentsUpdateInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	body: z.strictObject({
		shouldBePaidAt: moment
			.optional()
			.describe(
				'When to record the payment. On create, omit this field or send a past date to record it now (`SUCCEEDED`, `paidAt` set to that time, or the current date and time when omitted). A future date schedules it as `PENDING`. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
			),
		amount: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Recorded payment amount, in the reservation currency. Must be at least 1.',
			),
		paymentMethod: z
			.strictObject({
				method: z
					.enum([
						'RECORDED_CASH',
						'ECHECK',
						'DEBIT',
						'CREDIT',
						'BANK_TRANSFER',
						'CREDIT_NOTE',
						'VOUCHER',
						'CHECK',
						'OTHER',
					])
					.describe(
						'Recorded payment method. `RECORDED_CASH` is cash. The legacy `CASH` method is not accepted.',
					),
			})
			.optional()
			.describe('Recorded payment method'),
		confirmationCode: z
			.string()
			.optional()
			.describe(
				'Booking confirmation code of the reservation (for example `GY-123456`). This is not a processor payment id.',
			),
		note: z.string().optional().describe('Note stored on the recorded payment'),
	}),
});
const recordedPaymentsCreateRefundInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	body: z.strictObject({
		refundedAt: moment
			.optional()
			.describe(
				'When the refund was made. Omit to use the current date and time. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
			),
		paymentMethod: z
			.strictObject({
				method: z
					.enum([
						'RECORDED_CASH',
						'ECHECK',
						'DEBIT',
						'CREDIT',
						'BANK_TRANSFER',
						'CREDIT_NOTE',
						'VOUCHER',
						'CHECK',
						'OTHER',
						'BCOM',
					])
					.describe(
						'Recorded refund method. Same values as a recorded payment. `BCOM` is allowed only when recording a refund of a Booking.com payment.',
					),
			})
			.optional()
			.describe('Recorded refund payment method'),
		amount: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Refund amount, in the reservation currency. Must be at least 1. Omit to refund the full recorded payment amount.',
			),
		note: z.string().optional().describe('Note stored on the refund'),
	}),
});
const recordedPaymentsUpdateRefundInput = z.strictObject({
	paymentId: segment.describe('Guesty payment id'),
	refundId: segment.describe('Guesty refund id'),
	body: z.strictObject({
		refundedAt: moment
			.optional()
			.describe(
				'When the refund was made. Omit to use the current date and time. Format: `YYYY-MM-DDTHH:mm:ss.SSSZ`.',
			),
		paymentMethod: z
			.strictObject({
				method: z
					.enum([
						'RECORDED_CASH',
						'ECHECK',
						'DEBIT',
						'CREDIT',
						'BANK_TRANSFER',
						'CREDIT_NOTE',
						'VOUCHER',
						'CHECK',
						'OTHER',
						'BCOM',
					])
					.describe(
						'Recorded refund method. Same values as a recorded payment. `BCOM` is allowed only when recording a refund of a Booking.com payment.',
					),
			})
			.optional()
			.describe('Recorded refund payment method'),
		amount: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Refund amount, in the reservation currency. Must be at least 1. Omit to refund the full recorded payment amount.',
			),
		note: z.string().optional().describe('Note stored on the refund'),
	}),
});
const paymentReportsListTransactionsInput = z.strictObject({
	startDate: day.optional().describe('Start date filter.'),
	endDate: day.optional().describe('End date filter.'),
	subAccountId: identifier
		.optional()
		.describe(
			'Return data for a specific sub account. The format should be accountId.subAccountId.',
		),
	reservationConfirmationCode: z
		.string()
		.optional()
		.describe(
			'Reservation confirmation code. This filter cannot be used together with other filters.',
		),
	skip: z.number().min(0).optional().describe('Entries to skip.'),
	take: z.number().min(1).optional().describe('Entries to take.'),
});
const paymentReportsListPayoutsInput = z.strictObject({
	startDate: day.optional().describe('Start date filter.'),
	endDate: day.optional().describe('End date filter.'),
	subAccountId: identifier
		.optional()
		.describe(
			'Return data for a specific sub account. The format should be accountId.subAccountId.',
		),
	reservationConfirmationCode: z
		.string()
		.optional()
		.describe(
			'Reservation confirmation code. This filter cannot be used together with other filters.',
		),
	skip: z.number().min(0).optional().describe('Entries to skip.'),
	take: z.number().min(1).optional().describe('Entries to take.'),
	payoutId: identifier.optional().describe('Filter results by payout id.'),
});
const photosListInput = z.strictObject({
	propertyId: segment.describe('Guesty property ID.'),
});
const photosAddByUrlInput = z.strictObject({
	propertyId: segment.describe('Guesty property ID.'),
	body: z.array(
		z.strictObject({
			url: z.string().optional(),
			caption: z.string().optional(),
		}),
	),
});
const photosUpdateCaptionInput = z.strictObject({
	propertyId: segment.describe('Guesty property ID.'),
	photoId: segment.describe('The Guesty photo ID.'),
	body: z.strictObject({
		caption: z.string().describe('Optional - new caption'),
	}),
});
const photosReplaceInput = z.strictObject({
	propertyId: segment.describe('Guesty property ID.'),
	photoId: segment.describe('The Guesty photo ID.'),
	body: z.strictObject({
		url: z
			.string()
			.describe('Optional - provide URL **ONLY** if You want to change photo'),
		caption: z.string().optional().describe('Optional - new caption'),
	}),
});
const photosReorderInput = z.strictObject({
	propertyId: segment.describe('Guesty property ID.'),
	body: z.strictObject({
		order: z
			.array(z.string())
			.describe('Array of photo IDs in the desired order'),
	}),
});
const photosDeleteInput = z.strictObject({
	propertyId: segment.describe('Guesty property ID.'),
	photoId: segment.describe('The Guesty photo ID.'),
});
const priceAdjustmentsListInput = z.strictObject({
	id: segment.describe('Reservation ID.'),
});
const priceAdjustmentsListAdjustableItemsInput = z.strictObject({
	reservationId: segment.describe('Reservation ID.'),
	stayIndex: z
		.number()
		.min(0)
		.optional()
		.describe('Optional stay index for mid-stay.'),
});
const priceAdjustmentsCreateInput = z.strictObject({
	body: z.strictObject({
		reservationId: identifier.describe('ID of the reservation to adjust.'),
		priceAdjustments: z
			.array(
				z.strictObject({
					amount: z
						.number()
						.describe(
							'Adjustment amount, in the reservation currency (up to 2 decimal places). A positive value increases the price; a negative value decreases it.',
						),
					normalType: z
						.enum([
							'AF',
							'AFO',
							'ARC',
							'LOSD',
							'GCD',
							'CO',
							'PRO',
							'CF',
							'PCM',
							'CM',
							'LT',
							'CT',
							'TT',
							'GST',
							'VAT',
							'TTH',
							'LGT',
							'HT',
							'TAF',
							'TRT',
							'AFE',
							'PF',
							'CFE',
							'RT',
							'ST',
							'COT',
							'OCT',
							'TOT',
							'HSHAT',
							'HST',
							'MAT',
							'SDC',
							'TAX',
							'MARF',
							'MAR',
							'AFWD',
							'OT',
							'OTHER',
						])
						.describe(
							'Type code of the line item being adjusted, for example `AF` (accommodation fare), `CF` (cleaning fee) or `AFE` (additional fee). Read more about valid enums <a href="https://open-api-docs.guesty.com/docs/valid-enumerations">here</a>',
						),
					secondIdentifier: z
						.enum([
							'ACTIVITIES',
							'ADDITIONAL_BED',
							'ADDITIONAL_CHARGE',
							'AIR_CONDITIONING',
							'BABY_BED',
							'BEVERAGE',
							'BOOKING_FEE',
							'BREAKFAST',
							'BUSINESS_CENTER',
							'CAR_RENTAL',
							'CHEF',
							'CLEANING',
							'CLUB_CARD',
							'COMMISSION_CHARGE',
							'COMMUNITY',
							'CONCIERGE',
							'CREDIT_CARD_PROCESSING_FEE',
							'DAMAGE_CHARGE',
							'DAMAGE_WAIVER',
							'DEPOSIT',
							'DIRECT_SERVICE',
							'DOCK_FEE',
							'EARLY_CHECK_IN',
							'EARLY_CHECKOUT',
							'ELECTRICITY',
							'EQUIPMENT_RENTAL',
							'FLIGHTS',
							'FOOD',
							'GIFT_BASKET',
							'GOLF_CART_RENTAL',
							'GUEST_SERVICE',
							'GUESTY_BASIC_TRAVEL_COVERAGE',
							'GUESTY_EXTENDED_TRAVEL_COVERAGE',
							'GUESTY_SHIELD',
							'HEATING',
							'HOMEOWNERS_ASSOCIATION',
							'HOT_TUB',
							'HOUSEKEEPING',
							'INSURANCE',
							'PROPERTY_INSURANCE',
							'INTERNET',
							'LATE_CHECK_IN',
							'LATE_CHECKOUT',
							'LAUNDRY',
							'LINENS',
							'MANAGEMENT',
							'MEAL',
							'MEET_AND_GREET',
							'MINIBAR',
							'MISCELLANEOUS',
							'OIL',
							'PARKING',
							'PAYMENT_FEE',
							'PET',
							'POOL',
							'POOL_HEATING',
							'RESERVATION_FEE',
							'RESORT',
							'SERVICE',
							'SHIPPING',
							'SPA',
							'TOILETRIES',
							'TOTAL_PAYOUT_BASED',
							'TOUR',
							'TOWELS',
							'TRANSFER',
							'TRANSPORTATION',
							'UTILITY_FEE',
							'VALET',
							'VIP_SERVICES',
							'WATER',
							'WELLNESS',
							'WIFI',
							'WOOD',
							'EXPEDIA_AFE',
						])
						.optional()
						.describe(
							'The type of the additional fee being adjusted. Required when `normalType` is `AFE` (additional fee); not allowed for any other `normalType`.',
						),
					description: z
						.string()
						.optional()
						.describe('Free-text note explaining why the adjustment was made.'),
					realizationDates: z
						.array(
							z.strictObject({
								date: day
									.optional()
									.describe(
										'The date in which the invoice item fee is to be realized. Provide if you want to set a single date for the realization date. Allowed only if "from" and "to" are not provided.',
									),
								from: day
									.optional()
									.describe(
										'The start date of the realization date range. Provide if you want to set a range for the realization dates, If you provide the "from" date, you must provide the "to" date.',
									),
								to: day
									.optional()
									.describe(
										'The end date of the realization date range. Provide if you want to set a range for the realization dates, If you provide the "to" date, you must provide the "from" date.',
									),
							}),
						)
						.optional()
						.describe(
							'The date, or date range, on which the adjustment is realized (recognized) in the reservation accounting. Must contain exactly one entry, with either a single `date` or a `from` and `to` range.',
						),
					parentInvoiceItemId: identifier
						.optional()
						.describe(
							'The id of the parent invoice item that this adjustment is applied to. Optional: when omitted, the server resolves the owning invoice item from the reservation folio',
						),
					stayIndex: z
						.number()
						.optional()
						.describe(
							'Zero-based index of the stay segment this adjustment applies to. Defaults to `0` for single-stay reservations only. Required when the reservation has more than one stay segment (for example after a mid-stay listing change); omitting it then returns 400.',
						),
					taxAdjustmentType: z
						.enum(['DO_NOT_SPLIT', 'SPECIFIC_LINE_ITEM', 'SPLIT_TO_LINE_ITEMS'])
						.optional()
						.describe(
							'[Beta] How a tax adjustment is applied. Allowed only when `normalType` is a tax type. `SPECIFIC_LINE_ITEM` applies it to the one taxable line item given in `baseInvoiceItemId` and is stored as `SPECIFIC_LINE_ITEM_EXCLUSIVE`.',
						),
					baseInvoiceItemId: identifier
						.optional()
						.describe(
							'[Beta] ID of the taxable line item the tax adjustment applies to, as returned in `taxableItems` of the adjustable line items. Required when `taxAdjustmentType` is `SPECIFIC_LINE_ITEM`; not allowed otherwise.',
						),
				}),
			)
			.describe(
				'The price adjustments to create. Each entry increases or decreases the price of one line item.',
			),
	}),
});
const priceOptimizerSetBasePriceInput = z.strictObject({
	listingId: segment.describe(
		'ID of the listing to update, for example `6c9ca46f3da70f13f5cb2e01`.',
	),
	body: z.strictObject({
		basePrice: z
			.number()
			.min(1)
			.describe(
				'Manual base price for the dynamic pricing strategy, in the listing currency. Minimum 1; no currency conversion is applied.',
			),
	}),
});
const promotionsListInput = z.strictObject({});
const promotionsListListingsInput = z.strictObject({
	promotionId: segment.describe('The promotion ID.'),
	includeChildren: z.boolean().describe('Include children listings.'),
});
const promotionsAssignListingsInput = z.strictObject({
	promotionId: segment.describe('The promotion ID.'),
	body: z.strictObject({
		listings: z
			.array(z.union([z.record(z.string(), z.json()), z.string()]))
			.min(1)
			.describe('Listings to assign.'),
	}),
});
const promotionsUnassignListingsInput = z.strictObject({
	promotionId: segment.describe('The promotion ID.'),
	body: z.strictObject({
		listings: z
			.array(z.union([z.record(z.string(), z.json()), z.string()]))
			.min(1)
			.describe('Listings to assign.'),
	}),
});
const quotesGetInput = z.strictObject({
	quoteId: segment.describe(
		'The unique identifier of the quote being retrieved',
	),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	includePaymentsTemplate: z
		.boolean()
		.optional()
		.describe('Include payments template information in the response'),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
});
const quotesCreateInput = z.strictObject({
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	includePaymentsTemplate: z
		.boolean()
		.optional()
		.describe('Include payments template information in the response'),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		checkInDateLocalized: day.describe(
			'Localized to listing timezone reservation check-in date (YYYY-MM-DD)',
		),
		checkOutDateLocalized: day.describe(
			'Localized to listing timezone reservation checkout date (YYYY-MM-DD)',
		),
		listingId: identifier.describe('Guesty listing ID'),
		source: z
			.string()
			.describe('Define the source for getting an updated price quote'),
		guestsCount: z
			.number()
			.min(1)
			.describe('Number of guests to be included in the quote'),
		numberOfGuests: z
			.strictObject({
				numberOfChildren: z
					.number()
					.min(0)
					.optional()
					.describe('Number of children in the reservation. It can be zero'),
				numberOfInfants: z
					.number()
					.min(0)
					.optional()
					.describe('Number of infants in the reservation. It can be zero'),
				numberOfPets: z
					.number()
					.min(0)
					.optional()
					.describe('Number of pets in the reservation. It can be zero'),
				numberOfAdults: z
					.number()
					.min(1)
					.optional()
					.describe('Count of adults, must be > 0'),
			})
			.optional()
			.describe('Keeps information on the number of guests'),
		ignoreCalendar: z
			.boolean()
			.optional()
			.describe(
				'The system will check calendar availability and decline (401) if unavailable unless this flag is set to true',
			),
		ignoreTerms: z
			.boolean()
			.optional()
			.describe(
				'The system will ensure the reservation accords with the terms (min, max nights, any other terms) of the property and will decline(401) if it is. To override, set this flag to true',
			),
		ignoreBlocks: z
			.boolean()
			.optional()
			.describe(
				'Set this flag to true to ignore existing flexible blocks (advance notice, preparation time, etc)',
			),
		couponCode: z
			.string()
			.optional()
			.describe('Coupon code to be applied to the quote'),
	}),
});
const quotesCreateManyInput = z.strictObject({
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		quotes: z.array(
			z.strictObject({
				checkInDateLocalized: day.describe("Booker's check-in date"),
				checkOutDateLocalized: day.describe("Booker's check-out date"),
				unitId: identifier
					.optional()
					.describe('The unit ID (MTL Child or Single listing)'),
				unitTypeId: identifier.describe(
					'The unit type ID (MTL Parent or Single listing)',
				),
				guestsCount: z.number().min(1).optional().describe('Count of guests'),
				bookerId: identifier.optional().describe('The booker ID'),
				source: z.string().describe('Source of the inquiry'),
				channel: z
					.enum(['manual_reservations', 'owner_reservations', 'booking_engine'])
					.optional()
					.describe('The channel that sent the inquiry'),
				numberOfGuests: z
					.strictObject({
						numberOfChildren: z
							.number()
							.min(0)
							.optional()
							.describe(
								'Number of children in the reservation. It can be zero',
							),
						numberOfInfants: z
							.number()
							.min(0)
							.optional()
							.describe('Number of infants in the reservation. It can be zero'),
						numberOfPets: z
							.number()
							.min(0)
							.optional()
							.describe('Number of pets in the reservation. It can be zero'),
						numberOfAdults: z
							.number()
							.min(1)
							.optional()
							.describe('Count of adults, must be > 0'),
					})
					.optional()
					.describe('Keeps information on the number of guests'),
				applyPromotions: z.boolean().describe('Whether to apply promotions'),
				stay: z.array(z.string()).optional().describe('List of stays'),
				count: z.number().describe('The number of inquiries to create'),
			}),
		),
	}),
});
const quotesApplyCouponsInput = z.strictObject({
	quoteId: segment.describe('Quote ID from Guesty'),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		coupons: z.array(z.string()).describe('List of coupons'),
	}),
});
const ratePlansListInput = z.strictObject({
	skip: z
		.number()
		.describe(
			'The number of items to skip before starting to collect the result set.',
		),
	limit: z.number().describe('25 if you leave it out.'),
	sort: z.string().describe('The field by which to sort the items returned.'),
	channelId: z.json().describe('The channel to which the rate plans apply.'),
});
const ratePlansGetInput = z.strictObject({
	ratePlanId: segment.describe('The rate plan ID.'),
});
const ratePlansListForListingInput = z.strictObject({
	listingId: segment.describe('The property ID.'),
	skip: z
		.number()
		.describe(
			'The number of items to skip before starting to collect the result set.',
		),
	limit: z.number().describe('25 if you leave it out.'),
	sort: z
		.string()
		.describe(
			'The field by which to sort the items returned. (link to list of filterable fields)',
		),
	channelId: z
		.enum(['bookingCom', 'manual_reservations', 'booking_engine'])
		.describe('The channel to which the rate plans apply.'),
});
const ratePlansCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Rate plan name.'),
		description: z.string().optional().describe('Describe the rate plan.'),
		type: z.enum(['independent']).describe('Rate plan type.'),
		pricingModel: z
			.enum(['nightly_rate'])
			.nullable()
			.optional()
			.describe('The pricing model.'),
		cancellationPolicy: z
			.enum([
				'strict',
				'strict_60',
				'strict_90',
				'super_strict',
				'moderate',
				'semi_moderate',
				'semi_flexible',
				'firm',
				'flex',
				'free',
				'special',
				'direct_reservation_long_stay',
			])
			.nullable()
			.optional()
			.describe('The rate plan cancellation policy.'),
		cancellationFee: z
			.union([z.literal(100), z.literal(50), z.literal(0)])
			.nullable()
			.optional()
			.describe('The rate plan cancellation fee.'),
		channelSync: z
			.array(z.enum(['bookingCom', 'manual_reservations', 'booking_engine']))
			.optional()
			.describe(
				'Left out, it becomes empty. The channel to which the rate plan applies.',
			),
		mealPlans: z
			.array(z.enum(['breakfast', 'lunch', 'dinner', 'all_inclusive']))
			.optional()
			.describe('Rate plan meal plans.'),
		availabilityRules: z
			.strictObject({
				advanceNotice: z.number().optional().describe('advance notice'),
				bookingWindow: z.number().optional().describe('booking window'),
			})
			.optional()
			.describe('Rate plan availability rules.n'),
	}),
});
const ratePlansUpdateInput = z.strictObject({
	ratePlanId: segment.describe('The rate plan ID.'),
	body: z.strictObject({
		name: z.string().describe('Rate plan name.'),
		description: z.string().optional().describe('Describe the rate plan.'),
		type: z.enum(['independent']).describe('Rate plan type.'),
		pricingModel: z
			.enum(['nightly_rate'])
			.nullable()
			.optional()
			.describe('The pricing model.'),
		cancellationPolicy: z
			.enum([
				'strict',
				'strict_60',
				'strict_90',
				'super_strict',
				'moderate',
				'semi_moderate',
				'semi_flexible',
				'firm',
				'flex',
				'free',
				'special',
				'direct_reservation_long_stay',
			])
			.nullable()
			.optional()
			.describe('The rate plan cancellation policy.'),
		cancellationFee: z
			.union([z.literal(100), z.literal(50), z.literal(0)])
			.nullable()
			.optional()
			.describe('The rate plan cancellation fee.'),
		channelSync: z
			.array(z.enum(['bookingCom', 'manual_reservations', 'booking_engine']))
			.optional()
			.describe(
				'Left out, it becomes empty. The channel to which the rate plan applies.',
			),
		mealPlans: z
			.array(z.enum(['breakfast', 'lunch', 'dinner', 'all_inclusive']))
			.optional()
			.describe('Rate plan meal plans.'),
		availabilityRules: z
			.strictObject({
				advanceNotice: z.number().optional().describe('advance notice'),
				bookingWindow: z.number().optional().describe('booking window'),
			})
			.optional()
			.describe('Rate plan availability rules.n'),
		active: z
			.boolean()
			.describe('Indicates whether the rate plan is active or not.'),
	}),
});
const ratePlansDeleteInput = z.strictObject({
	ratePlanId: segment.describe('The rate plan ID.'),
});
const ratePlansAssignListingsInput = z.strictObject({
	ratePlanId: segment.describe('The rate plan ID.'),
	body: z.strictObject({ listingIds: z.array(z.string()).min(1) }),
});
const ratePlansUnassignListingsInput = z.strictObject({
	ratePlanId: segment.describe('The rate plan ID.'),
	body: z.strictObject({ listingIds: z.array(z.string()).min(1) }),
});
const ratePlansGetCalendarInput = z.strictObject({
	fromDate: z.string().describe('Period start date.'),
	toDate: z.string().describe('Period end date.'),
	ratePlanId: segment.describe('Rate plan ID.'),
	listingId: segment.describe('Property ID.'),
});
const ratePlansUpdateCalendarInput = z.strictObject({
	ratePlanId: segment.describe('Rate plan ID.'),
	listingId: segment.describe('Property ID.'),
	body: z
		.array(
			z
				.strictObject({
					startDate: z.union([day, moment]).describe('Period start date'),
					endDate: z.union([day, moment]).describe('Period end date'),
					price: z
						.number()
						.positive()
						.optional()
						.describe('Price for the period.'),
					minNights: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Minimum stay length.'),
					maxNights: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Maximum stay length.'),
					allotment: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Actual availability at the property.'),
					cta: z.boolean().optional().describe('Closed to check-in.'),
					ctd: z.boolean().optional().describe('Closed to check-out.'),
					closed: z.boolean().optional().describe('is closed'),
				})
				.refine(sound, soundText),
		)
		.min(1),
});
const rateStrategiesListInput = z.strictObject({});
const rateStrategiesGetForListingInput = z.strictObject({
	unitTypeId: segment.describe('Unit type id.'),
});
const reservationsSearchInput = z.strictObject({
	skip: z.number().min(0).optional().describe('Number of records to skip'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('25 if you leave it out, 100 at most.'),
	sort: z
		.enum([
			'_id',
			'-_id',
			'checkIn',
			'-checkIn',
			'checkOut',
			'-checkOut',
			'createdAt',
			'-createdAt',
			'lastUpdatedAt',
			'-lastUpdatedAt',
		])
		.optional()
		.describe(
			'Sort field. Prefix with - for descending. Allowed: _id, checkIn, checkOut, createdAt, lastUpdatedAt',
		),
	reservationId_in: z
		.string()
		.optional()
		.describe('Comma-separated reservation IDs (up to 100)'),
	reservationId: z
		.string()
		.optional()
		.describe(
			'Reservation ID, or comma-separated reservation IDs for implicit IN (up to 100)',
		),
	source: z
		.string()
		.optional()
		.describe(
			'Reservation source (comma-separated for implicit IN). E.g. airbnb,booking.com',
		),
	confirmationCode: z
		.string()
		.optional()
		.describe('Confirmation code (comma-separated for implicit IN)'),
	listingId: z
		.string()
		.optional()
		.describe(
			'Listing ID (comma-separated for implicit IN). Matches unitId or unitTypeId on first stay.',
		),
	status_ne: z.string().optional().describe('Status not equal to value'),
	status: z
		.string()
		.optional()
		.describe(
			'Status (comma-separated for implicit IN). E.g. confirmed,reserved',
		),
	lastUpdatedAt_lt: z
		.string()
		.optional()
		.describe('Reservation last changed strictly before timestamp (ISO 8601)'),
	lastUpdatedAt_gte: z
		.string()
		.optional()
		.describe(
			'Reservation last changed on/after timestamp (ISO 8601), backed by the stored `alteredAt` timestamp.',
		),
	createdAt_lt: z
		.string()
		.optional()
		.describe('Reservation created strictly before timestamp (ISO 8601)'),
	createdAt_gte: z
		.string()
		.optional()
		.describe('Reservation created on/after timestamp (ISO 8601)'),
	checkOut_lte: z.string().optional().describe('Check-out on/before date'),
	checkOut_gte: z.string().optional().describe('Check-out on/after date'),
	checkIn_lt: z.string().optional().describe('Check-in strictly before date'),
	checkIn_gte: z
		.string()
		.optional()
		.describe('Check-in on/after date (localized, e.g. 2026-01-01)'),
});
const reservationsGetInput = z.strictObject({
	reservationIds: z.array(z.string()).describe('Reservation IDs from Guesty'),
	includePaymentsTemplate: z
		.boolean()
		.optional()
		.describe('Include payments template information in the response'),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	mergeInclusiveTaxes: z
		.boolean()
		.optional()
		.describe(
			'If set to true, inclusive taxes are merged into their respective line items. If set to false, inclusive taxes are shown as separate line items. If not supplied, the parameter is not passed to the underlying service (default behavior).',
		),
});
const reservationsCreateInput = z.strictObject({
	body: z.strictObject({
		checkInDateLocalized: day.describe(
			'The reservation check-in date, localized to the property’s timezone (YYYY-MM-DD)',
		),
		checkOutDateLocalized: day.describe(
			'The reservation check-out date, localized to the property’s timezone (YYYY-MM-DD)',
		),
		listingId: identifier.describe('The property’s ID as defined in Guesty'),
		source: z
			.string()
			.describe('Define the source for getting an updated price quote'),
		status: z
			.enum(['inquiry', 'awaiting_payment', 'reserved', 'confirmed'])
			.describe(
				'Writable on create: "inquiry", "awaiting_payment", "reserved", or "confirmed". Other reservation statuses are system-managed and cannot be set here.',
			),
		guestId: identifier
			.optional()
			.describe(
				'The primary ID for returning guests and new guests that were created beforehand',
			),
		guest: z
			.strictObject({
				firstName: z.string().describe("Guest's first name"),
				lastName: z.string().describe("Guest's last name"),
				phones: z
					.array(z.string())
					.describe(
						'The guest’s phone numbers written in E.164 format: [+] [country code] [subscriber number including area code]',
					),
				email: z.string().describe("Guest's primary email address"),
				address: z
					.strictObject({
						street: z
							.string()
							.optional()
							.describe(
								'The street address, including house number and street name. It can also be a PO Box',
							),
						zipCode: z
							.string()
							.optional()
							.describe('The postal code or ZIP code of the address'),
						city: z
							.string()
							.optional()
							.describe('The name of the city or town or village'),
						state: z.string().optional().describe('The state or province name'),
						country: z
							.string()
							.optional()
							.describe(
								'The [full name](https://www.iban.com/country-codes) of the country',
							),
						countryCode: z
							.string()
							.optional()
							.describe(
								'The two-letter [ISO 3166 Alpha-2](https://www.iban.com/country-codes) country code',
							),
					})
					.optional()
					.describe("Guest's address"),
				preferredLanguage: z.string().optional(),
			})
			.optional()
			.describe(
				'For a new guest, note that we recommend that you create the guest first in a separate request and add their guestId to the reservation instead',
			),
		guestsCount: z
			.number()
			.describe('Number of guests to be included in the quote'),
		numberOfGuests: z
			.strictObject({
				numberOfChildren: z
					.number()
					.min(0)
					.optional()
					.describe('Number of children in the reservation. It can be zero'),
				numberOfInfants: z
					.number()
					.min(0)
					.optional()
					.describe('Number of infants in the reservation. It can be zero'),
				numberOfPets: z
					.number()
					.min(0)
					.optional()
					.describe('Number of pets in the reservation. It can be zero'),
				numberOfAdults: z
					.number()
					.min(1)
					.optional()
					.describe('Count of adults, must be > 0'),
			})
			.optional()
			.describe('Total number of guests with breakdown'),
		couponCode: z
			.string()
			.optional()
			.describe(
				'A single coupon code defined under the accounted Revenue Management settings',
			),
		ratePlanId: identifier
			.optional()
			.describe(
				'The ID of an active rate plan when you wish to apply it to the reservation',
			),
		accommodationFare: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Override the accommodation fare with a fixed amount. Must be zero or greater. This will override the calculated nightly rates.',
			),
		cleaningFee: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Add a cleaning fee with a fixed amount. Must be zero or greater.',
			),
		applyPromotions: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes true. Apply account promotions setup (if toggled off (false), do not take promotions when creating a reservation)',
			),
		ignoreCalendar: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will check calendar availability and decline (401) if unavailable unless this flag is set to true',
			),
		ignoreTerms: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will ensure the reservation accords with the terms (min, max nights, any other terms) of the property and will decline(401) if it is. To override, set this flag to true',
			),
		ignoreBlocks: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. Set this flag to true to ignore existing flexible blocks (advance notice, preparation time, etc)',
			),
		confirmedAt: moment
			.optional()
			.describe(
				'Define the confirmation date. If null and status is confirmed, use the current date. If null and status is not confirmed, leave it as null',
			),
		bookingDate: moment
			.optional()
			.describe(
				'Real-world booking/creation date. Must be provided in UTC (UTC+0). Defaults to createdAt when omitted.',
			),
		reservedUntil: z
			.union([
				z.literal(-1),
				z.literal(0.5),
				z.literal(0.25),
				z.literal(0.17),
				z.literal(12),
				z.literal(24),
				z.literal(36),
				z.literal(48),
				z.literal(72),
			])
			.optional()
			.describe(
				'It can be -1 (no limit), 0.17 (10 minutes), 0.25 (15 minutes), 0.5 (30 minutes), or 24/48/72 hours when the reservation is a booking request that reserves dates (i.e., status = “reserved”)',
			),
		confirmationCode: z
			.string()
			.optional()
			.describe('Define the confirmation code'),
		origin: z.string().optional().describe('The origin of the reservation'),
		originId: identifier
			.optional()
			.describe('The origin id of the reservation'),
		lockProperty: z
			.boolean()
			.optional()
			.describe(
				'When true, create the reservation already locked to its property',
			),
	}),
});
const reservationsCreateFromQuoteInput = z.strictObject({
	body: z.strictObject({
		quoteId: identifier.describe('The quote to convert into a reservation'),
		status: z
			.enum(['inquiry', 'awaiting_payment', 'reserved', 'confirmed'])
			.describe(
				'Writable on create: "inquiry", "awaiting_payment", "reserved", or "confirmed". Other reservation statuses are system-managed and cannot be set here.',
			),
		ratePlanId: identifier
			.optional()
			.describe(
				'The ID of an active rate plan when you wish to apply it to the reservation',
			),
		reservedUntil: z
			.union([
				z.literal(-1),
				z.literal(0.5),
				z.literal(0.25),
				z.literal(0.17),
				z.literal(12),
				z.literal(24),
				z.literal(36),
				z.literal(48),
				z.literal(72),
			])
			.optional()
			.describe(
				'How many hours the dates stay held while the status is reserved: 0.17 is 10 minutes, 0.25 is 15, 0.5 is 30. -1 has no limit, and Guesty uses it when this is left out.',
			),
		guestId: identifier
			.optional()
			.describe(
				'The primary ID for returning/existing guests and new guests that were created beforehand',
			),
		guest: z
			.strictObject({
				firstName: z.string().describe("Guest's first name"),
				lastName: z.string().describe("Guest's last name"),
				phones: z
					.array(z.string())
					.describe(
						'The guest’s phone numbers written in E.164 format: [+] [country code] [subscriber number including area code]',
					),
				email: z.string().describe("Guest's primary email address"),
				address: z
					.strictObject({
						street: z
							.string()
							.optional()
							.describe(
								'The street address, including house number and street name. It can also be a PO Box',
							),
						zipCode: z
							.string()
							.optional()
							.describe('The postal code or ZIP code of the address'),
						city: z
							.string()
							.optional()
							.describe('The name of the city or town or village'),
						state: z.string().optional().describe('The state or province name'),
						country: z
							.string()
							.optional()
							.describe(
								'The [full name](https://www.iban.com/country-codes) of the country',
							),
						countryCode: z
							.string()
							.optional()
							.describe(
								'The two-letter [ISO 3166 Alpha-2](https://www.iban.com/country-codes) country code',
							),
					})
					.optional()
					.describe("Guest's address"),
				preferredLanguage: z.string().optional(),
			})
			.optional()
			.describe(
				'For a new guest. We recommend you create the guest first in a separate request and attach their ID to the reservation instead',
			),
		ignoreCalendar: z
			.boolean()
			.optional()
			.describe(
				'The system will check calendar availability and decline (401) if unavailable unless this flag is set to true',
			),
		ignoreTerms: z
			.boolean()
			.optional()
			.describe(
				'The system will ensure the reservation accords with the terms (min, max nights, any other terms) of the property and will decline(401) if it is. To override, set this flag to true',
			),
		ignoreBlocks: z
			.boolean()
			.optional()
			.describe(
				'Set this flag to true to ignore existing flexible blocks (advance notice, preparation time, etc)',
			),
		confirmedAt: moment
			.optional()
			.describe(
				'Define the confirmation date. If null and status is confirmed, use the current date (YYYY-MM-DDTHh.mm.ssZ). If null and status is not confirmed, leave it as null',
			),
		confirmationCode: z
			.string()
			.optional()
			.describe('Define the confirmation code'),
		origin: z.string().optional().describe('The origin of the reservation'),
		originId: identifier
			.optional()
			.describe('The origin id of the reservation'),
		lockProperty: z
			.boolean()
			.optional()
			.describe(
				'When true, create the reservation already locked to its property',
			),
	}),
});
const reservationsUpdateStatusInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		status: z
			.enum([
				'confirmed',
				'reserved',
				'awaiting_payment',
				'inquiry',
				'canceled',
				'closed',
				'declined',
				'expired',
			])
			.describe(
				'Status to apply. For non-channel reservations, accepted: inquiry, awaiting_payment, reserved, confirmed, canceled, closed, declined, expired. Channel reservations can only be canceled. System-only and rejected: alteration, checked_in, checked_out, completed.',
			),
		canceledBy: z
			.enum(['OWNER', 'GUEST', 'TEAM_MEMBER', 'HOST'])
			.optional()
			.describe(
				'The person who cancelled reservation, if not defined will be TEAM MEMBER by default',
			),
		cancellationReason: z
			.string()
			.optional()
			.describe('The reason for cancelling a reservation'),
		cancellationNote: z
			.string()
			.optional()
			.describe('The note for cancelling a reservation'),
		reservedUntil: z
			.union([
				z.literal(-1),
				z.literal(0.5),
				z.literal(0.25),
				z.literal(0.17),
				z.literal(12),
				z.literal(24),
				z.literal(36),
				z.literal(48),
				z.literal(72),
			])
			.optional()
			.describe(
				'Duration until the reserved status expires. Only applicable when status is "reserved". Defaults to indefinitely (-1) if not provided.',
			),
	}),
});
const reservationsUpdateDatesInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		ignoreCalendar: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will check calendar availability and decline if unavailable unless this flag is set to true',
			),
		ignoreTerms: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will ensure the reservation accords with the terms (min, max nights, any other terms) of the property and will decline if it does not. To override, set this flag to true',
			),
		ignoreBlocks: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. Set this flag to true to ignore existing flexible blocks',
			),
		checkInDateLocalized: day
			.optional()
			.describe(
				'The reservation check-in date, localized to the property’s timezone (YYYY-MM-DD)',
			),
		checkOutDateLocalized: day
			.optional()
			.describe(
				'The reservation check-out date, localized to the property’s timezone (YYYY-MM-DD)',
			),
		plannedArrival: z
			.string()
			.optional()
			.describe(
				'Use this to specify a different check-in time (Hh:mm) from the property’s default time',
			),
		plannedDeparture: z
			.string()
			.optional()
			.describe(
				'Use this to specify a different check-out time (Hh:mm) from the property’s default time',
			),
		earlyCheckIn: z
			.strictObject({
				blockDay: z
					.boolean()
					.optional()
					.describe('Whether day will be blocked'),
				addAdditionalFee: z
					.boolean()
					.optional()
					.describe('Whether additional fee will be added'),
			})
			.optional()
			.describe(
				'Define if it should be marked as ‘early check-in’. E.g., true if defined, false if not',
			),
		lateCheckOut: z
			.strictObject({
				blockDay: z
					.boolean()
					.optional()
					.describe('Whether day will be blocked'),
				addAdditionalFee: z
					.boolean()
					.optional()
					.describe('Whether additional fee will be added'),
			})
			.optional()
			.describe(
				'Define if it should be marked as ‘late check-out‘. E.g., true if defined, false if not',
			),
		applyRecalculation: z
			.boolean()
			.default(false)
			.describe(
				'Send true to recalculate the price when only the times change. New dates always recalculate it. False unless you send true.',
			),
	}),
});
const reservationsUpdateGuestCountInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		ignoreCalendar: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will check calendar availability and decline if unavailable unless this flag is set to true',
			),
		ignoreTerms: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will ensure the reservation accords with the terms (min, max nights, any other terms) of the property and will decline if it does not. To override, set this flag to true',
			),
		ignoreBlocks: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. Set this flag to true to ignore existing flexible blocks',
			),
		guestsCount: z
			.number()
			.describe('The number of guests is to be included in the reservation'),
		numberOfGuests: z
			.strictObject({
				numberOfChildren: z.number().describe('Number of children'),
				numberOfInfants: z.number().describe('Number of infants'),
				numberOfPets: z.number().describe('Number of pets'),
				numberOfAdults: z.number().describe('Number of adults'),
			})
			.optional()
			.describe(
				'Everyone in the booking. Guesty counts a group you leave out as 0, so all four are needed.',
			),
	}),
});
const reservationsRelocateInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		ignoreCalendar: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will check calendar availability and decline if unavailable unless this flag is set to true',
			),
		ignoreTerms: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. The system will ensure the reservation accords with the terms (min, max nights, any other terms) of the property and will decline if it does not. To override, set this flag to true',
			),
		ignoreBlocks: z
			.boolean()
			.optional()
			.describe(
				'Left out, it becomes false. Set this flag to true to ignore existing flexible blocks',
			),
		listingId: identifier.describe('Listing ID for the reservation'),
	}),
});
const reservationsCreateMidStayInput = z.strictObject({
	body: z.strictObject({
		reservationId: identifier.describe('Reservation ID'),
		checkInDateLocalized: day,
		unitTypeId: identifier,
		unitId: identifier,
		ratePlanId: identifier.optional(),
	}),
});
const reservationsUpdateSourceInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	mergeAccommodationFarePriceComponents: z
		.boolean()
		.optional()
		.describe(
			'If set to true, Markups, ExtraPersonFee, and Discounts are hidden from both the nightly rates and invoice items—they are included within the Accommodation Fee (AF). If set to false, these components are itemized separately in the response.',
		),
	applyGuestFacingMerges: z
		.boolean()
		.optional()
		.describe(
			'Controls whether financial items are merged into a simplified, guest-facing view. true: Merges all backend financial breakdowns back into their base line items. This hides internal fee structures and yields a clean, customer-eligible quote.',
		),
	body: z.strictObject({
		source: z.string().describe('Set the source of the reservation'),
		pointOfSale: z.string().optional().describe('Define the point of sale'),
		applyRecalculation: z
			.boolean()
			.default(false)
			.describe(
				'Send true to recalculate the price. False unless you send true.',
			),
	}),
});
const reservationsUpdateGuestStayInput = z.strictObject({
	body: z.strictObject({
		reservationId: identifier.describe('Guesty reservation ID'),
		status: z
			.enum(['not_set', 'checked_in', 'checked_out', 'no_show'])
			.describe(
				'Set the guest stay status. Choose from: “not_set”, “checked_in”, “checked_out”, or “no_show”',
			),
	}),
});
const reservationsUpdateNotesInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		notes: z
			.strictObject({
				other: z.string().optional().describe('Other notes'),
				cleaning: z.string().optional().describe('Notes for cleaning'),
				guest: z.string().optional().describe('For notes about the guest'),
				specialRequests: z
					.string()
					.optional()
					.describe("For recording the guest's special requests"),
				keyCode: z
					.string()
					.optional()
					.describe(
						'Store the relevant key code for using with workflow automation',
					),
				doneBy: z.string().optional().describe('The name of the Guesty user'),
			})
			.describe('Object which contains the various types of notes'),
	}),
});
const reservationsUpdateTravelInformationInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		transportation: z
			.strictObject({
				train: z
					.boolean()
					.optional()
					.describe('Whether booker will be transported via train'),
				car: z
					.boolean()
					.optional()
					.describe('Whether booker will be transported via car'),
				flight: z
					.boolean()
					.optional()
					.describe('Whether booker will be transported by airplane'),
				other: z
					.boolean()
					.optional()
					.describe(
						'Whether booker will be transported by non-mentioned transportation method',
					),
				publicTransport: z
					.boolean()
					.optional()
					.describe('Whether booker will be transported by public transport'),
				flightNumber: z.string().optional().describe('Flight number'),
			})
			.optional()
			.describe('Transportation information for the guest'),
		reasonForVisit: z
			.enum(['business', 'leisure', 'family', 'event', 'other'])
			.optional()
			.describe('Reason for the guest visit'),
		agentBooking: z
			.boolean()
			.optional()
			.describe('Whether the reservation was made by an agent'),
	}),
});
const reservationsUpdateBookingDateInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		bookingDate: moment.describe(
			'Real-world booking/creation date. Must be provided in UTC (UTC+0).',
		),
	}),
});
const reservationsUpdateConfirmationCodeInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		confirmationCode: z
			.string()
			.optional()
			.describe(
				'The confirmation code for the reservation, max length is 30 characters',
			),
	}),
});
const reservationsLockPropertyInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
});
const reservationsUnlockPropertyInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
});
const reservationsApproveInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
});
const reservationsDeclineInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		reason: z
			.string()
			.optional()
			.describe('The reason for declining the reservation'),
		messageToGuest: z
			.string()
			.optional()
			.describe('Message to be sent to the guest'),
	}),
});
const reservationsPreApproveInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
});
const reservationsRequestCancellationInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		reason: z
			.enum([
				'DECLINE_REASON_HOST_DOUBLE',
				'DECLINE_REASON_HOST_CHANGE',
				'DECLINE_REASON_HOST_UNAUTHORIZED_PARTY',
				'DECLINE_REASON_HOST_BEHAVIOR',
				'DECLINE_REASON_HOST_OTHER',
				'DECLINE_REASON_HOST_ASKED',
				'DECLINE_REASON_COVID19_HOST',
				'DECLINE_REASON_HOST_BAD_FIT',
				'DECLINE_REASON_HOST_BAD_REVIEWS_SPARSE_PROFILE',
			])
			.describe(
				'The primary reason for cancelling the reservation. This is required by the channel to process the cancellation',
			),
		subReason: z
			.enum([
				'DECLINE_REASON_HOST_EMERGENCY',
				'DECLINE_REASON_HOST_HOST_UNAVAILABLE',
				'DECLINE_REASON_HOST_DOUBLE_BOOKED',
				'DECLINE_REASON_HOST_RESERVATION_LENGTH',
				'DECLINE_REASON_HOST_DIFFERENT_PRICE',
				'DECLINE_REASON_HOST_UNAUTHORIZED_PARTY',
				'DECLINE_REASON_HOST_PARTY_REVIEWS',
				'DECLINE_REASON_HOST_PARTY_INDICATION',
				'DECLINE_REASON_HOST_BEHAVIOR_REVIEWS',
				'DECLINE_REASON_HOST_BEHAVIOR_INDICATION',
				'DECLINE_REASON_HOST_BEHAVIOR_OTHER',
				'DECLINE_REASON_HOST_GUEST_PROFILE',
			])
			.describe(
				'The specific sub-reason that provides more detail about the cancellation. This helps the channel understand the context better',
			),
		messageToChannel: z
			.string()
			.describe(
				'Message to be sent to the channel explaining the cancellation',
			),
		messageToGuest: z
			.string()
			.describe(
				'Message to be sent to the guest explaining the cancellation. This will be communicated to the guest through the channel',
			),
	}),
});
const reservationsListLogsInput = z.strictObject({
	reservationId: segment.describe(
		'The unique identifier of the reservation to retrieve logs for',
	),
	cursor: z
		.string()
		.optional()
		.describe(
			'The ID of the last log entry from the previous response, used as a cursor for pagination. Pass the `logId` of the last item received to retrieve the next page of results.',
		),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('20 if you leave it out, 20 at most.'),
	sort: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order of the results'),
});
const reservationsListGuestsInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
});
const reservationsAssignGuestInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		_id: identifier.describe(
			'Guest entity ID. Same value as `_id` on GET/PUT /reservations/{reservationId}/guests assign and unassign. Exposed here as `_id`.',
		),
		type: z
			.enum(['adult', 'children', 'infant', 'pet'])
			.describe(
				'Guest type for this assignment. Not tied to guestsCount / numberOfGuests.',
			),
	}),
});
const reservationsUnassignGuestInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		_id: identifier.describe(
			'Guest entity ID. Same value as `_id` on GET/PUT /reservations/{reservationId}/guests assign and unassign. Exposed here as `_id`.',
		),
	}),
});
const reservationsGetFolioBalancesInput = z.strictObject({
	reservationId: segment.describe(
		'ID of the reservation, e.g. `5d6e7a7ebf8e3800207735ae`.',
	),
});
const reservationCommentsListInput = z.strictObject({
	reservationId: segment,
	limit: z.number().min(1).optional().describe('20 if you leave it out.'),
	skip: z
		.number()
		.min(0)
		.optional()
		.describe('Number of top-level comments to skip before returning results'),
});
const reservationCommentsCreateInput = z.strictObject({
	reservationId: segment,
	body: z.strictObject({
		body: z.string().describe('Comment text'),
		parentCommentId: identifier
			.optional()
			.describe(
				'Parent comment ID when creating a reply (top-level comments only)',
			),
	}),
});
const reservationCommentsCreateWithMentionsInput = z.strictObject({
	reservationId: segment,
	body: z.strictObject({
		body: z.string().describe('Comment text'),
		mentions: z
			.array(z.string())
			.describe('User IDs to mention in the comment'),
		parentCommentId: identifier
			.optional()
			.describe(
				'Parent comment ID when creating a reply (top-level comments only)',
			),
	}),
});
const reservationCommentsUpdateInput = z.strictObject({
	reservationId: segment,
	commentId: segment,
	body: z.strictObject({ body: z.string().describe('Updated comment text') }),
});
const reservationCommentsDeleteInput = z.strictObject({
	reservationId: segment,
	commentId: segment,
});
const reservationCustomFieldsListInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
});
const reservationCustomFieldsGetInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	fieldId: segment.describe('The custom field ID'),
});
const reservationCustomFieldsUpdateInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	body: z.strictObject({
		customFields: z
			.array(
				z.strictObject({
					fieldId: identifier.describe('The ID of the custom field'),
					value: z
						.union([z.string(), z.number(), z.boolean()])
						.describe(
							'The custom field value that should assigned. Can be a string, number, boolean, ObjectId, or Date.',
						),
				}),
			)
			.describe('Custom fields of the reservation'),
	}),
});
const reservationCustomFieldsDeleteInput = z.strictObject({
	reservationId: segment.describe('The Guesty reservation ID'),
	fieldId: segment.describe('The custom field ID'),
});
const reservationReportsSearchInput = z.strictObject({
	skip: z.number().min(0).optional().describe('Number of records to skip'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('25 if you leave it out, 100 at most.'),
	sort: z
		.enum([
			'_id',
			'-_id',
			'checkIn',
			'-checkIn',
			'checkOut',
			'-checkOut',
			'createdAt',
			'-createdAt',
		])
		.optional()
		.describe(
			'Sort field. Prefix with - for descending. Allowed: _id, checkIn, checkOut, createdAt',
		),
	source_in: z
		.string()
		.optional()
		.describe(
			'Reservation source in set (comma-separated). Equivalent to the bare filter[source] shorthand.',
		),
	source: z
		.string()
		.optional()
		.describe(
			'Reservation source — comma-separated for implicit IN, single value for implicit eq. E.g. direct,bookingCom',
		),
	confirmationCode_in: z
		.string()
		.optional()
		.describe(
			'Confirmation code in set (comma-separated). Equivalent to the bare filter[confirmationCode] shorthand.',
		),
	confirmationCode: z
		.string()
		.optional()
		.describe(
			'Confirmation code — comma-separated for implicit IN, single value for implicit eq.',
		),
	listingId_in: z
		.string()
		.optional()
		.describe(
			'Listing ID in set (comma-separated). Equivalent to the bare filter[listingId] shorthand.',
		),
	listingId: z
		.string()
		.optional()
		.describe(
			'Listing ID — comma-separated for implicit IN, single value for implicit eq.',
		),
	status_nin: z
		.string()
		.optional()
		.describe('Status not in set (comma-separated)'),
	status_in: z
		.string()
		.optional()
		.describe(
			'Status in set (comma-separated). Equivalent to the bare filter[status] shorthand.',
		),
	status_ne: z.string().optional().describe('Status not equal to value'),
	status: z
		.string()
		.optional()
		.describe(
			'Status — comma-separated for implicit IN, single value for implicit eq. E.g. confirmed,reserved',
		),
	createdAt_lt: z
		.string()
		.optional()
		.describe('Reservation created strictly before timestamp (ISO 8601)'),
	createdAt_lte: z
		.string()
		.optional()
		.describe('Reservation created on/before timestamp (ISO 8601)'),
	createdAt_gt: z
		.string()
		.optional()
		.describe('Reservation created strictly after timestamp (ISO 8601)'),
	createdAt_gte: z
		.string()
		.optional()
		.describe('Reservation created on/after timestamp (ISO 8601)'),
	checkOutTime_lte: z
		.string()
		.optional()
		.describe('Check-out time on/before (HH:mm, listing TZ)'),
	checkOutTime_gte: z
		.string()
		.optional()
		.describe('Check-out time on/after (HH:mm, listing TZ)'),
	checkOutDate_lt: z
		.string()
		.optional()
		.describe('Check-out date strictly before (listing TZ, YYYY-MM-DD)'),
	checkOutDate_lte: z
		.string()
		.optional()
		.describe('Check-out date on/before (listing TZ, YYYY-MM-DD)'),
	checkOutDate_gt: z
		.string()
		.optional()
		.describe('Check-out date strictly after (listing TZ, YYYY-MM-DD)'),
	checkOutDate_gte: z
		.string()
		.optional()
		.describe('Check-out date on/after (listing TZ, YYYY-MM-DD)'),
	checkOut_lt: z
		.string()
		.optional()
		.describe(
			'Check-out strictly before datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)',
		),
	checkOut_lte: z
		.string()
		.optional()
		.describe('Check-out on/before datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)'),
	checkOut_gt: z
		.string()
		.optional()
		.describe(
			'Check-out strictly after datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)',
		),
	checkOut_gte: z
		.string()
		.optional()
		.describe('Check-out on/after datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)'),
	checkInTime_lte: z
		.string()
		.optional()
		.describe('Check-in time on/before (HH:mm, listing TZ)'),
	checkInTime_gte: z
		.string()
		.optional()
		.describe('Check-in time on/after (HH:mm, listing TZ)'),
	checkInDate_lt: z
		.string()
		.optional()
		.describe('Check-in date strictly before (listing TZ, YYYY-MM-DD)'),
	checkInDate_lte: z
		.string()
		.optional()
		.describe('Check-in date on/before (listing TZ, YYYY-MM-DD)'),
	checkInDate_gt: z
		.string()
		.optional()
		.describe('Check-in date strictly after (listing TZ, YYYY-MM-DD)'),
	checkInDate_gte: z
		.string()
		.optional()
		.describe('Check-in date on/after (listing TZ, YYYY-MM-DD)'),
	checkIn_lt: z
		.string()
		.optional()
		.describe(
			'Check-in strictly before datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)',
		),
	checkIn_lte: z
		.string()
		.optional()
		.describe('Check-in on/before datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)'),
	checkIn_gt: z
		.string()
		.optional()
		.describe(
			'Check-in strictly after datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)',
		),
	checkIn_gte: z
		.string()
		.optional()
		.describe('Check-in on/after datetime (listing TZ, YYYY-MM-DDTHH:mm:ss)'),
});
const reservationReportsGetByViewInput = z.strictObject({
	viewId: segment.describe('The ID of the view to get the report for'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z.number().min(0).optional().describe('The number of results to skip'),
	timezone: z
		.string()
		.describe(
			'The timezone to use for the report. Select the relevant entry from [this list](https://gist.github.com/diogocapela/12c6617fc87607d11fd62d2a4f42b02a)',
		),
});
const reservationReportsGetCsvByViewInput = z.strictObject({
	viewId: segment.describe('The ID of the view to get the report for'),
	limit: z
		.number()
		.min(1)
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z.number().min(0).optional().describe('The number of results to skip'),
	timezone: z
		.string()
		.describe(
			'The timezone to use for the report. Select the relevant entry from [this list](https://gist.github.com/diogocapela/12c6617fc87607d11fd62d2a4f42b02a)',
		),
});
const reviewsListInput = z.strictObject({
	channelId: z
		.enum(['bookingCom', 'airbnb2', 'homeaway2', 'custom'])
		.optional()
		.describe('Channel'),
	customChannelName: z.string().optional().describe('Custom Source Name'),
	listingId: identifier.optional().describe('Guesty Listing ID'),
	reservationId: identifier.optional().describe('Guesty Reservation ID'),
	externalReservationId: identifier
		.optional()
		.describe('Channel Reservation ID'),
	startDate: z
		.string()
		.optional()
		.describe(
			'Start date-time, greater than equal to updatedAt date-time of the review',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'End date-time, less than equal to updatedAt date-time of the review',
		),
	limit: z
		.number()
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z
		.number()
		.optional()
		.describe(
			'The number of items to skip before starting to collect the result set',
		),
	externalReviewId: identifier.optional().describe('Channel Review ID'),
	includeCustomChannels: z
		.boolean()
		.optional()
		.describe('Include custom channels in search'),
});
const reviewsGetInput = z.strictObject({
	reviewId: segment.describe('Guesty Review ID'),
});
const reviewsGetAveragesInput = z.strictObject({
	listingIds: z.array(z.string()).describe('Guesty Listing IDs array'),
	includeCustomChannels: z
		.boolean()
		.optional()
		.describe('Include custom channels in search'),
});
const reviewsPublishReplyInput = z.strictObject({
	reviewId: segment.describe('Guesty Review ID'),
	body: z.strictObject({
		reviewReply: z.string().describe('Review Reply Text'),
	}),
});
const reviewsListCustomChannelsInput = z.strictObject({});
const reviewsCreateCustomChannelInput = z.strictObject({
	body: z.strictObject({
		customChannelName: z.string().describe('Custom Channel Name'),
	}),
});
const reviewsPublishCustomReviewInput = z.strictObject({
	body: z.strictObject({
		customChannelName: z.string(),
		internalReservationId: identifier.describe('Guesty Reservation ID'),
		externalReviewId: identifier.describe('Custom Source Review ID'),
		createdAt: moment.describe('Review creation date and time'),
		updatedAt: moment.describe('Review last update date and time'),
		rating: z.number().describe('Rating'),
		bodyText: z.string().describe('Review Body Text'),
		reviewerName: z.string().describe('Reviewer Name'),
		titleText: z.string().optional().describe('Review Title Text'),
		locale: z.string().optional().describe('Review Texts Locale'),
		categoryRatings: z
			.record(z.string(), z.number().min(1))
			.optional()
			.describe(
				'A map of category names to their rating scores (integer, 1-5)',
			),
	}),
});
const roomPhotosListInput = z.strictObject({
	propertyId: segment.describe('The id of the property'),
});
const roomPhotosGetInput = z.strictObject({
	photoId: segment.describe('The id of the photo to set spaceId to'),
});
const roomPhotosAssignInput = z.strictObject({
	photoId: segment.describe('The id of the photo to set spaceId to'),
	body: z.strictObject({
		spaceId: identifier.describe('Space Id to assign room photo to'),
		propertyId: identifier.describe(
			'The Guesty ID of the property to which the room photo should be assigned.',
		),
	}),
});
const roomPhotosUnassignInput = z.strictObject({
	photoId: segment.describe('The id of the photo'),
	body: z.strictObject({
		propertyId: identifier.describe(
			'The Guesty ID of the property associated with this space.',
		),
	}),
});
const roomsListBedTypesInput = z.strictObject({});
const roomsListRoomTypesInput = z.strictObject({});
const roomsListForListingInput = z.strictObject({
	unitTypeId: segment.describe('ID of the requested unit type'),
});
const roomsListForComplexInput = z.strictObject({
	complexId: segment.describe('ID of the requested complexId'),
});
const roomsCreateInput = z.strictObject({
	unitTypeId: segment.describe('Unit type Id to add room to'),
	body: z.strictObject({
		_id: identifier.optional(),
		name: z.string().optional(),
		type: z
			.enum(['BEDROOM', 'SHARED_SPACE', 'FULL_BATHROOM', 'HALF_BATHROOM'])
			.optional()
			.describe(
				"Type of space. Note: 'SHARED_SPACE' is shown on channels as 'Living room'.",
			),
		airbnb_room_id: identifier.optional(),
		beds: z
			.strictObject({
				KING_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				QUEEN_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				DOUBLE_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				SINGLE_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				SOFA_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				AIR_MATTRESS: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				BUNK_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
			})
			.optional(),
		other: z
			.strictObject({
				FLOOR_MATTRESS: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				WATER_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				TODDLER_BED: z
					.number()
					.min(0)
					.optional()
					.describe('Left out, it becomes 0.'),
				CRIB: z.number().min(0).optional().describe('Left out, it becomes 0.'),
			})
			.optional(),
	}),
});
const roomsUpdateDetailsInput = z.strictObject({
	spaceId: segment.describe('spaceId to edit'),
	body: z.strictObject({
		name: z.string().optional(),
		type: z
			.enum(['BEDROOM', 'SHARED_SPACE', 'FULL_BATHROOM', 'HALF_BATHROOM'])
			.optional()
			.describe(
				"Type of space. Note: 'SHARED_SPACE' is shown on channels as 'Living room'.",
			),
		airbnb_room_id: identifier.optional(),
	}),
});
const roomsUpdateBedsInput = z.strictObject({
	spaceId: segment.describe('spaceId to edit'),
	body: z.strictObject({
		beds: z.strictObject({
			KING_BED: z.number().min(0),
			QUEEN_BED: z.number().min(0),
			DOUBLE_BED: z.number().min(0),
			SINGLE_BED: z.number().min(0),
			SOFA_BED: z.number().min(0),
			AIR_MATTRESS: z.number().min(0),
			BUNK_BED: z.number().min(0),
		}),
		other: z.strictObject({
			FLOOR_MATTRESS: z.number().min(0),
			WATER_BED: z.number().min(0),
			TODDLER_BED: z.number().min(0),
			CRIB: z.number().min(0),
		}),
	}),
});
const roomsDeleteInput = z.strictObject({
	spaceId: segment.describe('spaceId to remove'),
});
const savedRepliesListInput = z.strictObject({
	limit: z
		.number()
		.int()
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z
		.number()
		.int()
		.optional()
		.describe('How many results should be skipped to get to the current page'),
	listingId: identifier
		.optional()
		.describe('Limit results to a specific listing'),
	accountId: identifier
		.optional()
		.describe('Limit results to a specific account'),
	returnDefault: z.boolean().optional().describe('To get Guesty defaults SRs'),
	fields: z
		.string()
		.optional()
		.describe(
			'Selection of fields, separated by space. See response schema to get list of fields',
		),
	sort: z.string().optional().describe('Field to sort by. Prepend - for DESC.'),
	q: z
		.string()
		.optional()
		.describe(
			'Search query string. Searches in question and folder. Search is case-insensitive.',
		),
});
const savedRepliesListForListingInput = z.strictObject({
	listingId: segment.describe('Limit results to a specific listing'),
	limit: z
		.number()
		.int()
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z
		.number()
		.int()
		.optional()
		.describe('How many results should be skipped to get to the current page'),
	accountId: identifier
		.optional()
		.describe('Limit results to a specific account'),
	returnDefault: z.boolean().optional().describe('To get Guesty defaults SRs'),
	fields: z
		.string()
		.optional()
		.describe(
			'Selection of fields, separated by space. See response schema to get list of fields',
		),
	sort: z.string().optional().describe('Field to sort by. Prepend - for DESC.'),
	q: z
		.string()
		.optional()
		.describe(
			'Search query string. Searches in question and folder. Search is case-insensitive.',
		),
});
const savedRepliesGetInput = z.strictObject({
	replyId: segment.describe('Saved reply Id'),
	fields: z
		.string()
		.optional()
		.describe(
			'Selection of fields, separated by space. See response schema to get the list of fields.',
		),
});
const savedRepliesCreateInput = z.strictObject({
	body: z.strictObject({
		question: z
			.string()
			.describe('The question or trigger phrase the saved reply answers.'),
		answer: z.string().describe('The reply text sent to the guest.'),
		applyWhenHasBooking: z
			.boolean()
			.optional()
			.describe(
				'Whether this saved reply applies to guests with an existing booking.',
			),
		applyWhenNoBooking: z
			.boolean()
			.optional()
			.describe(
				'Whether this saved reply applies to guests without an existing booking.',
			),
		isAbstract: z
			.boolean()
			.optional()
			.describe(
				'Whether this is an abstract saved reply (a template, not usable directly).',
			),
		type: z
			.enum(['user', 'guest', 'contact', 'review'])
			.optional()
			.describe('Type of recipient this saved reply is intended for.'),
		language: z
			.enum(['en', 'fr', 'es', 'it', 'ru', 'ja', 'zh'])
			.optional()
			.describe('Language of the saved reply.'),
		excludeListingIds: z
			.array(z.string())
			.optional()
			.describe('Exclude saved reply from the specific listings'),
		listingsIds: z
			.array(z.string())
			.optional()
			.describe('Apply saved reply for the specific listings'),
		folder: z
			.string()
			.optional()
			.describe('Folder the saved reply is organized under.'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Array of free-text tags associated with the saved reply.'),
		filters: z
			.union([
				z.strictObject({
					_id: identifier
						.optional()
						.describe('Unique Guesty listing/unit type ID.'),
					field: z
						.string()
						.optional()
						.describe('Subject of the filter, e.g. listing.address.city'),
					operator: z
						.string()
						.optional()
						.describe(
							'Enhanced comparison operator: $eq, $not, $contains, $notcontains, $gt, $lt, $between',
						),
					value: z
						.array(z.string())
						.optional()
						.describe('Values to filter by.'),
				}),
				z.array(z.json()),
			])
			.optional()
			.describe('Apply saved reply to listings which match the filters'),
	}),
});
const savedRepliesUpdateInput = z.strictObject({
	replyId: segment.describe('Saved Reply Id'),
	body: z.strictObject({
		question: z
			.string()
			.optional()
			.describe('The question or trigger phrase the saved reply answers.'),
		answer: z.string().optional().describe('The reply text sent to the guest.'),
		applyWhenHasBooking: z
			.boolean()
			.optional()
			.describe(
				'Whether this saved reply applies to guests with an existing booking.',
			),
		applyWhenNoBooking: z
			.boolean()
			.optional()
			.describe(
				'Whether this saved reply applies to guests without an existing booking.',
			),
		isAbstract: z
			.boolean()
			.optional()
			.describe(
				'Whether this is an abstract saved reply (a template, not usable directly).',
			),
		type: z
			.enum(['user', 'guest', 'contact', 'review'])
			.optional()
			.describe('Type of recipient this saved reply is intended for.'),
		language: z
			.enum(['en', 'fr', 'es', 'it', 'ru', 'ja', 'zh'])
			.optional()
			.describe('Language of the saved reply.'),
		excludeListingIds: z
			.array(z.string())
			.optional()
			.describe('Exclude saved reply from the specific listings'),
		listingsIds: z
			.array(z.string())
			.optional()
			.describe('Apply saved reply for the specific listings'),
		folder: z
			.string()
			.optional()
			.describe('Folder the saved reply is organized under.'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Array of free-text tags associated with the saved reply.'),
		filters: z
			.union([
				z.strictObject({
					_id: identifier
						.optional()
						.describe('Unique Guesty listing/unit type ID.'),
					field: z
						.string()
						.optional()
						.describe('Subject of the filter, e.g. listing.address.city'),
					operator: z
						.string()
						.optional()
						.describe(
							'Enhanced comparison operator: $eq, $not, $contains, $notcontains, $gt, $lt, $between',
						),
					value: z
						.array(z.string())
						.optional()
						.describe('Values to filter by.'),
				}),
				z.array(z.json()),
			])
			.optional()
			.describe('Apply saved reply to listings which match the filters'),
	}),
});
const savedRepliesDeleteInput = z.strictObject({
	replyId: segment.describe('Saved Reply Id'),
});
const tasksListInput = z.strictObject({
	filters: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Field and condition, such as {"status":{"@nin":["completed"]}}.',
		),
	columns: z.string().describe('Selection of columns, separated by space'),
	limit: z
		.union([z.number(), z.string()])
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	skip: z
		.number()
		.optional()
		.describe('Indication of number of results to skip'),
});
const tasksGetInput = z.strictObject({ taskId: segment.describe('Task id') });
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().describe('The name you call the task'),
		description: z
			.string()
			.optional()
			.describe('Add any additional information needed to define the task.'),
		priority: z
			.union([z.enum(['medium', 'high', 'low']), z.number()])
			.optional()
			.describe('Left out, it becomes "medium". Priority value'),
		type: z
			.enum([
				'cleaning',
				'maintenance',
				'inspection',
				'mid-stay',
				'runner',
				'sanitation',
				'check-in',
				'issue',
				'inventory',
				'administration',
			])
			.optional()
			.describe(
				'Task types help you with better identification and reporting.',
			),
		assigneeGroup: z
			.array(z.string())
			.optional()
			.describe('The team the assignees are part of. This is a tag.'),
		assigneeId: identifier
			.optional()
			.describe(
				'The unique Guesty identifier of the person assigned to the task.',
			),
		supervisorId: identifier
			.optional()
			.describe(
				'The unique Guesty identifier of the person assigned to supervise the task.',
			),
		checklist: z
			.array(z.string())
			.optional()
			.describe('A list of action items that help define the task.'),
		attachments: z
			.array(inAttachment4)
			.optional()
			.describe('The place to attach external files needed for the task.'),
		startTime: moment
			.optional()
			.describe(
				'The date and time the task must begin (specific task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		canStartAfter: moment
			.optional()
			.describe(
				'The date and the time after which the task can begin (flexible task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		mustFinishBefore: moment
			.optional()
			.describe(
				'The date and time before which the task must be completed (flexible task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		listingId: identifier
			.optional()
			.describe('The object ID of the Guesty listing the task is attached to'),
		reservationId: identifier
			.optional()
			.describe(
				'The object ID of the Guesty reservation the task is attached to',
			),
		comments: z
			.array(
				z.strictObject({
					text: z.string().optional().describe('Textual comment'),
					attachments: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
		plannedDuration: z
			.number()
			.optional()
			.describe('The amount of time budgeted for the task (hours).'),
	}),
});
const tasksCreateWithExpensesInput = z.strictObject({
	body: z.strictObject({
		title: z.string().describe('The name you call the task'),
		description: z
			.string()
			.optional()
			.describe('Add any additional information needed to define the task.'),
		priority: z
			.union([z.enum(['medium', 'high', 'low']), z.number()])
			.optional()
			.describe('Left out, it becomes "medium". Priority value'),
		type: z
			.enum([
				'cleaning',
				'maintenance',
				'inspection',
				'mid-stay',
				'runner',
				'sanitation',
				'check-in',
				'issue',
				'inventory',
				'administration',
			])
			.optional()
			.describe(
				'Task types help you with better identification and reporting.',
			),
		assigneeGroup: z
			.array(z.string())
			.optional()
			.describe('The team the assignees are part of. This is a tag.'),
		assigneeId: identifier
			.optional()
			.describe(
				'The unique Guesty identifier of the person assigned to the task.',
			),
		supervisorId: identifier
			.optional()
			.describe(
				'The unique Guesty identifier of the person assigned to supervise the task.',
			),
		checklist: z
			.array(z.string())
			.optional()
			.describe('A list of action items that help define the task.'),
		attachments: z
			.array(inAttachment4)
			.optional()
			.describe('The place to attach external files needed for the task.'),
		expenses: z
			.array(
				z.strictObject({
					name: z.string().describe('Expense name.'),
					category: z
						.enum([
							'advertising',
							'cleaning',
							'electricity',
							'furniture_appliances',
							'gas',
							'internet',
							'lock_automation',
							'management',
							'mortgage',
							'pest_control',
							'pool_cleaning',
							'property_taxes',
							'repairs_maintenance',
							'supplies_purchases',
							'other_misc',
							'taxes_paid',
							'telephone',
							'television',
							'trash',
							'water_septic',
							'guest_cleaning',
							'owner_cleaning',
							'channel_commission',
							'payment_charge',
							'pet_fee',
							'startup_fee',
							'fotoshoot',
							'vat',
						])
						.describe('Expense category'),
					description: z.string().describe('Expense description'),
					amount: z.number().describe('Amount value'),
					recognitionDate: day
						.optional()
						.describe(
							'Expense recognition date. ISO 8601 Date format (year-month-day). If no date provided, will be used date of task creation.',
						),
					vendorId: identifier.describe(
						'You can get your vendor ID [here](/reference/vendorscontroller_getall)',
					),
					shareSplit: z
						.number()
						.optional()
						.describe(
							'A share split is a floating point number that represents the percentage. For example, - \\`0.5\\` means that the share is 50% between PMC and Owner. - \\`0.1\\` means that the share is 10% Owner and 90% PMC. - \\`0\\` means that the charge covered 100% by PMC.',
						),
					attachments: z
						.strictObject({
							url: z
								.string()
								.describe(
									'URL to CDN where attachment is stored. Max length is 2048 characters',
								),
							extension: z
								.string()
								.describe(
									'Attachment file extension. Max length is 10 characters',
								),
							fileName: z
								.string()
								.describe('Attachment file name. Max length is 256 characters'),
						})
						.optional()
						.describe('Add attachments to expense.'),
				}),
			)
			.optional()
			.describe(
				'The list of expenses that will be created in Accounting automatically either upon completion of the task or at the date provided (only available for accounting add-on users). Max items: 20.',
			),
		startTime: moment
			.optional()
			.describe(
				'The date and time the task must begin (specific task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		canStartAfter: moment
			.optional()
			.describe(
				'The date and the time after which the task can begin (flexible task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		mustFinishBefore: moment
			.optional()
			.describe(
				'The date and time before which the task must be completed (flexible task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		listingId: identifier
			.optional()
			.describe('The object ID of the Guesty listing the task is attached to'),
		reservationId: identifier
			.optional()
			.describe(
				'The object ID of the Guesty reservation the task is attached to',
			),
		comments: z
			.array(
				z.strictObject({
					text: z.string().optional().describe('Textual comment'),
					attachments: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
		plannedDuration: z
			.number()
			.optional()
			.describe('The amount of time budgeted for the task (hours).'),
	}),
});
const tasksUpdateInput = z.strictObject({
	taskId: segment.describe('Task id'),
	body: z.strictObject({
		title: z.string().optional().describe('The name you call the task'),
		description: z
			.string()
			.optional()
			.describe('Add any additional information needed to define the task.'),
		priority: z
			.union([z.enum(['medium', 'high', 'low']), z.number()])
			.optional()
			.describe('Left out, it becomes "medium". Priority value'),
		type: z
			.enum([
				'cleaning',
				'maintenance',
				'inspection',
				'mid-stay',
				'runner',
				'sanitation',
				'check-in',
				'issue',
				'inventory',
				'administration',
			])
			.optional()
			.describe(
				'Task types help you with better identification and reporting.',
			),
		assigneeGroup: z
			.array(z.string())
			.optional()
			.describe('The team the assignees are part of. This is a tag.'),
		assigneeId: identifier
			.optional()
			.describe(
				'The unique Guesty identifier of the person assigned to the task.',
			),
		supervisorId: identifier
			.optional()
			.describe(
				'The unique Guesty identifier of the person assigned to supervise the task.',
			),
		checklist: z
			.array(z.string())
			.optional()
			.describe('A list of action items that help define the task.'),
		attachments: z
			.array(inAttachment4)
			.optional()
			.describe('The place to attach external files needed for the task.'),
		startTime: moment
			.optional()
			.describe(
				'The date and time the task must begin (specific task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		canStartAfter: moment
			.optional()
			.describe(
				'The date and the time after which the task can begin (flexible task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		mustFinishBefore: moment
			.optional()
			.describe(
				'The date and time before which the task must be completed (flexible task). Each task scheduling should be set for fixed or flexible time. If “startTime” has value, leave “canStartFrom” and “mustFinishBefore” blank, and vice versa',
			),
		listingId: identifier
			.optional()
			.describe('The object ID of the Guesty listing the task is attached to'),
		reservationId: identifier
			.optional()
			.describe(
				'The object ID of the Guesty reservation the task is attached to',
			),
		comments: z
			.array(
				z.strictObject({
					_id: identifier
						.optional()
						.describe('Comment identifier for update specific comment'),
					text: z.string().optional().describe('Textual comment'),
					attachments: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								url: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
		status: z
			.enum(['pending', 'confirmed', 'in progress', 'completed', 'canceled'])
			.optional(),
		plannedDuration: z
			.number()
			.optional()
			.describe('The amount of time budgeted for the task (hours).'),
		expenses: z
			.array(
				z.strictObject({
					id: identifier.optional(),
					name: z.string().describe('Expense name.'),
					category: z
						.enum([
							'advertising',
							'cleaning',
							'electricity',
							'furniture_appliances',
							'gas',
							'internet',
							'lock_automation',
							'management',
							'mortgage',
							'pest_control',
							'pool_cleaning',
							'property_taxes',
							'repairs_maintenance',
							'supplies_purchases',
							'other_misc',
							'taxes_paid',
							'telephone',
							'television',
							'trash',
							'water_septic',
							'guest_cleaning',
							'owner_cleaning',
							'channel_commission',
							'payment_charge',
							'pet_fee',
							'startup_fee',
							'fotoshoot',
							'vat',
						])
						.describe('Expense category'),
					description: z.string().optional().describe('Expense description'),
					amount: z.number().describe('Amount value'),
					recognitionDate: day
						.optional()
						.describe(
							'Expense recognition date. ISO 8601 Date format (year-month-day). If no date provided, will be used date of task creation.',
						),
					vendorId: identifier.describe(
						'You can get your vendor ID [here](/reference/vendorscontroller_getall)',
					),
					shareSplit: z
						.number()
						.describe(
							'A share split is a floating point number that represents the percentage. For example, - \\`0.5\\` means that the share is 50% between PMC and Owner. - \\`0.1\\` means that the share is 10% Owner and 90% PMC. - \\`0\\` means that the charge covered 100% by PMC.',
						),
					attachments: z
						.strictObject({
							id: identifier.optional(),
							url: z
								.string()
								.describe(
									'URL to CDN where attachment is stored. Max length is 2048 characters',
								),
							extension: z
								.string()
								.describe(
									'Attachment file extension. Max length is 10 characters',
								),
							fileName: z
								.string()
								.describe('Attachment file name. Max length is 256 characters'),
						})
						.optional()
						.describe('Add attachments to expense.'),
				}),
			)
			.optional()
			.describe(
				'To update existing expenses add existing state of expenses with ids and add changes. To add new expenses, add expenses without id fields',
			),
	}),
});
const tasksDeleteInput = z.strictObject({
	taskId: segment.describe('Task id'),
});
const taxesListForAccountInput = z.strictObject({});
const taxesListForListingInput = z.strictObject({
	id: segment.describe('Listing / unit type ID'),
});
const taxesListEffectiveInput = z.strictObject({
	id: segment.describe('Listing / unit type ID'),
});
const taxesGetLevelInput = z.strictObject({
	id: segment.describe('Listing / unit type ID'),
});
const taxesSetLevelInput = z.strictObject({
	body: z.strictObject({
		unitTypeId: identifier.describe(
			'Listing / unit type ID this configuration applies to.',
		),
		levelEntityType: z
			.enum(['ACCOUNT', 'UNIT_TYPE'])
			.describe(
				'Sets from what entity will the taxes for reservations made on the unitType will be taken from',
			),
	}),
});
const taxesCreateInput = z.strictObject({
	body: z.strictObject({
		unitTypeId: identifier
			.optional()
			.describe(
				'Listing / unit type ID the tax applies to. Omit for an account-level tax.',
			),
		type: z
			.enum([
				'LOCAL_TAX',
				'CITY_TAX',
				'VAT',
				'GOODS_AND_SERVICES_TAX',
				'TOURISM_TAX',
				'OTHER',
				'STATE_TAX',
				'COUNTY_TAX',
				'OCCUPANCY_TAX',
				'TRANSIENT_OCCUPANCY_TAX',
				'HOME_SHARING_TAX',
				'HARMONIZED_SALES_TAX',
				'MINIMUM_ALTERNATE_TAX',
			])
			.describe(
				'1. The tax type. 2. Multiple taxes of the same type are allowed on the same account/listing level, each represented as a distinct tax entity, but they must have distinct names. 3. 4.',
			),
		units: z
			.enum(['PERCENTAGE', 'FIXED'])
			.describe(
				'Determines whether the tax amount should be treated as a fixed or percentage value',
			),
		amount: z
			.number()
			.min(0)
			.describe(
				"1. the amount of the tax, could be a fixed value or percentage whether units is 'FIXED' or 'PERCENTAGE' respectively. It can not be negative (minimum 0). 2. when 'PERCENTAGE' then 'amount' has to be smaller or equal to 100",
			),
		quantifier: z
			.enum(['PER_NIGHT', 'PER_GUEST', 'PER_GUEST_PER_NIGHT', 'PER_STAY'])
			.describe(
				"Determines by what factor the tax amount will be multiplied. For a 'FIXED' amount, which is money in the reservation currency, a quantifier such as PER_NIGHT multiplies it by the number of nights",
			),
		name: z
			.string()
			.optional()
			.describe(
				'The name for the tax, which will be used accross guesty. there can be no two taxes with the same name.',
			),
		appliedToAllFees: z
			.boolean()
			.optional()
			.describe(
				"1. Relevant only when the units equals 'PERCENTAGE' 2. When equals 'true', then the tax will be calculated on all fees and 'appliedOnFees' must contain all values",
			),
		appliedOnFees: z
			.array(
				z.enum([
					'AF',
					'AFO',
					'AFED',
					'ARC',
					'LOSD',
					'GCD',
					'CO',
					'PRO',
					'CF',
					'PCM',
					'CM',
					'AFE',
					'PF',
					'MARF',
					'MAR',
					'AFWD',
					'ACTIVITIES',
					'ADDITIONAL_BED',
					'ADDITIONAL_CHARGE',
					'AIR_CONDITIONING',
					'BABY_BED',
					'BEVERAGE',
					'BOOKING_FEE',
					'BREAKFAST',
					'BUSINESS_CENTER',
					'CAR_RENTAL',
					'CHEF',
					'CLEANING',
					'CLUB_CARD',
					'COMMISSION_CHARGE',
					'COMMUNITY',
					'CONCIERGE',
					'CREDIT_CARD_PROCESSING_FEE',
					'DAMAGE_CHARGE',
					'DAMAGE_WAIVER',
					'DEPOSIT',
					'DIRECT_SERVICE',
					'DOCK_FEE',
					'EARLY_CHECK_IN',
					'EARLY_CHECKOUT',
					'ELECTRICITY',
					'EQUIPMENT_RENTAL',
					'FLIGHTS',
					'FOOD',
					'GIFT_BASKET',
					'GOLF_CART_RENTAL',
					'GUEST_SERVICE',
					'GUESTY_BASIC_TRAVEL_COVERAGE',
					'GUESTY_EXTENDED_TRAVEL_COVERAGE',
					'GUESTY_SHIELD',
					'HEATING',
					'HOMEOWNERS_ASSOCIATION',
					'HOT_TUB',
					'HOUSEKEEPING',
					'INSURANCE',
					'PROPERTY_INSURANCE',
					'INTERNET',
					'LATE_CHECK_IN',
					'LATE_CHECKOUT',
					'LAUNDRY',
					'LINENS',
					'MANAGEMENT',
					'MEAL',
					'MEET_AND_GREET',
					'MINIBAR',
					'MISCELLANEOUS',
					'OIL',
					'PARKING',
					'PAYMENT_FEE',
					'PET',
					'POOL',
					'POOL_HEATING',
					'RESERVATION_FEE',
					'RESORT',
					'SERVICE',
					'SHIPPING',
					'SPA',
					'TOILETRIES',
					'TOUR',
					'TOWELS',
					'TRANSFER',
					'TRANSPORTATION',
					'UTILITY_FEE',
					'VALET',
					'VIP_SERVICES',
					'WATER',
					'WELLNESS',
					'WIFI',
					'WOOD',
				]),
			)
			.optional(),
		isAppliedByDefault: z
			.boolean()
			.optional()
			.describe(
				"1. When set to 'true' and 'appliedByDefaultOnChannels' is not empty, then Guesty will prededuct the tax from the accommodation fare. 2. can not be 'true' when 'appliedByDefaultOnChannels' is empty",
			),
		appliedByDefaultOnChannels: z
			.array(z.enum(['manual', 'airbnb2']))
			.optional(),
		conditionalOverrides: z
			.strictObject({
				viewType: z
					.enum(['NIGHTS', 'DATES', 'NIGHTS_IN_DATES', 'LOS'])
					.describe(
						"1. The kind of conditions to set on the tax 2. When 'units' is 'FIXED' and 'quantifier' is 'PER_GUEST'/'PER_STAY' then 'NIGHTS' and 'NIGHTS_IN_DATES' viewTypes are forbidden, 3. When 'units' is 'PERCENTAGE' then all viewTypes are allowed",
					),
				rules: z
					.array(
						z.strictObject({
							dateRange: z
								.strictObject({
									from: z
										.string()
										.describe('Start of the date range in MM-DD format.'),
									to: z
										.string()
										.describe('End of the date range in MM-DD format.'),
								})
								.optional()
								.describe(
									"1. When viewType is 'NIGHTS' then rules objects can not contain dateRanges.",
								),
							nightRanges: z
								.array(
									z.strictObject({
										from: z
											.number()
											.min(1)
											.describe('First night of the range. Minimum 1.'),
										to: z
											.number()
											.min(1)
											.optional()
											.describe(
												'Last night of the range. Omit for an open-ended range. Minimum 1.',
											),
										amount: z
											.number()
											.min(0)
											.describe(
												'Tax amount for stays that fall in this range. Minimum 0.',
											),
									}),
								)
								.describe(
									"1. When viewType is 'DATES' then all rules objects must contain only 1 nightRange with no 'to' field and 'from' field equals 1.",
								),
						}),
					)
					.optional()
					.describe(
						"1. The dates and nights ranges that the tax condition will apply for. 2. When viewType is 'LOS' then rules is forbidden, else rules is required and can not be empty.",
					),
				maxNightCountToApplyOn: z
					.number()
					.min(1)
					.optional()
					.describe(
						"1. Inclusive upper bound: the tax is applied to reservations whose night count is less than or equal to 'maxNightCountToApplyOn' (for example 7 applies to stays of 1 to 7 nights, and not to 8 nights or more). 2. Minimum 1.",
					),
			})
			.optional()
			.describe('Set additional conditions for this tax'),
		isInclusive: z
			.boolean()
			.optional()
			.describe(
				"1. When 'true', the tax amount is included in the accommodation fare rather than added on top. 2. Cannot be 'true' together with 'isAppliedByDefault', 'appliedByDefaultOnChannels', or 'conditionalOverrides'.",
			),
		channelOverrides: z
			.array(inChannelOverride)
			.optional()
			.describe(
				'Channel-specific overrides for this tax. Each entry customizes the tax for a specific channel.',
			),
	}),
});
const taxesUpdateInput = z.strictObject({
	id: segment.describe('The tax id'),
	applyRequiredChangesToTaxesWithSameType: z
		.boolean()
		.optional()
		.describe(
			'Default `false`. When `true`, the settings of the updated tax that must be identical across taxes of the same `type` (at the same level, i.e. the same account or the same unit type) are copied onto the other non-deleted taxes of that `type`, in the same transaction as the update. Without channel-specific tax setup, a copied field that is absent from the updated tax is removed from the other taxes.',
		),
	body: z.strictObject({
		type: z
			.enum([
				'LOCAL_TAX',
				'CITY_TAX',
				'VAT',
				'GOODS_AND_SERVICES_TAX',
				'TOURISM_TAX',
				'OTHER',
				'STATE_TAX',
				'COUNTY_TAX',
				'OCCUPANCY_TAX',
				'TRANSIENT_OCCUPANCY_TAX',
				'HOME_SHARING_TAX',
				'HARMONIZED_SALES_TAX',
				'MINIMUM_ALTERNATE_TAX',
			])
			.optional()
			.describe(
				'1. The tax type. 2. Multiple taxes of the same type are allowed on the same account/listing level, each represented as a distinct tax entity, but they must have distinct names. 3. 4.',
			),
		units: z
			.enum(['PERCENTAGE', 'FIXED'])
			.optional()
			.describe(
				'Determines whether the tax amount should be treated as a fixed or percentage value',
			),
		amount: z
			.number()
			.min(0)
			.optional()
			.describe(
				"1. the amount of the tax, could be a fixed value or percentage whether units is 'FIXED' or 'PERCENTAGE' respectively. It can not be negative (minimum 0). 2. when 'PERCENTAGE' then 'amount' has to be smaller or equal to 100",
			),
		quantifier: z
			.enum(['PER_NIGHT', 'PER_GUEST', 'PER_GUEST_PER_NIGHT', 'PER_STAY'])
			.optional()
			.describe(
				"Determines by what factor the tax amount will be multiplied. For a 'FIXED' amount, which is money in the reservation currency, a quantifier such as PER_NIGHT multiplies it by the number of nights",
			),
		appliedToAllFees: z
			.boolean()
			.optional()
			.describe(
				"1. Relevant only when the units equals 'PERCENTAGE' 2. When equals 'true', then the tax will be calculated on all fees and 'appliedOnFees' must contain all values",
			),
		appliedOnFees: z
			.array(
				z.enum([
					'AF',
					'AFO',
					'AFED',
					'ARC',
					'LOSD',
					'GCD',
					'CO',
					'PRO',
					'CF',
					'PCM',
					'CM',
					'AFE',
					'PF',
					'MARF',
					'MAR',
					'AFWD',
					'ACTIVITIES',
					'ADDITIONAL_BED',
					'ADDITIONAL_CHARGE',
					'AIR_CONDITIONING',
					'BABY_BED',
					'BEVERAGE',
					'BOOKING_FEE',
					'BREAKFAST',
					'BUSINESS_CENTER',
					'CAR_RENTAL',
					'CHEF',
					'CLEANING',
					'CLUB_CARD',
					'COMMISSION_CHARGE',
					'COMMUNITY',
					'CONCIERGE',
					'CREDIT_CARD_PROCESSING_FEE',
					'DAMAGE_CHARGE',
					'DAMAGE_WAIVER',
					'DEPOSIT',
					'DIRECT_SERVICE',
					'DOCK_FEE',
					'EARLY_CHECK_IN',
					'EARLY_CHECKOUT',
					'ELECTRICITY',
					'EQUIPMENT_RENTAL',
					'FLIGHTS',
					'FOOD',
					'GIFT_BASKET',
					'GOLF_CART_RENTAL',
					'GUEST_SERVICE',
					'GUESTY_BASIC_TRAVEL_COVERAGE',
					'GUESTY_EXTENDED_TRAVEL_COVERAGE',
					'GUESTY_SHIELD',
					'HEATING',
					'HOMEOWNERS_ASSOCIATION',
					'HOT_TUB',
					'HOUSEKEEPING',
					'INSURANCE',
					'PROPERTY_INSURANCE',
					'INTERNET',
					'LATE_CHECK_IN',
					'LATE_CHECKOUT',
					'LAUNDRY',
					'LINENS',
					'MANAGEMENT',
					'MEAL',
					'MEET_AND_GREET',
					'MINIBAR',
					'MISCELLANEOUS',
					'OIL',
					'PARKING',
					'PAYMENT_FEE',
					'PET',
					'POOL',
					'POOL_HEATING',
					'RESERVATION_FEE',
					'RESORT',
					'SERVICE',
					'SHIPPING',
					'SPA',
					'TOILETRIES',
					'TOUR',
					'TOWELS',
					'TRANSFER',
					'TRANSPORTATION',
					'UTILITY_FEE',
					'VALET',
					'VIP_SERVICES',
					'WATER',
					'WELLNESS',
					'WIFI',
					'WOOD',
				]),
			)
			.optional(),
		isAppliedByDefault: z
			.boolean()
			.optional()
			.describe(
				"1. When set to 'true' and 'appliedByDefaultOnChannels' is not empty, then Guesty will prededuct the tax from the accommodation fare. 2. can not be 'true' when 'appliedByDefaultOnChannels' is empty",
			),
		appliedByDefaultOnChannels: z
			.array(z.enum(['manual', 'airbnb2']))
			.optional(),
		conditionalOverrides: z
			.strictObject({
				viewType: z
					.enum(['NIGHTS', 'DATES', 'NIGHTS_IN_DATES', 'LOS'])
					.describe(
						"1. The kind of conditions to set on the tax 2. When 'units' is 'FIXED' and 'quantifier' is 'PER_GUEST'/'PER_STAY' then 'NIGHTS' and 'NIGHTS_IN_DATES' viewTypes are forbidden, 3. When 'units' is 'PERCENTAGE' then all viewTypes are allowed",
					),
				rules: z
					.array(
						z.strictObject({
							dateRange: z
								.strictObject({
									from: z
										.string()
										.describe('Start of the date range in MM-DD format.'),
									to: z
										.string()
										.describe('End of the date range in MM-DD format.'),
								})
								.optional()
								.describe(
									"1. When viewType is 'NIGHTS' then rules objects can not contain dateRanges.",
								),
							nightRanges: z
								.array(
									z.strictObject({
										from: z
											.number()
											.min(1)
											.describe('First night of the range. Minimum 1.'),
										to: z
											.number()
											.min(1)
											.optional()
											.describe(
												'Last night of the range. Omit for an open-ended range. Minimum 1.',
											),
										amount: z
											.number()
											.min(0)
											.describe(
												'Tax amount for stays that fall in this range. Minimum 0.',
											),
									}),
								)
								.describe(
									"1. When viewType is 'DATES' then all rules objects must contain only 1 nightRange with no 'to' field and 'from' field equals 1.",
								),
						}),
					)
					.optional()
					.describe(
						"1. The dates and nights ranges that the tax condition will apply for. 2. When viewType is 'LOS' then rules is forbidden, else rules is required and can not be empty.",
					),
				maxNightCountToApplyOn: z
					.number()
					.min(1)
					.optional()
					.describe(
						"1. Inclusive upper bound: the tax is applied to reservations whose night count is less than or equal to 'maxNightCountToApplyOn' (for example 7 applies to stays of 1 to 7 nights, and not to 8 nights or more). 2. Minimum 1.",
					),
			})
			.optional()
			.describe('Set additional conditions for this tax'),
		isInclusive: z
			.boolean()
			.optional()
			.describe(
				"1. When 'true', the tax amount is included in the accommodation fare rather than added on top. 2. Cannot be 'true' together with 'isAppliedByDefault', 'appliedByDefaultOnChannels', or 'conditionalOverrides'.",
			),
		channelOverrides: z
			.array(inChannelOverride)
			.optional()
			.describe(
				'Channel-specific overrides for this tax. Each entry customizes the tax for a specific channel.',
			),
		name: z
			.string()
			.optional()
			.describe(
				'The name for the tax, which will be used accross guesty. there can be no two taxes with the same name. to remove a name of existing tax pass empty string',
			),
	}),
});
const taxesDeleteInput = z.strictObject({ id: segment.describe('The tax id') });
const usersListInput = z.strictObject({
	fields: z
		.string()
		.optional()
		.describe(
			'Selection of fields, separated by space. If fields not be chosen response will be return with all fields. The selected fields from the users table will be returned inside the response',
		),
	skip: z.number().min(0).optional().describe('Pagination'),
	limit: z
		.number()
		.min(0)
		.optional()
		.describe('200 if you leave it out, 200 at most.'),
	sort: z.string().optional().describe('Sorting'),
	q: z
		.string()
		.optional()
		.describe('Search query string. Searches in fullName, emails, phones'),
});
const usersGetInput = z.strictObject({
	id: segment.describe('The unique identifier of the user.'),
	fields: z
		.string()
		.optional()
		.describe('Selection of fields, separated by space'),
});
const usersCreateInput = z.strictObject({
	body: z.strictObject({
		email: z.string(),
		emails: z.array(z.string()).optional(),
		firstName: z.string(),
		lastName: z.string(),
		title: z.string().optional(),
		timezone: z.string().optional(),
		picture: z
			.strictObject({
				thumbnail: z.string(),
				regular: z.string(),
				large: z.string(),
			})
			.optional(),
		tags: z.array(z.string()).optional(),
		phone: z.string().optional(),
		phones: z.array(z.string()).optional(),
		preferredContactMethod: z.string().optional(),
		noteBeforeContacting: z.string().optional(),
		notes: z.string().optional(),
		customerType: z.enum(['lite', 'pro']).optional(),
		favs: z.strictObject({ views: z.array(z.string()) }).optional(),
		displayLanguage: z.string().optional(),
		settings: z
			.strictObject({
				notifications: z
					.strictObject({
						subscriptions: z.array(
							z.strictObject({
								type: z.enum([
									'PAYMENT',
									'RESERVATION',
									'TASK',
									'GENERAL',
									'NIGHTS_LIMIT',
									'PROPERTY',
								]),
								name: z.string(),
								targets: z.array(z.enum(['EMAIL', 'SMS', 'DASHBOARD'])),
							}),
						),
					})
					.optional()
					.describe('Notification settings'),
			})
			.optional(),
		registrationType: z.string().optional(),
		registrationOrigin: z.enum(['SALESFORCE']).optional(),
		country: z
			.enum([
				'AF',
				'AX',
				'AL',
				'DZ',
				'AS',
				'AD',
				'AO',
				'AI',
				'AQ',
				'AG',
				'AR',
				'AM',
				'AW',
				'AU',
				'AT',
				'AZ',
				'BH',
				'BS',
				'BD',
				'BB',
				'BY',
				'BE',
				'BZ',
				'BJ',
				'BM',
				'BT',
				'BO',
				'BQ',
				'BA',
				'BW',
				'BV',
				'BR',
				'IO',
				'BN',
				'BG',
				'BF',
				'BI',
				'KH',
				'CM',
				'CA',
				'CV',
				'KY',
				'CF',
				'TD',
				'CL',
				'CN',
				'CX',
				'CC',
				'CO',
				'KM',
				'CG',
				'CD',
				'CK',
				'CR',
				'CI',
				'HR',
				'CU',
				'CW',
				'CY',
				'CZ',
				'DK',
				'DJ',
				'DM',
				'DO',
				'EC',
				'EG',
				'SV',
				'GQ',
				'ER',
				'EE',
				'ET',
				'FK',
				'FO',
				'FJ',
				'FI',
				'FR',
				'GF',
				'PF',
				'TF',
				'GA',
				'GM',
				'GE',
				'DE',
				'GH',
				'GI',
				'GR',
				'GL',
				'GD',
				'GP',
				'GU',
				'GT',
				'GG',
				'GN',
				'GW',
				'GY',
				'HT',
				'HM',
				'VA',
				'HN',
				'HK',
				'HU',
				'IS',
				'IN',
				'ID',
				'IR',
				'IQ',
				'IE',
				'IM',
				'IL',
				'IT',
				'JM',
				'JP',
				'JE',
				'JO',
				'KZ',
				'KE',
				'KI',
				'KP',
				'KR',
				'KW',
				'KG',
				'LA',
				'LV',
				'LB',
				'LS',
				'LR',
				'LY',
				'LI',
				'LT',
				'LU',
				'MO',
				'MK',
				'MG',
				'MW',
				'MY',
				'MV',
				'ML',
				'MT',
				'MH',
				'MQ',
				'MR',
				'MU',
				'YT',
				'MX',
				'FM',
				'MD',
				'MC',
				'MN',
				'ME',
				'MS',
				'MA',
				'MZ',
				'MM',
				'NA',
				'NR',
				'NP',
				'NL',
				'NC',
				'NZ',
				'NI',
				'NE',
				'NG',
				'NU',
				'NF',
				'MP',
				'NO',
				'OM',
				'PK',
				'PW',
				'PS',
				'PA',
				'PG',
				'PY',
				'PE',
				'PH',
				'PN',
				'PL',
				'PT',
				'PR',
				'QA',
				'RE',
				'RO',
				'RU',
				'RW',
				'BL',
				'SH',
				'KN',
				'LC',
				'MF',
				'PM',
				'VC',
				'WS',
				'SM',
				'ST',
				'SA',
				'SN',
				'RS',
				'SC',
				'SL',
				'SG',
				'SX',
				'SK',
				'SI',
				'SB',
				'SO',
				'ZA',
				'GS',
				'SS',
				'ES',
				'LK',
				'SD',
				'SR',
				'SJ',
				'SZ',
				'SE',
				'CH',
				'SY',
				'TW',
				'TJ',
				'TZ',
				'TH',
				'TL',
				'TG',
				'TK',
				'TO',
				'TT',
				'TN',
				'TR',
				'TM',
				'TC',
				'TV',
				'UG',
				'UA',
				'AE',
				'GB',
				'US',
				'UM',
				'UY',
				'UZ',
				'VU',
				'VE',
				'VN',
				'VG',
				'VI',
				'WF',
				'EH',
				'YE',
				'ZM',
				'ZW',
			])
			.optional()
			.describe(
				'Country code (ISO 2-letter). Undefined by default unless set by user.',
			),
		roles: z
			.array(
				z.strictObject({
					roleId: z
						.enum([
							'57447a900ebc04ba98064035',
							'58db6932ea2a13ea9f4855a5',
							'578b52a6dddfe2b1d0781b0e',
							'578b52a6dddfe2b1d0781b0f',
							'578b52a6dddfe2b1d0781b12',
							'578b52a6dddfe2b1d0781b10',
							'578b52a6dddfe2b1d0781b11',
							'57c2d040cf6c3fed6a4d1775',
							'58db693fea2a13ea9f4855aa',
							'579e1769cf6c3fed6a3f6b1a',
							'5e567a850ba1fb0244146fc0',
							'5e57b0826b4440002a603a93',
							'60d1b0fb396b25993e756e63',
							'5cf7846e02d9171c4e4b1698',
						])
						.describe(
							"Role ID: * `58db6932ea2a13ea9f4855a5` - Account manager * `578b52a6dddfe2b1d0781b0e` - Listing Viewer * `578b52a6dddfe2b1d0781b0f` - Calendar Availability Control * `578b52a6dddfe2b1d0781b12` - Listing Admin * `578b52a6dddfe2b1d0781b10` - Calendar Full Control * `578b52a6dddfe2b1d0781b11` - Listing's Financials * `57447a900ebc04ba98064035` - Account admin * `57c2d040cf6c3fed6a4d1775` - Integration Manager * `58db693fea2a13ea9f4855aa` - Viewer * `579e1769cf6c3fed6a3f6b1a` - Listing Manager * `5e567a850ba1fb0244146fc0` - Calendar Viewer * `5e57b0826b4440002a603a93` - Communication Agent * `60d1b0fb396b25993e756e63` - Revenue Manager",
						),
					listingIds: z.array(z.string()).optional(),
				}),
			)
			.optional()
			.describe(
				'Deprecated: please follow the instructions in [the description](#/Users/createUser) for more details about the role assignment workflow.',
			),
	}),
});
const usersUpdateInput = z.strictObject({
	id: segment.describe('The unique identifier of the user.'),
	body: z.strictObject({
		email: z.string().optional(),
		emails: z.array(z.string()).optional(),
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		title: z.string().optional(),
		timezone: z.string().optional(),
		picture: z
			.strictObject({
				thumbnail: z.string(),
				regular: z.string(),
				large: z.string(),
			})
			.optional(),
		tags: z.array(z.string()).optional(),
		phone: z.string().optional(),
		phones: z.array(z.string()).optional(),
		preferredContactMethod: z.string().optional(),
		noteBeforeContacting: z.string().optional(),
		notes: z.string().optional(),
		favs: z.strictObject({ views: z.array(z.string()) }).optional(),
		displayLanguage: z.string().optional(),
		settings: z
			.strictObject({
				notifications: z
					.strictObject({
						subscriptions: z.array(
							z.strictObject({
								type: z.enum([
									'PAYMENT',
									'RESERVATION',
									'TASK',
									'GENERAL',
									'NIGHTS_LIMIT',
									'PROPERTY',
								]),
								name: z.string(),
								targets: z.array(z.enum(['EMAIL', 'SMS', 'DASHBOARD'])),
							}),
						),
					})
					.optional()
					.describe('Notification settings'),
			})
			.optional(),
	}),
});
const usersDeleteInput = z.strictObject({
	id: segment.describe('The unique identifier of the user.'),
});
const usersListRolesInput = z.strictObject({});
const usersGetRolesInput = z.strictObject({
	id: segment.describe(
		'The unique identifier of the user whose roles are being retrieved.',
	),
});
const usersAssignRolesInput = z.strictObject({
	body: z.strictObject({ userId: identifier, roles: z.array(z.number()) }),
});
const usersGetScopeInput = z.strictObject({
	id: segment.describe(
		'The unique identifier of the user whose scope is being retrieved.',
	),
});
const usersAssignScopeInput = z.strictObject({
	body: z
		.strictObject({
			userId: identifier.describe('User ID'),
			assignAll: z
				.boolean()
				.optional()
				.describe(
					'Left out, it becomes false. Assign all properties to this user. If used, do not provide listingIds.',
				),
			listingIds: z
				.array(z.string())
				.optional()
				.describe(
					'Array of specific listing IDs to assign (replaces existing assignments).',
				),
		})
		.refine(
			(v) =>
				v.assignAll === true
					? v.listingIds === undefined
					: Boolean(v.listingIds?.length),
			{
				path: ['listingIds'],
				message: 'Send assignAll as true, or the listings',
			},
		),
});
const vendorsListInput = z.strictObject({
	limit: z
		.number()
		.min(25)
		.optional()
		.describe('25 if you leave it out, 100 at most.'),
	skip: z
		.number()
		.min(0)
		.optional()
		.describe('Pagination param. Skip a number of the first results.'),
});
const vendorsGetInput = z.strictObject({
	id: segment.describe('Vendor id to get'),
});
const vendorsCreateInput = z.strictObject({
	body: z.strictObject({
		company: z.string().describe('The company name'),
		firstName: z.string().describe('The first name'),
		lastName: z.string().describe('The last name'),
		phone: z.array(z.string()).optional().describe('The phone numbers'),
		email: z.array(z.string()).describe('The email addresses'),
		address: z.string().optional().describe('The address'),
		notes: z.string().optional().describe('The notes'),
		code: z.string().optional().describe('Tax vendor code.'),
	}),
});
const vendorsCreateWithPayoutInput = z.strictObject({
	body: z.strictObject({
		company: z.string().describe('The company name'),
		firstName: z.string().describe('The first name'),
		lastName: z.string().describe('The last name'),
		phone: z.array(z.string()).optional().describe('The phone numbers'),
		email: z.array(z.string()).describe('The email addresses'),
		address: z.string().optional().describe('The address'),
		notes: z.string().optional().describe('The notes'),
		code: z.string().optional().describe('Tax vendor code.'),
		payoutMethod: z
			.strictObject({
				type: z.string(),
				accountHolderName: z.string(),
				accountHolderType: z.string(),
				bankName: z.string(),
				accountNumber: z.string(),
				routingNumber: z.string().optional(),
				accountType: z.string(),
				abaRoutingNumber: z.string().optional(),
				bsbCode: z.string().optional(),
				businessAddress: inBusinessAddres.optional(),
				sortCode: z.string().optional(),
			})
			.optional()
			.describe('The vendor payout method'),
	}),
});
const vendorsUpdateInput = z.strictObject({
	id: segment.describe('Vendor id to update'),
	body: z.strictObject({
		company: z.string().optional().describe('The company name'),
		firstName: z.string().optional().describe('The first name'),
		lastName: z.string().optional().describe('The last name'),
		phone: z.array(z.string()).optional().describe('The phone numbers'),
		email: z.array(z.string()).optional().describe('The email addresses'),
		address: z.string().optional().describe('The address'),
		notes: z.string().optional().describe('The notes'),
	}),
});
const vendorsUpdatePayoutInput = z.strictObject({
	id: segment.describe('Vendor id to update'),
	body: z.strictObject({
		company: z.string().optional().describe('The company name'),
		firstName: z.string().optional().describe('The first name'),
		lastName: z.string().optional().describe('The last name'),
		phone: z.array(z.string()).optional().describe('The phone numbers'),
		email: z.array(z.string()).optional().describe('The email addresses'),
		address: z.string().optional().describe('The address'),
		notes: z.string().optional().describe('The notes'),
		payoutMethod: z
			.strictObject({
				type: z.string(),
				accountHolderName: z.string(),
				accountHolderType: z.string(),
				bankName: z.string(),
				accountNumber: z.string(),
				routingNumber: z.string().optional(),
				accountType: z.string(),
				abaRoutingNumber: z.string().optional(),
				bsbCode: z.string().optional(),
				businessAddress: inBusinessAddres.optional(),
				sortCode: z.string().optional(),
			})
			.optional()
			.describe('The vendor payout method'),
	}),
});
const virtualToursGetInput = z.strictObject({
	propertyId: segment.describe('The ID of the property'),
});
const virtualToursCreateInput = z.strictObject({
	propertyId: segment.describe('The ID of the property'),
	body: z.strictObject({
		url: z
			.string()
			.regex(/^https:\/\/\S+$/)
			.describe(
				'The link, starting with https://. Use virtualTours.delete to remove it.',
			),
	}),
});
const virtualToursUpdateInput = z.strictObject({
	propertyId: segment.describe('The ID of the property'),
	body: z.strictObject({
		url: z
			.string()
			.regex(/^https:\/\/\S+$/)
			.describe(
				'The link, starting with https://. Use virtualTours.delete to remove it.',
			),
	}),
});
const virtualToursDeleteInput = z.strictObject({
	propertyId: segment.describe('The ID of the property'),
});
const accountingListCategoriesInput = z.strictObject({
	q: z
		.string()
		.optional()
		.describe(
			'Text to search for in the category name. Matches any part of the name, ignoring case, e.g. `office`.',
		),
	skip: z.number().int().min(0).optional().describe('Pagination skip value'),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('20 if you leave it out, 100 at most.'),
});
const accountingListDisbursementsInput = z.strictObject({
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('25 if you leave it out, 100 at most.'),
	skip: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of disbursements to skip'),
	payoutDateFrom: day
		.optional()
		.describe('Inclusive payout date lower bound (`yyyy-MM-dd`)'),
	payoutDateTo: day
		.optional()
		.describe('Inclusive payout date upper bound (`yyyy-MM-dd`)'),
	createdAtFrom: moment
		.optional()
		.describe('Inclusive creation timestamp lower bound (ISO-8601)'),
	createdAtTo: moment
		.optional()
		.describe('Inclusive creation timestamp upper bound (ISO-8601)'),
	payoutStatus: z
		.array(
			z.enum([
				'CREATED',
				'CANCELED',
				'CANCELLING',
				'RECEIVED',
				'PROCESSING',
				'FAILED',
				'INSUFFICIENT_FUNDS',
				'INVALID',
				'VOID_FAILED',
				'READY_TO_PRINT',
				'CHECK_PRINTED',
				'ON_HOLD',
			]),
		)
		.optional()
		.describe(
			'Payout status. Values: - `CREATED` — Created (not yet paid; also matches rows with a null payout status) - `PROCESSING` — Processing (creation/paying pipeline in progress) - `RECEIVED` — Received (payout completed / funds received) - `CANCELED` — Canceled - `CANCELLING` — Cancelling in progress - `FAILED` — Failed - `INSUFFICIENT_FUNDS` — Failed due to insufficient funds - `INVALID` — Failed / invalid payout - `VOID_FAILED` — Void attempt failed - `READY_TO_PRINT` — Ready to print (check) - `CHECK_PRINTED` — Check printed - `ON_HOLD` — On hold.',
		),
	payoutMethod: z
		.array(
			z.enum([
				'Check',
				'ECheck',
				'Cash',
				'BankTransfer',
				'SEAMLESSCHEX',
				'NACHA',
				'ABA',
				'PrintCheck',
				'ACH',
			]),
		)
		.optional()
		.describe(
			'Payout method. Repeat the parameter or provide comma-separated values.',
		),
	entityName: z
		.string()
		.optional()
		.describe(
			'Payee name to search for. Matches any part of the name, ignoring case, e.g. `smith`.',
		),
	referenceNumber: z
		.string()
		.optional()
		.describe('Exact reference number filter'),
	sort: z
		.enum([
			'payoutDate',
			'-payoutDate',
			'createdAt',
			'-createdAt',
			'payoutStatus',
			'-payoutStatus',
			'checkNumber',
			'-checkNumber',
		])
		.optional()
		.describe('Prefix the field with - for descending order'),
});
const accountingGetDisbursementInput = z.strictObject({
	disbursementId: segment.describe(
		'ID of the disbursement, e.g. `3fa85f64-5717-4562-b3fc-2c963f66afa6`.',
	),
});
const accountingSearchJournalEntriesInput = z.strictObject({
	transactionDate: z
		.strictObject({
			operator: z
				.enum([
					'@in_future',
					'@in_past',
					'@in_next_days',
					'@is_after_days',
					'@in_past_days',
					'@is_before_days',
					'@on',
					'@between',
					'@gt',
					'@gte',
					'@lt',
					'@lte',
					'@today',
				])
				.describe('Comparison operator'),
			value: z
				.union([z.string(), z.boolean(), z.number(), z.array(z.string())])
				.describe(
					'List of available date operators: - `@in_future` - boolean value (only `true`), Example: `{ "operator": "@in_future", "value": true }` - `@in_past` - boolean value (only `true`), Example: `{ "operator": "@in_past", "value": true }` - `@in_next_days` - number of days, Example: `{ "operator": "@in_next_days", "value": 2 }` - `@is_after_days` - number of days, Example: `{ "operator": "@is_after_days", "value": 2 }` - `@in_past_days` - number of days, Example: `{ "operator": "@in_past_days", "value": 2 }` - `@is_before_days` - number of days, Example: `{ "operator": "@is_before_days", "value": 2 }` - `@on` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@on", "value": "2022-07-03T12:00:00+03:00" }` - `@between` - array of two date strings, Example: `{ "operator": "@between", "value": ["2022-07-03T12:00:00+03:00", "2022-07-08T12:00:00+03:00"] }` - `@gt` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@gt", "value": "2022-07-03T12:00:00+03:00" }` - `@gte` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@gte", "value": "2022-07-03T12:00:00+03:00" }` - `@lt` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@lt", "value": "2022-07-03T12:00:00+03:00" }` - `@lte` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@lte", "value": "2022-07-03T12:00:00+03:00" }` - `@today` - boolean value (only `true`), Example: `{ "operator": "@today", "value": true }`',
				),
		})
		.describe(
			'Transaction-date filter as a URL-encoded JSON object with `operator` and `value`. The examples show a date (`@on`), a number of days (`@in_past_days`), and `true` (`@in_future`).',
		),
	name: z
		.string()
		.optional()
		.describe(
			'Filter list by journal entries name, it will search by matching strings from filter input',
		),
	description: z
		.string()
		.optional()
		.describe(
			'Filter list by journal entries description, it will search by matching strings from filter input',
		),
	reservationConfirmationCodes: z
		.array(z.string())
		.optional()
		.describe('Filter by reservation confirmation codes'),
	ledger: z
		.array(z.enum(['AD', 'AP', 'C', 'O', 'POA', 'DO', 'WC']))
		.optional()
		.describe(
			'Filter by ledger type. Available ledgers: - AD (Advanced deposit) - AP (Accounts payable) - C (Cash) - O (Owners) - WC (Working capital) - POA (deprecated) - DO (deprecated)',
		),
	guests: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected guests ID'),
	vendors: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected vendors ID'),
	owners: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected owners ID'),
	listings: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected listings ID'),
	chargeCode: z
		.array(
			z.enum([
				'AF',
				'AFO',
				'CF',
				'PCM',
				'CM',
				'LT',
				'CT',
				'TT',
				'GST',
				'LGT',
				'OT',
				'VAT',
				'VATOC',
				'VATOCA',
				'VATPE',
				'TAX',
				'AFE',
				'CCP',
				'PR',
				'RF',
				'CHB',
				'CHBRV',
				'CMS',
				'OC',
				'PFO',
				'OCR',
				'ODB',
				'PO',
				'PV',
				'FT',
				'PE',
				'PI',
				'CFE',
				'EXNRI',
				'CCNRI',
				'ST',
				'COT',
				'OCT',
				'TOT',
				'HSHAT',
				'HST',
				'MAT',
				'TRT',
				'PP',
				'RCA',
				'WOCAP',
				'OCWC',
				'TAF',
				'GPC',
				'RR',
				'SDC',
				'SDCP',
				'AFD',
				'AFA',
				'LOSD',
				'GCD',
				'AFWD',
				'AFMD',
				'EPF',
				'MAR',
				'MARF',
				'MARD',
				'CO',
				'PRO',
				'ARC',
				'JE',
			]),
		)
		.optional()
		.describe('Show journal entries for selected transaction codes'),
	triggers: z
		.array(
			z.enum([
				'MANUAL',
				'PAYMENT',
				'PERIODIC',
				'RESERVATION_CREATED',
				'RESERVATION_UPDATED',
				'RESERVATION_CANCELLED',
				'DISBURSEMENT',
				'RECONCILIATION_CASH_ADJUSTMENT',
				'COMMISSION_ADJUSTMENT',
				'OPENAPI',
				'EXPENSES_CSV_IMPORT',
				'BULK_UPLOADS',
			]),
		)
		.optional()
		.describe(
			'Show journal entries for selected triggers. Available triggers: - PAYMENT - MANUAL - PERIODIC - RESERVATION_CANCELLED - RESERVATION_CREATED - RESERVATION_UPDATED - DISBURSEMENT - RECONCILIATION_CASH_ADJUSTMENT - COMMISSION_ADJUSTMENT - OPENAPI - EXPENSES_CSV_IMPORT - BULK_UPLOADS',
		),
	skip: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Pagination skip value. Defaults to `0`.'),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('100 if you leave it out, 100 at most.'),
	sortByDate: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe(
			'Sort order by journal entry date: ASC for oldest first, DESC for newest first. Defaults to DESC.',
		),
});
const accountingSearchAllJournalEntriesInput = z.strictObject({
	transactionDate: z
		.strictObject({
			operator: z
				.enum([
					'@in_future',
					'@in_past',
					'@in_next_days',
					'@is_after_days',
					'@in_past_days',
					'@is_before_days',
					'@on',
					'@between',
					'@gt',
					'@gte',
					'@lt',
					'@lte',
					'@today',
				])
				.describe('Comparison operator'),
			value: z
				.union([z.string(), z.boolean(), z.number(), z.array(z.string())])
				.describe(
					'List of available date operators: - `@in_future` - boolean value (only `true`), Example: `{ "operator": "@in_future", "value": true }` - `@in_past` - boolean value (only `true`), Example: `{ "operator": "@in_past", "value": true }` - `@in_next_days` - number of days, Example: `{ "operator": "@in_next_days", "value": 2 }` - `@is_after_days` - number of days, Example: `{ "operator": "@is_after_days", "value": 2 }` - `@in_past_days` - number of days, Example: `{ "operator": "@in_past_days", "value": 2 }` - `@is_before_days` - number of days, Example: `{ "operator": "@is_before_days", "value": 2 }` - `@on` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@on", "value": "2022-07-03T12:00:00+03:00" }` - `@between` - array of two date strings, Example: `{ "operator": "@between", "value": ["2022-07-03T12:00:00+03:00", "2022-07-08T12:00:00+03:00"] }` - `@gt` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@gt", "value": "2022-07-03T12:00:00+03:00" }` - `@gte` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@gte", "value": "2022-07-03T12:00:00+03:00" }` - `@lt` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@lt", "value": "2022-07-03T12:00:00+03:00" }` - `@lte` - date string (`yyyy-MM-dd` or ISO-8601), Example: `{ "operator": "@lte", "value": "2022-07-03T12:00:00+03:00" }` - `@today` - boolean value (only `true`), Example: `{ "operator": "@today", "value": true }`',
				),
		})
		.describe(
			'Transaction-date filter as a URL-encoded JSON object with `operator` and `value`. The examples show a date (`@on`), a number of days (`@in_past_days`), and `true` (`@in_future`).',
		),
	name: z
		.string()
		.optional()
		.describe(
			'Filter list by journal entries name, it will search by matching strings from filter input',
		),
	description: z
		.string()
		.optional()
		.describe(
			'Filter list by journal entries description, it will search by matching strings from filter input',
		),
	reservationConfirmationCodes: z
		.array(z.string())
		.optional()
		.describe('Filter by reservation confirmation codes'),
	ledger: z
		.array(z.enum(['AD', 'AP', 'C', 'O', 'POA', 'DO', 'WC']))
		.optional()
		.describe(
			'Filter by ledger type. Available ledgers: - AD (Advanced deposit) - AP (Accounts payable) - C (Cash) - O (Owners) - WC (Working capital) - POA (deprecated) - DO (deprecated)',
		),
	guests: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected guests ID'),
	vendors: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected vendors ID'),
	owners: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected owners ID'),
	listings: z
		.array(z.string())
		.optional()
		.describe('Show journal entries for selected listings ID'),
	chargeCode: z
		.array(
			z.enum([
				'AF',
				'AFO',
				'CF',
				'PCM',
				'CM',
				'LT',
				'CT',
				'TT',
				'GST',
				'LGT',
				'OT',
				'VAT',
				'VATOC',
				'VATOCA',
				'VATPE',
				'TAX',
				'AFE',
				'CCP',
				'PR',
				'RF',
				'CHB',
				'CHBRV',
				'CMS',
				'OC',
				'PFO',
				'OCR',
				'ODB',
				'PO',
				'PV',
				'FT',
				'PE',
				'PI',
				'CFE',
				'EXNRI',
				'CCNRI',
				'ST',
				'COT',
				'OCT',
				'TOT',
				'HSHAT',
				'HST',
				'MAT',
				'TRT',
				'PP',
				'RCA',
				'WOCAP',
				'OCWC',
				'TAF',
				'GPC',
				'RR',
				'SDC',
				'SDCP',
				'AFD',
				'AFA',
				'LOSD',
				'GCD',
				'AFWD',
				'AFMD',
				'EPF',
				'MAR',
				'MARF',
				'MARD',
				'CO',
				'PRO',
				'ARC',
				'JE',
			]),
		)
		.optional()
		.describe('Show journal entries for selected transaction codes'),
	triggers: z
		.array(
			z.enum([
				'MANUAL',
				'PAYMENT',
				'PERIODIC',
				'RESERVATION_CREATED',
				'RESERVATION_UPDATED',
				'RESERVATION_CANCELLED',
				'DISBURSEMENT',
				'RECONCILIATION_CASH_ADJUSTMENT',
				'COMMISSION_ADJUSTMENT',
				'OPENAPI',
				'EXPENSES_CSV_IMPORT',
				'BULK_UPLOADS',
			]),
		)
		.optional()
		.describe(
			'Show journal entries for selected triggers. Available triggers: - PAYMENT - MANUAL - PERIODIC - RESERVATION_CANCELLED - RESERVATION_CREATED - RESERVATION_UPDATED - DISBURSEMENT - RECONCILIATION_CASH_ADJUSTMENT - COMMISSION_ADJUSTMENT - OPENAPI - EXPENSES_CSV_IMPORT - BULK_UPLOADS',
		),
	skip: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Pagination skip value. Defaults to `0`.'),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('100 if you leave it out, 100 at most.'),
	sortByDate: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe(
			'Sort order by journal entry date: ASC for oldest first, DESC for newest first. Defaults to DESC.',
		),
	recognized: z
		.string()
		.optional()
		.describe(
			'Filter by recognition status of the transaction. Accepts `true` or `false` (case-insensitive); any other value is treated as `false`.',
		),
});
const accountingCreateOwnerChargeInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Charge name. Max length is 255 characters'),
		category: z
			.enum([
				'advertising',
				'cleaning',
				'damage_waiver',
				'electricity',
				'furniture_appliances',
				'gas',
				'internet',
				'lock_automation',
				'management',
				'mortgage',
				'pest_control',
				'pool_cleaning',
				'property_taxes',
				'repairs_maintenance',
				'supplies_purchases',
				'other_misc',
				'taxes_paid',
				'telephone',
				'television',
				'trash',
				'water_septic',
				'guest_cleaning',
				'owner_cleaning',
				'channel_commission',
				'payment_charge',
				'pet_fee',
				'startup_fee',
				'fotoshoot',
				'vat',
				'gst',
				'insurance',
				'monitoring_surveillance',
				'garden_maintenance',
				'jacuzzi_maintenance',
				'sauna_maintenance',
				'photoshoot',
				'bank_fees',
				'sta_licensing',
				'security',
				'laundry',
				'listing_fee',
				'gardening',
				'guest_compensation',
				'home_improvement',
				'other_expenses',
				'other_income',
				'other_services_ops_assistants',
				'painting',
				'plumbing',
				'refund',
				'refund_security_deposit',
				'rubbish_removal_service',
				'set_up_fee',
				'strata_rates',
				'security_deposit',
			])
			.optional()
			.describe('Charge category'),
		categoryId: identifier
			.optional()
			.describe(
				'You can get your Category ID [here](/reference/categoriescontroller_getcategories)',
			),
		description: z
			.string()
			.describe('Charge description. Max length is 255 characters'),
		amount: z.number().describe('Charge amount, account currency will be used'),
		recognitionDate: day.describe(
			'Charge recognition date in the account timezone. ISO 8601 Date format (year-month-day)',
		),
		ownerId: identifier.describe(
			'You can get your owner ID [here](/reference/get_owners)',
		),
		listingId: identifier
			.optional()
			.describe('You can get your listing ID [here](/reference/get_listings)'),
		revenueShare: z
			.strictObject({
				shareSplit: z
					.number()
					.describe(
						'A share split is a floating point number that represents the percentage. For example, - `0.5` means that the share is 50% between PMC and Vendor - `0.1` means that the share is 10% Vendor and 90% PMC - `0` means that the revenue goes 100% PMC',
					),
				vendorId: identifier.describe(
					'You can get your vendor ID [here](/reference/vendorscontroller_getall)',
				),
			})
			.optional()
			.describe(
				'If revenue share is not defined, the default split will be 100% attributed to the PMC',
			),
		vatOCConfig: z
			.strictObject({
				name: z.string().describe('VAT name'),
				description: z.string().describe('VAT description'),
				percent: z.number().describe('VAT percentage. Example: 0.01 is 1%'),
				categoryCode: z
					.enum(['vat', 'gst'])
					.optional()
					.describe(
						'Left out, it becomes "vat". VAT category type. Ignored when `categoryId` is provided',
					),
				categoryId: identifier
					.optional()
					.describe(
						'VAT category ID. Takes precedence over `categoryCode`, which is ignored when this is provided',
					),
				categoryName: z
					.string()
					.optional()
					.describe('VAT category display name.'),
			})
			.optional()
			.describe('Charge VAT configuration'),
		referenceId: identifier
			.optional()
			.describe(
				'A unique identifier that serves as a reference to an external object. This ID can be used to link the current resource to a related entity in another system',
			),
		attachments: z
			.array(
				z.strictObject({
					url: z
						.string()
						.describe(
							'URL to CDN where attachment is stored. Max length is 2048 characters',
						),
					urlThumbnail: z
						.string()
						.describe(
							'URL to CDN where attachment thumbnail is stored. Max length is 2048 characters',
						),
					extension: z
						.string()
						.describe('Attachment file extension. Max length is 10 characters'),
					fileName: z
						.string()
						.describe('Attachment file name. Max length is 255 characters'),
				}),
			)
			.optional()
			.describe('Add attachments to charge'),
	}),
});
const accountingCreateOwnerChargeForListingInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Charge name. Max length is 255 characters'),
		category: z
			.enum([
				'advertising',
				'cleaning',
				'damage_waiver',
				'electricity',
				'furniture_appliances',
				'gas',
				'internet',
				'lock_automation',
				'management',
				'mortgage',
				'pest_control',
				'pool_cleaning',
				'property_taxes',
				'repairs_maintenance',
				'supplies_purchases',
				'other_misc',
				'taxes_paid',
				'telephone',
				'television',
				'trash',
				'water_septic',
				'guest_cleaning',
				'owner_cleaning',
				'channel_commission',
				'payment_charge',
				'pet_fee',
				'startup_fee',
				'fotoshoot',
				'vat',
				'gst',
				'insurance',
				'monitoring_surveillance',
				'garden_maintenance',
				'jacuzzi_maintenance',
				'sauna_maintenance',
				'photoshoot',
				'bank_fees',
				'sta_licensing',
				'security',
				'laundry',
				'listing_fee',
				'gardening',
				'guest_compensation',
				'home_improvement',
				'other_expenses',
				'other_income',
				'other_services_ops_assistants',
				'painting',
				'plumbing',
				'refund',
				'refund_security_deposit',
				'rubbish_removal_service',
				'set_up_fee',
				'strata_rates',
				'security_deposit',
			])
			.optional()
			.describe('Charge category'),
		categoryId: identifier
			.optional()
			.describe(
				'You can get your Category ID [here](/reference/categoriescontroller_getcategories)',
			),
		description: z
			.string()
			.describe('Charge description. Max length is 255 characters'),
		amount: z.number().describe('Charge amount, account currency will be used'),
		recognitionDate: day.describe(
			'Charge recognition date in the account timezone. ISO 8601 Date format (year-month-day)',
		),
		ownerId: identifier
			.optional()
			.describe('Without it, every owner of the listing is charged.'),
		listingId: identifier.describe(
			'You can get your listing ID [here](/reference/get_listings)',
		),
		revenueShare: z
			.strictObject({
				shareSplit: z
					.number()
					.describe(
						'A share split is a floating point number that represents the percentage. For example, - `0.5` means that the share is 50% between PMC and Vendor - `0.1` means that the share is 10% Vendor and 90% PMC - `0` means that the revenue goes 100% PMC',
					),
				vendorId: identifier.describe(
					'You can get your vendor ID [here](/reference/vendorscontroller_getall)',
				),
			})
			.optional()
			.describe(
				'If revenue share is not defined, the default split will be 100% attributed to the PMC',
			),
		vatOCConfig: z
			.strictObject({
				name: z.string().describe('VAT name'),
				description: z.string().describe('VAT description'),
				percent: z.number().describe('VAT percentage. Example: 0.01 is 1%'),
				categoryCode: z
					.enum(['vat', 'gst'])
					.optional()
					.describe(
						'Left out, it becomes "vat". VAT category type. Ignored when `categoryId` is provided',
					),
				categoryId: identifier
					.optional()
					.describe(
						'VAT category ID. Takes precedence over `categoryCode`, which is ignored when this is provided',
					),
				categoryName: z
					.string()
					.optional()
					.describe('VAT category display name.'),
			})
			.optional()
			.describe('Charge VAT configuration'),
		referenceId: identifier
			.optional()
			.describe(
				'A unique identifier that serves as a reference to an external object. This ID can be used to link the current resource to a related entity in another system',
			),
		attachments: z
			.array(
				z.strictObject({
					url: z
						.string()
						.describe(
							'URL to CDN where attachment is stored. Max length is 2048 characters',
						),
					urlThumbnail: z
						.string()
						.describe(
							'URL to CDN where attachment thumbnail is stored. Max length is 2048 characters',
						),
					extension: z
						.string()
						.describe('Attachment file extension. Max length is 10 characters'),
					fileName: z
						.string()
						.describe('Attachment file name. Max length is 255 characters'),
				}),
			)
			.optional()
			.describe('Add attachments to charge'),
	}),
});
const accountingCreateExpenseInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Expense name. Max length is 255 characters'),
		category: z
			.enum([
				'advertising',
				'cleaning',
				'damage_waiver',
				'electricity',
				'furniture_appliances',
				'gas',
				'internet',
				'lock_automation',
				'management',
				'mortgage',
				'pest_control',
				'pool_cleaning',
				'property_taxes',
				'repairs_maintenance',
				'supplies_purchases',
				'other_misc',
				'taxes_paid',
				'telephone',
				'television',
				'trash',
				'water_septic',
				'guest_cleaning',
				'owner_cleaning',
				'channel_commission',
				'payment_charge',
				'pet_fee',
				'startup_fee',
				'fotoshoot',
				'vat',
				'gst',
				'insurance',
				'monitoring_surveillance',
				'garden_maintenance',
				'jacuzzi_maintenance',
				'sauna_maintenance',
				'photoshoot',
				'bank_fees',
				'sta_licensing',
				'security',
				'laundry',
				'listing_fee',
				'gardening',
				'guest_compensation',
				'home_improvement',
				'other_expenses',
				'other_income',
				'other_services_ops_assistants',
				'painting',
				'plumbing',
				'refund',
				'refund_security_deposit',
				'rubbish_removal_service',
				'set_up_fee',
				'strata_rates',
				'security_deposit',
			])
			.optional()
			.describe('Charge category'),
		categoryId: identifier
			.optional()
			.describe(
				'You can get your Category ID [here](/reference/categoriescontroller_getcategories)',
			),
		description: z
			.string()
			.describe('Expense description. Max length is 255 characters'),
		amount: z
			.number()
			.describe('Expense amount, account currency will be used'),
		recognitionDate: day.describe(
			'Expense recognition date in the account timezone. ISO 8601 Date format (year-month-day)',
		),
		vendorId: identifier.describe(
			'You can get your vendor ID [here](/reference/vendorscontroller_getall)',
		),
		referenceId: identifier
			.optional()
			.describe(
				'A unique identifier that serves as a reference to an external object. This ID can be used to link the current resource to a related entity in another system',
			),
		expenseShare: z
			.strictObject({
				shareSplit: z
					.number()
					.describe(
						'A share split is a floating point number that represents the percentage. For example, - `0.5` means that the share is 50% between PMC and Owner. - `0.1` means that the share is 10% Owner and 90% PMC. - `0` means that the charge covered 100% by PMC.',
					),
				ownerId: identifier.describe(
					'You can get your owner ID [here](/reference/get_owners)',
				),
				listingId: identifier
					.optional()
					.describe(
						'You can get your listing ID [here](/reference/get_listings)',
					),
			})
			.optional()
			.describe(
				'Share expense between PMC and Owner, by default 100% is going to PMC',
			),
		attachments: z
			.array(
				z.strictObject({
					url: z
						.string()
						.describe(
							'URL to CDN where attachment is stored. Max length is 2048 characters',
						),
					urlThumbnail: z
						.string()
						.describe(
							'URL to CDN where attachment thumbnail is stored. Max length is 2048 characters',
						),
					extension: z
						.string()
						.describe('Attachment file extension. Max length is 10 characters'),
					fileName: z
						.string()
						.describe('Attachment file name. Max length is 255 characters'),
				}),
			)
			.optional()
			.describe('Add attachments to expense'),
	}),
});
const accountingCreateExpenseForListingInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('Expense name'),
		category: z
			.enum([
				'advertising',
				'cleaning',
				'damage_waiver',
				'electricity',
				'furniture_appliances',
				'gas',
				'internet',
				'lock_automation',
				'management',
				'mortgage',
				'pest_control',
				'pool_cleaning',
				'property_taxes',
				'repairs_maintenance',
				'supplies_purchases',
				'other_misc',
				'taxes_paid',
				'telephone',
				'television',
				'trash',
				'water_septic',
				'guest_cleaning',
				'owner_cleaning',
				'channel_commission',
				'payment_charge',
				'pet_fee',
				'startup_fee',
				'fotoshoot',
				'vat',
				'gst',
				'insurance',
				'monitoring_surveillance',
				'garden_maintenance',
				'jacuzzi_maintenance',
				'sauna_maintenance',
				'photoshoot',
				'bank_fees',
				'sta_licensing',
				'security',
				'laundry',
				'listing_fee',
				'gardening',
				'guest_compensation',
				'home_improvement',
				'other_expenses',
				'other_income',
				'other_services_ops_assistants',
				'painting',
				'plumbing',
				'refund',
				'refund_security_deposit',
				'rubbish_removal_service',
				'set_up_fee',
				'strata_rates',
				'security_deposit',
			])
			.optional()
			.describe('Charge category'),
		categoryId: identifier
			.optional()
			.describe(
				'You can get your Category ID [here](/reference/categoriescontroller_getcategories)',
			),
		description: z
			.string()
			.describe('Expense description. Max length is 255 characters'),
		amount: z
			.number()
			.describe('Expense amount, account currency will be used'),
		recognitionDate: day.describe(
			'Expense recognition date in the account timezone. ISO 8601 Date format (year-month-day)',
		),
		vendorId: identifier.describe(
			'You can get your vendor ID [here](/reference/vendorscontroller_getall)',
		),
		referenceId: identifier
			.optional()
			.describe(
				'A unique identifier that serves as a reference to an external object. This ID can be used to link the current resource to a related entity in another system',
			),
		expenseShare: z
			.strictObject({
				shareSplit: z
					.number()
					.describe(
						'A share split is a floating point number that represents the percentage. For example, - `0.5` means that the share is 50% between PMC and Owner. - `0.1` means that the share is 10% Owner and 90% PMC. - `0` means that the charge covered 100% by PMC.',
					),
				ownerId: identifier
					.optional()
					.describe('You can get your owner ID [here](/reference/get_owners)'),
				listingId: identifier.describe(
					'You can get your listing ID [here](/reference/get_listings)',
				),
			})
			.optional()
			.describe(
				'Attaches the expense to a listing via `listingId` and sets how much of it is charged to the owner(s). Omit to keep the whole expense on the PMC with no listing attached',
			),
		attachments: z
			.array(
				z.strictObject({
					url: z
						.string()
						.describe(
							'URL to CDN where attachment is stored. Max length is 2048 characters',
						),
					urlThumbnail: z
						.string()
						.describe(
							'URL to CDN where attachment thumbnail is stored. Max length is 2048 characters',
						),
					extension: z
						.string()
						.describe('Attachment file extension. Max length is 10 characters'),
					fileName: z
						.string()
						.describe('Attachment file name. Max length is 255 characters'),
				}),
			)
			.optional()
			.describe('Add attachments to expense'),
	}),
});
const businessModelsListLightInput = z.strictObject({
	skip: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Skip number of records. In case nothing provided so nothing will be skipped',
		),
	limit: z
		.number()
		.min(0)
		.optional()
		.describe('Guesty does not say how many it returns when you leave it out.'),
	includeAssignedListings: z
		.boolean()
		.optional()
		.describe(
			'When true, each business model includes assignedListings info (listingId, assignmentType, assignedAt, activationDate). Default false',
		),
});
const businessModelsUpdateCategoryInput = z.strictObject({
	id: segment.describe('Business Model ID to partially update'),
	body: z.strictObject({
		category: z
			.string()
			.nullable()
			.optional()
			.describe('Custom category for organizing business models'),
	}),
});
const businessModelsAssignListingsInput = z.strictObject({
	businessModelId: segment.describe(
		'Business Model ID that provided listings will be assigned to',
	),
	body: z.strictObject({
		fromDate: day
			.optional()
			.describe(
				'Ignored by this endpoint; it has no effect on the assignment.',
			),
		listingIds: z
			.array(z.string())
			.min(1)
			.describe(
				'List of listingIds that should be assigned exactly to 1 owner',
			),
	}),
});
const businessModelsListInput = z.strictObject({
	scope: z
		.enum(['latest'])
		.optional()
		.describe(
			'Only `latest` is supported, which is also the default: one row per business model.',
		),
	status: z
		.enum(['active', 'inactive', 'archived'])
		.optional()
		.describe(
			'Only business models whose latest version has this status, for example `active`.',
		),
	category: z
		.string()
		.optional()
		.describe(
			'Only business models whose latest version has exactly this category, for example `short-term-rental`.',
		),
	search: z
		.string()
		.optional()
		.describe(
			'Only business models whose latest name contains this text (case-insensitive), for example `PMC split`.',
		),
	cursor: z
		.string()
		.optional()
		.describe(
			'Pagination cursor: the `nextCursor` of a previous response, for example `b2c3d4e5-f6a7-8901-bcde-f12345678901`.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('20 if you leave it out, 100 at most.'),
});
const businessModelsGetInput = z.strictObject({
	businessModelId: segment.describe(
		'Id of the business model version (UUID), for example `b2c3d4e5-f6a7-8901-bcde-f12345678901`.',
	),
});
const businessModelsCreateInput = z.strictObject({ body: inBusinessModel });
const businessModelsUpdateInput = z.strictObject({
	businessModelId: segment.describe(
		'Id of any version of the business model (UUID), for example `b2c3d4e5-f6a7-8901-bcde-f12345678901`. The new version follows the latest one.',
	),
	body: inBusinessModel,
});
const businessModelsListVersionsInput = z.strictObject({
	businessModelId: segment.describe(
		'Id of any version of the business model (UUID), for example `b2c3d4e5-f6a7-8901-bcde-f12345678901`.',
	),
	cursor: z
		.string()
		.optional()
		.describe(
			'Pagination cursor: the `nextCursor` of a previous response, for example `b2c3d4e5-f6a7-8901-bcde-f12345678901`.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('20 if you leave it out, 100 at most.'),
	sort: z
		.enum(['-version', 'version'])
		.optional()
		.describe(
			'Sort by version number: `-version` (newest first) or `version` (oldest first). Defaults to `-version`.',
		),
});
const businessModelsListReservationsInput = z.strictObject({
	businessModelId: segment.describe(
		'Id of the business model version (UUID), for example `b2c3d4e5-f6a7-8901-bcde-f12345678901`.',
	),
	cursor: z
		.string()
		.optional()
		.describe(
			'Pagination cursor: the `nextCursor` of a previous response, for example `c3d4e5f6-a7b8-9012-cdef-123456789012`.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('20 if you leave it out, 100 at most.'),
});
const businessModelsGetForReservationInput = z.strictObject({
	reservationId: segment.describe(
		'Guesty reservation id, for example `64b8f0c2e4b0a1d2c3e4f5a6`.',
	),
	include: z
		.enum(['businessModel'])
		.optional()
		.describe(
			'Set to `businessModel` to return the business model version that last processed the reservation.',
		),
});
const businessModelsListPillarsInput = z.strictObject({
	ids: z
		.array(identifier)
		.describe(
			'Pillar ids (UUIDs), comma-separated (`ids=id1,id2`) or repeated (`ids=id1&ids=id2`). At least 1 and at most 50 ids per request.',
		),
});
const businessModelsGetPillarInput = z.strictObject({
	pillarId: segment.describe(
		'Pillar id (UUID), for example `b1111111-1111-4111-8111-111111111111`. Each business model version has its own pillar ids.',
	),
});
const businessModelsUpdatePillarInput = z.strictObject({
	pillarId: segment.describe(
		'Id of the pillar to replace (UUID), for example `b1111111-1111-4111-8111-111111111111`. `pillarType` in the body must match its type.',
	),
	body: inPillar,
});
export const guestyEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'accountCustomFields.list': typeof accountCustomFieldsListInput;
	'accountCustomFields.get': typeof accountCustomFieldsGetInput;
	'accountCustomFields.create': typeof accountCustomFieldsCreateInput;
	'accountCustomFields.replaceAll': typeof accountCustomFieldsReplaceAllInput;
	'accountCustomFields.delete': typeof accountCustomFieldsDeleteInput;
	'integrations.list': typeof integrationsListInput;
	'integrations.get': typeof integrationsGetInput;
	'views.list': typeof viewsListInput;
	'views.get': typeof viewsGetInput;
	'views.create': typeof viewsCreateInput;
	'views.update': typeof viewsUpdateInput;
	'views.updateSharing': typeof viewsUpdateSharingInput;
	'views.delete': typeof viewsDeleteInput;
	'webhooks.list': typeof webhooksListInput;
	'webhooks.get': typeof webhooksGetInput;
	'webhooks.create': typeof webhooksCreateInput;
	'webhooks.update': typeof webhooksUpdateInput;
	'webhooks.delete': typeof webhooksDeleteInput;
	'brands.getByProperty': typeof brandsGetByPropertyInput;
	'additionalFees.listForAccount': typeof additionalFeesListForAccountInput;
	'additionalFees.listForListing': typeof additionalFeesListForListingInput;
	'additionalFees.createForAccount': typeof additionalFeesCreateForAccountInput;
	'additionalFees.createForListing': typeof additionalFeesCreateForListingInput;
	'additionalFees.update': typeof additionalFeesUpdateInput;
	'additionalFees.delete': typeof additionalFeesDeleteInput;
	'additionalFees.quoteAmounts': typeof additionalFeesQuoteAmountsInput;
	'additionalFees.setInquiryUpsells': typeof additionalFeesSetInquiryUpsellsInput;
	'additionalFees.listAssignedListings': typeof additionalFeesListAssignedListingsInput;
	'additionalFees.assignListings': typeof additionalFeesAssignListingsInput;
	'additionalFees.unassignListings': typeof additionalFeesUnassignListingsInput;
	'addresses.get': typeof addressesGetInput;
	'addresses.geocode': typeof addressesGeocodeInput;
	'addresses.update': typeof addressesUpdateInput;
	'addresses.updateComplex': typeof addressesUpdateComplexInput;
	'airbnbResolutions.list': typeof airbnbResolutionsListInput;
	'airbnbExpectations.get': typeof airbnbExpectationsGetInput;
	'airbnbExpectations.replace': typeof airbnbExpectationsReplaceInput;
	'amenities.listSupported': typeof amenitiesListSupportedInput;
	'amenities.listGroups': typeof amenitiesListGroupsInput;
	'amenities.get': typeof amenitiesGetInput;
	'amenities.replace': typeof amenitiesReplaceInput;
	'basicFees.list': typeof basicFeesListInput;
	'basicFees.get': typeof basicFeesGetInput;
	'basicFees.getForChannel': typeof basicFeesGetForChannelInput;
	'basicFees.replace': typeof basicFeesReplaceInput;
	'basicFees.delete': typeof basicFeesDeleteInput;
	'calendar.get': typeof calendarGetInput;
	'calendar.getMinified': typeof calendarGetMinifiedInput;
	'calendar.listForListings': typeof calendarListForListingsInput;
	'calendar.update': typeof calendarUpdateInput;
	'calendar.updateMany': typeof calendarUpdateManyInput;
	'calendar.listBlockLogs': typeof calendarListBlockLogsInput;
	'exportedCalendars.get': typeof exportedCalendarsGetInput;
	'exportedCalendars.getActive': typeof exportedCalendarsGetActiveInput;
	'exportedCalendars.create': typeof exportedCalendarsCreateInput;
	'exportedCalendars.update': typeof exportedCalendarsUpdateInput;
	'exportedCalendars.delete': typeof exportedCalendarsDeleteInput;
	'importedCalendars.list': typeof importedCalendarsListInput;
	'importedCalendars.get': typeof importedCalendarsGetInput;
	'importedCalendars.create': typeof importedCalendarsCreateInput;
	'importedCalendars.update': typeof importedCalendarsUpdateInput;
	'importedCalendars.pause': typeof importedCalendarsPauseInput;
	'importedCalendars.resume': typeof importedCalendarsResumeInput;
	'importedCalendars.delete': typeof importedCalendarsDeleteInput;
	'channelCommissions.listForAccount': typeof channelCommissionsListForAccountInput;
	'channelCommissions.listForListing': typeof channelCommissionsListForListingInput;
	'channelCommissions.listEffective': typeof channelCommissionsListEffectiveInput;
	'channelCommissions.getLevel': typeof channelCommissionsGetLevelInput;
	'channelCommissions.setLevel': typeof channelCommissionsSetLevelInput;
	'channelCommissions.create': typeof channelCommissionsCreateInput;
	'channelCommissions.update': typeof channelCommissionsUpdateInput;
	'channelCommissions.delete': typeof channelCommissionsDeleteInput;
	'channelCommissions.replaceForAccount': typeof channelCommissionsReplaceForAccountInput;
	'channelCommissions.replaceForListing': typeof channelCommissionsReplaceForListingInput;
	'channelCommissions.setForReservation': typeof channelCommissionsSetForReservationInput;
	'complexes.list': typeof complexesListInput;
	'complexes.get': typeof complexesGetInput;
	'complexes.create': typeof complexesCreateInput;
	'complexes.update': typeof complexesUpdateInput;
	'complexes.assignProperties': typeof complexesAssignPropertiesInput;
	'complexes.unassignProperties': typeof complexesUnassignPropertiesInput;
	'complexes.delete': typeof complexesDeleteInput;
	'contacts.list': typeof contactsListInput;
	'contacts.get': typeof contactsGetInput;
	'contacts.create': typeof contactsCreateInput;
	'contacts.update': typeof contactsUpdateInput;
	'contacts.delete': typeof contactsDeleteInput;
	'conversations.list': typeof conversationsListInput;
	'conversations.get': typeof conversationsGetInput;
	'conversations.listPosts': typeof conversationsListPostsInput;
	'conversations.addPost': typeof conversationsAddPostInput;
	'conversations.sendMessage': typeof conversationsSendMessageInput;
	'descriptionSets.list': typeof descriptionSetsListInput;
	'descriptionSets.create': typeof descriptionSetsCreateInput;
	'descriptionSets.update': typeof descriptionSetsUpdateInput;
	'descriptionSets.delete': typeof descriptionSetsDeleteInput;
	'descriptions.listChannels': typeof descriptionsListChannelsInput;
	'descriptions.listLanguages': typeof descriptionsListLanguagesInput;
	'descriptions.listListingLanguages': typeof descriptionsListListingLanguagesInput;
	'descriptions.setListingLanguages': typeof descriptionsSetListingLanguagesInput;
	'descriptions.get': typeof descriptionsGetInput;
	'descriptions.getForChannel': typeof descriptionsGetForChannelInput;
	'descriptions.getForSet': typeof descriptionsGetForSetInput;
	'descriptions.update': typeof descriptionsUpdateInput;
	'expenses.list': typeof expensesListInput;
	'expenses.get': typeof expensesGetInput;
	'expenses.create': typeof expensesCreateInput;
	'expenses.cancel': typeof expensesCancelInput;
	'expenses.addAttachments': typeof expensesAddAttachmentsInput;
	'expenses.deleteAttachment': typeof expensesDeleteAttachmentInput;
	'expenseRules.list': typeof expenseRulesListInput;
	'expenseRules.get': typeof expenseRulesGetInput;
	'expenseRules.create': typeof expenseRulesCreateInput;
	'externalLinks.list': typeof externalLinksListInput;
	'externalLinks.create': typeof externalLinksCreateInput;
	'externalLinks.update': typeof externalLinksUpdateInput;
	'externalLinks.reorder': typeof externalLinksReorderInput;
	'externalLinks.delete': typeof externalLinksDeleteInput;
	'financials.get': typeof financialsGetInput;
	'financials.update': typeof financialsUpdateInput;
	'groups.list': typeof groupsListInput;
	'groups.get': typeof groupsGetInput;
	'groups.create': typeof groupsCreateInput;
	'groups.update': typeof groupsUpdateInput;
	'groups.delete': typeof groupsDeleteInput;
	'groupReservations.get': typeof groupReservationsGetInput;
	'groupReservations.create': typeof groupReservationsCreateInput;
	'guestApp.getCheckInSummary': typeof guestAppGetCheckInSummaryInput;
	'guestFolio.getOverview': typeof guestFolioGetOverviewInput;
	'guestFolio.listInvoiceItems': typeof guestFolioListInvoiceItemsInput;
	'guestFolio.listSettingsSnapshots': typeof guestFolioListSettingsSnapshotsInput;
	'guestFolio.createInvoiceItem': typeof guestFolioCreateInvoiceItemInput;
	'guests.list': typeof guestsListInput;
	'guests.get': typeof guestsGetInput;
	'guests.create': typeof guestsCreateInput;
	'guests.update': typeof guestsUpdateInput;
	'guestCodes.get': typeof guestCodesGetInput;
	'houseRules.list': typeof houseRulesListInput;
	'houseRules.get': typeof houseRulesGetInput;
	'houseRules.update': typeof houseRulesUpdateInput;
	'houseRules.updateMany': typeof houseRulesUpdateManyInput;
	'listings.list': typeof listingsListInput;
	'listings.get': typeof listingsGetInput;
	'listings.create': typeof listingsCreateInput;
	'listings.updateDetails': typeof listingsUpdateDetailsInput;
	'listings.update': typeof listingsUpdateInput;
	'listings.delete': typeof listingsDeleteInput;
	'listings.updateAvailabilitySettings': typeof listingsUpdateAvailabilitySettingsInput;
	'listings.listCities': typeof listingsListCitiesInput;
	'listings.listTags': typeof listingsListTagsInput;
	'listings.exportCsv': typeof listingsExportCsvInput;
	'listings.emailReport': typeof listingsEmailReportInput;
	'listingCustomFields.list': typeof listingCustomFieldsListInput;
	'listingCustomFields.get': typeof listingCustomFieldsGetInput;
	'listingCustomFields.update': typeof listingCustomFieldsUpdateInput;
	'listingCustomFields.updateWithSubUnits': typeof listingCustomFieldsUpdateWithSubUnitsInput;
	'listingCustomFields.delete': typeof listingCustomFieldsDeleteInput;
	'listingLogs.list': typeof listingLogsListInput;
	'ownerDocuments.list': typeof ownerDocumentsListInput;
	'ownerDocuments.get': typeof ownerDocumentsGetInput;
	'ownerDocuments.updateDetails': typeof ownerDocumentsUpdateDetailsInput;
	'ownerDocuments.setSharing': typeof ownerDocumentsSetSharingInput;
	'ownerDocuments.delete': typeof ownerDocumentsDeleteInput;
	'ownerReservations.createConfirmed': typeof ownerReservationsCreateConfirmedInput;
	'ownerStatements.list': typeof ownerStatementsListInput;
	'owners.list': typeof ownersListInput;
	'owners.get': typeof ownersGetInput;
	'owners.create': typeof ownersCreateInput;
	'owners.createMany': typeof ownersCreateManyInput;
	'owners.update': typeof ownersUpdateInput;
	'owners.updateNotes': typeof ownersUpdateNotesInput;
	'owners.delete': typeof ownersDeleteInput;
	'owners.createGuest': typeof ownersCreateGuestInput;
	'ownerships.getForListing': typeof ownershipsGetForListingInput;
	'ownerships.getForOwner': typeof ownershipsGetForOwnerInput;
	'ownerships.replaceForListing': typeof ownershipsReplaceForListingInput;
	'ownerCapital.get': typeof ownerCapitalGetInput;
	'ownerCapital.set': typeof ownerCapitalSetInput;
	'ownerPayouts.get': typeof ownerPayoutsGetInput;
	'ownerPayouts.create': typeof ownerPayoutsCreateInput;
	'ownerPayouts.update': typeof ownerPayoutsUpdateInput;
	'ownerPayouts.createMany': typeof ownerPayoutsCreateManyInput;
	'paymentMethods.list': typeof paymentMethodsListInput;
	'paymentMethods.get': typeof paymentMethodsGetInput;
	'paymentMethods.create': typeof paymentMethodsCreateInput;
	'paymentProviders.getDefault': typeof paymentProvidersGetDefaultInput;
	'paymentProviders.get': typeof paymentProvidersGetInput;
	'paymentProviders.getForListing': typeof paymentProvidersGetForListingInput;
	'paymentProviders.getStats': typeof paymentProvidersGetStatsInput;
	'paymentProviders.getSummary': typeof paymentProvidersGetSummaryInput;
	'paymentProviders.assignListings': typeof paymentProvidersAssignListingsInput;
	'payments.list': typeof paymentsListInput;
	'payments.get': typeof paymentsGetInput;
	'payments.create': typeof paymentsCreateInput;
	'payments.update': typeof paymentsUpdateInput;
	'payments.charge': typeof paymentsChargeInput;
	'payments.capture': typeof paymentsCaptureInput;
	'payments.cancel': typeof paymentsCancelInput;
	'payments.refund': typeof paymentsRefundInput;
	'payments.recordChargeback': typeof paymentsRecordChargebackInput;
	'recordedPayments.create': typeof recordedPaymentsCreateInput;
	'recordedPayments.update': typeof recordedPaymentsUpdateInput;
	'recordedPayments.createRefund': typeof recordedPaymentsCreateRefundInput;
	'recordedPayments.updateRefund': typeof recordedPaymentsUpdateRefundInput;
	'paymentReports.listTransactions': typeof paymentReportsListTransactionsInput;
	'paymentReports.listPayouts': typeof paymentReportsListPayoutsInput;
	'photos.list': typeof photosListInput;
	'photos.addByUrl': typeof photosAddByUrlInput;
	'photos.updateCaption': typeof photosUpdateCaptionInput;
	'photos.replace': typeof photosReplaceInput;
	'photos.reorder': typeof photosReorderInput;
	'photos.delete': typeof photosDeleteInput;
	'priceAdjustments.list': typeof priceAdjustmentsListInput;
	'priceAdjustments.listAdjustableItems': typeof priceAdjustmentsListAdjustableItemsInput;
	'priceAdjustments.create': typeof priceAdjustmentsCreateInput;
	'priceOptimizer.setBasePrice': typeof priceOptimizerSetBasePriceInput;
	'promotions.list': typeof promotionsListInput;
	'promotions.listListings': typeof promotionsListListingsInput;
	'promotions.assignListings': typeof promotionsAssignListingsInput;
	'promotions.unassignListings': typeof promotionsUnassignListingsInput;
	'quotes.get': typeof quotesGetInput;
	'quotes.create': typeof quotesCreateInput;
	'quotes.createMany': typeof quotesCreateManyInput;
	'quotes.applyCoupons': typeof quotesApplyCouponsInput;
	'ratePlans.list': typeof ratePlansListInput;
	'ratePlans.get': typeof ratePlansGetInput;
	'ratePlans.listForListing': typeof ratePlansListForListingInput;
	'ratePlans.create': typeof ratePlansCreateInput;
	'ratePlans.update': typeof ratePlansUpdateInput;
	'ratePlans.delete': typeof ratePlansDeleteInput;
	'ratePlans.assignListings': typeof ratePlansAssignListingsInput;
	'ratePlans.unassignListings': typeof ratePlansUnassignListingsInput;
	'ratePlans.getCalendar': typeof ratePlansGetCalendarInput;
	'ratePlans.updateCalendar': typeof ratePlansUpdateCalendarInput;
	'rateStrategies.list': typeof rateStrategiesListInput;
	'rateStrategies.getForListing': typeof rateStrategiesGetForListingInput;
	'reservations.search': typeof reservationsSearchInput;
	'reservations.get': typeof reservationsGetInput;
	'reservations.create': typeof reservationsCreateInput;
	'reservations.createFromQuote': typeof reservationsCreateFromQuoteInput;
	'reservations.updateStatus': typeof reservationsUpdateStatusInput;
	'reservations.updateDates': typeof reservationsUpdateDatesInput;
	'reservations.updateGuestCount': typeof reservationsUpdateGuestCountInput;
	'reservations.relocate': typeof reservationsRelocateInput;
	'reservations.createMidStay': typeof reservationsCreateMidStayInput;
	'reservations.updateSource': typeof reservationsUpdateSourceInput;
	'reservations.updateGuestStay': typeof reservationsUpdateGuestStayInput;
	'reservations.updateNotes': typeof reservationsUpdateNotesInput;
	'reservations.updateTravelInformation': typeof reservationsUpdateTravelInformationInput;
	'reservations.updateBookingDate': typeof reservationsUpdateBookingDateInput;
	'reservations.updateConfirmationCode': typeof reservationsUpdateConfirmationCodeInput;
	'reservations.lockProperty': typeof reservationsLockPropertyInput;
	'reservations.unlockProperty': typeof reservationsUnlockPropertyInput;
	'reservations.approve': typeof reservationsApproveInput;
	'reservations.decline': typeof reservationsDeclineInput;
	'reservations.preApprove': typeof reservationsPreApproveInput;
	'reservations.requestCancellation': typeof reservationsRequestCancellationInput;
	'reservations.listLogs': typeof reservationsListLogsInput;
	'reservations.listGuests': typeof reservationsListGuestsInput;
	'reservations.assignGuest': typeof reservationsAssignGuestInput;
	'reservations.unassignGuest': typeof reservationsUnassignGuestInput;
	'reservations.getFolioBalances': typeof reservationsGetFolioBalancesInput;
	'reservationComments.list': typeof reservationCommentsListInput;
	'reservationComments.create': typeof reservationCommentsCreateInput;
	'reservationComments.createWithMentions': typeof reservationCommentsCreateWithMentionsInput;
	'reservationComments.update': typeof reservationCommentsUpdateInput;
	'reservationComments.delete': typeof reservationCommentsDeleteInput;
	'reservationCustomFields.list': typeof reservationCustomFieldsListInput;
	'reservationCustomFields.get': typeof reservationCustomFieldsGetInput;
	'reservationCustomFields.update': typeof reservationCustomFieldsUpdateInput;
	'reservationCustomFields.delete': typeof reservationCustomFieldsDeleteInput;
	'reservationReports.search': typeof reservationReportsSearchInput;
	'reservationReports.getByView': typeof reservationReportsGetByViewInput;
	'reservationReports.getCsvByView': typeof reservationReportsGetCsvByViewInput;
	'reviews.list': typeof reviewsListInput;
	'reviews.get': typeof reviewsGetInput;
	'reviews.getAverages': typeof reviewsGetAveragesInput;
	'reviews.publishReply': typeof reviewsPublishReplyInput;
	'reviews.listCustomChannels': typeof reviewsListCustomChannelsInput;
	'reviews.createCustomChannel': typeof reviewsCreateCustomChannelInput;
	'reviews.publishCustomReview': typeof reviewsPublishCustomReviewInput;
	'roomPhotos.list': typeof roomPhotosListInput;
	'roomPhotos.get': typeof roomPhotosGetInput;
	'roomPhotos.assign': typeof roomPhotosAssignInput;
	'roomPhotos.unassign': typeof roomPhotosUnassignInput;
	'rooms.listBedTypes': typeof roomsListBedTypesInput;
	'rooms.listRoomTypes': typeof roomsListRoomTypesInput;
	'rooms.listForListing': typeof roomsListForListingInput;
	'rooms.listForComplex': typeof roomsListForComplexInput;
	'rooms.create': typeof roomsCreateInput;
	'rooms.updateDetails': typeof roomsUpdateDetailsInput;
	'rooms.updateBeds': typeof roomsUpdateBedsInput;
	'rooms.delete': typeof roomsDeleteInput;
	'savedReplies.list': typeof savedRepliesListInput;
	'savedReplies.listForListing': typeof savedRepliesListForListingInput;
	'savedReplies.get': typeof savedRepliesGetInput;
	'savedReplies.create': typeof savedRepliesCreateInput;
	'savedReplies.update': typeof savedRepliesUpdateInput;
	'savedReplies.delete': typeof savedRepliesDeleteInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.createWithExpenses': typeof tasksCreateWithExpensesInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.delete': typeof tasksDeleteInput;
	'taxes.listForAccount': typeof taxesListForAccountInput;
	'taxes.listForListing': typeof taxesListForListingInput;
	'taxes.listEffective': typeof taxesListEffectiveInput;
	'taxes.getLevel': typeof taxesGetLevelInput;
	'taxes.setLevel': typeof taxesSetLevelInput;
	'taxes.create': typeof taxesCreateInput;
	'taxes.update': typeof taxesUpdateInput;
	'taxes.delete': typeof taxesDeleteInput;
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'users.create': typeof usersCreateInput;
	'users.update': typeof usersUpdateInput;
	'users.delete': typeof usersDeleteInput;
	'users.listRoles': typeof usersListRolesInput;
	'users.getRoles': typeof usersGetRolesInput;
	'users.assignRoles': typeof usersAssignRolesInput;
	'users.getScope': typeof usersGetScopeInput;
	'users.assignScope': typeof usersAssignScopeInput;
	'vendors.list': typeof vendorsListInput;
	'vendors.get': typeof vendorsGetInput;
	'vendors.create': typeof vendorsCreateInput;
	'vendors.createWithPayout': typeof vendorsCreateWithPayoutInput;
	'vendors.update': typeof vendorsUpdateInput;
	'vendors.updatePayout': typeof vendorsUpdatePayoutInput;
	'virtualTours.get': typeof virtualToursGetInput;
	'virtualTours.create': typeof virtualToursCreateInput;
	'virtualTours.update': typeof virtualToursUpdateInput;
	'virtualTours.delete': typeof virtualToursDeleteInput;
	'accounting.listCategories': typeof accountingListCategoriesInput;
	'accounting.listDisbursements': typeof accountingListDisbursementsInput;
	'accounting.getDisbursement': typeof accountingGetDisbursementInput;
	'accounting.searchJournalEntries': typeof accountingSearchJournalEntriesInput;
	'accounting.searchAllJournalEntries': typeof accountingSearchAllJournalEntriesInput;
	'accounting.createOwnerCharge': typeof accountingCreateOwnerChargeInput;
	'accounting.createOwnerChargeForListing': typeof accountingCreateOwnerChargeForListingInput;
	'accounting.createExpense': typeof accountingCreateExpenseInput;
	'accounting.createExpenseForListing': typeof accountingCreateExpenseForListingInput;
	'businessModels.listLight': typeof businessModelsListLightInput;
	'businessModels.updateCategory': typeof businessModelsUpdateCategoryInput;
	'businessModels.assignListings': typeof businessModelsAssignListingsInput;
	'businessModels.list': typeof businessModelsListInput;
	'businessModels.get': typeof businessModelsGetInput;
	'businessModels.create': typeof businessModelsCreateInput;
	'businessModels.update': typeof businessModelsUpdateInput;
	'businessModels.listVersions': typeof businessModelsListVersionsInput;
	'businessModels.listReservations': typeof businessModelsListReservationsInput;
	'businessModels.getForReservation': typeof businessModelsGetForReservationInput;
	'businessModels.listPillars': typeof businessModelsListPillarsInput;
	'businessModels.getPillar': typeof businessModelsGetPillarInput;
	'businessModels.updatePillar': typeof businessModelsUpdatePillarInput;
} = {
	'account.get': accountGetInput,
	'accountCustomFields.list': accountCustomFieldsListInput,
	'accountCustomFields.get': accountCustomFieldsGetInput,
	'accountCustomFields.create': accountCustomFieldsCreateInput,
	'accountCustomFields.replaceAll': accountCustomFieldsReplaceAllInput,
	'accountCustomFields.delete': accountCustomFieldsDeleteInput,
	'integrations.list': integrationsListInput,
	'integrations.get': integrationsGetInput,
	'views.list': viewsListInput,
	'views.get': viewsGetInput,
	'views.create': viewsCreateInput,
	'views.update': viewsUpdateInput,
	'views.updateSharing': viewsUpdateSharingInput,
	'views.delete': viewsDeleteInput,
	'webhooks.list': webhooksListInput,
	'webhooks.get': webhooksGetInput,
	'webhooks.create': webhooksCreateInput,
	'webhooks.update': webhooksUpdateInput,
	'webhooks.delete': webhooksDeleteInput,
	'brands.getByProperty': brandsGetByPropertyInput,
	'additionalFees.listForAccount': additionalFeesListForAccountInput,
	'additionalFees.listForListing': additionalFeesListForListingInput,
	'additionalFees.createForAccount': additionalFeesCreateForAccountInput,
	'additionalFees.createForListing': additionalFeesCreateForListingInput,
	'additionalFees.update': additionalFeesUpdateInput,
	'additionalFees.delete': additionalFeesDeleteInput,
	'additionalFees.quoteAmounts': additionalFeesQuoteAmountsInput,
	'additionalFees.setInquiryUpsells': additionalFeesSetInquiryUpsellsInput,
	'additionalFees.listAssignedListings':
		additionalFeesListAssignedListingsInput,
	'additionalFees.assignListings': additionalFeesAssignListingsInput,
	'additionalFees.unassignListings': additionalFeesUnassignListingsInput,
	'addresses.get': addressesGetInput,
	'addresses.geocode': addressesGeocodeInput,
	'addresses.update': addressesUpdateInput,
	'addresses.updateComplex': addressesUpdateComplexInput,
	'airbnbResolutions.list': airbnbResolutionsListInput,
	'airbnbExpectations.get': airbnbExpectationsGetInput,
	'airbnbExpectations.replace': airbnbExpectationsReplaceInput,
	'amenities.listSupported': amenitiesListSupportedInput,
	'amenities.listGroups': amenitiesListGroupsInput,
	'amenities.get': amenitiesGetInput,
	'amenities.replace': amenitiesReplaceInput,
	'basicFees.list': basicFeesListInput,
	'basicFees.get': basicFeesGetInput,
	'basicFees.getForChannel': basicFeesGetForChannelInput,
	'basicFees.replace': basicFeesReplaceInput,
	'basicFees.delete': basicFeesDeleteInput,
	'calendar.get': calendarGetInput,
	'calendar.getMinified': calendarGetMinifiedInput,
	'calendar.listForListings': calendarListForListingsInput,
	'calendar.update': calendarUpdateInput,
	'calendar.updateMany': calendarUpdateManyInput,
	'calendar.listBlockLogs': calendarListBlockLogsInput,
	'exportedCalendars.get': exportedCalendarsGetInput,
	'exportedCalendars.getActive': exportedCalendarsGetActiveInput,
	'exportedCalendars.create': exportedCalendarsCreateInput,
	'exportedCalendars.update': exportedCalendarsUpdateInput,
	'exportedCalendars.delete': exportedCalendarsDeleteInput,
	'importedCalendars.list': importedCalendarsListInput,
	'importedCalendars.get': importedCalendarsGetInput,
	'importedCalendars.create': importedCalendarsCreateInput,
	'importedCalendars.update': importedCalendarsUpdateInput,
	'importedCalendars.pause': importedCalendarsPauseInput,
	'importedCalendars.resume': importedCalendarsResumeInput,
	'importedCalendars.delete': importedCalendarsDeleteInput,
	'channelCommissions.listForAccount': channelCommissionsListForAccountInput,
	'channelCommissions.listForListing': channelCommissionsListForListingInput,
	'channelCommissions.listEffective': channelCommissionsListEffectiveInput,
	'channelCommissions.getLevel': channelCommissionsGetLevelInput,
	'channelCommissions.setLevel': channelCommissionsSetLevelInput,
	'channelCommissions.create': channelCommissionsCreateInput,
	'channelCommissions.update': channelCommissionsUpdateInput,
	'channelCommissions.delete': channelCommissionsDeleteInput,
	'channelCommissions.replaceForAccount':
		channelCommissionsReplaceForAccountInput,
	'channelCommissions.replaceForListing':
		channelCommissionsReplaceForListingInput,
	'channelCommissions.setForReservation':
		channelCommissionsSetForReservationInput,
	'complexes.list': complexesListInput,
	'complexes.get': complexesGetInput,
	'complexes.create': complexesCreateInput,
	'complexes.update': complexesUpdateInput,
	'complexes.assignProperties': complexesAssignPropertiesInput,
	'complexes.unassignProperties': complexesUnassignPropertiesInput,
	'complexes.delete': complexesDeleteInput,
	'contacts.list': contactsListInput,
	'contacts.get': contactsGetInput,
	'contacts.create': contactsCreateInput,
	'contacts.update': contactsUpdateInput,
	'contacts.delete': contactsDeleteInput,
	'conversations.list': conversationsListInput,
	'conversations.get': conversationsGetInput,
	'conversations.listPosts': conversationsListPostsInput,
	'conversations.addPost': conversationsAddPostInput,
	'conversations.sendMessage': conversationsSendMessageInput,
	'descriptionSets.list': descriptionSetsListInput,
	'descriptionSets.create': descriptionSetsCreateInput,
	'descriptionSets.update': descriptionSetsUpdateInput,
	'descriptionSets.delete': descriptionSetsDeleteInput,
	'descriptions.listChannels': descriptionsListChannelsInput,
	'descriptions.listLanguages': descriptionsListLanguagesInput,
	'descriptions.listListingLanguages': descriptionsListListingLanguagesInput,
	'descriptions.setListingLanguages': descriptionsSetListingLanguagesInput,
	'descriptions.get': descriptionsGetInput,
	'descriptions.getForChannel': descriptionsGetForChannelInput,
	'descriptions.getForSet': descriptionsGetForSetInput,
	'descriptions.update': descriptionsUpdateInput,
	'expenses.list': expensesListInput,
	'expenses.get': expensesGetInput,
	'expenses.create': expensesCreateInput,
	'expenses.cancel': expensesCancelInput,
	'expenses.addAttachments': expensesAddAttachmentsInput,
	'expenses.deleteAttachment': expensesDeleteAttachmentInput,
	'expenseRules.list': expenseRulesListInput,
	'expenseRules.get': expenseRulesGetInput,
	'expenseRules.create': expenseRulesCreateInput,
	'externalLinks.list': externalLinksListInput,
	'externalLinks.create': externalLinksCreateInput,
	'externalLinks.update': externalLinksUpdateInput,
	'externalLinks.reorder': externalLinksReorderInput,
	'externalLinks.delete': externalLinksDeleteInput,
	'financials.get': financialsGetInput,
	'financials.update': financialsUpdateInput,
	'groups.list': groupsListInput,
	'groups.get': groupsGetInput,
	'groups.create': groupsCreateInput,
	'groups.update': groupsUpdateInput,
	'groups.delete': groupsDeleteInput,
	'groupReservations.get': groupReservationsGetInput,
	'groupReservations.create': groupReservationsCreateInput,
	'guestApp.getCheckInSummary': guestAppGetCheckInSummaryInput,
	'guestFolio.getOverview': guestFolioGetOverviewInput,
	'guestFolio.listInvoiceItems': guestFolioListInvoiceItemsInput,
	'guestFolio.listSettingsSnapshots': guestFolioListSettingsSnapshotsInput,
	'guestFolio.createInvoiceItem': guestFolioCreateInvoiceItemInput,
	'guests.list': guestsListInput,
	'guests.get': guestsGetInput,
	'guests.create': guestsCreateInput,
	'guests.update': guestsUpdateInput,
	'guestCodes.get': guestCodesGetInput,
	'houseRules.list': houseRulesListInput,
	'houseRules.get': houseRulesGetInput,
	'houseRules.update': houseRulesUpdateInput,
	'houseRules.updateMany': houseRulesUpdateManyInput,
	'listings.list': listingsListInput,
	'listings.get': listingsGetInput,
	'listings.create': listingsCreateInput,
	'listings.updateDetails': listingsUpdateDetailsInput,
	'listings.update': listingsUpdateInput,
	'listings.delete': listingsDeleteInput,
	'listings.updateAvailabilitySettings':
		listingsUpdateAvailabilitySettingsInput,
	'listings.listCities': listingsListCitiesInput,
	'listings.listTags': listingsListTagsInput,
	'listings.exportCsv': listingsExportCsvInput,
	'listings.emailReport': listingsEmailReportInput,
	'listingCustomFields.list': listingCustomFieldsListInput,
	'listingCustomFields.get': listingCustomFieldsGetInput,
	'listingCustomFields.update': listingCustomFieldsUpdateInput,
	'listingCustomFields.updateWithSubUnits':
		listingCustomFieldsUpdateWithSubUnitsInput,
	'listingCustomFields.delete': listingCustomFieldsDeleteInput,
	'listingLogs.list': listingLogsListInput,
	'ownerDocuments.list': ownerDocumentsListInput,
	'ownerDocuments.get': ownerDocumentsGetInput,
	'ownerDocuments.updateDetails': ownerDocumentsUpdateDetailsInput,
	'ownerDocuments.setSharing': ownerDocumentsSetSharingInput,
	'ownerDocuments.delete': ownerDocumentsDeleteInput,
	'ownerReservations.createConfirmed': ownerReservationsCreateConfirmedInput,
	'ownerStatements.list': ownerStatementsListInput,
	'owners.list': ownersListInput,
	'owners.get': ownersGetInput,
	'owners.create': ownersCreateInput,
	'owners.createMany': ownersCreateManyInput,
	'owners.update': ownersUpdateInput,
	'owners.updateNotes': ownersUpdateNotesInput,
	'owners.delete': ownersDeleteInput,
	'owners.createGuest': ownersCreateGuestInput,
	'ownerships.getForListing': ownershipsGetForListingInput,
	'ownerships.getForOwner': ownershipsGetForOwnerInput,
	'ownerships.replaceForListing': ownershipsReplaceForListingInput,
	'ownerCapital.get': ownerCapitalGetInput,
	'ownerCapital.set': ownerCapitalSetInput,
	'ownerPayouts.get': ownerPayoutsGetInput,
	'ownerPayouts.create': ownerPayoutsCreateInput,
	'ownerPayouts.update': ownerPayoutsUpdateInput,
	'ownerPayouts.createMany': ownerPayoutsCreateManyInput,
	'paymentMethods.list': paymentMethodsListInput,
	'paymentMethods.get': paymentMethodsGetInput,
	'paymentMethods.create': paymentMethodsCreateInput,
	'paymentProviders.getDefault': paymentProvidersGetDefaultInput,
	'paymentProviders.get': paymentProvidersGetInput,
	'paymentProviders.getForListing': paymentProvidersGetForListingInput,
	'paymentProviders.getStats': paymentProvidersGetStatsInput,
	'paymentProviders.getSummary': paymentProvidersGetSummaryInput,
	'paymentProviders.assignListings': paymentProvidersAssignListingsInput,
	'payments.list': paymentsListInput,
	'payments.get': paymentsGetInput,
	'payments.create': paymentsCreateInput,
	'payments.update': paymentsUpdateInput,
	'payments.charge': paymentsChargeInput,
	'payments.capture': paymentsCaptureInput,
	'payments.cancel': paymentsCancelInput,
	'payments.refund': paymentsRefundInput,
	'payments.recordChargeback': paymentsRecordChargebackInput,
	'recordedPayments.create': recordedPaymentsCreateInput,
	'recordedPayments.update': recordedPaymentsUpdateInput,
	'recordedPayments.createRefund': recordedPaymentsCreateRefundInput,
	'recordedPayments.updateRefund': recordedPaymentsUpdateRefundInput,
	'paymentReports.listTransactions': paymentReportsListTransactionsInput,
	'paymentReports.listPayouts': paymentReportsListPayoutsInput,
	'photos.list': photosListInput,
	'photos.addByUrl': photosAddByUrlInput,
	'photos.updateCaption': photosUpdateCaptionInput,
	'photos.replace': photosReplaceInput,
	'photos.reorder': photosReorderInput,
	'photos.delete': photosDeleteInput,
	'priceAdjustments.list': priceAdjustmentsListInput,
	'priceAdjustments.listAdjustableItems':
		priceAdjustmentsListAdjustableItemsInput,
	'priceAdjustments.create': priceAdjustmentsCreateInput,
	'priceOptimizer.setBasePrice': priceOptimizerSetBasePriceInput,
	'promotions.list': promotionsListInput,
	'promotions.listListings': promotionsListListingsInput,
	'promotions.assignListings': promotionsAssignListingsInput,
	'promotions.unassignListings': promotionsUnassignListingsInput,
	'quotes.get': quotesGetInput,
	'quotes.create': quotesCreateInput,
	'quotes.createMany': quotesCreateManyInput,
	'quotes.applyCoupons': quotesApplyCouponsInput,
	'ratePlans.list': ratePlansListInput,
	'ratePlans.get': ratePlansGetInput,
	'ratePlans.listForListing': ratePlansListForListingInput,
	'ratePlans.create': ratePlansCreateInput,
	'ratePlans.update': ratePlansUpdateInput,
	'ratePlans.delete': ratePlansDeleteInput,
	'ratePlans.assignListings': ratePlansAssignListingsInput,
	'ratePlans.unassignListings': ratePlansUnassignListingsInput,
	'ratePlans.getCalendar': ratePlansGetCalendarInput,
	'ratePlans.updateCalendar': ratePlansUpdateCalendarInput,
	'rateStrategies.list': rateStrategiesListInput,
	'rateStrategies.getForListing': rateStrategiesGetForListingInput,
	'reservations.search': reservationsSearchInput,
	'reservations.get': reservationsGetInput,
	'reservations.create': reservationsCreateInput,
	'reservations.createFromQuote': reservationsCreateFromQuoteInput,
	'reservations.updateStatus': reservationsUpdateStatusInput,
	'reservations.updateDates': reservationsUpdateDatesInput,
	'reservations.updateGuestCount': reservationsUpdateGuestCountInput,
	'reservations.relocate': reservationsRelocateInput,
	'reservations.createMidStay': reservationsCreateMidStayInput,
	'reservations.updateSource': reservationsUpdateSourceInput,
	'reservations.updateGuestStay': reservationsUpdateGuestStayInput,
	'reservations.updateNotes': reservationsUpdateNotesInput,
	'reservations.updateTravelInformation':
		reservationsUpdateTravelInformationInput,
	'reservations.updateBookingDate': reservationsUpdateBookingDateInput,
	'reservations.updateConfirmationCode':
		reservationsUpdateConfirmationCodeInput,
	'reservations.lockProperty': reservationsLockPropertyInput,
	'reservations.unlockProperty': reservationsUnlockPropertyInput,
	'reservations.approve': reservationsApproveInput,
	'reservations.decline': reservationsDeclineInput,
	'reservations.preApprove': reservationsPreApproveInput,
	'reservations.requestCancellation': reservationsRequestCancellationInput,
	'reservations.listLogs': reservationsListLogsInput,
	'reservations.listGuests': reservationsListGuestsInput,
	'reservations.assignGuest': reservationsAssignGuestInput,
	'reservations.unassignGuest': reservationsUnassignGuestInput,
	'reservations.getFolioBalances': reservationsGetFolioBalancesInput,
	'reservationComments.list': reservationCommentsListInput,
	'reservationComments.create': reservationCommentsCreateInput,
	'reservationComments.createWithMentions':
		reservationCommentsCreateWithMentionsInput,
	'reservationComments.update': reservationCommentsUpdateInput,
	'reservationComments.delete': reservationCommentsDeleteInput,
	'reservationCustomFields.list': reservationCustomFieldsListInput,
	'reservationCustomFields.get': reservationCustomFieldsGetInput,
	'reservationCustomFields.update': reservationCustomFieldsUpdateInput,
	'reservationCustomFields.delete': reservationCustomFieldsDeleteInput,
	'reservationReports.search': reservationReportsSearchInput,
	'reservationReports.getByView': reservationReportsGetByViewInput,
	'reservationReports.getCsvByView': reservationReportsGetCsvByViewInput,
	'reviews.list': reviewsListInput,
	'reviews.get': reviewsGetInput,
	'reviews.getAverages': reviewsGetAveragesInput,
	'reviews.publishReply': reviewsPublishReplyInput,
	'reviews.listCustomChannels': reviewsListCustomChannelsInput,
	'reviews.createCustomChannel': reviewsCreateCustomChannelInput,
	'reviews.publishCustomReview': reviewsPublishCustomReviewInput,
	'roomPhotos.list': roomPhotosListInput,
	'roomPhotos.get': roomPhotosGetInput,
	'roomPhotos.assign': roomPhotosAssignInput,
	'roomPhotos.unassign': roomPhotosUnassignInput,
	'rooms.listBedTypes': roomsListBedTypesInput,
	'rooms.listRoomTypes': roomsListRoomTypesInput,
	'rooms.listForListing': roomsListForListingInput,
	'rooms.listForComplex': roomsListForComplexInput,
	'rooms.create': roomsCreateInput,
	'rooms.updateDetails': roomsUpdateDetailsInput,
	'rooms.updateBeds': roomsUpdateBedsInput,
	'rooms.delete': roomsDeleteInput,
	'savedReplies.list': savedRepliesListInput,
	'savedReplies.listForListing': savedRepliesListForListingInput,
	'savedReplies.get': savedRepliesGetInput,
	'savedReplies.create': savedRepliesCreateInput,
	'savedReplies.update': savedRepliesUpdateInput,
	'savedReplies.delete': savedRepliesDeleteInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.create': tasksCreateInput,
	'tasks.createWithExpenses': tasksCreateWithExpensesInput,
	'tasks.update': tasksUpdateInput,
	'tasks.delete': tasksDeleteInput,
	'taxes.listForAccount': taxesListForAccountInput,
	'taxes.listForListing': taxesListForListingInput,
	'taxes.listEffective': taxesListEffectiveInput,
	'taxes.getLevel': taxesGetLevelInput,
	'taxes.setLevel': taxesSetLevelInput,
	'taxes.create': taxesCreateInput,
	'taxes.update': taxesUpdateInput,
	'taxes.delete': taxesDeleteInput,
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'users.create': usersCreateInput,
	'users.update': usersUpdateInput,
	'users.delete': usersDeleteInput,
	'users.listRoles': usersListRolesInput,
	'users.getRoles': usersGetRolesInput,
	'users.assignRoles': usersAssignRolesInput,
	'users.getScope': usersGetScopeInput,
	'users.assignScope': usersAssignScopeInput,
	'vendors.list': vendorsListInput,
	'vendors.get': vendorsGetInput,
	'vendors.create': vendorsCreateInput,
	'vendors.createWithPayout': vendorsCreateWithPayoutInput,
	'vendors.update': vendorsUpdateInput,
	'vendors.updatePayout': vendorsUpdatePayoutInput,
	'virtualTours.get': virtualToursGetInput,
	'virtualTours.create': virtualToursCreateInput,
	'virtualTours.update': virtualToursUpdateInput,
	'virtualTours.delete': virtualToursDeleteInput,
	'accounting.listCategories': accountingListCategoriesInput,
	'accounting.listDisbursements': accountingListDisbursementsInput,
	'accounting.getDisbursement': accountingGetDisbursementInput,
	'accounting.searchJournalEntries': accountingSearchJournalEntriesInput,
	'accounting.searchAllJournalEntries': accountingSearchAllJournalEntriesInput,
	'accounting.createOwnerCharge': accountingCreateOwnerChargeInput,
	'accounting.createOwnerChargeForListing':
		accountingCreateOwnerChargeForListingInput,
	'accounting.createExpense': accountingCreateExpenseInput,
	'accounting.createExpenseForListing': accountingCreateExpenseForListingInput,
	'businessModels.listLight': businessModelsListLightInput,
	'businessModels.updateCategory': businessModelsUpdateCategoryInput,
	'businessModels.assignListings': businessModelsAssignListingsInput,
	'businessModels.list': businessModelsListInput,
	'businessModels.get': businessModelsGetInput,
	'businessModels.create': businessModelsCreateInput,
	'businessModels.update': businessModelsUpdateInput,
	'businessModels.listVersions': businessModelsListVersionsInput,
	'businessModels.listReservations': businessModelsListReservationsInput,
	'businessModels.getForReservation': businessModelsGetForReservationInput,
	'businessModels.listPillars': businessModelsListPillarsInput,
	'businessModels.getPillar': businessModelsGetPillarInput,
	'businessModels.updatePillar': businessModelsUpdatePillarInput,
};
const accountGetOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	timezone: z.string().nullish(),
	mailgun: z.json().nullish(),
	isInterestedInServiceOnExistingReservations: z.boolean().nullish(),
	siqnupQuestions: z.json().nullish(),
	ignoredHooks: z.array(z.string()).nullish(),
	initialLocation: z.string().nullish(),
	recognizedRevenueDays: numeric.nullish(),
	initialReferrer: z
		.looseObject({
			id: reference.nullish(),
			question: z.string().nullish(),
			answer: z.string().nullish(),
		})
		.nullish(),
	mailingAddress: z
		.looseObject({
			lat: numeric.nullish(),
			lng: numeric.nullish(),
			full: z.string().nullish(),
		})
		.nullish(),
	sisenseAccess: z.boolean().nullish(),
	recognizedRevenueMode: z.string().nullish(),
	companyInformation: z
		.looseObject({
			_id: reference.nullish(),
			name: z.string().nullish(),
			contactFirstname: z.string().nullish(),
			contactLastname: z.string().nullish(),
			contactEmail: z.string().nullish(),
			contactPhone: z.string().nullish(),
			businessType: z.string().nullish(),
			vatNum: numeric.nullish(),
			country: z.string().nullish(),
			address: z.string().nullish(),
			city: z.string().nullish(),
			zipCode: z.string().nullish(),
			corporationPlace: z.string().nullish(),
			submittedAt: z.string().nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	RUFeeActivation: z.boolean().nullish(),
	currency: z.string().nullish(),
	companyLogo: z.string().nullish(),
	accountCategorization: numeric.nullish(),
	accountCategorizationIsManual: z.boolean().nullish(),
	agodaEmail: z.string().nullish(),
	onBoarding: z
		.looseObject({
			createdFirstHookAt: z.string().nullish(),
			zendeskTicketId: reference.nullish(),
		})
		.nullish(),
	migration: z.looseObject({ rateStrategy: z.string().nullish() }).nullish(),
	pricePlanMinimum: numeric.nullish(),
	pricePlanMaximum: numeric.nullish(),
	SaaS: z.json().nullish(),
	billing: z
		.looseObject({
			billingCycle: z.string().nullish(),
			billingDay: numeric.nullish(),
			nextBillingDate: z.string().nullish(),
			paymentMethods: z.array(z.json()).nullish(),
			noFreezingFlow: z.boolean().nullish(),
			stripeCustomerId: reference.nullish(),
		})
		.nullish(),
	weekendBasePriceMigrationDone: z.boolean().nullish(),
	pms: z
		.looseObject({
			website: z
				.looseObject({
					defaultStatusForNewReservations: z.string().nullish(),
					defaultSort: z.string().nullish(),
					includedListings: z.array(z.string()).nullish(),
					excludedListings: z.array(z.string()).nullish(),
				})
				.nullish(),
			calendar: z
				.looseObject({ requireReasonForUpdatingPricing: z.boolean().nullish() })
				.nullish(),
			cleaningStatus: z
				.looseObject({
					statusFade: z
						.looseObject({
							active: z.boolean().nullish(),
							days: numeric.nullish(),
							toStatus: z.string().nullish(),
						})
						.nullish(),
					markAsDirtyOnCheckIn: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	whiteLabel: z
		.looseObject({
			integrationEmailDomains: z.array(z.json()).nullish(),
			shouldWhiteLabelApp: z.boolean().nullish(),
		})
		.nullish(),
	hadFirstBookingAt: z.string().nullish(),
	availablePhoneNumbers: z.array(z.string()).nullish(),
	customFields: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				displayName: z.string().nullish(),
				isPublic: z.boolean().nullish(),
				isRequired: z.boolean().nullish(),
				key: z.string().nullish(),
				object: z.string().nullish(),
				options: z.array(z.string()).nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	plan: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				planType: z.string().nullish(),
				value: numeric.nullish(),
				isLocked: z.boolean().nullish(),
			}),
		)
		.nullish(),
	financials: z
		.looseObject({
			id: reference.nullish(),
			channelCommission: z
				.looseObject({
					rentalsUnited: z
						.looseObject({
							bookingCom: z.looseObject({ tax: numeric.nullish() }).nullish(),
							expedia: z
								.looseObject({
									commission: z
										.looseObject({
											value: numeric.nullish(),
											of: z.array(z.string()).nullish(),
											tax: numeric.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							agoda: z
								.looseObject({
									commission: z
										.looseObject({
											value: numeric.nullish(),
											of: z.array(z.string()).nullish(),
											tax: numeric.nullish(),
										})
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					bookingCom: z.looseObject({ tax: numeric.nullish() }).nullish(),
					homeaway2: z
						.looseObject({
							commission: z
								.looseObject({
									value: numeric.nullish(),
									of: z.array(z.string()).nullish(),
									tax: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					useAccountSettings: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	commissionFormula: z.string().nullish(),
	netIncomeFormula: z.string().nullish(),
	ownerRevenueFormula: z.string().nullish(),
	cancellationSurvey: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				date: z.string().nullish(),
				reasons: z
					.looseObject({
						'Onboarding experience': z.string().nullish(),
						'Missing features': z.string().nullish(),
						'Technical issues': z.string().nullish(),
						'System usability': z.string().nullish(),
						'Value for money': z.string().nullish(),
						'Customer support': z.string().nullish(),
						'Guest Communication Service': z.string().nullish(),
						Other: z.string().nullish(),
					})
					.nullish(),
				subReasons: z
					.looseObject({
						Other: z
							.looseObject({
								Other: z.string().nullish(),
								OtherInput: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	internalData: z
		.looseObject({
			agreedToTOS: z
				.looseObject({
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					userEmail: z.string().nullish(),
					date: z.string().nullish(),
				})
				.nullish(),
			features: z
				.looseObject({ airbnbIntegration: z.string().nullish() })
				.nullish(),
			oldOnboardingStatus: z.string().nullish(),
			accountManager: z.string().nullish(),
			onboardingStatus: z.string().nullish(),
		})
		.nullish(),
	taxes: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				units: z.string().nullish(),
				quantifier: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	commissionTaxPercentage: numeric.nullish(),
	systemEmailsRecipients: z.array(z.string()).nullish(),
	markups: z
		.looseObject({
			agoda: z
				.looseObject({
					amount: numeric.nullish(),
					units: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	signupQuestions: z.array(z.json()).nullish(),
	receptionistsService: z
		.looseObject({
			receptionDesk: z
				.looseObject({ ittt: z.array(z.json()).nullish() })
				.nullish(),
			screening: z
				.looseObject({ checklist: z.array(z.json()).nullish() })
				.nullish(),
			contactPersonUserId: reference.nullish(),
		})
		.nullish(),
});
const accountCustomFieldsListOutput = z.array(
	z.looseObject({
		displayName: z.string().nullish(),
		isPublic: z.boolean().nullish(),
		isRequired: z.boolean().nullish(),
		key: z.string().nullish(),
		object: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		type: z.string().nullish(),
		fieldId: reference.nullish(),
	}),
);
const accountCustomFieldsGetOutput = z.looseObject({
	displayName: z.string().nullish(),
	isPublic: z.boolean().nullish(),
	isRequired: z.boolean().nullish(),
	key: z.string().nullish(),
	object: z.string().nullish(),
	options: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	fieldId: reference.nullish(),
});
const accountCustomFieldsCreateOutput = z.array(
	z.looseObject({
		displayName: z.string().nullish(),
		isPublic: z.boolean().nullish(),
		isRequired: z.boolean().nullish(),
		key: z.string().nullish(),
		object: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		type: z.string().nullish(),
		fieldId: reference.nullish(),
	}),
);
const accountCustomFieldsReplaceAllOutput = z.array(
	z.looseObject({
		displayName: z.string().nullish(),
		isPublic: z.boolean().nullish(),
		isRequired: z.boolean().nullish(),
		key: z.string().nullish(),
		object: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		type: z.string().nullish(),
		fieldId: reference.nullish(),
	}),
);
const accountCustomFieldsDeleteOutput = z.array(
	z.looseObject({
		displayName: z.string().nullish(),
		isPublic: z.boolean().nullish(),
		isRequired: z.boolean().nullish(),
		key: z.string().nullish(),
		object: z.string().nullish(),
		options: z.array(z.string()).nullish(),
		type: z.string().nullish(),
		_id: reference.nullish(),
	}),
);
const integrationsListOutput = z.looseObject({
	results: z.array(outIntegration),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const integrationsGetOutput = outIntegration;
const viewsListOutput = z.union([
	z.array(outView),
	z.looseObject({ results: z.array(outView) }),
]);
const viewsGetOutput = outView;
const viewsCreateOutput = outView;
const viewsUpdateOutput = outView;
const viewsUpdateSharingOutput = outView;
const viewsDeleteOutput = z.null();
const webhooksListOutput = z.array(
	z.looseObject({
		accountId: reference.nullish(),
		_id: reference.nullish(),
		url: z.string().nullish(),
		events: z.array(z.string()).nullish(),
	}),
);
const webhooksGetOutput = z.looseObject({
	accountId: reference.nullish(),
	_id: reference.nullish(),
	url: z.string().nullish(),
	events: z.array(z.string()).nullish(),
});
const webhooksCreateOutput = z.looseObject({
	accountId: reference.nullish(),
	_id: reference.nullish(),
	url: z.string().nullish(),
	events: z.array(z.string()).nullish(),
});
const webhooksUpdateOutput = z.null();
const webhooksDeleteOutput = z.null();
const brandsGetByPropertyOutput = z.looseObject({
	propertyBrand: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			logoUrl: z.string().nullish(),
			currency: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			address: z.json().nullish(),
			email: z.string().nullish(),
			accountId: reference.nullish(),
			vatNum: z.string().nullish(),
			abn: z.string().nullish(),
			acn: z.string().nullish(),
			licenseNumber: z.string().nullish(),
			showANZLocalRegistration: z.boolean().nullish(),
			regimeCode: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	default: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			logoUrl: z.string().nullish(),
			currency: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			address: z.json().nullish(),
			email: z.string().nullish(),
			accountId: reference.nullish(),
			vatNum: z.string().nullish(),
			abn: z.string().nullish(),
			acn: z.string().nullish(),
			licenseNumber: z.string().nullish(),
			showANZLocalRegistration: z.boolean().nullish(),
			regimeCode: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
});
const additionalFeesListForAccountOutput = z.array(outAccount);
const additionalFeesListForListingOutput = z.array(outAccount);
const additionalFeesCreateForAccountOutput = outAccount;
const additionalFeesCreateForListingOutput = outAccount;
const additionalFeesUpdateOutput = outAccount;
const additionalFeesDeleteOutput = z.null();
const additionalFeesQuoteAmountsOutput = z.looseObject({
	amounts: z
		.array(
			z.looseObject({ id: reference.nullish(), amount: numeric.nullish() }),
		)
		.nullish(),
});
const additionalFeesSetInquiryUpsellsOutput = z.json();
const additionalFeesListAssignedListingsOutput = z.looseObject({
	count: numeric.nullish(),
	data: z.array(
		z.looseObject({
			_id: reference.nullish(),
			nickname: z.string().nullish(),
			name: z.string().nullish(),
		}),
	),
});
const additionalFeesAssignListingsOutput = z.looseObject({
	listingIds: z.array(z.string()).nullish(),
});
const additionalFeesUnassignListingsOutput = z.looseObject({
	listingIds: z.array(z.string()).nullish(),
});
const addressesGetOutput = z.looseObject({
	address: outAddres2.nullish(),
	publishedAddress: outAddres2.nullish(),
	isPublishedAddressEnabled: z.boolean().nullish(),
});
const addressesGeocodeOutput = z.looseObject({
	address: outAddres.nullish(),
	publishedAddress: outAddres.nullish(),
});
const addressesUpdateOutput = z.looseObject({
	address: outAddres.nullish(),
	publishedAddress: outAddres.nullish(),
	isPublishedAddressEnabled: z.boolean().nullish(),
});
const addressesUpdateComplexOutput = z.looseObject({
	address: outAddres.nullish(),
	publishedAddress: outAddres.nullish(),
	isPublishedAddressEnabled: z.boolean().nullish(),
});
const airbnbResolutionsListOutput = z.json();
const airbnbExpectationsGetOutput = outId3;
const airbnbExpectationsReplaceOutput = outId3;
const amenitiesListSupportedOutput = z.array(
	z.looseObject({
		name: z.string().nullish(),
		group: z.string().nullish(),
		channels: z.json().nullish(),
	}),
);
const amenitiesListGroupsOutput = z.array(z.string());
const amenitiesGetOutput = z.looseObject({
	propertyId: reference.nullish(),
	amenities: z.array(z.string()).nullish(),
	otherAmenities: z.array(z.string()).nullish(),
});
const amenitiesReplaceOutput = z.looseObject({
	propertyId: reference.nullish(),
	amenities: z.array(z.string()).nullish(),
	otherAmenities: z.array(z.string()).nullish(),
});
const basicFeesListOutput = z.array(
	z.looseObject({
		listingId: reference.nullish(),
		accountId: reference.nullish(),
		cleaningFee: z
			.looseObject({
				value: z
					.looseObject({
						_id: reference.nullish(),
						multiplier: z.string().nullish(),
						formula: numeric.nullish(),
						valueType: z.string().nullish(),
					})
					.nullish(),
				occupantTypes: z.array(z.string()).nullish(),
				lastUpdated: z.string().nullish(),
			})
			.nullish(),
		channelConfigurations: z
			.array(
				z.looseObject({
					cleaningFee: z
						.looseObject({
							value: z
								.looseObject({
									_id: reference.nullish(),
									multiplier: z.string().nullish(),
									formula: numeric.nullish(),
									valueType: z.string().nullish(),
								})
								.nullish(),
							occupantTypes: z.array(z.string()).nullish(),
							lastUpdated: z.string().nullish(),
						})
						.nullish(),
					channel: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
);
const basicFeesGetOutput = z.looseObject({
	listingId: reference.nullish(),
	accountId: reference.nullish(),
	cleaningFee: z
		.looseObject({
			value: z
				.looseObject({
					_id: reference.nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					valueType: z.string().nullish(),
				})
				.nullish(),
			occupantTypes: z.array(z.string()).nullish(),
			lastUpdated: z.string().nullish(),
		})
		.nullish(),
	channelConfigurations: z
		.array(
			z.looseObject({
				cleaningFee: z
					.looseObject({
						value: z
							.looseObject({
								_id: reference.nullish(),
								multiplier: z.string().nullish(),
								formula: numeric.nullish(),
								valueType: z.string().nullish(),
							})
							.nullish(),
						occupantTypes: z.array(z.string()).nullish(),
						lastUpdated: z.string().nullish(),
					})
					.nullish(),
				channel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const basicFeesGetForChannelOutput = z.looseObject({
	cleaningFee: z
		.looseObject({
			value: z
				.looseObject({
					_id: reference.nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					valueType: z.string().nullish(),
				})
				.nullish(),
			occupantTypes: z.array(z.string()).nullish(),
			lastUpdated: z.string().nullish(),
		})
		.nullish(),
});
const basicFeesReplaceOutput = z.looseObject({
	listingId: reference.nullish(),
	accountId: reference.nullish(),
	cleaningFee: z
		.looseObject({
			value: z
				.looseObject({
					_id: reference.nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					valueType: z.string().nullish(),
				})
				.nullish(),
			occupantTypes: z.array(z.string()).nullish(),
			lastUpdated: z.string().nullish(),
		})
		.nullish(),
	channelConfigurations: z
		.array(
			z.looseObject({
				cleaningFee: z
					.looseObject({
						value: z
							.looseObject({
								_id: reference.nullish(),
								multiplier: z.string().nullish(),
								formula: numeric.nullish(),
								valueType: z.string().nullish(),
							})
							.nullish(),
						occupantTypes: z.array(z.string()).nullish(),
						lastUpdated: z.string().nullish(),
					})
					.nullish(),
				channel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const basicFeesDeleteOutput = z.looseObject({
	listingId: reference.nullish(),
	accountId: reference.nullish(),
	cleaningFee: z
		.looseObject({
			value: z
				.looseObject({
					_id: reference.nullish(),
					multiplier: z.string().nullish(),
					formula: numeric.nullish(),
					valueType: z.string().nullish(),
				})
				.nullish(),
			occupantTypes: z.array(z.string()).nullish(),
			lastUpdated: z.string().nullish(),
		})
		.nullish(),
	channelConfigurations: z
		.array(
			z.looseObject({
				cleaningFee: z
					.looseObject({
						value: z
							.looseObject({
								_id: reference.nullish(),
								multiplier: z.string().nullish(),
								formula: numeric.nullish(),
								valueType: z.string().nullish(),
							})
							.nullish(),
						occupantTypes: z.array(z.string()).nullish(),
						lastUpdated: z.string().nullish(),
					})
					.nullish(),
				channel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const calendarGetOutput = z.union([
	z.looseObject({
		status: z.number().nullish(),
		data: z.looseObject({ days: z.array(outId) }),
	}),
	z.array(outId),
	outId,
]);
const calendarGetMinifiedOutput = z.looseObject({
	days: z
		.looseObject({
			listingId: reference.nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			currency: z.string().nullish(),
			calendar: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						price: numeric.nullish(),
						minNights: numeric.nullish(),
						blocks: z.json().nullish(),
						isBasePrice: z.boolean().nullish(),
						isBaseMinNights: z.boolean().nullish(),
						requestToBook: z.boolean().nullish(),
						cta: z.boolean().nullish(),
						ctd: z.boolean().nullish(),
						blockIds: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			blocks: z
				.record(
					z.string(),
					z.looseObject({
						_id: reference.nullish(),
						listingId: reference.nullish(),
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
						type: z.string().nullish(),
						note: z.string().nullish(),
						reservationId: reference.nullish(),
						reservation: z.json().nullish(),
						createdAt: z.string().nullish(),
						createdBy: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const calendarListForListingsOutput = z.union([
	z.looseObject({
		status: z.number().nullish(),
		data: z.looseObject({ days: z.array(outId) }),
	}),
	z.array(outId),
	outId,
]);
const calendarUpdateOutput = z.null();
const calendarUpdateManyOutput = z.null();
const calendarListBlockLogsOutput = z.array(
	z.looseObject({
		propertyName: z.string().nullish(),
		userName: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		blockType: z.string().nullish(),
		eventType: z.string().nullish(),
		note: z.string().nullish(),
		reason: z.string().nullish(),
		doneAt: z.string().nullish(),
	}),
);
const exportedCalendarsGetOutput = outExportedCalendar;
const exportedCalendarsGetActiveOutput = outExportedCalendar;
const exportedCalendarsCreateOutput = outExportedCalendar;
const exportedCalendarsUpdateOutput = outExportedCalendar;
const exportedCalendarsDeleteOutput = z.null();
const importedCalendarsListOutput = outImportedCalendar;
const importedCalendarsGetOutput = outImportedCalendar;
const importedCalendarsCreateOutput = outImportedCalendar;
const importedCalendarsUpdateOutput = outImportedCalendar;
const importedCalendarsPauseOutput = outImportedCalendar;
const importedCalendarsResumeOutput = outImportedCalendar;
const importedCalendarsDeleteOutput = z.null();
const channelCommissionsListForAccountOutput = z.array(outAccount2);
const channelCommissionsListForListingOutput = z.array(outAccount2);
const channelCommissionsListEffectiveOutput = z.array(outAccount2);
const channelCommissionsGetLevelOutput = z.looseObject({
	levelEntityType: z.string().nullish(),
	unitTypeId: reference.nullish(),
	accountId: reference.nullish(),
});
const channelCommissionsSetLevelOutput = z.looseObject({
	levelEntityType: z.string().nullish(),
	unitTypeId: reference.nullish(),
	accountId: reference.nullish(),
});
const channelCommissionsCreateOutput = outChannelCommissionsV22;
const channelCommissionsUpdateOutput = outChannelCommissionsV22;
const channelCommissionsDeleteOutput = z.null();
const channelCommissionsReplaceForAccountOutput = z.looseObject({
	channels: z.array(outChannel).nullish(),
	accountId: reference.nullish(),
	unitTypeId: reference.nullish(),
});
const channelCommissionsReplaceForListingOutput = z.looseObject({
	channels: z.array(outChannel).nullish(),
	accountId: reference.nullish(),
	unitTypeId: reference.nullish(),
});
const channelCommissionsSetForReservationOutput = z.looseObject({
	reservationId: reference.nullish(),
	currency: z.string().nullish(),
	hostServiceFee: numeric.nullish(),
	hostServiceFeeTax: numeric.nullish(),
	hostServiceFeeIncTax: numeric.nullish(),
});
const complexesListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		title: z.string().nullish(),
		nickname: z.string().nullish(),
		propertyIds: z.array(z.string()).nullish(),
		tags: z.array(z.string()).nullish(),
	}),
);
const complexesGetOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	nickname: z.string().nullish(),
	propertyIds: z.array(z.string()).nullish(),
	tags: z.array(z.string()).nullish(),
});
const complexesCreateOutput = z.looseObject({ id: reference.nullish() });
const complexesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	nickname: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
});
const complexesAssignPropertiesOutput = z.union([
	z.looseObject({ propertyIds: z.array(z.string()).nullish() }),
	z.array(z.json()),
]);
const complexesUnassignPropertiesOutput = z.union([
	z.looseObject({ propertyIds: z.array(z.string()).nullish() }),
	z.array(z.json()),
]);
const complexesDeleteOutput = z.looseObject({
	acknowledged: z.boolean().nullish(),
	deletedCount: numeric.nullish(),
});
const contactsListOutput = z.looseObject({
	results: z.array(outContact2),
	count: numeric.nullish(),
	fields: z.string().nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const contactsGetOutput = outContact2;
const contactsCreateOutput = outContact2;
const contactsUpdateOutput = outContact2;
const contactsDeleteOutput = z.looseObject({ status: z.string().nullish() });
const conversationsListOutput = z.looseObject({
	status: numeric.nullish(),
	data: z.looseObject({
		count: numeric.nullish(),
		countUnread: numeric.nullish(),
		fields: z.string().nullish(),
		limit: numeric.nullish(),
		cursor: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
			})
			.nullish(),
		conversations: z.array(outData5).nullish(),
	}),
});
const conversationsGetOutput = z.looseObject({
	status: numeric.nullish(),
	data: outData5,
});
const conversationsListPostsOutput = z.looseObject({
	status: numeric.nullish(),
	data: z.looseObject({
		count: numeric.nullish(),
		limit: numeric.nullish(),
		sort: z.string().nullish(),
		cursor: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
			})
			.nullish(),
		posts: z.array(outPost).nullish(),
	}),
});
const conversationsAddPostOutput = z.looseObject({
	status: numeric.nullish(),
	data: z.array(outPost),
});
const conversationsSendMessageOutput = z.looseObject({
	status: numeric.nullish(),
	data: outPost,
});
const descriptionSetsListOutput = z.looseObject({
	descriptionSets: z.array(outDescriptionSet).nullish(),
});
const descriptionSetsCreateOutput = outDescriptionSet;
const descriptionSetsUpdateOutput = outDescriptionSet;
const descriptionSetsDeleteOutput = z.null();
const descriptionsListChannelsOutput = z.array(
	z.looseObject({ name: z.string().nullish(), slug: z.string().nullish() }),
);
const descriptionsListLanguagesOutput = z.array(
	z.looseObject({ name: z.string().nullish(), slug: z.string().nullish() }),
);
const descriptionsListListingLanguagesOutput = z.array(
	z.looseObject({
		name: z.string().nullish(),
		slug: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
);
const descriptionsSetListingLanguagesOutput = z.array(
	z.looseObject({
		name: z.string().nullish(),
		slug: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
);
const descriptionsGetOutput = outId2;
const descriptionsGetForChannelOutput = outId2;
const descriptionsGetForSetOutput = outId2;
const descriptionsUpdateOutput = z.looseObject({
	languageSlug: z.string().nullish(),
	active: z.boolean().nullish(),
	title: z.string().nullish(),
	summary: z.string().nullish(),
	space: z.string().nullish(),
	access: z.string().nullish(),
	neighborhood: z.string().nullish(),
	transit: z.string().nullish(),
	notes: z.string().nullish(),
	interactionWithGuests: z.string().nullish(),
	checkInInstructions: z
		.looseObject({
			primaryCheckIn: z.string().nullish(),
			alternativeCheckIn: z.string().nullish(),
			notes: z.string().nullish(),
			welcomeMessage: z.string().nullish(),
		})
		.nullish(),
	channels: z.array(z.string()).nullish(),
});
const expensesListOutput = z.looseObject({
	data: z.array(outData4),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const expensesGetOutput = z.looseObject({
	data: z.looseObject({
		attachments: z.array(outAttachment5).nullish(),
		id: reference.nullish(),
		customerAccountId: reference.nullish(),
		currentVersionId: reference.nullish(),
		createdBy: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		vendorId: reference.nullish(),
		currency: z.string().nullish(),
		listingId: reference.nullish(),
		ownerId: reference.nullish(),
		taskId: reference.nullish(),
		reservationId: reference.nullish(),
		expenseRuleId: reference.nullish(),
		originType: z.string().nullish(),
		name: z.string().nullish(),
		categoryId: reference.nullish(),
		description: z.string().nullish(),
		expenseRuleShare: z.array(z.json()).nullish(),
		taxCategoryCode: z.string().nullish(),
		taxName: z.string().nullish(),
		taxDescription: z.string().nullish(),
		taxPayeeTypes: z.array(z.string()).nullish(),
		externalRefId: reference.nullish(),
		currentVersion: z
			.looseObject({
				amount: numeric.nullish(),
				expenseDate: z.string().nullish(),
				status: z.string().nullish(),
				taxAmount: numeric.nullish(),
			})
			.nullish(),
	}),
});
const expensesCreateOutput = z.looseObject({ data: z.array(outData4) });
const expensesCancelOutput = z.null();
const expensesAddAttachmentsOutput = z.looseObject({
	data: z.looseObject({
		attachments: z.array(outAttachment5).nullish(),
		id: reference.nullish(),
		customerAccountId: reference.nullish(),
		currentVersionId: reference.nullish(),
		createdBy: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		vendorId: reference.nullish(),
		currency: z.string().nullish(),
		listingId: reference.nullish(),
		ownerId: reference.nullish(),
		taskId: reference.nullish(),
		reservationId: reference.nullish(),
		expenseRuleId: reference.nullish(),
		originType: z.string().nullish(),
		name: z.string().nullish(),
		categoryId: reference.nullish(),
		description: z.string().nullish(),
		expenseRuleShare: z.array(z.json()).nullish(),
		taxCategoryCode: z.string().nullish(),
		taxName: z.string().nullish(),
		taxDescription: z.string().nullish(),
		taxPayeeTypes: z.array(z.string()).nullish(),
		externalRefId: reference.nullish(),
		currentVersion: z
			.looseObject({
				amount: numeric.nullish(),
				expenseDate: z.string().nullish(),
				status: z.string().nullish(),
				taxAmount: numeric.nullish(),
			})
			.nullish(),
	}),
});
const expensesDeleteAttachmentOutput = z.looseObject({
	data: z.looseObject({
		attachments: z.array(outAttachment5).nullish(),
		id: reference.nullish(),
		customerAccountId: reference.nullish(),
		currentVersionId: reference.nullish(),
		createdBy: z.string().nullish(),
		type: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		vendorId: reference.nullish(),
		currency: z.string().nullish(),
		listingId: reference.nullish(),
		ownerId: reference.nullish(),
		taskId: reference.nullish(),
		reservationId: reference.nullish(),
		expenseRuleId: reference.nullish(),
		originType: z.string().nullish(),
		name: z.string().nullish(),
		categoryId: reference.nullish(),
		description: z.string().nullish(),
		expenseRuleShare: z.array(z.json()).nullish(),
		taxCategoryCode: z.string().nullish(),
		taxName: z.string().nullish(),
		taxDescription: z.string().nullish(),
		taxPayeeTypes: z.array(z.string()).nullish(),
		externalRefId: reference.nullish(),
		currentVersion: z
			.looseObject({
				amount: numeric.nullish(),
				expenseDate: z.string().nullish(),
				status: z.string().nullish(),
				taxAmount: numeric.nullish(),
			})
			.nullish(),
	}),
});
const expenseRulesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			prototypeId: reference.nullish(),
			customerAccountId: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			activatedAt: z.string().nullish(),
			description: z.string().nullish(),
			categoryId: reference.nullish(),
			category: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					code: z.string().nullish(),
				})
				.nullish(),
			currency: z.string().nullish(),
			chargeable: outChargeable.nullish(),
			share: z
				.looseObject({
					option: z.string().nullish(),
					paymentAmountType: z.string().nullish(),
					revenueAmountType: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								businessEntityType: z.string().nullish(),
								share: numeric.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			vendor: z
				.looseObject({
					isPmcAsVendor: z.boolean().nullish(),
					vendorId: reference.nullish(),
					details: z
						.looseObject({
							id: reference.nullish(),
							fullName: z.string().nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							company: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			channels: z
				.looseObject({
					isApplyToAllChannels: z.boolean().nullish(),
					items: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			tax: outTax.nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			createdBy: z.string().nullish(),
			clonedFromRuleId: reference.nullish(),
			archivedAt: z.string().nullish(),
			archivedById: reference.nullish(),
			archivedBy: z.string().nullish(),
			previousVersion: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			nextVersion: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			assignedListingsCount: numeric.nullish(),
		}),
	),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const expenseRulesGetOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		prototypeId: reference.nullish(),
		customerAccountId: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		activatedAt: z.string().nullish(),
		description: z.string().nullish(),
		categoryId: reference.nullish(),
		category: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
			})
			.nullish(),
		currency: z.string().nullish(),
		chargeable: outChargeable.nullish(),
		share: z
			.looseObject({
				option: z.string().nullish(),
				paymentAmountType: z.string().nullish(),
				revenueAmountType: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							businessEntityType: z.string().nullish(),
							share: numeric.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		vendor: z
			.looseObject({
				isPmcAsVendor: z.boolean().nullish(),
				vendorId: reference.nullish(),
				details: z
					.looseObject({
						id: reference.nullish(),
						fullName: z.string().nullish(),
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
						company: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		channels: z
			.looseObject({
				isApplyToAllChannels: z.boolean().nullish(),
				items: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		tax: outTax.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		clonedFromRuleId: reference.nullish(),
		archivedAt: z.string().nullish(),
		archivedById: reference.nullish(),
		archivedBy: z.string().nullish(),
		previousVersion: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
		nextVersion: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
		assignedListingsCount: numeric.nullish(),
		listingIds: z.array(z.string()).nullish(),
	}),
});
const expenseRulesCreateOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		prototypeId: reference.nullish(),
		customerAccountId: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		activatedAt: z.string().nullish(),
		description: z.string().nullish(),
		categoryId: reference.nullish(),
		category: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
			})
			.nullish(),
		currency: z.string().nullish(),
		chargeable: outChargeable.nullish(),
		share: z
			.looseObject({
				option: z.string().nullish(),
				paymentAmountType: z.string().nullish(),
				revenueAmountType: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							businessEntityType: z.string().nullish(),
							share: numeric.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		vendor: z
			.looseObject({
				isPmcAsVendor: z.boolean().nullish(),
				vendorId: reference.nullish(),
				details: z
					.looseObject({
						id: reference.nullish(),
						fullName: z.string().nullish(),
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
						company: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		channels: z
			.looseObject({
				isApplyToAllChannels: z.boolean().nullish(),
				items: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		tax: outTax.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		clonedFromRuleId: reference.nullish(),
		archivedAt: z.string().nullish(),
		archivedById: reference.nullish(),
		archivedBy: z.string().nullish(),
		previousVersion: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
		nextVersion: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
		assignedListingsCount: numeric.nullish(),
		listingIds: z.array(z.string()).nullish(),
	}),
});
const externalLinksListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		url: z.string().nullish(),
		name: z.string().nullish(),
	}),
);
const externalLinksCreateOutput = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
});
const externalLinksUpdateOutput = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
});
const externalLinksReorderOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		url: z.string().nullish(),
		name: z.string().nullish(),
	}),
);
const externalLinksDeleteOutput = z.null();
const financialsGetOutput = outId5;
const financialsUpdateOutput = outId5;
const groupsListOutput = z.looseObject({
	offset: numeric.nullish(),
	limit: numeric.nullish(),
	hasNextPage: z.boolean().nullish(),
	groups: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				primaryId: reference.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const groupsGetOutput = z.looseObject({
	groupId: reference.nullish(),
	type: z.string().nullish(),
	primary: z.string().nullish(),
	members: z.array(z.string()).nullish(),
});
const groupsCreateOutput = z.looseObject({
	groupId: reference.nullish(),
	type: z.string().nullish(),
	primary: z.string().nullish(),
	members: z.array(z.string()).nullish(),
});
const groupsUpdateOutput = z.looseObject({
	groupId: reference.nullish(),
	type: z.string().nullish(),
	primary: z.string().nullish(),
	members: z.array(z.string()).nullish(),
});
const groupsDeleteOutput = z.null();
const groupReservationsGetOutput = z.looseObject({
	groupReservation: z.json().nullish(),
	subReservations: z.json().nullish(),
});
const groupReservationsCreateOutput = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	sendQuoteId: reference.nullish(),
	platform: z.string().nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
	bookerId: reference.nullish(),
	createdAt: z.string().nullish(),
	note: z.string().nullish(),
	confirmationCode: z.string().nullish(),
});
const guestAppGetCheckInSummaryOutput = z.looseObject({
	url: z.string().nullish(),
	fileName: z.string().nullish(),
});
const guestFolioGetOverviewOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			reservationId: reference.nullish(),
			id: reference.nullish(),
			groupReservationId: reference.nullish(),
			listingId: reference.nullish(),
			accountId: reference.nullish(),
			platform: z.string().nullish(),
			source: z.string().nullish(),
			currency: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			canceledAt: z.string().nullish(),
			rawAccommodationFare: numeric.nullish(),
			accommodationFareNet: numeric.nullish(),
			accommodationFareIncTax: numeric.nullish(),
			totalBundledFees: numeric.nullish(),
			rawCleaningFee: numeric.nullish(),
			cleaningFeeIncTax: numeric.nullish(),
			totalFees: numeric.nullish(),
			totalFeesIncTax: numeric.nullish(),
			totalTaxes: numeric.nullish(),
			guestFeeBase: numeric.nullish(),
			guestFeeVat: numeric.nullish(),
			channelCommission: numeric.nullish(),
			channelCommissionTax: numeric.nullish(),
			channelCommissionIncTax: numeric.nullish(),
			channelCommissionTaxType: z.string().nullish(),
			subTotalPrice: numeric.nullish(),
			hostPayout: numeric.nullish(),
			hostPayoutUsd: numeric.nullish(),
			hostOriginalPayout: numeric.nullish(),
			useAccountRevenueShare: z.boolean().nullish(),
			netIncomeFormula: z.string().nullish(),
			netIncome: numeric.nullish(),
			commissionFormula: z.string().nullish(),
			commission: numeric.nullish(),
			commissionTaxPercentage: numeric.nullish(),
			commissionTax: numeric.nullish(),
			commissionIncTax: numeric.nullish(),
			ownerRevenueFormula: z.string().nullish(),
			ownerRevenue: numeric.nullish(),
			perStayTotals: z.array(outPerStayTotal).nullish(),
			originalPerStayTotals: z.array(outPerStayTotal).nullish(),
			bundledFees: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						type: z.string().nullish(),
						appliedAmount: numeric.nullish(),
						originalAmount: numeric.nullish(),
						multiplier: z.string().nullish(),
						targetFee: z.string().nullish(),
						isPercentage: z.boolean().nullish(),
					}),
				)
				.nullish(),
			deductedFees: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						type: z.string().nullish(),
						appliedAmount: numeric.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	notFound: z.array(z.string()).nullish(),
});
const guestFolioListInvoiceItemsOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			reservationId: reference.nullish(),
			currency: z.string().nullish(),
			invoiceItems: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						normalType: z.string().nullish(),
						origin: z.string().nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
						secondIdentifier: z.string().nullish(),
						totalPrice: numeric.nullish(),
						nightsSubtotal: numeric.nullish(),
						isDeducted: z.boolean().nullish(),
						isDeductedV2: z.boolean().nullish(),
						stayIndex: numeric.nullish(),
						listingId: reference.nullish(),
						realizationDates: z
							.array(
								z.looseObject({
									date: z.string().nullish(),
									to: z.string().nullish(),
								}),
							)
							.nullish(),
						markupBreakdown: z
							.array(
								z.looseObject({
									invoiceItemId: reference.nullish(),
									normalType: z.string().nullish(),
									secondIdentifier: z.string().nullish(),
									amount: numeric.nullish(),
								}),
							)
							.nullish(),
						logs: z
							.looseObject({
								createdAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
								createdBy: z.string().nullish(),
								updatedBy: z.string().nullish(),
							})
							.nullish(),
						nightsBreakdown: z
							.array(
								z.looseObject({
									date: z.string().nullish(),
									basePrice: numeric.nullish(),
								}),
							)
							.nullish(),
						adjustments: z
							.array(
								z.looseObject({
									amount: numeric.nullish(),
									creationMethod: z.string().nullish(),
									type: z.string().nullish(),
									userName: z.string().nullish(),
									createdAt: z.string().nullish(),
									description: z.string().nullish(),
									nightsBreakdown: z
										.array(
											z.looseObject({
												date: z.string().nullish(),
												basePrice: numeric.nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	notFound: z.array(z.string()).nullish(),
});
const guestFolioListSettingsSnapshotsOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			reservationId: reference.nullish(),
			settingsSnapshots: z
				.array(
					z.looseObject({
						stayIndex: numeric.nullish(),
						id: reference.nullish(),
						listingId: reference.nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						extraPersonFee: numeric.nullish(),
						guestsIncludedInBaseRate: numeric.nullish(),
						monthlyPriceFactor: numeric.nullish(),
						weeklyPriceFactor: numeric.nullish(),
						cleaningFeeConfig: z
							.looseObject({
								amount: numeric.nullish(),
								unit: z.string().nullish(),
								multiplier: z.string().nullish(),
							})
							.nullish(),
						markup: z
							.looseObject({
								amount: numeric.nullish(),
								unit: z.string().nullish(),
								applyOn: z.array(z.string()).nullish(),
							})
							.nullish(),
						currencyConversion: z
							.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
								rate: numeric.nullish(),
								rateDate: z.string().nullish(),
							})
							.nullish(),
						channelCommission: z
							.looseObject({
								commissionValue: numeric.nullish(),
								commissionAppliedOn: z.array(z.string()).nullish(),
								commissionTax: numeric.nullish(),
								isPreDeducted: z.boolean().nullish(),
							})
							.nullish(),
						useAccountRevenueShare: z.boolean().nullish(),
						useAccountAdditionalFees: z.boolean().nullish(),
						taxes: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									type: z.string().nullish(),
									unit: z.string().nullish(),
									multiplier: z.string().nullish(),
									amount: numeric.nullish(),
									appliedToAllFees: z.boolean().nullish(),
									appliedOnFees: z.array(z.string()).nullish(),
									isInclusive: z.boolean().nullish(),
									isDeductedEnabled: z.boolean().nullish(),
									deductedEnabledOnChannels: z.array(z.string()).nullish(),
									conditionalOverrides: z
										.looseObject({
											rules: z
												.array(
													z.looseObject({
														dateRange: z
															.looseObject({
																from: z.string().nullish(),
																to: z.string().nullish(),
															})
															.nullish(),
														nightRanges: z
															.array(
																z.looseObject({
																	from: numeric.nullish(),
																	to: numeric.nullish(),
																	amount: numeric.nullish(),
																}),
															)
															.nullish(),
													}),
												)
												.nullish(),
											maxNightCountToApplyOn: numeric.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						additionalFees: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									type: z.string().nullish(),
									value: numeric.nullish(),
									minAmount: numeric.nullish(),
									maxAmount: numeric.nullish(),
									isMinMaxEnabled: z.boolean().nullish(),
									isPercentage: z.boolean().nullish(),
									targetFee: z.string().nullish(),
									multiplier: z.string().nullish(),
									isBundled: z.boolean().nullish(),
									isDeducted: z.boolean().nullish(),
									convertedValue: numeric.nullish(),
									isUpsell: z.boolean().nullish(),
									listingId: reference.nullish(),
									upsell: z
										.looseObject({
											description: z.string().nullish(),
											images: z
												.array(
													z.looseObject({
														url: z.string().nullish(),
														fileName: z.string().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
									conditions: z
										.array(
											z.union([
												z.looseObject({
													type: z.string().nullish(),
													value: z
														.array(
															z.looseObject({
																from: z.string().nullish(),
																to: z.string().nullish(),
															}),
														)
														.nullish(),
													isRecurring: z.boolean().nullish(),
													overrides: z
														.looseObject({ value: numeric.nullish() })
														.nullish(),
												}),
												z.looseObject({
													type: z.string().nullish(),
													value: z
														.array(
															z.looseObject({
																from: numeric.nullish(),
																to: numeric.nullish(),
															}),
														)
														.nullish(),
													overrides: z
														.looseObject({ value: numeric.nullish() })
														.nullish(),
												}),
												z.looseObject({
													type: z.string().nullish(),
													value: z.array(z.string()).nullish(),
												}),
											]),
										)
										.nullish(),
									channelConfigurations: z
										.array(
											z.looseObject({
												channel: z.string().nullish(),
												isEnabled: z.boolean().nullish(),
												type: z.string().nullish(),
												value: numeric.nullish(),
												minAmount: numeric.nullish(),
												maxAmount: numeric.nullish(),
												isMinMaxEnabled: z.boolean().nullish(),
												convertedValue: numeric.nullish(),
												isPercentage: z.boolean().nullish(),
												targetFee: z.string().nullish(),
												multiplier: z.string().nullish(),
												isBundled: z.boolean().nullish(),
												isOverrideConditions: z.boolean().nullish(),
												conditions: z
													.array(
														z.union([
															z.looseObject({
																type: z.string().nullish(),
																value: z
																	.array(
																		z.looseObject({
																			from: z.string().nullish(),
																			to: z.string().nullish(),
																		}),
																	)
																	.nullish(),
																isRecurring: z.boolean().nullish(),
																overrides: z
																	.looseObject({ value: numeric.nullish() })
																	.nullish(),
															}),
															z.looseObject({
																type: z.string().nullish(),
																value: z
																	.array(
																		z.looseObject({
																			from: numeric.nullish(),
																			to: numeric.nullish(),
																		}),
																	)
																	.nullish(),
																overrides: z
																	.looseObject({ value: numeric.nullish() })
																	.nullish(),
															}),
															z.looseObject({
																type: z.string().nullish(),
																value: z.array(z.string()).nullish(),
															}),
														]),
													)
													.nullish(),
											}),
										)
										.nullish(),
									sourcesConfigurations: z
										.array(
											z.looseObject({
												sources: z.array(z.string()).nullish(),
												isEnabled: z.boolean().nullish(),
												value: numeric.nullish(),
												minAmount: numeric.nullish(),
												maxAmount: numeric.nullish(),
												isMinMaxEnabled: z.boolean().nullish(),
												convertedValue: numeric.nullish(),
												isPercentage: z.boolean().nullish(),
												targetFee: z.string().nullish(),
												multiplier: z.string().nullish(),
												isBundled: z.boolean().nullish(),
												isOverrideConditions: z.boolean().nullish(),
												conditions: z
													.array(
														z.union([
															z.looseObject({
																type: z.string().nullish(),
																value: z
																	.array(
																		z.looseObject({
																			from: z.string().nullish(),
																			to: z.string().nullish(),
																		}),
																	)
																	.nullish(),
																isRecurring: z.boolean().nullish(),
																overrides: z
																	.looseObject({ value: numeric.nullish() })
																	.nullish(),
															}),
															z.looseObject({
																type: z.string().nullish(),
																value: z
																	.array(
																		z.looseObject({
																			from: numeric.nullish(),
																			to: numeric.nullish(),
																		}),
																	)
																	.nullish(),
																overrides: z
																	.looseObject({ value: numeric.nullish() })
																	.nullish(),
															}),
															z.looseObject({
																type: z.string().nullish(),
																value: z.array(z.string()).nullish(),
															}),
														]),
													)
													.nullish(),
											}),
										)
										.nullish(),
									deductedConfiguration: z
										.looseObject({
											isApplyToAll: z.boolean().nullish(),
											channels: z.array(z.string()).nullish(),
											sources: z.array(z.string()).nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	notFound: z.array(z.string()).nullish(),
});
const guestFolioCreateInvoiceItemOutput = z.json();
const guestsListOutput = z.looseObject({
	results: z.json(),
	total: numeric.nullish(),
});
const guestsGetOutput = outGuestsCrud;
const guestsCreateOutput = outGuestsCrud;
const guestsUpdateOutput = outGuestsCrud;
const guestCodesGetOutput = z
	.looseObject({
		codes: z
			.array(
				z.looseObject({
					code: z.string().nullish(),
					purpose: z.string().nullish(),
					status: z.string().nullish(),
					startsAt: z.string().nullish(),
					endsAt: z.string().nullish(),
					lockIds: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		locks: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					batteryLevel: numeric.nullish(),
					online: z.boolean().nullish(),
					provider: z.string().nullish(),
					imageUrl: z.string().nullish(),
					hasIssues: z.boolean().nullish(),
				}),
			)
			.nullish(),
	})
	.nullable();
const houseRulesListOutput = z.array(outUnitTypeId);
const houseRulesGetOutput = outUnitTypeId;
const houseRulesUpdateOutput = z.null();
const houseRulesUpdateManyOutput = z.array(outUnitTypeId);
const listingsListOutput = z.union([
	z.array(outListing2),
	z.looseObject({ results: z.array(outListing2) }),
]);
const listingsGetOutput = outListing2;
const listingsCreateOutput = outListing2;
const listingsUpdateDetailsOutput = outListing2;
const listingsUpdateOutput = outListing2;
const listingsDeleteOutput = z.json();
const listingsUpdateAvailabilitySettingsOutput = outListing2;
const listingsListCitiesOutput = z.array(z.string());
const listingsListTagsOutput = z.array(z.string());
const listingsExportCsvOutput = z.string();
const listingsEmailReportOutput = z.null();
const listingCustomFieldsListOutput = z.looseObject({
	propertyId: reference.nullish(),
	customFields: z.array(outCustomField2).nullish(),
});
const listingCustomFieldsGetOutput = z.looseObject({
	propertyId: reference.nullish(),
	fieldId: reference.nullish(),
	value: z.string().nullish(),
	fullText: z.string().nullish(),
	displayName: z.string().nullish(),
	key: z.string().nullish(),
	type: z.string().nullish(),
	options: z.array(z.string()).nullish(),
	object: z.string().nullish(),
	isPublic: z.boolean().nullish(),
});
const listingCustomFieldsUpdateOutput = z.looseObject({
	propertyId: reference.nullish(),
	customFields: z.array(outCustomField2).nullish(),
});
const listingCustomFieldsUpdateWithSubUnitsOutput = z.looseObject({
	propertyId: reference.nullish(),
	customFields: z.array(outCustomField2).nullish(),
});
const listingCustomFieldsDeleteOutput = z.looseObject({
	propertyId: reference.nullish(),
	customFields: z.array(outCustomField2).nullish(),
});
const listingLogsListOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			_id: reference.nullish(),
			propertyId: reference.nullish(),
			accountId: reference.nullish(),
			userId: reference.nullish(),
			updatedFields: z.array(z.string()).nullish(),
			updatedAt: z.string().nullish(),
			updatedBy: z.string().nullish(),
			oldValue: z.string().nullish(),
			newValue: z.string().nullish(),
			propertyType: z.string().nullish(),
			updateSubUnits: z.boolean().nullish(),
		}),
	),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const ownerDocumentsListOutput = z.looseObject({
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	count: numeric.nullish(),
	totalCount: numeric.nullish(),
	sort: z.string().nullish(),
	results: z.array(outDocument),
});
const ownerDocumentsGetOutput = outDocument;
const ownerDocumentsUpdateDetailsOutput = outDocument;
const ownerDocumentsSetSharingOutput = outDocument;
const ownerDocumentsDeleteOutput = z.null();
const ownerReservationsCreateConfirmedOutput = outConfirmed;
const ownerStatementsListOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			id: reference.nullish(),
			ownerName: z.string().nullish(),
			ownerId: reference.nullish(),
			listings: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			businessModels: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			periodStartDate: z.string().nullish(),
			periodEndDate: z.string().nullish(),
			minimumAccountBalance: numeric.nullish(),
			endingBalance: numeric.nullish(),
			dueToOwner: numeric.nullish(),
			currency: z.string().nullish(),
			sharedVia: z.array(z.string()).nullish(),
			generatedAt: z.string().nullish(),
			status: z.string().nullish(),
			statementType: z.string().nullish(),
			pdfDownloadUrl: z.string().nullish(),
		}),
	),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	total: numeric.nullish(),
});
const ownersListOutput = z.union([
	z.looseObject({
		skip: numeric.nullish(),
		limit: numeric.nullish(),
		count: numeric.nullish(),
		totalCount: numeric.nullish(),
		sort: z.string().nullish(),
		results: z.array(outBulk2).nullish(),
	}),
	z.array(outBulk2),
]);
const ownersGetOutput = outBulk2;
const ownersCreateOutput = outBulk2;
const ownersCreateManyOutput = z.array(outBulk2);
const ownersUpdateOutput = outBulk2;
const ownersUpdateNotesOutput = outBulk2;
const ownersDeleteOutput = z.null();
const ownersCreateGuestOutput = outBulk2;
const ownershipsGetForListingOutput = outOwnership;
const ownershipsGetForOwnerOutput = z.array(outOwnership);
const ownershipsReplaceForListingOutput = outOwnership;
const ownerCapitalGetOutput = z.looseObject({
	workingCapital: numeric.nullish(),
});
const ownerCapitalSetOutput = z.looseObject({
	workingCapital: numeric.nullish(),
});
const ownerPayoutsGetOutput = outPayoutMethod2;
const ownerPayoutsCreateOutput = outPayoutMethod2;
const ownerPayoutsUpdateOutput = outPayoutMethod2;
const ownerPayoutsCreateManyOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			entityId: reference.nullish(),
			success: z.boolean().nullish(),
			payoutMethod: outPayoutMethod2.nullish(),
			errorMessage: z.string().nullish(),
		}),
	),
	successCount: numeric.nullish(),
	failureCount: numeric.nullish(),
});
const paymentMethodsListOutput = z.looseObject({
	data: z.array(outPaymentMethod2),
});
const paymentMethodsGetOutput = outPaymentMethod2;
const paymentMethodsCreateOutput = outPaymentMethod2;
const paymentProvidersGetDefaultOutput = z.json();
const paymentProvidersGetOutput = outProviderId;
const paymentProvidersGetForListingOutput = z.looseObject({
	paymentProviderId: reference.nullish(),
	fallbackToDefault: z.boolean().nullish(),
	_id: reference.nullish(),
	accountName: z.string().nullish(),
	status: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	listingsCount: numeric.nullish(),
	paymentMethodsCount: numeric.nullish(),
});
const paymentProvidersGetStatsOutput = z.looseObject({
	data: z.array(outProviderId),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	total: numeric.nullish(),
});
const paymentProvidersGetSummaryOutput = z.json();
const paymentProvidersAssignListingsOutput = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	syncedAt: z.string().nullish(),
	lastPendingPaymentDate: z.string().nullish(),
	listings: z.array(z.string()).nullish(),
	pendingPaymentsCount: numeric.nullish(),
	paymentMethodsCount: numeric.nullish(),
	providerAccountId: reference.nullish(),
	isDefault: z.boolean().nullish(),
	providerType: z.string().nullish(),
	connectedBy: z.string().nullish(),
	accountName: z.string().nullish(),
	defaultCurrency: z.string().nullish(),
	statsLastUpdated: z.string().nullish(),
});
const paymentsListOutput = z.looseObject({
	payments: z.array(outRecord).nullish(),
	balanceDue: numeric.nullish(),
	paymentsDue: numeric.nullish(),
	totalPaid: numeric.nullish(),
	totalRefunded: numeric.nullish(),
	totalPaymentFees: numeric.nullish(),
	isFullyPaid: z.boolean().nullish(),
	isTouchedPayments: z.boolean().nullish(),
	invalidCreditCard: z
		.looseObject({
			at: z.union([z.json(), z.string()]).nullish(),
			brand: z.string().nullish(),
			last4: z.string().nullish(),
			error: z.string().nullish(),
			processorError: z.json().nullish(),
		})
		.nullish(),
	currency: z.string().nullish(),
	hostPayout: numeric.nullish(),
});
const paymentsGetOutput = outRecord;
const paymentsCreateOutput = outRecord;
const paymentsUpdateOutput = outRecord;
const paymentsChargeOutput = outRecord;
const paymentsCaptureOutput = outRecord;
const paymentsCancelOutput = outRecord;
const paymentsRefundOutput = outRecord;
const paymentsRecordChargebackOutput = outRecord;
const recordedPaymentsCreateOutput = outRecord;
const recordedPaymentsUpdateOutput = outRecord;
const recordedPaymentsCreateRefundOutput = outRecord;
const recordedPaymentsUpdateRefundOutput = outRecord;
const paymentReportsListTransactionsOutput = z.union([
	z.array(
		z.looseObject({
			transactionId: reference.nullish(),
			reservationConfirmationCode: z.string().nullish(),
			amount: z.string().nullish(),
			currency: z.string().nullish(),
			last4: z.string().nullish(),
			merchantDate: z.string().nullish(),
			bin: z.string().nullish(),
			subAccount: z.string().nullish(),
			systemDate: z.string().nullish(),
			settlementDate: z.string().nullish(),
			paymentMethod: z.string().nullish(),
			processorARN: z.string().nullish(),
			dynamicDescriptor: z.string().nullish(),
			status: z.string().nullish(),
			transactionType: z.string().nullish(),
			authorizationOrErrorCode: z.string().nullish(),
		}),
	),
	z.looseObject({
		results: z.array(
			z.looseObject({
				transactionId: reference.nullish(),
				reservationConfirmationCode: z.string().nullish(),
				amount: z.string().nullish(),
				currency: z.string().nullish(),
				last4: z.string().nullish(),
				merchantDate: z.string().nullish(),
				bin: z.string().nullish(),
				subAccount: z.string().nullish(),
				systemDate: z.string().nullish(),
				settlementDate: z.string().nullish(),
				paymentMethod: z.string().nullish(),
				processorARN: z.string().nullish(),
				dynamicDescriptor: z.string().nullish(),
				status: z.string().nullish(),
				transactionType: z.string().nullish(),
				authorizationOrErrorCode: z.string().nullish(),
			}),
		),
	}),
	z.looseObject({
		data: z.array(
			z.looseObject({
				transactionId: reference.nullish(),
				reservationConfirmationCode: z.string().nullish(),
				amount: z.string().nullish(),
				currency: z.string().nullish(),
				last4: z.string().nullish(),
				merchantDate: z.string().nullish(),
				bin: z.string().nullish(),
				subAccount: z.string().nullish(),
				systemDate: z.string().nullish(),
				settlementDate: z.string().nullish(),
				paymentMethod: z.string().nullish(),
				processorARN: z.string().nullish(),
				dynamicDescriptor: z.string().nullish(),
				status: z.string().nullish(),
				transactionType: z.string().nullish(),
				authorizationOrErrorCode: z.string().nullish(),
			}),
		),
	}),
]);
const paymentReportsListPayoutsOutput = z.union([
	z.array(
		z.looseObject({
			payoutId: reference.nullish(),
			payoutProcessDate: z.string().nullish(),
			payoutRejectOrReturnDate: z.string().nullish(),
			payoutName: z.string().nullish(),
			payoutDescriptor: z.string().nullish(),
			payoutMethod: z.string().nullish(),
			payoutAmount: z.string().nullish(),
			payoutStatus: z.string().nullish(),
			payoutAuthorizationOrErrorCode: z.string().nullish(),
			payoutProcessor: z.string().nullish(),
			activityType: z.string().nullish(),
			settlementDate: z.string().nullish(),
			transactionId: reference.nullish(),
			merchantTransactionId: reference.nullish(),
			processorTransactionId: reference.nullish(),
			transactionSystemDate: z.string().nullish(),
			transactionMerchantDate: z.string().nullish(),
			transactionProcessorDate: z.string().nullish(),
			transactionType: z.string().nullish(),
			paymentType: z.string().nullish(),
			transactionPaymentMethod: z.string().nullish(),
			transactionAmount: z.string().nullish(),
			transactionProcessor: z.string().nullish(),
			feeName: z.string().nullish(),
			feeGroupName: z.string().nullish(),
			feeType: z.string().nullish(),
			feeCategory: z.string().nullish(),
			feeAmount: z.string().nullish(),
			feeSource: z.string().nullish(),
			feeTarget: z.string().nullish(),
			reserveCollectionDate: z.string().nullish(),
			reserveReleaseDate: z.string().nullish(),
			reserveReleaseType: z.string().nullish(),
			reserveReleaseAmount: z.string().nullish(),
			adjustmentId: reference.nullish(),
			adjustmentDate: z.string().nullish(),
			adjustmentCategory: z.string().nullish(),
			adjustmentType: z.string().nullish(),
			adjustmentName: z.string().nullish(),
			adjustmentPaymentMethod: z.string().nullish(),
			adjustmentStatus: z.string().nullish(),
			payoutValue: z.string().nullish(),
			percentageLimit: z.string().nullish(),
			percentageLimitAdjustmentValue: z.string().nullish(),
			amountLimit: z.string().nullish(),
			amountLimitAdjustmentValue: z.string().nullish(),
			activeLimit: z.string().nullish(),
			adjustmentAmount: z.string().nullish(),
			activityAmount: z.string().nullish(),
			currency: z.string().nullish(),
			subAccount: z.string().nullish(),
			platformAccount: z.string().nullish(),
		}),
	),
	z.looseObject({
		results: z.array(
			z.looseObject({
				payoutId: reference.nullish(),
				payoutProcessDate: z.string().nullish(),
				payoutRejectOrReturnDate: z.string().nullish(),
				payoutName: z.string().nullish(),
				payoutDescriptor: z.string().nullish(),
				payoutMethod: z.string().nullish(),
				payoutAmount: z.string().nullish(),
				payoutStatus: z.string().nullish(),
				payoutAuthorizationOrErrorCode: z.string().nullish(),
				payoutProcessor: z.string().nullish(),
				activityType: z.string().nullish(),
				settlementDate: z.string().nullish(),
				transactionId: reference.nullish(),
				merchantTransactionId: reference.nullish(),
				processorTransactionId: reference.nullish(),
				transactionSystemDate: z.string().nullish(),
				transactionMerchantDate: z.string().nullish(),
				transactionProcessorDate: z.string().nullish(),
				transactionType: z.string().nullish(),
				paymentType: z.string().nullish(),
				transactionPaymentMethod: z.string().nullish(),
				transactionAmount: z.string().nullish(),
				transactionProcessor: z.string().nullish(),
				feeName: z.string().nullish(),
				feeGroupName: z.string().nullish(),
				feeType: z.string().nullish(),
				feeCategory: z.string().nullish(),
				feeAmount: z.string().nullish(),
				feeSource: z.string().nullish(),
				feeTarget: z.string().nullish(),
				reserveCollectionDate: z.string().nullish(),
				reserveReleaseDate: z.string().nullish(),
				reserveReleaseType: z.string().nullish(),
				reserveReleaseAmount: z.string().nullish(),
				adjustmentId: reference.nullish(),
				adjustmentDate: z.string().nullish(),
				adjustmentCategory: z.string().nullish(),
				adjustmentType: z.string().nullish(),
				adjustmentName: z.string().nullish(),
				adjustmentPaymentMethod: z.string().nullish(),
				adjustmentStatus: z.string().nullish(),
				payoutValue: z.string().nullish(),
				percentageLimit: z.string().nullish(),
				percentageLimitAdjustmentValue: z.string().nullish(),
				amountLimit: z.string().nullish(),
				amountLimitAdjustmentValue: z.string().nullish(),
				activeLimit: z.string().nullish(),
				adjustmentAmount: z.string().nullish(),
				activityAmount: z.string().nullish(),
				currency: z.string().nullish(),
				subAccount: z.string().nullish(),
				platformAccount: z.string().nullish(),
			}),
		),
	}),
	z.looseObject({
		data: z.array(
			z.looseObject({
				payoutId: reference.nullish(),
				payoutProcessDate: z.string().nullish(),
				payoutRejectOrReturnDate: z.string().nullish(),
				payoutName: z.string().nullish(),
				payoutDescriptor: z.string().nullish(),
				payoutMethod: z.string().nullish(),
				payoutAmount: z.string().nullish(),
				payoutStatus: z.string().nullish(),
				payoutAuthorizationOrErrorCode: z.string().nullish(),
				payoutProcessor: z.string().nullish(),
				activityType: z.string().nullish(),
				settlementDate: z.string().nullish(),
				transactionId: reference.nullish(),
				merchantTransactionId: reference.nullish(),
				processorTransactionId: reference.nullish(),
				transactionSystemDate: z.string().nullish(),
				transactionMerchantDate: z.string().nullish(),
				transactionProcessorDate: z.string().nullish(),
				transactionType: z.string().nullish(),
				paymentType: z.string().nullish(),
				transactionPaymentMethod: z.string().nullish(),
				transactionAmount: z.string().nullish(),
				transactionProcessor: z.string().nullish(),
				feeName: z.string().nullish(),
				feeGroupName: z.string().nullish(),
				feeType: z.string().nullish(),
				feeCategory: z.string().nullish(),
				feeAmount: z.string().nullish(),
				feeSource: z.string().nullish(),
				feeTarget: z.string().nullish(),
				reserveCollectionDate: z.string().nullish(),
				reserveReleaseDate: z.string().nullish(),
				reserveReleaseType: z.string().nullish(),
				reserveReleaseAmount: z.string().nullish(),
				adjustmentId: reference.nullish(),
				adjustmentDate: z.string().nullish(),
				adjustmentCategory: z.string().nullish(),
				adjustmentType: z.string().nullish(),
				adjustmentName: z.string().nullish(),
				adjustmentPaymentMethod: z.string().nullish(),
				adjustmentStatus: z.string().nullish(),
				payoutValue: z.string().nullish(),
				percentageLimit: z.string().nullish(),
				percentageLimitAdjustmentValue: z.string().nullish(),
				amountLimit: z.string().nullish(),
				amountLimitAdjustmentValue: z.string().nullish(),
				activeLimit: z.string().nullish(),
				adjustmentAmount: z.string().nullish(),
				activityAmount: z.string().nullish(),
				currency: z.string().nullish(),
				subAccount: z.string().nullish(),
				platformAccount: z.string().nullish(),
			}),
		),
	}),
]);
const photosListOutput = z.array(outPhotoId);
const photosAddByUrlOutput = z.array(outPhotoId);
const photosUpdateCaptionOutput = z.array(outPhotoId);
const photosReplaceOutput = z.array(outPhotoId);
const photosReorderOutput = z.array(outPhotoId);
const photosDeleteOutput = z.array(outPhotoId);
const priceAdjustmentsListOutput = z.array(
	z.looseObject({
		_id: z.json().nullish(),
		reservationId: z.json().nullish(),
		accountId: z.json().nullish(),
		amount: numeric.nullish(),
		normalType: z.string().nullish(),
		secondIdentifier: z.string().nullish(),
		creationMethod: z.string().nullish(),
		type: z.string().nullish(),
		userName: z.string().nullish(),
		description: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		attributedAt: z.string().nullish(),
		adjustmentFlow: z.string().nullish(),
		sourceName: z.string().nullish(),
		parentInvoiceItemId: z.json().nullish(),
		baseInvoiceItemId: z.json().nullish(),
		taxAdjustmentType: z.string().nullish(),
		realizationDatesRange: z
			.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
			.nullish(),
		stayIndex: numeric.nullish(),
		groupAutoAdjustmentId: reference.nullish(),
		baseAdjustmentId: z.json().nullish(),
	}),
);
const priceAdjustmentsListAdjustableItemsOutput = z.array(
	z.looseObject({
		invoiceItemId: reference.nullish(),
		normalType: z.string().nullish(),
		secondIdentifier: z.string().nullish(),
		title: z.string().nullish(),
		amount: numeric.nullish(),
		isTaxNormalType: z.boolean().nullish(),
		percentageAmount: numeric.nullish(),
		taxableItems: z
			.array(
				z.looseObject({
					invoiceItemId: reference.nullish(),
					normalType: z.string().nullish(),
					secondIdentifier: z.string().nullish(),
					title: z.string().nullish(),
					amount: numeric.nullish(),
					taxAmount: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
);
const priceAdjustmentsCreateOutput = z.json();
const priceOptimizerSetBasePriceOutput = z.looseObject({
	listingId: reference.nullish(),
	basePrice: numeric.nullish(),
	currency: z.string().nullish(),
	source: z.string().nullish(),
	isUnlocked: z.boolean().nullish(),
	status: z.string().nullish(),
});
const promotionsListOutput = z.looseObject({
	results: z.array(
		z.looseObject({ _id: reference.nullish(), name: z.string().nullish() }),
	),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	requestId: reference.nullish(),
});
const promotionsListListingsOutput = z.looseObject({
	promotionId: reference.nullish(),
	listingIds: z.array(z.string()).nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	count: numeric.nullish(),
	requestId: reference.nullish(),
});
const promotionsAssignListingsOutput = z.looseObject({
	requestId: reference.nullish(),
	promotionId: reference.nullish(),
	assignedListingIds: z.array(z.union([z.json(), z.string()])).nullish(),
});
const promotionsUnassignListingsOutput = z.looseObject({
	requestId: reference.nullish(),
	promotionId: reference.nullish(),
	unassignedListingIds: z.array(z.union([z.json(), z.string()])).nullish(),
});
const quotesGetOutput = outCoupon;
const quotesCreateOutput = outCoupon;
const quotesCreateManyOutput = z.looseObject({
	errors: z
		.array(
			z.looseObject({
				unitTypeId: reference.nullish(),
				unitId: reference.nullish(),
				inquiryId: reference.nullish(),
				errorMessage: z.string().nullish(),
			}),
		)
		.nullish(),
	results: z.array(outCoupon),
});
const quotesApplyCouponsOutput = outCoupon;
const ratePlansListOutput = z.looseObject({
	requestId: reference.nullish(),
	ratePlans: z.array(outRatePlan).nullish(),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const ratePlansGetOutput = z.looseObject({
	ratePlan: z
		.looseObject({
			_id: reference.nullish(),
			accountId: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cancellationPolicy: z.string().nullish(),
			cancellationFee: z.union([z.string(), z.number()]).nullish(),
			mealPlans: z.array(numeric).nullish(),
			availabilityRules: z
				.looseObject({
					advanceNotice: numeric.nullish(),
					bookingWindow: numeric.nullish(),
					dateRange: z
						.looseObject({
							to: z.string().nullish(),
							from: z.string().nullish(),
							repeatedDays: z
								.looseObject({
									'0': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'1': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'2': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'3': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'4': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'5': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'6': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					restrictedDates: z.array(z.string()).nullish(),
				})
				.nullish(),
			pricingModel: z.string().nullish(),
			channelSync: z.array(z.string()).nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	requestId: reference.nullish(),
});
const ratePlansListForListingOutput = z.looseObject({
	listingId: reference.nullish(),
	ratePlans: z.array(outRatePlan).nullish(),
	requestId: reference.nullish(),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const ratePlansCreateOutput = z.looseObject({
	ratePlan: z
		.looseObject({
			_id: reference.nullish(),
			accountId: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cancellationPolicy: z.string().nullish(),
			cancellationFee: z.union([z.string(), z.number()]).nullish(),
			mealPlans: z.array(numeric).nullish(),
			availabilityRules: z
				.looseObject({
					advanceNotice: numeric.nullish(),
					bookingWindow: numeric.nullish(),
					dateRange: z
						.looseObject({
							to: z.string().nullish(),
							from: z.string().nullish(),
							repeatedDays: z
								.looseObject({
									'0': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'1': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'2': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'3': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'4': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'5': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'6': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					restrictedDates: z.array(z.string()).nullish(),
				})
				.nullish(),
			pricingModel: z.string().nullish(),
			channelSync: z.array(z.string()).nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	requestId: reference.nullish(),
});
const ratePlansUpdateOutput = z.looseObject({
	ratePlan: z
		.looseObject({
			_id: reference.nullish(),
			accountId: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cancellationPolicy: z.string().nullish(),
			cancellationFee: z.union([z.string(), z.number()]).nullish(),
			mealPlans: z.array(numeric).nullish(),
			availabilityRules: z
				.looseObject({
					advanceNotice: numeric.nullish(),
					bookingWindow: numeric.nullish(),
					dateRange: z
						.looseObject({
							to: z.string().nullish(),
							from: z.string().nullish(),
							repeatedDays: z
								.looseObject({
									'0': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'1': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'2': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'3': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'4': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'5': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'6': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					restrictedDates: z.array(z.string()).nullish(),
				})
				.nullish(),
			pricingModel: z.string().nullish(),
			channelSync: z.array(z.string()).nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	requestId: reference.nullish(),
});
const ratePlansDeleteOutput = z.null();
const ratePlansAssignListingsOutput = z.looseObject({
	ratePlan: z
		.looseObject({
			_id: reference.nullish(),
			accountId: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cancellationPolicy: z.string().nullish(),
			cancellationFee: z.union([z.string(), z.number()]).nullish(),
			mealPlans: z.array(numeric).nullish(),
			availabilityRules: z
				.looseObject({
					advanceNotice: numeric.nullish(),
					bookingWindow: numeric.nullish(),
					dateRange: z
						.looseObject({
							to: z.string().nullish(),
							from: z.string().nullish(),
							repeatedDays: z
								.looseObject({
									'0': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'1': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'2': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'3': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'4': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'5': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'6': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					restrictedDates: z.array(z.string()).nullish(),
				})
				.nullish(),
			pricingModel: z.string().nullish(),
			channelSync: z.array(z.string()).nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	requestId: reference.nullish(),
});
const ratePlansUnassignListingsOutput = z.looseObject({
	ratePlan: z
		.looseObject({
			_id: reference.nullish(),
			accountId: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cancellationPolicy: z.string().nullish(),
			cancellationFee: z.union([z.string(), z.number()]).nullish(),
			mealPlans: z.array(numeric).nullish(),
			availabilityRules: z
				.looseObject({
					advanceNotice: numeric.nullish(),
					bookingWindow: numeric.nullish(),
					dateRange: z
						.looseObject({
							to: z.string().nullish(),
							from: z.string().nullish(),
							repeatedDays: z
								.looseObject({
									'0': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'1': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'2': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'3': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'4': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'5': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'6': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					restrictedDates: z.array(z.string()).nullish(),
				})
				.nullish(),
			pricingModel: z.string().nullish(),
			channelSync: z.array(z.string()).nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	requestId: reference.nullish(),
});
const ratePlansGetCalendarOutput = z.looseObject({
	ratePlan: z
		.looseObject({
			_id: reference.nullish(),
			accountId: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cancellationPolicy: z.string().nullish(),
			cancellationFee: z.union([z.string(), z.number()]).nullish(),
			mealPlans: z.array(numeric).nullish(),
			availabilityRules: z
				.looseObject({
					advanceNotice: numeric.nullish(),
					bookingWindow: numeric.nullish(),
					dateRange: z
						.looseObject({
							to: z.string().nullish(),
							from: z.string().nullish(),
							repeatedDays: z
								.looseObject({
									'0': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'1': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'2': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'3': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'4': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'5': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
									'6': z
										.looseObject({ available: z.boolean().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					restrictedDates: z.array(z.string()).nullish(),
				})
				.nullish(),
			pricingModel: z.string().nullish(),
			channelSync: z.array(z.string()).nullish(),
			active: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.nullish(),
	days: z
		.array(
			z.looseObject({
				date: z.union([z.json(), z.string()]).nullish(),
				price: z.union([z.json(), z.number()]).nullish(),
				minNights: numeric.nullish(),
				maxNights: numeric.nullish(),
				cta: z.boolean().nullish(),
				ctd: z.boolean().nullish(),
				allotment: numeric.nullish(),
				closed: z.boolean().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
	listingId: reference.nullish(),
	requestId: reference.nullish(),
});
const ratePlansUpdateCalendarOutput = z.looseObject({
	ratePlanId: reference.nullish(),
	listingId: reference.nullish(),
	requestId: reference.nullish(),
});
const rateStrategiesListOutput = z.looseObject({
	rateStrategies: z.array(outRateStrategy).nullish(),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	requestId: reference.nullish(),
});
const rateStrategiesGetForListingOutput = z.looseObject({
	rateStrategy: z
		.looseObject({
			_id: z.union([z.json(), z.string()]).nullish(),
			accountId: z.union([z.json(), z.string()]).nullish(),
			name: z.string().nullish(),
			assignedListingCount: numeric.nullish(),
			rules: z
				.looseObject({
					seasonal: z.array(outSeasonal).nullish(),
					events: z.array(outEvent).nullish(),
					upcomingAvailability: z.array(outUpcomingAvailability).nullish(),
					customizedGaps: z.array(outCustomizedGap).nullish(),
					lengthOfStay: z
						.array(
							z.looseObject({
								_id: z.union([z.json(), z.string()]).nullish(),
								length: z
									.looseObject({
										from: numeric.nullish(),
										to: numeric.nullish(),
									})
									.nullish(),
								adjustmentPercentage: numeric.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					repeatedDays: z
						.looseObject({
							'0': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
							'1': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
							'2': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
							'3': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
							'4': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
							'5': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
							'6': z
								.looseObject({
									_id: z.union([z.json(), z.string()]).nullish(),
									adjustmentPercentage: numeric.nullish(),
									minNights: numeric.nullish(),
									cta: z.boolean().nullish(),
									ctd: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			singleUnitsCount: numeric.nullish(),
			multiUnitsCount: numeric.nullish(),
			subUnitsCount: numeric.nullish(),
			minAdjustmentPercentage: numeric.nullish(),
			maxAdjustmentPercentage: numeric.nullish(),
			minNights: numeric.nullish(),
			isOptimized: z.boolean().nullish(),
			pendingSync: z.boolean().nullish(),
			createdAt: z.union([z.json(), z.string()]).nullish(),
			updatedAt: z.union([z.json(), z.string()]).nullish(),
		})
		.nullish(),
	unitTypeId: reference.nullish(),
	requestId: reference.nullish(),
});
const reservationsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			reservationId: reference.nullish(),
			confirmationCode: z.string().nullish(),
			status: z.string().nullish(),
			guestId: reference.nullish(),
			checkIn: z.string().nullish(),
			checkOut: z.string().nullish(),
			checkInDateLocalized: z.string().nullish(),
			checkOutDateLocalized: z.string().nullish(),
			source: z.string().nullish(),
			channel: z.string().nullish(),
			createdAt: z.string().nullish(),
			bookingDate: z.string().nullish(),
			lastUpdatedAt: z.string().nullish(),
			reservedExpiresAt: z.string().nullish(),
			creationInfo: z.string().nullish(),
			notes: z
				.looseObject({
					other: z.string().nullish(),
					cleaning: z.string().nullish(),
					guest: z.string().nullish(),
					specialRequests: z.string().nullish(),
					keyCode: z.string().nullish(),
				})
				.nullish(),
			customFields: z
				.array(
					z.looseObject({
						_id: reference.nullish(),
						fieldId: reference.nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			groupId: reference.nullish(),
			sendQuoteId: reference.nullish(),
			pointOfSale: z.string().nullish(),
			guestStay: z
				.looseObject({
					doneBy: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			uploadedAt: z.string().nullish(),
			unifiedId: reference.nullish(),
			channelMetadata: z
				.looseObject({
					merchantOfRecord: z.string().nullish(),
					guestPreferences: z
						.looseObject({ smoking: z.boolean().nullish() })
						.nullish(),
					guestContact: z
						.looseObject({
							state: z.string().nullish(),
							phoneNumbers: z.array(z.string()).nullish(),
							hasTemporaryPhoneNumbers: z.boolean().nullish(),
							expiresAt: z.string().nullish(),
							suggestedDoorCode: z.string().nullish(),
							registeredSmsSenders: z.array(z.string()).nullish(),
							phoneNumbersClearedAt: z.string().nullish(),
							updatedAt: z.string().nullish(),
						})
						.nullish(),
					externalReservationId: reference.nullish(),
					externalListingId: reference.nullish(),
					hotelId: reference.nullish(),
					stayId: reference.nullish(),
					hostRole: z.string().nullish(),
					loyaltyProgram: z.string().nullish(),
					createdAt: z.string().nullish(),
					confirmedAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					canceledAt: z.string().nullish(),
					canceledBy: z.string().nullish(),
					ratePlan: z
						.looseObject({
							name: z.string().nullish(),
							id: reference.nullish(),
							childId: reference.nullish(),
						})
						.nullish(),
					cancellationTerms: z
						.looseObject({
							penaltyAmount: z.string().nullish(),
							reasons: z.array(z.string()).nullish(),
						})
						.nullish(),
					cancellationPolicy: z.string().nullish(),
					isGroupReservation: z.boolean().nullish(),
					isFullReservationData: z.boolean().nullish(),
					cancellationFee: numeric.nullish(),
				})
				.nullish(),
			stay: z
				.array(
					z.looseObject({
						listingId: reference.nullish(),
						parentListingId: reference.nullish(),
						ratePlanId: reference.nullish(),
						checkIn: z.string().nullish(),
						checkOut: z.string().nullish(),
						checkInDateLocalized: z.string().nullish(),
						checkOutDateLocalized: z.string().nullish(),
						guestsCount: numeric.nullish(),
						numberOfGuests: z
							.looseObject({
								numberOfChildren: numeric.nullish(),
								numberOfInfants: numeric.nullish(),
								numberOfPets: numeric.nullish(),
								numberOfAdults: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			propertyLock: z.looseObject({ locked: z.boolean().nullish() }).nullish(),
		}),
	),
	pagination: z
		.looseObject({
			skip: numeric.nullish(),
			limit: numeric.nullish(),
			hasMore: z.boolean().nullish(),
		})
		.nullish(),
});
const reservationsGetOutput = z.array(
	z.looseObject({
		_id: reference.nullish(),
		groupId: reference.nullish(),
		sendQuoteId: reference.nullish(),
		integrationId: reference.nullish(),
		status: z.string().nullish(),
		preApproveState: z.boolean().nullish(),
		stay: z.array(outStay).nullish(),
		bookerId: reference.nullish(),
		guests: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					assignedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		platform: z.string().nullish(),
		quoteId: reference.nullish(),
		accountId: reference.nullish(),
		source: z.string().nullish(),
		confirmedAt: z.string().nullish(),
		reservedAt: z.string().nullish(),
		reservedUntil: numeric.nullish(),
		canceledAt: z.string().nullish(),
		isAssigned: z.boolean().nullish(),
		moneyId: reference.nullish(),
		specialRequests: z.string().nullish(),
		keyCode: z.string().nullish(),
		alteredAt: z.string().nullish(),
		conversationId: reference.nullish(),
		conversationExternalId: reference.nullish(),
		transportation: z.json().nullish(),
		agentBooking: z.boolean().nullish(),
		reasonForVisit: z.string().nullish(),
		canceledBy: z.string().nullish(),
		cancellationReason: z.string().nullish(),
		cancellationNote: z.string().nullish(),
		guestStay: z
			.looseObject({
				doneBy: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
		pointOfSale: z.string().nullish(),
		creationInfo: z
			.looseObject({
				owner: z
					.looseObject({
						_id: z.union([z.json(), z.string()]).nullish(),
						fullName: z.string().nullish(),
						email: z.string().nullish(),
						phone: z.string().nullish(),
						locale: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		creationFlow: z.string().nullish(),
		origin: z.string().nullish(),
		originId: reference.nullish(),
		importedAt: z.string().nullish(),
		manuallyCreated: z.boolean().nullish(),
		uploadedAt: z.string().nullish(),
		unifiedId: reference.nullish(),
		channelMetadata: z
			.looseObject({
				channelMetadata: z.json().nullish(),
				merchantOfRecord: z.string().nullish(),
				externalReservationId: reference.nullish(),
				externalListingId: reference.nullish(),
				hotelId: reference.nullish(),
				stayId: reference.nullish(),
				hostRole: z.string().nullish(),
				loyaltyProgram: z.string().nullish(),
				createdAt: z.string().nullish(),
				confirmedAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				canceledAt: z.string().nullish(),
				canceledBy: z.string().nullish(),
				ratePlan: z
					.looseObject({
						name: z.string().nullish(),
						id: reference.nullish(),
						childId: reference.nullish(),
					})
					.nullish(),
				cancellationTerms: z
					.looseObject({
						penaltyAmount: z.string().nullish(),
						reasons: z.array(z.string()).nullish(),
					})
					.nullish(),
				cancellationPolicy: z.string().nullish(),
				isGroupReservation: z.boolean().nullish(),
				isFullReservationData: z.boolean().nullish(),
				cancellationFee: numeric.nullish(),
				guestContact: outGuestContact.nullish(),
			})
			.nullish(),
		guestPreferences: z
			.looseObject({
				guestPreferences: z
					.looseObject({ smoking: z.boolean().nullish() })
					.nullish(),
				smoking: z.boolean().nullish(),
			})
			.nullish(),
		ratePlans: z
			.array(
				z.looseObject({
					ratePlanId: reference.nullish(),
					name: z.string().nullish(),
					mealPlan: z.string().nullish(),
					isExternalModificationFound: z.boolean().nullish(),
					promotionData: z
						.looseObject({
							_id: z.json().nullish(),
							name: z.string().nullish(),
							externalPromotionId: reference.nullish(),
						})
						.nullish(),
					cancellationPolicy: z.string().nullish(),
					cancellationPolicyDescription: z.string().nullish(),
					cancellationFee: numeric.nullish(),
				}),
			)
			.nullish(),
		channelsSyncState: z
			.looseObject({
				channelsSyncState: z
					.looseObject({
						listing: z
							.looseObject({
								unlockOnListingId: reference.nullish(),
								syncMode: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				listing: z
					.looseObject({
						unlockOnListingId: reference.nullish(),
						syncMode: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		propertyLock: z
			.looseObject({
				locked: z.boolean().nullish(),
				lockedAt: z.string().nullish(),
				lockedBy: z.string().nullish(),
				lockedById: reference.nullish(),
			})
			.nullish(),
		isUsingVCC: z.boolean().nullish(),
		createdAt: z.string().nullish(),
		bookingDate: z.string().nullish(),
		customFields: z
			.array(
				z.looseObject({
					_id: reference.nullish(),
					fieldId: reference.nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		notes: outNote2.nullish(),
		confirmationCode: z.string().nullish(),
	}),
);
const reservationsCreateOutput = outConfirmed;
const reservationsCreateFromQuoteOutput = outConfirmed;
const reservationsUpdateStatusOutput = z.looseObject({
	reservationId: reference.nullish(),
	status: z.string().nullish(),
	reservedUntil: numeric.nullish(),
});
const reservationsUpdateDatesOutput = z.looseObject({
	reservationId: reference.nullish(),
	money: outMoney.nullish(),
	creationTime: z.string().nullish(),
	checkInDate: z.string().nullish(),
	checkOutDate: z.string().nullish(),
});
const reservationsUpdateGuestCountOutput = z.looseObject({
	reservationId: reference.nullish(),
	money: outMoney.nullish(),
	guestsCount: numeric.nullish(),
	numberOfGuests: z
		.looseObject({
			numberOfChildren: numeric.nullish(),
			numberOfInfants: numeric.nullish(),
			numberOfPets: numeric.nullish(),
			numberOfAdults: numeric.nullish(),
		})
		.nullish(),
});
const reservationsRelocateOutput = z.looseObject({
	reservationId: reference.nullish(),
	money: outMoney.nullish(),
	listingId: reference.nullish(),
	unitId: reference.nullish(),
	unitTypeId: reference.nullish(),
});
const reservationsCreateMidStayOutput = z.looseObject({
	_id: reference.nullish(),
	integrationId: reference.nullish(),
	stay: z.array(outStay).nullish(),
	bookerId: reference.nullish(),
	platform: z.string().nullish(),
	quoteId: reference.nullish(),
	accountId: reference.nullish(),
	source: z.string().nullish(),
	confirmedAt: z.string().nullish(),
	moneyId: reference.nullish(),
	alteredAt: z.string().nullish(),
	conversationId: reference.nullish(),
	guestStay: z
		.looseObject({
			doneBy: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	creationFlow: z.string().nullish(),
	createdAt: z.string().nullish(),
	customFields: z
		.array(
			z.looseObject({
				_id: reference.nullish(),
				fieldId: reference.nullish(),
				value: z.json().nullish(),
			}),
		)
		.nullish(),
	status: z.string().nullish(),
	confirmationCode: z.string().nullish(),
});
const reservationsUpdateSourceOutput = z.looseObject({
	reservationId: reference.nullish(),
	money: outMoney.nullish(),
	source: z.string().nullish(),
	pointOfSale: z.string().nullish(),
});
const reservationsUpdateGuestStayOutput = z.json();
const reservationsUpdateNotesOutput = z.looseObject({
	reservationId: reference.nullish(),
	notes: z.json().nullish(),
});
const reservationsUpdateTravelInformationOutput = z.looseObject({
	reservationId: reference.nullish(),
	transportation: outTransportation.nullish(),
	reasonForVisit: z.string().nullish(),
	agentBooking: z.boolean().nullish(),
});
const reservationsUpdateBookingDateOutput = z.looseObject({
	reservationId: reference.nullish(),
	bookingDate: z.string().nullish(),
});
const reservationsUpdateConfirmationCodeOutput = z.looseObject({
	reservationId: reference.nullish(),
	confirmationCode: z.string().nullish(),
});
const reservationsLockPropertyOutput = z.looseObject({
	reservationId: reference.nullish(),
	propertyLock: z.looseObject({ locked: z.boolean().nullish() }).nullish(),
});
const reservationsUnlockPropertyOutput = z.looseObject({
	reservationId: reference.nullish(),
	propertyLock: z.looseObject({ locked: z.boolean().nullish() }).nullish(),
});
const reservationsApproveOutput = z.json();
const reservationsDeclineOutput = z.json();
const reservationsPreApproveOutput = z.json();
const reservationsRequestCancellationOutput = z.json();
const reservationsListLogsOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			logId: reference.nullish(),
			event: z.string().nullish(),
			at: z.string().nullish(),
			by: z.string().nullish(),
			label: z.string().nullish(),
			source: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			activityType: numeric.nullish(),
		}),
	),
});
const reservationsListGuestsOutput = z.array(
	z.looseObject({ _id: reference.nullish(), type: z.string().nullish() }),
);
const reservationsAssignGuestOutput = z.looseObject({
	_id: reference.nullish(),
	type: z.string().nullish(),
});
const reservationsUnassignGuestOutput = z.looseObject({
	_id: reference.nullish(),
});
const reservationsGetFolioBalancesOutput = z.looseObject({
	currency: z.string().nullish(),
	balance: numeric.nullish(),
	ledgers: z
		.array(
			z.looseObject({ name: z.string().nullish(), balance: numeric.nullish() }),
		)
		.nullish(),
});
const reservationCommentsListOutput = z.looseObject({
	comments: z.array(outComment).nullish(),
	meta: z
		.looseObject({
			total: numeric.nullish(),
			limit: numeric.nullish(),
			skip: numeric.nullish(),
		})
		.nullish(),
});
const reservationCommentsCreateOutput = outComment;
const reservationCommentsCreateWithMentionsOutput = outComment;
const reservationCommentsUpdateOutput = outComment;
const reservationCommentsDeleteOutput = z.null();
const reservationCustomFieldsListOutput = z.looseObject({
	reservationId: reference.nullish(),
	customFields: z
		.array(
			z.looseObject({
				_id: reference.nullish(),
				fieldId: reference.nullish(),
				value: z.json().nullish(),
			}),
		)
		.nullish(),
});
const reservationCustomFieldsGetOutput = z.looseObject({
	reservationId: reference.nullish(),
	customField: z
		.looseObject({
			_id: reference.nullish(),
			fieldId: reference.nullish(),
			value: z.json().nullish(),
		})
		.nullish(),
});
const reservationCustomFieldsUpdateOutput = z.looseObject({
	reservationId: reference.nullish(),
	customFields: z
		.array(
			z.looseObject({
				_id: reference.nullish(),
				fieldId: reference.nullish(),
				value: z.json().nullish(),
			}),
		)
		.nullish(),
});
const reservationCustomFieldsDeleteOutput = z.looseObject({
	reservationId: reference.nullish(),
	customFields: z
		.array(
			z.looseObject({
				_id: reference.nullish(),
				fieldId: reference.nullish(),
				value: z.json().nullish(),
			}),
		)
		.nullish(),
});
const reservationReportsSearchOutput = z.looseObject({
	results: z.array(
		z.looseObject({
			reservationId: reference.nullish(),
			confirmationCode: z.string().nullish(),
			status: z.string().nullish(),
			guestId: reference.nullish(),
			checkIn: z.string().nullish(),
			checkInDate: z.string().nullish(),
			checkInTime: z.string().nullish(),
			checkOut: z.string().nullish(),
			checkOutDate: z.string().nullish(),
			checkOutTime: z.string().nullish(),
			source: z.string().nullish(),
			channel: z.string().nullish(),
			createdAt: z.string().nullish(),
			stay: z
				.array(
					z.looseObject({
						listingId: reference.nullish(),
						parentListingId: reference.nullish(),
						ratePlanId: reference.nullish(),
						checkInDateLocalized: z.string().nullish(),
						checkOutDateLocalized: z.string().nullish(),
						unitTypeName: z.string().nullish(),
					}),
				)
				.nullish(),
			pointOfSale: z.string().nullish(),
			guestStay: z
				.looseObject({
					status: z.string().nullish(),
					updatedAt: z.string().nullish(),
				})
				.nullish(),
			customFields: z
				.array(
					z.looseObject({
						fieldId: z.json().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			groupId: reference.nullish(),
			uploadedAt: z.string().nullish(),
			money: z
				.looseObject({
					fareAccommodation: numeric.nullish(),
					currency: z.string().nullish(),
					hostPayout: numeric.nullish(),
					balanceDue: numeric.nullish(),
					totalPaymentFees: numeric.nullish(),
					totalFees: numeric.nullish(),
					isFullyPaid: z.boolean().nullish(),
					fareAccommodationAdjusted: numeric.nullish(),
					fareAccommodationAdjustment: numeric.nullish(),
					fareAccommodationDiscount: numeric.nullish(),
					fareCleaning: numeric.nullish(),
					subTotalPrice: numeric.nullish(),
					hostServiceFee: numeric.nullish(),
					hostServiceFeeTax: numeric.nullish(),
					hostServiceFeeIncTax: numeric.nullish(),
					netIncomeFormula: numeric.nullish(),
					netIncome: numeric.nullish(),
					commissionFormula: numeric.nullish(),
					commission: numeric.nullish(),
					commissionTaxPercentage: numeric.nullish(),
					commissionTax: numeric.nullish(),
					commissionIncTax: numeric.nullish(),
					ownerRevenue: numeric.nullish(),
					totalTaxes: numeric.nullish(),
					invoiceItems: z
						.array(
							z.looseObject({
								_id: z.json().nullish(),
								type: z.string().nullish(),
								title: z.string().nullish(),
								normalType: z.string().nullish(),
								secondIdentifier: z.string().nullish(),
								currency: z.string().nullish(),
								amount: numeric.nullish(),
								baseAmount: numeric.nullish(),
								isLocked: z.boolean().nullish(),
								metadata: z
									.looseObject({
										text: z.string().nullish(),
										taxDescription: z.string().nullish(),
										percent: z.string().nullish(),
									})
									.nullish(),
								tags: z.array(z.string()).nullish(),
								isUpsellFee: z.boolean().nullish(),
								logs: z
									.looseObject({
										createdAt: z.string().nullish(),
										updatedAt: z.string().nullish(),
										createdBy: z.string().nullish(),
										updatedBy: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					payments: z
						.array(
							z.looseObject({
								confirmationCode: z.string().nullish(),
								amount: numeric.nullish(),
								currency: z.string().nullish(),
								paymentMethodId: z.json().nullish(),
								createdAt: z.string().nullish(),
								isAuthorizationHold: z.boolean().nullish(),
								paymentMethod: z
									.looseObject({
										last4: z.string().nullish(),
										method: z.string().nullish(),
									})
									.nullish(),
								paymentProvider: z
									.looseObject({ accountName: z.string().nullish() })
									.nullish(),
								paymentMethodStatus: z.string().nullish(),
								shouldBePaidAt: z.string().nullish(),
								status: z.string().nullish(),
								transactionType: z.string().nullish(),
							}),
						)
						.nullish(),
					totalPaid: numeric.nullish(),
					totalGuestPayout: numeric.nullish(),
					totalRefunded: numeric.nullish(),
					guestFeeBase: numeric.nullish(),
					guestFeeVat: numeric.nullish(),
					ownerRevenueLegacy: numeric.nullish(),
					coupon: z
						.looseObject({
							valueSaved: numeric.nullish(),
							discountValue: numeric.nullish(),
							code: z.string().nullish(),
							description: z.string().nullish(),
						})
						.nullish(),
					paymentProviderIds: z.array(z.json()).nullish(),
					isUsingVCC: z.boolean().nullish(),
					sourceUpdatedAt: z.string().nullish(),
					ownerRevenueSourceUpdatedAt: z.string().nullish(),
				})
				.nullish(),
			listing: z
				.looseObject({
					nickname: z.string().nullish(),
					type: z.string().nullish(),
					timezone: z.string().nullish(),
					isListed: z.boolean().nullish(),
					isActive: z.boolean().nullish(),
					picture: z.looseObject({ large: z.string().nullish() }).nullish(),
					bedrooms: numeric.nullish(),
					bathrooms: numeric.nullish(),
					beds: numeric.nullish(),
					address: z
						.looseObject({
							full: z.string().nullish(),
							city: z.string().nullish(),
							zipcode: z.string().nullish(),
						})
						.nullish(),
					publishedAddress: z
						.looseObject({
							full: z.string().nullish(),
							city: z.string().nullish(),
							zipcode: z.string().nullish(),
						})
						.nullish(),
					title: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					propertyType: z.string().nullish(),
					roomType: z.string().nullish(),
					accommodates: numeric.nullish(),
					areaSquareFeet: numeric.nullish(),
					cleaningInstructions: z.string().nullish(),
					cleaningStatus: z.string().nullish(),
					earlyCheckIn: z
						.looseObject({
							blockDay: z.boolean().nullish(),
							start: z.string().nullish(),
						})
						.nullish(),
					lateCheckOut: z
						.looseObject({
							blockDay: z.boolean().nullish(),
							start: z.string().nullish(),
						})
						.nullish(),
					defaultCheckInTime: z.string().nullish(),
					defaultCheckOutTime: z.string().nullish(),
					customFields: z
						.array(
							z.looseObject({
								fieldId: z.json().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			listingId: reference.nullish(),
			guest: z
				.looseObject({
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					fullName: z.string().nullish(),
					phone: z.string().nullish(),
					phones: z.array(z.string()).nullish(),
					email: z.string().nullish(),
					emails: z.array(z.string()).nullish(),
					hometown: z.string().nullish(),
					notes: z.string().nullish(),
					maritalStatus: z.string().nullish(),
					gender: z.string().nullish(),
					pronouns: z.string().nullish(),
					birthday: z.string().nullish(),
					preferredLanguage: z.string().nullish(),
					kids: numeric.nullish(),
					interests: z.array(z.string()).nullish(),
					allergies: z.array(z.string()).nullish(),
					dietaryPreferences: z.array(z.string()).nullish(),
					goodToKnowNotes: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					nationality: z.string().nullish(),
					passportNumber: z.string().nullish(),
					identityNumber: z.string().nullish(),
					pictures: z
						.array(
							z.looseObject({
								thumbnail: z.string().nullish(),
								large: z.string().nullish(),
								regular: z.string().nullish(),
							}),
						)
						.nullish(),
					address: z
						.looseObject({
							country: z.string().nullish(),
							city: z.string().nullish(),
							street: z.string().nullish(),
							zipCode: z.string().nullish(),
							countryCode: z.string().nullish(),
							state: z.string().nullish(),
							fullAddress: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			numberOfGuests: z
				.looseObject({
					numberOfAdults: numeric.nullish(),
					numberOfChildren: numeric.nullish(),
					numberOfInfants: numeric.nullish(),
					numberOfPets: numeric.nullish(),
				})
				.nullish(),
			numberOfNights: numeric.nullish(),
			guestsCount: numeric.nullish(),
			confirmationDate: z.string().nullish(),
			cancelationDate: z.string().nullish(),
			alterationDate: z.string().nullish(),
			channelCreationDate: z.string().nullish(),
			importDate: z.string().nullish(),
			cancelationReason: z.string().nullish(),
			cancellationNote: z.string().nullish(),
			canceledBy: z.string().nullish(),
			createdBy: z.string().nullish(),
			accounting: z
				.looseObject({
					folioStatus: z.string().nullish(),
					balances: z
						.looseObject({
							advancedDeposit: numeric.nullish(),
							cash: numeric.nullish(),
							accountsPayable: numeric.nullish(),
							owners: numeric.nullish(),
						})
						.nullish(),
					analytics: z
						.looseObject({
							ownerRevenue: numeric.nullish(),
							ownerRevenueInAccountCurrency: numeric.nullish(),
							commission: numeric.nullish(),
							commissionInAccountCurrency: numeric.nullish(),
							cmsCharge: numeric.nullish(),
							netRentalIncome: numeric.nullish(),
						})
						.nullish(),
					minOwnerStatementDate: z.string().nullish(),
					recognizedChargesCount: numeric.nullish(),
					syncedAt: z.string().nullish(),
					processedBusinessModels: z
						.array(
							z.looseObject({
								versionId: reference.nullish(),
								nameAndVersion: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			groupReservation: z
				.looseObject({
					_id: z.json().nullish(),
					name: z.string().nullish(),
					confirmationCode: z.string().nullish(),
					createdAt: z.string().nullish(),
					booker: z
						.looseObject({
							fullName: z.string().nullish(),
							pictures: z
								.array(
									z.looseObject({
										thumbnail: z.string().nullish(),
										large: z.string().nullish(),
										regular: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			guestApp: z
				.looseObject({
					autoComplyStatus: z.string().nullish(),
					checkInStatus: z.string().nullish(),
				})
				.nullish(),
			account: z
				.looseObject({ _id: z.json().nullish(), name: z.string().nullish() })
				.nullish(),
			inquiry: z
				.looseObject({
					_id: z.json().nullish(),
					status: z.string().nullish(),
					rates: z
						.looseObject({
							ratePlans: z
								.array(
									z.looseObject({
										ratePlan: z
											.array(
												z.looseObject({
													_id: reference.nullish(),
													name: z.string().nullish(),
													mealPlans: z.array(z.string()).nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			integration: z
				.looseObject({
					_id: z.json().nullish(),
					platform: z.string().nullish(),
					nickname: z.string().nullish(),
					airbnb2: z
						.looseObject({
							cancellationData: z
								.looseObject({
									isSuccessful: z.boolean().nullish(),
									details: z
										.looseObject({
											reason: z.string().nullish(),
											subReason: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							alterationsData: z.json().nullish(),
							cancellationPolicy: z.string().nullish(),
						})
						.nullish(),
					bookingCom: z
						.looseObject({ reservationId: reference.nullish() })
						.nullish(),
				})
				.nullish(),
			ratePlan: z
				.looseObject({
					name: z.string().nullish(),
					cancellationPolicy: z.string().nullish(),
					mealPlan: z.string().nullish(),
					promotionData: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
				})
				.nullish(),
			preCancelationMoney: z
				.looseObject({
					fareAccommodation: numeric.nullish(),
					hostPayout: numeric.nullish(),
					fareCleaning: numeric.nullish(),
					hostServiceFee: numeric.nullish(),
				})
				.nullish(),
			sharedInvoice: z
				.looseObject({
					status: z.string().nullish(),
					sentAt: z.string().nullish(),
					paidAt: z.string().nullish(),
				})
				.nullish(),
			specificSource: z
				.looseObject({
					businessName: z.string().nullish(),
					guestyDomain: z.string().nullish(),
					customDomain: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			transportationMethods: z
				.looseObject({
					train: z.boolean().nullish(),
					car: z.boolean().nullish(),
					flight: z.boolean().nullish(),
					other: z.boolean().nullish(),
					publicTransport: z.boolean().nullish(),
					flightNumber: z.string().nullish(),
				})
				.nullish(),
			reasonForVisit: z.string().nullish(),
			plannedArrival: z.string().nullish(),
			plannedDeparture: z.string().nullish(),
			localTime: z
				.looseObject({
					checkIn: z.string().nullish(),
					checkInWithPlannedArrival: z.string().nullish(),
					checkOut: z.string().nullish(),
					checkOutWithPlannedDeparture: z.string().nullish(),
					plannedArrival: z.string().nullish(),
					plannedDeparture: z.string().nullish(),
					importDate: z.string().nullish(),
					uploadDate: z.string().nullish(),
					creationDate: z.string().nullish(),
					channelCreationDate: z.string().nullish(),
					confirmationDate: z.string().nullish(),
					alterationDate: z.string().nullish(),
					cancelationDate: z.string().nullish(),
					bookingDate: z.string().nullish(),
					guestsReviewCreatedAt: z.string().nullish(),
					groupCreationDate: z.string().nullish(),
					sharedInvoice: z
						.looseObject({
							sentAt: z.string().nullish(),
							paidAt: z.string().nullish(),
						})
						.nullish(),
					guestStay: z
						.looseObject({ updatedAt: z.string().nullish() })
						.nullish(),
				})
				.nullish(),
			uploadShortId: reference.nullish(),
			cleaningNotes: z.string().nullish(),
			guestNotes: z.string().nullish(),
			otherNotes: z.string().nullish(),
			keyCode: z.string().nullish(),
			specialRequests: z.string().nullish(),
		}),
	),
	pagination: z
		.looseObject({
			skip: numeric.nullish(),
			limit: numeric.nullish(),
			hasMore: z.boolean().nullish(),
		})
		.nullish(),
});
const reservationReportsGetByViewOutput = z.looseObject({
	results: z.array(z.union([z.string(), z.record(z.string(), z.json())])),
	total: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	viewId: reference.nullish(),
});
const reservationReportsGetCsvByViewOutput = z.string();
const reviewsListOutput = z.looseObject({
	isRawResponse: z.boolean().nullish(),
	data: z.json(),
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	error: z
		.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
			data: z.json().nullish(),
		})
		.nullish(),
});
const reviewsGetOutput = outCustomChannelReview;
const reviewsGetAveragesOutput = z.looseObject({
	listingId: reference.nullish(),
	avg: numeric.nullish(),
	total: numeric.nullish(),
});
const reviewsPublishReplyOutput = outCustomChannelReview;
const reviewsListCustomChannelsOutput = z.looseObject({
	customChannelNames: z.array(z.string()).nullish(),
});
const reviewsCreateCustomChannelOutput = z.json();
const reviewsPublishCustomReviewOutput = outCustomChannelReview;
const roomPhotosListOutput = z.looseObject({
	propertyId: reference.nullish(),
	roomPhotos: z.array(outRoomPhoto).nullish(),
});
const roomPhotosGetOutput = z.looseObject({
	_id: reference.nullish(),
	accountId: reference.nullish(),
	spaceId: reference.nullish(),
	photoId: reference.nullish(),
	photoUrl: z.string().nullish(),
});
const roomPhotosAssignOutput = z.looseObject({
	propertyId: reference.nullish(),
	roomPhotos: z.array(outRoomPhoto).nullish(),
});
const roomPhotosUnassignOutput = z.looseObject({
	propertyId: reference.nullish(),
	roomPhotos: z.array(outRoomPhoto).nullish(),
});
const roomsListBedTypesOutput = z.array(z.string());
const roomsListRoomTypesOutput = z.array(z.string());
const roomsListForListingOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	spaces: z.array(outSpace).nullish(),
	bedroomsAllowed: z.boolean().nullish(),
	bathrooms: z
		.looseObject({ SHARED: numeric.nullish(), PRIVATE: numeric.nullish() })
		.nullish(),
});
const roomsListForComplexOutput = z.looseObject({
	complexId: reference.nullish(),
	unitTypeSpaces: z
		.array(
			z.looseObject({
				unitTypeId: reference.nullish(),
				spaces: z.array(outSpace).nullish(),
				bedroomsAllowed: z.boolean().nullish(),
				bathrooms: z
					.looseObject({
						SHARED: numeric.nullish(),
						PRIVATE: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const roomsCreateOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	spaces: z.array(outSpace).nullish(),
	bedroomsAllowed: z.boolean().nullish(),
	bathrooms: z
		.looseObject({ SHARED: numeric.nullish(), PRIVATE: numeric.nullish() })
		.nullish(),
});
const roomsUpdateDetailsOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	spaces: z.array(outSpace).nullish(),
	bedroomsAllowed: z.boolean().nullish(),
	bathrooms: z
		.looseObject({ SHARED: numeric.nullish(), PRIVATE: numeric.nullish() })
		.nullish(),
});
const roomsUpdateBedsOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	spaces: z.array(outSpace).nullish(),
	bedroomsAllowed: z.boolean().nullish(),
	bathrooms: z
		.looseObject({ SHARED: numeric.nullish(), PRIVATE: numeric.nullish() })
		.nullish(),
});
const roomsDeleteOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	spaces: z.array(outSpace).nullish(),
	bedroomsAllowed: z.boolean().nullish(),
	bathrooms: z
		.looseObject({ SHARED: numeric.nullish(), PRIVATE: numeric.nullish() })
		.nullish(),
});
const savedRepliesListOutput = z.looseObject({
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	results: z.array(
		z.looseObject({
			question: z.string().nullish(),
			answer: z.string().nullish(),
			applyWhenHasBooking: z.boolean().nullish(),
			applyWhenNoBooking: z.boolean().nullish(),
			isAbstract: z.boolean().nullish(),
			type: z.string().nullish(),
			language: z.string().nullish(),
			excludeListingIds: z.array(z.string()).nullish(),
			listingsIds: z.array(z.string()).nullish(),
			folder: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			filters: z
				.looseObject({
					_id: reference.nullish(),
					field: z.string().nullish(),
					operator: z.string().nullish(),
					value: z.array(z.string()).nullish(),
				})
				.nullish(),
			accountId: reference.nullish(),
			_id: reference.nullish(),
		}),
	),
});
const savedRepliesListForListingOutput = z.looseObject({
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
	results: z.array(z.looseObject({ _id: reference.nullish() })),
	question: z.string().nullish(),
	answer: z.string().nullish(),
	applyWhenHasBooking: z.boolean().nullish(),
	applyWhenNoBooking: z.boolean().nullish(),
	isAbstract: z.boolean().nullish(),
	type: z.string().nullish(),
	language: z.string().nullish(),
	excludeListingIds: z.array(z.string()).nullish(),
	listingsIds: z.array(z.string()).nullish(),
	folder: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	filters: z
		.looseObject({
			_id: reference.nullish(),
			field: z.string().nullish(),
			operator: z.string().nullish(),
			value: z.array(z.string()).nullish(),
		})
		.nullish(),
	accountId: reference.nullish(),
	_id: reference.nullish(),
});
const savedRepliesGetOutput = z.looseObject({
	__v: numeric.nullish(),
	question: z.string().nullish(),
	answer: z.string().nullish(),
	applyWhenHasBooking: z.boolean().nullish(),
	applyWhenNoBooking: z.boolean().nullish(),
	isAbstract: z.boolean().nullish(),
	type: z.string().nullish(),
	language: z.string().nullish(),
	excludeListingIds: z.array(z.string()).nullish(),
	listingsIds: z.array(z.string()).nullish(),
	folder: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	filters: z
		.union([
			z.looseObject({
				_id: reference.nullish(),
				field: z.string().nullish(),
				operator: z.string().nullish(),
				value: z.array(z.string()).nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	accountId: reference.nullish(),
	_id: reference.nullish(),
});
const savedRepliesCreateOutput = z.looseObject({
	question: z.string().nullish(),
	answer: z.string().nullish(),
	applyWhenHasBooking: z.boolean().nullish(),
	applyWhenNoBooking: z.boolean().nullish(),
	isAbstract: z.boolean().nullish(),
	type: z.string().nullish(),
	language: z.string().nullish(),
	excludeListingIds: z.array(z.string()).nullish(),
	listingsIds: z.array(z.string()).nullish(),
	folder: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	filters: z
		.union([
			z.looseObject({
				_id: reference.nullish(),
				field: z.string().nullish(),
				operator: z.string().nullish(),
				value: z.array(z.string()).nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	accountId: reference.nullish(),
	_id: reference.nullish(),
});
const savedRepliesUpdateOutput = z.looseObject({
	question: z.string().nullish(),
	answer: z.string().nullish(),
	applyWhenHasBooking: z.boolean().nullish(),
	applyWhenNoBooking: z.boolean().nullish(),
	isAbstract: z.boolean().nullish(),
	type: z.string().nullish(),
	language: z.string().nullish(),
	excludeListingIds: z.array(z.string()).nullish(),
	listingsIds: z.array(z.string()).nullish(),
	folder: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	filters: z
		.union([
			z.looseObject({
				_id: reference.nullish(),
				field: z.string().nullish(),
				operator: z.string().nullish(),
				value: z.array(z.string()).nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	accountId: reference.nullish(),
	_id: reference.nullish(),
});
const savedRepliesDeleteOutput = z.null();
const tasksListOutput = z.union([
	z.array(
		z.looseObject({
			status: z.looseObject({ children: z.string().nullish() }).nullish(),
			taskTitle: z.looseObject({ children: z.string().nullish() }).nullish(),
			type: z
				.union([
					z.looseObject({ children: z.string().nullish() }),
					z.record(z.string(), z.json()),
				])
				.nullish(),
			shortTaskId: z.array(z.json()).nullish(),
			listing: z
				.looseObject({
					listingId: reference.nullish(),
					img: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			reservation: z.json().nullish(),
			scheduledFor: z
				.looseObject({
					startTime: z.string().nullish(),
					canStartAfter: z.string().nullish(),
					mustFinishBefore: z.string().nullish(),
				})
				.nullish(),
			endTime: z.looseObject({ date: z.string().nullish() }).nullish(),
			canStartAfter: z.looseObject({ date: z.string().nullish() }).nullish(),
			mustFinishBefore: z.looseObject({ date: z.string().nullish() }).nullish(),
			assignee: z
				.looseObject({
					taskId: reference.nullish(),
					assigneeId: reference.nullish(),
					picture: z.string().nullish(),
				})
				.nullish(),
			id: reference.nullish(),
		}),
	),
	z.looseObject({
		results: z.array(
			z.looseObject({
				status: z.looseObject({ children: z.string().nullish() }).nullish(),
				taskTitle: z.looseObject({ children: z.string().nullish() }).nullish(),
				type: z
					.union([
						z.looseObject({ children: z.string().nullish() }),
						z.record(z.string(), z.json()),
					])
					.nullish(),
				shortTaskId: z.array(z.json()).nullish(),
				listing: z
					.looseObject({
						listingId: reference.nullish(),
						img: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				reservation: z.json().nullish(),
				scheduledFor: z
					.looseObject({
						startTime: z.string().nullish(),
						canStartAfter: z.string().nullish(),
						mustFinishBefore: z.string().nullish(),
					})
					.nullish(),
				endTime: z.looseObject({ date: z.string().nullish() }).nullish(),
				canStartAfter: z.looseObject({ date: z.string().nullish() }).nullish(),
				mustFinishBefore: z
					.looseObject({ date: z.string().nullish() })
					.nullish(),
				assignee: z
					.looseObject({
						taskId: reference.nullish(),
						assigneeId: reference.nullish(),
						picture: z.string().nullish(),
					})
					.nullish(),
				id: reference.nullish(),
			}),
		),
	}),
]);
const tasksGetOutput = outTaskId;
const tasksCreateOutput = outTaskId;
const tasksCreateWithExpensesOutput = outTaskId;
const tasksUpdateOutput = outTaskId;
const tasksDeleteOutput = outTaskId;
const taxesListForAccountOutput = z.array(outTaxe);
const taxesListForListingOutput = z.array(outTaxe);
const taxesListEffectiveOutput = z.array(outTaxe);
const taxesGetLevelOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	accountId: reference.nullish(),
	levelEntityType: z.string().nullish(),
});
const taxesSetLevelOutput = z.looseObject({
	unitTypeId: reference.nullish(),
	accountId: reference.nullish(),
	levelEntityType: z.string().nullish(),
});
const taxesCreateOutput = outTaxe;
const taxesUpdateOutput = outTaxe;
const taxesDeleteOutput = z.null();
const usersListOutput = z.looseObject({
	count: numeric.nullish(),
	fields: z.string().nullish(),
	sort: z.string().nullish(),
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	results: z.array(outUser),
});
const usersGetOutput = outUser;
const usersCreateOutput = outUser;
const usersUpdateOutput = outUser;
const usersDeleteOutput = z.null();
const usersListRolesOutput = z.looseObject({
	roles: z.array(outRole).nullish(),
});
const usersGetRolesOutput = z.array(outRole);
const usersAssignRolesOutput = z.json();
const usersGetScopeOutput = z.looseObject({
	allAssigned: z.boolean().nullish(),
	listingIds: z.array(z.string()).nullish(),
});
const usersAssignScopeOutput = z.looseObject({
	allAssigned: z.boolean().nullish(),
	assignedListingIds: z.array(z.string()).nullish(),
});
const vendorsListOutput = z.looseObject({
	count: numeric.nullish(),
	results: z.array(outResult),
});
const vendorsGetOutput = outResult;
const vendorsCreateOutput = outVendor;
const vendorsCreateWithPayoutOutput = outVendor;
const vendorsUpdateOutput = outVendor;
const vendorsUpdatePayoutOutput = outVendor;
const virtualToursGetOutput = z.looseObject({
	propertyId: reference.nullish(),
	virtualTour: z
		.looseObject({
			url: z.string().nullish(),
			updatedAt: z.string().nullish(),
			updatedBy: z.string().nullish(),
		})
		.nullish(),
});
const virtualToursCreateOutput = z.json();
const virtualToursUpdateOutput = z.looseObject({
	propertyId: reference.nullish(),
	virtualTour: z
		.looseObject({
			url: z.string().nullish(),
			updatedAt: z.string().nullish(),
			updatedBy: z.string().nullish(),
		})
		.nullish(),
});
const virtualToursDeleteOutput = z.looseObject({
	propertyId: reference.nullish(),
	virtualTour: z
		.looseObject({
			url: z.string().nullish(),
			updatedAt: z.string().nullish(),
			updatedBy: z.string().nullish(),
		})
		.nullish(),
});
const accountingListCategoriesOutput = z.looseObject({
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	current: numeric.nullish(),
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			createdByUser: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
});
const accountingListDisbursementsOutput = z.looseObject({
	data: z.array(outData2),
	count: numeric.nullish(),
	limit: numeric.nullish(),
	skip: numeric.nullish(),
});
const accountingGetDisbursementOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		payoutDate: z.string().nullish(),
		createdAt: z.string().nullish(),
		entityName: z.string().nullish(),
		cashAccount: z.string().nullish(),
		checkNumber: z.string().nullish(),
		payoutMethod: z.string().nullish(),
		payoutStatus: z.string().nullish(),
		referenceNumber: z.string().nullish(),
		accountNumber: z.string().nullish(),
		bankNumber: z.string().nullish(),
	}),
});
const accountingSearchJournalEntriesOutput = z.looseObject({
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	current: numeric.nullish(),
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			transactionId: reference.nullish(),
			date: z.string().nullish(),
			description: z.string().nullish(),
			ledger: z.string().nullish(),
			guest: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			vendor: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			owner: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			amount: z
				.looseObject({
					value: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			name: z.string().nullish(),
			listing: z
				.looseObject({
					href: z.string().nullish(),
					title: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
			chargeType: z.string().nullish(),
			reservationConfirmationCode: z
				.looseObject({
					href: z.string().nullish(),
					title: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
			paymentConfirmationCode: z.string().nullish(),
			chargeCode: z.string().nullish(),
			trigger: z.string().nullish(),
			attachments: z.array(outAttachment6).nullish(),
			recognized: z.boolean().nullish(),
		}),
	),
});
const accountingSearchAllJournalEntriesOutput = z.looseObject({
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	current: numeric.nullish(),
	total: numeric.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			transactionId: reference.nullish(),
			date: z.string().nullish(),
			description: z.string().nullish(),
			ledger: z.string().nullish(),
			guest: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			vendor: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			owner: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			amount: z
				.looseObject({
					value: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			name: z.string().nullish(),
			listing: z
				.looseObject({
					href: z.string().nullish(),
					title: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
			chargeType: z.string().nullish(),
			reservationConfirmationCode: z
				.looseObject({
					href: z.string().nullish(),
					title: z.string().nullish(),
					target: z.string().nullish(),
				})
				.nullish(),
			paymentConfirmationCode: z.string().nullish(),
			chargeCode: z.string().nullish(),
			trigger: z.string().nullish(),
			attachments: z.array(outAttachment6).nullish(),
			recognized: z.boolean().nullish(),
			category: z.string().nullish(),
		}),
	),
});
const accountingCreateOwnerChargeOutput = z.json();
const accountingCreateOwnerChargeForListingOutput = z.json();
const accountingCreateExpenseOutput = z.json();
const accountingCreateExpenseForListingOutput = z.json();
const businessModelsListLightOutput = z.looseObject({
	skip: numeric.nullish(),
	limit: numeric.nullish(),
	count: numeric.nullish(),
	list: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				listingsCount: numeric.nullish(),
				name: z.string().nullish(),
				modifier: z.string().nullish(),
				activationDate: z.string().nullish(),
				createdAt: z.string().nullish(),
				category: z.string().nullish(),
				assignedListings: z
					.array(
						z.looseObject({
							listingId: reference.nullish(),
							assignmentType: z.string().nullish(),
							assignedAt: z.string().nullish(),
							activationDate: z.string().nullish(),
						}),
					)
					.nullish(),
				assignedListingsTruncated: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const businessModelsUpdateCategoryOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	listingsCount: numeric.nullish(),
	name: z.string().nullish(),
	modifier: z.string().nullish(),
	activationDate: z.string().nullish(),
	createdAt: z.string().nullish(),
	category: z.string().nullish(),
});
const businessModelsAssignListingsOutput = z.looseObject({
	message: z.string().nullish(),
});
const businessModelsListOutput = z.looseObject({
	nextCursor: z.string().nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			version: numeric.nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			updatedAt: z.string().nullish(),
			pillars: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						pillarType: z.string().nullish(),
						title: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const businessModelsGetOutput = z.looseObject({
	businessModel: z
		.looseObject({
			id: reference.nullish(),
			customerAccountId: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			category: z.string().nullish(),
			version: numeric.nullish(),
			status: z.string().nullish(),
			scopeMode: z.string().nullish(),
			nriCalculationBasis: z.string().nullish(),
			includeGstAndVatForAf: z.boolean().nullish(),
			minimumPmcCommission: z.string().nullish(),
			activationDate: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			createdByUserId: reference.nullish(),
			createdByUser: z.string().nullish(),
			pillars: z.array(outPillar2).nullish(),
		})
		.nullish(),
});
const businessModelsCreateOutput = z.looseObject({
	businessModel: z
		.looseObject({
			id: reference.nullish(),
			customerAccountId: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			category: z.string().nullish(),
			version: numeric.nullish(),
			status: z.string().nullish(),
			scopeMode: z.string().nullish(),
			nriCalculationBasis: z.string().nullish(),
			includeGstAndVatForAf: z.boolean().nullish(),
			minimumPmcCommission: z.string().nullish(),
			activationDate: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			createdByUserId: reference.nullish(),
			createdByUser: z.string().nullish(),
			pillars: z.array(outPillar2).nullish(),
		})
		.nullish(),
});
const businessModelsUpdateOutput = z.looseObject({
	businessModel: z
		.looseObject({
			id: reference.nullish(),
			customerAccountId: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			category: z.string().nullish(),
			version: numeric.nullish(),
			status: z.string().nullish(),
			scopeMode: z.string().nullish(),
			nriCalculationBasis: z.string().nullish(),
			includeGstAndVatForAf: z.boolean().nullish(),
			minimumPmcCommission: z.string().nullish(),
			activationDate: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			createdByUserId: reference.nullish(),
			createdByUser: z.string().nullish(),
			pillars: z.array(outPillar2).nullish(),
		})
		.nullish(),
});
const businessModelsListVersionsOutput = z.looseObject({
	nextCursor: z.string().nullish(),
	hasMore: z.boolean().nullish(),
	anchorBusinessModelId: reference.nullish(),
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			version: numeric.nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
	),
});
const businessModelsListReservationsOutput = z.looseObject({
	nextCursor: z.string().nullish(),
	hasMore: z.boolean().nullish(),
	data: z.array(outData),
});
const businessModelsGetForReservationOutput = z.looseObject({
	reservationId: reference.nullish(),
	businessModel: z
		.looseObject({
			businessModelId: reference.nullish(),
			reservationId: reference.nullish(),
			listingId: reference.nullish(),
			accountingRecognitionMode: z.string().nullish(),
			processingTrigger: z.string().nullish(),
			processedAt: z.string().nullish(),
		})
		.nullish(),
});
const businessModelsListPillarsOutput = z.looseObject({
	pillars: z.array(outPillar2).nullish(),
	notFoundIds: z.array(z.string()).nullish(),
});
const businessModelsGetPillarOutput = z.looseObject({
	pillar: z
		.looseObject({
			id: reference.nullish(),
			businessModelId: reference.nullish(),
			pillarType: z.string().nullish(),
			customerAccountId: reference.nullish(),
			createdAt: z.string().nullish(),
			nriCompositions: z.array(outNriComposition2).nullish(),
			defaultRule: z
				.looseObject({
					id: reference.nullish(),
					clientUid: z.string().nullish(),
					ruleType: z.string().nullish(),
					label: z.string().nullish(),
					normalType: z.string().nullish(),
					secondIdentifier: z.string().nullish(),
					directionalType: z.string().nullish(),
					splits: z.array(outSplit2).nullish(),
					vatOcConfigs: z.array(outVatOcConfig2).nullish(),
				})
				.nullish(),
			rules: z.array(outDefaultRule2).nullish(),
		})
		.nullish(),
});
const businessModelsUpdatePillarOutput = z.looseObject({
	previousBusinessModelId: reference.nullish(),
	previousPillarId: reference.nullish(),
	businessModel: z
		.looseObject({
			id: reference.nullish(),
			customerAccountId: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			category: z.string().nullish(),
			version: numeric.nullish(),
			status: z.string().nullish(),
			scopeMode: z.string().nullish(),
			nriCalculationBasis: z.string().nullish(),
			includeGstAndVatForAf: z.boolean().nullish(),
			minimumPmcCommission: z.string().nullish(),
			activationDate: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			createdByUserId: reference.nullish(),
			createdByUser: z.string().nullish(),
			pillars: z.array(outPillar2).nullish(),
		})
		.nullish(),
	pillar: z
		.looseObject({
			id: reference.nullish(),
			businessModelId: reference.nullish(),
			pillarType: z.string().nullish(),
			customerAccountId: reference.nullish(),
			createdAt: z.string().nullish(),
			nriCompositions: z.array(outNriComposition2).nullish(),
			defaultRule: z
				.looseObject({
					id: reference.nullish(),
					clientUid: z.string().nullish(),
					ruleType: z.string().nullish(),
					label: z.string().nullish(),
					normalType: z.string().nullish(),
					secondIdentifier: z.string().nullish(),
					directionalType: z.string().nullish(),
					splits: z.array(outSplit2).nullish(),
					vatOcConfigs: z.array(outVatOcConfig2).nullish(),
				})
				.nullish(),
			rules: z.array(outDefaultRule2).nullish(),
		})
		.nullish(),
	listingAssignmentsUpdatedCount: numeric.nullish(),
});
export const guestyEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'accountCustomFields.list': typeof accountCustomFieldsListOutput;
	'accountCustomFields.get': typeof accountCustomFieldsGetOutput;
	'accountCustomFields.create': typeof accountCustomFieldsCreateOutput;
	'accountCustomFields.replaceAll': typeof accountCustomFieldsReplaceAllOutput;
	'accountCustomFields.delete': typeof accountCustomFieldsDeleteOutput;
	'integrations.list': typeof integrationsListOutput;
	'integrations.get': typeof integrationsGetOutput;
	'views.list': typeof viewsListOutput;
	'views.get': typeof viewsGetOutput;
	'views.create': typeof viewsCreateOutput;
	'views.update': typeof viewsUpdateOutput;
	'views.updateSharing': typeof viewsUpdateSharingOutput;
	'views.delete': typeof viewsDeleteOutput;
	'webhooks.list': typeof webhooksListOutput;
	'webhooks.get': typeof webhooksGetOutput;
	'webhooks.create': typeof webhooksCreateOutput;
	'webhooks.update': typeof webhooksUpdateOutput;
	'webhooks.delete': typeof webhooksDeleteOutput;
	'brands.getByProperty': typeof brandsGetByPropertyOutput;
	'additionalFees.listForAccount': typeof additionalFeesListForAccountOutput;
	'additionalFees.listForListing': typeof additionalFeesListForListingOutput;
	'additionalFees.createForAccount': typeof additionalFeesCreateForAccountOutput;
	'additionalFees.createForListing': typeof additionalFeesCreateForListingOutput;
	'additionalFees.update': typeof additionalFeesUpdateOutput;
	'additionalFees.delete': typeof additionalFeesDeleteOutput;
	'additionalFees.quoteAmounts': typeof additionalFeesQuoteAmountsOutput;
	'additionalFees.setInquiryUpsells': typeof additionalFeesSetInquiryUpsellsOutput;
	'additionalFees.listAssignedListings': typeof additionalFeesListAssignedListingsOutput;
	'additionalFees.assignListings': typeof additionalFeesAssignListingsOutput;
	'additionalFees.unassignListings': typeof additionalFeesUnassignListingsOutput;
	'addresses.get': typeof addressesGetOutput;
	'addresses.geocode': typeof addressesGeocodeOutput;
	'addresses.update': typeof addressesUpdateOutput;
	'addresses.updateComplex': typeof addressesUpdateComplexOutput;
	'airbnbResolutions.list': typeof airbnbResolutionsListOutput;
	'airbnbExpectations.get': typeof airbnbExpectationsGetOutput;
	'airbnbExpectations.replace': typeof airbnbExpectationsReplaceOutput;
	'amenities.listSupported': typeof amenitiesListSupportedOutput;
	'amenities.listGroups': typeof amenitiesListGroupsOutput;
	'amenities.get': typeof amenitiesGetOutput;
	'amenities.replace': typeof amenitiesReplaceOutput;
	'basicFees.list': typeof basicFeesListOutput;
	'basicFees.get': typeof basicFeesGetOutput;
	'basicFees.getForChannel': typeof basicFeesGetForChannelOutput;
	'basicFees.replace': typeof basicFeesReplaceOutput;
	'basicFees.delete': typeof basicFeesDeleteOutput;
	'calendar.get': typeof calendarGetOutput;
	'calendar.getMinified': typeof calendarGetMinifiedOutput;
	'calendar.listForListings': typeof calendarListForListingsOutput;
	'calendar.update': typeof calendarUpdateOutput;
	'calendar.updateMany': typeof calendarUpdateManyOutput;
	'calendar.listBlockLogs': typeof calendarListBlockLogsOutput;
	'exportedCalendars.get': typeof exportedCalendarsGetOutput;
	'exportedCalendars.getActive': typeof exportedCalendarsGetActiveOutput;
	'exportedCalendars.create': typeof exportedCalendarsCreateOutput;
	'exportedCalendars.update': typeof exportedCalendarsUpdateOutput;
	'exportedCalendars.delete': typeof exportedCalendarsDeleteOutput;
	'importedCalendars.list': typeof importedCalendarsListOutput;
	'importedCalendars.get': typeof importedCalendarsGetOutput;
	'importedCalendars.create': typeof importedCalendarsCreateOutput;
	'importedCalendars.update': typeof importedCalendarsUpdateOutput;
	'importedCalendars.pause': typeof importedCalendarsPauseOutput;
	'importedCalendars.resume': typeof importedCalendarsResumeOutput;
	'importedCalendars.delete': typeof importedCalendarsDeleteOutput;
	'channelCommissions.listForAccount': typeof channelCommissionsListForAccountOutput;
	'channelCommissions.listForListing': typeof channelCommissionsListForListingOutput;
	'channelCommissions.listEffective': typeof channelCommissionsListEffectiveOutput;
	'channelCommissions.getLevel': typeof channelCommissionsGetLevelOutput;
	'channelCommissions.setLevel': typeof channelCommissionsSetLevelOutput;
	'channelCommissions.create': typeof channelCommissionsCreateOutput;
	'channelCommissions.update': typeof channelCommissionsUpdateOutput;
	'channelCommissions.delete': typeof channelCommissionsDeleteOutput;
	'channelCommissions.replaceForAccount': typeof channelCommissionsReplaceForAccountOutput;
	'channelCommissions.replaceForListing': typeof channelCommissionsReplaceForListingOutput;
	'channelCommissions.setForReservation': typeof channelCommissionsSetForReservationOutput;
	'complexes.list': typeof complexesListOutput;
	'complexes.get': typeof complexesGetOutput;
	'complexes.create': typeof complexesCreateOutput;
	'complexes.update': typeof complexesUpdateOutput;
	'complexes.assignProperties': typeof complexesAssignPropertiesOutput;
	'complexes.unassignProperties': typeof complexesUnassignPropertiesOutput;
	'complexes.delete': typeof complexesDeleteOutput;
	'contacts.list': typeof contactsListOutput;
	'contacts.get': typeof contactsGetOutput;
	'contacts.create': typeof contactsCreateOutput;
	'contacts.update': typeof contactsUpdateOutput;
	'contacts.delete': typeof contactsDeleteOutput;
	'conversations.list': typeof conversationsListOutput;
	'conversations.get': typeof conversationsGetOutput;
	'conversations.listPosts': typeof conversationsListPostsOutput;
	'conversations.addPost': typeof conversationsAddPostOutput;
	'conversations.sendMessage': typeof conversationsSendMessageOutput;
	'descriptionSets.list': typeof descriptionSetsListOutput;
	'descriptionSets.create': typeof descriptionSetsCreateOutput;
	'descriptionSets.update': typeof descriptionSetsUpdateOutput;
	'descriptionSets.delete': typeof descriptionSetsDeleteOutput;
	'descriptions.listChannels': typeof descriptionsListChannelsOutput;
	'descriptions.listLanguages': typeof descriptionsListLanguagesOutput;
	'descriptions.listListingLanguages': typeof descriptionsListListingLanguagesOutput;
	'descriptions.setListingLanguages': typeof descriptionsSetListingLanguagesOutput;
	'descriptions.get': typeof descriptionsGetOutput;
	'descriptions.getForChannel': typeof descriptionsGetForChannelOutput;
	'descriptions.getForSet': typeof descriptionsGetForSetOutput;
	'descriptions.update': typeof descriptionsUpdateOutput;
	'expenses.list': typeof expensesListOutput;
	'expenses.get': typeof expensesGetOutput;
	'expenses.create': typeof expensesCreateOutput;
	'expenses.cancel': typeof expensesCancelOutput;
	'expenses.addAttachments': typeof expensesAddAttachmentsOutput;
	'expenses.deleteAttachment': typeof expensesDeleteAttachmentOutput;
	'expenseRules.list': typeof expenseRulesListOutput;
	'expenseRules.get': typeof expenseRulesGetOutput;
	'expenseRules.create': typeof expenseRulesCreateOutput;
	'externalLinks.list': typeof externalLinksListOutput;
	'externalLinks.create': typeof externalLinksCreateOutput;
	'externalLinks.update': typeof externalLinksUpdateOutput;
	'externalLinks.reorder': typeof externalLinksReorderOutput;
	'externalLinks.delete': typeof externalLinksDeleteOutput;
	'financials.get': typeof financialsGetOutput;
	'financials.update': typeof financialsUpdateOutput;
	'groups.list': typeof groupsListOutput;
	'groups.get': typeof groupsGetOutput;
	'groups.create': typeof groupsCreateOutput;
	'groups.update': typeof groupsUpdateOutput;
	'groups.delete': typeof groupsDeleteOutput;
	'groupReservations.get': typeof groupReservationsGetOutput;
	'groupReservations.create': typeof groupReservationsCreateOutput;
	'guestApp.getCheckInSummary': typeof guestAppGetCheckInSummaryOutput;
	'guestFolio.getOverview': typeof guestFolioGetOverviewOutput;
	'guestFolio.listInvoiceItems': typeof guestFolioListInvoiceItemsOutput;
	'guestFolio.listSettingsSnapshots': typeof guestFolioListSettingsSnapshotsOutput;
	'guestFolio.createInvoiceItem': typeof guestFolioCreateInvoiceItemOutput;
	'guests.list': typeof guestsListOutput;
	'guests.get': typeof guestsGetOutput;
	'guests.create': typeof guestsCreateOutput;
	'guests.update': typeof guestsUpdateOutput;
	'guestCodes.get': typeof guestCodesGetOutput;
	'houseRules.list': typeof houseRulesListOutput;
	'houseRules.get': typeof houseRulesGetOutput;
	'houseRules.update': typeof houseRulesUpdateOutput;
	'houseRules.updateMany': typeof houseRulesUpdateManyOutput;
	'listings.list': typeof listingsListOutput;
	'listings.get': typeof listingsGetOutput;
	'listings.create': typeof listingsCreateOutput;
	'listings.updateDetails': typeof listingsUpdateDetailsOutput;
	'listings.update': typeof listingsUpdateOutput;
	'listings.delete': typeof listingsDeleteOutput;
	'listings.updateAvailabilitySettings': typeof listingsUpdateAvailabilitySettingsOutput;
	'listings.listCities': typeof listingsListCitiesOutput;
	'listings.listTags': typeof listingsListTagsOutput;
	'listings.exportCsv': typeof listingsExportCsvOutput;
	'listings.emailReport': typeof listingsEmailReportOutput;
	'listingCustomFields.list': typeof listingCustomFieldsListOutput;
	'listingCustomFields.get': typeof listingCustomFieldsGetOutput;
	'listingCustomFields.update': typeof listingCustomFieldsUpdateOutput;
	'listingCustomFields.updateWithSubUnits': typeof listingCustomFieldsUpdateWithSubUnitsOutput;
	'listingCustomFields.delete': typeof listingCustomFieldsDeleteOutput;
	'listingLogs.list': typeof listingLogsListOutput;
	'ownerDocuments.list': typeof ownerDocumentsListOutput;
	'ownerDocuments.get': typeof ownerDocumentsGetOutput;
	'ownerDocuments.updateDetails': typeof ownerDocumentsUpdateDetailsOutput;
	'ownerDocuments.setSharing': typeof ownerDocumentsSetSharingOutput;
	'ownerDocuments.delete': typeof ownerDocumentsDeleteOutput;
	'ownerReservations.createConfirmed': typeof ownerReservationsCreateConfirmedOutput;
	'ownerStatements.list': typeof ownerStatementsListOutput;
	'owners.list': typeof ownersListOutput;
	'owners.get': typeof ownersGetOutput;
	'owners.create': typeof ownersCreateOutput;
	'owners.createMany': typeof ownersCreateManyOutput;
	'owners.update': typeof ownersUpdateOutput;
	'owners.updateNotes': typeof ownersUpdateNotesOutput;
	'owners.delete': typeof ownersDeleteOutput;
	'owners.createGuest': typeof ownersCreateGuestOutput;
	'ownerships.getForListing': typeof ownershipsGetForListingOutput;
	'ownerships.getForOwner': typeof ownershipsGetForOwnerOutput;
	'ownerships.replaceForListing': typeof ownershipsReplaceForListingOutput;
	'ownerCapital.get': typeof ownerCapitalGetOutput;
	'ownerCapital.set': typeof ownerCapitalSetOutput;
	'ownerPayouts.get': typeof ownerPayoutsGetOutput;
	'ownerPayouts.create': typeof ownerPayoutsCreateOutput;
	'ownerPayouts.update': typeof ownerPayoutsUpdateOutput;
	'ownerPayouts.createMany': typeof ownerPayoutsCreateManyOutput;
	'paymentMethods.list': typeof paymentMethodsListOutput;
	'paymentMethods.get': typeof paymentMethodsGetOutput;
	'paymentMethods.create': typeof paymentMethodsCreateOutput;
	'paymentProviders.getDefault': typeof paymentProvidersGetDefaultOutput;
	'paymentProviders.get': typeof paymentProvidersGetOutput;
	'paymentProviders.getForListing': typeof paymentProvidersGetForListingOutput;
	'paymentProviders.getStats': typeof paymentProvidersGetStatsOutput;
	'paymentProviders.getSummary': typeof paymentProvidersGetSummaryOutput;
	'paymentProviders.assignListings': typeof paymentProvidersAssignListingsOutput;
	'payments.list': typeof paymentsListOutput;
	'payments.get': typeof paymentsGetOutput;
	'payments.create': typeof paymentsCreateOutput;
	'payments.update': typeof paymentsUpdateOutput;
	'payments.charge': typeof paymentsChargeOutput;
	'payments.capture': typeof paymentsCaptureOutput;
	'payments.cancel': typeof paymentsCancelOutput;
	'payments.refund': typeof paymentsRefundOutput;
	'payments.recordChargeback': typeof paymentsRecordChargebackOutput;
	'recordedPayments.create': typeof recordedPaymentsCreateOutput;
	'recordedPayments.update': typeof recordedPaymentsUpdateOutput;
	'recordedPayments.createRefund': typeof recordedPaymentsCreateRefundOutput;
	'recordedPayments.updateRefund': typeof recordedPaymentsUpdateRefundOutput;
	'paymentReports.listTransactions': typeof paymentReportsListTransactionsOutput;
	'paymentReports.listPayouts': typeof paymentReportsListPayoutsOutput;
	'photos.list': typeof photosListOutput;
	'photos.addByUrl': typeof photosAddByUrlOutput;
	'photos.updateCaption': typeof photosUpdateCaptionOutput;
	'photos.replace': typeof photosReplaceOutput;
	'photos.reorder': typeof photosReorderOutput;
	'photos.delete': typeof photosDeleteOutput;
	'priceAdjustments.list': typeof priceAdjustmentsListOutput;
	'priceAdjustments.listAdjustableItems': typeof priceAdjustmentsListAdjustableItemsOutput;
	'priceAdjustments.create': typeof priceAdjustmentsCreateOutput;
	'priceOptimizer.setBasePrice': typeof priceOptimizerSetBasePriceOutput;
	'promotions.list': typeof promotionsListOutput;
	'promotions.listListings': typeof promotionsListListingsOutput;
	'promotions.assignListings': typeof promotionsAssignListingsOutput;
	'promotions.unassignListings': typeof promotionsUnassignListingsOutput;
	'quotes.get': typeof quotesGetOutput;
	'quotes.create': typeof quotesCreateOutput;
	'quotes.createMany': typeof quotesCreateManyOutput;
	'quotes.applyCoupons': typeof quotesApplyCouponsOutput;
	'ratePlans.list': typeof ratePlansListOutput;
	'ratePlans.get': typeof ratePlansGetOutput;
	'ratePlans.listForListing': typeof ratePlansListForListingOutput;
	'ratePlans.create': typeof ratePlansCreateOutput;
	'ratePlans.update': typeof ratePlansUpdateOutput;
	'ratePlans.delete': typeof ratePlansDeleteOutput;
	'ratePlans.assignListings': typeof ratePlansAssignListingsOutput;
	'ratePlans.unassignListings': typeof ratePlansUnassignListingsOutput;
	'ratePlans.getCalendar': typeof ratePlansGetCalendarOutput;
	'ratePlans.updateCalendar': typeof ratePlansUpdateCalendarOutput;
	'rateStrategies.list': typeof rateStrategiesListOutput;
	'rateStrategies.getForListing': typeof rateStrategiesGetForListingOutput;
	'reservations.search': typeof reservationsSearchOutput;
	'reservations.get': typeof reservationsGetOutput;
	'reservations.create': typeof reservationsCreateOutput;
	'reservations.createFromQuote': typeof reservationsCreateFromQuoteOutput;
	'reservations.updateStatus': typeof reservationsUpdateStatusOutput;
	'reservations.updateDates': typeof reservationsUpdateDatesOutput;
	'reservations.updateGuestCount': typeof reservationsUpdateGuestCountOutput;
	'reservations.relocate': typeof reservationsRelocateOutput;
	'reservations.createMidStay': typeof reservationsCreateMidStayOutput;
	'reservations.updateSource': typeof reservationsUpdateSourceOutput;
	'reservations.updateGuestStay': typeof reservationsUpdateGuestStayOutput;
	'reservations.updateNotes': typeof reservationsUpdateNotesOutput;
	'reservations.updateTravelInformation': typeof reservationsUpdateTravelInformationOutput;
	'reservations.updateBookingDate': typeof reservationsUpdateBookingDateOutput;
	'reservations.updateConfirmationCode': typeof reservationsUpdateConfirmationCodeOutput;
	'reservations.lockProperty': typeof reservationsLockPropertyOutput;
	'reservations.unlockProperty': typeof reservationsUnlockPropertyOutput;
	'reservations.approve': typeof reservationsApproveOutput;
	'reservations.decline': typeof reservationsDeclineOutput;
	'reservations.preApprove': typeof reservationsPreApproveOutput;
	'reservations.requestCancellation': typeof reservationsRequestCancellationOutput;
	'reservations.listLogs': typeof reservationsListLogsOutput;
	'reservations.listGuests': typeof reservationsListGuestsOutput;
	'reservations.assignGuest': typeof reservationsAssignGuestOutput;
	'reservations.unassignGuest': typeof reservationsUnassignGuestOutput;
	'reservations.getFolioBalances': typeof reservationsGetFolioBalancesOutput;
	'reservationComments.list': typeof reservationCommentsListOutput;
	'reservationComments.create': typeof reservationCommentsCreateOutput;
	'reservationComments.createWithMentions': typeof reservationCommentsCreateWithMentionsOutput;
	'reservationComments.update': typeof reservationCommentsUpdateOutput;
	'reservationComments.delete': typeof reservationCommentsDeleteOutput;
	'reservationCustomFields.list': typeof reservationCustomFieldsListOutput;
	'reservationCustomFields.get': typeof reservationCustomFieldsGetOutput;
	'reservationCustomFields.update': typeof reservationCustomFieldsUpdateOutput;
	'reservationCustomFields.delete': typeof reservationCustomFieldsDeleteOutput;
	'reservationReports.search': typeof reservationReportsSearchOutput;
	'reservationReports.getByView': typeof reservationReportsGetByViewOutput;
	'reservationReports.getCsvByView': typeof reservationReportsGetCsvByViewOutput;
	'reviews.list': typeof reviewsListOutput;
	'reviews.get': typeof reviewsGetOutput;
	'reviews.getAverages': typeof reviewsGetAveragesOutput;
	'reviews.publishReply': typeof reviewsPublishReplyOutput;
	'reviews.listCustomChannels': typeof reviewsListCustomChannelsOutput;
	'reviews.createCustomChannel': typeof reviewsCreateCustomChannelOutput;
	'reviews.publishCustomReview': typeof reviewsPublishCustomReviewOutput;
	'roomPhotos.list': typeof roomPhotosListOutput;
	'roomPhotos.get': typeof roomPhotosGetOutput;
	'roomPhotos.assign': typeof roomPhotosAssignOutput;
	'roomPhotos.unassign': typeof roomPhotosUnassignOutput;
	'rooms.listBedTypes': typeof roomsListBedTypesOutput;
	'rooms.listRoomTypes': typeof roomsListRoomTypesOutput;
	'rooms.listForListing': typeof roomsListForListingOutput;
	'rooms.listForComplex': typeof roomsListForComplexOutput;
	'rooms.create': typeof roomsCreateOutput;
	'rooms.updateDetails': typeof roomsUpdateDetailsOutput;
	'rooms.updateBeds': typeof roomsUpdateBedsOutput;
	'rooms.delete': typeof roomsDeleteOutput;
	'savedReplies.list': typeof savedRepliesListOutput;
	'savedReplies.listForListing': typeof savedRepliesListForListingOutput;
	'savedReplies.get': typeof savedRepliesGetOutput;
	'savedReplies.create': typeof savedRepliesCreateOutput;
	'savedReplies.update': typeof savedRepliesUpdateOutput;
	'savedReplies.delete': typeof savedRepliesDeleteOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.createWithExpenses': typeof tasksCreateWithExpensesOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'taxes.listForAccount': typeof taxesListForAccountOutput;
	'taxes.listForListing': typeof taxesListForListingOutput;
	'taxes.listEffective': typeof taxesListEffectiveOutput;
	'taxes.getLevel': typeof taxesGetLevelOutput;
	'taxes.setLevel': typeof taxesSetLevelOutput;
	'taxes.create': typeof taxesCreateOutput;
	'taxes.update': typeof taxesUpdateOutput;
	'taxes.delete': typeof taxesDeleteOutput;
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'users.create': typeof usersCreateOutput;
	'users.update': typeof usersUpdateOutput;
	'users.delete': typeof usersDeleteOutput;
	'users.listRoles': typeof usersListRolesOutput;
	'users.getRoles': typeof usersGetRolesOutput;
	'users.assignRoles': typeof usersAssignRolesOutput;
	'users.getScope': typeof usersGetScopeOutput;
	'users.assignScope': typeof usersAssignScopeOutput;
	'vendors.list': typeof vendorsListOutput;
	'vendors.get': typeof vendorsGetOutput;
	'vendors.create': typeof vendorsCreateOutput;
	'vendors.createWithPayout': typeof vendorsCreateWithPayoutOutput;
	'vendors.update': typeof vendorsUpdateOutput;
	'vendors.updatePayout': typeof vendorsUpdatePayoutOutput;
	'virtualTours.get': typeof virtualToursGetOutput;
	'virtualTours.create': typeof virtualToursCreateOutput;
	'virtualTours.update': typeof virtualToursUpdateOutput;
	'virtualTours.delete': typeof virtualToursDeleteOutput;
	'accounting.listCategories': typeof accountingListCategoriesOutput;
	'accounting.listDisbursements': typeof accountingListDisbursementsOutput;
	'accounting.getDisbursement': typeof accountingGetDisbursementOutput;
	'accounting.searchJournalEntries': typeof accountingSearchJournalEntriesOutput;
	'accounting.searchAllJournalEntries': typeof accountingSearchAllJournalEntriesOutput;
	'accounting.createOwnerCharge': typeof accountingCreateOwnerChargeOutput;
	'accounting.createOwnerChargeForListing': typeof accountingCreateOwnerChargeForListingOutput;
	'accounting.createExpense': typeof accountingCreateExpenseOutput;
	'accounting.createExpenseForListing': typeof accountingCreateExpenseForListingOutput;
	'businessModels.listLight': typeof businessModelsListLightOutput;
	'businessModels.updateCategory': typeof businessModelsUpdateCategoryOutput;
	'businessModels.assignListings': typeof businessModelsAssignListingsOutput;
	'businessModels.list': typeof businessModelsListOutput;
	'businessModels.get': typeof businessModelsGetOutput;
	'businessModels.create': typeof businessModelsCreateOutput;
	'businessModels.update': typeof businessModelsUpdateOutput;
	'businessModels.listVersions': typeof businessModelsListVersionsOutput;
	'businessModels.listReservations': typeof businessModelsListReservationsOutput;
	'businessModels.getForReservation': typeof businessModelsGetForReservationOutput;
	'businessModels.listPillars': typeof businessModelsListPillarsOutput;
	'businessModels.getPillar': typeof businessModelsGetPillarOutput;
	'businessModels.updatePillar': typeof businessModelsUpdatePillarOutput;
} = {
	'account.get': accountGetOutput,
	'accountCustomFields.list': accountCustomFieldsListOutput,
	'accountCustomFields.get': accountCustomFieldsGetOutput,
	'accountCustomFields.create': accountCustomFieldsCreateOutput,
	'accountCustomFields.replaceAll': accountCustomFieldsReplaceAllOutput,
	'accountCustomFields.delete': accountCustomFieldsDeleteOutput,
	'integrations.list': integrationsListOutput,
	'integrations.get': integrationsGetOutput,
	'views.list': viewsListOutput,
	'views.get': viewsGetOutput,
	'views.create': viewsCreateOutput,
	'views.update': viewsUpdateOutput,
	'views.updateSharing': viewsUpdateSharingOutput,
	'views.delete': viewsDeleteOutput,
	'webhooks.list': webhooksListOutput,
	'webhooks.get': webhooksGetOutput,
	'webhooks.create': webhooksCreateOutput,
	'webhooks.update': webhooksUpdateOutput,
	'webhooks.delete': webhooksDeleteOutput,
	'brands.getByProperty': brandsGetByPropertyOutput,
	'additionalFees.listForAccount': additionalFeesListForAccountOutput,
	'additionalFees.listForListing': additionalFeesListForListingOutput,
	'additionalFees.createForAccount': additionalFeesCreateForAccountOutput,
	'additionalFees.createForListing': additionalFeesCreateForListingOutput,
	'additionalFees.update': additionalFeesUpdateOutput,
	'additionalFees.delete': additionalFeesDeleteOutput,
	'additionalFees.quoteAmounts': additionalFeesQuoteAmountsOutput,
	'additionalFees.setInquiryUpsells': additionalFeesSetInquiryUpsellsOutput,
	'additionalFees.listAssignedListings':
		additionalFeesListAssignedListingsOutput,
	'additionalFees.assignListings': additionalFeesAssignListingsOutput,
	'additionalFees.unassignListings': additionalFeesUnassignListingsOutput,
	'addresses.get': addressesGetOutput,
	'addresses.geocode': addressesGeocodeOutput,
	'addresses.update': addressesUpdateOutput,
	'addresses.updateComplex': addressesUpdateComplexOutput,
	'airbnbResolutions.list': airbnbResolutionsListOutput,
	'airbnbExpectations.get': airbnbExpectationsGetOutput,
	'airbnbExpectations.replace': airbnbExpectationsReplaceOutput,
	'amenities.listSupported': amenitiesListSupportedOutput,
	'amenities.listGroups': amenitiesListGroupsOutput,
	'amenities.get': amenitiesGetOutput,
	'amenities.replace': amenitiesReplaceOutput,
	'basicFees.list': basicFeesListOutput,
	'basicFees.get': basicFeesGetOutput,
	'basicFees.getForChannel': basicFeesGetForChannelOutput,
	'basicFees.replace': basicFeesReplaceOutput,
	'basicFees.delete': basicFeesDeleteOutput,
	'calendar.get': calendarGetOutput,
	'calendar.getMinified': calendarGetMinifiedOutput,
	'calendar.listForListings': calendarListForListingsOutput,
	'calendar.update': calendarUpdateOutput,
	'calendar.updateMany': calendarUpdateManyOutput,
	'calendar.listBlockLogs': calendarListBlockLogsOutput,
	'exportedCalendars.get': exportedCalendarsGetOutput,
	'exportedCalendars.getActive': exportedCalendarsGetActiveOutput,
	'exportedCalendars.create': exportedCalendarsCreateOutput,
	'exportedCalendars.update': exportedCalendarsUpdateOutput,
	'exportedCalendars.delete': exportedCalendarsDeleteOutput,
	'importedCalendars.list': importedCalendarsListOutput,
	'importedCalendars.get': importedCalendarsGetOutput,
	'importedCalendars.create': importedCalendarsCreateOutput,
	'importedCalendars.update': importedCalendarsUpdateOutput,
	'importedCalendars.pause': importedCalendarsPauseOutput,
	'importedCalendars.resume': importedCalendarsResumeOutput,
	'importedCalendars.delete': importedCalendarsDeleteOutput,
	'channelCommissions.listForAccount': channelCommissionsListForAccountOutput,
	'channelCommissions.listForListing': channelCommissionsListForListingOutput,
	'channelCommissions.listEffective': channelCommissionsListEffectiveOutput,
	'channelCommissions.getLevel': channelCommissionsGetLevelOutput,
	'channelCommissions.setLevel': channelCommissionsSetLevelOutput,
	'channelCommissions.create': channelCommissionsCreateOutput,
	'channelCommissions.update': channelCommissionsUpdateOutput,
	'channelCommissions.delete': channelCommissionsDeleteOutput,
	'channelCommissions.replaceForAccount':
		channelCommissionsReplaceForAccountOutput,
	'channelCommissions.replaceForListing':
		channelCommissionsReplaceForListingOutput,
	'channelCommissions.setForReservation':
		channelCommissionsSetForReservationOutput,
	'complexes.list': complexesListOutput,
	'complexes.get': complexesGetOutput,
	'complexes.create': complexesCreateOutput,
	'complexes.update': complexesUpdateOutput,
	'complexes.assignProperties': complexesAssignPropertiesOutput,
	'complexes.unassignProperties': complexesUnassignPropertiesOutput,
	'complexes.delete': complexesDeleteOutput,
	'contacts.list': contactsListOutput,
	'contacts.get': contactsGetOutput,
	'contacts.create': contactsCreateOutput,
	'contacts.update': contactsUpdateOutput,
	'contacts.delete': contactsDeleteOutput,
	'conversations.list': conversationsListOutput,
	'conversations.get': conversationsGetOutput,
	'conversations.listPosts': conversationsListPostsOutput,
	'conversations.addPost': conversationsAddPostOutput,
	'conversations.sendMessage': conversationsSendMessageOutput,
	'descriptionSets.list': descriptionSetsListOutput,
	'descriptionSets.create': descriptionSetsCreateOutput,
	'descriptionSets.update': descriptionSetsUpdateOutput,
	'descriptionSets.delete': descriptionSetsDeleteOutput,
	'descriptions.listChannels': descriptionsListChannelsOutput,
	'descriptions.listLanguages': descriptionsListLanguagesOutput,
	'descriptions.listListingLanguages': descriptionsListListingLanguagesOutput,
	'descriptions.setListingLanguages': descriptionsSetListingLanguagesOutput,
	'descriptions.get': descriptionsGetOutput,
	'descriptions.getForChannel': descriptionsGetForChannelOutput,
	'descriptions.getForSet': descriptionsGetForSetOutput,
	'descriptions.update': descriptionsUpdateOutput,
	'expenses.list': expensesListOutput,
	'expenses.get': expensesGetOutput,
	'expenses.create': expensesCreateOutput,
	'expenses.cancel': expensesCancelOutput,
	'expenses.addAttachments': expensesAddAttachmentsOutput,
	'expenses.deleteAttachment': expensesDeleteAttachmentOutput,
	'expenseRules.list': expenseRulesListOutput,
	'expenseRules.get': expenseRulesGetOutput,
	'expenseRules.create': expenseRulesCreateOutput,
	'externalLinks.list': externalLinksListOutput,
	'externalLinks.create': externalLinksCreateOutput,
	'externalLinks.update': externalLinksUpdateOutput,
	'externalLinks.reorder': externalLinksReorderOutput,
	'externalLinks.delete': externalLinksDeleteOutput,
	'financials.get': financialsGetOutput,
	'financials.update': financialsUpdateOutput,
	'groups.list': groupsListOutput,
	'groups.get': groupsGetOutput,
	'groups.create': groupsCreateOutput,
	'groups.update': groupsUpdateOutput,
	'groups.delete': groupsDeleteOutput,
	'groupReservations.get': groupReservationsGetOutput,
	'groupReservations.create': groupReservationsCreateOutput,
	'guestApp.getCheckInSummary': guestAppGetCheckInSummaryOutput,
	'guestFolio.getOverview': guestFolioGetOverviewOutput,
	'guestFolio.listInvoiceItems': guestFolioListInvoiceItemsOutput,
	'guestFolio.listSettingsSnapshots': guestFolioListSettingsSnapshotsOutput,
	'guestFolio.createInvoiceItem': guestFolioCreateInvoiceItemOutput,
	'guests.list': guestsListOutput,
	'guests.get': guestsGetOutput,
	'guests.create': guestsCreateOutput,
	'guests.update': guestsUpdateOutput,
	'guestCodes.get': guestCodesGetOutput,
	'houseRules.list': houseRulesListOutput,
	'houseRules.get': houseRulesGetOutput,
	'houseRules.update': houseRulesUpdateOutput,
	'houseRules.updateMany': houseRulesUpdateManyOutput,
	'listings.list': listingsListOutput,
	'listings.get': listingsGetOutput,
	'listings.create': listingsCreateOutput,
	'listings.updateDetails': listingsUpdateDetailsOutput,
	'listings.update': listingsUpdateOutput,
	'listings.delete': listingsDeleteOutput,
	'listings.updateAvailabilitySettings':
		listingsUpdateAvailabilitySettingsOutput,
	'listings.listCities': listingsListCitiesOutput,
	'listings.listTags': listingsListTagsOutput,
	'listings.exportCsv': listingsExportCsvOutput,
	'listings.emailReport': listingsEmailReportOutput,
	'listingCustomFields.list': listingCustomFieldsListOutput,
	'listingCustomFields.get': listingCustomFieldsGetOutput,
	'listingCustomFields.update': listingCustomFieldsUpdateOutput,
	'listingCustomFields.updateWithSubUnits':
		listingCustomFieldsUpdateWithSubUnitsOutput,
	'listingCustomFields.delete': listingCustomFieldsDeleteOutput,
	'listingLogs.list': listingLogsListOutput,
	'ownerDocuments.list': ownerDocumentsListOutput,
	'ownerDocuments.get': ownerDocumentsGetOutput,
	'ownerDocuments.updateDetails': ownerDocumentsUpdateDetailsOutput,
	'ownerDocuments.setSharing': ownerDocumentsSetSharingOutput,
	'ownerDocuments.delete': ownerDocumentsDeleteOutput,
	'ownerReservations.createConfirmed': ownerReservationsCreateConfirmedOutput,
	'ownerStatements.list': ownerStatementsListOutput,
	'owners.list': ownersListOutput,
	'owners.get': ownersGetOutput,
	'owners.create': ownersCreateOutput,
	'owners.createMany': ownersCreateManyOutput,
	'owners.update': ownersUpdateOutput,
	'owners.updateNotes': ownersUpdateNotesOutput,
	'owners.delete': ownersDeleteOutput,
	'owners.createGuest': ownersCreateGuestOutput,
	'ownerships.getForListing': ownershipsGetForListingOutput,
	'ownerships.getForOwner': ownershipsGetForOwnerOutput,
	'ownerships.replaceForListing': ownershipsReplaceForListingOutput,
	'ownerCapital.get': ownerCapitalGetOutput,
	'ownerCapital.set': ownerCapitalSetOutput,
	'ownerPayouts.get': ownerPayoutsGetOutput,
	'ownerPayouts.create': ownerPayoutsCreateOutput,
	'ownerPayouts.update': ownerPayoutsUpdateOutput,
	'ownerPayouts.createMany': ownerPayoutsCreateManyOutput,
	'paymentMethods.list': paymentMethodsListOutput,
	'paymentMethods.get': paymentMethodsGetOutput,
	'paymentMethods.create': paymentMethodsCreateOutput,
	'paymentProviders.getDefault': paymentProvidersGetDefaultOutput,
	'paymentProviders.get': paymentProvidersGetOutput,
	'paymentProviders.getForListing': paymentProvidersGetForListingOutput,
	'paymentProviders.getStats': paymentProvidersGetStatsOutput,
	'paymentProviders.getSummary': paymentProvidersGetSummaryOutput,
	'paymentProviders.assignListings': paymentProvidersAssignListingsOutput,
	'payments.list': paymentsListOutput,
	'payments.get': paymentsGetOutput,
	'payments.create': paymentsCreateOutput,
	'payments.update': paymentsUpdateOutput,
	'payments.charge': paymentsChargeOutput,
	'payments.capture': paymentsCaptureOutput,
	'payments.cancel': paymentsCancelOutput,
	'payments.refund': paymentsRefundOutput,
	'payments.recordChargeback': paymentsRecordChargebackOutput,
	'recordedPayments.create': recordedPaymentsCreateOutput,
	'recordedPayments.update': recordedPaymentsUpdateOutput,
	'recordedPayments.createRefund': recordedPaymentsCreateRefundOutput,
	'recordedPayments.updateRefund': recordedPaymentsUpdateRefundOutput,
	'paymentReports.listTransactions': paymentReportsListTransactionsOutput,
	'paymentReports.listPayouts': paymentReportsListPayoutsOutput,
	'photos.list': photosListOutput,
	'photos.addByUrl': photosAddByUrlOutput,
	'photos.updateCaption': photosUpdateCaptionOutput,
	'photos.replace': photosReplaceOutput,
	'photos.reorder': photosReorderOutput,
	'photos.delete': photosDeleteOutput,
	'priceAdjustments.list': priceAdjustmentsListOutput,
	'priceAdjustments.listAdjustableItems':
		priceAdjustmentsListAdjustableItemsOutput,
	'priceAdjustments.create': priceAdjustmentsCreateOutput,
	'priceOptimizer.setBasePrice': priceOptimizerSetBasePriceOutput,
	'promotions.list': promotionsListOutput,
	'promotions.listListings': promotionsListListingsOutput,
	'promotions.assignListings': promotionsAssignListingsOutput,
	'promotions.unassignListings': promotionsUnassignListingsOutput,
	'quotes.get': quotesGetOutput,
	'quotes.create': quotesCreateOutput,
	'quotes.createMany': quotesCreateManyOutput,
	'quotes.applyCoupons': quotesApplyCouponsOutput,
	'ratePlans.list': ratePlansListOutput,
	'ratePlans.get': ratePlansGetOutput,
	'ratePlans.listForListing': ratePlansListForListingOutput,
	'ratePlans.create': ratePlansCreateOutput,
	'ratePlans.update': ratePlansUpdateOutput,
	'ratePlans.delete': ratePlansDeleteOutput,
	'ratePlans.assignListings': ratePlansAssignListingsOutput,
	'ratePlans.unassignListings': ratePlansUnassignListingsOutput,
	'ratePlans.getCalendar': ratePlansGetCalendarOutput,
	'ratePlans.updateCalendar': ratePlansUpdateCalendarOutput,
	'rateStrategies.list': rateStrategiesListOutput,
	'rateStrategies.getForListing': rateStrategiesGetForListingOutput,
	'reservations.search': reservationsSearchOutput,
	'reservations.get': reservationsGetOutput,
	'reservations.create': reservationsCreateOutput,
	'reservations.createFromQuote': reservationsCreateFromQuoteOutput,
	'reservations.updateStatus': reservationsUpdateStatusOutput,
	'reservations.updateDates': reservationsUpdateDatesOutput,
	'reservations.updateGuestCount': reservationsUpdateGuestCountOutput,
	'reservations.relocate': reservationsRelocateOutput,
	'reservations.createMidStay': reservationsCreateMidStayOutput,
	'reservations.updateSource': reservationsUpdateSourceOutput,
	'reservations.updateGuestStay': reservationsUpdateGuestStayOutput,
	'reservations.updateNotes': reservationsUpdateNotesOutput,
	'reservations.updateTravelInformation':
		reservationsUpdateTravelInformationOutput,
	'reservations.updateBookingDate': reservationsUpdateBookingDateOutput,
	'reservations.updateConfirmationCode':
		reservationsUpdateConfirmationCodeOutput,
	'reservations.lockProperty': reservationsLockPropertyOutput,
	'reservations.unlockProperty': reservationsUnlockPropertyOutput,
	'reservations.approve': reservationsApproveOutput,
	'reservations.decline': reservationsDeclineOutput,
	'reservations.preApprove': reservationsPreApproveOutput,
	'reservations.requestCancellation': reservationsRequestCancellationOutput,
	'reservations.listLogs': reservationsListLogsOutput,
	'reservations.listGuests': reservationsListGuestsOutput,
	'reservations.assignGuest': reservationsAssignGuestOutput,
	'reservations.unassignGuest': reservationsUnassignGuestOutput,
	'reservations.getFolioBalances': reservationsGetFolioBalancesOutput,
	'reservationComments.list': reservationCommentsListOutput,
	'reservationComments.create': reservationCommentsCreateOutput,
	'reservationComments.createWithMentions':
		reservationCommentsCreateWithMentionsOutput,
	'reservationComments.update': reservationCommentsUpdateOutput,
	'reservationComments.delete': reservationCommentsDeleteOutput,
	'reservationCustomFields.list': reservationCustomFieldsListOutput,
	'reservationCustomFields.get': reservationCustomFieldsGetOutput,
	'reservationCustomFields.update': reservationCustomFieldsUpdateOutput,
	'reservationCustomFields.delete': reservationCustomFieldsDeleteOutput,
	'reservationReports.search': reservationReportsSearchOutput,
	'reservationReports.getByView': reservationReportsGetByViewOutput,
	'reservationReports.getCsvByView': reservationReportsGetCsvByViewOutput,
	'reviews.list': reviewsListOutput,
	'reviews.get': reviewsGetOutput,
	'reviews.getAverages': reviewsGetAveragesOutput,
	'reviews.publishReply': reviewsPublishReplyOutput,
	'reviews.listCustomChannels': reviewsListCustomChannelsOutput,
	'reviews.createCustomChannel': reviewsCreateCustomChannelOutput,
	'reviews.publishCustomReview': reviewsPublishCustomReviewOutput,
	'roomPhotos.list': roomPhotosListOutput,
	'roomPhotos.get': roomPhotosGetOutput,
	'roomPhotos.assign': roomPhotosAssignOutput,
	'roomPhotos.unassign': roomPhotosUnassignOutput,
	'rooms.listBedTypes': roomsListBedTypesOutput,
	'rooms.listRoomTypes': roomsListRoomTypesOutput,
	'rooms.listForListing': roomsListForListingOutput,
	'rooms.listForComplex': roomsListForComplexOutput,
	'rooms.create': roomsCreateOutput,
	'rooms.updateDetails': roomsUpdateDetailsOutput,
	'rooms.updateBeds': roomsUpdateBedsOutput,
	'rooms.delete': roomsDeleteOutput,
	'savedReplies.list': savedRepliesListOutput,
	'savedReplies.listForListing': savedRepliesListForListingOutput,
	'savedReplies.get': savedRepliesGetOutput,
	'savedReplies.create': savedRepliesCreateOutput,
	'savedReplies.update': savedRepliesUpdateOutput,
	'savedReplies.delete': savedRepliesDeleteOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.createWithExpenses': tasksCreateWithExpensesOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.delete': tasksDeleteOutput,
	'taxes.listForAccount': taxesListForAccountOutput,
	'taxes.listForListing': taxesListForListingOutput,
	'taxes.listEffective': taxesListEffectiveOutput,
	'taxes.getLevel': taxesGetLevelOutput,
	'taxes.setLevel': taxesSetLevelOutput,
	'taxes.create': taxesCreateOutput,
	'taxes.update': taxesUpdateOutput,
	'taxes.delete': taxesDeleteOutput,
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'users.create': usersCreateOutput,
	'users.update': usersUpdateOutput,
	'users.delete': usersDeleteOutput,
	'users.listRoles': usersListRolesOutput,
	'users.getRoles': usersGetRolesOutput,
	'users.assignRoles': usersAssignRolesOutput,
	'users.getScope': usersGetScopeOutput,
	'users.assignScope': usersAssignScopeOutput,
	'vendors.list': vendorsListOutput,
	'vendors.get': vendorsGetOutput,
	'vendors.create': vendorsCreateOutput,
	'vendors.createWithPayout': vendorsCreateWithPayoutOutput,
	'vendors.update': vendorsUpdateOutput,
	'vendors.updatePayout': vendorsUpdatePayoutOutput,
	'virtualTours.get': virtualToursGetOutput,
	'virtualTours.create': virtualToursCreateOutput,
	'virtualTours.update': virtualToursUpdateOutput,
	'virtualTours.delete': virtualToursDeleteOutput,
	'accounting.listCategories': accountingListCategoriesOutput,
	'accounting.listDisbursements': accountingListDisbursementsOutput,
	'accounting.getDisbursement': accountingGetDisbursementOutput,
	'accounting.searchJournalEntries': accountingSearchJournalEntriesOutput,
	'accounting.searchAllJournalEntries': accountingSearchAllJournalEntriesOutput,
	'accounting.createOwnerCharge': accountingCreateOwnerChargeOutput,
	'accounting.createOwnerChargeForListing':
		accountingCreateOwnerChargeForListingOutput,
	'accounting.createExpense': accountingCreateExpenseOutput,
	'accounting.createExpenseForListing': accountingCreateExpenseForListingOutput,
	'businessModels.listLight': businessModelsListLightOutput,
	'businessModels.updateCategory': businessModelsUpdateCategoryOutput,
	'businessModels.assignListings': businessModelsAssignListingsOutput,
	'businessModels.list': businessModelsListOutput,
	'businessModels.get': businessModelsGetOutput,
	'businessModels.create': businessModelsCreateOutput,
	'businessModels.update': businessModelsUpdateOutput,
	'businessModels.listVersions': businessModelsListVersionsOutput,
	'businessModels.listReservations': businessModelsListReservationsOutput,
	'businessModels.getForReservation': businessModelsGetForReservationOutput,
	'businessModels.listPillars': businessModelsListPillarsOutput,
	'businessModels.getPillar': businessModelsGetPillarOutput,
	'businessModels.updatePillar': businessModelsUpdatePillarOutput,
};
