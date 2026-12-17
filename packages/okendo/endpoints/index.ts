import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { OkendoContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		OkendoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid Okendo input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Okendo response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => v !== '.' && v !== '..' && !/[\x00-\x1f\x7f]/.test(v));

const operations = {
	'reviews.list': operation(
		'List reviews',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
			status: z.enum(['approved', 'pending', 'rejected']).optional(),
			tags: z.array(z.string()).optional(),
			productId: z.string().optional(),
			groupId: z.uuid().optional(),
			ratings: z.array(z.int()).optional(),
			sentiments: z
				.array(z.enum(['positive', 'negative', 'neutral', 'mixed']))
				.optional(),
			dateFrom: z.string().optional(),
			dateTo: z.string().optional(),
			hasMedia: z.boolean().optional(),
			hasReply: z.boolean().optional(),
			containsProfanity: z.boolean().optional(),
			isSyndicated: z.boolean().optional(),
		}),
		z.looseObject({
			reviews: z.array(
				z
					.looseObject({
						subscriberId: z.string().nullish(),
						reviewId: z.string().nullish(),
						productId: z.string().nullish(),
						body: z.string().nullish(),
						containsProfanity: z.boolean().nullish(),
						dateCreated: z.string().nullish(),
						helpfulCount: z.int().nullish(),
						isIncentivized: z.boolean().nullish(),
						isRecommended: z.boolean().nullish(),
						productName: z.string().nullish(),
						rating: z.int().nullish(),
						reward: z.json().nullish(),
						source: z.string().nullish(),
						sentiment: z.string().nullish(),
						status: z.string().nullish(),
						syndicatedFromSubscriberId: z.string().nullish(),
						title: z.string().nullish(),
						unhelpfulCount: z.int().nullish(),
						variantId: z.string().nullish(),
						variantName: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/reviews`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
				status: a['status'],
				tags: a['tags'],
				productId: a['productId'],
				groupId: a['groupId'],
				ratings: a['ratings'],
				sentiments: a['sentiments'],
				dateFrom: a['dateFrom'],
				dateTo: a['dateTo'],
				hasMedia: a['hasMedia'],
				hasReply: a['hasReply'],
				containsProfanity: a['containsProfanity'],
				isSyndicated: a['isSyndicated'],
			},
		}),
	),
	'customers.get': operation(
		'Retrieve a customer',
		'read',
		z.strictObject({ customerId: segment }),
		z.looseObject({
			dateFirstActive: z.string(),
			dateLastActive: z.string().nullish(),
			email: z.string().nullish(),
			givenName: z.string().nullish(),
			familyName: z.string().nullish(),
			avatarUrl: z.string().nullish(),
			location: z
				.looseObject({
					country: z.json().nullish(),
					zoneCode: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/customers/${encodeURIComponent(a['customerId'])}` }),
	),
	'customers.listActivities': operation(
		'List customer activities',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			customerId: segment,
			namespace: z.string().optional(),
		}),
		z.looseObject({
			activities: z.array(
				z
					.looseObject({
						activityId: z.string().nullish(),
						namespace: z.string().nullish(),
						date: z.string().nullish(),
						title: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['customerId'])}/activities`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				namespace: a['namespace'],
			},
		}),
	),
	'customers.listProfiles': operation(
		'List customer profiles',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			customerId: segment,
			namespace: z.string().optional(),
		}),
		z.looseObject({
			profiles: z.array(
				z
					.looseObject({ namespace: z.string().nullish() })
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['customerId'])}/profiles`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				namespace: a['namespace'],
			},
		}),
	),
	'customers.lookup': operation(
		'Look up a customer',
		'read',
		z.strictObject({ body: z.strictObject({ email: z.string() }) }),
		z.looseObject({ customerId: z.string() }),
		(a) => ({ path: `/customer_lookup`, method: 'POST', body: a.body }),
	),
	'groups.create': operation(
		'Create a group',
		'write',
		z.strictObject({
			body: z.union([
				z.strictObject({ shopifyCollectionId: z.string() }),
				z.strictObject({
					includeMode: z.enum(['all', 'any']),
					includeTags: z.array(z.string()),
					excludeMode: z.enum(['all', 'any']).optional(),
					excludeTags: z.array(z.string()).optional(),
				}),
			]),
		}),
		z.looseObject({ group: z.json() }),
		(a) => ({ path: `/groups`, method: 'POST', body: a.body }),
	),
	'groups.list': operation(
		'List groups',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			text: z.string().optional(),
		}),
		z.looseObject({ groups: z.array(z.json()), nextUrl: z.string().nullish() }),
		(a) => ({
			path: `/groups`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				text: a['text'],
			},
		}),
	),
	'loyalty.getCustomer': operation(
		'Retrieve a loyalty customer',
		'read',
		z
			.strictObject({
				loyaltyCustomerId: z.uuid().optional(),
				email: z.string().optional(),
			})
			.refine((v) => Boolean(v.email) !== Boolean(v.loyaltyCustomerId)),
		z.looseObject({
			loyaltyCustomer: z
				.looseObject({
					loyaltyCustomerId: z.string().nullish(),
					minimumVipTierName: z.string().nullish(),
					dateMinimumVipTierExpires: z.string().nullish(),
					status: z.string().nullish(),
					vipTierName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/loyalty/customers`,
			query: { loyaltyCustomerId: a['loyaltyCustomerId'], email: a['email'] },
		}),
	),
	'loyalty.listActiveCoupons': operation(
		'List active coupons',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			loyaltyCustomerId: z.uuid().optional(),
			email: z.string().optional(),
		}),
		z.looseObject({
			coupons: z.array(
				z
					.looseObject({
						code: z.string().nullish(),
						description: z.string().nullish(),
						displayType: z.string().nullish(),
						expiryDate: z.string().nullish(),
						maximumShipping: z.number().nullish(),
						minimumPurchase: z.number().nullish(),
						purchaseType: z.string().nullish(),
						recurringCycleLimit: z.number().nullish(),
						value: z.number().nullish(),
						valueType: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/loyalty/coupons`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				loyaltyCustomerId: a['loyaltyCustomerId'],
				email: a['email'],
			},
		}),
	),
	'loyalty.listEarningRules': operation(
		'List earning rules',
		'read',
		z.strictObject({
			loyaltyCustomerId: z.uuid().optional(),
			email: z.string().optional(),
		}),
		z.looseObject({ rules: z.array(z.json()) }),
		(a) => ({
			path: `/loyalty/earning_rules`,
			query: { loyaltyCustomerId: a['loyaltyCustomerId'], email: a['email'] },
		}),
	),
	'loyalty.listRedemptionRules': operation(
		'List redemption rules',
		'read',
		z.strictObject({
			loyaltyCustomerId: z.uuid().optional(),
			email: z.string().optional(),
		}),
		z.looseObject({ rules: z.array(z.json()) }),
		(a) => ({
			path: `/loyalty/redemption_rules`,
			query: { loyaltyCustomerId: a['loyaltyCustomerId'], email: a['email'] },
		}),
	),
	'productBlocklist.append': operation(
		'Append to a product blocklist',
		'write',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				blocklistedTerms: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({ blocklistedTerms: z.array(z.string()) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['productId'])}/review_translation_blocklist`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'productBlocklist.get': operation(
		'Retrieve a product blocklist',
		'read',
		z.strictObject({ productId: segment }),
		z.looseObject({ blocklistedTerms: z.array(z.string()) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['productId'])}/review_translation_blocklist`,
		}),
	),
	'questions.get': operation(
		'Retrieve a question',
		'read',
		z.strictObject({ questionId: segment }),
		z.looseObject({
			question: z
				.looseObject({
					questionId: z.string().nullish(),
					subscriberId: z.string().nullish(),
					productId: z.string().nullish(),
					productName: z.string().nullish(),
					productImageUrl: z.string().nullish(),
					productUrl: z.string().nullish(),
					customerId: z.string().nullish(),
					body: z.string().nullish(),
					status: z.string().nullish(),
					dateCreated: z.string().nullish(),
					dateUpdated: z.string().nullish(),
					helpfulCount: z.int().nullish(),
					unhelpfulCount: z.int().nullish(),
					author: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/questions/${encodeURIComponent(a['questionId'])}` }),
	),
	'questions.list': operation(
		'List questions',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
			productId: z.string().optional(),
			status: z.enum(['approved', 'pending', 'rejected']).optional(),
		}),
		z.looseObject({
			questions: z.array(
				z
					.looseObject({
						questionId: z.string().nullish(),
						subscriberId: z.string().nullish(),
						productId: z.string().nullish(),
						productName: z.string().nullish(),
						productImageUrl: z.string().nullish(),
						productUrl: z.string().nullish(),
						customerId: z.string().nullish(),
						body: z.string().nullish(),
						status: z.string().nullish(),
						dateCreated: z.string().nullish(),
						dateUpdated: z.string().nullish(),
						helpfulCount: z.int().nullish(),
						unhelpfulCount: z.int().nullish(),
						author: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/questions`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
				productId: a['productId'],
				status: a['status'],
			},
		}),
	),
	'quizzes.list': operation(
		'List quizzes',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
		}),
		z.looseObject({
			quizzes: z.array(
				z
					.looseObject({
						quizId: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						responseCount: z.int().nullish(),
						dateCreated: z.string().nullish(),
						dateUpdated: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/quizzes`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
			},
		}),
	),
	'quizzes.listResponses': operation(
		'List quiz responses',
		'read',
		z.strictObject({
			quizId: segment,
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
		}),
		z.looseObject({
			quizResponses: z.array(
				z
					.looseObject({
						subscriberId: z.string().nullish(),
						quizResponseId: z.string().nullish(),
						quizId: z.string().nullish(),
						quizName: z.string().nullish(),
						channel: z.string().nullish(),
						dateCreated: z.string().nullish(),
						emailMarketingOptIn: z.boolean().nullish(),
						recommendation: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/quizzes/${encodeURIComponent(a['quizId'])}/responses`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
			},
		}),
	),
	'reviews.get': operation(
		'Retrieve a review',
		'read',
		z.strictObject({ reviewId: segment }),
		z.looseObject({
			review: z
				.looseObject({
					subscriberId: z.string().nullish(),
					reviewId: z.string().nullish(),
					productId: z.string().nullish(),
					body: z.string().nullish(),
					containsProfanity: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					helpfulCount: z.int().nullish(),
					isIncentivized: z.boolean().nullish(),
					isRecommended: z.boolean().nullish(),
					productName: z.string().nullish(),
					rating: z.int().nullish(),
					reward: z.json().nullish(),
					source: z.string().nullish(),
					sentiment: z.string().nullish(),
					status: z.string().nullish(),
					syndicatedFromSubscriberId: z.string().nullish(),
					title: z.string().nullish(),
					unhelpfulCount: z.int().nullish(),
					variantId: z.string().nullish(),
					variantName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/reviews/${encodeURIComponent(a['reviewId'])}` }),
	),
	'reviews.update': operation(
		'Update a review',
		'write',
		z.strictObject({
			reviewId: segment,
			body: z.strictObject({ status: z.string() }),
		}),
		z.looseObject({
			review: z
				.looseObject({
					subscriberId: z.string().nullish(),
					reviewId: z.string().nullish(),
					productId: z.string().nullish(),
					body: z.string().nullish(),
					containsProfanity: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					helpfulCount: z.int().nullish(),
					isIncentivized: z.boolean().nullish(),
					isRecommended: z.boolean().nullish(),
					productName: z.string().nullish(),
					rating: z.int().nullish(),
					reward: z.json().nullish(),
					source: z.string().nullish(),
					sentiment: z.string().nullish(),
					status: z.string().nullish(),
					syndicatedFromSubscriberId: z.string().nullish(),
					title: z.string().nullish(),
					unhelpfulCount: z.int().nullish(),
					variantId: z.string().nullish(),
					variantName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/reviews/${encodeURIComponent(a['reviewId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'subscriberBlocklist.append': operation(
		'Append to a subscriber blocklist',
		'write',
		z.strictObject({
			body: z.strictObject({
				blocklistedTerms: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({ blocklistedTerms: z.array(z.string()) }),
		(a) => ({
			path: `/review_translation_blocklist`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'subscriberBlocklist.get': operation(
		'Retrieve a subscriber blocklist',
		'read',
		z.strictObject({}),
		z.looseObject({ blocklistedTerms: z.array(z.string()) }),
		(a) => ({ path: `/review_translation_blocklist` }),
	),
	'surveys.list': operation(
		'List surveys',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
		}),
		z.looseObject({
			surveys: z.array(
				z
					.looseObject({
						surveyId: z.string().nullish(),
						name: z.string().nullish(),
						isArchived: z.boolean().nullish(),
						responseCount: z.int().nullish(),
						dateCreated: z.string().nullish(),
						dateUpdated: z.string().nullish(),
						dateLastResponse: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/surveys`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
			},
		}),
	),
	'surveys.listResponses': operation(
		'List survey responses',
		'read',
		z.strictObject({
			surveyId: segment,
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
		}),
		z.looseObject({
			surveyResponses: z.array(
				z
					.looseObject({
						subscriberId: z.string().nullish(),
						surveyResponseId: z.string().nullish(),
						surveyId: z.string().nullish(),
						surveyName: z.string().nullish(),
						channelSurveyId: z.string().nullish(),
						channelSurveyDescription: z.string().nullish(),
						channel: z.string().nullish(),
						dateCreated: z.string().nullish(),
						emailMarketingOptIn: z.boolean().nullish(),
						isArchived: z.boolean().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/surveys/${encodeURIComponent(a['surveyId'])}/responses`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
			},
		}),
	),
	'tags.add': operation(
		'Add tags',
		'write',
		z.strictObject({
			body: z.strictObject({
				target: z.strictObject({ type: z.enum(['review']), id: z.string() }),
				tags: z.array(z.string()),
			}),
		}),
		z.looseObject({ tags: z.array(z.string()) }),
		(a) => ({ path: `/tags/add`, method: 'POST', body: a.body }),
	),
	'tags.list': operation(
		'List tags',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			prefix: z.string().optional(),
		}),
		z.looseObject({ tags: z.array(z.string()), nextUrl: z.string().nullish() }),
		(a) => ({
			path: `/tags`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				prefix: a['prefix'],
			},
		}),
	),
	'translations.update': operation(
		'Update translation settings',
		'write',
		z.strictObject({
			body: z.strictObject({
				isGlobalTermsBlocklistEnabled: z.boolean(),
				isProductTermsBlocklistEnabled: z.boolean(),
			}),
		}),
		z.looseObject({
			isGlobalTermsBlocklistEnabled: z.boolean(),
			isProductTermsBlocklistEnabled: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/review_translation_settings`,
			method: 'POST',
			body: a.body,
		}),
	),
	'webhookSubscriptions.get': operation(
		'Retrieve a webhook subscription',
		'read',
		z.strictObject({ webhookSubscriptionId: segment }),
		z.looseObject({
			webhookSubscription: z
				.looseObject({
					subscriberId: z.string().nullish(),
					webhookSubscriptionId: z.string().nullish(),
					endpointUrl: z.string().nullish(),
					version: z.string().nullish(),
					isEnabled: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					dateModified: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/webhook_subscriptions/${encodeURIComponent(a['webhookSubscriptionId'])}`,
		}),
	),
	'webhookSubscriptions.list': operation(
		'List webhook subscriptions',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			lastEvaluated: z.string().optional(),
			orderBy: z.string().optional(),
		}),
		z.looseObject({
			webhookSubscriptions: z.array(
				z
					.looseObject({
						subscriberId: z.string().nullish(),
						webhookSubscriptionId: z.string().nullish(),
						endpointUrl: z.string().nullish(),
						version: z.string().nullish(),
						isEnabled: z.boolean().nullish(),
						dateCreated: z.string().nullish(),
						dateModified: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			nextUrl: z.string().nullish(),
		}),
		(a) => ({
			path: `/webhook_subscriptions`,
			query: {
				limit: a['limit'],
				lastEvaluated: a['lastEvaluated'],
				orderBy: a['orderBy'],
			},
		}),
	),
	'loyalty.activateCustomer': operation(
		'Activate a loyalty customer',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customerIdentifier: z.union([
					z.strictObject({ loyaltyCustomerId: z.uuid() }),
					z.strictObject({ email: z.string() }),
				]),
				legalPoliciesVersionAccepted: z.string(),
			}),
		}),
		z.looseObject({
			loyaltyCustomer: z
				.looseObject({
					loyaltyCustomerId: z.string().nullish(),
					dateEnrolled: z.string().nullish(),
					status: z.string().nullish(),
					vipTierId: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/loyalty/customer_activation`,
			method: 'POST',
			body: a.body,
		}),
	),
	'loyalty.adjustPoints': operation(
		'Adjust a loyalty customers points',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customerIdentifier: z.union([
					z.strictObject({ loyaltyCustomerId: z.uuid() }),
					z.strictObject({ email: z.string() }),
				]),
				amount: z.int(),
				internalReason: z.string().optional(),
				notificationText: z.string().optional(),
			}),
		}),
		z.looseObject({
			loyaltyCustomer: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/loyalty/adjustment_transactions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'loyalty.redeemReward': operation(
		'Redeem a reward',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customerIdentifier: z.union([
					z.strictObject({ loyaltyCustomerId: z.uuid() }),
					z.strictObject({ email: z.string() }),
				]),
				redemptionRuleId: z.uuid(),
				variableValue: z
					.strictObject({ points: z.number(), value: z.number() })
					.optional(),
			}),
		}),
		z.looseObject({
			loyaltyCustomer: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0),
			transactionDetails: z
				.looseObject({ amount: z.number().nullish() })
				.refine((v) => Object.keys(v).length > 0),
			reward: z.json().nullish(),
		}),
		(a) => ({
			path: `/loyalty/redemption_transactions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'loyalty.setMinimumVipTier': operation(
		'Set a loyalty customers minimum vip tier',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customerIdentifier: z.union([
					z.strictObject({ loyaltyCustomerId: z.uuid() }),
					z.strictObject({ email: z.string() }),
				]),
				minimumVipTierName: z.string(),
				dateMinimumVipTierExpires: z.string().optional(),
			}),
		}),
		z.looseObject({
			minimumVipTierName: z.string(),
			dateMinimumVipTierExpires: z.string().nullish(),
			vipTierName: z.string().nullish(),
		}),
		(a) => ({
			path: `/loyalty/customer_minimum_vip_tiers`,
			method: 'POST',
			body: a.body,
		}),
	),
	'loyalty.trackProgress': operation(
		'Track achievement progress',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				actionId: z.string(),
				customerIdentifier: z.union([
					z.strictObject({ loyaltyCustomerId: z.uuid() }),
					z.strictObject({ email: z.string() }),
				]),
				progress: z.strictObject({
					type: z.enum(['delta', 'exact']),
					value: z.int(),
				}),
			}),
		}),
		z.strictObject({ status: z.literal(201) }),
		(a) => ({
			path: `/loyalty/achievement_progress`,
			method: 'POST',
			body: a.body,
			empty: 201,
		}),
	),
	'loyalty.triggerEarningRule': operation(
		'Trigger a custom earning rule',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				actionId: z.string(),
				customerIdentifier: z.union([
					z.strictObject({ loyaltyCustomerId: z.uuid() }),
					z.strictObject({ email: z.string() }),
				]),
				value: z.number().optional(),
			}),
		}),
		z.looseObject({
			pointsEarned: z.int(),
			loyaltyCustomer: z
				.looseObject({ loyaltyCustomerId: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/loyalty/earning_transactions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'productBlocklist.delete': operation(
		'Delete a product blocklist',
		'destructive',
		z.strictObject({ productId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['productId'])}/review_translation_blocklist`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'productBlocklist.set': operation(
		'Set a product blocklist',
		'destructive',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				blocklistedTerms: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({ blocklistedTerms: z.array(z.string()) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['productId'])}/review_translation_blocklist`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'reviews.reply': operation(
		'Reply to a review',
		'destructive',
		z.strictObject({
			reviewId: segment,
			body: z.strictObject({
				reply: z.strictObject({
					body: z.string(),
					isPrivate: z.boolean().optional(),
				}),
				shouldEmailReply: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			review: z
				.looseObject({
					subscriberId: z.string().nullish(),
					reviewId: z.string().nullish(),
					productId: z.string().nullish(),
					body: z.string().nullish(),
					containsProfanity: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					helpfulCount: z.int().nullish(),
					isIncentivized: z.boolean().nullish(),
					isRecommended: z.boolean().nullish(),
					productName: z.string().nullish(),
					rating: z.int().nullish(),
					reward: z.json().nullish(),
					source: z.string().nullish(),
					sentiment: z.string().nullish(),
					status: z.string().nullish(),
					syndicatedFromSubscriberId: z.string().nullish(),
					title: z.string().nullish(),
					unhelpfulCount: z.int().nullish(),
					variantId: z.string().nullish(),
					variantName: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/reviews/${encodeURIComponent(a['reviewId'])}/reply`,
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriberBlocklist.delete': operation(
		'Delete a subscriber blocklist',
		'destructive',
		z.strictObject({}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/review_translation_blocklist`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'subscriberBlocklist.set': operation(
		'Set a subscriber blocklist',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				blocklistedTerms: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({ blocklistedTerms: z.array(z.string()) }),
		(a) => ({
			path: `/review_translation_blocklist`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'tags.remove': operation(
		'Remove tags',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				target: z.strictObject({ type: z.enum(['review']), id: z.string() }),
				tags: z.array(z.string()),
			}),
		}),
		z.looseObject({ tags: z.array(z.string()) }),
		(a) => ({ path: `/tags/remove`, method: 'POST', body: a.body }),
	),
	'webhookSubscriptions.delete': operation(
		'Delete a webhook subscription',
		'destructive',
		z.strictObject({ webhookSubscriptionId: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/webhook_subscriptions/${encodeURIComponent(a['webhookSubscriptionId'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'webhookSubscriptions.update': operation(
		'Update a webhook subscription',
		'destructive',
		z.strictObject({
			webhookSubscriptionId: segment,
			body: z.strictObject({
				endpointUrl: z.url().optional(),
				subscriptions: z
					.array(
						z.strictObject({
							resourceType: z
								.enum([
									'review',
									'loyalty_adjustment_transaction',
									'loyalty_customer',
									'loyalty_earning_transaction',
									'loyalty_redemption_transaction',
									'quiz_response',
									'survey_response',
								])
								.optional(),
							topic: z.enum(['create', 'update', 'delete']).optional(),
						}),
					)
					.optional(),
				version: z.enum(['2025-02-01']).optional(),
				isEnabled: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			webhookSubscription: z
				.looseObject({
					subscriberId: z.string().nullish(),
					webhookSubscriptionId: z.string().nullish(),
					endpointUrl: z.string().nullish(),
					version: z.string().nullish(),
					isEnabled: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					dateModified: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/webhook_subscriptions/${encodeURIComponent(a['webhookSubscriptionId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
};
export const okendoEndpoints = {
	reviews: {
		list: operations['reviews.list'].endpoint,
		get: operations['reviews.get'].endpoint,
		update: operations['reviews.update'].endpoint,
		reply: operations['reviews.reply'].endpoint,
	},
	customers: {
		get: operations['customers.get'].endpoint,
		listActivities: operations['customers.listActivities'].endpoint,
		listProfiles: operations['customers.listProfiles'].endpoint,
		lookup: operations['customers.lookup'].endpoint,
	},
	groups: {
		create: operations['groups.create'].endpoint,
		list: operations['groups.list'].endpoint,
	},
	loyalty: {
		getCustomer: operations['loyalty.getCustomer'].endpoint,
		listActiveCoupons: operations['loyalty.listActiveCoupons'].endpoint,
		listEarningRules: operations['loyalty.listEarningRules'].endpoint,
		listRedemptionRules: operations['loyalty.listRedemptionRules'].endpoint,
		activateCustomer: operations['loyalty.activateCustomer'].endpoint,
		adjustPoints: operations['loyalty.adjustPoints'].endpoint,
		redeemReward: operations['loyalty.redeemReward'].endpoint,
		setMinimumVipTier: operations['loyalty.setMinimumVipTier'].endpoint,
		trackProgress: operations['loyalty.trackProgress'].endpoint,
		triggerEarningRule: operations['loyalty.triggerEarningRule'].endpoint,
	},
	productBlocklist: {
		append: operations['productBlocklist.append'].endpoint,
		get: operations['productBlocklist.get'].endpoint,
		delete: operations['productBlocklist.delete'].endpoint,
		set: operations['productBlocklist.set'].endpoint,
	},
	questions: {
		get: operations['questions.get'].endpoint,
		list: operations['questions.list'].endpoint,
	},
	quizzes: {
		list: operations['quizzes.list'].endpoint,
		listResponses: operations['quizzes.listResponses'].endpoint,
	},
	subscriberBlocklist: {
		append: operations['subscriberBlocklist.append'].endpoint,
		get: operations['subscriberBlocklist.get'].endpoint,
		delete: operations['subscriberBlocklist.delete'].endpoint,
		set: operations['subscriberBlocklist.set'].endpoint,
	},
	surveys: {
		list: operations['surveys.list'].endpoint,
		listResponses: operations['surveys.listResponses'].endpoint,
	},
	tags: {
		add: operations['tags.add'].endpoint,
		list: operations['tags.list'].endpoint,
		remove: operations['tags.remove'].endpoint,
	},
	translations: { update: operations['translations.update'].endpoint },
	webhookSubscriptions: {
		get: operations['webhookSubscriptions.get'].endpoint,
		list: operations['webhookSubscriptions.list'].endpoint,
		delete: operations['webhookSubscriptions.delete'].endpoint,
		update: operations['webhookSubscriptions.update'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const okendoEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const okendoEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const okendoEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const okendoEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
