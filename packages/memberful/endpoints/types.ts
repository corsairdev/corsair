import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// Memberful sends these as an object. Older replies may hold the JSON text.
const jsonText = z.union([z.record(z.string(), z.json()), z.string()]);
const pageInfo = z.looseObject({
	startCursor: z.string().nullish(),
	endCursor: z.string().nullish(),
	hasNextPage: z.boolean(),
	hasPreviousPage: z.boolean().nullish(),
});
export const memberfulEndpointInputSchemas = {
	'members.list': z.strictObject({
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the start.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor from the page before.'),
		last: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the end.'),
		before: z
			.string()
			.optional()
			.describe('pageInfo.startCursor from the page after.'),
		state: z
			.enum(['ACTIVE', 'INACTIVE'])
			.optional()
			.describe('ACTIVE has a live subscription.'),
	}),
	'members.get': z.strictObject({ id: identifier }),
	'members.getByEmail': z.strictObject({ email: z.string().min(1) }),
	'members.create': z.strictObject({
		email: z.string().min(1),
		fullName: z.string().min(1),
		phoneNumber: z.string().optional().describe('Phone number.'),
		username: z
			.string()
			.optional()
			.describe('Memberful makes one up if you leave it out.'),
		customField: z
			.string()
			.optional()
			.describe(
				'Answer to the old single custom field. Fields made since July 2021 are not in the API.',
			),
		metadata: z
			.record(z.string().max(40), z.string().max(500))
			.refine((v) => Object.keys(v).length <= 50)
			.optional()
			.describe(
				'Up to 50 keys of your own. Only the API can see them. New keys are added to the old ones, and an empty string deletes a key.',
			),
		stripeCustomerId: z
			.string()
			.optional()
			.describe('An existing Stripe customer ID to attach.'),
	}),
	'members.invite': z.strictObject({
		email: z.string().min(1),
		fullName: z.string().min(1),
		phoneNumber: z.string().optional().describe('Phone number.'),
		username: z
			.string()
			.optional()
			.describe('Memberful makes one up if you leave it out.'),
		customField: z
			.string()
			.optional()
			.describe(
				'Answer to the old single custom field. Fields made since July 2021 are not in the API.',
			),
		metadata: z
			.record(z.string().max(40), z.string().max(500))
			.refine((v) => Object.keys(v).length <= 50)
			.optional()
			.describe(
				'Up to 50 keys of your own. Only the API can see them. New keys are added to the old ones, and an empty string deletes a key.',
			),
		stripeCustomerId: z
			.string()
			.optional()
			.describe('An existing Stripe customer ID to attach.'),
		password: z
			.string()
			.optional()
			.describe('Leave out and Memberful makes a random one.'),
		unrestrictedAccess: z
			.boolean()
			.optional()
			.describe('true opens every plan and download for free.'),
		sendWelcomeEmail: z
			.boolean()
			.optional()
			.describe('true emails the free member welcome.'),
		sendPasswordResetEmail: z
			.boolean()
			.optional()
			.describe('true emails a link to set a password.'),
	}),
	'members.update': z.strictObject({
		id: identifier,
		fullName: z.string().optional().describe('Full name.'),
		phoneNumber: z.string().nullish().describe('Phone number.'),
		address: z
			.strictObject({
				street: z.string().nullish(),
				line2: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postalCode: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		customField: z
			.string()
			.nullish()
			.describe('Answer to the old single custom field.'),
		metadata: z
			.record(z.string().max(40), z.string().max(500))
			.refine((v) => Object.keys(v).length <= 50)
			.optional()
			.describe(
				'Up to 50 keys of your own. Only the API can see them. New keys are added to the old ones, and an empty string deletes a key.',
			),
		trackingParams: z
			.record(z.string(), z.string())
			.optional()
			.describe('UTM values for this member.'),
	}),
	'members.updateAccess': z.strictObject({
		id: identifier,
		email: z.string().optional().describe('The address they sign in with.'),
		username: z.string().optional().describe('Username.'),
		password: z.string().optional().describe('New password.'),
		unrestrictedAccess: z
			.boolean()
			.optional()
			.describe(
				'true opens every plan and download for free. false ends that.',
			),
	}),
	'members.remove': z.strictObject({ id: identifier }),
	'subscriptions.list': z.strictObject({
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the start.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor from the page before.'),
		last: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the end.'),
		before: z
			.string()
			.optional()
			.describe('pageInfo.startCursor from the page after.'),
	}),
	'subscriptions.get': z.strictObject({ id: identifier }),
	'subscriptions.listMembers': z.strictObject({
		id: identifier,
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the start.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor from the page before.'),
	}),
	'subscriptions.create': z.strictObject({
		memberId: identifier,
		planId: identifier,
		chargeMember: z
			.boolean()
			.optional()
			.describe(
				'true charges their saved card the plan price. false, the default, records a free order.',
			),
		sendTeamManagerWelcomeEmail: z
			.boolean()
			.optional()
			.describe('true emails the group manager.'),
	}),
	'subscriptions.changeExpiration': z.strictObject({
		id: identifier,
		expiresAt: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Unix seconds, before 19 January 2038. A time in the past ends access.',
			),
	}),
	'subscriptions.setAutoRenew': z.strictObject({
		id: identifier,
		autorenew: z.boolean(),
	}),
	'subscriptions.addCoupon': z.strictObject({
		subscriptionId: identifier,
		couponCode: z.string().min(1),
	}),
	'subscriptions.remove': z.strictObject({ id: identifier }),
	'orders.list': z.strictObject({
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the start.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor from the page before.'),
		last: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the end.'),
		before: z
			.string()
			.optional()
			.describe('pageInfo.startCursor from the page after.'),
		createdAt: z
			.strictObject({
				gt: z.number().int().optional().describe('After this Unix time.'),
				gte: z
					.number()
					.int()
					.optional()
					.describe('At or after this Unix time.'),
				lt: z.number().int().optional().describe('Before this Unix time.'),
				lte: z
					.number()
					.int()
					.optional()
					.describe('At or before this Unix time.'),
			})
			.optional()
			.describe('Unix seconds. Combine two bounds for a period.'),
	}),
	'orders.get': z.strictObject({ uuid: z.string().min(1) }),
	'activities.list': z.strictObject({
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the start.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor from the page before.'),
		last: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the end.'),
		before: z
			.string()
			.optional()
			.describe('pageInfo.startCursor from the page after.'),
		createdAt: z
			.strictObject({
				gt: z.number().int().optional().describe('After this Unix time.'),
				gte: z
					.number()
					.int()
					.optional()
					.describe('At or after this Unix time.'),
				lt: z.number().int().optional().describe('Before this Unix time.'),
				lte: z
					.number()
					.int()
					.optional()
					.describe('At or before this Unix time.'),
			})
			.optional()
			.describe('Unix seconds. Combine two bounds for a period.'),
		type: z
			.enum([
				'new_order',
				'renewal',
				'order_refunded',
				'order_suspended',
				'renewal_payment_failed',
				'auto_renew_enabled',
				'auto_renew_disabled',
				'order_completed',
				'upgrade',
				'subscription_deleted',
				'member_deleted',
				'subscription_deactivated',
				'new_gift',
				'gift_activated',
				'free_signup',
				'bulk_plan_move',
				'external_payment',
				'externally_paid_renewal',
				'new_team_member',
				'team_member_deleted',
			])
			.optional()
			.describe('Leave out for every type.'),
	}),
	'coupons.list': z.strictObject({
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the start.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor from the page before.'),
		last: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to return, from the end.'),
		before: z
			.string()
			.optional()
			.describe('pageInfo.startCursor from the page after.'),
	}),
	'coupons.create': z.strictObject({
		code: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[A-Za-z0-9]+$/)
			.describe('Letters and numbers only.'),
		amountOffCents: z
			.number()
			.int()
			.min(1)
			.describe('Cents off, or the percentage when isPercentage is true.'),
		isPercentage: z.boolean(),
		couponType: z
			.enum(['one_time', 'recurring', 'limited'])
			.describe(
				'one_time covers the first payment, recurring every payment, and limited the number in recurringLimit.',
			),
		maximumNumberOfRedemptions: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many times it can be used in all.'),
		recurringLimit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Payments it covers, the first one included. Only for limited.',
			),
		limitScope: z.boolean().optional().describe('true keeps it to planIds.'),
		planIds: z.array(identifier).optional(),
	}),
	'coupons.createMany': z.strictObject({
		discountId: identifier.describe(
			'The number under Coupon ID for generating bulk coupon codes, on the Edit coupon page in the dashboard. The id from coupons.list, coupons.create or coupons.remove is a different ID.',
		),
		coupons: z
			.array(z.strictObject({ code: z.string().min(1).max(255) }))
			.min(1),
	}),
	'coupons.remove': z.strictObject({ code: z.string().min(1) }),
	'plans.list': z.strictObject({}),
	'plans.get': z.strictObject({ id: identifier }),
	'passes.list': z.strictObject({}),
	'passes.get': z.strictObject({ id: identifier }),
	'downloads.list': z.strictObject({}),
	'downloads.get': z.strictObject({ id: identifier }),
};
export const memberfulEndpointOutputSchemas = {
	'members.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: identifier,
				email: z.string().nullish(),
				fullName: z.string().nullish(),
				username: z.string().nullish(),
				phoneNumber: z.string().nullish(),
				discordUserId: z.string().nullish(),
				stripeCustomerId: z.string().nullish(),
				unrestrictedAccess: z.boolean().nullish(),
				totalOrders: z.number().nullish(),
				totalSpendCents: z.number().nullish(),
				metadata: jsonText.nullish(),
				trackingParams: jsonText.nullish(),
				address: z
					.looseObject({
						street: z.string().nullish(),
						line2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		pageInfo,
	}),
	'members.get': z
		.looseObject({
			id: identifier,
			email: z.string().nullish(),
			fullName: z.string().nullish(),
			username: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			discordUserId: z.string().nullish(),
			stripeCustomerId: z.string().nullish(),
			unrestrictedAccess: z.boolean().nullish(),
			totalOrders: z.number().nullish(),
			totalSpendCents: z.number().nullish(),
			metadata: jsonText.nullish(),
			trackingParams: jsonText.nullish(),
			address: z
				.looseObject({
					street: z.string().nullish(),
					line2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					postalCode: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			customField: z.string().nullish(),
			subscriptions: z
				.array(
					z
						.looseObject({
							id: identifier,
							active: z.boolean().nullish(),
							autorenew: z.boolean().nullish(),
							expiresAt: z.number().nullish(),
							plan: z
								.looseObject({
									id: identifier,
									label: z.string().nullish(),
									pass: z
										.looseObject({ id: identifier, name: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullable(),
				)
				.nullish(),
		})
		.nullable(),
	'members.getByEmail': z
		.looseObject({
			id: identifier,
			email: z.string().nullish(),
			fullName: z.string().nullish(),
			username: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			discordUserId: z.string().nullish(),
			stripeCustomerId: z.string().nullish(),
			unrestrictedAccess: z.boolean().nullish(),
			totalOrders: z.number().nullish(),
			totalSpendCents: z.number().nullish(),
			metadata: jsonText.nullish(),
			trackingParams: jsonText.nullish(),
			address: z
				.looseObject({
					street: z.string().nullish(),
					line2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					postalCode: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			customField: z.string().nullish(),
			subscriptions: z
				.array(
					z
						.looseObject({
							id: identifier,
							active: z.boolean().nullish(),
							autorenew: z.boolean().nullish(),
							expiresAt: z.number().nullish(),
							plan: z
								.looseObject({
									id: identifier,
									label: z.string().nullish(),
									pass: z
										.looseObject({ id: identifier, name: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullable(),
				)
				.nullish(),
		})
		.nullable(),
	'members.create': z.looseObject({
		member: z
			.looseObject({
				id: identifier,
				email: z.string().nullish(),
				fullName: z.string().nullish(),
				username: z.string().nullish(),
				phoneNumber: z.string().nullish(),
				discordUserId: z.string().nullish(),
				stripeCustomerId: z.string().nullish(),
				unrestrictedAccess: z.boolean().nullish(),
				totalOrders: z.number().nullish(),
				totalSpendCents: z.number().nullish(),
				metadata: jsonText.nullish(),
				trackingParams: jsonText.nullish(),
				address: z
					.looseObject({
						street: z.string().nullish(),
						line2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'members.invite': z.looseObject({
		member: z
			.looseObject({
				id: identifier,
				email: z.string().nullish(),
				fullName: z.string().nullish(),
				username: z.string().nullish(),
				phoneNumber: z.string().nullish(),
				discordUserId: z.string().nullish(),
				stripeCustomerId: z.string().nullish(),
				unrestrictedAccess: z.boolean().nullish(),
				totalOrders: z.number().nullish(),
				totalSpendCents: z.number().nullish(),
				metadata: jsonText.nullish(),
				trackingParams: jsonText.nullish(),
				address: z
					.looseObject({
						street: z.string().nullish(),
						line2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'members.update': z.looseObject({
		member: z
			.looseObject({
				id: identifier,
				email: z.string().nullish(),
				fullName: z.string().nullish(),
				username: z.string().nullish(),
				phoneNumber: z.string().nullish(),
				discordUserId: z.string().nullish(),
				stripeCustomerId: z.string().nullish(),
				unrestrictedAccess: z.boolean().nullish(),
				totalOrders: z.number().nullish(),
				totalSpendCents: z.number().nullish(),
				metadata: jsonText.nullish(),
				trackingParams: jsonText.nullish(),
				address: z
					.looseObject({
						street: z.string().nullish(),
						line2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'members.updateAccess': z.looseObject({
		member: z
			.looseObject({
				id: identifier,
				email: z.string().nullish(),
				fullName: z.string().nullish(),
				username: z.string().nullish(),
				phoneNumber: z.string().nullish(),
				discordUserId: z.string().nullish(),
				stripeCustomerId: z.string().nullish(),
				unrestrictedAccess: z.boolean().nullish(),
				totalOrders: z.number().nullish(),
				totalSpendCents: z.number().nullish(),
				metadata: jsonText.nullish(),
				trackingParams: jsonText.nullish(),
				address: z
					.looseObject({
						street: z.string().nullish(),
						line2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postalCode: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'members.remove': z.looseObject({ id: identifier }),
	'subscriptions.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: identifier,
				active: z.boolean().nullish(),
				autorenew: z.boolean().nullish(),
				pastDue: z.boolean().nullish(),
				additionalMembers: z.number().nullish(),
				createdAt: z.number().nullish(),
				activatedAt: z.number().nullish(),
				expiresAt: z.number().nullish(),
				trialStartAt: z.number().nullish(),
				trialEndAt: z.number().nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				plan: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						pass: z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			}),
		),
		pageInfo,
	}),
	'subscriptions.get': z
		.looseObject({
			id: identifier,
			active: z.boolean().nullish(),
			autorenew: z.boolean().nullish(),
			pastDue: z.boolean().nullish(),
			additionalMembers: z.number().nullish(),
			createdAt: z.number().nullish(),
			activatedAt: z.number().nullish(),
			expiresAt: z.number().nullish(),
			trialStartAt: z.number().nullish(),
			trialEndAt: z.number().nullish(),
			member: z
				.looseObject({
					id: identifier,
					email: z.string().nullish(),
					fullName: z.string().nullish(),
				})
				.nullish(),
			plan: z
				.looseObject({
					id: identifier,
					label: z.string().nullish(),
					pass: z
						.looseObject({ id: identifier, name: z.string().nullish() })
						.nullish(),
				})
				.nullish(),
			coupon: z
				.looseObject({ id: identifier, code: z.string().nullish() })
				.nullish(),
		})
		.nullable(),
	'subscriptions.listMembers': z
		.looseObject({
			id: identifier,
			members: z
				.looseObject({
					edges: z.array(
						z.looseObject({
							role: z.string().nullish(),
							node: z
								.looseObject({
									id: identifier,
									email: z.string().nullish(),
									fullName: z.string().nullish(),
								})
								.nullish(),
						}),
					),
					pageInfo,
				})
				.nullish(),
		})
		.nullable(),
	'subscriptions.create': z.looseObject({
		subscription: z
			.looseObject({
				id: identifier,
				active: z.boolean().nullish(),
				autorenew: z.boolean().nullish(),
				pastDue: z.boolean().nullish(),
				additionalMembers: z.number().nullish(),
				createdAt: z.number().nullish(),
				activatedAt: z.number().nullish(),
				expiresAt: z.number().nullish(),
				trialStartAt: z.number().nullish(),
				trialEndAt: z.number().nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				plan: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						pass: z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
		order: z
			.looseObject({
				uuid: identifier,
				createdAt: z.number().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				currency: z.string().nullish(),
				totalCents: z.number().nullish(),
				taxAmountCents: z.number().nullish(),
				couponDiscountAmountCents: z.number().nullish(),
				purchasableType: z.string().nullish(),
				purchasable: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				subscription: z.looseObject({ id: identifier }).nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
	}),
	'subscriptions.changeExpiration': z.looseObject({
		subscription: z
			.looseObject({
				id: identifier,
				active: z.boolean().nullish(),
				autorenew: z.boolean().nullish(),
				pastDue: z.boolean().nullish(),
				additionalMembers: z.number().nullish(),
				createdAt: z.number().nullish(),
				activatedAt: z.number().nullish(),
				expiresAt: z.number().nullish(),
				trialStartAt: z.number().nullish(),
				trialEndAt: z.number().nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				plan: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						pass: z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
	}),
	'subscriptions.setAutoRenew': z.looseObject({
		subscription: z
			.looseObject({
				id: identifier,
				active: z.boolean().nullish(),
				autorenew: z.boolean().nullish(),
				pastDue: z.boolean().nullish(),
				additionalMembers: z.number().nullish(),
				createdAt: z.number().nullish(),
				activatedAt: z.number().nullish(),
				expiresAt: z.number().nullish(),
				trialStartAt: z.number().nullish(),
				trialEndAt: z.number().nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				plan: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						pass: z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
	}),
	'subscriptions.addCoupon': z.looseObject({
		subscription: z
			.looseObject({
				id: identifier,
				active: z.boolean().nullish(),
				autorenew: z.boolean().nullish(),
				pastDue: z.boolean().nullish(),
				additionalMembers: z.number().nullish(),
				createdAt: z.number().nullish(),
				activatedAt: z.number().nullish(),
				expiresAt: z.number().nullish(),
				trialStartAt: z.number().nullish(),
				trialEndAt: z.number().nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				plan: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						pass: z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
		coupon: z
			.looseObject({
				id: identifier,
				code: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				amountOffCents: z.number().nullish(),
				isPercentage: z.boolean().nullish(),
				maximumNumberOfRedemptions: z.number().nullish(),
				recurringLimit: z.number().nullish(),
				plans: z
					.array(
						z
							.looseObject({ id: identifier, label: z.string().nullish() })
							.nullable(),
					)
					.nullish(),
				downloads: z
					.array(
						z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullable(),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'subscriptions.remove': z.looseObject({ id: identifier }),
	'orders.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				uuid: identifier,
				createdAt: z.number().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				currency: z.string().nullish(),
				totalCents: z.number().nullish(),
				taxAmountCents: z.number().nullish(),
				couponDiscountAmountCents: z.number().nullish(),
				purchasableType: z.string().nullish(),
				purchasable: z
					.looseObject({
						id: identifier,
						label: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				subscription: z.looseObject({ id: identifier }).nullish(),
				coupon: z
					.looseObject({ id: identifier, code: z.string().nullish() })
					.nullish(),
			}),
		),
		pageInfo,
	}),
	'orders.get': z
		.looseObject({
			uuid: identifier,
			createdAt: z.number().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			currency: z.string().nullish(),
			totalCents: z.number().nullish(),
			taxAmountCents: z.number().nullish(),
			couponDiscountAmountCents: z.number().nullish(),
			purchasableType: z.string().nullish(),
			purchasable: z
				.looseObject({
					id: identifier,
					label: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			member: z
				.looseObject({
					id: identifier,
					email: z.string().nullish(),
					fullName: z.string().nullish(),
				})
				.nullish(),
			subscription: z.looseObject({ id: identifier }).nullish(),
			coupon: z
				.looseObject({ id: identifier, code: z.string().nullish() })
				.nullish(),
		})
		.nullable(),
	'activities.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: identifier,
				type: z.string().nullish(),
				createdAt: z.number().nullish(),
				member: z
					.looseObject({
						id: identifier,
						email: z.string().nullish(),
						fullName: z.string().nullish(),
					})
					.nullish(),
				subscription: z.looseObject({ id: identifier }).nullish(),
			}),
		),
		pageInfo,
	}),
	'coupons.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				id: identifier,
				code: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				amountOffCents: z.number().nullish(),
				isPercentage: z.boolean().nullish(),
				maximumNumberOfRedemptions: z.number().nullish(),
				recurringLimit: z.number().nullish(),
				plans: z
					.array(
						z
							.looseObject({ id: identifier, label: z.string().nullish() })
							.nullable(),
					)
					.nullish(),
				downloads: z
					.array(
						z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullable(),
					)
					.nullish(),
			}),
		),
		pageInfo,
	}),
	'coupons.create': z.looseObject({
		coupon: z
			.looseObject({
				id: identifier,
				code: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				amountOffCents: z.number().nullish(),
				isPercentage: z.boolean().nullish(),
				maximumNumberOfRedemptions: z.number().nullish(),
				recurringLimit: z.number().nullish(),
				plans: z
					.array(
						z
							.looseObject({ id: identifier, label: z.string().nullish() })
							.nullable(),
					)
					.nullish(),
				downloads: z
					.array(
						z
							.looseObject({ id: identifier, name: z.string().nullish() })
							.nullable(),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'coupons.createMany': z.looseObject({
		coupons: z.array(z.looseObject({ code: z.string() })),
		errors: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					messages: z
						.array(
							z.looseObject({
								attribute: z.string().nullish(),
								message: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'coupons.remove': z.looseObject({
		id: identifier,
		code: z.string().nullish(),
	}),
	'plans.list': z.array(
		z.looseObject({
			id: identifier,
			label: z.string().nullish(),
			slug: z.string().nullish(),
			type: z.string().nullish(),
			priceCents: z.number().nullish(),
			intervalUnit: z.string().nullish(),
			intervalCount: z.number().nullish(),
			renewalDay: z.number().nullish(),
			renewalMonth: z.number().nullish(),
			forSale: z.boolean().nullish(),
			trialType: z.string().nullish(),
			trialPriceCents: z.number().nullish(),
			includedMembers: z.number().nullish(),
			additionalMemberPriceCents: z.number().nullish(),
			afterCheckoutRedirectUrl: z.string().nullish(),
			pass: z
				.looseObject({ id: identifier, name: z.string().nullish() })
				.nullish(),
		}),
	),
	'plans.get': z
		.looseObject({
			id: identifier,
			label: z.string().nullish(),
			slug: z.string().nullish(),
			type: z.string().nullish(),
			priceCents: z.number().nullish(),
			intervalUnit: z.string().nullish(),
			intervalCount: z.number().nullish(),
			renewalDay: z.number().nullish(),
			renewalMonth: z.number().nullish(),
			forSale: z.boolean().nullish(),
			trialType: z.string().nullish(),
			trialPriceCents: z.number().nullish(),
			includedMembers: z.number().nullish(),
			additionalMemberPriceCents: z.number().nullish(),
			afterCheckoutRedirectUrl: z.string().nullish(),
			pass: z
				.looseObject({ id: identifier, name: z.string().nullish() })
				.nullish(),
		})
		.nullable(),
	'passes.list': z.array(
		z.looseObject({
			id: identifier,
			name: z.string().nullish(),
			slug: z.string().nullish(),
		}),
	),
	'passes.get': z
		.looseObject({
			id: identifier,
			name: z.string().nullish(),
			slug: z.string().nullish(),
		})
		.nullable(),
	'downloads.list': z.array(
		z.looseObject({
			id: identifier,
			name: z.string().nullish(),
			slug: z.string().nullish(),
			priceCents: z.number().nullish(),
			forSale: z.boolean().nullish(),
		}),
	),
	'downloads.get': z
		.looseObject({
			id: identifier,
			name: z.string().nullish(),
			slug: z.string().nullish(),
			priceCents: z.number().nullish(),
			forSale: z.boolean().nullish(),
		})
		.nullable(),
};
