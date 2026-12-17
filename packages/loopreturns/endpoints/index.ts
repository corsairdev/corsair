import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { LoopReturnsContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		LoopReturnsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid LoopReturns input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected LoopReturns response. ' +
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
	'returns.getDetailedReturnsList': operation(
		'Detailed Returns List',
		'read',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			filter: z.enum(['created_at', 'updated_at']).optional(),
			state: z
				.enum(['open', 'closed', 'cancelled', 'expired', 'review'])
				.optional(),
			paginate: z.boolean().optional(),
			pageSize: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.array(
			z
				.looseObject({
					id: z.string(),
					state: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					edited_at: z.string().nullish(),
					total: z.string().nullish(),
					outcome: z.string().nullish(),
					order_id: z.string().nullish(),
					order_name: z.string().nullish(),
					provider_order_id: z.string().nullish(),
					order_number: z.string().nullish(),
					provider_order_number: z.string().nullish(),
					customer: z.string().nullish(),
					origin_country: z.string().nullish(),
					origin_country_code: z.string().nullish(),
					multi_currency: z.json().nullish(),
					currency: z.string().nullish(),
					return_product_total: z.string().nullish(),
					return_discount_total: z.string().nullish(),
					return_tax_total: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/2026-10/warehouse/return/list`,
			query: {
				from: a['from'],
				to: a['to'],
				filter: a['filter'],
				state: a['state'],
				paginate: a['paginate'],
				pageSize: a['pageSize'],
				cursor: a['cursor'],
			},
		}),
	),
	'bulkOperations.getBulkOperation': operation(
		'Get Bulk Operation',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			bulk_operation: z
				.looseObject({
					id: z.int(),
					status: z.string().nullish(),
					pending_count: z.int().nullish(),
					failed_count: z.int().nullish(),
					success_count: z.int().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/bulk-operations/${encodeURIComponent(a['id'])}`,
		}),
	),
	'bulkOperations.listBulkOperationJobs': operation(
		'List Bulk Operation Jobs',
		'read',
		z.strictObject({
			id: segment,
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			bulk_operation_jobs: z.array(
				z
					.looseObject({
						id: z.int(),
						type: z.string().nullish(),
						status: z.string().nullish(),
						row_number: z.int().nullish(),
						result: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/bulk-operations/${encodeURIComponent(a['id'])}/jobs`,
			query: {
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'bulkOperations.listBulkOperations': operation(
		'List Bulk Operations',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			bulk_operations: z.array(
				z
					.looseObject({
						id: z.int(),
						status: z.string().nullish(),
						pending_count: z.int().nullish(),
						failed_count: z.int().nullish(),
						success_count: z.int().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/bulk-operations`,
			query: {
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'carts.createCart': operation(
		'Create Cart',
		'write',
		z.strictObject({
			body: z.strictObject({
				cart: z.array(
					z.union([z.int(), z.strictObject({ variant_id: z.int() })]),
				),
				shopify: z.string().optional(),
			}),
		}),
		z.looseObject({
			token: z.string(),
			data: z
				.looseObject({ shopify: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/api/2026-10/cart`, method: 'POST', body: a.body }),
	),
	'carts.getCart': operation(
		'Get Cart',
		'read',
		z.strictObject({ cid: segment }),
		z.looseObject({ cart: z.array(z.json()) }),
		(a) => ({ path: `/api/2026-10/cart/${encodeURIComponent(a['cid'])}` }),
	),
	'carts.updateCart': operation(
		'Update Cart',
		'write',
		z.strictObject({
			cid: segment,
			body: z.strictObject({
				cart: z.array(
					z.union([z.int(), z.strictObject({ variant_id: z.int() })]),
				),
			}),
		}),
		z.looseObject({
			updated: z.boolean(),
			data: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/cart/${encodeURIComponent(a['cid'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'checkoutPlus.analyzeCart': operation(
		'Analyze Cart',
		'read',
		z.strictObject({
			body: z.strictObject({
				platform: z.string(),
				region: z.union([
					z.string(),
					z.strictObject({
						country: z.string(),
						subdivision: z.string().optional(),
					}),
				]),
				experimentationConsent: z.boolean().optional(),
				debug: z.boolean().optional(),
				sessionId: z.string().optional(),
				cartId: z.string().optional(),
				cart: z.strictObject({
					id: z.string().optional(),
					token: z.string().optional(),
					lines: z.array(
						z.strictObject({
							id: z.string(),
							variantId: z.string().optional(),
							productId: z.string(),
							quantity: z.int(),
							unitPrice: z
								.strictObject({ amount: z.int(), currencyCode: z.string() })
								.optional(),
							totalPrice: z.strictObject({
								amount: z.int(),
								currencyCode: z.string(),
							}),
							originalTotalPrice: z.strictObject({
								amount: z.int(),
								currencyCode: z.string(),
							}),
							title: z.string(),
							variantTitle: z.string().optional(),
							handle: z.string().optional(),
							vendor: z.string().optional(),
							productType: z.string().optional(),
							tags: z.array(z.string()).optional(),
							sku: z.string().optional(),
							discounts: z
								.array(
									z.strictObject({
										id: z.json().optional(),
										title: z.json().optional(),
										amount: z.json(),
										type: z.json().optional(),
										code: z.json().optional(),
									}),
								)
								.optional(),
							taxLines: z
								.array(
									z.strictObject({
										title: z.json().optional(),
										amount: z.json(),
										rate: z.json().optional(),
										jurisdiction: z.json().optional(),
									}),
								)
								.optional(),
							attributes: z.record(z.string(), z.json()).optional(),
							requiresShipping: z.boolean().optional(),
							taxable: z.boolean().optional(),
							giftCard: z.boolean().optional(),
						}),
					),
					itemCount: z.int(),
					subtotalAmount: z.int(),
					totalDiscountAmount: z.int(),
					discountedSubtotalAmount: z.int(),
					totalTaxAmount: z.int(),
					totalAmount: z.int(),
					shippingAmount: z.int().optional(),
					currencyCode: z.string(),
					baseCurrencyCode: z.string().optional(),
					exchangeRate: z.number().optional(),
					discounts: z
						.array(
							z.strictObject({
								id: z.string().optional(),
								title: z.string().optional(),
								amount: z.int(),
								type: z
									.enum(['percentage', 'fixed_amount', 'shipping', 'other'])
									.optional(),
								code: z.string().optional(),
							}),
						)
						.optional(),
					taxLines: z
						.array(
							z.strictObject({
								title: z.string().optional(),
								amount: z.int(),
								rate: z.number().optional(),
								jurisdiction: z.string().optional(),
							}),
						)
						.optional(),
					taxIncluded: z.boolean().optional(),
					attributes: z.record(z.string(), z.json()).optional(),
					createdAt: z.string().optional(),
					updatedAt: z.string().optional(),
				}),
				customer: z
					.strictObject({
						id: z.string().optional(),
						isB2B: z.boolean().optional(),
						tags: z.array(z.string()).optional(),
						locale: z.string().optional(),
						orderCount: z.int().optional(),
						totalSpent: z
							.strictObject({ amount: z.int(), currencyCode: z.string() })
							.optional(),
						acceptsMarketing: z.boolean().optional(),
						createdAt: z.string().optional(),
						attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				deliveryGroups: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							deliveryMethod: z.string(),
							selectedDeliveryOption: z
								.strictObject({
									handle: z.string().optional(),
									title: z.string().optional(),
								})
								.optional(),
							targetedCartLineIds: z.array(z.string()).optional(),
							destinationCountry: z.string().optional(),
							destinationRegion: z.string().optional(),
							isDeliveryRequired: z.boolean().optional(),
							groupType: z.string().optional(),
							estimatedCost: z
								.strictObject({ amount: z.int(), currencyCode: z.string() })
								.optional(),
						}),
					)
					.optional(),
				offerOrigin: z.string().optional(),
				mountTarget: z.string().optional(),
				cartExperience: z.string().optional(),
			}),
		}),
		z.looseObject({
			sessionId: z.string(),
			eligible: z.boolean(),
			reason: z.string(),
			mode: z.array(z.string()).nullish(),
			chargeInstructions: z.json(),
			cartAttributes: z.json().nullish(),
			metadata: z
				.looseObject({
					pricingSubtotalUsed: z.int(),
					conversionRate: z.number().nullish(),
					experimentCohort: z.json().nullish(),
					sessionCreated: z.boolean().nullish(),
					analysisCount: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			debug: z
				.looseObject({ totalProcessingTimeMs: z.number() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({ path: `/storefront/v1/analyze`, method: 'POST', body: a.body }),
	),
	'collections.attachProductToCollection': operation(
		'Add Product to Collection',
		'write',
		z.strictObject({ id: segment, productId: segment }),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/${encodeURIComponent(a['id'])}/products/${encodeURIComponent(a['productId'])}`,
			method: 'POST',
		}),
	),
	'collections.attachProductToCollectionByExternalId': operation(
		'Add Product to Collection by External ID',
		'write',
		z.strictObject({
			collectionExternalId: segment,
			productExternalId: segment,
		}),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/external/${encodeURIComponent(a['collectionExternalId'])}/products/external/${encodeURIComponent(a['productExternalId'])}`,
			method: 'POST',
		}),
	),
	'collections.createCollection': operation(
		'Create Collection',
		'write',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				name: z.string(),
				products: z
					.array(
						z.union([
							z.int(),
							z.strictObject({
								id: z.int().optional(),
								global_id: z.int().optional(),
								external_id: z.string().optional(),
							}),
						]),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/collections`, method: 'POST', body: a.body }),
	),
	'collections.getCollection': operation(
		'Get Collection',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/${encodeURIComponent(a['id'])}`,
		}),
	),
	'collections.getCollectionByExternalId': operation(
		'Get Collection by External ID',
		'read',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/external/${encodeURIComponent(a['externalId'])}`,
		}),
	),
	'collections.listCollections': operation(
		'List Collections',
		'read',
		z.strictObject({
			external_id: z.string().optional(),
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			collections: z.array(
				z
					.looseObject({
						id: z.int(),
						external_id: z.string().nullish(),
						sales_channel: z.string().nullish(),
						name: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/collections`,
			query: {
				external_id: a['external_id'],
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'collections.patchCollection': operation(
		'Update Collection',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				name: z.string(),
				products: z
					.array(
						z.union([
							z.int(),
							z.strictObject({
								id: z.int().optional(),
								global_id: z.int().optional(),
								external_id: z.string().optional(),
							}),
						]),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'customers.createCustomer': operation(
		'Create Customer',
		'write',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				tags: z
					.array(z.union([z.string(), z.strictObject({ name: z.string() })]))
					.optional(),
			}),
		}),
		z.looseObject({
			customer: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/customers`, method: 'POST', body: a.body }),
	),
	'customers.getCustomer': operation(
		'Get Customer',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			customer: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/customers/${encodeURIComponent(a['id'])}` }),
	),
	'customers.getCustomerByExternalId': operation(
		'Get Customer by External ID',
		'read',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			customer: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/customers/external/${encodeURIComponent(a['externalId'])}`,
		}),
	),
	'customers.listCustomers': operation(
		'List Customers',
		'read',
		z.strictObject({
			external_id: z.string().optional(),
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			customers: z.array(
				z
					.looseObject({
						id: z.int(),
						external_id: z.string().nullish(),
						sales_channel: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						email: z.string().nullish(),
						phone: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/customers`,
			query: {
				external_id: a['external_id'],
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'customers.patchCustomer': operation(
		'Update Customer',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				tags: z
					.array(z.union([z.string(), z.strictObject({ name: z.string() })]))
					.optional(),
			}),
		}),
		z.looseObject({
			customer: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/customers/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'destinations.createDestination': operation(
		'Create Destination',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				type: z.enum(['warehouse', 'donate']),
				enabled: z.boolean().optional(),
				address: z.strictObject({
					name: z.string().optional(),
					company: z.string().optional(),
					address1: z.string(),
					address2: z.string().optional(),
					city: z.string(),
					state: z.string().optional(),
					zip: z.string().optional(),
					country: z.string(),
					country_code: z.string(),
					phone: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			provider_location_id: z.int().nullish(),
			address: z
				.looseObject({
					name: z.string(),
					company: z.string().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/destinations`,
			method: 'POST',
			body: a.body,
		}),
	),
	'destinations.getAllDestinations': operation(
		'Get All Destinations',
		'read',
		z.strictObject({}),
		z.looseObject({
			destinations: z.array(
				z
					.looseObject({
						id: z.int(),
						type: z.string().nullish(),
						name: z.string().nullish(),
						enabled: z.boolean().nullish(),
						provider_location_id: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/api/2026-10/destinations` }),
	),
	'destinations.getDestination': operation(
		'Get Destination Details',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			provider_location_id: z.int().nullish(),
			address: z
				.looseObject({
					name: z.string(),
					company: z.string().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/destinations/${encodeURIComponent(a['id'])}`,
		}),
	),
	'draftReturns.getDraftReturn': operation(
		'Get Draft Return',
		'read',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}`,
		}),
	),
	'draftReturns.getDraftReturnOrderItems': operation(
		'List Order Line Items',
		'read',
		z.strictObject({
			draft_return_id: segment,
			page: z.int().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			_links: z.looseObject({}).refine((v) => Object.keys(v).length > 0),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/order/items`,
			query: { page: a['page'], limit: a['limit'] },
		}),
	),
	'draftReturns.getDraftReturnTotals': operation(
		'Get Draft Return Totals',
		'read',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			_links: z.looseObject({}).refine((v) => Object.keys(v).length > 0),
			data: z
				.looseObject({
					is_difference_covered: z.boolean(),
					qualifies_for_return_coverage: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/totals`,
		}),
	),
	'draftReturns.listDraftReturns': operation(
		'List Draft Returns',
		'read',
		z.strictObject({}),
		z.looseObject({
			_links: z.looseObject({}).refine((v) => Object.keys(v).length > 0),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			_templates: z.json().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({ path: `/api/2026-10/draft-returns` }),
	),
	'happyReturnsShipmentItems.getShipment': operation(
		'Get Shipment Information',
		'read',
		z.strictObject({ happy_returns_shipment_id: segment }),
		z.looseObject({
			loop_shipment_id: z.int(),
			happy_returns_shipment_id: z.string().nullish(),
			line_item_count: z.int().nullish(),
			return_count: z.int().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/happy-returns/shipments/${encodeURIComponent(a['happy_returns_shipment_id'])}`,
		}),
	),
	'happyReturnsShipmentItems.getShipmentItems': operation(
		'Get Shipment Items',
		'read',
		z.strictObject({ id: segment, page: z.int().optional() }),
		z.looseObject({
			current_page: z.int(),
			data: z
				.array(
					z
						.looseObject({
							carrier: z.string(),
							happy_returns_rma_id: z.string().nullish(),
							happy_returns_shipment_id: z.string().nullish(),
							item_title: z.string().nullish(),
							order_name: z.string().nullish(),
							po_number: z.string().nullish(),
							return_id: z.int().nullish(),
							shipment_id: z.int().nullish(),
							shipping_box_barcode: z.string().nullish(),
							sku: z.string().nullish(),
							tracking_number: z.string().nullish(),
							variant_title: z.string().nullish(),
							created_at: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			first_page_url: z.string().nullish(),
			from: z.int().nullish(),
			last_page: z.int().nullish(),
			last_page_url: z.string().nullish(),
			next_page_url: z.string().nullish(),
			path: z.string().nullish(),
			per_page: z.int().nullish(),
			prev_page_url: z.string().nullish(),
			to: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/happy-returns/shipments/${encodeURIComponent(a['id'])}/items`,
			query: { page: a['page'] },
		}),
	),
	'happyReturnsShipmentItems.getShipments': operation(
		'Get Shipments',
		'read',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			page: z.int().optional(),
		}),
		z.looseObject({
			current_page: z.int(),
			data: z
				.array(
					z
						.looseObject({
							loop_shipment_id: z.int(),
							happy_returns_shipment_id: z.string().nullish(),
							line_item_count: z.int().nullish(),
							return_count: z.int().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			first_page_url: z.string().nullish(),
			from: z.int().nullish(),
			last_page: z.int().nullish(),
			last_page_url: z.string().nullish(),
			next_page_url: z.string().nullish(),
			path: z.string().nullish(),
			per_page: z.int().nullish(),
			prev_page_url: z.string().nullish(),
			to: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/happy-returns/shipments`,
			query: { from: a['from'], to: a['to'], page: a['page'] },
		}),
	),
	'inventories.getInventory': operation(
		'Get Inventory',
		'read',
		z.strictObject({ productVariantId: segment, locationId: segment }),
		z.looseObject({
			inventory: z
				.looseObject({
					available_count: z.int(),
					product_variant: z.json().nullish(),
					location: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/${encodeURIComponent(a['productVariantId'])}/${encodeURIComponent(a['locationId'])}`,
		}),
	),
	'inventories.getInventoryByExternalIds': operation(
		'Get Inventory by External IDs',
		'read',
		z.strictObject({ variantExternalId: segment, locationExternalId: segment }),
		z.looseObject({
			inventory: z
				.looseObject({
					available_count: z.int(),
					product_variant: z.json().nullish(),
					location: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/external/${encodeURIComponent(a['variantExternalId'])}/${encodeURIComponent(a['locationExternalId'])}`,
		}),
	),
	'inventories.listInventories': operation(
		'List Inventories',
		'read',
		z.strictObject({
			location_id: z.int().optional(),
			product_variant_id: z.int().optional(),
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			inventories: z.array(
				z
					.looseObject({
						available_count: z.int(),
						product_variant: z.json().nullish(),
						location: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/inventories`,
			query: {
				location_id: a['location_id'],
				product_variant_id: a['product_variant_id'],
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'inventories.upsertInventoryViaPatch': operation(
		'Upsert Inventory',
		'write',
		z.strictObject({
			productVariantId: segment,
			locationId: segment,
			body: z.strictObject({ available_count: z.int() }),
		}),
		z.looseObject({
			inventory: z
				.looseObject({
					available_count: z.int(),
					product_variant: z.json().nullish(),
					location: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/${encodeURIComponent(a['productVariantId'])}/${encodeURIComponent(a['locationId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'inventories.upsertInventoryViaPost': operation(
		'Upsert Inventory',
		'write',
		z.strictObject({
			productVariantId: segment,
			locationId: segment,
			body: z.strictObject({ available_count: z.int() }),
		}),
		z.looseObject({
			inventory: z
				.looseObject({
					available_count: z.int(),
					product_variant: z.json().nullish(),
					location: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/${encodeURIComponent(a['productVariantId'])}/${encodeURIComponent(a['locationId'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'labels.getLabelRequest': operation(
		'Get Label Request',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string(),
			addresses: z.looseObject({}).refine((v) => Object.keys(v).length > 0),
			parcel: z
				.looseObject({
					height: z.number(),
					length: z.number().nullish(),
					width: z.number().nullish(),
					weight: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
			products: z.array(
				z
					.looseObject({
						name: z.string(),
						country_of_origin: z.string().nullish(),
						hs_code: z.string().nullish(),
						sku: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			errors: z.array(
				z
					.looseObject({
						reason: z.string(),
						message: z.string().nullish(),
						created_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			return_id: z.int(),
			shop_id: z.int(),
			status: z.string(),
			created_at: z.string(),
		}),
		(a) => ({
			path: `/api/2026-10/label-requests/${encodeURIComponent(a['id'])}`,
		}),
	),
	'labels.listLabelRequests': operation(
		'List Label Requests',
		'read',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			return_id: z.int().optional(),
			status: z.enum(['issued', 'cancelled', 'fulfilled']).optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.string(),
						return_id: z.int().nullish(),
						shop_id: z.int().nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/api/2026-10/label-requests`,
			query: {
				from: a['from'],
				to: a['to'],
				return_id: a['return_id'],
				status: a['status'],
				limit: a['limit'],
				offset: a['offset'],
			},
		}),
	),
	'listings.createAllowlistItem': operation(
		'Create Allowlist Item',
		'write',
		z.strictObject({
			body: z.strictObject({
				value: z.string(),
				type: z.enum(['order', 'email']),
			}),
		}),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/allowlists`, method: 'POST', body: a.body }),
	),
	'listings.createBlocklistItem': operation(
		'Create Blocklist Item',
		'write',
		z.strictObject({
			body: z.strictObject({
				value: z.string(),
				type: z.enum(['order', 'email', 'product', 'product_tag']),
				secondary_value: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			secondary_value: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/blocklists`, method: 'POST', body: a.body }),
	),
	'listings.getAllowlistItem': operation(
		'Get Allowlist Item',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/allowlists/${encodeURIComponent(a['id'])}` }),
	),
	'listings.getBlocklistItem': operation(
		'Get Blocklist Item',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			secondary_value: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/blocklists/${encodeURIComponent(a['id'])}` }),
	),
	'listings.listAllowlistItems': operation(
		'List Allowlist Items',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						type: z.string().nullish(),
						value: z.string().nullish(),
						created_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			links: z
				.array(
					z
						.looseObject({
							url: z.string(),
							label: z.string().nullish(),
							active: z.boolean().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			next_page_url: z.string().nullish(),
			current_page: z.int().nullish(),
			from: z.string().nullish(),
			first_page_url: z.string().nullish(),
			last_page: z.string().nullish(),
			last_page_url: z.string().nullish(),
			path: z.string().nullish(),
			per_page: z.int().nullish(),
			prev_page_url: z.string().nullish(),
			to: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/allowlists` }),
	),
	'listings.listBlocklistItems': operation(
		'List Blocklist Items',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						type: z.string().nullish(),
						value: z.string().nullish(),
						secondary_value: z.string().nullish(),
						created_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			links: z
				.array(
					z
						.looseObject({
							url: z.string(),
							label: z.string().nullish(),
							active: z.boolean().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			next_page_url: z.string().nullish(),
			current_page: z.int().nullish(),
			from: z.string().nullish(),
			first_page_url: z.string().nullish(),
			last_page: z.string().nullish(),
			last_page_url: z.string().nullish(),
			path: z.string().nullish(),
			per_page: z.int().nullish(),
			prev_page_url: z.string().nullish(),
			to: z.int().nullish(),
			total: z.int().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/blocklists` }),
	),
	'locations.createLocation': operation(
		'Create Location',
		'write',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				name: z.string(),
				status: z.enum(['active', 'inactive']),
				address: z.strictObject({
					name: z.string().optional(),
					company: z.string().optional(),
					address1: z.string(),
					address2: z.string().optional(),
					city: z.string(),
					region: z.string().optional(),
					postal_code: z.string().optional(),
					country_code: z.string(),
				}),
			}),
		}),
		z.looseObject({
			location: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/locations`, method: 'POST', body: a.body }),
	),
	'locations.getLocation': operation(
		'Get Location',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			location: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/locations/${encodeURIComponent(a['id'])}` }),
	),
	'locations.getLocationByExternalId': operation(
		'Get Location by External ID',
		'read',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			location: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/locations/external/${encodeURIComponent(a['externalId'])}`,
		}),
	),
	'locations.listLocations': operation(
		'List Locations',
		'read',
		z.strictObject({
			external_id: z.string().optional(),
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			locations: z.array(
				z
					.looseObject({
						id: z.int(),
						external_id: z.string().nullish(),
						sales_channel: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/locations`,
			query: {
				external_id: a['external_id'],
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'locations.patchLocation': operation(
		'Update Location',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				name: z.string(),
				status: z.enum(['active', 'inactive']),
				address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			location: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/locations/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'orders.getOrder': operation(
		'Get Order',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			order: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					name: z.string().nullish(),
					secondary_identifier: z.string().nullish(),
					source: z.string().nullish(),
					sales_channel: z.string().nullish(),
					status: z.string().nullish(),
					taxes_included: z.boolean().nullish(),
					created_at: z.json().nullish(),
					updated_at: z.json().nullish(),
					financial_status: z.string().nullish(),
					cancel_reason: z.string().nullish(),
					processed_at: z.json().nullish(),
					browser_ip: z.json().nullish(),
					client_details_user_agent: z.string().nullish(),
					total_tip_received: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/orders/${encodeURIComponent(a['id'])}` }),
	),
	'orders.getOrderByExternalId': operation(
		'Get Order by External ID',
		'read',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			order: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					name: z.string().nullish(),
					secondary_identifier: z.string().nullish(),
					source: z.string().nullish(),
					sales_channel: z.string().nullish(),
					status: z.string().nullish(),
					taxes_included: z.boolean().nullish(),
					created_at: z.json().nullish(),
					updated_at: z.json().nullish(),
					financial_status: z.string().nullish(),
					cancel_reason: z.string().nullish(),
					processed_at: z.json().nullish(),
					browser_ip: z.json().nullish(),
					client_details_user_agent: z.string().nullish(),
					total_tip_received: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/orders/external/${encodeURIComponent(a['externalId'])}`,
		}),
	),
	'orders.listOrders': operation(
		'List Orders',
		'read',
		z.strictObject({
			sort_order: z.enum(['asc', 'desc']).optional(),
			limit: z.int().optional(),
			cursor: z.string().optional(),
			external_id: z.string().optional(),
		}),
		z.looseObject({
			orders: z.array(
				z
					.looseObject({
						id: z.int(),
						external_id: z.string().nullish(),
						name: z.string().nullish(),
						secondary_identifier: z.string().nullish(),
						source: z.string().nullish(),
						sales_channel: z.string().nullish(),
						status: z.string().nullish(),
						taxes_included: z.boolean().nullish(),
						created_at: z.json().nullish(),
						updated_at: z.json().nullish(),
						financial_status: z.string().nullish(),
						cancel_reason: z.string().nullish(),
						processed_at: z.json().nullish(),
						browser_ip: z.json().nullish(),
						client_details_user_agent: z.string().nullish(),
						total_tip_received: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/orders`,
			query: {
				sort_order: a['sort_order'],
				limit: a['limit'],
				cursor: a['cursor'],
				external_id: a['external_id'],
			},
		}),
	),
	'outgoingWebhooks.getSampleWebhook': operation(
		'Get Sample Webhook',
		'read',
		z.strictObject({
			topic: z.enum([
				'return',
				'return.processing',
				'label',
				'restock',
				'label.request',
				'giftcard',
				'happy.returns.shipment',
				'ship-by-loop.shipment',
			]),
			trigger: z.enum([
				'return.created',
				'return.updated',
				'return.closed',
				'return.processing.failed',
				'label.created',
				'label.updated',
				'restock.requested',
				'label.request.issued',
				'label.request.cancelled',
				'giftcard.requested',
				'shipment.processed',
				'ship-by-loop.services.requested',
				'ship-by-loop.purchase.requested',
				'ship-by-loop.cancellation.requested',
			]),
			is_zapier: z.boolean().optional(),
		}),
		z.looseObject({ topic: z.string(), trigger: z.string() }),
		(a) => ({
			path: `/api/2026-10/webhooks/sample`,
			query: {
				topic: a['topic'],
				trigger: a['trigger'],
				is_zapier: a['is_zapier'],
			},
		}),
	),
	'outgoingWebhooks.getWebhooks': operation(
		'Get Webhooks',
		'read',
		z.strictObject({}),
		z.looseObject({
			webhooks: z.array(
				z
					.looseObject({
						id: z.int(),
						shop_id: z.int().nullish(),
						topic: z.string().nullish(),
						trigger: z.string().nullish(),
						url: z.string().nullish(),
						status: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/api/2026-10/webhooks` }),
	),
	'products.createProduct': operation(
		'Create Product',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				source: z.string().optional(),
				external_id: z.string().optional(),
				sales_channel: z.string(),
				sku: z.string().optional(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				description: z.string().optional(),
				type: z.string().optional(),
				vendor: z.string().optional(),
				price: z
					.strictObject({ amount: z.int(), currency_code: z.string() })
					.optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				options: z
					.array(
						z.strictObject({
							position: z.int(),
							values: z.array(z.string()),
							name: z.string(),
						}),
					)
					.optional(),
				images: z.array(z.url()).optional(),
				tags: z.array(z.string()).optional(),
				is_gift_card: z.boolean().optional(),
				locale_data: z
					.array(
						z.strictObject({
							locale: z.string(),
							name: z.string(),
							description: z.string().optional(),
							options: z
								.array(
									z.strictObject({
										position: z.int(),
										name: z.string(),
										values: z.record(z.string(), z.json()),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			product: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					vendor: z.string().nullish(),
					price: z.json().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.string().nullish(),
					default_variant_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/products`, method: 'POST', body: a.body }),
	),
	'products.createProductVariant': operation(
		'Create Product Variant',
		'write',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sku: z.string().optional(),
				name: z.string(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				price: z.string().optional(),
				images: z.array(z.url()).optional(),
				options: z
					.array(z.strictObject({ position: z.int(), value: z.string() }))
					.optional(),
				logistics_information: z.string().optional(),
				dimensions: z.string().optional(),
				locale_data: z
					.array(z.strictObject({ locale: z.string(), name: z.string() }))
					.optional(),
			}),
		}),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants`,
			method: 'POST',
			body: a.body,
		}),
	),
	'products.getAllProductVariants': operation(
		'List Product Variants',
		'read',
		z.strictObject({
			productId: segment,
			external_id: z.string().optional(),
			external_ids: z.array(z.string()).optional(),
			ids: z.array(z.int()).optional(),
			barcode: z.string().optional(),
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			product_variants: z.array(
				z
					.looseObject({
						id: z.int(),
						external_id: z.string().nullish(),
						sku: z.string().nullish(),
						name: z.string().nullish(),
						weight_grams: z.int().nullish(),
						barcode: z.string().nullish(),
						product: z.json().nullish(),
						price: z.json().nullish(),
						logistics_information: z.json().nullish(),
						dimensions: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants`,
			query: {
				external_id: a['external_id'],
				external_ids: a['external_ids'],
				ids: a['ids'],
				barcode: a['barcode'],
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'products.getProduct': operation(
		'Get Product',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			product: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					vendor: z.string().nullish(),
					price: z.json().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.string().nullish(),
					default_variant_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/products/${encodeURIComponent(a['id'])}` }),
	),
	'products.getProductByExternalId': operation(
		'Get Product by External ID',
		'read',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			product: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					vendor: z.string().nullish(),
					price: z.json().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.string().nullish(),
					default_variant_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/external/${encodeURIComponent(a['externalId'])}`,
		}),
	),
	'products.getProductVariantByExternalId': operation(
		'Get Product Variant by External ID',
		'read',
		z.strictObject({ productExternalId: segment, externalId: segment }),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/external/${encodeURIComponent(a['productExternalId'])}/product-variants/${encodeURIComponent(a['externalId'])}`,
		}),
	),
	'products.getProductVariantDetails': operation(
		'Get Product Variant',
		'read',
		z.strictObject({ productId: segment, id: segment }),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants/${encodeURIComponent(a['id'])}`,
		}),
	),
	'products.listProducts': operation(
		'List Products',
		'read',
		z.strictObject({
			external_id: z.string().optional(),
			external_ids: z.array(z.string()).optional(),
			barcode: z.string().optional(),
			tags: z.array(z.string()).optional(),
			as_of_date: z.string().optional(),
			limit: z.int().optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			products: z.array(
				z
					.looseObject({
						id: z.int(),
						external_id: z.string().nullish(),
						sales_channel: z.string().nullish(),
						sku: z.string().nullish(),
						name: z.string().nullish(),
						weight_grams: z.int().nullish(),
						barcode: z.string().nullish(),
						description: z.string().nullish(),
						type: z.string().nullish(),
						vendor: z.string().nullish(),
						price: z.json().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						source: z.string().nullish(),
						default_variant_id: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			next_page_url: z.string().nullish(),
			previous_page_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/products`,
			query: {
				external_id: a['external_id'],
				external_ids: a['external_ids'],
				barcode: a['barcode'],
				tags: a['tags'],
				as_of_date: a['as_of_date'],
				limit: a['limit'],
				sort_order: a['sort_order'],
				cursor: a['cursor'],
			},
		}),
	),
	'products.patchProduct': operation(
		'Update Product',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				name: z.string(),
				source: z.string().optional(),
				external_id: z.string().optional(),
				sales_channel: z.string(),
				sku: z.string().optional(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				description: z.string().optional(),
				type: z.string().optional(),
				vendor: z.string().optional(),
				price: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				options: z
					.array(
						z.strictObject({
							position: z.int(),
							values: z.array(z.string()),
							name: z.string(),
						}),
					)
					.optional(),
				images: z.array(z.url()).optional(),
				tags: z.array(z.string()).optional(),
				is_gift_card: z.boolean().optional(),
				locale_data: z
					.array(
						z.strictObject({
							locale: z.string(),
							name: z.string(),
							description: z.string().optional(),
							options: z
								.array(
									z.strictObject({
										position: z.int(),
										name: z.string(),
										values: z.record(z.string(), z.json()),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			product: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					vendor: z.string().nullish(),
					price: z.json().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.string().nullish(),
					default_variant_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'products.updateProductVariants': operation(
		'Update Product Variant',
		'write',
		z.strictObject({
			productId: segment,
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sku: z.string().optional(),
				name: z.string(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				price: z.string().optional(),
				images: z.array(z.url()).optional(),
				options: z
					.array(z.strictObject({ position: z.int(), value: z.string() }))
					.optional(),
				logistics_information: z.string().optional(),
				dimensions: z.string().optional(),
				locale_data: z
					.array(z.strictObject({ locale: z.string(), name: z.string() }))
					.optional(),
			}),
		}),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'returns.getAdvancedShippingNotice': operation(
		'Advanced Shipping Notice',
		'read',
		z.strictObject({ from: z.string().optional(), to: z.string().optional() }),
		z.array(
			z
				.looseObject({
					id: z.int(),
					return_line_item_id: z.string().nullish(),
					order_id: z.string().nullish(),
					order_name: z.string().nullish(),
					order_number: z.string().nullish(),
					provider_order_number: z.string().nullish(),
					state: z.string().nullish(),
					customer_email: z.string().nullish(),
					title: z.string().nullish(),
					purchase_price: z.string().nullish(),
					sku: z.string().nullish(),
					barcode: z.string().nullish(),
					carrier: z.string().nullish(),
					service: z.string().nullish(),
					label_status: z.string().nullish(),
					tracking_number: z.string().nullish(),
					integration_tracking_url: z.string().nullish(),
					restock_status: z.string().nullish(),
					currency: z.string().nullish(),
					label_updated_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/2026-10/warehouse/reporting/asn`,
			query: { from: a['from'], to: a['to'] },
		}),
	),
	'returns.getReturnDetails': operation(
		'Get Return Details',
		'read',
		z.strictObject({
			return_id: z.int().optional(),
			order_id: z.int().optional(),
			order_name: z.string().optional(),
			currency_type: z.enum(['shop', 'presentment']).optional(),
		}),
		z.looseObject({
			id: z.int(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			edited_at: z.string().nullish(),
			order_id: z.json().nullish(),
			order_name: z.json().nullish(),
			order_number: z.json().nullish(),
			provider_order_number: z.int().nullish(),
			provider_order_id: z.int().nullish(),
			provider_return_id: z.int().nullish(),
			total: z.json().nullish(),
			customer: z.string().nullish(),
			multi_currency: z.json().nullish(),
			state: z.json().nullish(),
			currency: z.json().nullish(),
			exchange: z.json().nullish(),
			exchange_order_name: z.array(z.string()).nullish(),
			exchange_order_id: z.array(z.int()).nullish(),
			gift_card_order_name: z.json().nullish(),
			gift_card_order_id: z.json().nullish(),
			gift_card: z.json().nullish(),
			gift_card_presentment: z
				.looseObject({ value: z.string(), currency: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			refund: z.json().nullish(),
			refunds: z
				.array(
					z
						.looseObject({
							gateway: z.string(),
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							provider_refund_id: z.string().nullish(),
							provider: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_product_total: z.string().nullish(),
			return_discount_total: z.string().nullish(),
			return_tax_total: z.string().nullish(),
			return_total: z.string().nullish(),
			refund_shipping_total: z.string().nullish(),
			refund_shipping_tax_total: z.string().nullish(),
			return_credit_total: z.string().nullish(),
			handling_fee: z.json().nullish(),
			exchange_product_total: z.string().nullish(),
			exchange_discount_total: z.string().nullish(),
			exchange_tax_total: z.string().nullish(),
			exchange_total: z.string().nullish(),
			exchange_credit_total: z.string().nullish(),
			upsell: z.json().nullish(),
			line_items: z
				.array(
					z
						.looseObject({
							line_item_id: z.number(),
							provider_line_item_id: z.number().nullish(),
							provider_line_item_external_id: z.string().nullish(),
							product_id: z.number().nullish(),
							variant_id: z.number().nullish(),
							sku: z.string().nullish(),
							line_item_title: z.string().nullish(),
							variant_title: z.string().nullish(),
							title: z.string().nullish(),
							image: z.string().nullish(),
							price: z.string().nullish(),
							discount: z.string().nullish(),
							tax: z.string().nullish(),
							refund: z.string().nullish(),
							returned_at: z.string().nullish(),
							exchange_variant: z.string().nullish(),
							barcode: z.string().nullish(),
							provider_restock_location_id: z.string().nullish(),
							consolidation_tracking: z.string().nullish(),
							consolidation_destination_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			presentment: z
				.looseObject({
					currency: z.string(),
					return_product_total: z.string().nullish(),
					return_discount_total: z.string().nullish(),
					return_tax_total: z.string().nullish(),
					return_total: z.string().nullish(),
					return_shipping_total: z.string().nullish(),
					return_shipping_tax_total: z.string().nullish(),
					credit_shipping_total: z.string().nullish(),
					handling_fee: z.string().nullish(),
					return_credit_total: z.string().nullish(),
					gift_card: z.string().nullish(),
					refund: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			customer_email: z.string().nullish(),
			carrier: z.string().nullish(),
			label_status: z.string().nullish(),
			label_updated_at: z.string().nullish(),
			label_url: z.string().nullish(),
			label_rate: z.string().nullish(),
			outcome: z.string().nullish(),
			tracking_number: z.string().nullish(),
			destination_id: z.string().nullish(),
			status_page_url: z.string().nullish(),
			return_method: z.string().nullish(),
			package_reference: z.string().nullish(),
			shopify_refund_object: z
				.array(
					z
						.looseObject({
							id: z.int(),
							return_id: z.int().nullish(),
							provider_refund_id: z.int().nullish(),
							provider_created_at: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			exchanges: z.array(z.json()).nullish(),
			customer_first_name: z.string().nullish(),
			customer_last_name: z.string().nullish(),
			type: z.string().nullish(),
			labels: z
				.array(
					z
						.looseObject({
							status: z.string(),
							updated_at: z.string().nullish(),
							url: z.string().nullish(),
							rate: z.int().nullish(),
							carrier: z.string().nullish(),
							tracking_number: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			fraud_risk: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/warehouse/return/details`,
			query: {
				return_id: a['return_id'],
				order_id: a['order_id'],
				order_name: a['order_name'],
				currency_type: a['currency_type'],
			},
		}),
	),
	'returns.getReturnNotes': operation(
		'Get Return Notes',
		'read',
		z.strictObject({ id: segment }),
		z.array(
			z
				.looseObject({
					id: z.int(),
					content: z.string().nullish(),
					created_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/notes`,
		}),
	),
	'bulkOperations.createBulkOperation': operation(
		'Create Bulk Operation',
		'destructive',
		z.strictObject({ body: z.strictObject({ file: z.string() }) }),
		z.looseObject({
			bulk_operation: z
				.looseObject({
					id: z.int(),
					status: z.string().nullish(),
					pending_count: z.int().nullish(),
					failed_count: z.int().nullish(),
					success_count: z.int().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/bulk-operations`,
			method: 'POST',
			body: a.body,
		}),
	),
	'carts.deleteCart': operation(
		'Delete Cart',
		'destructive',
		z.strictObject({ cid: segment }),
		z.looseObject({
			errors: z
				.looseObject({ message: z.string() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/cart/${encodeURIComponent(a['cid'])}`,
			method: 'DELETE',
		}),
	),
	'collections.deleteCollection': operation(
		'Delete Collection',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ id: z.int(), success: z.boolean().nullish() }),
		(a) => ({
			path: `/api/2026-10/collections/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'collections.deleteCollectionByExternalId': operation(
		'Delete Collection by External ID',
		'destructive',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			id: z.int(),
			external_id: z.string(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/collections/external/${encodeURIComponent(a['externalId'])}`,
			method: 'DELETE',
		}),
	),
	'collections.deleteProductFromCollection': operation(
		'Delete Product from Collection',
		'destructive',
		z.strictObject({ id: segment, productId: segment }),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/${encodeURIComponent(a['id'])}/products/${encodeURIComponent(a['productId'])}`,
			method: 'DELETE',
		}),
	),
	'collections.deleteProductFromCollectionByExternalId': operation(
		'Delete Product from Collection by External ID',
		'destructive',
		z.strictObject({
			collectionExternalId: segment,
			productExternalId: segment,
		}),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/external/${encodeURIComponent(a['collectionExternalId'])}/products/external/${encodeURIComponent(a['productExternalId'])}`,
			method: 'DELETE',
		}),
	),
	'collections.updateCollection': operation(
		'Update Collection',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				name: z.string(),
				products: z
					.array(
						z.union([
							z.int(),
							z.strictObject({
								id: z.int().optional(),
								global_id: z.int().optional(),
								external_id: z.string().optional(),
							}),
						]),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/collections/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'collections.upsertCollection': operation(
		'Upsert Collection',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string(),
				sales_channel: z.string(),
				name: z.string(),
				products: z
					.array(
						z.union([
							z.int(),
							z.strictObject({
								id: z.int().optional(),
								global_id: z.int().optional(),
								external_id: z.string().optional(),
							}),
						]),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			collection: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/collections`, method: 'PUT', body: a.body }),
	),
	'customers.deleteCustomer': operation(
		'Delete Customer',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ id: z.int(), success: z.boolean().nullish() }),
		(a) => ({
			path: `/api/2026-10/customers/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'customers.deleteCustomerByExternalId': operation(
		'Delete Customer by External ID',
		'destructive',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			id: z.int(),
			external_id: z.string(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/customers/external/${encodeURIComponent(a['externalId'])}`,
			method: 'DELETE',
		}),
	),
	'customers.redactCustomer': operation(
		'Redact Customer',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customer: z.strictObject({
					id: z.int().optional(),
					email: z.string().optional(),
					external_id: z.string().optional(),
				}),
				orders_to_redact: z.array(z.int()).optional(),
				orders_to_redact_external: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({ accepted: z.boolean() }),
		(a) => ({
			path: `/api/2026-10/privacy/customer/redact`,
			method: 'POST',
			body: a.body,
		}),
	),
	'customers.updateCustomer': operation(
		'Update Customer',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				tags: z
					.array(z.union([z.string(), z.strictObject({ name: z.string() })]))
					.optional(),
			}),
		}),
		z.looseObject({
			customer: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/customers/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'customers.upsertCustomer': operation(
		'Upsert Customer',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string(),
				sales_channel: z.string(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				tags: z
					.array(z.union([z.string(), z.strictObject({ name: z.string() })]))
					.optional(),
			}),
		}),
		z.looseObject({
			customer: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/customers`, method: 'PUT', body: a.body }),
	),
	'destinations.deleteDestination': operation(
		'Delete Destination',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/destinations/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'destinations.updateDestination': operation(
		'Update Destination',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				name: z.string(),
				type: z.enum(['warehouse', 'donate']),
				enabled: z.boolean().optional(),
				address: z.strictObject({
					name: z.string().optional(),
					company: z.string().optional(),
					address1: z.string(),
					address2: z.string().optional(),
					city: z.string(),
					state: z.string().optional(),
					zip: z.string().optional(),
					country: z.string(),
					country_code: z.string(),
					phone: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			id: z.int(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			provider_location_id: z.int().nullish(),
			address: z
				.looseObject({
					name: z.string(),
					company: z.string().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/destinations/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'dispositioning.assessDispositions': operation(
		'Assess Dispositions',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				items: z.array(
					z.strictObject({
						line_item_id: z.int(),
						disposition_outcome: z.enum([
							'back_to_stock',
							'resale_hold',
							'recycle',
							'donate',
							'missing',
						]),
						return_processor: z.string().optional(),
						note: z.string().optional(),
						inspected_at: z.string().optional(),
					}),
				),
			}),
		}),
		z.array(
			z
				.looseObject({
					line_item_id: z.int(),
					disposition_outcome: z.string().nullish(),
					return_processor: z.string().nullish(),
					note: z.string().nullish(),
					inspected_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/2026-10/dispositioning/assess`,
			method: 'POST',
			body: a.body,
		}),
	),
	'dispositioning.gradeItems': operation(
		'Grade Items',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				items: z.array(
					z.strictObject({
						line_item_id: z.int(),
						description: z.string(),
						condition_category: z
							.strictObject({
								subject: z.string().optional(),
								title: z.string().optional(),
								grade: z.string().optional(),
								category_name: z.string().optional(),
								category_parent: z.string().optional(),
							})
							.optional(),
						return_processor: z.string().optional(),
						note: z.string().optional(),
						images: z.array(z.url()).optional(),
						inspected_at: z.string().optional(),
					}),
				),
			}),
		}),
		z.array(
			z
				.looseObject({
					line_item_id: z.int(),
					description: z.string().nullish(),
					return_processor: z.string().nullish(),
					note: z.string().nullish(),
					inspected_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		),
		(a) => ({
			path: `/api/2026-10/dispositioning/grade`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.acceptReturnPolicy': operation(
		'Accept Return Policy',
		'destructive',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/accept-return-policy`,
			method: 'POST',
		}),
	),
	'draftReturns.addCartItem': operation(
		'Add Cart Item',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({
				variant_id: z.string(),
				quantity: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/cart/items`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.addReturningItem': operation(
		'Add Returning Item',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({ order_line_item_id: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/returning-items`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.addReturningItemExchangeItem': operation(
		'Add Returning Item Exchange Item',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			returning_item_id: segment,
			body: z.strictObject({ variant_id: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/returning-items/${encodeURIComponent(a['returning_item_id'])}/exchange-item`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.addReturningItemUserInput': operation(
		'Add Returning Item User Input',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			returning_item_id: segment,
			user_input_id: segment,
			body: z.strictObject({ value: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/returning-items/${encodeURIComponent(a['returning_item_id'])}/user-input/${encodeURIComponent(a['user_input_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.cancelDraftReturn': operation(
		'Cancel Draft Return',
		'destructive',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/cancel`,
			method: 'POST',
		}),
	),
	'draftReturns.createPaymentIntent': operation(
		'Create Payment Intent',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({
				provider_intent_id: z.string(),
				token: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/payment-intent`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.deletePaymentIntent': operation(
		'Remove Payment Intent',
		'destructive',
		z.strictObject({ draft_return_id: segment, payment_intent_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/payment-intent/${encodeURIComponent(a['payment_intent_id'])}`,
			method: 'DELETE',
		}),
	),
	'draftReturns.finalizeItems': operation(
		'Finalize Items',
		'destructive',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/finalize-items`,
			method: 'POST',
		}),
	),
	'draftReturns.initializeDraftReturn': operation(
		'Initialize Draft Return',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				order_name: z.string(),
				secondary_input: z.string(),
				is_gift: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.removeCartItem': operation(
		'Remove Cart Item',
		'destructive',
		z.strictObject({ draft_return_id: segment, cart_item_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/cart/items/${encodeURIComponent(a['cart_item_id'])}`,
			method: 'DELETE',
		}),
	),
	'draftReturns.removeReturningItem': operation(
		'Remove Returning Item',
		'destructive',
		z.strictObject({ draft_return_id: segment, returning_item_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/returning-items/${encodeURIComponent(a['returning_item_id'])}`,
			method: 'DELETE',
		}),
	),
	'draftReturns.selectReturnMethod': operation(
		'Select Return Method',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({ return_method_id: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/return-method`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.selectReturnMethodCarrier': operation(
		'Select Return Method Carrier',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({
				return_method_id: z.string(),
				label_format: z.string(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/return-method/carrier`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setAddress': operation(
		'Set Address',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({
				name: z.string().optional(),
				company: z.string().optional(),
				address1: z.string(),
				address2: z.string().optional(),
				city: z.string(),
				state: z.string(),
				country: z.string(),
				country_code: z.string(),
				zip: z.string(),
				phone: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/address`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setCart': operation(
		'Set Cart',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({
				items: z
					.array(
						z.strictObject({
							variant_id: z.string(),
							quantity: z.int().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/cart`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setCreditType': operation(
		'Set Credit Type',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({
				credit_type: z.enum(['refund', 'gift', 'exchange']),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/credit-type`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setCustomer': operation(
		'Set Customer',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({ email: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/customer`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setLanguage': operation(
		'Set Language',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({ language_code: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/language`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setPresentmentCurrency': operation(
		'Set Presentment Currency',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({ currency_code: z.string() }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/currency`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setProcessingType': operation(
		'Set Processing Type',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			body: z.strictObject({ processing_type: z.enum(['regular', 'instant']) }),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/processing-type`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setReturningItemReturnReason': operation(
		'Set Returning Item Return Reason',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			returning_item_id: segment,
			body: z.strictObject({
				reason_id: z.int(),
				comment: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/returning-items/${encodeURIComponent(a['returning_item_id'])}/return-reason`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.setReturningItemReturnType': operation(
		'Set Returning Item Return Type',
		'destructive',
		z.strictObject({
			draft_return_id: segment,
			returning_item_id: segment,
			body: z.strictObject({
				return_type: z.enum([
					'credit',
					'exchange',
					'inline-exchange',
					'replace',
				]),
			}),
		}),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/returning-items/${encodeURIComponent(a['returning_item_id'])}/return-type`,
			method: 'POST',
			body: a.body,
		}),
	),
	'draftReturns.submitDraftReturn': operation(
		'Submit Draft Return',
		'destructive',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/submit`,
			method: 'POST',
		}),
	),
	'draftReturns.unfinalizeItems': operation(
		'Unfinalize Items',
		'destructive',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/unfinalize-items`,
			method: 'POST',
		}),
	),
	'draftReturns.unsetCreditType': operation(
		'Unset Credit Type',
		'destructive',
		z.strictObject({ draft_return_id: segment }),
		z.looseObject({
			id: z.string(),
			return_id: z.int().nullish(),
			state: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			credit_type: z.string().nullish(),
			processing_type: z.string().nullish(),
			customer: z
				.looseObject({ id: z.int(), email: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_address: z
				.looseObject({
					name: z.string(),
					organization: z.string().nullish(),
					address_line: z.string().nullish(),
					dependent_locality: z.json().nullish(),
					locality: z.string().nullish(),
					administrative_area: z.string().nullish(),
					postal_code: z.string().nullish(),
					country: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			returning_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							order_line_item_id: z.string().nullish(),
							return_type: z.string().nullish(),
							resolution: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			cart_items: z
				.array(
					z
						.looseObject({
							id: z.string(),
							variant_id: z.string().nullish(),
							product_id: z.string().nullish(),
							sku: z.string().nullish(),
							title: z.string().nullish(),
							variant_title: z.string().nullish(),
							translated_title: z.string().nullish(),
							translated_variant_title: z.string().nullish(),
							price: z.int().nullish(),
							image: z.string().nullish(),
							exchange_type: z.string().nullish(),
							exchange_for_returning_item_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			selected_return_method: z
				.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					title: z.string().nullish(),
					logo_url: z.string().nullish(),
					location_url: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			payment_intent: z
				.looseObject({
					id: z.string(),
					provider: z.string().nullish(),
					provider_intent_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_key: z.string().nullish(),
			requires_uncollectible_payment: z.boolean().nullish(),
			cart_id: z.int().nullish(),
			draft_order_id: z.int().nullish(),
			return_outcome: z.string().nullish(),
			return_reason_options: z.json().nullish(),
			exchange_options: z.json().nullish(),
			return_method_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							global_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							fee: z.int().nullish(),
							title: z.string().nullish(),
							logo_url: z.string().nullish(),
							location_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			return_experience_offers: z.array(z.json()).nullish(),
			_links: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			_templates: z.json().nullish(),
			_embedded: z
				.looseObject({})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			client_application: z.json().nullish(),
			shopper_token: z.string().nullish(),
			errors: z
				.array(
					z
						.looseObject({ code: z.string(), message: z.string().nullish() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/draft-returns/${encodeURIComponent(a['draft_return_id'])}/credit-type`,
			method: 'DELETE',
		}),
	),
	'fraudReports.createFraudReport': operation(
		'Create Fraud Report',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				category: z.string().optional(),
				comment: z.string().optional(),
			}),
		}),
		z.looseObject({
			category: z.string(),
			comment: z.string().nullish(),
			created_at: z.string(),
			return_id: z.int(),
			id: z.int(),
		}),
		(a) => ({
			path: `/api/2026-10/returns/${encodeURIComponent(a['id'])}/fraud-report`,
			method: 'POST',
			body: a.body,
		}),
	),
	'fraudReports.deleteFraudReport': operation(
		'Delete Fraud Report',
		'destructive',
		z.strictObject({ id: segment }),
		z.int(),
		(a) => ({
			path: `/api/2026-10/returns/${encodeURIComponent(a['id'])}/fraud-report`,
			method: 'DELETE',
		}),
	),
	'inventories.deleteInventory': operation(
		'Delete Inventory',
		'destructive',
		z.strictObject({ productVariantId: segment, locationId: segment }),
		z.looseObject({
			product_variant_id: z.int(),
			location_id: z.int(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/${encodeURIComponent(a['productVariantId'])}/${encodeURIComponent(a['locationId'])}`,
			method: 'DELETE',
		}),
	),
	'inventories.deleteInventoryByExternalIds': operation(
		'Delete Inventory by External IDs',
		'destructive',
		z.strictObject({ variantExternalId: segment, locationExternalId: segment }),
		z.looseObject({
			variant_external_id: z.string(),
			location_external_id: z.string(),
			product_variant_id: z.int(),
			location_id: z.int(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/external/${encodeURIComponent(a['variantExternalId'])}/${encodeURIComponent(a['locationExternalId'])}`,
			method: 'DELETE',
		}),
	),
	'inventories.upsertInventory': operation(
		'Upsert Inventory',
		'destructive',
		z.strictObject({
			productVariantId: segment,
			locationId: segment,
			body: z.strictObject({ available_count: z.int() }),
		}),
		z.looseObject({
			inventory: z
				.looseObject({
					available_count: z.int(),
					product_variant: z.json().nullish(),
					location: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/${encodeURIComponent(a['productVariantId'])}/${encodeURIComponent(a['locationId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'inventories.upsertInventoryByExternalIds': operation(
		'Upsert Inventory by External IDs',
		'destructive',
		z.strictObject({
			variantExternalId: segment,
			locationExternalId: segment,
			body: z.strictObject({ available_count: z.int() }),
		}),
		z.looseObject({
			inventory: z
				.looseObject({
					available_count: z.int(),
					product_variant: z.json().nullish(),
					location: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/inventories/external/${encodeURIComponent(a['variantExternalId'])}/${encodeURIComponent(a['locationExternalId'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'labels.createLabelRequestError': operation(
		'Create Label Request Error',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				reason: z.enum(['INSUFFICIENT_FUNDS', 'INVALID_ADDRESS', 'Other']),
				message: z.string().optional(),
			}),
		}),
		z.looseObject({
			reason: z.string(),
			message: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/2026-10/label-requests/${encodeURIComponent(a['id'])}/errors`,
			method: 'POST',
			body: a.body,
		}),
	),
	'labels.createLabelRequestLabel': operation(
		'Create Label',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				label_request_id: z.int(),
				tracking_number: z.string(),
				tracking_url: z.string().optional(),
				carrier: z.string(),
				label_url: z.string().optional(),
				qrcode_url: z.string().optional(),
				rate: z.strictObject({ amount: z.int(), currency_code: z.string() }),
			}),
		}),
		z.looseObject({
			id: z.int(),
			tracking_number: z.string(),
			tracking_url: z.string().nullish(),
			carrier: z.string(),
			label_url: z.string().nullish(),
			qrcode_url: z.string().nullish(),
			rate: z
				.looseObject({ amount: z.int(), currency_code: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0),
			status: z.string(),
			created_at: z.string(),
		}),
		(a) => ({ path: `/api/2026-10/labels`, method: 'POST', body: a.body }),
	),
	'labels.generateLabel': operation(
		'Generate Label',
		'destructive',
		z.strictObject({ returnId: segment }),
		z.looseObject({ message: z.string(), returnId: z.int() }),
		(a) => ({
			path: `/api/2026-10/returns/${encodeURIComponent(a['returnId'])}/labels`,
			method: 'POST',
		}),
	),
	'labels.regenerateLabel': operation(
		'Regenerate Label',
		'destructive',
		z.strictObject({ returnId: segment }),
		z.looseObject({ message: z.string(), returnId: z.int() }),
		(a) => ({
			path: `/api/2026-10/returns/${encodeURIComponent(a['returnId'])}/labels/regenerate`,
			method: 'POST',
		}),
	),
	'labels.updateLabelStatus': operation(
		'Update Label Status',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				status: z.enum([
					'new',
					'pre_transit',
					'in_transit',
					'out_for_delivery',
					'delivered',
				]),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/labels/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'listings.deleteAllowlistItem': operation(
		'Delete Allowlist Item',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/allowlists/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'listings.deleteBlocklistItem': operation(
		'Delete Blocklist Item',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/blocklists/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'locations.deleteLocation': operation(
		'Delete Location',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ id: z.int(), success: z.boolean().nullish() }),
		(a) => ({
			path: `/api/2026-10/locations/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'locations.deleteLocationByExternalId': operation(
		'Delete Location by External ID',
		'destructive',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			id: z.int(),
			external_id: z.string(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/locations/external/${encodeURIComponent(a['externalId'])}`,
			method: 'DELETE',
		}),
	),
	'locations.updateLocation': operation(
		'Update Location',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sales_channel: z.string(),
				name: z.string(),
				status: z.enum(['active', 'inactive']),
				address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			location: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/locations/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'locations.upsertLocation': operation(
		'Upsert Location',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string(),
				sales_channel: z.string(),
				name: z.string(),
				status: z.enum(['active', 'inactive']),
				address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			location: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/locations`, method: 'PUT', body: a.body }),
	),
	'orders.createOrder': operation(
		'Create Order',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string().optional(),
				name: z.string(),
				secondary_identifier: z.string().optional(),
				sales_channel: z.string(),
				customer: z
					.union([
						z.strictObject({ id: z.int().optional() }),
						z.strictObject({
							external_id: z.string().optional(),
							first_name: z.string().optional(),
							last_name: z.string().optional(),
							email: z.string().optional(),
							phone: z.string().optional(),
						}),
					])
					.optional(),
				status: z.enum(['active', 'archived', 'cancelled', 'unknown']),
				shipping_address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
				billing_address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
				taxes_included: z.boolean(),
				total_price: z.strictObject({
					amount: z.int(),
					currency_code: z.string(),
				}),
				total_price_presentment: z.string().optional(),
				total_discounts: z.string().optional(),
				total_discounts_presentment: z.string().optional(),
				total_taxes: z.string().optional(),
				total_taxes_presentment: z.string().optional(),
				order_discounts: z
					.array(
						z.array(
							z.strictObject({
								external_id: z.string().optional(),
								name: z.string().optional(),
								discount_type: z
									.enum([
										'amount',
										'bonus',
										'bonus_choice',
										'fixed_price',
										'free',
										'percentage',
										'percentage_off_options',
										'price_book_price',
										'total_fixed_price',
									])
									.optional(),
								code: z.string().optional(),
								reason: z.string().optional(),
								rate: z.number().optional(),
								tax_adjustment_money: z
									.strictObject({ amount: z.int(), currency_code: z.string() })
									.optional(),
								net_adjustment_money: z
									.strictObject({ amount: z.int(), currency_code: z.string() })
									.optional(),
							}),
						),
					)
					.optional(),
				shipping_lines: z
					.array(
						z.array(
							z.strictObject({
								title: z.string().optional(),
								price: z
									.strictObject({ amount: z.int(), currency_code: z.string() })
									.optional(),
								discounts: z
									.strictObject({
										external_id: z.string().optional(),
										name: z.string().optional(),
										discount_type: z
											.enum([
												'amount',
												'bonus',
												'bonus_choice',
												'fixed_price',
												'free',
												'percentage',
												'percentage_off_options',
												'price_book_price',
												'total_fixed_price',
											])
											.optional(),
										code: z.string().optional(),
										reason: z.string().optional(),
										rate: z.number().optional(),
										net_adjustment_money: z
											.strictObject({
												amount: z.json(),
												currency_code: z.json(),
											})
											.optional(),
										tax_adjustment_money: z
											.strictObject({
												amount: z.json(),
												currency_code: z.json(),
											})
											.optional(),
									})
									.optional(),
								tax_lines: z
									.array(
										z.strictObject({
											title: z.json(),
											rate: z.json(),
											price: z.json(),
										}),
									)
									.optional(),
							}),
						),
					)
					.optional(),
				refunds: z
					.array(
						z.array(
							z.strictObject({
								external_id: z.string().optional(),
								type: z.enum(['line_item', 'shipping', 'other']),
								amount: z.strictObject({
									amount: z.int(),
									currency_code: z.string(),
								}),
								line_items: z
									.array(
										z.strictObject({
											external_id: z.json(),
											quantity: z.json().optional(),
											restock: z.json().optional(),
										}),
									)
									.optional(),
								line_item: z.string().optional(),
								created_at: z.union([z.string(), z.string()]).optional(),
								updated_at: z.union([z.string(), z.string()]).optional(),
							}),
						),
					)
					.optional(),
				line_items: z.array(
					z.strictObject({
						external_id: z.string().optional(),
						product: z.union([
							z.strictObject({ id: z.int() }),
							z.strictObject({ external_id: z.string() }),
						]),
						product_variant: z.string().optional(),
						quantity: z.int().optional(),
						unit_price: z.strictObject({
							amount: z.int(),
							currency_code: z.string(),
						}),
						unit_price_presentment: z.string().optional(),
						unit_discounts: z.string().optional(),
						unit_discounts_presentment: z.string().optional(),
						taxable: z.boolean(),
						tax_lines: z.string().optional(),
						refunds: z.string().optional(),
						discounts: z
							.union([
								z.array(
									z.strictObject({
										external_id: z.json().optional(),
										discount_type: z.json().optional(),
										discount_relation: z.json().optional(),
										name: z.json().optional(),
										code: z.json().optional(),
										reason: z.json().optional(),
										rate: z.json().optional(),
										tax_adjustment_money: z.json().optional(),
										net_adjustment_money: z.json().optional(),
									}),
								),
								z.string(),
							])
							.optional(),
						duties: z
							.union([
								z.array(
									z.strictObject({
										hs_code: z.json().optional(),
										country_of_origin: z.json().optional(),
										price: z.json().optional(),
										tax_lines: z.json().optional(),
									}),
								),
								z.string(),
							])
							.optional(),
						metadata: z
							.array(z.strictObject({ key: z.string(), value: z.string() }))
							.optional(),
					}),
				),
				fulfillments: z
					.array(
						z.strictObject({
							external_id: z.string().optional(),
							status: z.enum([
								'success',
								'failure',
								'cancelled',
								'pending',
								'open',
								'error',
							]),
							fulfilled_at: z.string().optional(),
							delivered_at: z.string().optional(),
							shipping_carrier: z.string().optional(),
							location: z.string().optional(),
							fulfillment_line_items: z
								.array(
									z.strictObject({
										external_id: z.string().optional(),
										order_line_item_external_id: z.string().optional(),
										quantity: z.int().optional(),
									}),
								)
								.optional(),
							tracking_numbers: z.array(z.string()).optional(),
						}),
					)
					.optional(),
				source: z.strictObject({ name: z.string() }),
				tags: z.array(z.string()).optional(),
				created_at: z.string(),
				updated_at: z.union([z.string(), z.string()]).optional(),
				financial_status: z.string().optional(),
				cancel_reason: z.string().optional(),
				processed_at: z.union([z.string(), z.string()]).optional(),
				browser_ip: z.union([z.string(), z.string(), z.string()]).optional(),
				client_details_user_agent: z.string().optional(),
				total_tip_received: z.string().optional(),
				metadata: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.optional(),
				fees: z
					.array(
						z.strictObject({
							name: z.string(),
							amount: z.strictObject({
								amount: z.int(),
								currency_code: z.string(),
							}),
							presentment_amount: z.string().optional(),
							tax: z.string().optional(),
							accepted_offer_mode: z.array(z.string()).optional(),
							external_id: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			order: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					name: z.string().nullish(),
					secondary_identifier: z.string().nullish(),
					source: z.string().nullish(),
					sales_channel: z.string().nullish(),
					status: z.string().nullish(),
					taxes_included: z.boolean().nullish(),
					created_at: z.json().nullish(),
					updated_at: z.json().nullish(),
					financial_status: z.string().nullish(),
					cancel_reason: z.string().nullish(),
					processed_at: z.json().nullish(),
					browser_ip: z.json().nullish(),
					client_details_user_agent: z.string().nullish(),
					total_tip_received: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/orders`, method: 'POST', body: a.body }),
	),
	'orders.deleteOrder': operation(
		'Delete Order',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ id: z.int(), success: z.boolean().nullish() }),
		(a) => ({
			path: `/api/2026-10/orders/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'orders.deleteOrderByExternalId': operation(
		'Delete Order by External ID',
		'destructive',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			id: z.int(),
			external_id: z.string(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/orders/external/${encodeURIComponent(a['externalId'])}`,
			method: 'DELETE',
		}),
	),
	'orders.lookupOrderReturnEligibilityByName': operation(
		'Look Up Order Return Eligibility by Order Name',
		'destructive',
		z.strictObject({ body: z.strictObject({ order_name: z.string() }) }),
		z.looseObject({
			return_eligibility: z
				.looseObject({
					order_id: z.int(),
					as_of: z.string().nullish(),
					advisory: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/orders/return-eligibility`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.updateOrder': operation(
		'Update Order',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				name: z.string().optional(),
				secondary_identifier: z.string().optional(),
				sales_channel: z.string(),
				customer: z
					.strictObject({
						id: z.int().optional(),
						external_id: z.string().optional(),
					})
					.optional(),
				status: z
					.enum(['active', 'archived', 'cancelled', 'unknown'])
					.optional(),
				shipping_address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
				billing_address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
				taxes_included: z.boolean().optional(),
				total_price: z
					.strictObject({ amount: z.int(), currency_code: z.string() })
					.optional(),
				total_price_presentment: z.string().optional(),
				total_discounts: z.string().optional(),
				total_discounts_presentment: z.string().optional(),
				total_taxes: z.string().optional(),
				total_taxes_presentment: z.string().optional(),
				shipping_lines: z
					.array(
						z.array(
							z.strictObject({
								title: z.string().optional(),
								price: z
									.strictObject({ amount: z.int(), currency_code: z.string() })
									.optional(),
								discounts: z
									.strictObject({
										external_id: z.string().optional(),
										name: z.string().optional(),
										discount_type: z
											.enum([
												'amount',
												'bonus',
												'bonus_choice',
												'fixed_price',
												'free',
												'percentage',
												'percentage_off_options',
												'price_book_price',
												'total_fixed_price',
											])
											.optional(),
										code: z.string().optional(),
										reason: z.string().optional(),
										rate: z.number().optional(),
										net_adjustment_money: z
											.strictObject({
												amount: z.json(),
												currency_code: z.json(),
											})
											.optional(),
										tax_adjustment_money: z
											.strictObject({
												amount: z.json(),
												currency_code: z.json(),
											})
											.optional(),
									})
									.optional(),
								tax_lines: z
									.array(
										z.strictObject({
											title: z.json(),
											rate: z.json(),
											price: z.json(),
										}),
									)
									.optional(),
							}),
						),
					)
					.optional(),
				refunds: z
					.array(
						z.array(
							z.strictObject({
								external_id: z.string().optional(),
								type: z.enum(['line_item', 'shipping', 'other']),
								amount: z.strictObject({
									amount: z.int(),
									currency_code: z.string(),
								}),
								line_items: z.array(z.union([z.json(), z.json()])).optional(),
								line_item: z.string().optional(),
								created_at: z.union([z.string(), z.string()]).optional(),
								updated_at: z.union([z.string(), z.string()]).optional(),
							}),
						),
					)
					.optional(),
				line_items: z.array(z.union([z.string(), z.string()])).optional(),
				fulfillments: z
					.array(
						z.strictObject({
							external_id: z.string().optional(),
							status: z.enum([
								'success',
								'failure',
								'cancelled',
								'pending',
								'open',
								'error',
							]),
							fulfilled_at: z.string().optional(),
							delivered_at: z.string().optional(),
							shipping_carrier: z.string().optional(),
							location: z.string().optional(),
							fulfillment_line_items: z
								.array(
									z.strictObject({
										external_id: z.string().optional(),
										order_line_item_external_id: z.string().optional(),
										quantity: z.int().optional(),
									}),
								)
								.optional(),
							tracking_numbers: z.array(z.string()).optional(),
						}),
					)
					.optional(),
				source: z.strictObject({ name: z.string() }),
				tags: z.array(z.string()).optional(),
				created_at: z.string(),
				updated_at: z.union([z.string(), z.string()]).optional(),
				cancelled_at: z.union([z.string(), z.string()]).optional(),
				financial_status: z.string().optional(),
				cancel_reason: z.string().optional(),
				processed_at: z.union([z.string(), z.string()]).optional(),
				browser_ip: z.union([z.string(), z.string(), z.string()]).optional(),
				client_details_user_agent: z.string().optional(),
				total_tip_received: z.string().optional(),
				metadata: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.optional(),
			}),
		}),
		z.looseObject({
			order: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					name: z.string().nullish(),
					secondary_identifier: z.string().nullish(),
					source: z.string().nullish(),
					sales_channel: z.string().nullish(),
					status: z.string().nullish(),
					taxes_included: z.boolean().nullish(),
					created_at: z.json().nullish(),
					updated_at: z.json().nullish(),
					financial_status: z.string().nullish(),
					cancel_reason: z.string().nullish(),
					processed_at: z.json().nullish(),
					browser_ip: z.json().nullish(),
					client_details_user_agent: z.string().nullish(),
					total_tip_received: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/orders/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'orders.upsertOrder': operation(
		'Upsert Order',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				external_id: z.string(),
				name: z.string(),
				secondary_identifier: z.string().optional(),
				sales_channel: z.string(),
				customer: z
					.union([
						z.strictObject({ id: z.int().optional() }),
						z.strictObject({
							external_id: z.string().optional(),
							first_name: z.string().optional(),
							last_name: z.string().optional(),
							email: z.string().optional(),
							phone: z.string().optional(),
						}),
					])
					.optional(),
				status: z.enum(['active', 'archived', 'cancelled', 'unknown']),
				shipping_address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
				billing_address: z
					.strictObject({
						name: z.string().optional(),
						company: z.string().optional(),
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						region: z.string().optional(),
						postal_code: z.string().optional(),
						country_code: z.string(),
					})
					.optional(),
				taxes_included: z.boolean(),
				total_price: z.strictObject({
					amount: z.int(),
					currency_code: z.string(),
				}),
				total_price_presentment: z.string().optional(),
				total_discounts: z.string().optional(),
				total_discounts_presentment: z.string().optional(),
				total_taxes: z.string().optional(),
				total_taxes_presentment: z.string().optional(),
				order_discounts: z
					.array(
						z.array(
							z.strictObject({
								external_id: z.string().optional(),
								name: z.string().optional(),
								discount_type: z
									.enum([
										'amount',
										'bonus',
										'bonus_choice',
										'fixed_price',
										'free',
										'percentage',
										'percentage_off_options',
										'price_book_price',
										'total_fixed_price',
									])
									.optional(),
								code: z.string().optional(),
								reason: z.string().optional(),
								rate: z.number().optional(),
								tax_adjustment_money: z
									.strictObject({ amount: z.int(), currency_code: z.string() })
									.optional(),
								net_adjustment_money: z
									.strictObject({ amount: z.int(), currency_code: z.string() })
									.optional(),
							}),
						),
					)
					.optional(),
				shipping_lines: z
					.array(
						z.strictObject({
							title: z.string().optional(),
							price: z
								.strictObject({ amount: z.int(), currency_code: z.string() })
								.optional(),
							discounts: z
								.strictObject({
									external_id: z.string().optional(),
									name: z.string().optional(),
									discount_type: z
										.enum([
											'amount',
											'bonus',
											'bonus_choice',
											'fixed_price',
											'free',
											'percentage',
											'percentage_off_options',
											'price_book_price',
											'total_fixed_price',
										])
										.optional(),
									code: z.string().optional(),
									reason: z.string().optional(),
									rate: z.number().optional(),
									net_adjustment_money: z
										.strictObject({
											amount: z.int(),
											currency_code: z.string(),
										})
										.optional(),
									tax_adjustment_money: z
										.strictObject({
											amount: z.int(),
											currency_code: z.string(),
										})
										.optional(),
								})
								.optional(),
							tax_lines: z
								.array(
									z.strictObject({
										title: z.string(),
										rate: z.number(),
										price: z.strictObject({
											amount: z.json(),
											currency_code: z.json(),
										}),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
				refunds: z
					.array(
						z.array(
							z.strictObject({
								external_id: z.string().optional(),
								type: z.enum(['line_item', 'shipping', 'other']),
								amount: z.strictObject({
									amount: z.int(),
									currency_code: z.string(),
								}),
								line_items: z.array(z.union([z.json(), z.json()])).optional(),
								line_item: z.string().optional(),
								created_at: z.union([z.string(), z.string()]).optional(),
								updated_at: z.union([z.string(), z.string()]).optional(),
							}),
						),
					)
					.optional(),
				line_items: z.array(
					z.strictObject({
						external_id: z.string().optional(),
						product: z
							.union([
								z.strictObject({ id: z.int() }),
								z.strictObject({ external_id: z.string() }),
							])
							.optional(),
						product_variant: z.string().optional(),
						quantity: z.int().optional(),
						unit_price: z
							.strictObject({ amount: z.int(), currency_code: z.string() })
							.optional(),
						unit_price_presentment: z.string().optional(),
						unit_discounts: z.string().optional(),
						unit_discounts_presentment: z.string().optional(),
						taxable: z.boolean().optional(),
						tax_lines: z
							.union([
								z.array(
									z.strictObject({
										title: z.json(),
										rate: z.json(),
										price: z.json(),
									}),
								),
								z.string(),
							])
							.optional(),
						refunds: z
							.union([
								z.array(
									z.strictObject({
										external_id: z.json().optional(),
										type: z.json(),
										amount: z.json(),
										line_item: z.json().optional(),
										created_at: z.json().optional(),
										updated_at: z.json().optional(),
									}),
								),
								z.string(),
							])
							.optional(),
						discounts: z
							.union([
								z.array(
									z.strictObject({
										external_id: z.json().optional(),
										discount_type: z.json().optional(),
										discount_relation: z.json().optional(),
										name: z.json().optional(),
										code: z.json().optional(),
										reason: z.json().optional(),
										rate: z.json().optional(),
										tax_adjustment_money: z.json().optional(),
										net_adjustment_money: z.json().optional(),
									}),
								),
								z.string(),
							])
							.optional(),
						duties: z
							.union([
								z.array(
									z.strictObject({
										hs_code: z.json().optional(),
										country_of_origin: z.json().optional(),
										price: z.json().optional(),
										tax_lines: z.json().optional(),
									}),
								),
								z.string(),
							])
							.optional(),
						metadata: z
							.array(z.strictObject({ key: z.string(), value: z.string() }))
							.optional(),
					}),
				),
				fulfillments: z
					.array(
						z.strictObject({
							external_id: z.string().optional(),
							status: z.enum([
								'success',
								'failure',
								'cancelled',
								'pending',
								'open',
								'error',
							]),
							fulfilled_at: z.string().optional(),
							delivered_at: z.string().optional(),
							shipping_carrier: z.string().optional(),
							location: z.string().optional(),
							fulfillment_line_items: z
								.array(
									z.strictObject({
										external_id: z.string().optional(),
										order_line_item_external_id: z.string().optional(),
										quantity: z.int().optional(),
									}),
								)
								.optional(),
							tracking_numbers: z.array(z.string()).optional(),
						}),
					)
					.optional(),
				source: z.strictObject({ name: z.string() }),
				tags: z.array(z.string()).optional(),
				created_at: z.string(),
				updated_at: z.union([z.string(), z.string()]).optional(),
				cancelled_at: z.union([z.string(), z.string()]).optional(),
				financial_status: z.string().optional(),
				cancel_reason: z.string().optional(),
				processed_at: z.union([z.string(), z.string()]).optional(),
				browser_ip: z.union([z.string(), z.string(), z.string()]).optional(),
				client_details_user_agent: z.string().optional(),
				total_tip_received: z.string().optional(),
				metadata: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.optional(),
				fees: z
					.array(
						z.strictObject({
							name: z.string(),
							amount: z.strictObject({
								amount: z.int(),
								currency_code: z.string(),
							}),
							presentment_amount: z.string().optional(),
							tax: z.string().optional(),
							accepted_offer_mode: z.array(z.string()).optional(),
							external_id: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			order: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					name: z.string().nullish(),
					secondary_identifier: z.string().nullish(),
					source: z.string().nullish(),
					sales_channel: z.string().nullish(),
					status: z.string().nullish(),
					taxes_included: z.boolean().nullish(),
					created_at: z.json().nullish(),
					updated_at: z.json().nullish(),
					financial_status: z.string().nullish(),
					cancel_reason: z.string().nullish(),
					processed_at: z.json().nullish(),
					browser_ip: z.json().nullish(),
					client_details_user_agent: z.string().nullish(),
					total_tip_received: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/orders`, method: 'PUT', body: a.body }),
	),
	'outgoingWebhooks.createWebhook': operation(
		'Create Webhook',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				topic: z.enum([
					'return',
					'return.processing',
					'label',
					'restock',
					'label.request',
					'giftcard',
					'happy.returns.shipment',
					'ship-by-loop.shipment',
				]),
				trigger: z.enum([
					'return.created',
					'return.updated',
					'return.closed',
					'return.processing.failed',
					'label.created',
					'label.updated',
					'restock.requested',
					'label.request.issued',
					'label.request.cancelled',
					'giftcard.requested',
					'shipment.processed',
					'ship-by-loop.services.requested',
					'ship-by-loop.purchase.requested',
					'ship-by-loop.cancellation.requested',
				]),
				url: z.string(),
				status: z.enum(['active', 'inactive']).optional(),
			}),
		}),
		z.looseObject({
			id: z.int(),
			shop_id: z.int().nullish(),
			topic: z.string().nullish(),
			trigger: z.string().nullish(),
			url: z.string().nullish(),
			status: z.string().nullish(),
		}),
		(a) => ({ path: `/api/2026-10/webhooks`, method: 'POST', body: a.body }),
	),
	'outgoingWebhooks.deleteWebhook': operation(
		'Delete Webhook',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'outgoingWebhooks.patchWebhook': operation(
		'Update Webhook',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				topic: z.enum([
					'return',
					'return.processing',
					'label',
					'restock',
					'label.request',
					'giftcard',
					'happy.returns.shipment',
					'ship-by-loop.shipment',
				]),
				trigger: z.enum([
					'return.created',
					'return.updated',
					'return.closed',
					'return.processing.failed',
					'label.created',
					'label.updated',
					'restock.requested',
					'label.request.issued',
					'label.request.cancelled',
					'giftcard.requested',
					'shipment.processed',
					'ship-by-loop.services.requested',
					'ship-by-loop.purchase.requested',
					'ship-by-loop.cancellation.requested',
				]),
				url: z.string(),
				status: z.enum(['active', 'inactive']),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
			empty: 204,
		}),
	),
	'outgoingWebhooks.updateWebhook': operation(
		'Update Webhook',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				topic: z.enum([
					'return',
					'return.processing',
					'label',
					'restock',
					'label.request',
					'giftcard',
					'happy.returns.shipment',
					'ship-by-loop.shipment',
				]),
				trigger: z.enum([
					'return.created',
					'return.updated',
					'return.closed',
					'return.processing.failed',
					'label.created',
					'label.updated',
					'restock.requested',
					'label.request.issued',
					'label.request.cancelled',
					'giftcard.requested',
					'shipment.processed',
					'ship-by-loop.services.requested',
					'ship-by-loop.purchase.requested',
					'ship-by-loop.cancellation.requested',
				]),
				url: z.string(),
				status: z.enum(['active', 'inactive']),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/api/2026-10/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
			empty: 204,
		}),
	),
	'products.deleteProduct': operation(
		'Delete Product',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ id: z.int(), success: z.boolean().nullish() }),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'products.deleteProductByExternalId': operation(
		'Delete Product by External ID',
		'destructive',
		z.strictObject({ externalId: segment }),
		z.looseObject({
			id: z.int(),
			external_id: z.string(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/products/external/${encodeURIComponent(a['externalId'])}`,
			method: 'DELETE',
		}),
	),
	'products.deleteProductVariant': operation(
		'Delete Product Variant',
		'destructive',
		z.strictObject({ productId: segment, id: segment }),
		z.looseObject({ id: z.int(), success: z.boolean().nullish() }),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'products.deleteProductVariantByExternalId': operation(
		'Delete Product Variant by External ID',
		'destructive',
		z.strictObject({ productExternalId: segment, externalId: segment }),
		z.looseObject({
			id: z.int(),
			external_id: z.string(),
			success: z.boolean(),
		}),
		(a) => ({
			path: `/api/2026-10/products/external/${encodeURIComponent(a['productExternalId'])}/product-variants/${encodeURIComponent(a['externalId'])}`,
			method: 'DELETE',
		}),
	),
	'products.replaceProductVariant': operation(
		'Replace Product Variant',
		'destructive',
		z.strictObject({
			productId: segment,
			id: segment,
			body: z.strictObject({
				external_id: z.string().optional(),
				sku: z.string().optional(),
				name: z.string(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				price: z.string().optional(),
				images: z.array(z.url()).optional(),
				options: z
					.array(z.strictObject({ position: z.int(), value: z.string() }))
					.optional(),
				logistics_information: z.string().optional(),
				dimensions: z.string().optional(),
				locale_data: z
					.array(z.strictObject({ locale: z.string(), name: z.string() }))
					.optional(),
			}),
		}),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'products.updateProduct': operation(
		'Update Product',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				name: z.string(),
				source: z.string().optional(),
				external_id: z.string().optional(),
				sales_channel: z.string(),
				sku: z.string().optional(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				description: z.string().optional(),
				type: z.string().optional(),
				vendor: z.string().optional(),
				price: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				options: z
					.array(
						z.strictObject({
							position: z.int(),
							values: z.array(z.string()),
							name: z.string(),
						}),
					)
					.optional(),
				images: z.array(z.url()).optional(),
				tags: z.array(z.string()).optional(),
				is_gift_card: z.boolean().optional(),
				locale_data: z
					.array(
						z.strictObject({
							locale: z.string(),
							name: z.string(),
							description: z.string().optional(),
							options: z
								.array(
									z.strictObject({
										position: z.int(),
										name: z.string(),
										values: z.record(z.string(), z.json()),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			product: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					vendor: z.string().nullish(),
					price: z.json().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.string().nullish(),
					default_variant_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'products.upsertProduct': operation(
		'Upsert Product',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				external_id: z.string(),
				sales_channel: z.string(),
				sku: z.string().optional(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				description: z.string().optional(),
				type: z.string().optional(),
				vendor: z.string().optional(),
				price: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				options: z
					.array(
						z.strictObject({
							position: z.int(),
							values: z.array(z.string()),
							name: z.string(),
						}),
					)
					.optional(),
				images: z.array(z.url()).optional(),
				tags: z.array(z.string()).optional(),
				source: z.string().optional(),
				is_gift_card: z.boolean().optional(),
				locale_data: z
					.array(
						z.strictObject({
							locale: z.string(),
							name: z.string(),
							description: z.string().optional(),
							options: z
								.array(
									z.strictObject({
										position: z.int(),
										name: z.string(),
										values: z.record(z.string(), z.json()),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			product: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sales_channel: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					vendor: z.string().nullish(),
					price: z.json().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.string().nullish(),
					default_variant_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/api/2026-10/products`, method: 'PUT', body: a.body }),
	),
	'products.upsertProductVariant': operation(
		'Upsert Product Variant',
		'destructive',
		z.strictObject({
			productId: segment,
			body: z.strictObject({
				external_id: z.string(),
				sku: z.string().optional(),
				name: z.string(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				price: z.string().optional(),
				images: z.array(z.url()).optional(),
				options: z
					.array(z.strictObject({ position: z.int(), value: z.string() }))
					.optional(),
				logistics_information: z.string().optional(),
				dimensions: z.string().optional(),
				locale_data: z
					.array(z.strictObject({ locale: z.string(), name: z.string() }))
					.optional(),
			}),
		}),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/${encodeURIComponent(a['productId'])}/product-variants`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'products.upsertProductVariantByProductExternalId': operation(
		'Upsert Product Variant by Product External ID',
		'destructive',
		z.strictObject({
			productExternalId: segment,
			body: z.strictObject({
				external_id: z.string(),
				sku: z.string().optional(),
				name: z.string(),
				weight_grams: z.int().optional(),
				barcode: z.string().optional(),
				price: z.string().optional(),
				images: z.array(z.url()).optional(),
				options: z
					.array(z.strictObject({ position: z.int(), value: z.string() }))
					.optional(),
				logistics_information: z.string().optional(),
				dimensions: z.string().optional(),
				locale_data: z
					.array(z.strictObject({ locale: z.string(), name: z.string() }))
					.optional(),
			}),
		}),
		z.looseObject({
			product_variant: z
				.looseObject({
					id: z.int(),
					external_id: z.string().nullish(),
					sku: z.string().nullish(),
					name: z.string().nullish(),
					weight_grams: z.int().nullish(),
					barcode: z.string().nullish(),
					product: z.json().nullish(),
					price: z.json().nullish(),
					logistics_information: z.json().nullish(),
					dimensions: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/api/2026-10/products/external/${encodeURIComponent(a['productExternalId'])}/product-variants`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'returns.cancelReturn': operation(
		'Cancel Return',
		'destructive',
		z.strictObject({ id: segment }),
		z.boolean(),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/cancel`,
			method: 'POST',
		}),
	),
	'returns.closeReturn': operation(
		'Close Return',
		'destructive',
		z.strictObject({ id: segment }),
		z.boolean(),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/close`,
			method: 'POST',
		}),
	),
	'returns.createReturnDeepLink': operation(
		'Create Return Deep Link',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				zip: z.string(),
				gift: z.boolean().optional(),
			}),
		}),
		z.looseObject({ url: z.string() }),
		(a) => ({ path: `/api/2026-10/order/link`, method: 'POST', body: a.body }),
	),
	'returns.createReturnDeepLinkWithQrCode': operation(
		'Create Return Deep Link with QR Code',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				zip: z.string(),
				gift: z.boolean().optional(),
				type: z.enum(['png', 'eps', 'svg']).optional(),
				size: z.int().optional(),
			}),
		}),
		z.looseObject({ qr: z.string(), deeplink_url: z.string().nullish() }),
		(a) => ({ path: `/api/2026-10/order/qr`, method: 'POST', body: a.body }),
	),
	'returns.createReturnNote': operation(
		'Create Return Note',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ content: z.string() }),
		}),
		z.boolean(),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/note`,
			method: 'POST',
			body: a.body,
		}),
	),
	'returns.flagReturn': operation(
		'Flag Return',
		'destructive',
		z.strictObject({ id: segment }),
		z.boolean(),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/flag`,
			method: 'POST',
		}),
	),
	'returns.processReturn': operation(
		'Process Return',
		'destructive',
		z.strictObject({ id: segment }),
		z.boolean(),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/process`,
			method: 'POST',
		}),
	),
	'returns.removeLineItems': operation(
		'Remove Line Items',
		'destructive',
		z.strictObject({ id: segment, line_item_id: z.string() }),
		z.boolean(),
		(a) => ({
			path: `/api/2026-10/warehouse/return/${encodeURIComponent(a['id'])}/remove`,
			query: { line_item_id: a['line_item_id'] },
			method: 'POST',
		}),
	),
};
export const loopreturnsEndpoints = {
	returns: {
		getDetailedReturnsList:
			operations['returns.getDetailedReturnsList'].endpoint,
		getAdvancedShippingNotice:
			operations['returns.getAdvancedShippingNotice'].endpoint,
		getReturnDetails: operations['returns.getReturnDetails'].endpoint,
		getReturnNotes: operations['returns.getReturnNotes'].endpoint,
		cancelReturn: operations['returns.cancelReturn'].endpoint,
		closeReturn: operations['returns.closeReturn'].endpoint,
		createReturnDeepLink: operations['returns.createReturnDeepLink'].endpoint,
		createReturnDeepLinkWithQrCode:
			operations['returns.createReturnDeepLinkWithQrCode'].endpoint,
		createReturnNote: operations['returns.createReturnNote'].endpoint,
		flagReturn: operations['returns.flagReturn'].endpoint,
		processReturn: operations['returns.processReturn'].endpoint,
		removeLineItems: operations['returns.removeLineItems'].endpoint,
	},
	bulkOperations: {
		getBulkOperation: operations['bulkOperations.getBulkOperation'].endpoint,
		listBulkOperationJobs:
			operations['bulkOperations.listBulkOperationJobs'].endpoint,
		listBulkOperations:
			operations['bulkOperations.listBulkOperations'].endpoint,
		createBulkOperation:
			operations['bulkOperations.createBulkOperation'].endpoint,
	},
	carts: {
		createCart: operations['carts.createCart'].endpoint,
		getCart: operations['carts.getCart'].endpoint,
		updateCart: operations['carts.updateCart'].endpoint,
		deleteCart: operations['carts.deleteCart'].endpoint,
	},
	checkoutPlus: {
		analyzeCart: operations['checkoutPlus.analyzeCart'].endpoint,
	},
	collections: {
		attachProductToCollection:
			operations['collections.attachProductToCollection'].endpoint,
		attachProductToCollectionByExternalId:
			operations['collections.attachProductToCollectionByExternalId'].endpoint,
		createCollection: operations['collections.createCollection'].endpoint,
		getCollection: operations['collections.getCollection'].endpoint,
		getCollectionByExternalId:
			operations['collections.getCollectionByExternalId'].endpoint,
		listCollections: operations['collections.listCollections'].endpoint,
		patchCollection: operations['collections.patchCollection'].endpoint,
		deleteCollection: operations['collections.deleteCollection'].endpoint,
		deleteCollectionByExternalId:
			operations['collections.deleteCollectionByExternalId'].endpoint,
		deleteProductFromCollection:
			operations['collections.deleteProductFromCollection'].endpoint,
		deleteProductFromCollectionByExternalId:
			operations['collections.deleteProductFromCollectionByExternalId']
				.endpoint,
		updateCollection: operations['collections.updateCollection'].endpoint,
		upsertCollection: operations['collections.upsertCollection'].endpoint,
	},
	customers: {
		createCustomer: operations['customers.createCustomer'].endpoint,
		getCustomer: operations['customers.getCustomer'].endpoint,
		getCustomerByExternalId:
			operations['customers.getCustomerByExternalId'].endpoint,
		listCustomers: operations['customers.listCustomers'].endpoint,
		patchCustomer: operations['customers.patchCustomer'].endpoint,
		deleteCustomer: operations['customers.deleteCustomer'].endpoint,
		deleteCustomerByExternalId:
			operations['customers.deleteCustomerByExternalId'].endpoint,
		redactCustomer: operations['customers.redactCustomer'].endpoint,
		updateCustomer: operations['customers.updateCustomer'].endpoint,
		upsertCustomer: operations['customers.upsertCustomer'].endpoint,
	},
	destinations: {
		createDestination: operations['destinations.createDestination'].endpoint,
		getAllDestinations: operations['destinations.getAllDestinations'].endpoint,
		getDestination: operations['destinations.getDestination'].endpoint,
		deleteDestination: operations['destinations.deleteDestination'].endpoint,
		updateDestination: operations['destinations.updateDestination'].endpoint,
	},
	draftReturns: {
		getDraftReturn: operations['draftReturns.getDraftReturn'].endpoint,
		getDraftReturnOrderItems:
			operations['draftReturns.getDraftReturnOrderItems'].endpoint,
		getDraftReturnTotals:
			operations['draftReturns.getDraftReturnTotals'].endpoint,
		listDraftReturns: operations['draftReturns.listDraftReturns'].endpoint,
		acceptReturnPolicy: operations['draftReturns.acceptReturnPolicy'].endpoint,
		addCartItem: operations['draftReturns.addCartItem'].endpoint,
		addReturningItem: operations['draftReturns.addReturningItem'].endpoint,
		addReturningItemExchangeItem:
			operations['draftReturns.addReturningItemExchangeItem'].endpoint,
		addReturningItemUserInput:
			operations['draftReturns.addReturningItemUserInput'].endpoint,
		cancelDraftReturn: operations['draftReturns.cancelDraftReturn'].endpoint,
		createPaymentIntent:
			operations['draftReturns.createPaymentIntent'].endpoint,
		deletePaymentIntent:
			operations['draftReturns.deletePaymentIntent'].endpoint,
		finalizeItems: operations['draftReturns.finalizeItems'].endpoint,
		initializeDraftReturn:
			operations['draftReturns.initializeDraftReturn'].endpoint,
		removeCartItem: operations['draftReturns.removeCartItem'].endpoint,
		removeReturningItem:
			operations['draftReturns.removeReturningItem'].endpoint,
		selectReturnMethod: operations['draftReturns.selectReturnMethod'].endpoint,
		selectReturnMethodCarrier:
			operations['draftReturns.selectReturnMethodCarrier'].endpoint,
		setAddress: operations['draftReturns.setAddress'].endpoint,
		setCart: operations['draftReturns.setCart'].endpoint,
		setCreditType: operations['draftReturns.setCreditType'].endpoint,
		setCustomer: operations['draftReturns.setCustomer'].endpoint,
		setLanguage: operations['draftReturns.setLanguage'].endpoint,
		setPresentmentCurrency:
			operations['draftReturns.setPresentmentCurrency'].endpoint,
		setProcessingType: operations['draftReturns.setProcessingType'].endpoint,
		setReturningItemReturnReason:
			operations['draftReturns.setReturningItemReturnReason'].endpoint,
		setReturningItemReturnType:
			operations['draftReturns.setReturningItemReturnType'].endpoint,
		submitDraftReturn: operations['draftReturns.submitDraftReturn'].endpoint,
		unfinalizeItems: operations['draftReturns.unfinalizeItems'].endpoint,
		unsetCreditType: operations['draftReturns.unsetCreditType'].endpoint,
	},
	happyReturnsShipmentItems: {
		getShipment: operations['happyReturnsShipmentItems.getShipment'].endpoint,
		getShipmentItems:
			operations['happyReturnsShipmentItems.getShipmentItems'].endpoint,
		getShipments: operations['happyReturnsShipmentItems.getShipments'].endpoint,
	},
	inventories: {
		getInventory: operations['inventories.getInventory'].endpoint,
		getInventoryByExternalIds:
			operations['inventories.getInventoryByExternalIds'].endpoint,
		listInventories: operations['inventories.listInventories'].endpoint,
		upsertInventoryViaPatch:
			operations['inventories.upsertInventoryViaPatch'].endpoint,
		upsertInventoryViaPost:
			operations['inventories.upsertInventoryViaPost'].endpoint,
		deleteInventory: operations['inventories.deleteInventory'].endpoint,
		deleteInventoryByExternalIds:
			operations['inventories.deleteInventoryByExternalIds'].endpoint,
		upsertInventory: operations['inventories.upsertInventory'].endpoint,
		upsertInventoryByExternalIds:
			operations['inventories.upsertInventoryByExternalIds'].endpoint,
	},
	labels: {
		getLabelRequest: operations['labels.getLabelRequest'].endpoint,
		listLabelRequests: operations['labels.listLabelRequests'].endpoint,
		createLabelRequestError:
			operations['labels.createLabelRequestError'].endpoint,
		createLabelRequestLabel:
			operations['labels.createLabelRequestLabel'].endpoint,
		generateLabel: operations['labels.generateLabel'].endpoint,
		regenerateLabel: operations['labels.regenerateLabel'].endpoint,
		updateLabelStatus: operations['labels.updateLabelStatus'].endpoint,
	},
	listings: {
		createAllowlistItem: operations['listings.createAllowlistItem'].endpoint,
		createBlocklistItem: operations['listings.createBlocklistItem'].endpoint,
		getAllowlistItem: operations['listings.getAllowlistItem'].endpoint,
		getBlocklistItem: operations['listings.getBlocklistItem'].endpoint,
		listAllowlistItems: operations['listings.listAllowlistItems'].endpoint,
		listBlocklistItems: operations['listings.listBlocklistItems'].endpoint,
		deleteAllowlistItem: operations['listings.deleteAllowlistItem'].endpoint,
		deleteBlocklistItem: operations['listings.deleteBlocklistItem'].endpoint,
	},
	locations: {
		createLocation: operations['locations.createLocation'].endpoint,
		getLocation: operations['locations.getLocation'].endpoint,
		getLocationByExternalId:
			operations['locations.getLocationByExternalId'].endpoint,
		listLocations: operations['locations.listLocations'].endpoint,
		patchLocation: operations['locations.patchLocation'].endpoint,
		deleteLocation: operations['locations.deleteLocation'].endpoint,
		deleteLocationByExternalId:
			operations['locations.deleteLocationByExternalId'].endpoint,
		updateLocation: operations['locations.updateLocation'].endpoint,
		upsertLocation: operations['locations.upsertLocation'].endpoint,
	},
	orders: {
		getOrder: operations['orders.getOrder'].endpoint,
		getOrderByExternalId: operations['orders.getOrderByExternalId'].endpoint,
		listOrders: operations['orders.listOrders'].endpoint,
		createOrder: operations['orders.createOrder'].endpoint,
		deleteOrder: operations['orders.deleteOrder'].endpoint,
		deleteOrderByExternalId:
			operations['orders.deleteOrderByExternalId'].endpoint,
		lookupOrderReturnEligibilityByName:
			operations['orders.lookupOrderReturnEligibilityByName'].endpoint,
		updateOrder: operations['orders.updateOrder'].endpoint,
		upsertOrder: operations['orders.upsertOrder'].endpoint,
	},
	outgoingWebhooks: {
		getSampleWebhook: operations['outgoingWebhooks.getSampleWebhook'].endpoint,
		getWebhooks: operations['outgoingWebhooks.getWebhooks'].endpoint,
		createWebhook: operations['outgoingWebhooks.createWebhook'].endpoint,
		deleteWebhook: operations['outgoingWebhooks.deleteWebhook'].endpoint,
		patchWebhook: operations['outgoingWebhooks.patchWebhook'].endpoint,
		updateWebhook: operations['outgoingWebhooks.updateWebhook'].endpoint,
	},
	products: {
		createProduct: operations['products.createProduct'].endpoint,
		createProductVariant: operations['products.createProductVariant'].endpoint,
		getAllProductVariants:
			operations['products.getAllProductVariants'].endpoint,
		getProduct: operations['products.getProduct'].endpoint,
		getProductByExternalId:
			operations['products.getProductByExternalId'].endpoint,
		getProductVariantByExternalId:
			operations['products.getProductVariantByExternalId'].endpoint,
		getProductVariantDetails:
			operations['products.getProductVariantDetails'].endpoint,
		listProducts: operations['products.listProducts'].endpoint,
		patchProduct: operations['products.patchProduct'].endpoint,
		updateProductVariants:
			operations['products.updateProductVariants'].endpoint,
		deleteProduct: operations['products.deleteProduct'].endpoint,
		deleteProductByExternalId:
			operations['products.deleteProductByExternalId'].endpoint,
		deleteProductVariant: operations['products.deleteProductVariant'].endpoint,
		deleteProductVariantByExternalId:
			operations['products.deleteProductVariantByExternalId'].endpoint,
		replaceProductVariant:
			operations['products.replaceProductVariant'].endpoint,
		updateProduct: operations['products.updateProduct'].endpoint,
		upsertProduct: operations['products.upsertProduct'].endpoint,
		upsertProductVariant: operations['products.upsertProductVariant'].endpoint,
		upsertProductVariantByProductExternalId:
			operations['products.upsertProductVariantByProductExternalId'].endpoint,
	},
	dispositioning: {
		assessDispositions:
			operations['dispositioning.assessDispositions'].endpoint,
		gradeItems: operations['dispositioning.gradeItems'].endpoint,
	},
	fraudReports: {
		createFraudReport: operations['fraudReports.createFraudReport'].endpoint,
		deleteFraudReport: operations['fraudReports.deleteFraudReport'].endpoint,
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
export const loopreturnsEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const loopreturnsEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const loopreturnsEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const loopreturnsEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
