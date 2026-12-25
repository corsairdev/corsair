import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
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
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const emails = z
	.string()
	.regex(
		/^[^\s@*,]+@[^\s@*,.]+(\.[^\s@*,.]+)+(, ?[^\s@*,]+@[^\s@*,.]+(\.[^\s@*,.]+)+)*$/,
		'Use email addresses with commas between them',
	);
const inOrder = (v: { from?: string; to?: string }) =>
	v.from === undefined ||
	v.to === undefined ||
	Date.parse(v.from) < Date.parse(v.to);
const endFirst = { path: ['to'], message: 'The end has to be after the start' };
const price = z.string().regex(/^-?\d+(\.\d+)?$/);
export const key = z.string().regex(/^[A-Za-z0-9_-]{1,80}$/);
const outPhoto = z.looseObject({
	url: z.string().nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
});
const outRelatedLink = z.looseObject({
	links: z.looseObject({ related: z.string().nullish() }).nullish(),
});
const outLinkage = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
});
const outRelationshipLinkage = z.looseObject({ data: outLinkage.nullish() });
const outSpaceData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			createdAt: z.string().nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
			subdomain: z.string().nullish(),
			description: z.string().nullish(),
			countryCode: z.string().nullish(),
			locale: z.string().nullish(),
			logo: z
				.looseObject({
					pdf: outPhoto.nullish(),
					icon152: outPhoto.nullish(),
					icon32: outPhoto.nullish(),
					default: outPhoto.nullish(),
				})
				.nullish(),
			inEu: z.boolean().nullish(),
			defaultTaxes: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						rate: z.string().nullish(),
					}),
				)
				.nullish(),
			timeZone: z.string().nullish(),
			hourFormat: numeric.nullish(),
			priceDisplay: z.string().nullish(),
			priceDecimals: numeric.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			availableExternalResources: outRelatedLink.nullish(),
			availableResources: outRelatedLink.nullish(),
			calendarBlockers: outRelatedLink.nullish(),
			costCenters: outRelatedLink.nullish(),
			revenueAccounts: outRelatedLink.nullish(),
			products: outRelatedLink.nullish(),
			resources: outRelatedLink.nullish(),
			externalResources: outRelatedLink.nullish(),
			bookings: outRelatedLink.nullish(),
			allocations: outRelatedLink.nullish(),
			dropInPasses: outRelatedLink.nullish(),
			events: outRelatedLink.nullish(),
			externalBookings: outRelatedLink.nullish(),
			urls: outRelatedLink.nullish(),
			membershipProfiles: outRelatedLink.nullish(),
			membershipProfile: outRelationshipLinkage.nullish(),
			teams: outRelatedLink.nullish(),
			spaceProfile: outRelatedLink.nullish(),
			accessToken: outRelatedLink.nullish(),
			owner: outRelationshipLinkage.nullish(),
			missingTermsApproval: outRelatedLink.nullish(),
			network: outRelationshipLinkage.nullish(),
			externalBookingsPaymentMethods: outRelatedLink.nullish(),
			paymentMethods: outRelatedLink.nullish(),
		})
		.nullish(),
});
const outInvoiceAddress = z.looseObject({
	name: z.string().nullish(),
	company: z.string().nullish(),
	fullAddress: z.string().nullish(),
	street: z.string().nullish(),
	postCode: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	countryCode: z.string().nullish(),
	latitude: numeric.nullish(),
	longitude: numeric.nullish(),
});
const outPaginationMeta = z.looseObject({
	totalPages: numeric.nullish(),
	currentPage: numeric.nullish(),
});
const outPaginationLinks = z.looseObject({
	first: z.string().nullish(),
	prev: z.string().nullish(),
	self: z.string().nullish(),
	next: z.string().nullish(),
	last: z.string().nullish(),
});
const outBuiltInEmailCustomizationData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			key: z.string().nullish(),
			description: z.string().nullish(),
			subject: z.string().nullish(),
			subjectPlaceholders: z.record(z.string(), z.json()).nullish(),
			body: z.string().nullish(),
			bodyPlaceholders: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({ space: outRelationshipLinkage.nullish() })
		.nullish(),
	links: z.looseObject({ self: z.string().nullish() }).nullish(),
});
const outTax = z.looseObject({
	name: z.string().nullish(),
	rate: z.string().nullish(),
	amount: z.string().nullish(),
});
const outPrice = z.looseObject({
	net: z.string().nullish(),
	gross: z.string().nullish(),
	currency: z.string().nullish(),
	taxes: z.array(outTax).nullish(),
	$ref: z.string().nullish(),
});
const outEstimatedPayablePrice = z.looseObject({
	net: z.string().nullish(),
	gross: z.string().nullish(),
	currency: z.string().nullish(),
	taxes: z.array(outTax).nullish(),
	$ref: z.string().nullish(),
});
const outRecurrence2 = z.looseObject({
	rule: z
		.looseObject({
			frequency: z.json().nullish(),
			from: z.string().nullish(),
			until: z.string().nullish(),
			interval: numeric.nullish(),
			count: numeric.nullish(),
			weekdays: z.array(numeric).nullish(),
		})
		.nullish(),
});
const outBookingExtraData = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	accountingCode: z.string().nullish(),
	id: reference.nullish(),
	productId: reference.nullish(),
	pricing: z
		.looseObject({
			amount: outPrice.nullish(),
			totalAmount: outPrice.nullish(),
			unit: z.string().nullish(),
			quantity: z.string().nullish(),
		})
		.nullish(),
});
const outOptionalRelationshipLinkage = z.looseObject({
	data: outLinkage.nullish(),
});
const outBookingData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			title: z.string().nullish(),
			url: z.string().nullish(),
			comments: z.string().nullish(),
			attendeesMessage: z.string().nullish(),
			hasCustomPrice: z.boolean().nullish(),
			price: outPrice.nullish(),
			estimatedPayablePrice: outEstimatedPayablePrice.nullish(),
			recurrence: outRecurrence2.nullish(),
			recurringId: reference.nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
			units: numeric.nullish(),
			canUpdate: z.boolean().nullish(),
			cancellationPeriod: numeric.nullish(),
			bookingCredits: z
				.looseObject({
					estimatedMinutesUsed: numeric.nullish(),
					estimatedAmountUsed: outPrice.nullish(),
				})
				.nullish(),
			bookingPasses: z
				.looseObject({ estimatedMinutesUsed: numeric.nullish() })
				.nullish(),
			bookingExtras: z.array(outBookingExtraData).nullish(),
			attendees: z
				.array(z.looseObject({ email: z.string().nullish() }))
				.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			membership: z
				.union([
					outRelationshipLinkage,
					z.looseObject({ data: z.json().nullish() }),
				])
				.nullish(),
			space: outRelationshipLinkage.nullish(),
			resource: outRelationshipLinkage.nullish(),
			event: outRelationshipLinkage.nullish(),
			externalBooking: outOptionalRelationshipLinkage.nullish(),
			recurringBookings: outRelatedLink.nullish(),
			followingRecurringBookings: outRelatedLink.nullish(),
		})
		.nullish(),
	meta: z.record(z.string(), z.json()).nullish(),
});
const inRecurrence = z.strictObject({
	rule: z
		.strictObject({
			frequency: z.enum(['daily', 'weekly', 'monthly', 'yearly']),
			from: day.optional().describe('A date in the form YYYY-MM-DD.'),
			until: day.optional().describe('A date in the form YYYY-MM-DD.'),
			count: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'How many times the booking should repeat. You have to provie `count` or `until` but not both.',
				),
			interval: z.number().int().min(1).optional(),
			weekdays: z
				.array(z.number().int().min(1))
				.nullable()
				.optional()
				.describe(
					'Only when frequency is weekly: Allows to repeat a booking on multiple weekdays. 1 is Monday, 7 is Sunday.',
				),
		})
		.refine((v) => (v.count === undefined) !== (v.until === undefined), {
			path: ['count'],
			message: 'Send count or until, not both',
		}),
});
const outHoursMinutesObject = z.looseObject({
	hours: numeric.nullish(),
	minutes: numeric.nullish(),
});
const outResourceDiscount = z.looseObject({
	pricePerHour: outPrice.nullish(),
	minimumDuration: outHoursMinutesObject.nullish(),
});
const outFixedRateCount = z.looseObject({
	price: z.string().nullish(),
	maximumDuration: outHoursMinutesObject.nullish(),
	count: numeric.nullish(),
});
const outResourcePaidTimeCap = z.looseObject({
	maximumDuration: outHoursMinutesObject.nullish(),
});
const outEffectiveDuration = z.looseObject({
	value: numeric.nullish(),
	unit: z.string().nullish(),
});
const outBookingPreviewData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			title: z.string().nullish(),
			comments: z.string().nullish(),
			hasCustomPrice: z.boolean().nullish(),
			price: outPrice.nullish(),
			estimatedPayablePrice: outEstimatedPayablePrice.nullish(),
			errors: z.looseObject({ conflict: z.boolean().nullish() }).nullish(),
			recurrence: outRecurrence2.nullish(),
			recurringId: reference.nullish(),
			appliedDiscounts: z.array(outResourceDiscount).nullish(),
			appliedFixedRates: z.array(outFixedRateCount).nullish(),
			appliedPriceCap: outResourcePaidTimeCap.nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
			effectiveDuration: outEffectiveDuration.nullish(),
			units: numeric.nullish(),
			canUpdate: z.boolean().nullish(),
			cancellationPeriod: numeric.nullish(),
			bookingCredits: z
				.looseObject({
					estimatedMinutesUsed: numeric.nullish(),
					estimatedAmountUsed: outPrice.nullish(),
				})
				.nullish(),
			bookingPasses: z
				.looseObject({ estimatedMinutesUsed: numeric.nullish() })
				.nullish(),
			bookingExtras: z.array(outBookingExtraData).nullish(),
			attendees: z
				.array(z.looseObject({ email: z.string().nullish() }))
				.nullish(),
			attendeesMessage: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			membership: z
				.union([
					outRelationshipLinkage,
					z.looseObject({ data: z.json().nullish() }),
				])
				.nullish(),
			space: outRelationshipLinkage.nullish(),
			resource: outRelationshipLinkage.nullish(),
			event: outRelationshipLinkage.nullish(),
			externalBooking: outOptionalRelationshipLinkage.nullish(),
			recurringBookings: outRelatedLink.nullish(),
			followingRecurringBookings: outRelatedLink.nullish(),
		})
		.nullish(),
	meta: z.record(z.string(), z.json()).nullish(),
});
const inMoney = z.strictObject({
	net: z
		.string()
		.regex(/^-?\d+(\.\d+)?$/)
		.describe('A decimal number.'),
});
const outAllocationData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			startsAt: z.string().nullish(),
			canceledTo: z.string().nullish(),
			cycleDuration: numeric.nullish(),
			minimumCommitment: numeric.nullish(),
			recurringMinimumCommitment: z.boolean().nullish(),
			cancellationPeriod: numeric.nullish(),
			pricePerCycle: outPrice.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			resource: outRelationshipLinkage.nullish(),
			space: outRelationshipLinkage.nullish(),
			allocatee: outOptionalRelationshipLinkage.nullish(),
		})
		.nullish(),
	meta: z.record(z.string(), z.json()).nullish(),
});
const outCalendarBlockerData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			from: z.string().nullish(),
			to: z.string().nullish(),
			title: z.string().nullish(),
			blockedFor: z.array(z.string()).nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			resources: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outPositiveMoney = z.looseObject({ net: z.string().nullish() });
const outFixedRate = z.looseObject({
	price: outPositiveMoney.nullish(),
	maximumDuration: outHoursMinutesObject.nullish(),
});
const outPricing = z.looseObject({
	currency: z.string().nullish(),
	pricePerHour: outPrice.nullish(),
	discounts: z.array(outResourceDiscount).nullish(),
	priceCaps: z.array(z.json()).nullish(),
	priceCap: outResourcePaidTimeCap.nullish(),
	taxes: z.array(outTax).nullish(),
	fixedRates: z.array(outFixedRate).nullish(),
});
const outCostCenter = z.looseObject({
	name: z.string().nullish(),
	number: z.string().nullish(),
});
const outRevenueAccount = z.looseObject({
	name: z.string().nullish(),
	number: z.string().nullish(),
});
const outRelationshipLinkageArray = z.looseObject({
	data: z.array(outLinkage).nullish(),
});
const outResourceData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			resourceType: z.string().nullish(),
			usage: z.string().nullish(),
			pricing: outPricing.nullish(),
			accountingCode: z.string().nullish(),
			area: z
				.array(
					z.looseObject({
						unit: z.string().nullish(),
						number: numeric.nullish(),
					}),
				)
				.nullish(),
			areaPreferredUnit: z.string().nullish(),
			costCenter: outCostCenter.nullish(),
			revenueAccount: outRevenueAccount.nullish(),
			description: z.string().nullish(),
			hidden: z.boolean().nullish(),
			onlyAdminsCanBook: z.boolean().nullish(),
			canBook: z.boolean().nullish(),
			units: numeric.nullish(),
			capacity: numeric.nullish(),
			cancellationPeriod: numeric.nullish(),
			bookingCutoff: numeric.nullish(),
			minBookingDuration: numeric.nullish(),
			maxBookingDuration: numeric.nullish(),
			color: z.string().nullish(),
			photo: z
				.looseObject({
					icon: outPhoto.nullish(),
					default: outPhoto.nullish(),
					small: outPhoto.nullish(),
					medium: outPhoto.nullish(),
					large: outPhoto.nullish(),
				})
				.nullish(),
			bookingTimes: z
				.array(
					z.union([
						z.looseObject({
							from: z.string().nullish(),
							to: z.string().nullish(),
							weekdays: z.array(numeric).nullish(),
						}),
						z.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						}),
					]),
				)
				.nullish(),
			bookingTimesString: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			categories: outRelationshipLinkageArray.nullish(),
			externalResource: outRelationshipLinkage.nullish(),
			media: outRelationshipLinkageArray.nullish(),
			resourceAvailability: outRelatedLink.nullish(),
			space: outRelationshipLinkage.nullish(),
			products: outRelationshipLinkageArray.nullish(),
		})
		.nullish(),
});
const outData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			availableTimes: z
				.array(
					z.looseObject({
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({ resource: outRelationshipLinkage.nullish() })
		.nullish(),
});
const inPositiveNetAmountWithCurrencyAndTaxes = z.strictObject({
	net: z
		.string()
		.regex(/^\d+(\.\d+)?$/)
		.describe('A positive decimal number (>= 0).'),
	currency: z
		.string()
		.regex(/^[A-Z]{3}$/)
		.describe('ISO 4217 3 letter currency code.'),
	taxes: z
		.array(
			z.strictObject({
				rate: z
					.string()
					.regex(/^\d+(\.\d+)?$/)
					.describe('A positive decimal number (>= 0).'),
				name: z.string(),
			}),
		)
		.nullable()
		.optional(),
});
const inCostCenter = z.strictObject({ name: z.string(), number: z.string() });
const inRevenueAccount = z.strictObject({
	name: z.string(),
	number: z.string(),
});
const inPositiveMoney = z.strictObject({
	net: z
		.string()
		.regex(/^\d+(\.\d+)?$/)
		.describe('A positive decimal number (>= 0).'),
});
const inHoursMinutesObject = z.strictObject({
	hours: z.number().int().min(0),
	minutes: z.number().int().min(0),
});
const inFixedRate = z.strictObject({
	price: inPositiveMoney,
	maximumDuration: inHoursMinutesObject,
});
const inPricing2 = z.strictObject({
	currency: z
		.string()
		.regex(/^[A-Z]{3}$/)
		.optional()
		.describe('ISO 4217 3 letter currency code.'),
	pricePerHour: inPositiveMoney.nullable().optional(),
	priceCap: z
		.strictObject({ maximumDuration: inHoursMinutesObject.optional() })
		.nullable()
		.optional()
		.describe('Only charges for the booking up to the given duration.'),
	priceCaps: z
		.array(
			z.strictObject({
				price: inPositiveMoney,
				maximumDuration: inHoursMinutesObject,
			}),
		)
		.optional()
		.describe('Deprecated. Always ignored if sent. Use priceCap instead.'),
	discounts: z
		.array(
			z.strictObject({
				pricePerHour: inPositiveMoney,
				minimumDuration: inHoursMinutesObject,
			}),
		)
		.optional(),
	taxes: z
		.array(
			z.strictObject({
				rate: z
					.string()
					.regex(/^\d+(\.\d+)?$/)
					.describe('A positive decimal number (>= 0).'),
				name: z.string(),
			}),
		)
		.nullable()
		.optional()
		.describe('Only the first tax is stored; further entries are ignored.'),
	fixedRates: z
		.array(inFixedRate)
		.optional()
		.describe(
			'When set, regular price, discounts, price caps etc are ignored.',
		),
});
const outAvatarPhoto = z.looseObject({
	thumb: outPhoto.nullish(),
	small: outPhoto.nullish(),
	large: outPhoto.nullish(),
	xlarge: outPhoto.nullish(),
	hd: outPhoto.nullish(),
});
const outMembershipData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			company: z.string().nullish(),
			confirmedAt: z.string().nullish(),
			canceledAt: z.string().nullish(),
			photo: outAvatarPhoto.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			bookingCredits: outRelatedLink.nullish(),
			space: z.looseObject({ data: outLinkage.nullish() }).nullish(),
			team: z.looseObject({ data: outLinkage.nullish() }).nullish(),
		})
		.nullish(),
});
const outCheckInData = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	attributes: z
		.looseObject({
			validFrom: z.string().nullish(),
			validUntil: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			membership: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outMembershipProfileData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			pronouns: z.string().nullish(),
			company: z.string().nullish(),
			photo: outAvatarPhoto.nullish(),
			published: z.boolean().nullish(),
			location: z.string().nullish(),
			birthday: z.string().nullish(),
			aboutMe: z.string().nullish(),
			website: z.string().nullish(),
			twitter: z.string().nullish(),
			facebook: z.string().nullish(),
			linkedin: z.string().nullish(),
			github: z.string().nullish(),
			instagram: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({ membership: z.record(z.string(), z.json()).nullish() })
		.nullish(),
});
const outMembershipPlanExtraData = z.looseObject({
	accountingCode: z.string().nullish(),
	cycleDuration: numeric.nullish(),
	name: z.string().nullish(),
	pricePerCycle: outPrice.nullish(),
});
const outMembershipPlanData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			accountingCode: z.string().nullish(),
			canceledAt: z.string().nullish(),
			cycleDuration: numeric.nullish(),
			description: z.string().nullish(),
			extras: z.array(outMembershipPlanExtraData).nullish(),
			name: z.string().nullish(),
			pricePerCycle: outPrice.nullish(),
			startsAt: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			membership: z.looseObject({ data: outLinkage.nullish() }).nullish(),
		})
		.nullish(),
});
const outTeamData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			billingAddress: outInvoiceAddress.nullish(),
			billingEmails: z.array(z.string()).nullish(),
			name: z.string().nullish(),
			taxId: reference.nullish(),
			customerNumber: z.string().nullish(),
			photo: outAvatarPhoto.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: z.looseObject({ data: outLinkage.nullish() }).nullish(),
		})
		.nullish(),
});
const outAddress = z.looseObject({
	name: z.string().nullish(),
	company: z.string().nullish(),
	fullAddress: z.string().nullish(),
});
const outContactData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			email: z.string().nullish(),
			address: outAddress.nullish(),
			phone: z.string().nullish(),
			photo: outAvatarPhoto.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: outRelationshipLinkage.nullish(),
			membership: outOptionalRelationshipLinkage.nullish(),
		})
		.nullish(),
});
const outEventData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			from: z.string().nullish(),
			to: z.string().nullish(),
			title: z.string().nullish(),
			canDepublish: z.boolean().nullish(),
			color: z.string().nullish(),
			audience: z.string().nullish(),
			expectedRevenue: z.array(outPrice).nullish(),
			publishedState: z.string().nullish(),
			publicPage: z.boolean().nullish(),
			publicUrl: z.string().nullish(),
			description: z.string().nullish(),
			videoUrl: z.string().nullish(),
			image: z
				.looseObject({
					icon: outPhoto.nullish(),
					default: outPhoto.nullish(),
					small: outPhoto.nullish(),
					medium: outPhoto.nullish(),
					large: outPhoto.nullish(),
				})
				.nullish(),
			location: z.string().nullish(),
			capacity: numeric.nullish(),
			tags: z.array(z.string()).nullish(),
			price: outPrice.nullish(),
			visitorPrice: outPrice.nullish(),
			accountingCode: z.string().nullish(),
			visitorAccountingCode: z.string().nullish(),
			costCenter: outCostCenter.nullish(),
			revenueAccount: outRevenueAccount.nullish(),
			visitorCostCenter: outCostCenter.nullish(),
			visitorRevenueAccount: outRevenueAccount.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			resources: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			bookings: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			messages: z
				.looseObject({
					links: z.looseObject({ related: z.string().nullish() }).nullish(),
				})
				.nullish(),
			space: z
				.looseObject({
					data: z
						.looseObject({
							type: z.string().nullish(),
							id: reference.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			publication: z
				.looseObject({
					links: z.looseObject({ related: z.string().nullish() }).nullish(),
				})
				.nullish(),
			attendances: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: reference.nullish(),
							}),
						)
						.nullish(),
					meta: z.looseObject({ count: numeric.nullish() }).nullish(),
					links: z.looseObject({ related: z.string().nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outEventAttendanceData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			createdAt: z.string().nullish(),
			price: outPrice.nullish(),
			accountingCode: z.string().nullish(),
			numberOfAttendees: numeric.nullish(),
			visibility: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			event: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			attendee: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const inNetAmountWithCurrency = z.strictObject({
	net: z
		.string()
		.regex(/^-?\d+(\.\d+)?$/)
		.describe('A decimal number.'),
	currency: z
		.string()
		.regex(/^[A-Z]{3}$/)
		.describe('ISO 4217 3 letter currency code.'),
});
const inGrossAmountWithCurrency = z.strictObject({
	gross: z
		.string()
		.regex(/^-?\d+(\.\d+)?$/)
		.describe('A decimal number.'),
	currency: z
		.string()
		.regex(/^[A-Z]{3}$/)
		.describe('ISO 4217 3 letter currency code.'),
});
const outEventMessageData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({ trigger: z.string().nullish(), body: z.string().nullish() })
		.nullish(),
	relationships: z
		.looseObject({
			event: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outBookingTime = z.looseObject({
	from: z.string().nullish(),
	to: z.string().nullish(),
});
const outAppliedDiscountCode = z.looseObject({
	code: z.string().nullish(),
	name: z.string().nullish(),
	value: z.string().nullish(),
	unit: z.string().nullish(),
	amounts: z.array(outPrice).nullish(),
});
const outExternalBookingData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			price: outPrice.nullish(),
			totalPrice: z
				.looseObject({
					net: z.string().nullish(),
					gross: z.string().nullish(),
					taxes: z.array(outTax).nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
			timeUnit: z.string().nullish(),
			bookingTimes: z.array(outBookingTime).nullish(),
			effectiveDuration: outEffectiveDuration.nullish(),
			title: z.string().nullish(),
			canUpdate: z.boolean().nullish(),
			numberOfVisitors: numeric.nullish(),
			acceptedTerms: z.boolean().nullish(),
			bookerType: z.string().nullish(),
			name: z.string().nullish(),
			company: z.string().nullish(),
			billingAddress: z.string().nullish(),
			structuredBillingAddress: outInvoiceAddress.nullish(),
			email: z.string().nullish(),
			comments: z.string().nullish(),
			adminComments: z.string().nullish(),
			phone: z.string().nullish(),
			taxId: reference.nullish(),
			status: z.string().nullish(),
			canceledBy: z.string().nullish(),
			bookingExtras: z.array(outBookingExtraData).nullish(),
			accountingCode: z.string().nullish(),
			discount: outAppliedDiscountCode.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			invoices: outRelationshipLinkageArray.nullish(),
			paymentMethod: outOptionalRelationshipLinkage.nullish(),
			resource: outOptionalRelationshipLinkage.nullish(),
			space: outRelationshipLinkage.nullish(),
			contact: outOptionalRelationshipLinkage.nullish(),
		})
		.nullish(),
});
const outInvoiceData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			invoiceText: z.string().nullish(),
			billingEmails: z.array(z.string()).nullish(),
			invoiceDate: z.string().nullish(),
			paidDate: z.string().nullish(),
			paidStatus: z.string().nullish(),
			dueDate: z.string().nullish(),
			eInvoicingReady: z.boolean().nullish(),
			remindAt: z.string().nullish(),
			number: z.string().nullish(),
			title: z.string().nullish(),
			sentStatus: z.string().nullish(),
			reminderStatus: z.string().nullish(),
			sentRemindersCount: numeric.nullish(),
			lastReminderSentAt: z.string().nullish(),
			senderTaxId: reference.nullish(),
			taxId: reference.nullish(),
			taxIdName: z.string().nullish(),
			chargeAt: z.string().nullish(),
			canCharge: z.boolean().nullish(),
			canUpdate: z.boolean().nullish(),
			customerNumber: z.string().nullish(),
			recipientAddress: outInvoiceAddress.nullish(),
			senderAddress: outInvoiceAddress.nullish(),
			notes: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						description: z.string().nullish(),
						paid: z.boolean().nullish(),
						quantity: z.string().nullish(),
						accountingCode: z.string().nullish(),
						costCenter: outCostCenter.nullish(),
						revenueAccount: outRevenueAccount.nullish(),
						amount: outPrice.nullish(),
						totalAmount: outPrice.nullish(),
					}),
				)
				.nullish(),
			payableAmount: z.string().nullish(),
			paidAmount: z.string().nullish(),
			totalAmount: outPrice.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			contact: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			debitor: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			membership: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			team: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			space: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			correctedInvoice: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			paymentMethods: z
				.looseObject({
					links: z.looseObject({ related: z.string().nullish() }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outExternalResourceData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			resourceType: z.string().nullish(),
			area: z
				.array(
					z.looseObject({
						unit: z.string().nullish(),
						number: numeric.nullish(),
					}),
				)
				.nullish(),
			areaPreferredUnit: z.string().nullish(),
			accountingCode: z.string().nullish(),
			costCenter: outCostCenter.nullish(),
			revenueAccount: outRevenueAccount.nullish(),
			pricing: outPricing.nullish(),
			priceCaps: z.array(z.json()).nullish(),
			cancellationPeriod: numeric.nullish(),
			bookingCutoff: numeric.nullish(),
			effectiveBookingCutoff: numeric.nullish(),
			description: z.string().nullish(),
			instructions: z.string().nullish(),
			capacity: numeric.nullish(),
			minBookingDuration: numeric.nullish(),
			maxBookingDuration: numeric.nullish(),
			color: z.string().nullish(),
			photo: z
				.looseObject({
					icon: outPhoto.nullish(),
					default: outPhoto.nullish(),
					small: outPhoto.nullish(),
					medium: outPhoto.nullish(),
					large: outPhoto.nullish(),
				})
				.nullish(),
			rates: z
				.array(
					z.looseObject({
						pricePerUnit: z
							.looseObject({
								net: z.string().nullish(),
								gross: z.string().nullish(),
								currency: z.string().nullish(),
								taxes: z
									.array(
										z.looseObject({
											name: z.string().nullish(),
											rate: z.string().nullish(),
											amount: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						priceCap: z
							.looseObject({
								maximumDuration: z
									.looseObject({
										hours: numeric.nullish(),
										minutes: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						discounts: z
							.array(
								z.looseObject({
									pricePerHour: z
										.looseObject({ $ref: z.string().nullish() })
										.nullish(),
									minimumDuration: z
										.looseObject({
											hours: numeric.nullish(),
											minutes: numeric.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						unit: z.string().nullish(),
						cancellationPeriod: numeric.nullish(),
						minBookingDuration: numeric.nullish(),
						maxBookingDuration: numeric.nullish(),
						bookingCutoff: numeric.nullish(),
					}),
				)
				.nullish(),
			bookingTimes: z
				.array(
					z.union([
						z.looseObject({
							from: z.string().nullish(),
							to: z.string().nullish(),
							weekdays: z.array(numeric).nullish(),
						}),
						z.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						}),
					]),
				)
				.nullish(),
			bookingsRequireApproval: z.boolean().nullish(),
			bookingTimesString: z.string().nullish(),
			payLater: z.boolean().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			resourceAvailability: outRelatedLink.nullish(),
			resource: outRelationshipLinkage.nullish(),
			media: outRelationshipLinkageArray.nullish(),
			space: outRelationshipLinkage.nullish(),
			products: outRelationshipLinkageArray.nullish(),
		})
		.nullish(),
});
const outDropInPassData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			price: outPrice.nullish(),
			comments: z.string().nullish(),
			taxId: reference.nullish(),
			billingAddress: outAddress.nullish(),
			validOn: z.string().nullish(),
			onboardingInstructions: z.string().nullish(),
			timeAvailability: z
				.array(
					z.union([
						z.looseObject({
							from: z.string().nullish(),
							to: z.string().nullish(),
							weekdays: z.array(numeric).nullish(),
						}),
						z.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						}),
					]),
				)
				.nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			dropInPassTemplate: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			invoices: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			contact: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			dropInPassPurchase: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outDropInPassTemplateData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			description: z.string().nullish(),
			onboardingInstructions: z.string().nullish(),
			timeAvailability: z
				.array(
					z.union([
						z.looseObject({
							from: z.string().nullish(),
							to: z.string().nullish(),
							weekdays: z.array(numeric).nullish(),
						}),
						z.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						}),
					]),
				)
				.nullish(),
			photo: z
				.looseObject({
					icon: outPhoto.nullish(),
					default: outPhoto.nullish(),
					small: outPhoto.nullish(),
					medium: outPhoto.nullish(),
					large: outPhoto.nullish(),
				})
				.nullish(),
			color: z.string().nullish(),
			price: outPrice.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: outRelationshipLinkage.nullish(),
			availability: outRelatedLink.nullish(),
		})
		.nullish(),
});
const outDiscountCodeData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			unit: z.string().nullish(),
			value: z.string().nullish(),
		})
		.nullish(),
});
const inStructuredAddress = z.strictObject({
	name: z.string().nullable(),
	company: z.string().nullable(),
	street: z.string(),
	postCode: z.string(),
	city: z.string(),
	state: z.string().optional(),
	countryCode: z.string(),
});
const inAddress2 = z.strictObject({
	name: z.string().nullable(),
	company: z.string().nullable(),
	fullAddress: z.string(),
});
const outProductData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			description: z.string().nullish(),
			accountingCode: z.string().nullish(),
			costCenter: outCostCenter.nullish(),
			revenueAccount: outRevenueAccount.nullish(),
			enabledForScopes: z.array(z.string()).nullish(),
			pricing: z
				.looseObject({
					unit: z.string().nullish(),
					quantity: z.string().nullish(),
					price: outPrice.nullish(),
				})
				.nullish(),
			rates: z
				.array(
					z.looseObject({
						unit: z.string().nullish(),
						priceUnit: z.string().nullish(),
						billingFrequency: z.string().nullish(),
						price: outPrice.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	relationships: z
		.looseObject({
			space: outRelationshipLinkage.nullish(),
			category: outOptionalRelationshipLinkage.nullish(),
		})
		.nullish(),
});
const outArticleData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z
		.looseObject({ title: z.string().nullish(), content: z.string().nullish() })
		.nullish(),
	relationships: z
		.looseObject({
			space: z
				.looseObject({
					data: z
						.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outNetworkMembershipData = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	attributes: z.looseObject({ name: z.string().nullish() }).nullish(),
	relationships: z
		.looseObject({
			space: z.looseObject({ data: outLinkage.nullish() }).nullish(),
		})
		.nullish(),
});

export const cobotEndpointInputSchemas = {
	'account.get': z.strictObject({
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. `memberOf` and `adminOf` require the `read_spaces` scope. `memberships` requires the `read_memberships` scope.',
			),
	}),
	'spaces.get': z.strictObject({ space_id: key }),
	'spaces.listUrls': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'spaces.getProfile': z.strictObject({ space_profile_id: key }),
	'spaces.listPaymentMethods': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'spaces.listCostCenters': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'spaces.listRevenueAccounts': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'spaces.getBillingDetails': z.strictObject({ space_id: key }),
	'spaces.listEmailTexts': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'bookings.list': z.strictObject({
		space_id: key,
		from: moment.describe('Start of the time range.'),
		to: moment.describe('End of the time range.'),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. When requesting events, the access token needs the read_events scope. When requesting external bookings, the access token needs the read_external_bookings scope.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'bookings.get': z.strictObject({ booking_id: key }),
	'bookings.listForMember': z.strictObject({
		membership_id: key,
		from: moment.describe('Start of the time range.'),
		to: moment.describe('End of the time range.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'bookings.listSeries': z.strictObject({
		recurring_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'bookings.preview': z.strictObject({
		body: z
			.strictObject({
				from: moment,
				to: moment,
				units: z.number().int().min(1).optional(),
				recurrence: inRecurrence.optional(),
				bookingExtras: z
					.array(
						z.union([
							z.strictObject({
								id: identifier.describe(
									'ID of an existing booking extra to update. Only quantity can be changed.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
							z.strictObject({
								productId: identifier.describe(
									'ID of a product to create a new booking extra from.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
						]),
					)
					.optional()
					.describe(
						'Extras to be booked with this booking. They have to be linked with the associated resource.',
					),
				resource_ids: z.array(key).min(1),
				membership_id: key.optional(),
				booking_id: key.optional().describe('The booking you want to change.'),
			})
			.refine(inOrder, endFirst),
	}),
	'bookings.create': z.strictObject({
		body: z
			.strictObject({
				units: z.number().int().min(1).optional(),
				from: moment,
				to: moment,
				title: z.string().nullable().optional(),
				url: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Optional link related to the booking (e.g. meeting or video call).',
					),
				customPrice: inMoney
					.nullable()
					.optional()
					.describe(
						'When set by an admin it overwrites price calculation and uses the set price',
					),
				comments: z.string().nullable().optional(),
				attendeesMessage: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Message to be sent to additional attendees (see attendees attribute).',
					),
				recurrence: inRecurrence.optional(),
				bookingExtras: z
					.array(
						z.union([
							z.strictObject({
								id: identifier.describe(
									'ID of an existing booking extra to update. Only quantity can be changed.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
							z.strictObject({
								productId: identifier.describe(
									'ID of a product to create a new booking extra from.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
						]),
					)
					.optional()
					.describe(
						'Extras to be booked with this booking. They have to be linked with the associated resource.',
					),
				attendees: z
					.array(z.strictObject({ email: email }))
					.optional()
					.describe('Optional list of additional attendees for this booking.'),
				resource_id: key.describe('From resources.list.'),
				membership_id: key
					.optional()
					.describe(
						'The member who books. Leave it out to block the resource for the space.',
					),
			})
			.refine(inOrder, endFirst),
	}),
	'bookings.createAsMember': z.strictObject({
		membership_id: key,
		body: z
			.strictObject({
				units: z.number().int().min(1).optional(),
				from: moment,
				to: moment,
				title: z.string().nullable().optional(),
				url: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Optional link related to the booking (e.g. meeting or video call).',
					),
				comments: z.string().nullable().optional(),
				attendeesMessage: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Message to be sent to additional attendees (see attendees attribute).',
					),
				recurrence: inRecurrence.optional(),
				bookingExtras: z
					.array(
						z.union([
							z.strictObject({
								id: identifier.describe(
									'ID of an existing booking extra to update. Only quantity can be changed.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
							z.strictObject({
								productId: identifier.describe(
									'ID of a product to create a new booking extra from.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
						]),
					)
					.optional()
					.describe(
						'Extras to be booked with this booking. They have to be linked with the associated resource.',
					),
				attendees: z
					.array(z.strictObject({ email: email }))
					.optional()
					.describe('Optional list of additional attendees for this booking.'),
				resource_id: key.describe('From resources.list.'),
			})
			.refine(inOrder, endFirst),
	}),
	'bookings.updateText': z.strictObject({
		booking_id: key,
		body: z
			.strictObject({
				title: z.string().nullable().optional(),
				url: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Optional link related to the booking (e.g. meeting or video call).',
					),
				comments: z.string().nullable().optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'bookings.update': z.strictObject({
		booking_id: key,
		body: z
			.strictObject({
				from: moment.optional(),
				to: moment.optional(),
				units: z.number().int().min(1).optional(),
				customPrice: inMoney
					.nullable()
					.optional()
					.describe(
						'When set by an admin it overwrites price calculation and uses the set price',
					),
				attendeesMessage: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Message to be sent to additional attendees after the booking is updated. If no message is provided, the existing message is removed to avoid re-sending the same message.',
					),
				bookingExtras: z
					.array(
						z.union([
							z.strictObject({
								id: identifier.describe(
									'ID of an existing booking extra to update. Only quantity can be changed.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
							z.strictObject({
								productId: identifier.describe(
									'ID of a product to create a new booking extra from.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
						]),
					)
					.optional()
					.describe(
						"Extras to be booked with this booking. Use id to update an existing extra's quantity (preserves original pricing). Use productId to add a new extra from a product (uses current product pricing). Products must be enabled for the resource.",
					),
				attendees: z
					.array(z.strictObject({ email: email }))
					.optional()
					.describe(
						'Optional list of additional attendees for this booking. Excluding the member the booking is for.',
					),
				resource_id: key.optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			)
			.refine(inOrder, endFirst),
	}),
	'bookings.delete': z.strictObject({ booking_id: key }),
	'bookings.previewSeriesChange': z.strictObject({
		booking_id: key,
		body: z
			.strictObject({
				from: moment
					.optional()
					.describe(
						'New start time of the booking. Its time of day and the resulting duration are applied to all following bookings on their respective dates.',
					),
				to: moment.optional(),
				title: z.string().nullable().optional(),
				url: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Optional link related to the booking (e.g. meeting or video call).',
					),
				comments: z.string().nullable().optional(),
				bookingExtras: z
					.array(
						z.union([
							z.strictObject({
								id: identifier.describe(
									'ID of an existing booking extra to update. Only quantity can be changed.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
							z.strictObject({
								productId: identifier.describe(
									'ID of a product to create a new booking extra from.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
						]),
					)
					.optional()
					.describe(
						'Extras applied to every following booking, replacing their current extras. They have to be linked with the associated resource.',
					),
				attendees: z
					.array(z.strictObject({ email: email }))
					.optional()
					.describe(
						'Optional list of additional attendees, replacing the current attendees of every following booking. Excluding the member the booking is for.',
					),
				recurrence: inRecurrence.optional(),
			})
			.refine(inOrder, endFirst),
	}),
	'bookings.updateSeries': z.strictObject({
		booking_id: key,
		body: z
			.strictObject({
				from: moment
					.optional()
					.describe(
						'New start time of the booking. Its time of day and the resulting duration are applied to all following bookings on their respective dates.',
					),
				to: moment.optional(),
				title: z.string().nullable().optional(),
				url: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Optional link related to the booking (e.g. meeting or video call).',
					),
				comments: z.string().nullable().optional(),
				bookingExtras: z
					.array(
						z.union([
							z.strictObject({
								id: identifier.describe(
									'ID of an existing booking extra to update. Only quantity can be changed.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
							z.strictObject({
								productId: identifier.describe(
									'ID of a product to create a new booking extra from.',
								),
								quantity: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
							}),
						]),
					)
					.optional()
					.describe(
						'Extras applied to every following booking, replacing their current extras. They have to be linked with the associated resource.',
					),
				attendees: z
					.array(z.strictObject({ email: email }))
					.optional()
					.describe(
						'Optional list of additional attendees, replacing the current attendees of every following booking. Excluding the member the booking is for.',
					),
				recurrence: inRecurrence.optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			)
			.refine(inOrder, endFirst),
	}),
	'bookings.deleteSeries': z.strictObject({ booking_id: key }),
	'allocations.list': z.strictObject({
		space_id: key,
		from: day.describe('Start of the date range (inclusive).'),
		to: day.describe('End of the date range (inclusive).'),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Related resources to include. `allocatee` is the membership or team the resource is allocated to. When used, the access token must include `read_memberships` and `read_teams`.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'allocations.get': z.strictObject({ allocation_id: key }),
	'calendarBlockers.list': z.strictObject({
		space_id: key,
		from: day.describe('Start of the date range.'),
		to: day.describe('End of the date range.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'calendarBlockers.get': z.strictObject({ calendar_blocker_id: key }),
	'resources.list': z.strictObject({
		space_id: key,
		usage: z
			.enum(['bookable', 'allocatable', 'all'])
			.optional()
			.describe(
				'Filter resources by their usage. Defaults to `bookable` for backward compatibility.',
			),
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. Including `categories` requires the `read_resource_categories` scope. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'resources.get': z.strictObject({
		resource_id: key,
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
	}),
	'resources.listAvailable': z.strictObject({
		space_id: key,
		from: moment.describe(
			'The start of the timespan to check for availability.',
		),
		to: moment.describe('The end of the timespan to check for availability.'),
		ignore_booking_id: identifier
			.optional()
			.describe(
				'Id of a booking to not consider when determining availability. Useful for determining availbility before moving a booking to a different time.',
			),
		ignore_booking_times: z
			.union([z.literal(true), z.literal(false)])
			.optional()
			.describe(
				"If set to true, returns resources as available even when the requested time is outside of the resource's booking times setting or blocked by calendar blockers. Option available only for admins of a space.",
			),
		resource_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe(
				'Limit returned resources to the given resource ids (comma separated).',
			),
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. Including `categories` requires the `read_resource_categories` scope. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
	}),
	'resources.getAvailability': z.strictObject({
		resource_id: key,
		from: moment.describe('The time from when on to return the availability.'),
		to: moment.describe('The time until when to return the availability.'),
	}),
	'resources.listAvailabilities': z.strictObject({
		space_id: key,
		from: moment.describe('The time from when on to return the availability.'),
		to: moment.describe('The time until when to return the availability.'),
		resource_ids: z
			.array(key)
			.min(1)
			.describe('List of resource ids to return availabilities for.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'resources.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			resourceType: z.enum(['room', 'desk', 'other']).nullable().optional(),
			pricePerHour: inPositiveNetAmountWithCurrencyAndTaxes
				.optional()
				.describe(
					"Positive amount with currency and taxes. Not setting any taxes uses the space's default taxes. If taxes are set, only the first entry is stored.",
				),
			description: z.string().nullable().optional(),
			onlyAdminsCanBook: z
				.boolean()
				.optional()
				.describe('Resource can be seen by members but not booked.'),
			units: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('How many people can book in the same time'),
			capacity: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('How many people can fit inside'),
			bookingCutoff: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"This limits how many hours in advance of a booking's start time it can be made by members.",
				),
			cancellationPeriod: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"This limits how many hours in advance of a booking's start time it can still be edited or canceled by members.",
				),
			minBookingDuration: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('in minutes'),
			maxBookingDuration: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('in minutes'),
			color: z
				.string()
				.regex(/^#[a-fA-F0-9]{6}$/)
				.nullable()
				.optional(),
			bookingTimesString: z
				.string()
				.nullable()
				.optional()
				.describe(
					'When (weekdays, times) the resource can be booked. See the resource form in the admin section for the format.',
				),
			accountingCode: z.string().nullable().optional(),
			costCenter: inCostCenter.nullable().optional(),
			revenueAccount: inRevenueAccount.nullable().optional(),
			discounts: z
				.array(
					z.strictObject({
						pricePerHour: inPositiveMoney,
						minimumDuration: inHoursMinutesObject,
					}),
				)
				.optional(),
			pricing: inPricing2
				.optional()
				.describe(
					'A pricing object, containing all pricing information to create/update a resource.',
				),
			space_id: key,
			hidden: z.literal(true).describe('Always true.'),
		}),
	}),
	'resources.update': z.strictObject({
		resource_id: key,
		body: z
			.strictObject({
				name: z.string().optional(),
				resourceType: z.enum(['room', 'desk', 'other']).nullable().optional(),
				pricePerHour: inPositiveNetAmountWithCurrencyAndTaxes
					.optional()
					.describe(
						"Positive amount with currency and taxes. Not setting any taxes uses the space's default taxes. If taxes are set, only the first entry is stored.",
					),
				description: z.string().nullable().optional(),
				hidden: z
					.boolean()
					.optional()
					.describe('Resource is hidden from members. Only admins can see it.'),
				onlyAdminsCanBook: z
					.boolean()
					.optional()
					.describe('Resource can be seen by members but not booked.'),
				units: z
					.number()
					.int()
					.min(1)
					.nullable()
					.describe('How many people can book in the same time'),
				capacity: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('How many people can fit inside'),
				bookingCutoff: z
					.number()
					.int()
					.nullable()
					.describe(
						"This limits how many hours in advance of a booking's start time it can be made by members.",
					),
				cancellationPeriod: z
					.number()
					.int()
					.nullable()
					.describe(
						"This limits how many hours in advance of a booking's start time it can still be edited or canceled by members.",
					),
				minBookingDuration: z.number().int().nullable().describe('in minutes'),
				maxBookingDuration: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('in minutes'),
				color: z
					.string()
					.regex(/^#[a-fA-F0-9]{6}$/)
					.nullable()
					.optional(),
				bookingTimesString: z
					.string()
					.nullable()
					.optional()
					.describe(
						'When (weekdays, times) the resource can be booked. See the resource form in the admin section for the format.',
					),
				accountingCode: z.string().nullable().optional(),
				costCenter: inCostCenter.nullable().optional(),
				revenueAccount: inRevenueAccount.nullable().optional(),
				discounts: z
					.array(
						z.strictObject({
							pricePerHour: inPositiveMoney,
							minimumDuration: inHoursMinutesObject,
						}),
					)
					.optional(),
				pricing: inPricing2
					.optional()
					.describe(
						'A pricing object, containing all pricing information to create/update a resource.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'members.list': z.strictObject({
		space_id: key,
		from: day.describe(
			'Only return memberships that have not been canceled or been canceled on or after the given date.',
		),
		to: day.describe(
			'Only return memberships that have been confirmed before or on the given date.',
		),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'members.search': z.strictObject({
		space_id: key,
		query: z.string().describe('The text query to search for.'),
		fields: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of indexed fields to search. When omitted, every indexed field is searched.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'members.get': z.strictObject({ membership_id: key }),
	'members.listBookingCredits': z.strictObject({
		membership_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'members.listCheckIns': z.strictObject({
		membership_id: key,
		from: moment.describe('Start of the time range.'),
		to: moment.describe('End of the time range.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'memberProfiles.list': z.strictObject({
		space_id: key,
		membership_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe('Only return profiles for the given memberships ids.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'memberProfiles.listPublished': z.strictObject({
		space_id: key,
		membership_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe('Only return profiles for the given memberships ids.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'memberProfiles.get': z.strictObject({ membership_profile_id: key }),
	'memberProfiles.update': z.strictObject({
		membership_profile_id: key,
		body: z
			.strictObject({
				location: z.string().optional(),
				aboutMe: z.string().optional(),
				twitter: z.string().optional(),
				instagram: z.string().optional(),
				facebook: z.string().optional(),
				linkedin: z.string().optional(),
				github: z.string().optional(),
				website: z.string().optional(),
				phone: z.string().optional(),
				email: email.optional(),
				company: z.string().optional(),
				pronouns: z.string().optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'plans.list': z.strictObject({
		space_id: key,
		from: day.describe(
			'Only return membership plans that have been active from the given date on.',
		),
		to: day.describe(
			'Only return membership plans that have been active until the given date.',
		),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'teams.list': z.strictObject({
		space_id: key,
		from: day.describe(
			'Only return teams that have not been canceled or been canceled on or after the given date.',
		),
		to: day.describe(
			'Only return teams that have been confirmed before or on the given date.',
		),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'teams.get': z.strictObject({ team_id: key }),
	'contacts.list': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'contacts.search': z.strictObject({
		space_id: key,
		query: z
			.string()
			.describe(
				'The search query. Contact names, emails, companies and tags are searched.',
			),
		sort: z
			.string()
			.optional()
			.describe('Sort results. Prefix with - for descending order.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'contacts.get': z.strictObject({ contact_id: key }),
	'checkIns.create': z.strictObject({
		body: z.strictObject({
			checkInToken: z
				.string()
				.describe(
					'A previously created token via the check-in token API that is associated with the membership (typically a MAC address or RFID token).',
				),
			space_id: key,
		}),
	}),
	'checkIns.checkOut': z.strictObject({ check_in_id: key }),
	'checkIns.getCurrent': z.strictObject({
		space_id: key,
		check_in_token: z
			.string()
			.describe(
				'A check-in token of the membership the check-ins belong to. Check-in tokens are created via the check-in token API and are typically MAC addresses or RFID tokens.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'events.list': z.strictObject({
		space_id: key,
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. Including `attendances.attendee` will also return `attendances`. A maximum of 5 attendances per event is returned. If the current user is attending, their attendance will be included in the 5.',
			),
		from: moment.describe('The start of the time range.'),
		to: moment.describe('The end of the time range.'),
		published_state: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Return draft/published events. Only admins can request draft events.',
			),
		tags: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Only events with one of these tags. An empty text stands for events without any: send it alone, or between two others.',
			),
		resource_ids: z
			.array(z.union([key, z.literal('')]))
			.min(1)
			.optional()
			.describe(
				'Only events that use one of these resources. An empty text stands for events without any: send it alone, or between two others.',
			),
		attendee_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe(
				'Filter events by who is attending. Pass a List of ids (for now only membership ids).',
			),
		sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Whether to sort events by date ascending or descending.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'events.get': z.strictObject({
		event_id: key,
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. Including `attendances.attendee` will also return `attendances`. A maximum of 5 attendances per event is returned. If the current user is attending, their attendance will be included in the 5.',
			),
	}),
	'events.listTags': z.strictObject({
		space_id: key,
		from: moment
			.optional()
			.describe('The start of the time range. If omitted, 12 months ago.'),
		to: moment
			.optional()
			.describe('The end of the time range. If omitted, now.'),
	}),
	'events.create': z.strictObject({
		body: z
			.strictObject({
				from: moment,
				to: moment,
				title: z.string(),
				audience: z.enum(['membersOnly', 'public']),
				description: z.string().nullable().optional(),
				color: z
					.string()
					.regex(/^#[a-fA-F0-9]{6}$/)
					.nullable()
					.optional(),
				videoUrl: z
					.string()
					.nullable()
					.optional()
					.describe('Video stream/call URL for online events.'),
				location: z.string().nullable().optional(),
				capacity: z
					.number()
					.int()
					.min(1)
					.nullable()
					.optional()
					.describe('How many people can attend/tickets will be sold.'),
				tags: z.array(z.string()).optional(),
				price: z
					.union([inNetAmountWithCurrency, inGrossAmountWithCurrency])
					.nullable()
					.optional()
					.describe(
						'Price for one ticket. Can be passed either as net or gross value.',
					),
				visitorPrice: z
					.union([inNetAmountWithCurrency, inGrossAmountWithCurrency])
					.nullable()
					.optional()
					.describe(
						'Price for one ticket for a visitor, if visitors should pay a different price than members. Can be passed either as net or gross value.',
					),
				accountingCode: z.string().nullable().optional(),
				visitorAccountingCode: z.string().nullable().optional(),
				costCenter: inCostCenter.nullable().optional(),
				revenueAccount: inRevenueAccount.nullable().optional(),
				space_id: key,
				resource_ids: z.array(key).min(1).optional(),
			})
			.refine(inOrder, endFirst),
	}),
	'events.update': z.strictObject({
		event_id: key,
		body: z
			.strictObject({
				from: moment.optional(),
				to: moment.optional(),
				title: z.string().optional(),
				audience: z.enum(['membersOnly', 'public']).optional(),
				description: z.string().nullable().optional(),
				color: z
					.string()
					.regex(/^#[a-fA-F0-9]{6}$/)
					.nullable()
					.optional(),
				videoUrl: z
					.string()
					.nullable()
					.optional()
					.describe('Video stream/call URL for online events.'),
				publicPage: z
					.boolean()
					.optional()
					.describe('Whether to provide a publicly accessible event page.'),
				location: z.string().nullable().optional(),
				capacity: z
					.number()
					.int()
					.min(1)
					.nullable()
					.optional()
					.describe('How many people can attend/tickets will be sold.'),
				tags: z.array(z.string()).optional(),
				price: z
					.union([inNetAmountWithCurrency, inGrossAmountWithCurrency])
					.nullable()
					.optional()
					.describe(
						'Price for one ticket. Can be passed either as net or gross value.',
					),
				visitorPrice: z
					.union([inNetAmountWithCurrency, inGrossAmountWithCurrency])
					.nullable()
					.optional()
					.describe(
						'Price for one ticket for a visitor, if visitors should pay a different price than members. Can be passed either as net or gross value.',
					),
				accountingCode: z.string().nullable().optional(),
				visitorAccountingCode: z.string().nullable().optional(),
				costCenter: inCostCenter.nullable().optional(),
				revenueAccount: inRevenueAccount.nullable().optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			)
			.refine(inOrder, endFirst),
	}),
	'events.publish': z.strictObject({ event_id: key }),
	'events.unpublish': z.strictObject({ event_id: key }),
	'events.delete': z.strictObject({ event_id: key }),
	'eventAttendances.list': z.strictObject({
		event_id: key,
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Include attendees. Requires `read_memberships` scope.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'eventAttendances.get': z.strictObject({
		event_attendance_id: key,
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Include attendee. Requires `read_memberships` and `read_contacts` scope.',
			),
	}),
	'eventAttendances.create': z.strictObject({
		body: z.strictObject({
			visibility: z
				.enum(['admins', 'members', 'public'])
				.optional()
				.describe(
					'Who can see the attendance/attendee data. Default is admins.',
				),
			event_id: key,
			membership_id: key,
		}),
	}),
	'eventAttendances.delete': z.strictObject({ event_attendance_id: key }),
	'eventMessages.list': z.strictObject({
		event_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'eventMessages.get': z.strictObject({ event_message_id: key }),
	'eventMessages.create': z.strictObject({
		body: z.strictObject({
			trigger: z
				.enum(['attended', 'published'])
				.describe(
					"What triggers the message to be sent. The 'published' trigger will send a message to all members when an event is published. If no `published` message is created, no message is sent to members. The 'attended' trigger will send a message to an attendee right after they attended an event. If no `attended` message is created, a generic message is sent to new attendees.",
				),
			body: z
				.string()
				.describe(
					'A custom, plain-text message added to the auto-generated email.',
				),
			event_id: key,
		}),
	}),
	'eventMessages.update': z.strictObject({
		event_message_id: key,
		body: z
			.strictObject({
				trigger: z
					.enum(['attended', 'published'])
					.optional()
					.describe(
						"What triggers the message to be sent. The 'published' trigger will send a message to all members when an event is published. If no `published` message is created, no message is sent to members. The 'attended' trigger will send a message to an attendee right after they attended an event. If no `attended` message is created, a generic message is sent to new attendees.",
					),
				body: z
					.string()
					.optional()
					.describe(
						'A custom, plain-text message added to the auto-generated email.',
					),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'eventMessages.delete': z.strictObject({ event_message_id: key }),
	'visitorBookings.list': z.strictObject({
		space_id: key,
		from: moment.describe(
			'The start of the time range to return external bookings for.',
		),
		to: moment.describe(
			'The end of the time range to return external bookings for.',
		),
		sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Whether to sort external bookings by date ascending or descending date.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. `invoices` requires the `read_invoices` scope.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'visitorBookings.get': z.strictObject({
		external_booking_id: key,
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. Including `invoices` requires the `read_invoices` scope.',
			),
	}),
	'visitorBookings.updateNotes': z.strictObject({
		external_booking_id: key,
		body: z
			.strictObject({
				title: z.string().nullable().optional(),
				adminComments: z.string().nullable().optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			),
	}),
	'visitorBookings.update': z.strictObject({
		external_booking_id: key,
		body: z
			.strictObject({
				from: moment.optional(),
				to: moment.optional(),
				customPrice: inMoney
					.nullable()
					.optional()
					.describe(
						'When set by an admin it overwrites price calculation and uses the set price',
					),
				numberOfVisitors: z.number().int().min(1).optional(),
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send at least one field',
			)
			.refine(inOrder, endFirst),
	}),
	'visitorBookings.cancel': z.strictObject({ external_booking_id: key }),
	'visitorBookings.requestCancellation': z.strictObject({
		external_booking_id: key,
	}),
	'visitorResources.list': z.strictObject({
		space_id: key,
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'visitorResources.get': z.strictObject({
		external_resource_id: key,
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
	}),
	'visitorResources.listAvailable': z
		.strictObject({
			space_id: key,
			time_unit: z
				.enum(['hour', 'day'])
				.optional()
				.describe(
					'Whether to check availability for hourly or daily booking. Defaults to `hour`. When `day`, from and to must be dates (yyyy-mm-dd), not date-times. The same date for from and to means a single full day.',
				),
			from: z
				.union([moment, day])
				.describe(
					"The start of the timespan to check for availability. ISO 8601 date-time when time_unit is `hour` (default). ISO 8601 date (yyyy-mm-dd) when time_unit is `day` (interpreted as the beginning of that day in the space's time zone).",
				),
			to: z
				.union([moment, day])
				.describe(
					"The end of the timespan to check for availability. ISO 8601 date-time when time_unit is `hour` (default). ISO 8601 date (yyyy-mm-dd) when time_unit is `day` (interpreted as the end of that day in the space's time zone).",
				),
			ignore_booking_times: z
				.boolean()
				.optional()
				.describe(
					"If set to true, returns resources as available even when the requested time is outside of the resource's booking times setting or blocked by calendar blockers. Option available only for admins of a space.",
				),
			ignore_external_booking_id: identifier
				.optional()
				.describe(
					'Id of an external booking to not consider when determining availability. Useful for determining availbility before moving an external booking to a different time.',
				),
			minimum_capacity: z
				.number()
				.int()
				.optional()
				.describe(
					'If set, returns only resources where capacity is greater than or equal to requested value.',
				),
			fields: z
				.array(z.string().regex(/^\w+$/))
				.min(1)
				.optional()
				.describe(
					'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
				),
			include: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'List of related resources to sideload in the `included` array. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
				),
		})
		.refine(
			(v) =>
				[v.from, v.to].every(
					(t) => (t.length === 10) === (v.time_unit === 'day'),
				),
			{
				path: ['from'],
				message: 'Use dates with time_unit day, and times without it',
			},
		),
	'visitorResources.getAvailability': z
		.strictObject({
			external_resource_id: key,
			time_unit: z
				.enum(['hour', 'day'])
				.optional()
				.describe(
					'Whether to check availability for hourly or daily booking. Defaults to `hour`. When `day`, from and to must be dates (yyyy-mm-dd), not date-times. The same date for from and to means a single full day.',
				),
			from: z
				.union([moment, day])
				.describe(
					"The start of the timespan to return availability for. ISO 8601 date-time when time_unit is `hour` (default). ISO 8601 date (yyyy-mm-dd) when time_unit is `day` (interpreted as the beginning of that day in the space's time zone).",
				),
			to: z
				.union([moment, day])
				.describe(
					"The end of the timespan to return availability for. ISO 8601 date-time when time_unit is `hour` (default). ISO 8601 date (yyyy-mm-dd) when time_unit is `day` (interpreted as the end of that day in the space's time zone).",
				),
		})
		.refine(
			(v) =>
				[v.from, v.to].every(
					(t) => (t.length === 10) === (v.time_unit === 'day'),
				),
			{
				path: ['from'],
				message: 'Use dates with time_unit day, and times without it',
			},
		),
	'dropInPasses.list': z.strictObject({
		space_id: key,
		valid_on_from: day.describe('The start of the time range.'),
		valid_on_to: day.describe('The end of the time range.'),
		sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Whether to sort drop-in passes by ascending or descending date.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'dropInPasses.get': z.strictObject({ drop_in_passe_id: key }),
	'dropInPasses.cancel': z.strictObject({ drop_in_passe_id: key }),
	'dropInPassTemplates.get': z.strictObject({ drop_in_pass_template_id: key }),
	'dropInPassTemplates.getAvailability': z.strictObject({
		drop_in_pass_template_id: key,
		from: day.describe(
			'The date from when on to return the availability. Must not be in the past and not be more than 2 months before the to date.',
		),
		to: day.describe(
			'The date until when to return the availability. Must not be more than 2 months after the from date.',
		),
	}),
	'discountCodes.find': z.strictObject({
		space_id: key,
		code: z.string().describe('The discount code to look up.'),
		discounted_id: identifier.describe(
			'The id of the discounted object (e.g. a plan id, external resource id, etc.)',
		),
	}),
	'charges.create': z.strictObject({
		body: z
			.strictObject({
				description: z.string(),
				amount: z.strictObject({
					net: price.describe(
						'Before tax, such as 10.5. A negative price is a credit.',
					),
				}),
				chargeAt: day.optional().describe('A date in the form YYYY-MM-DD.'),
				accountingCode: z.string().optional(),
				carryOver: z
					.boolean()
					.optional()
					.describe(
						'Whether a negative charge remains available as credit until it is fully applied.',
					),
				costCenter: inCostCenter.nullable().optional(),
				revenueAccount: inRevenueAccount.nullable().optional(),
				quantity: price
					.describe(
						'How many, such as 2.0. Cobot does not say if the price is for one or for all, so check the invoice.',
					)
					.optional()
					.describe('A decimal number.'),
				membership_id: key.optional(),
				team_id: key.optional(),
				space_id: key,
			})
			.refine(
				(v) => (v.membership_id === undefined) !== (v.team_id === undefined),
				{ path: ['membership_id'], message: 'Send membership_id or team_id' },
			),
	}),
	'invoices.list': z.strictObject({
		space_id: key,
		debitor_id: identifier
			.optional()
			.describe(
				'To list invoices that belong to a single debitor (membership or team), pass the id of that membership or team.',
			),
		membership_id: identifier
			.optional()
			.describe(
				'Same as debitor_id, left for backward compatibility. Will be deprecated.',
			),
		from: day
			.optional()
			.describe(
				'List invoices for all debitors whose invoice date is within the given timespan.',
			),
		to: day
			.optional()
			.describe(
				'List invoices for all debitors whose invoice date is within the given timespan.',
			),
		date_filter_field: z
			.enum(['dueDate', 'invoiceDate', 'remindAt'])
			.optional()
			.describe(
				'The date that from and to look at: when the invoice was made (the default), when it is due, or when its reminder is due. remindAt gives unpaid invoices only.',
			),
		paid_status: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Filter the invoices by their paid status. Can not be combined with any of the other filters.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'invoices.search': z
		.strictObject({
			space_id: key,
			query: z
				.string()
				.optional()
				.describe(
					'Text to search for. Optional if paid_status or sent_status is set (e.g. late for all late invoices).',
				),
			paid_status: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Default: all. late returns unpaid invoices with remind_at date in the past.',
				),
			sent_status: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Default: all.'),
			sort_by: z
				.enum([
					'invoiceDate',
					'number',
					'paidStatus',
					'sentStatus',
					'company',
					'name',
					'totalAmount',
				])
				.optional()
				.describe('One from the list, default: invoiceDate.'),
			sort_order: z.enum(['asc', 'desc']).optional().describe('Default: desc.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe('How many to return. The default is 72.'),
			page_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'The next page while currentPage is below totalPages in meta.',
				),
		})
		.refine(
			(v) =>
				[v.query, v.paid_status, v.sent_status].some(
					(x) => x !== undefined && x !== '',
				),
			{ path: ['query'], message: 'Send query, paid_status or sent_status' },
		),
	'invoices.get': z.strictObject({ invoice_id: key }),
	'invoices.listUpcoming': z.strictObject({
		space_id: key,
		from: day.describe(
			'The start of the timespan to list previews for. Must be today or in the future.',
		),
		to: day.describe('The end of the timespan to list previews for.'),
		date_filter_field: z
			.enum(['dueDate', 'invoiceDate'])
			.optional()
			.describe(
				'The date that from and to look at: when the invoice will be made (the default), or when it is due.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'invoices.listPaymentMethods': z.strictObject({
		invoice_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'invoices.create': z.strictObject({
		body: z
			.strictObject({
				billingEmails: z.array(email).optional(),
				notes: z
					.string()
					.nullable()
					.optional()
					.describe('Only visible to admins. Not added to the PDF version.'),
				taxId: identifier.nullable().optional(),
				invoiceText: z.string().optional(),
				invoiceDate: day.optional().describe('A date in the form YYYY-MM-DD.'),
				recipientAddress: z.union([inStructuredAddress, inAddress2]).optional(),
				items: z
					.array(
						z.strictObject({
							description: z.string(),
							quantity: z
								.string()
								.regex(/^-?\d+(\.\d+)?$/)
								.optional()
								.describe('A decimal number.'),
							accountingCode: z.string().optional(),
							costCenter: inCostCenter.nullable().optional(),
							revenueAccount: inRevenueAccount.nullable().optional(),
							amount: z.strictObject({
								net: z
									.string()
									.regex(/^-?\d+(\.\d+)?$/)
									.describe('A decimal number.'),
								taxes: z
									.array(
										z.strictObject({
											rate: z
												.string()
												.regex(/^\d+(\.\d+)?$/)
												.describe('A positive decimal number (>= 0).'),
											name: z.string(),
										}),
									)
									.nullable()
									.optional(),
							}),
							paid: z
								.boolean()
								.optional()
								.describe(
									"Whether the item has already been paid. Paid items do not contribute to the invoice's payable amount.",
								),
						}),
					)
					.min(1),
				writeOffCorrectedInvoice: z
					.boolean()
					.optional()
					.describe('If set, a passed correctedInvoice will be written off.'),
				space_id: key,
				membership_id: key
					.optional()
					.describe(
						'The member who owes it. Leave out both this and team_id for someone else.',
					),
				team_id: key.optional().describe('The team that owes it.'),
				corrected_invoice_id: key
					.optional()
					.describe('Makes this a correction of that invoice.'),
			})
			.refine((v) => v.membership_id === undefined || v.team_id === undefined, {
				path: ['team_id'],
				message: 'Send membership_id or team_id',
			}),
	}),
	'invoices.charge': z.strictObject({
		body: z.strictObject({ invoice_ids: z.array(key).min(1).max(100) }),
	}),
	'invoices.sendReminder': z.strictObject({
		body: z.strictObject({
			to: emails.describe('One email address, or several separated by commas.'),
			bcc: emails
				.optional()
				.describe('One email address, or several separated by commas.'),
			subject: z.string(),
			body: z.string(),
			invoice_id: key,
		}),
	}),
	'invoices.lock': z.strictObject({ invoice_id: key }),
	'invoices.unlock': z.strictObject({ invoice_id: key }),
	'refunds.create': z.strictObject({
		body: z.strictObject({
			amount: z
				.string()
				.regex(/^\d+(\.\d+)?$/)
				.refine((v) => Number(v) > 0, 'Send an amount above 0')
				.describe(
					'In the currency of the invoice, such as 20.0, with a point and not a comma.',
				),
			invoice_id: key,
			payment_method_id: key
				.optional()
				.describe(
					'The one the invoice was paid with, from invoices.listPaymentMethods.',
				),
		}),
	}),
	'products.list': z.strictObject({
		space_id: key,
		scope: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Only return products enabled for the given scopes. Returns products matching any of the provided scopes. Returns all products if no scope is provided.',
			),
		include: z
			.enum(['category'])
			.optional()
			.describe(
				'Include product categories. The categories are returned in the order set up by admins, so should not be sorted again by the client.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'products.get': z.strictObject({ product_id: key }),
	'articles.list': z.strictObject({
		space_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'articles.get': z.strictObject({ article_id: key }),
	'issues.create': z.strictObject({
		body: z.strictObject({
			subject: z.string(),
			message: z.string(),
			private: z
				.boolean()
				.describe(
					'When true, only the issuer and space admins can see the issue.',
				),
			space_id: key,
			membership_id: key
				.optional()
				.describe('The member who has the problem. Only admins can name one.'),
		}),
	}),
	'networks.get': z.strictObject({
		network_id: key,
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to include in response. Including `memberSpaces` requires the `read_spaces` scope.',
			),
	}),
	'networks.listMembers': z.strictObject({
		network_id: key,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'networks.searchMembers': z.strictObject({
		network_id: key,
		query: z
			.string()
			.describe(
				'The search query. Membership names, company and emails are searched.',
			),
		sort: z
			.string()
			.optional()
			.describe('Sort results. Prefix with - for descending order.'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'networks.listResources': z.strictObject({
		network_id: key,
		usage: z
			.enum(['bookable', 'allocatable', 'all'])
			.optional()
			.describe(
				'Filter resources by their usage. Defaults to `bookable` for backward compatibility.',
			),
		space_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe(
				'List of space IDs to filter resources by. If omitted, returns resources for all spaces in the network.',
			),
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many to return. The default is 72.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('The next page while currentPage is below totalPages in meta.'),
	}),
	'networks.listAvailableResources': z.strictObject({
		network_id: key,
		from: moment.describe(
			'The start of the timespan to check for availability.',
		),
		to: moment.describe('The end of the timespan to check for availability.'),
		space_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe(
				'List of space IDs to filter resources by. If omitted, returns resources for all spaces in the network.',
			),
		ignore_booking_id: identifier
			.optional()
			.describe(
				'Id of a booking to not consider when determining availability. Useful for determining availbility before moving a booking to a different time.',
			),
		ignore_booking_times: z
			.union([z.literal(true), z.literal(false)])
			.optional()
			.describe(
				"If set to true, returns resources as available even when the requested time is outside of the resource's booking times setting or blocked by calendar blockers. Option available only for admins of a space.",
			),
		resource_ids: z
			.array(key)
			.min(1)
			.optional()
			.describe(
				'Limit returned resources to the given resource ids (comma separated).',
			),
		fields: z
			.array(z.string().regex(/^\w+$/))
			.min(1)
			.optional()
			.describe(
				'Return only these fields of a resource. For more photos, name media here and in include, with every other field you need.',
			),
		include: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of related resources to sideload in the `included` array. `media` sideloads additional photos into `included`. Also pass fields with media in it so the relationship is present.',
			),
	}),
};
export const cobotEndpointOutputSchemas = {
	'account.get': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z.looseObject({ email: z.string().nullish() }).nullish(),
			relationships: z
				.looseObject({
					adminOf: z.record(z.string(), z.json()).nullish(),
					memberOf: z.record(z.string(), z.json()).nullish(),
					memberships: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'spaces.get': z.looseObject({ data: outSpaceData }),
	'spaces.listUrls': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z
					.union([
						z.looseObject({
							identifier: z.string().nullish(),
							label: z.string().nullish(),
							url: z.string().nullish(),
						}),
						z.looseObject({
							identifier: z.string().nullish(),
							label: z.string().nullish(),
							urlTemplate: z.string().nullish(),
						}),
					])
					.nullish(),
			}),
		),
	}),
	'spaces.getProfile': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					location: z.string().nullish(),
					structuredAddress: outInvoiceAddress.nullish(),
					phone: z.string().nullish(),
					contactEmail: z.string().nullish(),
					externalLinks: z
						.array(
							z.looseObject({
								url: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					openHours: z
						.array(
							z.looseObject({
								weekday: numeric.nullish(),
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({ space: z.record(z.string(), z.json()).nullish() })
				.nullish(),
		}),
	}),
	'spaces.listPaymentMethods': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z
					.looseObject({
						name: z.string().nullish(),
						paymentProvider: z.string().nullish(),
						enabledFor: z.array(z.string()).nullish(),
						providerAttributes: z
							.union([
								z.looseObject({ publishableKey: z.string().nullish() }),
								z.looseObject({
									clientId: reference.nullish(),
									merchantId: reference.nullish(),
								}),
							])
							.nullish(),
						supportsPayLater: z.boolean().nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						space: z
							.looseObject({
								data: z
									.looseObject({
										type: z.string().nullish(),
										id: reference.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'spaces.listCostCenters': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z
					.looseObject({
						name: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({ space: outRelationshipLinkage.nullish() })
					.nullish(),
			}),
		),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'spaces.listRevenueAccounts': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z
					.looseObject({
						name: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({ space: outRelationshipLinkage.nullish() })
					.nullish(),
			}),
		),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'spaces.getBillingDetails': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					numberOfMemberships: numeric.nullish(),
					company: z.string().nullish(),
					name: z.string().nullish(),
					address: z.string().nullish(),
					structuredAddress: z
						.looseObject({
							fullAddress: z.string().nullish(),
							street: z.string().nullish(),
							postCode: z.string().nullish(),
							city: z.string().nullish(),
							state: z.string().nullish(),
							countryCode: z.string().nullish(),
						})
						.nullish(),
					requiresStructuredAddress: z.boolean().nullish(),
					vatIdentificationNumber: z.string().nullish(),
					billingEmail: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'spaces.listEmailTexts': z.looseObject({
		data: z.array(outBuiltInEmailCustomizationData),
	}),
	'bookings.list': z.looseObject({
		meta: z
			.looseObject({
				recurrence: z.boolean().nullish(),
				totalPages: numeric.nullish(),
				totalBookings: numeric.nullish(),
				currentPage: numeric.nullish(),
				consistent: z.boolean().nullish(),
			})
			.nullish(),
		links: outPaginationLinks.nullish(),
		data: z.array(outBookingData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.get': z.looseObject({
		data: outBookingData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.listForMember': z.looseObject({
		meta: z
			.looseObject({
				recurrence: z.boolean().nullish(),
				totalPages: numeric.nullish(),
				totalBookings: numeric.nullish(),
				currentPage: numeric.nullish(),
				consistent: z.boolean().nullish(),
			})
			.nullish(),
		links: outPaginationLinks.nullish(),
		data: z.array(outBookingData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.listSeries': z.looseObject({
		meta: z
			.looseObject({
				recurrence: z.boolean().nullish(),
				totalPages: numeric.nullish(),
				currentPage: numeric.nullish(),
				consistent: z.boolean().nullish(),
			})
			.nullish(),
		links: outPaginationLinks.nullish(),
		data: z.array(outBookingData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.preview': z.looseObject({
		meta: z
			.looseObject({
				totalPages: numeric.nullish(),
				currentPage: numeric.nullish(),
				totalBookings: numeric.nullish(),
				totalPrice: z.string().nullish(),
			})
			.nullish(),
		links: outPaginationLinks.nullish(),
		data: z.array(outBookingPreviewData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.create': z.looseObject({
		data: outBookingData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.createAsMember': z.looseObject({
		data: outBookingData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.updateText': z.looseObject({
		data: outBookingData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.update': z.looseObject({
		data: outBookingData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.delete': z.null(),
	'bookings.previewSeriesChange': z.looseObject({
		data: z.array(outBookingPreviewData),
		meta: z
			.looseObject({
				totalBookings: numeric.nullish(),
				totalPrice: numeric.nullish(),
				skippedBookingIds: z.array(z.string()).nullish(),
			})
			.nullish(),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.updateSeries': z.looseObject({
		data: outBookingData,
		meta: z.looseObject({ newRecurrenceId: reference.nullish() }).nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'bookings.deleteSeries': z.looseObject({
		data: outBookingData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'allocations.list': z.looseObject({
		meta: z
			.looseObject({
				totalPages: numeric.nullish(),
				currentPage: numeric.nullish(),
			})
			.nullish(),
		links: outPaginationLinks.nullish(),
		data: z.array(outAllocationData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'allocations.get': z.looseObject({ data: outAllocationData }),
	'calendarBlockers.list': z.looseObject({
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
		data: z.array(outCalendarBlockerData),
	}),
	'calendarBlockers.get': z.looseObject({ data: outCalendarBlockerData }),
	'resources.list': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outResourceData),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'resources.get': z.looseObject({
		data: outResourceData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'resources.listAvailable': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outResourceData),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'resources.getAvailability': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					availableTimes: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({ resource: outRelationshipLinkage.nullish() })
				.nullish(),
		}),
	}),
	'resources.listAvailabilities': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outData),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'resources.create': z.looseObject({
		data: outResourceData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'resources.update': z.looseObject({
		data: outResourceData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'members.list': z.looseObject({
		data: z.array(outMembershipData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'members.search': z.looseObject({
		data: z.array(outMembershipData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'members.get': z.looseObject({ data: outMembershipData }),
	'members.listBookingCredits': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z
					.looseObject({
						totalHours: z.string().nullish(),
						hoursRemaining: z.string().nullish(),
						totalAmount: outPrice.nullish(),
						amountRemaining: outPrice.nullish(),
						pricePerHour: outPrice.nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						membership: outRelationshipLinkage.nullish(),
						resource: outRelationshipLinkage.nullish(),
						space: outRelationshipLinkage.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'members.listCheckIns': z.looseObject({
		data: z.array(outCheckInData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'memberProfiles.list': z.looseObject({
		data: z.array(outMembershipProfileData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'memberProfiles.listPublished': z.looseObject({
		data: z.array(outMembershipProfileData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'memberProfiles.get': z.looseObject({ data: outMembershipProfileData }),
	'memberProfiles.update': z.looseObject({ data: outMembershipProfileData }),
	'plans.list': z.looseObject({
		data: z.array(outMembershipPlanData),
		links: z.record(z.string(), z.json()).nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'teams.list': z.looseObject({
		data: z.array(outTeamData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'teams.get': z.looseObject({ data: outTeamData }),
	'contacts.list': z.looseObject({
		data: z.array(outContactData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'contacts.search': z.looseObject({
		data: z.array(outContactData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'contacts.get': z.looseObject({ data: outContactData }),
	'checkIns.create': z.looseObject({ data: outCheckInData }),
	'checkIns.checkOut': z.looseObject({ data: outCheckInData }),
	'checkIns.getCurrent': z.looseObject({
		data: z.array(outCheckInData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'events.list': z.looseObject({
		data: z.array(outEventData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
		included: z
			.array(
				z.union([outMembershipData, outContactData, outEventAttendanceData]),
			)
			.nullish(),
	}),
	'events.get': z.looseObject({
		data: outEventData,
		included: z
			.array(z.union([outMembershipData, outEventAttendanceData]))
			.nullish(),
	}),
	'events.listTags': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z.looseObject({ name: z.string().nullish() }).nullish(),
			}),
		),
	}),
	'events.create': z.looseObject({
		data: outEventData,
		included: z
			.array(z.union([outMembershipData, outEventAttendanceData]))
			.nullish(),
	}),
	'events.update': z.looseObject({
		data: outEventData,
		included: z
			.array(z.union([outMembershipData, outEventAttendanceData]))
			.nullish(),
	}),
	'events.publish': z.looseObject({
		data: outEventData,
		included: z
			.array(z.union([outMembershipData, outEventAttendanceData]))
			.nullish(),
	}),
	'events.unpublish': z.looseObject({
		data: outEventData,
		included: z
			.array(z.union([outMembershipData, outEventAttendanceData]))
			.nullish(),
	}),
	'events.delete': z.null(),
	'eventAttendances.list': z.looseObject({
		data: z.array(outEventAttendanceData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
		included: z.array(z.union([outMembershipData, outContactData])).nullish(),
	}),
	'eventAttendances.get': z.looseObject({
		data: outEventAttendanceData,
		included: z.array(z.union([outMembershipData, outContactData])).nullish(),
	}),
	'eventAttendances.create': z.looseObject({
		data: outEventAttendanceData,
		included: z.array(z.union([outMembershipData, outContactData])).nullish(),
	}),
	'eventAttendances.delete': z.null(),
	'eventMessages.list': z.looseObject({
		data: z.array(outEventMessageData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'eventMessages.get': z.looseObject({ data: outEventMessageData }),
	'eventMessages.create': z.looseObject({ data: outEventMessageData }),
	'eventMessages.update': z.looseObject({ data: outEventMessageData }),
	'eventMessages.delete': z.null(),
	'visitorBookings.list': z.looseObject({
		data: z.array(outExternalBookingData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
		included: z.array(outInvoiceData).nullish(),
	}),
	'visitorBookings.get': z.looseObject({
		data: outExternalBookingData,
		included: z.array(outInvoiceData).nullish(),
	}),
	'visitorBookings.updateNotes': z.looseObject({
		data: outExternalBookingData,
		included: z.array(outInvoiceData).nullish(),
	}),
	'visitorBookings.update': z.looseObject({
		data: outExternalBookingData,
		included: z.array(outInvoiceData).nullish(),
	}),
	'visitorBookings.cancel': z.looseObject({
		data: outExternalBookingData,
		included: z.array(outInvoiceData).nullish(),
	}),
	'visitorBookings.requestCancellation': z.null(),
	'visitorResources.list': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outExternalResourceData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'visitorResources.get': z.looseObject({
		data: outExternalResourceData,
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'visitorResources.listAvailable': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outExternalResourceData),
		included: z.array(z.record(z.string(), z.json())).nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'visitorResources.getAvailability': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					availableTimes: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({ resource: outRelationshipLinkage.nullish() })
				.nullish(),
		}),
	}),
	'dropInPasses.list': z.looseObject({
		data: z.array(outDropInPassData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
		included: z.array(outInvoiceData).nullish(),
	}),
	'dropInPasses.get': z.looseObject({
		data: outDropInPassData,
		included: z.array(outInvoiceData).nullish(),
	}),
	'dropInPasses.cancel': z.looseObject({
		data: outDropInPassData,
		included: z.array(outInvoiceData).nullish(),
	}),
	'dropInPassTemplates.get': z.looseObject({ data: outDropInPassTemplateData }),
	'dropInPassTemplates.getAvailability': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					availableDates: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
								numberOfPasses: numeric.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({ dropInPassTemplate: outRelationshipLinkage.nullish() })
				.nullish(),
		}),
	}),
	'discountCodes.find': z.looseObject({ data: outDiscountCodeData }),
	'charges.create': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					description: z.string().nullish(),
					amount: outPrice.nullish(),
					chargeAt: z.string().nullish(),
					accountingCode: z.string().nullish(),
					carryOver: z.boolean().nullish(),
					costCenter: outCostCenter.nullish(),
					revenueAccount: outRevenueAccount.nullish(),
					quantity: z.string().nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({
					owner: z
						.looseObject({
							data: z
								.looseObject({
									id: reference.nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					space: z
						.looseObject({
							data: z
								.looseObject({
									id: reference.nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'invoices.list': z.looseObject({
		data: z.array(outInvoiceData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'invoices.search': z.looseObject({
		data: z.array(outInvoiceData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'invoices.get': z.looseObject({ data: outInvoiceData }),
	'invoices.listUpcoming': z.looseObject({
		data: z.array(outInvoiceData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'invoices.listPaymentMethods': z.looseObject({
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				attributes: z
					.looseObject({
						name: z.string().nullish(),
						paymentProvider: z.string().nullish(),
						enabledFor: z.array(z.string()).nullish(),
						providerAttributes: z
							.union([
								z.looseObject({ publishableKey: z.string().nullish() }),
								z.looseObject({
									clientId: reference.nullish(),
									merchantId: reference.nullish(),
								}),
							])
							.nullish(),
						supportsPayLater: z.boolean().nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						space: z
							.looseObject({
								data: z
									.looseObject({
										type: z.string().nullish(),
										id: reference.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'invoices.create': z.looseObject({ data: outInvoiceData }),
	'invoices.charge': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			relationships: z
				.looseObject({
					invoices: z
						.looseObject({
							data: z
								.array(
									z.looseObject({
										id: reference.nullish(),
										type: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'invoices.sendReminder': z.null(),
	'invoices.lock': z.looseObject({ data: outInvoiceData }),
	'invoices.unlock': z.looseObject({ data: outInvoiceData }),
	'refunds.create': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					amount: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({
					paymentMethod: outOptionalRelationshipLinkage.nullish(),
					invoice: outRelationshipLinkage.nullish(),
				})
				.nullish(),
		}),
	}),
	'products.list': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outProductData),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'products.get': z.looseObject({ data: outProductData }),
	'articles.list': z.looseObject({
		data: z.array(outArticleData),
		meta: outPaginationMeta.nullish(),
		links: outPaginationLinks.nullish(),
	}),
	'articles.get': z.looseObject({ data: outArticleData }),
	'issues.create': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			attributes: z
				.looseObject({
					subject: z.string().nullish(),
					message: z.string().nullish(),
					private: z.boolean().nullish(),
				})
				.nullish(),
			relationships: z
				.looseObject({
					space: z
						.looseObject({
							data: z
								.looseObject({
									id: reference.nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					issuer: z
						.looseObject({
							data: z
								.looseObject({
									id: reference.nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'networks.get': z.looseObject({
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			relationships: z
				.looseObject({
					memberSpaces: z.record(z.string(), z.json()).nullish(),
					memberships: z.record(z.string(), z.json()).nullish(),
					membershipProfiles: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'networks.listMembers': z.looseObject({
		data: z.array(outNetworkMembershipData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'networks.searchMembers': z.looseObject({
		data: z.array(outNetworkMembershipData),
		links: outPaginationLinks.nullish(),
		meta: outPaginationMeta.nullish(),
	}),
	'networks.listResources': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outResourceData),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'networks.listAvailableResources': z.looseObject({
		meta: outPaginationMeta.nullish(),
		data: z.array(outResourceData),
		links: outPaginationLinks.nullish(),
		included: z.array(z.record(z.string(), z.json())).nullish(),
	}),
};
