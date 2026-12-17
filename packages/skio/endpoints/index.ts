import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { SkioContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SkioContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid Skio input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Skio response. ' +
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
	'exports.products': operation(
		'Export products with pagination and filtering',
		'read',
		z.strictObject({
			first: z.int(),
			after: z.string().optional(),
			id: z.uuid().optional(),
			platformId: z.string().optional(),
			ids: z.string().optional(),
			platformIds: z.string().optional(),
			status: z.string().optional(),
			tags: z.string().optional(),
			updatedAfter: z.string().optional(),
			updatedBefore: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					platformId: z.string().nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					imageSrc: z.string().nullish(),
					status: z.string().nullish(),
					slug: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
			pageInfo: z
				.looseObject({
					hasNextPage: z.boolean().nullish(),
					startCursor: z.string().nullish(),
					endCursor: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/products`,
			query: {
				first: a['first'],
				after: a['after'],
				id: a['id'],
				platformId: a['platformId'],
				ids: a['ids'],
				platformIds: a['platformIds'],
				status: a['status'],
				tags: a['tags'],
				updatedAfter: a['updatedAfter'],
				updatedBefore: a['updatedBefore'],
			},
		}),
	),
	'exports.orders': operation(
		'Export orders with pagination and filtering',
		'read',
		z.strictObject({
			first: z.int(),
			after: z.string().optional(),
			id: z.uuid().optional(),
			platformId: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			updatedAfter: z.string().optional(),
			updatedBefore: z.string().optional(),
			storefrontUserId: z.uuid().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					appId: z.string().nullish(),
					cancelledAt: z.string().nullish(),
					clientIp: z.string().nullish(),
					createdAt: z.string().nullish(),
					currencyCode: z.string().nullish(),
					deletedAt: z.string().nullish(),
					deliveredAt: z.string().nullish(),
					note: z.string().nullish(),
					platformId: z.string().nullish(),
					platformNumber: z.string().nullish(),
					processedAt: z.string().nullish(),
					subscriptionId: z.string().nullish(),
					totalPrice: z.number().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
			pageInfo: z
				.looseObject({
					hasNextPage: z.boolean().nullish(),
					startCursor: z.string().nullish(),
					endCursor: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/orders`,
			query: {
				first: a['first'],
				after: a['after'],
				id: a['id'],
				platformId: a['platformId'],
				createdAfter: a['createdAfter'],
				createdBefore: a['createdBefore'],
				updatedAfter: a['updatedAfter'],
				updatedBefore: a['updatedBefore'],
				storefrontUserId: a['storefrontUserId'],
			},
		}),
	),
	'exports.storefrontUsers': operation(
		'Export storefront users with pagination and filtering',
		'read',
		z.strictObject({
			first: z.int(),
			after: z.string().optional(),
			id: z.uuid().optional(),
			platformId: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			updatedAfter: z.string().optional(),
			updatedBefore: z.string().optional(),
			email: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					platformId: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					phoneNumber: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			),
			pageInfo: z
				.looseObject({
					hasNextPage: z.boolean().nullish(),
					startCursor: z.string().nullish(),
					endCursor: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/storefront-users`,
			query: {
				first: a['first'],
				after: a['after'],
				id: a['id'],
				platformId: a['platformId'],
				createdAfter: a['createdAfter'],
				createdBefore: a['createdBefore'],
				updatedAfter: a['updatedAfter'],
				updatedBefore: a['updatedBefore'],
				email: a['email'],
			},
		}),
	),
	'exports.subscriptions': operation(
		'Export subscriptions with pagination and filtering',
		'read',
		z.strictObject({
			first: z.int(),
			after: z.string().optional(),
			isDigital: z.boolean().optional(),
			digitalSubscriptionExpiresAfter: z.string().optional(),
			digitalSubscriptionExpiresBefore: z.string().optional(),
			id: z.uuid().optional(),
			platformId: z.string().optional(),
			createdAfter: z.string().optional(),
			createdBefore: z.string().optional(),
			updatedAfter: z.string().optional(),
			updatedBefore: z.string().optional(),
			storefrontUserId: z.uuid().optional(),
			status: z.string().optional(),
			nextBillingDateAfter: z.string().optional(),
			nextBillingDateBefore: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					platformId: z.string().nullish(),
					status: z.string().nullish(),
					statusContext: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					cancelledAt: z.string().nullish(),
					currencyCode: z.string().nullish(),
					nextBillingDate: z.string().nullish(),
					cyclesCompleted: z.number().nullish(),
					storefrontUserId: z.string().nullish(),
					shippingAddressId: z.string().nullish(),
					note: z.string().nullish(),
					deliveryPrice: z.number().nullish(),
					deliveryPriceOverride: z.number().nullish(),
					isDigital: z.boolean().nullish(),
					digitalSubscriptionExpirationTime: z.string().nullish(),
				}),
			),
			pageInfo: z
				.looseObject({
					hasNextPage: z.boolean().nullish(),
					startCursor: z.string().nullish(),
					endCursor: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/subscriptions`,
			query: {
				first: a['first'],
				after: a['after'],
				isDigital: a['isDigital'],
				digitalSubscriptionExpiresAfter: a['digitalSubscriptionExpiresAfter'],
				digitalSubscriptionExpiresBefore: a['digitalSubscriptionExpiresBefore'],
				id: a['id'],
				platformId: a['platformId'],
				createdAfter: a['createdAfter'],
				createdBefore: a['createdBefore'],
				updatedAfter: a['updatedAfter'],
				updatedBefore: a['updatedBefore'],
				storefrontUserId: a['storefrontUserId'],
				status: a['status'],
				nextBillingDateAfter: a['nextBillingDateAfter'],
				nextBillingDateBefore: a['nextBillingDateBefore'],
			},
		}),
	),
	'queries.addressByPk': operation(
		'Read AddressByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				AddressByPk: z
					.looseObject({
						PaymentMethod: z
							.looseObject({
								billingAddressId: z.string().nullish(),
								brand: z.string().nullish(),
								createdAt: z.string().nullish(),
								expiryMonth: z.number().nullish(),
								expiryYear: z.number().nullish(),
								id: z.string(),
								inactive: z.boolean().nullish(),
								instrumentType: z.string().nullish(),
								lastDigits: z.number().nullish(),
								paypalAccountEmail: z.string().nullish(),
								platformId: z.string().nullish(),
								revokedAt: z.string().nullish(),
								skioRevoke: z.boolean().nullish(),
								storefrontUserId: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						StorefrontUser: z
							.looseObject({
								createdAt: z.string().nullish(),
								email: z.string().nullish(),
								emailLower: z.string().nullish(),
								firstName: z.string().nullish(),
								id: z.string(),
								lastName: z.string().nullish(),
								phoneNumber: z.string().nullish(),
								platformId: z.string().nullish(),
								redactedAt: z.string().nullish(),
								removedAt: z.json().nullish(),
								siteId: z.string().nullish(),
								smsTransactionalOptIn: z.boolean().nullish(),
								tempSmsTransactionalOptIn: z.boolean().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						Subscriptions: z.array(z.looseObject({ id: z.string() })).nullish(),
						address1: z.string().nullish(),
						address2: z.string().nullish(),
						city: z.string().nullish(),
						company: z.string().nullish(),
						country: z.string().nullish(),
						createdAt: z.string().nullish(),
						doorCode: z.string().nullish(),
						firstName: z.string().nullish(),
						id: z.string(),
						lastName: z.string().nullish(),
						phoneNumber: z.string().nullish(),
						platformId: z.string().nullish(),
						province: z.string().nullish(),
						storefrontUserId: z.string().nullish(),
						updatedAt: z.string().nullish(),
						zip: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query AddressByPk($id: uuid!) {\n  AddressByPk(id: $id) {\n    PaymentMethod {\n      billingAddressId\n      brand\n      createdAt\n      expiryMonth\n      expiryYear\n      id\n      inactive\n      instrumentType\n      lastDigits\n      paypalAccountEmail\n      platformId\n      revokedAt\n      skioRevoke\n      storefrontUserId\n      updatedAt\n    }\n    StorefrontUser {\n      createdAt\n      email\n      emailLower\n      firstName\n      id\n      lastName\n      phoneNumber\n      platformId\n      redactedAt\n      removedAt\n      shopifyTags\n      siteId\n      smsTransactionalOptIn\n      tempSmsTransactionalOptIn\n      updatedAt\n    }\n    Subscriptions {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    address1\n    address2\n    city\n    company\n    country\n    createdAt\n    doorCode\n    firstName\n    id\n    lastName\n    phoneNumber\n    platformId\n    province\n    storefrontUserId\n    updatedAt\n    zip\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.addresses': operation(
		'Read Addresses in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				Addresses: z.array(
					z.looseObject({
						id: z.string(),
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
						address1: z.string().nullish(),
						address2: z.string().nullish(),
						city: z.string().nullish(),
						province: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListAddresses($where: Address_bool_exp, $orderBy: [Address_order_by!], $limit: Int!, $offset: Int) { Addresses(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    firstName\n    lastName\n    address1\n    address2\n    city\n    province\n    zip\n    country\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.discountByPk': operation(
		'Read DiscountByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				DiscountByPk: z
					.looseObject({
						CancelFlowSession: z
							.looseObject({
								cancelFlowId: z.string().nullish(),
								createdAt: z.string().nullish(),
								id: z.string(),
								status: z.string().nullish(),
								subscriptionId: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						OrderLineItem: z
							.looseObject({
								attributionGroupId: z.string().nullish(),
								createdAt: z.string().nullish(),
								currencyCode: z.string().nullish(),
								groupId: z.string().nullish(),
								id: z.string(),
								orderId: z.string().nullish(),
								platformId: z.string().nullish(),
								pricePresentmentAmount: z.number().nullish(),
								pricePresentmentCurrencyCode: z.string().nullish(),
								priceWithoutDiscount: z.number().nullish(),
								productVariantId: z.string().nullish(),
								quantity: z.number().nullish(),
								subscriptionLineId: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						ShippingLine: z
							.looseObject({
								createdAt: z.string().nullish(),
								id: z.string(),
								orderId: z.string().nullish(),
								platformId: z.string().nullish(),
								pricePresentmentAmount: z.number().nullish(),
								pricePresentmentCurrencyCode: z.string().nullish(),
								priceWithoutDiscount: z.number().nullish(),
								title: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						Subscription: z
							.looseObject({
								billingPolicyId: z.string().nullish(),
								cancelledAt: z.json().nullish(),
								churnPredictedAt: z.string().nullish(),
								churnScore: z.number().nullish(),
								createdAt: z.string().nullish(),
								currencyCode: z.string().nullish(),
								cyclesCompleted: z.number().nullish(),
								deliveryPolicyId: z.string().nullish(),
								deliveryPrice: z.number().nullish(),
								deliveryPriceOverride: z.json().nullish(),
								id: z.string(),
								isPickup: z.boolean().nullish(),
								lastBillingAttemptAt: z.string().nullish(),
								maxStreakCount: z.number().nullish(),
								migrationIndex: z.json().nullish(),
								nextBillingDate: z.string().nullish(),
								nextRenewalDate: z.string().nullish(),
								note: z.string().nullish(),
								originOrderId: z.string().nullish(),
								platformId: z.string().nullish(),
								prepaidDeliveryPolicyId: z.string().nullish(),
								remainingCyclesUntilRenewal: z.number().nullish(),
								shippingAddressId: z.string().nullish(),
								siteId: z.string().nullish(),
								status: z.string().nullish(),
								statusContext: z.json().nullish(),
								storefrontUserId: z.string().nullish(),
								streakCount: z.number().nullish(),
								streakExpiresAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						SubscriptionLine: z
							.looseObject({
								createdAt: z.string().nullish(),
								groupId: z.string().nullish(),
								id: z.string(),
								isPrepaid: z.boolean().nullish(),
								ordersRemaining: z.number().nullish(),
								platformId: z.string().nullish(),
								prepaidSubscriptionId: z.string().nullish(),
								priceWithoutDiscount: z.number().nullish(),
								productVariantId: z.string().nullish(),
								quantity: z.number().nullish(),
								reChargeId: z.string().nullish(),
								removedAt: z.json().nullish(),
								sellingPlanId: z.string().nullish(),
								subscriptionId: z.string().nullish(),
								taxable: z.boolean().nullish(),
								titleOverride: z.json().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						allocationPresentmentAmount: z.number().nullish(),
						allocationPresentmentCurrencyCode: z.string().nullish(),
						appliesOnEachItem: z.boolean().nullish(),
						cancelFlowSessionId: z.string().nullish(),
						createdAt: z.string().nullish(),
						fixedValue: z.number().nullish(),
						id: z.string(),
						maxTimesUsed: z.number().nullish(),
						orderLineItemId: z.string().nullish(),
						percentage: z.number().nullish(),
						platformId: z.string().nullish(),
						redeemCode: z.string().nullish(),
						shippingLineId: z.string().nullish(),
						subscriptionId: z.string().nullish(),
						subscriptionLineId: z.string().nullish(),
						timesUsed: z.number().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query DiscountByPk($id: uuid!) {\n  DiscountByPk(id: $id) {\n    CancelFlowSession {\n      cancelFlowId\n      createdAt\n      id\n      status\n      subscriptionId\n      updatedAt\n    }\n    OrderLineItem {\n      attributionGroupId\n      createdAt\n      currencyCode\n      customAttributes\n      groupId\n      id\n      orderId\n      platformId\n      pricePresentmentAmount\n      pricePresentmentCurrencyCode\n      priceWithoutDiscount\n      productVariantId\n      quantity\n      subscriptionLineId\n      updatedAt\n    }\n    ShippingLine {\n      createdAt\n      id\n      orderId\n      platformId\n      pricePresentmentAmount\n      pricePresentmentCurrencyCode\n      priceWithoutDiscount\n      title\n      updatedAt\n    }\n    Subscription {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    SubscriptionLine {\n      createdAt\n      customAttributes\n      groupId\n      id\n      isPrepaid\n      ordersRemaining\n      platformId\n      prepaidSubscriptionId\n      priceWithoutDiscount\n      productVariantId\n      quantity\n      reChargeId\n      removedAt\n      sellingPlanId\n      subscriptionId\n      taxable\n      titleOverride\n      updatedAt\n    }\n    allocationPresentmentAmount\n    allocationPresentmentCurrencyCode\n    appliesOnEachItem\n    cancelFlowSessionId\n    createdAt\n    fixedValue\n    id\n    maxTimesUsed\n    orderLineItemId\n    percentage\n    platformId\n    redeemCode\n    shippingLineId\n    subscriptionId\n    subscriptionLineId\n    timesUsed\n    title\n    type\n    updatedAt\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.getCustomerCreditBalance': operation(
		'Read getCustomerCreditBalance in Skio',
		'read',
		z.strictObject({
			input: z.strictObject({
				email: z.string().optional(),
				platformId: z.string().optional(),
				storefrontUserId: z.string().optional(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				getCustomerCreditBalance: z.looseObject({
					credits: z.number(),
					currencyCode: z.string().nullish(),
					currencyStringValue: z.string().nullish(),
					currencyValue: z.number().nullish(),
					siteCurrencyCode: z.string().nullish(),
					siteCurrencyStringValue: z.string().nullish(),
					siteCurrencyValue: z.number().nullish(),
					storefrontUserId: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query getCustomerCreditBalance($input: GetCustomerCreditBalanceInput!) {\n  getCustomerCreditBalance(input: $input) {\n    credits\n    currencyCode\n    currencyStringValue\n    currencyValue\n    siteCurrencyCode\n    siteCurrencyStringValue\n    siteCurrencyValue\n    storefrontUserId\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.getDailyRevenueMetrics': operation(
		'Read getDailyRevenueMetrics in Skio',
		'read',
		z.strictObject({
			input: z.strictObject({ dateEnd: z.string(), dateStart: z.string() }),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				getDailyRevenueMetrics: z.looseObject({
					revenueMetrics: z.array(z.looseObject({ date: z.string() })),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query DailyRevenue($input: DailyRevenueMetricsInput!) {\n  getDailyRevenueMetrics(input: $input) {\n    revenueMetrics {\n      date\n      recurringRevenue\n      firstTimeRevenue\n      recurringOrders\n      firstTimeOrders\n      activeSubscriptionsCount\n      cancelledSubscriptionsCount\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.orderByPk': operation(
		'Read OrderByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				OrderByPk: z
					.looseObject({
						OrderDiscountApplications: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						OrderLineItems: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						OriginSubscriptions: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						PrepaidSubscription: z
							.looseObject({
								billingPolicyId: z.string().nullish(),
								cancelledAt: z.json().nullish(),
								churnPredictedAt: z.string().nullish(),
								churnScore: z.number().nullish(),
								createdAt: z.string().nullish(),
								currencyCode: z.string().nullish(),
								cyclesCompleted: z.number().nullish(),
								deliveryPolicyId: z.string().nullish(),
								deliveryPrice: z.number().nullish(),
								deliveryPriceOverride: z.json().nullish(),
								id: z.string(),
								isPickup: z.boolean().nullish(),
								lastBillingAttemptAt: z.string().nullish(),
								maxStreakCount: z.number().nullish(),
								migrationIndex: z.json().nullish(),
								nextBillingDate: z.string().nullish(),
								nextRenewalDate: z.string().nullish(),
								note: z.string().nullish(),
								originOrderId: z.string().nullish(),
								platformId: z.string().nullish(),
								prepaidDeliveryPolicyId: z.string().nullish(),
								remainingCyclesUntilRenewal: z.number().nullish(),
								shippingAddressId: z.string().nullish(),
								siteId: z.string().nullish(),
								status: z.string().nullish(),
								statusContext: z.json().nullish(),
								storefrontUserId: z.string().nullish(),
								streakCount: z.number().nullish(),
								streakExpiresAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						ShippingAddress: z
							.looseObject({
								address1: z.string().nullish(),
								address2: z.string().nullish(),
								city: z.string().nullish(),
								company: z.string().nullish(),
								country: z.string().nullish(),
								createdAt: z.string().nullish(),
								doorCode: z.string().nullish(),
								firstName: z.string().nullish(),
								id: z.string(),
								lastName: z.string().nullish(),
								phoneNumber: z.string().nullish(),
								platformId: z.string().nullish(),
								province: z.string().nullish(),
								storefrontUserId: z.string().nullish(),
								updatedAt: z.string().nullish(),
								zip: z.string().nullish(),
							})
							.nullish(),
						ShippingLines: z.array(z.looseObject({ id: z.string() })).nullish(),
						Site: z
							.looseObject({
								appProxyPathPrefix: z.string().nullish(),
								currencyCode: z.string().nullish(),
								ianaTimezone: z.string().nullish(),
								id: z.string(),
							})
							.nullish(),
						StorefrontUser: z
							.looseObject({
								createdAt: z.string().nullish(),
								email: z.string().nullish(),
								emailLower: z.string().nullish(),
								firstName: z.string().nullish(),
								id: z.string(),
								lastName: z.string().nullish(),
								phoneNumber: z.string().nullish(),
								platformId: z.string().nullish(),
								redactedAt: z.string().nullish(),
								removedAt: z.json().nullish(),
								siteId: z.string().nullish(),
								smsTransactionalOptIn: z.boolean().nullish(),
								tempSmsTransactionalOptIn: z.boolean().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						Subscription: z
							.looseObject({
								billingPolicyId: z.string().nullish(),
								cancelledAt: z.json().nullish(),
								churnPredictedAt: z.string().nullish(),
								churnScore: z.number().nullish(),
								createdAt: z.string().nullish(),
								currencyCode: z.string().nullish(),
								cyclesCompleted: z.number().nullish(),
								deliveryPolicyId: z.string().nullish(),
								deliveryPrice: z.number().nullish(),
								deliveryPriceOverride: z.json().nullish(),
								id: z.string(),
								isPickup: z.boolean().nullish(),
								lastBillingAttemptAt: z.string().nullish(),
								maxStreakCount: z.number().nullish(),
								migrationIndex: z.json().nullish(),
								nextBillingDate: z.string().nullish(),
								nextRenewalDate: z.string().nullish(),
								note: z.string().nullish(),
								originOrderId: z.string().nullish(),
								platformId: z.string().nullish(),
								prepaidDeliveryPolicyId: z.string().nullish(),
								remainingCyclesUntilRenewal: z.number().nullish(),
								shippingAddressId: z.string().nullish(),
								siteId: z.string().nullish(),
								status: z.string().nullish(),
								statusContext: z.json().nullish(),
								storefrontUserId: z.string().nullish(),
								streakCount: z.number().nullish(),
								streakExpiresAt: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						Tags: z.array(z.looseObject({ id: z.string() })).nullish(),
						appId: z.string().nullish(),
						cancelledAt: z.json().nullish(),
						clientIp: z.string().nullish(),
						createdAt: z.string().nullish(),
						currencyCode: z.string().nullish(),
						deletedAt: z.json().nullish(),
						deliveredAt: z.string().nullish(),
						firstOrderInPrepaidSequence: z.boolean().nullish(),
						fulfillAt: z.string().nullish(),
						fulfillmentOrderCredit: z.number().nullish(),
						id: z.string(),
						name: z.string().nullish(),
						note: z.string().nullish(),
						platformId: z.string().nullish(),
						platformNumber: z.string().nullish(),
						prepaidSubscriptionId: z.string().nullish(),
						processedAt: z.string().nullish(),
						shippingAddressId: z.string().nullish(),
						siteId: z.string().nullish(),
						storefrontUserId: z.string().nullish(),
						subscriptionId: z.json().nullish(),
						taxExempt: z.boolean().nullish(),
						taxesIncluded: z.boolean().nullish(),
						totalPrice: z.number().nullish(),
						totalPricePresentmentAmount: z.number().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query OrderByPk($id: uuid!) {\n  OrderByPk(id: $id) {\n    OrderDiscountApplications {\n      allocationMethod\n      code\n      created_at\n      currencyCode\n      fixedValue\n      id\n      index\n      orderId\n      percentage\n      targetSelection\n      targetType\n      title\n      type\n      updated_at\n    }\n    OrderLineItems {\n      attributionGroupId\n      createdAt\n      currencyCode\n      customAttributes\n      groupId\n      id\n      orderId\n      platformId\n      pricePresentmentAmount\n      pricePresentmentCurrencyCode\n      priceWithoutDiscount\n      productVariantId\n      quantity\n      subscriptionLineId\n      updatedAt\n    }\n    OriginSubscriptions {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    PrepaidSubscription {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    ShippingAddress {\n      address1\n      address2\n      city\n      company\n      country\n      createdAt\n      doorCode\n      firstName\n      id\n      lastName\n      phoneNumber\n      platformId\n      province\n      storefrontUserId\n      updatedAt\n      zip\n    }\n    ShippingLines {\n      createdAt\n      id\n      orderId\n      platformId\n      pricePresentmentAmount\n      pricePresentmentCurrencyCode\n      priceWithoutDiscount\n      title\n      updatedAt\n    }\n    Site {\n      appProxyPathPrefix\n      currencyCode\n      ianaTimezone\n      id\n      qaAuthSettings\n    }\n    StorefrontUser {\n      createdAt\n      email\n      emailLower\n      firstName\n      id\n      lastName\n      phoneNumber\n      platformId\n      redactedAt\n      removedAt\n      shopifyTags\n      siteId\n      smsTransactionalOptIn\n      tempSmsTransactionalOptIn\n      updatedAt\n    }\n    Subscription {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    Tags {\n      createdAt\n      id\n      orderId\n      productId\n      storefrontUserId\n      tagId\n      updatedAt\n    }\n    appId\n    cancelledAt\n    clientIp\n    createdAt\n    currencyCode\n    deletedAt\n    deliveredAt\n    firstOrderInPrepaidSequence\n    fulfillAt\n    fulfillmentOrderCredit\n    id\n    name\n    note\n    platformId\n    platformNumber\n    prepaidSubscriptionId\n    processedAt\n    shippingAddressId\n    siteId\n    storefrontUserId\n    subscriptionId\n    taxExempt\n    taxesIncluded\n    totalPrice\n    totalPricePresentmentAmount\n    updatedAt\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.orderLineItems': operation(
		'Read OrderLineItems in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				OrderLineItems: z.array(
					z.looseObject({
						id: z.string(),
						quantity: z.number().nullish(),
						priceWithoutDiscount: z.number().nullish(),
						subscriptionLineId: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListOrderLineItems($where: OrderLineItem_bool_exp, $orderBy: [OrderLineItem_order_by!], $limit: Int!, $offset: Int) { OrderLineItems(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    quantity\n    priceWithoutDiscount\n    subscriptionLineId\n    ProductVariant {\n      title\n      sku\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.orders': operation(
		'Read Orders in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				Orders: z.array(
					z.looseObject({
						id: z.string(),
						platformId: z.string().nullish(),
						name: z.string().nullish(),
						totalPrice: z.number().nullish(),
						currencyCode: z.string().nullish(),
						processedAt: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListOrders($where: Order_bool_exp, $orderBy: [Order_order_by!], $limit: Int!, $offset: Int) { Orders(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    platformId\n    name\n    totalPrice\n    currencyCode\n    processedAt\n    OrderLineItems {\n      quantity\n      priceWithoutDiscount\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.policies': operation(
		'Read Policies in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				Policies: z.array(
					z.looseObject({
						id: z.string(),
						interval: z.string().nullish(),
						intervalCount: z.number().nullish(),
						minCycles: z.number().nullish(),
						maxCycles: z.number().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListPolicies($where: Policy_bool_exp, $orderBy: [Policy_order_by!], $limit: Int!, $offset: Int) { Policies(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    interval\n    intervalCount\n    minCycles\n    maxCycles\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.policyByPk': operation(
		'Read PolicyByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				PolicyByPk: z
					.looseObject({
						Anchors: z.array(z.looseObject({ id: z.string() })).nullish(),
						SellingPlansByBillingPolicy: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SellingPlansByDeliveryPolicy: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SellingPlansByPrepaidDeliveryPolicy: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SubscriptionsByBillingPolicy: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SubscriptionsByDeliveryPolicy: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SubscriptionsByPrepaidDeliveryPolicy: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						createdAt: z.string().nullish(),
						id: z.string(),
						interval: z.string().nullish(),
						intervalCount: z.number().nullish(),
						isMaxCycleV2: z.boolean().nullish(),
						maxCycles: z.number().nullish(),
						minCycles: z.number().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query PolicyByPk($id: uuid!) {\n  PolicyByPk(id: $id) {\n    Anchors {\n      createdAt\n      cutoffDay\n      day\n      id\n      missedAnchorAllowance\n      month\n      policyId\n      strictness\n      type\n      updatedAt\n    }\n    SellingPlansByBillingPolicy {\n      availableInCustomerPortal\n      availableInDashboard\n      availableOnStorefront\n      availableViaApi\n      billingPolicyId\n      createdAt\n      deliveryPolicyId\n      description\n      id\n      name\n      option\n      platformId\n      position\n      prepaidDeliveryPolicyId\n      productVariantIdToSwapToAfterFirstOrder\n      sellingPlanGroupId\n      siteId\n      updatedAt\n    }\n    SellingPlansByDeliveryPolicy {\n      availableInCustomerPortal\n      availableInDashboard\n      availableOnStorefront\n      availableViaApi\n      billingPolicyId\n      createdAt\n      deliveryPolicyId\n      description\n      id\n      name\n      option\n      platformId\n      position\n      prepaidDeliveryPolicyId\n      productVariantIdToSwapToAfterFirstOrder\n      sellingPlanGroupId\n      siteId\n      updatedAt\n    }\n    SellingPlansByPrepaidDeliveryPolicy {\n      availableInCustomerPortal\n      availableInDashboard\n      availableOnStorefront\n      availableViaApi\n      billingPolicyId\n      createdAt\n      deliveryPolicyId\n      description\n      id\n      name\n      option\n      platformId\n      position\n      prepaidDeliveryPolicyId\n      productVariantIdToSwapToAfterFirstOrder\n      sellingPlanGroupId\n      siteId\n      updatedAt\n    }\n    SubscriptionsByBillingPolicy {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    SubscriptionsByDeliveryPolicy {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    SubscriptionsByPrepaidDeliveryPolicy {\n      billingPolicyId\n      cancelledAt\n      churnPredictedAt\n      churnRiskReasons\n      churnScore\n      createdAt\n      currencyCode\n      customAttributes\n      cyclesCompleted\n      deliveryPolicyId\n      deliveryPrice\n      deliveryPriceOverride\n      id\n      isPickup\n      lastBillingAttemptAt\n      maxStreakCount\n      metadata\n      migrationIndex\n      nextBillingDate\n      nextRenewalDate\n      note\n      originOrderId\n      platformId\n      prepaidDeliveryPolicyId\n      prepaidProductPricesPerDelivery\n      remainingCyclesUntilRenewal\n      shippingAddressId\n      siteId\n      status\n      statusContext\n      storefrontUserId\n      streakCount\n      streakExpiresAt\n      updatedAt\n    }\n    createdAt\n    id\n    interval\n    intervalCount\n    isMaxCycleV2\n    maxCycles\n    minCycles\n    updatedAt\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.pricingPolicies': operation(
		'Read PricingPolicies in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				PricingPolicies: z.array(
					z.looseObject({
						id: z.string(),
						sellingPlanId: z.string().nullish(),
						sellingPlanPricingPolicyAdjustmentType: z.string().nullish(),
						percentageOff: z.number().nullish(),
						fixedPrice: z.number().nullish(),
						afterCycle: z.number().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListPricingPolicies($where: PricingPolicy_bool_exp, $orderBy: [PricingPolicy_order_by!], $limit: Int!, $offset: Int) { PricingPolicies(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    sellingPlanId\n    sellingPlanPricingPolicyAdjustmentType\n    percentageOff\n    fixedPrice\n    afterCycle\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.pricingPolicyByPk': operation(
		'Read PricingPolicyByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				PricingPolicyByPk: z
					.looseObject({
						SellingPlan: z
							.looseObject({
								availableInCustomerPortal: z.boolean().nullish(),
								availableInDashboard: z.boolean().nullish(),
								availableOnStorefront: z.boolean().nullish(),
								availableViaApi: z.boolean().nullish(),
								billingPolicyId: z.string().nullish(),
								createdAt: z.string().nullish(),
								deliveryPolicyId: z.string().nullish(),
								id: z.string(),
								name: z.string().nullish(),
								option: z.string().nullish(),
								platformId: z.string().nullish(),
								position: z.number().nullish(),
								prepaidDeliveryPolicyId: z.string().nullish(),
								productVariantIdToSwapToAfterFirstOrder: z.string().nullish(),
								sellingPlanGroupId: z.string().nullish(),
								siteId: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						afterCycle: z.number().nullish(),
						createdAt: z.string().nullish(),
						fixedPrice: z.number().nullish(),
						id: z.string(),
						percentageOff: z.number().nullish(),
						sellingPlanId: z.string().nullish(),
						sellingPlanPricingPolicyAdjustmentType: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query PricingPolicyByPk($id: uuid!) {\n  PricingPolicyByPk(id: $id) {\n    SellingPlan {\n      availableInCustomerPortal\n      availableInDashboard\n      availableOnStorefront\n      availableViaApi\n      billingPolicyId\n      createdAt\n      deliveryPolicyId\n      description\n      id\n      name\n      option\n      platformId\n      position\n      prepaidDeliveryPolicyId\n      productVariantIdToSwapToAfterFirstOrder\n      sellingPlanGroupId\n      siteId\n      updatedAt\n    }\n    afterCycle\n    createdAt\n    fixedPrice\n    id\n    percentageOff\n    sellingPlanId\n    sellingPlanPricingPolicyAdjustmentType\n    updatedAt\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.productByPk': operation(
		'Read ProductByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				ProductByPk: z
					.looseObject({
						DynamicBox: z.looseObject({ id: z.string() }).nullish(),
						ProductVariants: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						Site: z
							.looseObject({
								appProxyPathPrefix: z.string().nullish(),
								currencyCode: z.string().nullish(),
								ianaTimezone: z.string().nullish(),
								id: z.string(),
							})
							.nullish(),
						Tags: z.array(z.looseObject({ id: z.string() })).nullish(),
						canUpsell: z.boolean().nullish(),
						createdAt: z.string().nullish(),
						deletedAt: z.json().nullish(),
						description: z.string().nullish(),
						hideOn1TimeUpsells: z.boolean().nullish(),
						hideOnEditProductsPage: z.boolean().nullish(),
						id: z.string(),
						imageSrc: z.string().nullish(),
						images: z.json().nullish(),
						isDigitalOverride: z.boolean().nullish(),
						limitOneTimeUpsellQuantity: z.boolean().nullish(),
						metafields: z.json().nullish(),
						oneTimeUpsellPercentageOff: z.number().nullish(),
						platformId: z.string().nullish(),
						shopifyTags: z.json().nullish(),
						siteId: z.string().nullish(),
						slug: z.string().nullish(),
						smsOrder: z.number().nullish(),
						status: z.string().nullish(),
						title: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ProductByPk($id: uuid!) {\n  ProductByPk(id: $id) {\n    DynamicBox {\n      fixedDiscount\n      id\n      percentDiscount\n      sizeInterval\n      sizeRange\n    }\n    ProductVariants {\n      compareAtPrice\n      createdAt\n      deletedAt\n      enableOneTimeUpsell\n      hideOnEditProduct\n      id\n      image\n      marketPrices\n      outOfStockAt\n      platformId\n      position\n      price\n      productId\n      requiresShipping\n      sku\n      title\n      updatedAt\n    }\n    Site {\n      appProxyPathPrefix\n      currencyCode\n      ianaTimezone\n      id\n      qaAuthSettings\n    }\n    Tags {\n      createdAt\n      id\n      orderId\n      productId\n      storefrontUserId\n      tagId\n      updatedAt\n    }\n    canUpsell\n    createdAt\n    deletedAt\n    description\n    hideOn1TimeUpsells\n    hideOnEditProductsPage\n    id\n    imageSrc\n    images\n    isDigitalOverride\n    limitOneTimeUpsellQuantity\n    metafields\n    oneTimeUpsellPercentageOff\n    platformId\n    shopifyTags\n    siteId\n    slug\n    smsOrder\n    status\n    title\n    updatedAt\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.productVariantByPk': operation(
		'Read ProductVariantByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				ProductVariantByPk: z
					.looseObject({
						DynamicBox_SelectableProductVariants: z
							.array(z.looseObject({ deletedAt: z.json() }))
							.nullish(),
						OrderLineItems: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						Product: z
							.looseObject({
								canUpsell: z.boolean().nullish(),
								createdAt: z.string().nullish(),
								deletedAt: z.json().nullish(),
								description: z.string().nullish(),
								hideOn1TimeUpsells: z.boolean().nullish(),
								hideOnEditProductsPage: z.boolean().nullish(),
								id: z.string(),
								imageSrc: z.string().nullish(),
								isDigitalOverride: z.boolean().nullish(),
								limitOneTimeUpsellQuantity: z.boolean().nullish(),
								oneTimeUpsellPercentageOff: z.number().nullish(),
								platformId: z.string().nullish(),
								siteId: z.string().nullish(),
								slug: z.string().nullish(),
								smsOrder: z.number().nullish(),
								status: z.string().nullish(),
								title: z.string().nullish(),
								updatedAt: z.string().nullish(),
							})
							.nullish(),
						ProductVariantsCreditRedemptionConfigs: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SellingPlanGroupResources: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						SubscriptionLines: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						compareAtPrice: z.number().nullish(),
						createdAt: z.string().nullish(),
						deletedAt: z.json().nullish(),
						enableOneTimeUpsell: z.boolean().nullish(),
						hideOnEditProduct: z.boolean().nullish(),
						id: z.string(),
						image: z.string().nullish(),
						marketPrices: z.json().nullish(),
						outOfStockAt: z.json().nullish(),
						platformId: z.string().nullish(),
						position: z.number().nullish(),
						price: z.number().nullish(),
						productId: z.string().nullish(),
						requiresShipping: z.boolean().nullish(),
						sku: z.string().nullish(),
						title: z.string().nullish(),
						updatedAt: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ProductVariantByPk($id: uuid!) {\n  ProductVariantByPk(id: $id) {\n    DynamicBox_SelectableProductVariants {\n      deletedAt\n      dynamicBoxId\n      productVariantId\n    }\n    OrderLineItems {\n      attributionGroupId\n      createdAt\n      currencyCode\n      customAttributes\n      groupId\n      id\n      orderId\n      platformId\n      pricePresentmentAmount\n      pricePresentmentCurrencyCode\n      priceWithoutDiscount\n      productVariantId\n      quantity\n      subscriptionLineId\n      updatedAt\n    }\n    Product {\n      canUpsell\n      createdAt\n      deletedAt\n      description\n      hideOn1TimeUpsells\n      hideOnEditProductsPage\n      id\n      imageSrc\n      images\n      isDigitalOverride\n      limitOneTimeUpsellQuantity\n      metafields\n      oneTimeUpsellPercentageOff\n      platformId\n      shopifyTags\n      siteId\n      slug\n      smsOrder\n      status\n      title\n      updatedAt\n    }\n    ProductVariantsCreditRedemptionConfigs {\n      createdAt\n      credits\n      enabled\n      id\n      productVariantId\n      removedAt\n      tierLevelId\n      updatedAt\n    }\n    SellingPlanGroupResources {\n      createdAt\n      id\n      productVariantId\n      sellingPlanGroupId\n      updatedAt\n    }\n    SubscriptionLines {\n      createdAt\n      customAttributes\n      groupId\n      id\n      isPrepaid\n      ordersRemaining\n      platformId\n      prepaidSubscriptionId\n      priceWithoutDiscount\n      productVariantId\n      quantity\n      reChargeId\n      removedAt\n      sellingPlanId\n      subscriptionId\n      taxable\n      titleOverride\n      updatedAt\n    }\n    compareAtPrice\n    createdAt\n    deletedAt\n    enableOneTimeUpsell\n    hideOnEditProduct\n    id\n    image\n    marketPrices\n    outOfStockAt\n    platformId\n    position\n    price\n    productId\n    requiresShipping\n    sku\n    title\n    updatedAt\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.productVariants': operation(
		'Read ProductVariants in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				ProductVariants: z.array(
					z.looseObject({
						id: z.string(),
						platformId: z.string().nullish(),
						title: z.string().nullish(),
						sku: z.string().nullish(),
						price: z.number().nullish(),
						outOfStockAt: z.json().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListProductVariants($where: ProductVariant_bool_exp, $orderBy: [ProductVariant_order_by!], $limit: Int!, $offset: Int) { ProductVariants(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    platformId\n    title\n    sku\n    price\n    outOfStockAt\n    Product {\n      title\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.products': operation(
		'Read Products in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				Products: z.array(
					z.looseObject({
						id: z.string(),
						platformId: z.string().nullish(),
						title: z.string().nullish(),
						status: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListProducts($where: Product_bool_exp, $orderBy: [Product_order_by!], $limit: Int!, $offset: Int) { Products(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    platformId\n    title\n    status\n    ProductVariants(where: {deletedAt: {_is_null: true}}) {\n      id\n      title\n      sku\n      price\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.siteByPk': operation(
		'Read SiteByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				SiteByPk: z
					.looseObject({
						CancelFlowV3s: z
							.array(z.looseObject({ cancelFlowId: z.string() }))
							.nullish(),
						CreditRewards: z.array(z.looseObject({ id: z.string() })).nullish(),
						Holidays: z.array(z.looseObject({ id: z.string() })).nullish(),
						Notifications: z.array(z.looseObject({ id: z.string() })).nullish(),
						Products: z.array(z.looseObject({ id: z.string() })).nullish(),
						SkioSmsMessagingHistory: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						StorefrontUsers: z
							.array(z.looseObject({ id: z.string() }))
							.nullish(),
						Tags: z.array(z.looseObject({ id: z.string() })).nullish(),
						Theme: z.looseObject({ id: z.string() }).nullish(),
						Theme2: z
							.looseObject({
								accentColor: z.string().nullish(),
								accentTextColor: z.string().nullish(),
								badgeBGColor: z.string().nullish(),
								badgeTextColor: z.string().nullish(),
								buttonBGColor: z.string().nullish(),
								buttonBorderRadius: z.number().nullish(),
								buttonTextColor: z.string().nullish(),
								cardBorderRadius: z.number().nullish(),
								cardBorderWidth: z.number().nullish(),
								carouselSlideSeconds: z.number().nullish(),
								disableHalfSkip: z.boolean().nullish(),
								expandAllButtons: z.boolean().nullish(),
								headingColor: z.string().nullish(),
								headingWeight: z.string().nullish(),
								hideQuantityEditing: z.boolean().nullish(),
								id: z.string(),
								isPreview: z.boolean().nullish(),
								loyaltyGradientEndColor: z.string().nullish(),
								loyaltyGradientStartColor: z.string().nullish(),
								loyaltyIconBgColor: z.string().nullish(),
								loyaltyIconColor: z.string().nullish(),
								neverHideOTUCards: z.boolean().nullish(),
								noSecondaryButtons: z.boolean().nullish(),
								primaryColor: z.string().nullish(),
								qaPrimaryAccentColor: z.string().nullish(),
								qaSecondaryAccentColor: z.string().nullish(),
								radioBorderRadius: z.number().nullish(),
								showTaxAndDuties: z.boolean().nullish(),
								siteId: z.string().nullish(),
								tagBGColor: z.string().nullish(),
								tagBorderRadius: z.number().nullish(),
								tagTextColor: z.string().nullish(),
								textAnchorColor: z.string().nullish(),
								textApplyDiscountCode: z.string().nullish(),
								textCancelNow: z.string().nullish(),
								textColor: z.string().nullish(),
								textEditFrequency: z.string().nullish(),
								textOrderNow: z.string().nullish(),
								textWeight: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						appProxyPathPrefix: z.string().nullish(),
						currencyCode: z.string().nullish(),
						ianaTimezone: z.string().nullish(),
						id: z.string(),
						qaAuthSettings: z.json().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query SiteByPk($id: uuid!) {\n  SiteByPk(id: $id) {\n    CancelFlowV3s {\n      cancelFlowId\n      createdAt\n      edges\n      enabledAt\n      name\n      nodes\n      ranking\n      settings\n      siteId\n      status\n      updatedAt\n      versionNumber\n    }\n    CreditRewards {\n      enabled\n      id\n      removedAt\n      type\n      value\n    }\n    Holidays {\n      id\n    }\n    Notifications {\n      enabledAt\n      id\n    }\n    Products {\n      canUpsell\n      createdAt\n      deletedAt\n      description\n      hideOn1TimeUpsells\n      hideOnEditProductsPage\n      id\n      imageSrc\n      images\n      isDigitalOverride\n      limitOneTimeUpsellQuantity\n      metafields\n      oneTimeUpsellPercentageOff\n      platformId\n      shopifyTags\n      siteId\n      slug\n      smsOrder\n      status\n      title\n      updatedAt\n    }\n    SkioSmsMessagingHistory {\n      createdAt\n      customerMessage\n      id\n      response\n      sessionId\n      siteId\n      storefrontUserId\n      updatedAt\n    }\n    StorefrontUsers {\n      createdAt\n      email\n      emailLower\n      firstName\n      id\n      lastName\n      phoneNumber\n      platformId\n      redactedAt\n      removedAt\n      shopifyTags\n      siteId\n      smsTransactionalOptIn\n      tempSmsTransactionalOptIn\n      updatedAt\n    }\n    Tags {\n      createdAt\n      id\n      name\n      siteId\n      type\n      updatedAt\n    }\n    Theme {\n      id\n    }\n    Theme2 {\n      accentColor\n      accentTextColor\n      badgeBGColor\n      badgeTextColor\n      buttonBGColor\n      buttonBorderRadius\n      buttonTextColor\n      cardBorderRadius\n      cardBorderWidth\n      carouselSlideSeconds\n      disableHalfSkip\n      expandAllButtons\n      headingColor\n      headingWeight\n      hideQuantityEditing\n      id\n      isPreview\n      loyaltyGradientEndColor\n      loyaltyGradientStartColor\n      loyaltyIconBgColor\n      loyaltyIconColor\n      neverHideOTUCards\n      noSecondaryButtons\n      primaryColor\n      qaPrimaryAccentColor\n      qaSecondaryAccentColor\n      radioBorderRadius\n      showTaxAndDuties\n      siteId\n      tagBGColor\n      tagBorderRadius\n      tagTextColor\n      textAnchorColor\n      textApplyDiscountCode\n      textCancelNow\n      textColor\n      textEditFrequency\n      textOrderNow\n      textWeight\n      updated_at\n    }\n    appProxyPathPrefix\n    currencyCode\n    ianaTimezone\n    id\n    qaAuthSettings\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.storefrontUsers': operation(
		'Read StorefrontUsers in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				StorefrontUsers: z.array(
					z.looseObject({
						id: z.string(),
						platformId: z.string().nullish(),
						email: z.string().nullish(),
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListStorefrontUsers($where: StorefrontUser_bool_exp, $orderBy: [StorefrontUser_order_by!], $limit: Int!, $offset: Int) { StorefrontUsers(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    platformId\n    email\n    firstName\n    lastName\n    Subscriptions {\n      id\n      status\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.subscriptionByPk': operation(
		'Read SubscriptionByPk in Skio',
		'read',
		z.strictObject({ id: z.uuid() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				SubscriptionByPk: z
					.looseObject({
						id: z.string(),
						platformId: z.string().nullish(),
						status: z.string().nullish(),
						statusContext: z.json().nullish(),
						nextBillingDate: z.string().nullish(),
						cyclesCompleted: z.number().nullish(),
						deliveryPrice: z.number().nullish(),
						BillingPolicy: z
							.looseObject({
								interval: z.string(),
								intervalCount: z.number().nullish(),
							})
							.nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query GetSubscription($id: uuid!) {\n  SubscriptionByPk(id: $id) {\n    id\n    platformId\n    status\n    statusContext\n    nextBillingDate\n    cyclesCompleted\n    deliveryPrice\n    BillingPolicy {\n      interval\n      intervalCount\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.subscriptionLines': operation(
		'Read SubscriptionLines in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				SubscriptionLines: z.array(
					z.looseObject({
						id: z.string(),
						quantity: z.number().nullish(),
						priceWithoutDiscount: z.number().nullish(),
						isPrepaid: z.boolean().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListSubscriptionLines($where: SubscriptionLine_bool_exp, $orderBy: [SubscriptionLine_order_by!], $limit: Int!, $offset: Int) { SubscriptionLines(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    quantity\n    priceWithoutDiscount\n    isPrepaid\n    ProductVariant {\n      id\n      title\n      sku\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.subscriptions': operation(
		'Read Subscriptions in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				Subscriptions: z.array(
					z.looseObject({
						id: z.string(),
						platformId: z.string().nullish(),
						status: z.string().nullish(),
						nextBillingDate: z.string().nullish(),
						currencyCode: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListSubscriptions($where: Subscription_bool_exp, $orderBy: [Subscription_order_by!], $limit: Int!, $offset: Int) { Subscriptions(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    platformId\n    status\n    nextBillingDate\n    currencyCode\n    StorefrontUser {\n      email\n    }\n    SubscriptionLines(where: {removedAt: {_is_null: true}}) {\n      quantity\n      priceWithoutDiscount\n      ProductVariant {\n        title\n      }\n    }\n  }\n}',
				variables: a,
			},
		}),
	),
	'queries.surpriseDelightSessions': operation(
		'Read SurpriseDelightSessions in Skio',
		'read',
		z.strictObject({
			where: z.record(z.string(), z.json()).optional(),
			orderBy: z.array(z.record(z.string(), z.json())).optional(),
			limit: z.int().min(1).max(1000),
			offset: z.int().min(0).optional(),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				SurpriseDelightSessions: z.array(
					z.looseObject({
						id: z.string(),
						ruleId: z.string().nullish(),
						status: z.string().nullish(),
						group: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'query ListSurpriseDelightSessions($where: SurpriseDelightSession_bool_exp, $orderBy: [SurpriseDelightSession_order_by!], $limit: Int!, $offset: Int) { SurpriseDelightSessions(where: $where, order_by: $orderBy, limit: $limit, offset: $offset) {\n    id\n    ruleId\n    status\n    group\n    created_at\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.addProductVariantToSellingPlanGroup': operation(
		'Run addProductVariantToSellingPlanGroup in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				productVariantId: z.uuid(),
				sellingPlanGroupId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				addProductVariantToSellingPlanGroup: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation addProductVariantToSellingPlanGroup($input: addProductVariantToSellingPlanGroupInput!) {\n  addProductVariantToSellingPlanGroup(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.addSubscriptionLine': operation(
		'Run addSubscriptionLine in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				customAttributes: z.json().optional(),
				price: z.number().optional(),
				quantity: z.int().optional(),
				subscriptionId: z.uuid(),
				upsell: z.boolean().optional(),
				variantId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				addSubscriptionLine: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation addSubscriptionLine($input: AddSubscriptionLineInput!) {\n  addSubscriptionLine(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.addSubscriptionLineBulk': operation(
		'Run addSubscriptionLineBulk in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				items: z.array(
					z.strictObject({
						customAttributes: z.json().optional(),
						price: z.number().optional(),
						quantity: z.int().optional(),
						subscriptionId: z.uuid(),
						upsell: z.boolean().optional(),
						variantId: z.uuid(),
					}),
				),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				addSubscriptionLineBulk: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation addSubscriptionLineBulk($input: AddSubscriptionLineBulkInput!) {\n  addSubscriptionLineBulk(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.applyDiscountCode': operation(
		'Run applyDiscountCode in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({ code: z.string(), subscriptionId: z.uuid() }),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				applyDiscountCode: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation applyDiscountCode($input: ApplyDiscountCodeInput!) {\n  applyDiscountCode(input: $input) {\n    message\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.cancelSubscription': operation(
		'Run cancelSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				cancelSessionId: z.string().optional(),
				invokeSubscriptionCancelJourneys: z.boolean().optional(),
				permanentlyCancel: z.boolean().optional(),
				shouldSendNotif: z.boolean().optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				cancelSubscription: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation cancelSubscription($input: CancelSubscriptionInput!) {\n  cancelSubscription(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.createSubscription': operation(
		'Run createSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				addressId: z.uuid(),
				billingPolicyInfo: z.strictObject({
					interval: z.enum(['DAY', 'MONTH', 'WEEK', 'YEAR']),
					intervalCount: z.int(),
				}),
				customAttributes: z
					.array(
						z.strictObject({ key: z.string(), value: z.string().optional() }),
					)
					.optional(),
				deliveryPriceOverride: z.number().optional(),
				discountCode: z.string().optional(),
				nextBillingDate: z.string().optional(),
				paymentMethodId: z.uuid().optional(),
				prepaidPolicyInfo: z
					.strictObject({
						interval: z.enum(['DAY', 'MONTH', 'WEEK', 'YEAR']),
						intervalCount: z.int(),
					})
					.optional(),
				storefrontUserId: z.uuid(),
				subscriptionLines: z.array(
					z.strictObject({
						price: z.number().optional(),
						quantity: z.int(),
						variantId: z.uuid(),
					}),
				),
				subscriptionType: z.enum(['PREPAID', 'SUBSCRIBE_AND_SAVE']),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				createSubscription: z.looseObject({
					id: z.string(),
					platformId: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation createSubscription($input: CreateSubscriptionInput!) {\n  createSubscription(input: $input) {\n    id\n    platformId\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.pauseSubscription': operation(
		'Run pauseSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				debugCaller: z.string().optional(),
				skipOption: z
					.strictObject({ unit: z.string(), value: z.number() })
					.optional(),
				subscriptionId: z.string(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				pauseSubscription: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation pauseSubscription($input: pauseSubscriptionInput!) {\n  pauseSubscription(input: $input) {\n    message\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.reactivateSubscription': operation(
		'Run reactivateSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				newBillingDate: z.string(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				reactivateSubscription: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation reactivateSubscription($input: ReactivateSubscriptionInput!) {\n  reactivateSubscription(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.removeProductVariantFromSellingPlanGroup': operation(
		'Run removeProductVariantFromSellingPlanGroup in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				productVariantId: z.uuid(),
				sellingPlanGroupId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				removeProductVariantFromSellingPlanGroup: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation removeProductVariantFromSellingPlanGroup($input: removeProductVariantFromSellingPlanGroupInput!) {\n  removeProductVariantFromSellingPlanGroup(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.setCommitmentOffer': operation(
		'Run setCommitmentOffer in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				additionalCycles: z.int(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				setCommitmentOffer: z.looseObject({
					commitmentLength: z.number(),
					commitmentStartCycle: z.number().nullish(),
					minimumCancelCycle: z.number().nullish(),
					subscriptionId: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation setCommitmentOffer($input: SetCommitmentOfferInput!) {\n  setCommitmentOffer(input: $input) {\n    commitmentLength\n    commitmentStartCycle\n    minimumCancelCycle\n    subscriptionId\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.setDeliveryPriceOverride': operation(
		'Run setDeliveryPriceOverride in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				deliveryPrice: z.number().optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				setDeliveryPriceOverride: z.looseObject({ subscriptionId: z.string() }),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation setDeliveryPriceOverride($input: SetDeliveryPriceOverrideInput!) {\n  setDeliveryPriceOverride(input: $input) {\n    subscriptionId\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.shipNow': operation(
		'Run shipNow in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				caller: z.string().optional(),
				subscriptionId: z.string(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				shipNow: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation shipNow($input: ShipNowInput!) {\n  shipNow(input: $input) {\n    message\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.skipSubscription': operation(
		'Run skipSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				debugCaller: z.string().optional(),
				skipOption: z
					.strictObject({ unit: z.string(), value: z.number() })
					.optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				skipSubscription: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation skipSubscription($input: SkipSubscriptionInput!) {\n  skipSubscription(input: $input) {\n    message\n    nextBillingDate\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.subscriptionEditInterval': operation(
		'Run subscriptionEditInterval in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				billingInterval: z.string().optional(),
				billingIntervalCount: z.int().optional(),
				debugCaller: z.string().optional(),
				nextBillingDate: z.string().optional(),
				prepaidDeliveryInterval: z.string().optional(),
				prepaidDeliveryIntervalCount: z.int().optional(),
				quickActionMetadata: z.json().optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				subscriptionEditInterval: z.looseObject({ subscriptionId: z.string() }),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation subscriptionEditInterval($input: SubscriptionEditIntervalInput!) {\n  subscriptionEditInterval(input: $input) {\n    subscriptionId\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.subscriptionUpdatePaymentMethod': operation(
		'Run subscriptionUpdatePaymentMethod in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				paymentMethodPlatformId: z.string().optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				subscriptionUpdatePaymentMethod: z.looseObject({
					subscriptionId: z.string(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation subscriptionUpdatePaymentMethod($input: SubscriptionUpdatePaymentMethodInput!) {\n  subscriptionUpdatePaymentMethod(input: $input) {\n    subscriptionId\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.swapSubscriptionProductVariants': operation(
		'Run swapSubscriptionProductVariants in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				isGiftSwap: z.boolean().optional(),
				newCustomPrice: z.string().optional(),
				newProductVariantId: z.string(),
				oldProductVariantId: z.string(),
				pricingOption: z
					.enum(['CUSTOM', 'NEW_VARIANT_PRICE', 'SAME'])
					.optional(),
				subscriptionId: z.string(),
				subscriptionLinesToSwapFrom: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				swapSubscriptionProductVariants: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation swapSubscriptionProductVariants($input: SwapSubscriptionProductVariantsInput!) {\n  swapSubscriptionProductVariants(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.unpauseSubscription': operation(
		'Run unpauseSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				isTemporaryPause: z.boolean().optional(),
				subscriptionId: z.string(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				unpauseSubscription: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation unpauseSubscription($input: unpauseSubscriptionInput!) {\n  unpauseSubscription(input: $input) {\n    message\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateDynamicBoxSubscription': operation(
		'Run updateDynamicBoxSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				dynamicBox: z.strictObject({
					boxId: z.string(),
					boxIndex: z.string(),
					boxSectionId: z.string().optional(),
				}),
				original: z
					.array(z.strictObject({ quantity: z.int(), variantId: z.string() }))
					.optional(),
				subscriptionId: z.uuid(),
				updated: z.array(
					z.strictObject({ quantity: z.int(), variantId: z.string() }),
				),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateDynamicBoxSubscription: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateDynamicBoxSubscription($input: UpdateDynamicBoxSubscriptionInput!) {\n  updateDynamicBoxSubscription(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateNextBillingDate': operation(
		'Run updateNextBillingDate in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				date: z.string(),
				debugCaller: z.string().optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateNextBillingDate: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateNextBillingDate($input: UpdateNextBillingDateInput!) {\n  updateNextBillingDate(input: $input) {\n    message\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateSiteByPk': operation(
		'Run updateSiteByPk in Skio',
		'destructive',
		z.strictObject({ id: z.uuid(), enabled: z.boolean() }),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateSiteByPk: z.looseObject({ id: z.string() }),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation UpdateSite($id: uuid!, $enabled: Boolean!) {\n  updateSiteByPk(pk_columns: {id: $id}, _set: {useFlycodeDunning: $enabled}) {\n    id\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateSubscription': operation(
		'Run updateSubscription in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				customAttributes: z.json().optional(),
				deliveryPriceOverride: z.number().optional(),
				maxCycles: z.int().optional(),
				minCycles: z.int().optional(),
				nextBillingDate: z.string().optional(),
				subscriptionId: z.uuid(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateSubscription: z
					.looseObject({
						ok: z.boolean(),
						message: z.string().nullish(),
					})
					.nullable(),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateSubscription($input: UpdateSubscriptionInput!) {\n  updateSubscription(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateSubscriptionLine': operation(
		'Run updateSubscriptionLine in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				currentPrice: z.number().optional(),
				customAttributes: z.json().optional(),
				prepaidSubscriptionLineId: z.uuid().optional(),
				productVariantId: z.uuid().optional(),
				quantity: z.int().optional(),
				subscriptionLineId: z.uuid().optional(),
				titleOverride: z.string().optional(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateSubscriptionLine: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateSubscriptionLine($input: UpdateSubscriptionLineInput!) {\n  updateSubscriptionLine(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateSubscriptionLineBulk': operation(
		'Run updateSubscriptionLineBulk in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				items: z.array(
					z.strictObject({
						currentPrice: z.number().optional(),
						customAttributes: z.json().optional(),
						prepaidSubscriptionLineId: z.uuid().optional(),
						productVariantId: z.uuid().optional(),
						quantity: z.int().optional(),
						subscriptionLineId: z.uuid().optional(),
						titleOverride: z.string().optional(),
					}),
				),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateSubscriptionLineBulk: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateSubscriptionLineBulk($input: UpdateSubscriptionLineBulkInput!) {\n  updateSubscriptionLineBulk(input: $input) {\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateSubscriptionNote': operation(
		'Run updateSubscriptionNote in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				note: z.string().optional(),
				subscriptionId: z.string(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateSubscriptionNote: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateSubscriptionNote($input: UpdateSubscriptionNoteInput!) {\n  updateSubscriptionNote(input: $input) {\n    note\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
	'mutations.updateSubscriptionShippingAddress': operation(
		'Run updateSubscriptionShippingAddress in Skio',
		'destructive',
		z.strictObject({
			input: z.strictObject({
				address1: z.string().optional(),
				address2: z.string().optional(),
				city: z.string().optional(),
				company: z.string().optional(),
				country: z.string().optional(),
				doorCode: z.string().optional(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				phone: z.string().optional(),
				province: z.string().optional(),
				subscriptionId: z.string(),
				zip: z.string().optional(),
			}),
		}),
		z.looseObject({
			errors: z.never().optional(),
			data: z.looseObject({
				updateSubscriptionShippingAddress: z.looseObject({
					ok: z.boolean(),
					message: z.string().nullish(),
				}),
			}),
		}),
		(a) => ({
			path: '/v1/graphql',
			method: 'POST',
			body: {
				query:
					'mutation updateSubscriptionShippingAddress($input: UpdateSubscriptionShippingAddressInput!) {\n  updateSubscriptionShippingAddress(input: $input) {\n    message\n    ok\n  }\n}',
				variables: a,
			},
		}),
	),
};
export const skioEndpoints = {
	exports: {
		products: operations['exports.products'].endpoint,
		orders: operations['exports.orders'].endpoint,
		storefrontUsers: operations['exports.storefrontUsers'].endpoint,
		subscriptions: operations['exports.subscriptions'].endpoint,
	},
	queries: {
		addressByPk: operations['queries.addressByPk'].endpoint,
		addresses: operations['queries.addresses'].endpoint,
		discountByPk: operations['queries.discountByPk'].endpoint,
		getCustomerCreditBalance:
			operations['queries.getCustomerCreditBalance'].endpoint,
		getDailyRevenueMetrics:
			operations['queries.getDailyRevenueMetrics'].endpoint,
		orderByPk: operations['queries.orderByPk'].endpoint,
		orderLineItems: operations['queries.orderLineItems'].endpoint,
		orders: operations['queries.orders'].endpoint,
		policies: operations['queries.policies'].endpoint,
		policyByPk: operations['queries.policyByPk'].endpoint,
		pricingPolicies: operations['queries.pricingPolicies'].endpoint,
		pricingPolicyByPk: operations['queries.pricingPolicyByPk'].endpoint,
		productByPk: operations['queries.productByPk'].endpoint,
		productVariantByPk: operations['queries.productVariantByPk'].endpoint,
		productVariants: operations['queries.productVariants'].endpoint,
		products: operations['queries.products'].endpoint,
		siteByPk: operations['queries.siteByPk'].endpoint,
		storefrontUsers: operations['queries.storefrontUsers'].endpoint,
		subscriptionByPk: operations['queries.subscriptionByPk'].endpoint,
		subscriptionLines: operations['queries.subscriptionLines'].endpoint,
		subscriptions: operations['queries.subscriptions'].endpoint,
		surpriseDelightSessions:
			operations['queries.surpriseDelightSessions'].endpoint,
	},
	mutations: {
		addProductVariantToSellingPlanGroup:
			operations['mutations.addProductVariantToSellingPlanGroup'].endpoint,
		addSubscriptionLine: operations['mutations.addSubscriptionLine'].endpoint,
		addSubscriptionLineBulk:
			operations['mutations.addSubscriptionLineBulk'].endpoint,
		applyDiscountCode: operations['mutations.applyDiscountCode'].endpoint,
		cancelSubscription: operations['mutations.cancelSubscription'].endpoint,
		createSubscription: operations['mutations.createSubscription'].endpoint,
		pauseSubscription: operations['mutations.pauseSubscription'].endpoint,
		reactivateSubscription:
			operations['mutations.reactivateSubscription'].endpoint,
		removeProductVariantFromSellingPlanGroup:
			operations['mutations.removeProductVariantFromSellingPlanGroup'].endpoint,
		setCommitmentOffer: operations['mutations.setCommitmentOffer'].endpoint,
		setDeliveryPriceOverride:
			operations['mutations.setDeliveryPriceOverride'].endpoint,
		shipNow: operations['mutations.shipNow'].endpoint,
		skipSubscription: operations['mutations.skipSubscription'].endpoint,
		subscriptionEditInterval:
			operations['mutations.subscriptionEditInterval'].endpoint,
		subscriptionUpdatePaymentMethod:
			operations['mutations.subscriptionUpdatePaymentMethod'].endpoint,
		swapSubscriptionProductVariants:
			operations['mutations.swapSubscriptionProductVariants'].endpoint,
		unpauseSubscription: operations['mutations.unpauseSubscription'].endpoint,
		updateDynamicBoxSubscription:
			operations['mutations.updateDynamicBoxSubscription'].endpoint,
		updateNextBillingDate:
			operations['mutations.updateNextBillingDate'].endpoint,
		updateSiteByPk: operations['mutations.updateSiteByPk'].endpoint,
		updateSubscription: operations['mutations.updateSubscription'].endpoint,
		updateSubscriptionLine:
			operations['mutations.updateSubscriptionLine'].endpoint,
		updateSubscriptionLineBulk:
			operations['mutations.updateSubscriptionLineBulk'].endpoint,
		updateSubscriptionNote:
			operations['mutations.updateSubscriptionNote'].endpoint,
		updateSubscriptionShippingAddress:
			operations['mutations.updateSubscriptionShippingAddress'].endpoint,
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
export const skioEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const skioEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const skioEndpointInputSchemas = selectOperations(({ input }) => input);
export const skioEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
