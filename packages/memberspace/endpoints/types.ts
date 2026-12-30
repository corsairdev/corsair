import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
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
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
const outSite = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	subdomain: z.string().nullish(),
	domain: z.string().nullish(),
	defaultCurrency: z.string().nullish(),
	locale: z.string().nullish(),
	metrics: z
		.looseObject({
			activeMemberCount: numeric.nullish(),
			freeMemberCount: numeric.nullish(),
			paidMemberCount: numeric.nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
});
const outPlanExpiration = z.looseObject({
	mode: z.string().nullish(),
	count: numeric.nullish(),
	unit: z.string().nullish(),
	expiresAt: z.string().nullish(),
});
const outPlan = z.looseObject({
	id: reference.nullish(),
	publicId: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	isPublic: z.boolean().nullish(),
	activeMemberCount: numeric.nullish(),
	colorCode: z.string().nullish(),
	contentUrl: z.string().nullish(),
	welcomeUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	type: z.string().nullish(),
	expiration: outPlanExpiration.nullish(),
	billing: z
		.looseObject({
			price: numeric.nullish(),
			currency: z.string().nullish(),
			taxPercentage: numeric.nullish(),
			taxDescription: z.string().nullish(),
			interval: z
				.looseObject({ count: numeric.nullish(), unit: z.string().nullish() })
				.nullish(),
			paymentCountRequired: numeric.nullish(),
			trialPeriodDays: numeric.nullish(),
			signupFee: numeric.nullish(),
			billingDate: z
				.looseObject({ day: numeric.nullish(), month: numeric.nullish() })
				.nullish(),
		})
		.nullish(),
});
const outMember = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	status: z.string().nullish(),
	profileImage: z
		.looseObject({
			assetId: reference.nullish(),
			size: numeric.nullish(),
			filename: z.string().nullish(),
			mimeType: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	customSignupFieldValues: z.record(z.string(), z.json()).nullish(),
	createdAt: z.string().nullish(),
});
const outMembership = z.looseObject({
	id: reference.nullish(),
	memberId: reference.nullish(),
	planId: reference.nullish(),
	planPublicId: reference.nullish(),
	coupon: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			isEnabled: z.boolean().nullish(),
			availability: z
				.looseObject({ start: z.string().nullish(), end: z.string().nullish() })
				.nullish(),
			application: z
				.looseObject({
					planType: z.string().nullish(),
					appliedFor: z.string().nullish(),
					numberOfMonths: numeric.nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					discountType: z.string().nullish(),
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			limitedToPlans: z.array(numeric).nullish(),
			redemptionCount: numeric.nullish(),
			maxRedemptionCount: numeric.nullish(),
			createdAt: z.string().nullish(),
		})
		.nullish(),
	status: z.string().nullish(),
	createdAt: z.string().nullish(),
	type: z.string().nullish(),
	expiresOn: z.string().nullish(),
	billing: z
		.looseObject({
			coupon: z.looseObject({ code: z.string().nullish() }).nullish(),
			currency: z.string().nullish(),
			billingPeriodEnd: z.string().nullish(),
			paymentFailure: z.boolean().nullish(),
			paymentCountMade: numeric.nullish(),
			paymentCountRequired: numeric.nullish(),
		})
		.nullish(),
	cancelsOn: z.string().nullish(),
});
const outMemberEvent = z.looseObject({
	id: reference.nullish(),
	memberId: reference.nullish(),
	eventType: z.string().nullish(),
	details: z.record(z.string(), z.json()).nullish(),
	location: z
		.looseObject({
			country: z.string().nullish(),
			region: z.string().nullish(),
			city: z.string().nullish(),
			postalCode: z.string().nullish(),
			latitude: numeric.nullish(),
			longitude: numeric.nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
});
const outCustomSignupField = z.looseObject({
	id: reference.nullish(),
	displayMode: z.string().nullish(),
	planPublicIds: z.array(z.string()).nullish(),
	isRequired: z.boolean().nullish(),
	isEnabled: z.boolean().nullish(),
	label: z.string().nullish(),
	type: z.string().nullish(),
	placeholder: z.string().nullish(),
	options: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outCoupon = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	isEnabled: z.boolean().nullish(),
	availability: z
		.looseObject({ start: z.string().nullish(), end: z.string().nullish() })
		.nullish(),
	application: z
		.looseObject({
			planType: z.string().nullish(),
			appliedFor: z.string().nullish(),
			numberOfMonths: numeric.nullish(),
		})
		.nullish(),
	discount: z
		.looseObject({
			discountType: z.string().nullish(),
			amount: numeric.nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	limitedToPlans: z.array(numeric).nullish(),
	redemptionCount: numeric.nullish(),
	maxRedemptionCount: numeric.nullish(),
	createdAt: z.string().nullish(),
});
const outCouponRedemption = z.looseObject({
	couponId: reference.nullish(),
	memberId: reference.nullish(),
	membershipId: reference.nullish(),
	planId: reference.nullish(),
	createdAt: z.string().nullish(),
});
const outContentLibraryView = z.looseObject({
	id: reference.nullish(),
	memberId: reference.nullish(),
	node: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	spaceNode: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	viewedAt: z.string().nullish(),
});

export const memberspaceEndpointInputSchemas = {
	'sites.list': z.strictObject({}),
	'plans.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('25 by default.'),
		type: z
			.enum(['free', 'oneTimePayment', 'multiPayment', 'subscription'])
			.optional()
			.describe('Only return plans of this type.'),
		status: z
			.enum(['enabled', 'disabled'])
			.optional()
			.describe(
				'Only return plans with this status. Archived plans are never returned.',
			),
	}),
	'plans.get': z.strictObject({ id: segment.describe("The plan's ID.") }),
	'members.list': z
		.strictObject({
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('nextCursor of the page before.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('25 by default.'),
			memberIds: z
				.array(z.number().int())
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Repeat the parameter (up to 100) to filter by multiple ids (e.g. `?memberIds[]=1234&memberIds[]=2345`',
				),
			firstName: z
				.string()
				.optional()
				.describe("Exact match against the member's first name."),
			lastName: z
				.string()
				.optional()
				.describe("Exact match against the member's last name."),
			email: z
				.string()
				.optional()
				.describe("Exact match against the member's email."),
			status: z
				.enum([
					'approved',
					'approvedManually',
					'awaitingApproval',
					'denied',
					'imported',
					'invited',
					'removed',
				])
				.optional()
				.describe('Only return members with this status.'),
			customSignupFieldId: identifier
				.optional()
				.describe(
					'Only return members who answered this custom field (customSignupFields.list has the IDs). Combine with customSignupFieldValue to match a specific answer.',
				),
			customSignupFieldValue: z
				.string()
				.optional()
				.describe(
					'With customSignupFieldId, only return members whose answer matches this value (matches a single answer or one within a multi-select).',
				),
			createdAfter: moment
				.optional()
				.describe(
					'Only return members created on or after this ISO 8601 date-time (inclusive).',
				),
			createdBefore: moment
				.optional()
				.describe(
					'Only return members created before this ISO 8601 date-time (exclusive).',
				),
		})
		.refine(
			(v) =>
				v.customSignupFieldValue === undefined ||
				v.customSignupFieldId !== undefined,
			{ path: ['customSignupFieldId'], message: 'Send the field too' },
		),
	'memberMetadata.get': z.strictObject({
		memberId: segment.describe("The member's ID."),
	}),
	'memberMetadata.update': z.strictObject({
		memberId: segment.describe("The member's ID."),
		body: z.strictObject({
			metadata: z
				.record(z.string(), z.json())
				.refine((v) => Object.keys(v).length > 0, 'Send at least one key'),
		}),
	}),
	'memberships.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('25 by default.'),
		planId: identifier
			.optional()
			.describe('Only return memberships on this plan.'),
		memberId: identifier
			.optional()
			.describe('Only return memberships belonging to this member.'),
		status: z
			.enum([
				'active',
				'trialing',
				'pastDue',
				'inactive',
				'expired',
				'canceled',
				'incomplete',
				'incompleteExpired',
				'unpaid',
			])
			.optional()
			.describe('Only return memberships with this status.'),
		createdAfter: moment
			.optional()
			.describe(
				'Only return memberships created on or after this ISO 8601 date-time (inclusive).',
			),
		createdBefore: moment
			.optional()
			.describe(
				'Only return memberships created before this ISO 8601 date-time (exclusive).',
			),
		renewsAfter: moment
			.optional()
			.describe(
				'Only return memberships whose billing.billingPeriodEnd is on or after this ISO 8601 date-time (inclusive).',
			),
		renewsBefore: moment
			.optional()
			.describe(
				'Only return memberships whose billing.billingPeriodEnd is before this ISO 8601 date-time (exclusive).',
			),
		expiresAfter: moment
			.optional()
			.describe(
				'Only return memberships whose expiresAt is on or after this ISO 8601 date-time (inclusive).',
			),
		expiresBefore: moment
			.optional()
			.describe(
				'Only return memberships whose expiresAt is before this ISO 8601 date-time (exclusive).',
			),
	}),
	'memberEvents.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('25 by default.'),
		memberId: identifier
			.optional()
			.describe('Only return events for this member.'),
		eventType: z
			.array(
				z.enum([
					'abandonedConversion',
					'acceptedInvitation',
					'accountCreated',
					'cardUpdated',
					'changedEmail',
					'chargeCreated',
					'dunningConversion',
					'email',
					'logIn',
					'logOut',
					'planAdded',
					'planChanged',
					'planDowngraded',
					'planExpired',
					'planRemoved',
					'planSetToCancel',
					'planUpgraded',
					'resetPassword',
				]),
			)
			.optional()
			.describe(
				'Only return events of these types. Repeat the parameter to filter by multiple types (e.g. `?eventType[]=planUpgraded&eventType[]=planAdded`).',
			),
		createdAfter: moment
			.optional()
			.describe(
				'Only return events on or after this ISO 8601 date-time (inclusive).',
			),
		createdBefore: moment
			.optional()
			.describe(
				'Only return events before this ISO 8601 date-time (exclusive).',
			),
	}),
	'customSignupFields.list': z.strictObject({}),
	'coupons.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('25 by default.'),
		code: z
			.string()
			.optional()
			.describe(
				'Filter by coupon code. A code can be shared by a one-time and a subscription coupon, so this may return two coupons with distinct ids.',
			),
	}),
	'coupons.listRedemptions': z.strictObject({
		couponId: segment,
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('25 by default.'),
	}),
	'contentViews.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('25 by default.'),
		memberId: identifier
			.optional()
			.describe('Only return views by this member.'),
		nodeId: identifier
			.optional()
			.describe('Only return views of this content item.'),
		viewedAfter: moment
			.optional()
			.describe(
				'Only return views on or after this ISO 8601 date-time (inclusive).',
			),
		viewedBefore: moment
			.optional()
			.describe(
				'Only return views before this ISO 8601 date-time (exclusive).',
			),
	}),
};
export const memberspaceEndpointOutputSchemas = {
	'sites.list': z.array(outSite),
	'plans.list': z.object({
		items: z.array(outPlan),
		nextCursor: z.string().optional(),
	}),
	'plans.get': outPlan,
	'members.list': z.object({
		items: z.array(outMember),
		nextCursor: z.string().optional(),
	}),
	'memberMetadata.get': z.record(z.string(), z.json()),
	'memberMetadata.update': z.record(z.string(), z.json()),
	'memberships.list': z.object({
		items: z.array(outMembership),
		nextCursor: z.string().optional(),
	}),
	'memberEvents.list': z.object({
		items: z.array(outMemberEvent),
		nextCursor: z.string().optional(),
	}),
	'customSignupFields.list': z.array(outCustomSignupField),
	'coupons.list': z.object({
		items: z.array(outCoupon),
		nextCursor: z.string().optional(),
	}),
	'coupons.listRedemptions': z.object({
		items: z.array(outCouponRedemption),
		nextCursor: z.string().optional(),
	}),
	'contentViews.list': z.object({
		items: z.array(outContentLibraryView),
		nextCursor: z.string().optional(),
	}),
};
