// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'account.get': define(
		'GET',
		'/v2/identity/whoami',
		{},
		z.looseObject({
			identity: z
				.union([
					z.looseObject({
						kind: z.string().nullish(),
						account_id: z.number().nullish(),
						program_id: z.number().nullish(),
						scopes: z.array(z.string()).nullish(),
						integration: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									kind: z.unknown().nullish(),
									enabled: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
					z.looseObject({
						kind: z.string().nullish(),
						account_id: z.number().nullish(),
						program_id: z.number().nullish(),
						oauth_client_id: z.string().nullish(),
						scopes: z.array(z.string()).nullish(),
					}),
					z.looseObject({
						kind: z.string().nullish(),
						account_id: z.number().nullish(),
						site_id: z.number().nullish(),
					}),
				])
				.nullish(),
		}),
		{},
	),
	'activities.list': define(
		'GET',
		'/v2/activities',
		{
			since_id: z.int().min(0).optional(),
			limit: z.int().min(1).max(500).optional(),
			page: z.int().min(1).optional(),
			cursor: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
		},
		z.looseObject({
			activities: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						merchant_id: z.unknown().nullish(),
						value: z.number().nullish(),
						state: z.string().nullish(),
						customer: z
							.looseObject({
								id: z.number().nullish(),
								merchant_id: z.string().nullish(),
								email: z.unknown().nullish(),
								points_pending: z.number().nullish(),
								points_approved: z.number().nullish(),
								points_spent: z.number().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						rule: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								title: z.unknown().nullish(),
							})
							.nullish(),
						flow: z
							.looseObject({
								id: z.number().nullish(),
								journey_id: z.number().nullish(),
								name: z.string().nullish(),
								block_id: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			cursor: z
				.looseObject({
					prev: z.union([z.string(), z.null()]).nullish(),
					next: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'since_id',
				'limit',
				'page',
				'cursor',
				'created_at_min',
				'created_at_max',
			],
		},
	),
	'activities.create': define(
		'POST',
		'/v2/activities',
		{
			site_id: z.number().optional(),
			body: z.strictObject({
				name: z.string(),
				customer_id: z.union([z.number(), z.string()]),
				customer_email: z.string(),
				merchant_id: z.union([z.string(), z.null()]).optional(),
				properties: z
					.union([
						z.strictObject({ url: z.string() }),
						z.record(z.string(), z.json()),
					])
					.optional(),
				ip_address: z.union([z.string(), z.null()]).optional(),
				user_agent: z.union([z.string(), z.null()]).optional(),
				date: z.union([z.string(), z.null()]).optional(),
				referral_id: z.union([z.string(), z.null()]).optional(),
				tracking_id: z.union([z.string(), z.null()]).optional(),
				guest: z.union([z.boolean(), z.null()]).optional(),
				state: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.never(),
		{ body: 'body', query: ['site_id'] },
	),
	'activities.updateByName': define(
		'PUT',
		'/v2/activities/{name}/{merchant_id}',
		{
			name: z.string().min(1),
			merchant_id: z.string().min(1),
			body: z.strictObject({ state: z.enum(['approved', 'declined', 'void']) }),
		},
		z.never(),
		{ body: 'body' },
	),
	'activities.update': define(
		'PUT',
		'/v2/activities/{id}',
		{
			id: z.number().min(1),
			body: z.strictObject({ state: z.enum(['approved', 'declined', 'void']) }),
		},
		z.never(),
		{ body: 'body' },
	),
	'orders.list': define(
		'GET',
		'/v2/orders',
		{
			since_id: z.int().min(0).optional(),
			limit: z.int().min(1).max(500).optional(),
			page: z.int().min(1).optional(),
			cursor: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			updated_at_max: z.string().optional(),
		},
		z.looseObject({
			orders: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						merchant_id: z.string().nullish(),
						merchant_number: z.string().nullish(),
						total: z.string().nullish(),
						total_tax: z.string().nullish(),
						total_shipping: z.string().nullish(),
						total_discounts: z.string().nullish(),
						total_paid: z.string().nullish(),
						total_refunded: z.string().nullish(),
						payment_status: z.string().nullish(),
						fulfillment_status: z.string().nullish(),
						refund_status: z.string().nullish(),
						cancellation_status: z.string().nullish(),
						metadata: z
							.looseObject({
								shopify_source_url: z.string().nullish(),
								shopify_source_name: z.string().nullish(),
								shopify_location_id: z.unknown().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									merchant_id: z.unknown().nullish(),
									email: z.unknown().nullish(),
									points_pending: z.unknown().nullish(),
									points_approved: z.unknown().nullish(),
									points_spent: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
				)
				.nullish(),
			cursor: z
				.looseObject({
					prev: z.union([z.string(), z.null()]).nullish(),
					next: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'since_id',
				'limit',
				'page',
				'cursor',
				'created_at_min',
				'created_at_max',
				'updated_at_min',
				'updated_at_max',
			],
		},
	),
	'orders.create': define(
		'POST',
		'/v2/orders',
		{
			site_id: z.number().optional(),
			body: z.strictObject({
				customer_id: z.union([z.union([z.string(), z.number()]), z.null()]),
				customer_email: z.string(),
				merchant_id: z.union([z.string(), z.number()]),
				total: z.union([z.string(), z.number()]),
				total_shipping: z.union([z.string(), z.number()]),
				total_paid: z
					.union([z.union([z.string(), z.number()]), z.null()])
					.optional(),
				payment_status: z.enum(['not_paid', 'partially_paid', 'paid']),
				merchant_number: z
					.union([z.union([z.string(), z.number()]), z.null()])
					.optional(),
				number: z
					.union([z.union([z.string(), z.number()]), z.null()])
					.optional(),
				discount_codes: z
					.union([
						z.union([
							z.array(
								z.union([
									z.strictObject({
										code: z.union([z.string(), z.null()]).optional(),
										amount: z
											.union([z.union([z.string(), z.number()]), z.null()])
											.optional(),
									}),
									z.string(),
								]),
							),
							z.strictObject({
								code: z.union([z.string(), z.null()]).optional(),
								amount: z
									.union([z.union([z.string(), z.number()]), z.null()])
									.optional(),
							}),
						]),
						z.null(),
					])
					.optional(),
				claimed_reward_ids: z.union([z.array(z.number()), z.null()]).optional(),
				date: z.string().optional(),
				ip_address: z
					.union([z.union([z.string(), z.boolean()]), z.null()])
					.optional(),
				user_agent: z.string().optional(),
				referral_id: z.string().optional(),
				tracking_id: z.string().optional(),
				guest: z
					.union([z.boolean(), z.literal('1'), z.literal('0'), z.null()])
					.optional(),
				line_items: z
					.array(
						z.strictObject({
							product_id: z.string().min(1),
							variant_id: z.string().min(1).optional(),
							sku: z.string().optional(),
							title: z.string(),
							quantity: z.int().min(1),
							unit_price: z.string(),
							total_discount: z.string().optional(),
							total_tax: z.string().optional(),
						}),
					)
					.max(500)
					.optional(),
				taxes_included: z.boolean().optional(),
			}),
		},
		z.string(),
		{ body: 'body', query: ['site_id'] },
	),
	'orders.get': define(
		'GET',
		'/v2/orders/{merchant_id}',
		{ merchant_id: z.string().min(1) },
		z.looseObject({
			cancellation_status: z.string().nullish(),
			merchant_id: z.string().nullish(),
			payment_status: z.string().nullish(),
			refund_status: z.string().nullish(),
			total_paid: z.string().nullish(),
			total_shipping: z.string().nullish(),
			total: z.string().nullish(),
			merchant_created_at: z.string().nullish(),
			merchant_updated_at: z.string().nullish(),
			payments: z
				.array(
					z.looseObject({
						amount: z.string().nullish(),
						created_at: z.string().nullish(),
						gateway: z.string().nullish(),
					}),
				)
				.nullish(),
			refunds: z
				.array(
					z.looseObject({
						amount: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'orders.update': define(
		'PUT',
		'/v2/orders/{merchant_id}',
		{
			merchant_id: z.string().min(1),
			body: z.strictObject({
				payment_status: z.enum(['not_paid', 'partially_paid', 'paid']),
				refund_status: z.enum([
					'not_refunded',
					'partially_refunded',
					'refunded',
				]),
				cancellation_status: z.enum(['cancelled', 'not_cancelled']),
				total_paid: z.union([z.string(), z.number()]),
				total_refunded: z.union([z.string(), z.number()]),
				$magento_payload: z.json().optional(),
			}),
		},
		z.never(),
		{ body: 'body' },
	),
	'transactions.list': define(
		'GET',
		'/v2/transactions',
		{
			type: z.enum(['csv', 'json']).optional(),
			since_id: z.int().min(0).optional(),
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().optional(),
			customer_id: z.number().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
		},
		z.union([
			z.looseObject({
				transactions: z
					.array(
						z.union([
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								activity: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								adjustment: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								expiry: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								claimed_reward: z.unknown().nullish(),
							}),
						]),
					)
					.nullish(),
				cursor: z
					.looseObject({
						prev: z.unknown().nullish(),
						next: z.unknown().nullish(),
					})
					.nullish(),
			}),
			z.string(),
		]),
		{
			query: [
				'type',
				'since_id',
				'limit',
				'cursor',
				'customer_id',
				'created_at_min',
				'created_at_max',
			],
		},
	),
	'customers.list': define(
		'GET',
		'/v2/customers',
		{
			since_id: z.int().min(0).optional(),
			limit: z.int().min(1).max(500).optional(),
			page: z.int().min(1).optional(),
			sort_field: z.enum(['id', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			cursor: z.string().optional(),
			email: z.string().optional(),
			phone: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			updated_at_max: z.string().optional(),
		},
		z.looseObject({
			customers: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						merchant_id: z.string().nullish(),
						email: z.unknown().nullish(),
						phone: z.unknown().nullish(),
						points_approved: z.number().nullish(),
						points_pending: z.number().nullish(),
						points_spent: z.number().nullish(),
						properties: z.record(z.string(), z.unknown()).nullish(),
						metadata: z
							.looseObject({ shopify_source_url: z.string().nullish() })
							.nullish(),
						rewards_claimed: z.number().nullish(),
						blocked: z.boolean().nullish(),
						guest: z.boolean().nullish(),
						enrolled: z.boolean().nullish(),
						enrolled_at: z.unknown().nullish(),
						referral_id: z.unknown().nullish(),
						referred_by: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									merchant_id: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						loyalty_tier_membership: z
							.union([
								z.looseObject({
									started_at: z.unknown().nullish(),
									expires_at: z.unknown().nullish(),
									manual: z.unknown().nullish(),
									loyalty_tier: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						insights_segment: z.union([z.string(), z.null()]).nullish(),
						birthday: z.unknown().nullish(),
						referral_url: z.string().nullish(),
						receipt_upload_url: z.unknown().nullish(),
						loyalty_pass_url: z.unknown().nullish(),
						loyalty_pass_installed: z.boolean().nullish(),
						points_expiring_next: z.unknown().nullish(),
						points_expiry_date: z.unknown().nullish(),
						linked_merchant_ids: z.array(z.string()).nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			cursor: z
				.looseObject({
					prev: z.union([z.string(), z.null()]).nullish(),
					next: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'since_id',
				'limit',
				'page',
				'sort_field',
				'sort_direction',
				'cursor',
				'email',
				'phone',
				'created_at_min',
				'created_at_max',
				'updated_at_min',
				'updated_at_max',
			],
		},
	),
	'customers.update': define(
		'PATCH',
		'/v2/customers/{merchant_id}',
		{
			merchant_id: z.string().min(1),
			body: z.strictObject({
				customer: z.strictObject({
					birthday: z.string().optional(),
					blocked: z.boolean().optional(),
				}),
			}),
		},
		z.looseObject({
			customer: z
				.looseObject({
					id: z.number().nullish(),
					merchant_id: z.string().nullish(),
					email: z.union([z.string(), z.null()]).nullish(),
					phone: z.union([z.string(), z.null()]).nullish(),
					points_approved: z.number().nullish(),
					points_pending: z.number().nullish(),
					points_spent: z.number().nullish(),
					properties: z.record(z.string(), z.unknown()).nullish(),
					metadata: z
						.looseObject({ shopify_source_url: z.string().nullish() })
						.nullish(),
					rewards_claimed: z.number().nullish(),
					rewards_used: z.union([z.number(), z.null()]).nullish(),
					blocked: z.boolean().nullish(),
					guest: z.boolean().nullish(),
					enrolled: z.boolean().nullish(),
					enrolled_at: z.union([z.string(), z.null()]).nullish(),
					referral_id: z.union([z.string(), z.null()]).nullish(),
					referred_by: z
						.union([
							z.looseObject({
								id: z.number().nullish(),
								merchant_id: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					loyalty_tier_membership: z
						.union([
							z.looseObject({
								started_at: z.string().nullish(),
								expires_at: z.unknown().nullish(),
								manual: z.unknown().nullish(),
								loyalty_tier: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										number: z.unknown().nullish(),
										default: z.unknown().nullish(),
										hidden: z.unknown().nullish(),
										lower_bound: z.unknown().nullish(),
										upper_bound: z.unknown().nullish(),
										position: z.unknown().nullish(),
									})
									.nullish(),
							}),
							z.null(),
						])
						.nullish(),
					tier_eligibility: z
						.union([
							z.union([
								z.looseObject({
									kind: z.unknown().nullish(),
									valid_until: z.unknown().nullish(),
									tier_points: z.unknown().nullish(),
									points_needed_for_renewal: z.unknown().nullish(),
									points_needed_for_upgrade: z.unknown().nullish(),
									upgrade_tier: z.unknown().nullish(),
									forecasted_tier: z.unknown().nullish(),
								}),
								z.looseObject({
									kind: z.unknown().nullish(),
									valid_until: z.unknown().nullish(),
									tier_spend: z.unknown().nullish(),
									spend_needed_for_renewal: z.unknown().nullish(),
									spend_needed_for_upgrade: z.unknown().nullish(),
									upgrade_tier: z.unknown().nullish(),
									forecasted_tier: z.unknown().nullish(),
								}),
								z.looseObject({
									kind: z.unknown().nullish(),
									valid_until: z.unknown().nullish(),
									tier_orders: z.unknown().nullish(),
									orders_needed_for_renewal: z.unknown().nullish(),
									orders_needed_for_upgrade: z.unknown().nullish(),
									upgrade_tier: z.unknown().nullish(),
									forecasted_tier: z.unknown().nullish(),
								}),
							]),
							z.null(),
						])
						.nullish(),
					insights_segment: z.union([z.string(), z.null()]).nullish(),
					birthday: z.union([z.string(), z.null()]).nullish(),
					referral_url: z.string().nullish(),
					receipt_upload_url: z.union([z.string(), z.null()]).nullish(),
					loyalty_pass_url: z.union([z.string(), z.null()]).nullish(),
					loyalty_pass_installed: z.boolean().nullish(),
					points_expiring_next: z.union([z.number(), z.null()]).nullish(),
					points_expiry_date: z.union([z.string(), z.null()]).nullish(),
					linked_merchant_ids: z.array(z.string()).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'customers.addPoints': define(
		'POST',
		'/v2/customers/{merchant_id}/points',
		{
			merchant_id: z.string().min(1),
			body: z.strictObject({
				points: z.int().min(1).max(1000000),
				reason: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.string(),
		{ body: 'body' },
	),
	'customers.removePoints': define(
		'POST',
		'/v2/customers/{merchant_id}/remove_points',
		{
			merchant_id: z.string().min(1),
			body: z.strictObject({
				points: z.int().min(1),
				reason: z.union([z.string(), z.null()]).optional(),
			}),
		},
		z.never(),
		{ body: 'body' },
	),
	'customers.listTransactions': define(
		'GET',
		'/v2/customers/{merchant_id}/transactions',
		{
			merchant_id: z.string().min(1),
			type: z.enum(['csv', 'json']).optional(),
			since_id: z.int().min(0).optional(),
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
		},
		z.union([
			z.looseObject({
				transactions: z
					.array(
						z.union([
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								activity: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								adjustment: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								expiry: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								customer: z.unknown().nullish(),
								points_approved: z.unknown().nullish(),
								points_pending: z.unknown().nullish(),
								created_at: z.unknown().nullish(),
								resource: z.unknown().nullish(),
								claimed_reward: z.unknown().nullish(),
							}),
						]),
					)
					.nullish(),
				cursor: z
					.looseObject({
						prev: z.unknown().nullish(),
						next: z.unknown().nullish(),
					})
					.nullish(),
			}),
			z.string(),
		]),
		{
			query: [
				'type',
				'since_id',
				'limit',
				'cursor',
				'created_at_min',
				'created_at_max',
			],
		},
	),
	'customers.listRewards': define(
		'GET',
		'/v2/customers/{merchant_id}/available_rewards',
		{
			merchant_id: z.string().min(1),
			site_id: z.number().optional(),
			country: z.string().optional(),
		},
		z.looseObject({
			rewards: z
				.array(
					z.union([
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.null().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
							recurring_cycle_limit: z.unknown().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z
								.looseObject({ featured_image_url: z.unknown().nullish() })
								.nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									session_limit: z.unknown().nullish(),
								})
								.nullish(),
							auto_refund_seconds: z.number().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.null().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
							minimum_requirements: z.unknown().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.unknown().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
							recurring_cycle_limit: z.unknown().nullish(),
							supports_active_subscriptions: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.null().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									session_limit: z.unknown().nullish(),
								})
								.nullish(),
							auto_refund_seconds: z.number().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.null().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
							redemption_amount_step: z.unknown().nullish(),
							fixed_redemption_amounts: z.unknown().nullish(),
							fixed_redemption_amount_min_spends: z.unknown().nullish(),
							min_spend_after_discount: z.unknown().nullish(),
							min_spend_before_discount: z.unknown().nullish(),
							hide_unavailable_discounts: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.unknown().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z
								.looseObject({
									fulfilment_instructions: z.unknown().nullish(),
									featured_image_url: z.unknown().nullish(),
								})
								.nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.null().nullish(),
							minimum_spend: z.null().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.null().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.unknown().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.unknown().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.null().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.unknown().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z
								.looseObject({ featured_image_url: z.unknown().nullish() })
								.nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.null().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.unknown().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							title: z.string().nullish(),
							title_template: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sort_key: z.number().nullish(),
							content: z.record(z.string(), z.unknown()).nullish(),
							point_cost: z.number().nullish(),
							method: z.string().nullish(),
							discount_type: z.string().nullish(),
							discount_amount: z.number().nullish(),
							minimum_spend: z.unknown().nullish(),
							usage_limit: z.number().nullish(),
							min_redemption_amount: z.number().nullish(),
							max_redemption_amount: z.number().nullish(),
							max_free_shipping: z.null().nullish(),
							site_id: z.number().nullish(),
							target_site: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									url: z.unknown().nullish(),
								})
								.nullish(),
							order_type: z.string().nullish(),
							target_type: z.string().nullish(),
							target_collections: z.array(z.unknown()).nullish(),
							target_products: z.array(z.unknown()).nullish(),
							session_options: z.null().nullish(),
							auto_refund_seconds: z.number().nullish(),
							expiry_options: z
								.looseObject({
									kind: z.unknown().nullish(),
									seconds: z.unknown().nullish(),
								})
								.nullish(),
							redeemable_expiry_options: z.null().nullish(),
							supported_channels: z.array(z.unknown()).nullish(),
							available_countries: z.unknown().nullish(),
							kind: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
		}),
		{ query: ['site_id', 'country'] },
	),
	'customers.redeemReward': define(
		'POST',
		'/v2/customers/{merchant_id}/claimed_rewards',
		{
			merchant_id: z.string().min(1),
			body: z.strictObject({
				reward_id: z.number(),
				multiplier: z.number().optional(),
				variant_id: z.string().optional(),
				shopify_action_id: z.string().optional(),
				attribution: z.enum(['redemption_notification']).optional(),
				session: z
					.strictObject({
						kind: z.enum(['cart', 'checkout']),
						token: z.string().optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			claimed_reward: z
				.looseObject({
					id: z.number().nullish(),
					claimed_at: z.string().nullish(),
					point_cost: z.number().nullish(),
					redeemable: z
						.union([
							z.looseObject({
								redeemable_type: z.string().nullish(),
								fulfilled: z.boolean().nullish(),
								fulfilled_at: z.unknown().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								product: z
									.looseObject({
										id: z.unknown().nullish(),
										variant_id: z.unknown().nullish(),
										sku: z.unknown().nullish(),
										url: z.unknown().nullish(),
										image_url: z.unknown().nullish(),
										sort_key: z.unknown().nullish(),
										title: z.unknown().nullish(),
										handle: z.unknown().nullish(),
										inventory_count: z.unknown().nullish(),
									})
									.nullish(),
								used_at: z.unknown().nullish(),
								shopify_cart_line_item_context: z.string().nullish(),
								grant: z.unknown().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								products: z.array(z.unknown()).nullish(),
								expires_on: z.unknown().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								code: z.unknown().nullish(),
								last_characters: z.string().nullish(),
								currency: z.string().nullish(),
								balance: z.number().nullish(),
								initial_value: z.number().nullish(),
								expires_on: z.unknown().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								code: z.string().nullish(),
								discount_amount: z.number().nullish(),
								usage_count: z.number().nullish(),
								usage_limit: z.number().nullish(),
								used_at: z.unknown().nullish(),
								expires_on: z.unknown().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								expires_on: z.unknown().nullish(),
							}),
						])
						.nullish(),
					reward: z
						.union([
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								recurring_cycle_limit: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z
									.looseObject({ featured_image_url: z.unknown().nullish() })
									.nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										session_limit: z.unknown().nullish(),
									})
									.nullish(),
								auto_refund_seconds: z.number().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								minimum_requirements: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								recurring_cycle_limit: z.unknown().nullish(),
								supports_active_subscriptions: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.null().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										session_limit: z.unknown().nullish(),
									})
									.nullish(),
								auto_refund_seconds: z.number().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								redemption_amount_step: z.unknown().nullish(),
								fixed_redemption_amounts: z.unknown().nullish(),
								fixed_redemption_amount_min_spends: z.unknown().nullish(),
								min_spend_after_discount: z.unknown().nullish(),
								min_spend_before_discount: z.unknown().nullish(),
								hide_unavailable_discounts: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z
									.looseObject({
										fulfilment_instructions: z.unknown().nullish(),
										featured_image_url: z.unknown().nullish(),
									})
									.nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.null().nullish(),
								minimum_spend: z.null().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.unknown().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.null().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z
									.looseObject({ featured_image_url: z.unknown().nullish() })
									.nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.number().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
						])
						.nullish(),
					state: z.string().nullish(),
					session: z
						.union([
							z.looseObject({
								kind: z.string().nullish(),
								token: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					auto_refund_at: z.union([z.string(), z.null()]).nullish(),
					expires_at: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'customers.refundReward': define(
		'POST',
		'/v2/customers/{merchant_id}/claimed_rewards/{claimed_reward_id}/refund',
		{ merchant_id: z.string().min(1), claimed_reward_id: z.number() },
		z.looseObject({
			claimed_reward: z
				.looseObject({
					id: z.number().nullish(),
					claimed_at: z.string().nullish(),
					point_cost: z.number().nullish(),
					redeemable: z
						.union([
							z.looseObject({
								redeemable_type: z.string().nullish(),
								fulfilled: z.boolean().nullish(),
								fulfilled_at: z.unknown().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								product: z
									.looseObject({
										id: z.unknown().nullish(),
										variant_id: z.unknown().nullish(),
										sku: z.unknown().nullish(),
										url: z.unknown().nullish(),
										image_url: z.unknown().nullish(),
										sort_key: z.unknown().nullish(),
										title: z.unknown().nullish(),
										handle: z.unknown().nullish(),
										inventory_count: z.unknown().nullish(),
									})
									.nullish(),
								used_at: z.unknown().nullish(),
								shopify_cart_line_item_context: z.string().nullish(),
								grant: z.unknown().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								products: z.array(z.unknown()).nullish(),
								expires_on: z.unknown().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								code: z.unknown().nullish(),
								last_characters: z.string().nullish(),
								currency: z.string().nullish(),
								balance: z.number().nullish(),
								initial_value: z.number().nullish(),
								expires_on: z.unknown().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								code: z.string().nullish(),
								discount_amount: z.number().nullish(),
								usage_count: z.number().nullish(),
								usage_limit: z.number().nullish(),
								used_at: z.unknown().nullish(),
								expires_on: z.unknown().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								expires_on: z.null().nullish(),
							}),
							z.looseObject({
								redeemable_type: z.string().nullish(),
								expires_on: z.unknown().nullish(),
							}),
						])
						.nullish(),
					reward: z
						.union([
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								recurring_cycle_limit: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z
									.looseObject({ featured_image_url: z.unknown().nullish() })
									.nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										session_limit: z.unknown().nullish(),
									})
									.nullish(),
								auto_refund_seconds: z.number().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								minimum_requirements: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								recurring_cycle_limit: z.unknown().nullish(),
								supports_active_subscriptions: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.null().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										session_limit: z.unknown().nullish(),
									})
									.nullish(),
								auto_refund_seconds: z.number().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
								redemption_amount_step: z.unknown().nullish(),
								fixed_redemption_amounts: z.unknown().nullish(),
								fixed_redemption_amount_min_spends: z.unknown().nullish(),
								min_spend_after_discount: z.unknown().nullish(),
								min_spend_before_discount: z.unknown().nullish(),
								hide_unavailable_discounts: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z
									.looseObject({
										fulfilment_instructions: z.unknown().nullish(),
										featured_image_url: z.unknown().nullish(),
									})
									.nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.null().nullish(),
								minimum_spend: z.null().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.unknown().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.null().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z
									.looseObject({ featured_image_url: z.unknown().nullish() })
									.nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.null().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.unknown().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
							z.looseObject({
								id: z.number().nullish(),
								title: z.string().nullish(),
								title_template: z.unknown().nullish(),
								description: z.unknown().nullish(),
								sort_key: z.number().nullish(),
								content: z.record(z.string(), z.unknown()).nullish(),
								point_cost: z.number().nullish(),
								method: z.string().nullish(),
								discount_type: z.string().nullish(),
								discount_amount: z.number().nullish(),
								minimum_spend: z.unknown().nullish(),
								usage_limit: z.number().nullish(),
								min_redemption_amount: z.number().nullish(),
								max_redemption_amount: z.number().nullish(),
								max_free_shipping: z.null().nullish(),
								site_id: z.number().nullish(),
								target_site: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										url: z.unknown().nullish(),
									})
									.nullish(),
								order_type: z.string().nullish(),
								target_type: z.string().nullish(),
								target_collections: z.array(z.unknown()).nullish(),
								target_products: z.array(z.unknown()).nullish(),
								session_options: z.null().nullish(),
								auto_refund_seconds: z.number().nullish(),
								expiry_options: z
									.looseObject({
										kind: z.unknown().nullish(),
										seconds: z.unknown().nullish(),
									})
									.nullish(),
								redeemable_expiry_options: z.null().nullish(),
								supported_channels: z.array(z.unknown()).nullish(),
								available_countries: z.unknown().nullish(),
								kind: z.string().nullish(),
							}),
						])
						.nullish(),
					state: z.string().nullish(),
					session: z
						.union([
							z.looseObject({
								kind: z.string().nullish(),
								token: z.string().nullish(),
							}),
							z.null(),
						])
						.nullish(),
					auto_refund_at: z.union([z.string(), z.null()]).nullish(),
					expires_at: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
			remote_resource_deleted: z.boolean().nullish(),
		}),
		{},
	),
	'exports.create': define(
		'POST',
		'/v2/customers/exports',
		{
			body: z.strictObject({
				created_at_min: z.string().optional(),
				created_at_max: z.string().optional(),
				updated_at_min: z.string().optional(),
				updated_at_max: z.string().optional(),
			}),
		},
		z.looseObject({
			export: z
				.union([
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						started_at: z.string().nullish(),
						progress: z
							.looseObject({
								rows_processed: z.number().nullish(),
								rows_total: z.unknown().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
						row_count: z.number().nullish(),
						file_size: z.number().nullish(),
						status: z.string().nullish(),
						expires_at: z.string().nullish(),
						download_url: z.string().nullish(),
						download_url_expires_at: z.string().nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
						row_count: z.number().nullish(),
						file_size: z.number().nullish(),
						status: z.string().nullish(),
						expired_at: z.string().nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						started_at: z.unknown().nullish(),
						failed_at: z.string().nullish(),
					}),
				])
				.nullish(),
		}),
		{ body: 'body' },
	),
	'exports.list': define(
		'GET',
		'/v2/customers/exports',
		{
			limit: z.int().min(1).max(500).optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			exports: z
				.array(
					z.union([
						z.looseObject({
							id: z.number().nullish(),
							filters: z
								.looseObject({
									created_at_min: z.unknown().nullish(),
									created_at_max: z.unknown().nullish(),
									updated_at_min: z.unknown().nullish(),
									updated_at_max: z.unknown().nullish(),
								})
								.nullish(),
							created_at: z.string().nullish(),
							status: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							filters: z
								.looseObject({
									created_at_min: z.unknown().nullish(),
									created_at_max: z.unknown().nullish(),
									updated_at_min: z.unknown().nullish(),
									updated_at_max: z.unknown().nullish(),
								})
								.nullish(),
							created_at: z.string().nullish(),
							status: z.string().nullish(),
							started_at: z.string().nullish(),
							progress: z
								.looseObject({
									rows_processed: z.unknown().nullish(),
									rows_total: z.unknown().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							filters: z
								.looseObject({
									created_at_min: z.unknown().nullish(),
									created_at_max: z.unknown().nullish(),
									updated_at_min: z.unknown().nullish(),
									updated_at_max: z.unknown().nullish(),
								})
								.nullish(),
							created_at: z.string().nullish(),
							started_at: z.string().nullish(),
							completed_at: z.string().nullish(),
							row_count: z.number().nullish(),
							file_size: z.number().nullish(),
							status: z.string().nullish(),
							expires_at: z.string().nullish(),
							download_url: z.string().nullish(),
							download_url_expires_at: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							filters: z
								.looseObject({
									created_at_min: z.unknown().nullish(),
									created_at_max: z.unknown().nullish(),
									updated_at_min: z.unknown().nullish(),
									updated_at_max: z.unknown().nullish(),
								})
								.nullish(),
							created_at: z.string().nullish(),
							started_at: z.string().nullish(),
							completed_at: z.string().nullish(),
							row_count: z.number().nullish(),
							file_size: z.number().nullish(),
							status: z.string().nullish(),
							expired_at: z.string().nullish(),
						}),
						z.looseObject({
							id: z.number().nullish(),
							filters: z
								.looseObject({
									created_at_min: z.unknown().nullish(),
									created_at_max: z.unknown().nullish(),
									updated_at_min: z.unknown().nullish(),
									updated_at_max: z.unknown().nullish(),
								})
								.nullish(),
							created_at: z.string().nullish(),
							status: z.string().nullish(),
							started_at: z.unknown().nullish(),
							failed_at: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			cursor: z
				.looseObject({
					prev: z.union([z.string(), z.null()]).nullish(),
					next: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ query: ['limit', 'cursor'] },
	),
	'exports.get': define(
		'GET',
		'/v2/customers/exports/{id}',
		{ id: z.number() },
		z.looseObject({
			export: z
				.union([
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						started_at: z.string().nullish(),
						progress: z
							.looseObject({
								rows_processed: z.number().nullish(),
								rows_total: z.unknown().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
						row_count: z.number().nullish(),
						file_size: z.number().nullish(),
						status: z.string().nullish(),
						expires_at: z.string().nullish(),
						download_url: z.string().nullish(),
						download_url_expires_at: z.string().nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						started_at: z.string().nullish(),
						completed_at: z.string().nullish(),
						row_count: z.number().nullish(),
						file_size: z.number().nullish(),
						status: z.string().nullish(),
						expired_at: z.string().nullish(),
					}),
					z.looseObject({
						id: z.number().nullish(),
						filters: z
							.looseObject({
								created_at_min: z.string().nullish(),
								created_at_max: z.string().nullish(),
								updated_at_min: z.string().nullish(),
								updated_at_max: z.string().nullish(),
							})
							.nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						started_at: z.unknown().nullish(),
						failed_at: z.string().nullish(),
					}),
				])
				.nullish(),
		}),
		{},
	),
	'subscriptions.list': define(
		'GET',
		'/v2/webhooks',
		{},
		z.looseObject({
			webhooks: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						topic: z.string().nullish(),
						address: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						service_integration_id: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'subscriptions.create': define(
		'POST',
		'/v2/webhooks',
		{
			body: z.strictObject({
				webhook: z.strictObject({
					topic: z.enum([
						'customers/update',
						'loyalty_emails/unsubscribe',
						'program_events/customer.enrolled',
						'program_events/customer.tier_upgraded',
						'program_events/customer.tier_downgraded',
						'program_events/customer.points_earned',
						'program_events/customer.reward_available_notification',
						'program_events/customer.recurring_reward_available_reminder',
						'program_events/customer.claimed_reward',
						'program_events/customer.referral_complete',
						'program_events/customer.rule_completed',
						'program_events/customer.approaching_tier_upgrade',
						'program_events/customer.moved_to_at_risk_segment',
						'program_events/customer.moved_to_defected_segment',
						'program_events/customer.moved_to_loyal_segment',
						'program_events/customer.approaching_points_expiration',
						'program_events/customer.approaching_reward_expiration',
						'receipts/manual_approval_required',
						'program_events/customer.receipt_approved',
						'program_events/customer.receipt_declined',
						'program_events/customer.challenge_milestone_reached',
						'program_events/customer.challenge_completed',
						'program_events/customer.challenge_milestone_approaching',
					]),
					address: z.url({ protocol: /^https?$/ }),
					service_integration_id: z.number().optional(),
				}),
			}),
		},
		z.looseObject({
			webhook: z
				.looseObject({
					id: z.number().nullish(),
					topic: z.string().nullish(),
					address: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					service_integration_id: z.number().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'subscriptions.get': define(
		'GET',
		'/v2/webhooks/{webhook_id}',
		{ webhook_id: z.number() },
		z.looseObject({
			webhook: z
				.looseObject({
					id: z.number().nullish(),
					topic: z.string().nullish(),
					address: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					service_integration_id: z.number().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'subscriptions.delete': define(
		'DELETE',
		'/v2/webhooks/{webhook_id}',
		{ webhook_id: z.number() },
		z.never(),
		{},
	),
	'emails.listUnsubscribes': define(
		'GET',
		'/v2/loyalty_emails/unsubscribes',
		{
			limit: z.int().min(1).max(500).optional(),
			page: z.int().min(1).optional(),
		},
		z.array(
			z.looseObject({
				email: z.string().nullish(),
				id: z.union([z.string(), z.null()]).nullish(),
			}),
		),
		{ query: ['limit', 'page'] },
	),
	'emails.unsubscribe': define(
		'POST',
		'/v2/loyalty_emails/unsubscribes',
		{ body: z.strictObject({ email: z.email() }) },
		z.never(),
		{ body: 'body' },
	),
	'sites.list': define(
		'GET',
		'/v2/sites',
		{},
		z.looseObject({
			sites: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						program_id: z.number().nullish(),
						account_id: z.number().nullish(),
						name: z.unknown().nullish(),
						url: z.unknown().nullish(),
						platform: z.string().nullish(),
						currencies: z.array(z.string()).nullish(),
						languages: z.array(z.string()).nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'reviews.create': define(
		'POST',
		'/v2/reviews/{platform}',
		{
			platform: z.string().min(1),
			site_id: z.number().optional(),
			body: z.strictObject({
				merchant_id: z.string().min(1),
				customer: z.strictObject({
					merchant_id: z.string().min(1),
					email: z.email(),
				}),
				status: z.enum(['approved', 'flagged', 'pending', 'rejected']),
				full_text: z.string().min(1),
				rating: z.number().min(1),
				images_count: z.number().min(0).max(1000),
				videos_count: z.number().min(0).max(1000),
				date: z.string(),
				product_merchant_id: z.union([z.string().min(1), z.null()]).optional(),
				moderation_url: z
					.union([z.url({ protocol: /^https?$/ }), z.null()])
					.optional(),
			}),
		},
		z.looseObject({
			review: z
				.looseObject({
					id: z.number().nullish(),
					program_id: z.number().nullish(),
					customer: z
						.looseObject({
							id: z.number().nullish(),
							email: z.unknown().nullish(),
						})
						.nullish(),
					site_id: z.union([z.number(), z.null()]).nullish(),
					platform: z.string().nullish(),
					merchant_id: z.string().nullish(),
					status: z.string().nullish(),
					full_text: z.string().nullish(),
					rating: z.number().nullish(),
					images_count: z.number().nullish(),
					videos_count: z.number().nullish(),
					merchant_created_at: z.string().nullish(),
					merchant_updated_at: z.string().nullish(),
					moderation_url: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', query: ['site_id'] },
	),
	'reviews.update': define(
		'PUT',
		'/v2/reviews/{platform}/{merchant_id}',
		{
			platform: z.string().min(1),
			merchant_id: z.string().min(1),
			body: z.strictObject({
				status: z.enum(['approved', 'flagged', 'pending', 'rejected']),
				full_text: z.string().min(1),
				rating: z.number().min(1),
				images_count: z.number().min(0).max(1000),
				videos_count: z.number().min(0).max(1000),
				date: z.string(),
			}),
		},
		z.looseObject({
			review: z
				.looseObject({
					id: z.number().nullish(),
					program_id: z.number().nullish(),
					customer: z
						.looseObject({
							id: z.number().nullish(),
							email: z.unknown().nullish(),
						})
						.nullish(),
					site_id: z.union([z.number(), z.null()]).nullish(),
					platform: z.string().nullish(),
					merchant_id: z.string().nullish(),
					status: z.string().nullish(),
					full_text: z.string().nullish(),
					rating: z.number().nullish(),
					images_count: z.number().nullish(),
					videos_count: z.number().nullish(),
					merchant_created_at: z.string().nullish(),
					merchant_updated_at: z.string().nullish(),
					moderation_url: z.union([z.string(), z.null()]).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'reviews.delete': define(
		'DELETE',
		'/v2/reviews/{platform}/{merchant_id}',
		{ platform: z.string().min(1), merchant_id: z.string().min(1) },
		z.looseObject({ deleted: z.boolean().nullish() }),
		{},
	),
	'rewards.disable': define(
		'POST',
		'/v2/rewards/{reward_id}/disable',
		{ reward_id: z.int().min(1) },
		z.looseObject({
			updated: z.boolean().nullish(),
			reward: z.looseObject({ id: z.number().nullish() }).nullish(),
		}),
		{},
	),
	'rewards.enable': define(
		'POST',
		'/v2/rewards/{reward_id}/enable',
		{ reward_id: z.int().min(1) },
		z.looseObject({
			updated: z.boolean().nullish(),
			reward: z.looseObject({ id: z.number().nullish() }).nullish(),
		}),
		{},
	),
} as const;
export const endpoints = {
	account: {
		get: operations['account.get'].endpoint,
	},
	activities: {
		list: operations['activities.list'].endpoint,
		create: operations['activities.create'].endpoint,
		updateByName: operations['activities.updateByName'].endpoint,
		update: operations['activities.update'].endpoint,
	},
	orders: {
		list: operations['orders.list'].endpoint,
		create: operations['orders.create'].endpoint,
		get: operations['orders.get'].endpoint,
		update: operations['orders.update'].endpoint,
	},
	transactions: {
		list: operations['transactions.list'].endpoint,
	},
	customers: {
		list: operations['customers.list'].endpoint,
		update: operations['customers.update'].endpoint,
		addPoints: operations['customers.addPoints'].endpoint,
		removePoints: operations['customers.removePoints'].endpoint,
		listTransactions: operations['customers.listTransactions'].endpoint,
		listRewards: operations['customers.listRewards'].endpoint,
		redeemReward: operations['customers.redeemReward'].endpoint,
		refundReward: operations['customers.refundReward'].endpoint,
	},
	exports: {
		create: operations['exports.create'].endpoint,
		list: operations['exports.list'].endpoint,
		get: operations['exports.get'].endpoint,
	},
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		create: operations['subscriptions.create'].endpoint,
		get: operations['subscriptions.get'].endpoint,
		delete: operations['subscriptions.delete'].endpoint,
	},
	emails: {
		listUnsubscribes: operations['emails.listUnsubscribes'].endpoint,
		unsubscribe: operations['emails.unsubscribe'].endpoint,
	},
	sites: {
		list: operations['sites.list'].endpoint,
	},
	reviews: {
		create: operations['reviews.create'].endpoint,
		update: operations['reviews.update'].endpoint,
		delete: operations['reviews.delete'].endpoint,
	},
	rewards: {
		disable: operations['rewards.disable'].endpoint,
		enable: operations['rewards.enable'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'account.get': {
		input: operations['account.get'].input,
		output: operations['account.get'].output,
	},
	'activities.list': {
		input: operations['activities.list'].input,
		output: operations['activities.list'].output,
	},
	'activities.create': {
		input: operations['activities.create'].input,
		output: operations['activities.create'].output,
	},
	'activities.updateByName': {
		input: operations['activities.updateByName'].input,
		output: operations['activities.updateByName'].output,
	},
	'activities.update': {
		input: operations['activities.update'].input,
		output: operations['activities.update'].output,
	},
	'orders.list': {
		input: operations['orders.list'].input,
		output: operations['orders.list'].output,
	},
	'orders.create': {
		input: operations['orders.create'].input,
		output: operations['orders.create'].output,
	},
	'orders.get': {
		input: operations['orders.get'].input,
		output: operations['orders.get'].output,
	},
	'orders.update': {
		input: operations['orders.update'].input,
		output: operations['orders.update'].output,
	},
	'transactions.list': {
		input: operations['transactions.list'].input,
		output: operations['transactions.list'].output,
	},
	'customers.list': {
		input: operations['customers.list'].input,
		output: operations['customers.list'].output,
	},
	'customers.update': {
		input: operations['customers.update'].input,
		output: operations['customers.update'].output,
	},
	'customers.addPoints': {
		input: operations['customers.addPoints'].input,
		output: operations['customers.addPoints'].output,
	},
	'customers.removePoints': {
		input: operations['customers.removePoints'].input,
		output: operations['customers.removePoints'].output,
	},
	'customers.listTransactions': {
		input: operations['customers.listTransactions'].input,
		output: operations['customers.listTransactions'].output,
	},
	'customers.listRewards': {
		input: operations['customers.listRewards'].input,
		output: operations['customers.listRewards'].output,
	},
	'customers.redeemReward': {
		input: operations['customers.redeemReward'].input,
		output: operations['customers.redeemReward'].output,
	},
	'customers.refundReward': {
		input: operations['customers.refundReward'].input,
		output: operations['customers.refundReward'].output,
	},
	'exports.create': {
		input: operations['exports.create'].input,
		output: operations['exports.create'].output,
	},
	'exports.list': {
		input: operations['exports.list'].input,
		output: operations['exports.list'].output,
	},
	'exports.get': {
		input: operations['exports.get'].input,
		output: operations['exports.get'].output,
	},
	'subscriptions.list': {
		input: operations['subscriptions.list'].input,
		output: operations['subscriptions.list'].output,
	},
	'subscriptions.create': {
		input: operations['subscriptions.create'].input,
		output: operations['subscriptions.create'].output,
	},
	'subscriptions.get': {
		input: operations['subscriptions.get'].input,
		output: operations['subscriptions.get'].output,
	},
	'subscriptions.delete': {
		input: operations['subscriptions.delete'].input,
		output: operations['subscriptions.delete'].output,
	},
	'emails.listUnsubscribes': {
		input: operations['emails.listUnsubscribes'].input,
		output: operations['emails.listUnsubscribes'].output,
	},
	'emails.unsubscribe': {
		input: operations['emails.unsubscribe'].input,
		output: operations['emails.unsubscribe'].output,
	},
	'sites.list': {
		input: operations['sites.list'].input,
		output: operations['sites.list'].output,
	},
	'reviews.create': {
		input: operations['reviews.create'].input,
		output: operations['reviews.create'].output,
	},
	'reviews.update': {
		input: operations['reviews.update'].input,
		output: operations['reviews.update'].output,
	},
	'reviews.delete': {
		input: operations['reviews.delete'].input,
		output: operations['reviews.delete'].output,
	},
	'rewards.disable': {
		input: operations['rewards.disable'].input,
		output: operations['rewards.disable'].output,
	},
	'rewards.enable': {
		input: operations['rewards.enable'].input,
		output: operations['rewards.enable'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Read the authorization method, program and permitted sites.',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'List customer activities and cursor information. Requires read_customers.',
	},
	'activities.create': {
		riskLevel: 'write',
		description:
			'Record a customer activity for an enabled loyalty rule. Requires write_customers.',
	},
	'activities.updateByName': {
		riskLevel: 'write',
		description:
			'Update a customer activity by rule name and merchant ID. Requires write_customers.',
	},
	'activities.update': {
		riskLevel: 'write',
		description:
			'Update a customer activity by LoyaltyLion ID. Requires write_customers.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List orders with pagination and timestamp filters. Requires read_orders.',
	},
	'orders.create': {
		riskLevel: 'write',
		description:
			'Create or import an order for the loyalty program. Requires write_orders.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Read an order by merchant ID. Requires read_orders.',
	},
	'orders.update': {
		riskLevel: 'write',
		description: 'Update a recorded order. Requires write_orders.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'List loyalty transactions for the program. Requires read_orders, read_customers.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List customers with search filters and pagination. Requires read_customers.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Update a customer by merchant ID. Requires write_customers.',
	},
	'customers.addPoints': {
		riskLevel: 'destructive',
		description: 'Award points to a customer. Requires write_customers.',
	},
	'customers.removePoints': {
		riskLevel: 'destructive',
		description: 'Remove points from a customer. Requires write_customers.',
	},
	'customers.listTransactions': {
		riskLevel: 'read',
		description:
			'List the loyalty transactions for a customer. Requires read_orders, read_customers.',
	},
	'customers.listRewards': {
		riskLevel: 'read',
		description:
			'List the rewards currently available to a customer. Requires read_customers.',
	},
	'customers.redeemReward': {
		riskLevel: 'destructive',
		description: 'Redeem a reward for a customer. Requires write_customers.',
	},
	'customers.refundReward': {
		riskLevel: 'destructive',
		description: 'Refund a claimed reward. Requires write_customers.',
	},
	'exports.create': {
		riskLevel: 'write',
		description: 'Request a scoped customer export. Requires read_customers.',
	},
	'exports.list': {
		riskLevel: 'read',
		description: 'List customer export jobs. Requires read_customers.',
	},
	'exports.get': {
		riskLevel: 'read',
		description: 'Read export status and metadata. Requires read_customers.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List registered webhook subscriptions.',
	},
	'subscriptions.create': {
		riskLevel: 'write',
		description: 'Subscribe to a webhook topic at a callback URL.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Read a registered webhook subscription.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook subscription.',
	},
	'emails.listUnsubscribes': {
		riskLevel: 'read',
		description: 'List loyalty email unsubscribes. Requires read_unsubscribes.',
	},
	'emails.unsubscribe': {
		riskLevel: 'write',
		description:
			'Unsubscribe a customer from loyalty emails. Requires write_unsubscribes.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'List sites covered by the API key.',
	},
	'reviews.create': {
		riskLevel: 'write',
		description:
			'Record a platform review for a customer. Requires write_reviews.',
	},
	'reviews.update': {
		riskLevel: 'write',
		description:
			'Update a review by platform and merchant ID. Requires write_reviews.',
	},
	'reviews.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a review by platform and merchant ID. Requires write_reviews.',
	},
	'rewards.disable': {
		riskLevel: 'destructive',
		description:
			'Disable a reward for the program. Requires write_configuration.',
	},
	'rewards.enable': {
		riskLevel: 'write',
		description:
			'Enable a reward for the program. Requires write_configuration.',
	},
} as const;
