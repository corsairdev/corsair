import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { RechargeContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		RechargeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid Recharge input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Recharge response. ' +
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
	'store.get': operation(
		'Retrieve a store',
		'read',
		z.strictObject({}),
		z.looseObject({
			store: z.looseObject({
				id: z.number(),
				allow_customers_to_skip_delivery: z.number().nullish(),
				checkout_logo_url: z.json().nullish(),
				checkout_platform: z.string().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				customer_portal_base_url: z.json().nullish(),
				default_api_version: z.string().nullish(),
				email: z.string().nullish(),
				external_platform: z.string().nullish(),
				external_platform_domain: z.string().nullish(),
				identifier: z.string().nullish(),
				merchant_portal_base_url: z.json().nullish(),
				name: z.string().nullish(),
				platform_domain: z.string().nullish(),
				province: z.string().nullish(),
				phone: z.string().nullish(),
				storefront_domain: z.string().nullish(),
				subscriptions_enabled: z.boolean().nullish(),
				test_mode: z.boolean().nullish(),
				updated_at: z.string().nullish(),
				weight_unit: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/store` }),
	),
	'accounts.get': operation(
		'Retrieve an account',
		'read',
		z.strictObject({ id: segment, include: z.enum(['store']).optional() }),
		z.looseObject({
			account: z.looseObject({
				id: z.number(),
				user_id: z.number().nullish(),
				created_at: z.string().nullish(),
				invited_at: z.string().nullish(),
				is_owner: z.boolean().nullish(),
				last_login_at: z.json().nullish(),
				role_association: z.json().nullish(),
				role_department: z.json().nullish(),
				role_title: z.json().nullish(),
				role_partner_details: z.json().nullish(),
			}),
		}),
		(a) => ({
			path: `/accounts/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'accounts.list': operation(
		'List accounts',
		'read',
		z.strictObject({
			user_id: z.int().optional(),
			is_owner: z.boolean().optional(),
			email_search: z.string().optional(),
			include_all_owners: z.string().optional(),
			include: z.enum(['store']).optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({ accounts: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/accounts`,
			query: {
				user_id: a['user_id'],
				is_owner: a['is_owner'],
				email_search: a['email_search'],
				include_all_owners: a['include_all_owners'],
				include: a['include'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'addresses.create': operation(
		'Create an address',
		'write',
		z.strictObject({
			body: z.strictObject({
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				customer_id: z.int(),
				address1: z.string(),
				address2: z.string().optional(),
				city: z.string(),
				company: z.string().optional(),
				country_code: z.string(),
				discounts: z
					.array(
						z.strictObject({
							id: z.int().optional(),
							code: z.string().optional(),
						}),
					)
					.optional(),
				first_name: z.string(),
				is_gift: z.boolean().optional(),
				last_name: z.string(),
				order_attributes: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				order_note: z.string().optional(),
				payment_method_id: z.int().optional(),
				phone: z.string().optional(),
				presentment_currency: z.string().optional(),
				province: z.string(),
				shipping_lines_override: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							price: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.optional(),
				zip: z.string(),
			}),
		}),
		z.looseObject({
			address: z.looseObject({
				id: z.number(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_code: z.string().nullish(),
				created_at: z.string().nullish(),
				customer_id: z.number().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				order_note: z.string().nullish(),
				phone: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				province: z.string().nullish(),
				updated_at: z.string().nullish(),
				zip: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/addresses`, method: 'POST', body: a.body }),
	),
	'addresses.get': operation(
		'Retrieve an address',
		'read',
		z.strictObject({
			id: segment,
			include: z
				.enum([
					'customer',
					'payment_methods',
					'subscriptions',
					'discount',
					'onetimes',
					'charge_activities',
				])
				.optional(),
		}),
		z.looseObject({
			address: z.looseObject({
				id: z.number(),
				payment_method_id: z.number().nullish(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_code: z.string().nullish(),
				created_at: z.string().nullish(),
				customer_id: z.number().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				order_note: z.string().nullish(),
				phone: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				province: z.string().nullish(),
				updated_at: z.string().nullish(),
				zip: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/addresses/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'addresses.list': operation(
		'List addresses',
		'read',
		z.strictObject({
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			cursor: z.string().optional(),
			customer_id: z.int().optional(),
			discount_code: z.string().optional(),
			discount_id: z.int().optional(),
			ids: z.string().optional(),
			include: z
				.enum([
					'customer',
					'payment_methods',
					'subscriptions',
					'discount',
					'onetimes',
					'charge_activities',
				])
				.optional(),
			limit: z.string().optional(),
			orders_count: z.int().optional(),
			page: z.string().optional(),
			payment_method_id: z.int().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'updated_at-asc', 'updated_at-desc'])
				.optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			is_active: z.boolean().optional(),
		}),
		z.looseObject({ addresses: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/addresses`,
			query: {
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				cursor: a['cursor'],
				customer_id: a['customer_id'],
				discount_code: a['discount_code'],
				discount_id: a['discount_id'],
				ids: a['ids'],
				include: a['include'],
				limit: a['limit'],
				orders_count: a['orders_count'],
				page: a['page'],
				payment_method_id: a['payment_method_id'],
				sort_by: a['sort_by'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
				is_active: a['is_active'],
			},
		}),
	),
	'addresses.update': operation(
		'Update an address',
		'write',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			body: z.strictObject({
				address1: z.string().optional(),
				address2: z.string().optional(),
				city: z.string().optional(),
				company: z.string().optional(),
				country_code: z.string().optional(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				discounts: z
					.array(
						z.strictObject({
							id: z.int().optional(),
							code: z.string().optional(),
						}),
					)
					.optional(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				order_attributes: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				order_note: z.string().optional(),
				payment_method_id: z.int().optional(),
				phone: z.string().optional(),
				province: z.string().optional(),
				shipping_lines_override: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							price: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.optional(),
				zip: z.string().optional(),
			}),
		}),
		z.looseObject({
			address: z.looseObject({
				id: z.number(),
				payment_method_id: z.number().nullish(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_code: z.string().nullish(),
				created_at: z.string().nullish(),
				customer_id: z.number().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				order_note: z.string().nullish(),
				phone: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				province: z.string().nullish(),
				updated_at: z.string().nullish(),
				zip: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/addresses/${encodeURIComponent(a['id'])}`,
			query: { commit: a['commit'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'addresses.validate': operation(
		'Validate an address',
		'read',
		z.strictObject({
			body: z.strictObject({
				address1: z.string().optional(),
				address2: z.string().optional(),
				city: z.string().optional(),
				province: z.string().optional(),
				zip: z.string().optional(),
			}),
		}),
		z.looseObject({
			city: z.string(),
			state: z.string().nullish(),
			state_name: z.string().nullish(),
			zipcode: z.string().nullish(),
			errors: z.looseObject({}).nullish(),
		}),
		(a) => ({ path: `/addresses/validate`, method: 'POST', body: a.body }),
	),
	'batchTasks.get': operation(
		'Retrieve a batch task',
		'read',
		z.strictObject({ batch_id: segment, task_id: segment }),
		z.looseObject({
			async_batch_task: z.looseObject({
				id: z.number(),
				batch_id: z.number().nullish(),
				status: z.string().nullish(),
				result: z.json().nullish(),
				queued_at: z.json().nullish(),
				started_at: z.json().nullish(),
				stalled_at: z.json().nullish(),
				completed_at: z.json().nullish(),
				deleted_at: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/async_batches/${encodeURIComponent(a['batch_id'])}/tasks/${encodeURIComponent(a['task_id'])}`,
		}),
	),
	'batchTasks.list': operation(
		'List batch tasks',
		'read',
		z.strictObject({
			batch_id: segment,
			ids: z.string().optional(),
			status: z
				.enum(['pending', 'queued', 'processing', 'success', 'fail'])
				.optional(),
			completed: z.boolean().optional(),
			sort_by: z.enum(['id-asc', 'id-desc']).optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			async_batch_tasks: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/async_batches/${encodeURIComponent(a['batch_id'])}/tasks`,
			query: {
				ids: a['ids'],
				status: a['status'],
				completed: a['completed'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'batches.get': operation(
		'Retrieve a batch',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			async_batch: z.looseObject({
				id: z.number(),
				batch_type: z.string().nullish(),
				closed_at: z.json().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				expired_at: z.string().nullish(),
				fail_task_count: z.number().nullish(),
				status: z.string().nullish(),
				submitted_at: z.json().nullish(),
				success_task_count: z.number().nullish(),
				total_task_count: z.number().nullish(),
				updated_at: z.string().nullish(),
				version: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/async_batches/${encodeURIComponent(a['id'])}` }),
	),
	'batches.list': operation(
		'List batches',
		'read',
		z.strictObject({
			batch_type: z
				.enum([
					'address_discount_apply',
					'address_discount_remove',
					'address_update',
					'bulk_customer_notification_preferences_accepted_update',
					'bulk_customer_notification_preferences_declined_update',
					'bulk_customers_update',
					'bulk_plans_create',
					'bulk_plans_delete',
					'bulk_plans_update',
					'bulk_subscriptions_create',
					'bulk_subscriptions_delete',
					'bulk_subscriptions_update',
					'bundle_bulk_swap',
					'bundle_selection_assign',
					'bundle_selection_update',
					'bundle_selections_delete',
					'bundle_selections_sync_price',
					'change_next_charge_date',
					'charge_process',
					'credit_account_create',
					'credit_account_update',
					'discount_create',
					'discount_delete',
					'discount_update',
					'free_gifts_add',
					'free_gifts_remove',
					'onetime_create',
					'onetime_delete',
					'onetime_update',
					'plan_create',
					'product_create',
					'product_delete',
					'product_update',
					'product_variant_tax_code_update',
					'subscription_cancel',
					'subscription_update',
				])
				.optional(),
			status: z
				.enum([
					'not_started',
					'processing',
					'running',
					'completed',
					'failed',
					'terminated',
				])
				.optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'created_at-asc', 'created_at-desc'])
				.optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			async_batches: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/async_batches`,
			query: {
				batch_type: a['batch_type'],
				status: a['status'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'bundleProducts.get': operation(
		'Retrieve a bundle product',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			bundle_product: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				custom_prices: z.boolean().nullish(),
				customization_window: z.json().nullish(),
				customization_window_disabled_message: z.json().nullish(),
				default_bundle_variant_id: z.json().nullish(),
				delivery_cycles_version: z.string().nullish(),
				description: z.json().nullish(),
				external_product_id: z.string().nullish(),
				is_customizable: z.boolean().nullish(),
				layout_settings_version: z.string().nullish(),
				max_quantity_per_variant: z.number().nullish(),
				price_rule: z.string().nullish(),
				reset_box_contents: z.boolean().nullish(),
				title: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/bundle_products/${encodeURIComponent(a['id'])}` }),
	),
	'bundleProducts.list': operation(
		'List bundle products',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			cursor: z.string().optional(),
			page: z.int().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'updated_at-asc', 'updated_at-desc'])
				.optional(),
			external_product_ids: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			updated_at_max: z.string().optional(),
			price_rules: z.enum(['preset', 'fixed', 'dynamic']).optional(),
			reset_box_contents: z.boolean().optional(),
			published: z.boolean().optional(),
			search_term: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			bundle_products: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/bundle_products`,
			query: {
				limit: a['limit'],
				cursor: a['cursor'],
				page: a['page'],
				sort_by: a['sort_by'],
				external_product_ids: a['external_product_ids'],
				created_at_min: a['created_at_min'],
				created_at_max: a['created_at_max'],
				updated_at_min: a['updated_at_min'],
				updated_at_max: a['updated_at_max'],
				price_rules: a['price_rules'],
				reset_box_contents: a['reset_box_contents'],
				published: a['published'],
				search_term: a['search_term'],
			},
		}),
	),
	'bundleSelections.get': operation(
		'Retrieve a bundle selection',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			bundle_selection: z.looseObject({
				id: z.number(),
				bundle_variant: z.number().nullish(),
				purchase_item_id: z.number().nullish(),
				created_at: z.string().nullish(),
				external_product_id: z.string().nullish(),
				external_variant_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				charge_id: z.json().nullish(),
				order_id: z.json().nullish(),
				items_count: z.number().nullish(),
			}),
		}),
		(a) => ({ path: `/bundle_selections/${encodeURIComponent(a['id'])}` }),
	),
	'bundleSelections.list': operation(
		'List bundle selections',
		'read',
		z.strictObject({
			purchase_item_ids: z.string().optional(),
			bundle_variant_ids: z.string().optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
			sort_by: z.string().optional(),
			active_purchase_items: z.boolean().optional(),
			updated_at_min: z.string().optional(),
			updated_at_max: z.string().optional(),
			cursor: z.string().optional(),
			charge_ids: z.string().optional(),
			item_external_product_ids: z.string().optional(),
			item_external_variant_ids: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			bundle_selections: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/bundle_selections`,
			query: {
				purchase_item_ids: a['purchase_item_ids'],
				bundle_variant_ids: a['bundle_variant_ids'],
				limit: a['limit'],
				page: a['page'],
				sort_by: a['sort_by'],
				active_purchase_items: a['active_purchase_items'],
				updated_at_min: a['updated_at_min'],
				updated_at_max: a['updated_at_max'],
				cursor: a['cursor'],
				charge_ids: a['charge_ids'],
				item_external_product_ids: a['item_external_product_ids'],
				item_external_variant_ids: a['item_external_variant_ids'],
			},
		}),
	),
	'chargeActivities.list': operation(
		'List charge activities',
		'read',
		z.strictObject({
			ids: z.string().optional(),
			charge_id: z.int().optional(),
			address_id: z.int().optional(),
			payment_method_id: z.int().optional(),
			activity_type: z.string().optional(),
			activity_sub_type: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			include: z.enum(['payment_methods', 'charge']).optional(),
			sort_by: z.enum(['id-asc', 'id-desc']).optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			charge_activities: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/charge_activities`,
			query: {
				ids: a['ids'],
				charge_id: a['charge_id'],
				address_id: a['address_id'],
				payment_method_id: a['payment_method_id'],
				activity_type: a['activity_type'],
				activity_sub_type: a['activity_sub_type'],
				created_at_min: a['created_at_min'],
				created_at_max: a['created_at_max'],
				include: a['include'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'charges.get': operation(
		'Retrieve a charge',
		'read',
		z.strictObject({
			id: segment,
			include: z
				.enum([
					'address',
					'bundle_selections',
					'charge_activities',
					'credit_projection',
					'customer',
					'metafields',
					'order_modifications',
					'payment_methods',
					'subscriptions',
					'transactions',
				])
				.optional(),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				taxes_included: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'charges.list': operation(
		'List charges',
		'read',
		z.strictObject({
			address_id: z.string().optional(),
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			cursor: z.string().optional(),
			customer_email: z.string().optional(),
			customer_id: z.string().optional(),
			discount_code: z.string().optional(),
			discount_id: z.string().optional(),
			error_type: z.string().optional(),
			external_order_id: z.string().optional(),
			external_product_ids: z.string().optional(),
			external_variant_ids: z.string().optional(),
			ids: z.string().optional(),
			include: z
				.enum([
					'address',
					'bundle_selections',
					'charge_activities',
					'customer',
					'metafields',
					'order_modifications',
					'payment_methods',
					'subscriptions',
					'transactions',
				])
				.optional(),
			limit: z.string().optional(),
			not_error_type: z.string().optional(),
			page: z.string().optional(),
			purchase_item_id: z.string().optional(),
			purchase_item_ids: z.string().optional(),
			scheduled_at: z.string().optional(),
			scheduled_at_max: z.string().optional(),
			scheduled_at_min: z.string().optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'created_at-asc',
					'created_at-desc',
					'updated_at-asc',
					'updated_at-desc',
					'scheduled_at-asc',
					'scheduled_at-desc',
				])
				.optional(),
			status: z
				.enum([
					'success',
					'queued',
					'error',
					'refunded',
					'partially_refunded',
					'skipped',
					'pending_manual_payment',
					'pending_manual_payment_overdue',
					'pending',
				])
				.optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			processed_at_min: z.string().optional(),
			processed_at_max: z.string().optional(),
		}),
		z.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			charges: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/charges`,
			query: {
				address_id: a['address_id'],
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				cursor: a['cursor'],
				customer_email: a['customer_email'],
				customer_id: a['customer_id'],
				discount_code: a['discount_code'],
				discount_id: a['discount_id'],
				error_type: a['error_type'],
				external_order_id: a['external_order_id'],
				external_product_ids: a['external_product_ids'],
				external_variant_ids: a['external_variant_ids'],
				ids: a['ids'],
				include: a['include'],
				limit: a['limit'],
				not_error_type: a['not_error_type'],
				page: a['page'],
				purchase_item_id: a['purchase_item_id'],
				purchase_item_ids: a['purchase_item_ids'],
				scheduled_at: a['scheduled_at'],
				scheduled_at_max: a['scheduled_at_max'],
				scheduled_at_min: a['scheduled_at_min'],
				sort_by: a['sort_by'],
				status: a['status'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
				processed_at_min: a['processed_at_min'],
				processed_at_max: a['processed_at_max'],
			},
		}),
	),
	'checkouts.create': operation(
		'Create a checkout',
		'write',
		z.strictObject({
			get_shipping_rates: z.boolean().optional(),
			partial_shipping: z.boolean().optional(),
			body: z.strictObject({
				analytics_data: z
					.strictObject({
						utm_params: z
							.array(
								z.strictObject({
									utm_campaign: z.string().optional(),
									utm_content: z.string().optional(),
									utm_data_source: z.string(),
									utm_source: z.string().optional(),
									utm_medium: z.string().optional(),
									utm_term: z.string().optional(),
									utm_timestamp: z.string(),
								}),
							)
							.optional(),
					})
					.optional(),
				applied_discounts: z
					.array(z.strictObject({ discount_code: z.string().optional() }))
					.optional(),
				applied_shipping_rate: z
					.strictObject({ handle: z.string().optional() })
					.optional(),
				custom_shipping_rate_options: z
					.array(
						z.strictObject({
							code: z.string(),
							price: z.string(),
							title: z.string(),
							handle: z.string(),
						}),
					)
					.optional(),
				billing_address: z
					.strictObject({
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						company: z.string().optional(),
						country_code: z.string(),
						first_name: z.string().optional(),
						last_name: z.string(),
						phone: z.string().optional(),
						province: z.string().optional(),
						zip: z.string().optional(),
					})
					.optional(),
				currency: z.string().optional(),
				email: z.string().optional(),
				external_checkout_id: z.string().optional(),
				external_checkout_source: z
					.enum(['big_commerce', 'headless', 'magento', 'shopify'])
					.optional(),
				line_items: z.array(
					z.strictObject({
						external_line_item_id: z
							.strictObject({ ecommerce: z.string().optional() })
							.optional(),
						external_product_id: z
							.strictObject({ ecommerce: z.string() })
							.optional(),
						external_variant_id: z.strictObject({ ecommerce: z.string() }),
						handle: z.string().optional(),
						images: z
							.strictObject({
								large: z.string().optional(),
								medium: z.string().optional(),
								small: z.string().optional(),
								original: z.string().optional(),
							})
							.optional(),
						properties: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
						quantity: z.int(),
						recurring_unit_price: z.string().optional(),
						requires_shipping: z.boolean().optional(),
						sku: z.string().optional(),
						subscription_preferences: z
							.strictObject({
								charge_interval_frequency: z.int().optional(),
								cutoff_day_of_month: z.int().optional(),
								cutoff_day_of_week: z.int().optional(),
								expire_after_specific_number_of_charges: z.int().optional(),
								order_day_of_month: z.int().optional(),
								order_day_of_week: z.int().optional(),
								order_interval_frequency: z.int().optional(),
								interval_unit: z.enum(['day', 'week', 'month']).optional(),
							})
							.optional(),
						taxable: z.boolean().optional(),
						title: z.string().optional(),
						unit_price: z.string().optional(),
						variant_title: z.string().optional(),
						weight: z.int().optional(),
					}),
				),
				note: z.string().optional(),
				order_attributes: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				payments: z
					.array(
						z.strictObject({
							payment_type: z.string(),
							payment_processor: z.string(),
							payment_token: z.string(),
							authorization_token: z.string().optional(),
						}),
					)
					.optional(),
				shipping_address: z
					.strictObject({
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						company: z.string().optional(),
						country_code: z.string(),
						first_name: z.string().optional(),
						last_name: z.string(),
						phone: z.string().optional(),
						province: z.string().optional(),
						shipping_lines_override: z.array(z.string()).optional(),
						zip: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			checkout: z.looseObject({
				charge_id: z.json().nullish(),
				completed_at: z.json().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				email: z.string().nullish(),
				external_checkout_id: z.string().nullish(),
				external_checkout_source: z.string().nullish(),
				note: z.string().nullish(),
				payment_processor: z.json().nullish(),
				requires_shipping: z.boolean().nullish(),
				subtotal_price: z.string().nullish(),
				taxable: z.boolean().nullish(),
				taxes_included: z.boolean().nullish(),
				token: z.string(),
				total_price: z.string().nullish(),
				total_tax: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/checkouts`,
			query: {
				get_shipping_rates: a['get_shipping_rates'],
				partial_shipping: a['partial_shipping'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'checkouts.get': operation(
		'Retrieve a checkout',
		'read',
		z.strictObject({ token: segment }),
		z.looseObject({
			checkout: z.looseObject({
				charge_id: z.json().nullish(),
				completed_at: z.json().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				email: z.string().nullish(),
				external_checkout_id: z.string().nullish(),
				external_checkout_source: z.string().nullish(),
				note: z.string().nullish(),
				payment_processor: z.json().nullish(),
				requires_shipping: z.boolean().nullish(),
				subtotal_price: z.string().nullish(),
				taxable: z.boolean().nullish(),
				taxes_included: z.boolean().nullish(),
				token: z.string(),
				total_price: z.string().nullish(),
				total_tax: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/checkouts/${encodeURIComponent(a['token'])}` }),
	),
	'checkouts.getShippingAddress': operation(
		'Retrieve shipping rates',
		'read',
		z.strictObject({ token: segment }),
		z.looseObject({
			shipping_rates: z.array(
				z.looseObject({
					checkout: z.looseObject({ subtotal_price: z.string() }),
				}),
			),
		}),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/shipping_rates`,
		}),
	),
	'checkouts.update': operation(
		'Update a checkout',
		'write',
		z.strictObject({
			token: segment,
			get_shipping_rates: z.boolean().optional(),
			partial_shipping: z.boolean().optional(),
			body: z.strictObject({
				analytics_data: z
					.strictObject({
						utm_params: z
							.array(
								z.strictObject({
									utm_campaign: z.string().optional(),
									utm_content: z.string().optional(),
									utm_data_source: z.string(),
									utm_source: z.string().optional(),
									utm_medium: z.string().optional(),
									utm_term: z.string().optional(),
									utm_timestamp: z.string(),
								}),
							)
							.optional(),
					})
					.optional(),
				applied_discounts: z
					.array(z.strictObject({ discount_code: z.string().optional() }))
					.optional(),
				applied_shipping_rate: z
					.strictObject({
						code: z.string().optional(),
						delivery_range: z.string().optional(),
						description: z.string().optional(),
						handle: z.string().optional(),
						name: z.string().optional(),
						phone_required: z.string().optional(),
						price: z.string().optional(),
						title: z.string().optional(),
					})
					.optional(),
				billing_address: z
					.strictObject({
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						company: z.string().optional(),
						country_code: z.string(),
						first_name: z.string().optional(),
						last_name: z.string(),
						phone: z.string().optional(),
						province: z.string().optional(),
						zip: z.string().optional(),
					})
					.optional(),
				custom_shipping_rate_options: z
					.array(
						z.strictObject({
							code: z.string(),
							price: z.string(),
							title: z.string(),
							handle: z.string(),
						}),
					)
					.optional(),
				currency: z.string().optional(),
				email: z.string().optional(),
				external_checkout_id: z.string().optional(),
				external_checkout_source: z
					.enum(['big_commerce', 'headless', 'magento', 'shopify'])
					.optional(),
				line_items: z
					.array(
						z.strictObject({
							external_line_item_id: z
								.strictObject({ ecommerce: z.string().optional() })
								.optional(),
							external_product_id: z
								.strictObject({ ecommerce: z.string() })
								.optional(),
							external_variant_id: z.strictObject({ ecommerce: z.string() }),
							handle: z.string().optional(),
							images: z
								.strictObject({
									large: z.string().optional(),
									medium: z.string().optional(),
									small: z.string().optional(),
									original: z.string().optional(),
								})
								.optional(),
							properties: z
								.array(
									z.strictObject({
										name: z.string().optional(),
										value: z.string().optional(),
									}),
								)
								.optional(),
							quantity: z.int(),
							recurring_unit_price: z.string().optional(),
							requires_shipping: z.boolean().optional(),
							sku: z.string().optional(),
							subscription_preferences: z
								.strictObject({
									charge_interval_frequency: z.int().optional(),
									cutoff_day_of_month: z.int().optional(),
									cutoff_day_of_week: z.int().optional(),
									expire_after_specific_number_of_charges: z.int().optional(),
									order_day_of_month: z.int().optional(),
									order_day_of_week: z.int().optional(),
									order_interval_frequency: z.int().optional(),
									interval_unit: z.enum(['day', 'week', 'month']).optional(),
								})
								.optional(),
							taxable: z.boolean().optional(),
							title: z.string().optional(),
							unit_price: z.string().optional(),
							variant_title: z.string().optional(),
							weight: z.int().optional(),
						}),
					)
					.optional(),
				note: z.string().optional(),
				order_attributes: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				payments: z
					.array(
						z.strictObject({
							payment_type: z.string(),
							payment_processor: z.string(),
							payment_token: z.string(),
							authorization_token: z.string().optional(),
						}),
					)
					.optional(),
				shipping_address: z
					.strictObject({
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						company: z.string().optional(),
						country_code: z.string(),
						first_name: z.string().optional(),
						last_name: z.string(),
						phone: z.string().optional(),
						province: z.string().optional(),
						shipping_lines_override: z.array(z.string()).optional(),
						zip: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			checkout: z.looseObject({
				billing_address: z.json().nullish(),
				buyer_accepts_marketing: z.boolean().nullish(),
				charge_id: z.json().nullish(),
				completed_at: z.json().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				discount_code: z.string().nullish(),
				email: z.string().nullish(),
				external_checkout_id: z.string().nullish(),
				external_checkout_source: z.string().nullish(),
				note: z.json().nullish(),
				order_attributes: z.json().nullish(),
				payment_processor: z.json().nullish(),
				payment_processor_customer_id: z.json().nullish(),
				payment_processor_transaction_id: z.json().nullish(),
				phone: z.json().nullish(),
				requires_shipping: z.boolean().nullish(),
				shipping_line: z.json().nullish(),
				shipping_rate: z.json().nullish(),
				subtotal_price: z.string().nullish(),
				taxes_included: z.boolean().nullish(),
				token: z.string(),
				total_price: z.string().nullish(),
				total_tax: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}`,
			query: {
				get_shipping_rates: a['get_shipping_rates'],
				partial_shipping: a['partial_shipping'],
			},
			method: 'PUT',
			body: a.body,
		}),
	),
	'collectionProducts.add': operation(
		'Add collection products',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				collection_products: z.array(
					z.strictObject({ external_product_id: z.string() }),
				),
			}),
		}),
		z.looseObject({
			collection_products: z.array(
				z.looseObject({ collection_id: z.number() }),
			),
		}),
		(a) => ({
			path: `/collections/${encodeURIComponent(a['id'])}/collection_products-bulk`,
			method: 'POST',
			body: a.body,
		}),
	),
	'collectionProducts.list': operation(
		'List collections products',
		'read',
		z.strictObject({
			collection_id: z.int().optional(),
			external_product_id: z.string().optional(),
			sort_by: z.enum(['id-asc', 'id-desc']).optional(),
			limit: z.int().optional(),
			cursor: z.string().optional(),
			page: z.int().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			collection_products: z.array(
				z.looseObject({ collection_id: z.number() }),
			),
		}),
		(a) => ({
			path: `/collection_products`,
			query: {
				collection_id: a['collection_id'],
				external_product_id: a['external_product_id'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				cursor: a['cursor'],
				page: a['page'],
			},
		}),
	),
	'collections.create': operation(
		'Create a collection',
		'write',
		z.strictObject({
			body: z.strictObject({
				description: z.string(),
				sort_order: z
					.enum([
						'id-asc',
						'id-desc',
						'created_at-asc',
						'created_at-desc',
						'updated_at-asc',
						'updated_at-desc',
						'title-asc',
						'title-desc',
						'manual',
					])
					.optional(),
				title: z.string(),
				type: z.enum(['automatic', 'manual']).optional(),
			}),
		}),
		z.looseObject({
			collection: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				sort_order: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/collections`, method: 'POST', body: a.body }),
	),
	'collections.get': operation(
		'Retrieve a collection',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			collection: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				sort_order: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/collections/${encodeURIComponent(a['id'])}` }),
	),
	'collections.list': operation(
		'List collections',
		'read',
		z.strictObject({
			title: z.string().optional(),
			ids: z.string().optional(),
			type: z.enum(['automatic', 'manual']).optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'created_at-asc',
					'created_at-desc',
					'updated_at-asc',
					'updated_at-desc',
					'title-asc',
					'title-desc',
				])
				.optional(),
			limit: z.int().optional(),
			cursor: z.string().optional(),
			page: z.int().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			collections: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/collections`,
			query: {
				title: a['title'],
				ids: a['ids'],
				type: a['type'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				cursor: a['cursor'],
				page: a['page'],
			},
		}),
	),
	'collections.modifySort': operation(
		'Reorder collection products',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				move_to_top: z.array(z.string()).optional(),
				move_to_bottom: z.array(z.string()).optional(),
				move_to_position: z
					.strictObject({
						external_product_ids: z.array(z.string()).optional(),
						new_position: z.int().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			collection: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				sort_order: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/collections/${encodeURIComponent(a['id'])}/modify_sort`,
			method: 'POST',
			body: a.body,
		}),
	),
	'collections.update': operation(
		'Update a collection',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				description: z.string().optional(),
				sort_order: z
					.enum([
						'id-asc',
						'id-desc',
						'created_at-asc',
						'created_at-desc',
						'updated_at-asc',
						'updated_at-desc',
						'title-asc',
						'title-desc',
						'manual',
					])
					.optional(),
				title: z.string().optional(),
				manual_sort_order: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({
			collection: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				sort_order: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/collections/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'creditAccounts.get': operation(
		'Retrieve a credit account',
		'read',
		z.strictObject({ id: segment, include: z.enum(['customer']).optional() }),
		z.looseObject({
			credit_account: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				available_balance: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				expires_at: z.json().nullish(),
				initial_value: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'creditAccounts.getAdjustment': operation(
		'Retrieve a credit adjustment for a credit account',
		'read',
		z.strictObject({
			id: segment,
			credit_adjustment_id: segment,
			include: z.enum(['customer']).optional(),
		}),
		z.looseObject({
			credit_adjustment: z.looseObject({
				id: z.number(),
				credit_account_id: z.number().nullish(),
				amount: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				ending_balance: z.string().nullish(),
				note: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}/credit_adjustments/${encodeURIComponent(a['credit_adjustment_id'])}`,
			query: { include: a['include'] },
		}),
	),
	'creditAccounts.list': operation(
		'List credit accounts',
		'read',
		z.strictObject({
			customer_id: z.string().optional(),
			customer_ids: z.string().optional(),
			expires_at_min: z.string().optional(),
			expires_at_max: z.string().optional(),
			limit: z.string().optional(),
			ids: z.string().optional(),
			include: z.enum(['customer']).optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'expires_at-asc', 'expires_at-desc'])
				.optional(),
			page: z.string().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			credit_accounts: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/credit_accounts`,
			query: {
				customer_id: a['customer_id'],
				customer_ids: a['customer_ids'],
				expires_at_min: a['expires_at_min'],
				expires_at_max: a['expires_at_max'],
				limit: a['limit'],
				ids: a['ids'],
				include: a['include'],
				sort_by: a['sort_by'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'creditAccounts.listAdjustments': operation(
		'List Credit Adjustments for a Credit Account',
		'read',
		z.strictObject({
			id: segment,
			limit: z.string().optional(),
			ids: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			updated_at_max: z.string().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'updated_at-asc', 'updated_at-desc'])
				.optional(),
			page: z.string().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			credit_adjustments: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}/credit_adjustments`,
			query: {
				limit: a['limit'],
				ids: a['ids'],
				created_at_min: a['created_at_min'],
				created_at_max: a['created_at_max'],
				updated_at_min: a['updated_at_min'],
				updated_at_max: a['updated_at_max'],
				sort_by: a['sort_by'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'creditAccounts.summary': operation(
		'Retrieve a credit account summary',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			credit_account: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				available_balance: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				expires_at: z.json().nullish(),
				initial_value: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}/summary`,
		}),
	),
	'creditAdjustments.get': operation(
		'Retrieve a credit adjustment',
		'read',
		z.strictObject({ id: segment, include: z.enum(['customer']).optional() }),
		z.looseObject({
			credit_adjustment: z.looseObject({
				id: z.number(),
				credit_account_id: z.number().nullish(),
				amount: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				ending_balance: z.string().nullish(),
				note: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/credit_adjustments/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'creditAdjustments.list': operation(
		'List credit adjustments',
		'read',
		z.strictObject({
			ids: z.string().optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			limit: z.string().optional(),
			updated_at_min: z.string().optional(),
			updated_at_max: z.string().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'updated_at-asc', 'updated_at-desc'])
				.optional(),
			page: z.string().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			credit_adjustments: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/credit_adjustments`,
			query: {
				ids: a['ids'],
				created_at_min: a['created_at_min'],
				created_at_max: a['created_at_max'],
				limit: a['limit'],
				updated_at_min: a['updated_at_min'],
				updated_at_max: a['updated_at_max'],
				sort_by: a['sort_by'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'customerEntitlements.list': operation(
		'List customer entitlements',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			customer_id: z.string().optional(),
			include: z.enum(['entitlement_feature']).optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				entitlement_feature_id: z.number().nullish(),
				granted_by_id: z.string().nullish(),
				granted_by_type: z.string().nullish(),
				expires_at: z.string().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/customer_entitlements`,
			query: {
				cursor: a['cursor'],
				customer_id: a['customer_id'],
				include: a['include'],
				limit: a['limit'],
				page: a['page'],
			},
		}),
	),
	'customers.create': operation(
		'Create a customer',
		'write',
		z.strictObject({
			body: z.strictObject({
				analytics_data: z
					.strictObject({
						utm_params: z
							.array(
								z.strictObject({
									utm_data_source: z.string().optional(),
									utm_source: z.string().optional(),
									utm_medium: z.string().optional(),
									utm_campaign: z.string().optional(),
									utm_term: z.string().optional(),
									utm_content: z.string().optional(),
									utm_timestamp: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				email: z.string(),
				external_customer_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				first_name: z.string(),
				last_name: z.string(),
				phone: z.string().optional(),
				tax_exempt: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			customer: z.looseObject({
				id: z.number(),
				apply_credit_to_next_checkout_charge: z.boolean().nullish(),
				backup_payment_methods_enabled: z.json().nullish(),
				can_add_payment_method: z.boolean().nullish(),
				created_at: z.string().nullish(),
				email: z.string().nullish(),
				first_charge_processed_at: z.string().nullish(),
				first_name: z.string().nullish(),
				has_payment_method_in_dunning: z.boolean().nullish(),
				has_valid_payment_method: z.boolean().nullish(),
				hash: z.string().nullish(),
				last_name: z.string().nullish(),
				payment_method_fallback_on_failure_disabled: z.boolean().nullish(),
				phone: z.json().nullish(),
				recharge_lifetime_value_total_amount_store_default_currency: z
					.json()
					.nullish(),
				subscriptions_active_count: z.number().nullish(),
				subscriptions_total_count: z.number().nullish(),
				subscription_related_charge_streak: z.number().nullish(),
				tax_exempt: z.boolean().nullish(),
				total_processed_charge_count: z.number().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/customers`, method: 'POST', body: a.body }),
	),
	'customers.creditSummary': operation(
		"Retrieve a customer's credit summary",
		'read',
		z.strictObject({
			id: segment,
			include: z.enum(['credit_details']).optional(),
			presentment_currency_code: z.string().optional(),
		}),
		z.looseObject({
			credit_summary: z.looseObject({
				customer_id: z.number(),
				total_available_balance: z.string().nullish(),
				currency_code: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}/credit_summary`,
			query: {
				include: a['include'],
				presentment_currency_code: a['presentment_currency_code'],
			},
		}),
	),
	'customers.deliverySchedule': operation(
		'Retrieve a customer delivery schedule',
		'read',
		z.strictObject({
			id: segment,
			delivery_count_future: z.int().optional(),
			future_interval: z.int().optional(),
			date_max: z.string().optional(),
		}),
		z.looseObject({
			deliverySchedule: z.looseObject({
				customer: z.looseObject({ id: z.number() }),
			}),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}/delivery_schedule`,
			query: {
				delivery_count_future: a['delivery_count_future'],
				future_interval: a['future_interval'],
				date_max: a['date_max'],
			},
		}),
	),
	'customers.get': operation(
		'Retrieve a customer',
		'read',
		z.strictObject({
			id: segment,
			include: z
				.enum([
					'addresses',
					'announcements',
					'gift_purchases',
					'memberships',
					'metafields',
					'payment_methods',
					'punch_card_progress',
					'referral_info',
					'subscriptions',
				])
				.optional(),
		}),
		z.looseObject({
			customer: z.looseObject({
				id: z.number(),
				apply_credit_to_next_checkout_charge: z.boolean().nullish(),
				backup_payment_methods_enabled: z.json().nullish(),
				can_add_payment_method: z.boolean().nullish(),
				created_at: z.string().nullish(),
				email: z.string().nullish(),
				first_charge_processed_at: z.string().nullish(),
				first_name: z.string().nullish(),
				has_payment_method_in_dunning: z.boolean().nullish(),
				has_valid_payment_method: z.boolean().nullish(),
				hash: z.string().nullish(),
				last_name: z.string().nullish(),
				payment_method_fallback_on_failure_disabled: z.boolean().nullish(),
				phone: z.string().nullish(),
				recharge_lifetime_value_total_amount_store_default_currency: z
					.json()
					.nullish(),
				subscriptions_active_count: z.number().nullish(),
				subscriptions_total_count: z.number().nullish(),
				subscription_related_charge_streak: z.number().nullish(),
				tax_exempt: z.boolean().nullish(),
				total_processed_charge_count: z.number().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'customers.list': operation(
		'List customers',
		'read',
		z.strictObject({
			email: z.string().optional(),
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			hash: z.string().optional(),
			ids: z.string().optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
			external_customer_id: z.string().optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			include: z
				.enum([
					'addresses',
					'announcements',
					'gift_purchases',
					'memberships',
					'metafields',
					'payment_methods',
					'punch_card_progress',
					'referral_info',
					'subscriptions',
				])
				.optional(),
			phone: z.string().optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'updated_at-asc',
					'updated_at-desc',
					'created_at-asc',
					'created_at-desc',
				])
				.optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			customers: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/customers`,
			query: {
				email: a['email'],
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				hash: a['hash'],
				ids: a['ids'],
				limit: a['limit'],
				page: a['page'],
				external_customer_id: a['external_customer_id'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
				include: a['include'],
				phone: a['phone'],
				sort_by: a['sort_by'],
				cursor: a['cursor'],
			},
		}),
	),
	'customers.notificationPreferencesGet': operation(
		"Retrieve a customer's notification preferences",
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			notification_preferences: z.looseObject({
				email: z.looseObject({
					transactional: z.looseObject({ status: z.string() }),
				}),
			}),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}/notification_preferences`,
		}),
	),
	'customers.update': operation(
		'Update a customer',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				analytics_data: z
					.strictObject({
						utm_params: z
							.array(
								z.strictObject({
									utm_data_source: z.string().optional(),
									utm_source: z.string().optional(),
									utm_medium: z.string().optional(),
									utm_campaign: z.string().optional(),
									utm_term: z.string().optional(),
									utm_content: z.string().optional(),
									utm_timestamp: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				apply_credit_to_next_checkout_charge: z.boolean().optional(),
				apply_credit_to_next_recurring_charge: z.boolean().optional(),
				apply_credit_to_next_recurring_charge_channel: z
					.enum([
						'merchant_portal',
						'customer_portal',
						'checkout',
						'cancellation_prevention',
						'winbacks',
						'api',
					])
					.optional(),
				backup_payment_methods_enabled: z.boolean().optional(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				email: z.string().optional(),
				external_customer_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				payment_method_fallback_on_failure_disabled: z.boolean().optional(),
				phone: z.string().optional(),
				tax_exempt: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			customer: z.looseObject({
				id: z.number(),
				apply_credit_to_next_checkout_charge: z.boolean().nullish(),
				backup_payment_methods_enabled: z.json().nullish(),
				can_add_payment_method: z.boolean().nullish(),
				created_at: z.string().nullish(),
				email: z.string().nullish(),
				first_charge_processed_at: z.string().nullish(),
				first_name: z.string().nullish(),
				has_payment_method_in_dunning: z.boolean().nullish(),
				has_valid_payment_method: z.boolean().nullish(),
				hash: z.string().nullish(),
				last_name: z.string().nullish(),
				payment_method_fallback_on_failure_disabled: z.boolean().nullish(),
				phone: z.string().nullish(),
				recharge_lifetime_value_total_amount_store_default_currency: z
					.json()
					.nullish(),
				subscriptions_active_count: z.number().nullish(),
				subscriptions_total_count: z.number().nullish(),
				tax_exempt: z.boolean().nullish(),
				total_processed_charge_count: z.number().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'discounts.create': operation(
		'Create a discount',
		'write',
		z.strictObject({
			body: z.strictObject({
				applies_to: z
					.strictObject({
						ids: z.array(z.string()).optional(),
						purchase_item_type: z
							.enum(['ALL', 'ONETIME', 'SUBSCRIPTION'])
							.optional(),
						resource: z
							.enum([
								'shopify_product',
								'shopify_collection_id',
								'collection_id',
							])
							.optional(),
					})
					.optional(),
				channel_settings: z
					.strictObject({
						api: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
						customer_portal: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
						merchant_portal: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
						checkout_page: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				code: z.string(),
				ends_at: z.string().optional(),
				external_discount_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_discount_source: z
					.enum(['big_commerce', 'shopify', 'recharge', 'headless', 'magento'])
					.optional(),
				prerequisite_subtotal_min: z.string().optional(),
				starts_at: z.string().optional(),
				status: z.enum(['enabled', 'disabled']).optional(),
				title: z.string().optional(),
				usage_limits: z
					.strictObject({
						one_application_per_customer: z.boolean().optional(),
						first_time_customer_restriction: z.boolean().optional(),
						max_subsequent_redemptions: z.int().optional(),
						redemptions: z.int().optional(),
						automatic_redemptions_per_customer: z.int().optional(),
					})
					.optional(),
				value: z.string(),
				value_type: z.enum(['fixed_amount', 'percentage', 'shipping']),
			}),
		}),
		z.looseObject({
			discount: z.looseObject({
				id: z.number(),
				application_method: z.string().nullish(),
				applies_to_existing_addresses: z.boolean().nullish(),
				code: z.string().nullish(),
				created_at: z.string().nullish(),
				ends_at: z.json().nullish(),
				external_discount_source: z.json().nullish(),
				prerequisite_subtotal_min: z.json().nullish(),
				starts_at: z.json().nullish(),
				status: z.string().nullish(),
				title: z.json().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/discounts`, method: 'POST', body: a.body }),
	),
	'discounts.get': operation(
		'Retrieve a discount',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			discount: z.looseObject({
				id: z.number(),
				application_method: z.string().nullish(),
				applies_to_existing_addresses: z.boolean().nullish(),
				code: z.string().nullish(),
				created_at: z.string().nullish(),
				ends_at: z.json().nullish(),
				external_discount_source: z.json().nullish(),
				prerequisite_subtotal_min: z.json().nullish(),
				starts_at: z.json().nullish(),
				status: z.string().nullish(),
				title: z.json().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/discounts/${encodeURIComponent(a['id'])}` }),
	),
	'discounts.list': operation(
		'List discounts',
		'read',
		z.strictObject({
			application_method: z.enum(['code', 'automatic']).optional(),
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			cursor: z.string().optional(),
			discount_code: z.string().optional(),
			discount_title: z.string().optional(),
			discount_type: z
				.enum(['percentage', 'fixed_amount', 'shipping'])
				.optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'created_at-asc',
					'created_at-desc',
					'updated_at-asc',
					'updated_at-desc',
				])
				.optional(),
			ids: z.string().optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
			status: z.enum(['enabled', 'disabled', 'fully_disabled']).optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			wildcard_search: z.boolean().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			discounts: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/discounts`,
			query: {
				application_method: a['application_method'],
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				cursor: a['cursor'],
				discount_code: a['discount_code'],
				discount_title: a['discount_title'],
				discount_type: a['discount_type'],
				sort_by: a['sort_by'],
				ids: a['ids'],
				limit: a['limit'],
				page: a['page'],
				status: a['status'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
				wildcard_search: a['wildcard_search'],
			},
		}),
	),
	'discounts.update': operation(
		'Update a discount',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				applies_to: z
					.strictObject({
						ids: z.array(z.string()).optional(),
						purchase_item_type: z
							.enum(['ALL', 'ONETIME', 'SUBSCRIPTION'])
							.optional(),
						resource: z
							.enum([
								'shopify_product',
								'shopify_collection_id',
								'collection_id',
							])
							.optional(),
					})
					.optional(),
				channel_settings: z
					.strictObject({
						api: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
						customer_portal: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
						merchant_portal: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
						checkout_page: z
							.strictObject({ can_apply: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				code: z.string().optional(),
				commit: z.boolean().optional(),
				ends_at: z.string().optional(),
				external_discount_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_discount_source: z
					.enum(['big_commerce', 'shopify', 'recharge', 'headless', 'magento'])
					.optional(),
				prerequisite_subtotal_min: z.string().optional(),
				starts_at: z.string().optional(),
				status: z.enum(['enabled', 'disabled', 'fully_disabled']).optional(),
				usage_limits: z
					.strictObject({
						one_application_per_customer: z.boolean().optional(),
						first_time_customer_restriction: z.boolean().optional(),
						max_subsequent_redemptions: z.int().optional(),
						redemptions: z.int().optional(),
						automatic_redemptions_per_customer: z.int().optional(),
					})
					.optional(),
				value: z.string().optional(),
				value_type: z
					.enum(['fixed_amount', 'percentage', 'shipping'])
					.optional(),
			}),
		}),
		z.looseObject({
			discount: z.looseObject({
				id: z.number(),
				application_method: z.string().nullish(),
				applies_to_existing_addresses: z.boolean().nullish(),
				code: z.string().nullish(),
				created_at: z.string().nullish(),
				ends_at: z.json().nullish(),
				external_discount_source: z.json().nullish(),
				prerequisite_subtotal_min: z.json().nullish(),
				starts_at: z.json().nullish(),
				status: z.string().nullish(),
				title: z.json().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/discounts/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'events.list': operation(
		'List events',
		'read',
		z.strictObject({
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			object_type: z
				.enum([
					'address',
					'address/payment_method',
					'address_payment_method',
					'app',
					'async_batch',
					'bundle_product',
					'bundle_selection',
					'cancellation_flow',
					'charge',
					'checkout',
					'collection',
					'collection_product',
					'credit_account',
					'credit_adjustment',
					'customer',
					'delivery_profile',
					'discount',
					'email',
					'fraud_investigation',
					'membership',
					'membership_program',
					'membership_program_condition',
					'monthly_sku_swap_workflow_adapter',
					'onetime',
					'order',
					'payment_method',
					'plan',
					'product',
					'purchase_item',
					'sequence_workflow_adapter',
					'shipping_window_workflow_adapter',
					'shop',
					'store',
					'subscription',
					'theme',
					'webhook',
					'widget_settings',
				])
				.optional(),
			object_id: z.int().optional(),
			verbs: z.string().optional(),
			customer_id: z.int().optional(),
			origin: z
				.enum([
					'api',
					'customer_portal',
					'external_platform',
					'merchant_portal',
					'recharge_process',
				])
				.optional(),
			verb: z
				.enum([
					'activated',
					'apply_discount',
					'cancelled',
					'captured',
					'change_next_charge_date',
					'completed',
					'create_contract',
					'created',
					'deactivated',
					'delayed',
					'deleted',
					'expired',
					'failed',
					'login',
					'max_retries_reached',
					'notification_activated',
					'notification_deactivated',
					'paid',
					'paused',
					'payment_captured',
					'payment_method_updated',
					'processed',
					'redeemed',
					'refund',
					'refunded',
					'remove_discount',
					'selling_plans_syncing',
					'set_next_charge_date',
					'skipped',
					'started',
					'success',
					'swapped',
					'uninstalled',
					'unskipped',
					'updated',
					'workflow_updated',
				])
				.optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'created_at-asc', 'created_at-desc'])
				.optional(),
			exclude_empty_customer_events: z.boolean().optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({ events: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/events`,
			query: {
				created_at_min: a['created_at_min'],
				created_at_max: a['created_at_max'],
				object_type: a['object_type'],
				object_id: a['object_id'],
				verbs: a['verbs'],
				customer_id: a['customer_id'],
				origin: a['origin'],
				verb: a['verb'],
				sort_by: a['sort_by'],
				exclude_empty_customer_events: a['exclude_empty_customer_events'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'giftPurchases.get': operation(
		'Retrieve a gift purchase',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			gift_purchase: z.looseObject({
				id: z.number(),
				credit_account_id: z.number().nullish(),
				recipient_customer_id: z.number().nullish(),
				redeemable_collection_id: z.json().nullish(),
				sender_customer_id: z.number().nullish(),
				amount: z.string().nullish(),
				created_at: z.string().nullish(),
				gift_currency: z.string().nullish(),
				gift_note: z.string().nullish(),
				notification_scheduled_at: z.string().nullish(),
				notification_sent_at: z.json().nullish(),
				redeemed_at: z.json().nullish(),
				redemption_link: z.string().nullish(),
				sender_name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/gift_purchases/${encodeURIComponent(a['id'])}` }),
	),
	'giftPurchases.list': operation(
		'List gift purchases',
		'read',
		z.strictObject({
			recipient_customer_id: z.int().optional(),
			sender_customer_id: z.int().optional(),
			credit_account_id: z.int().optional(),
			shopify_order_id: z.string().optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			gift_purchases: z.array(z.looseObject({ id: z.number() })),
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
		}),
		(a) => ({
			path: `/gift_purchases`,
			query: {
				recipient_customer_id: a['recipient_customer_id'],
				sender_customer_id: a['sender_customer_id'],
				credit_account_id: a['credit_account_id'],
				shopify_order_id: a['shopify_order_id'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'lineItems.create': operation(
		'Add line items to a checkout',
		'write',
		z.strictObject({
			token: segment,
			body: z.strictObject({
				line_items: z.array(
					z.strictObject({
						external_variant_id: z.strictObject({ ecommerce: z.string() }),
						quantity: z.int(),
						external_product_id: z
							.strictObject({ ecommerce: z.string().optional() })
							.optional(),
						unit_price: z.string().optional(),
						recurring_unit_price: z.string().optional(),
						subscription_preferences: z
							.strictObject({
								charge_interval_frequency: z.int().optional(),
								order_interval_frequency: z.int().optional(),
								interval_unit: z.enum(['day', 'week', 'month']).optional(),
							})
							.optional(),
						properties: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
						title: z.string().optional(),
						variant_title: z.string().optional(),
						sku: z.string().optional(),
						weight: z.int().optional(),
						requires_shipping: z.boolean().optional(),
					}),
				),
			}),
		}),
		z.looseObject({ line_items: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items`,
			method: 'POST',
			body: a.body,
		}),
	),
	'lineItems.get': operation(
		'Retrieve a line item of a checkout',
		'read',
		z.strictObject({ token: segment, line_item_id: segment }),
		z.looseObject({
			line_item: z.looseObject({
				id: z.number(),
				external_inventory_policy: z.string().nullish(),
				handle: z.string().nullish(),
				purchase_item_type: z.string().nullish(),
				quantity: z.number().nullish(),
				recurring_unit_price: z.string().nullish(),
				requires_shipping: z.boolean().nullish(),
				sku: z.string().nullish(),
				taxable: z.boolean().nullish(),
				title: z.string().nullish(),
				total_price: z.string().nullish(),
				unit_price: z.string().nullish(),
				variant_title: z.string().nullish(),
				weight: z.number().nullish(),
				weight_unit: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items/${encodeURIComponent(a['line_item_id'])}`,
		}),
	),
	'lineItems.list': operation(
		'List line items of a checkout',
		'read',
		z.strictObject({ token: segment }),
		z.looseObject({ line_items: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items`,
		}),
	),
	'lineItems.update': operation(
		'Update a line item of a checkout',
		'write',
		z.strictObject({
			token: segment,
			line_item_id: segment,
			body: z.strictObject({
				quantity: z.int().optional(),
				unit_price: z.string().optional(),
				recurring_unit_price: z.string().optional(),
				subscription_preferences: z
					.strictObject({
						charge_interval_frequency: z.int().optional(),
						order_interval_frequency: z.int().optional(),
						interval_unit: z.enum(['day', 'week', 'month']).optional(),
					})
					.optional(),
				properties: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				requires_shipping: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			line_item: z.looseObject({
				id: z.number(),
				external_inventory_policy: z.string().nullish(),
				handle: z.string().nullish(),
				purchase_item_type: z.string().nullish(),
				quantity: z.number().nullish(),
				recurring_unit_price: z.string().nullish(),
				requires_shipping: z.boolean().nullish(),
				sku: z.string().nullish(),
				taxable: z.boolean().nullish(),
				title: z.string().nullish(),
				total_price: z.string().nullish(),
				unit_price: z.string().nullish(),
				variant_title: z.string().nullish(),
				weight: z.number().nullish(),
				weight_unit: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items/${encodeURIComponent(a['line_item_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'metafields.create': operation(
		'Create a metafield',
		'write',
		z.strictObject({
			body: z.strictObject({
				description: z.string().optional(),
				key: z.string(),
				namespace: z.string(),
				owner_id: z.int(),
				owner_resource: z.enum([
					'address',
					'store',
					'customer',
					'subscription',
					'order',
					'charge',
				]),
				value: z.string(),
				value_type: z.enum(['string', 'integer', 'json_string']),
			}),
		}),
		z.looseObject({
			metafield: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				key: z.string().nullish(),
				namespace: z.string().nullish(),
				owner_id: z.number().nullish(),
				owner_resource: z.string().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/metafields`, method: 'POST', body: a.body }),
	),
	'metafields.get': operation(
		'Retrieve a metafield',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			metafield: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				key: z.string().nullish(),
				namespace: z.string().nullish(),
				owner_id: z.number().nullish(),
				owner_resource: z.string().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/metafields/${encodeURIComponent(a['id'])}` }),
	),
	'metafields.list': operation(
		'List metafields',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.string().optional(),
			namespace: z.string().optional(),
			owner_id: z.int().optional(),
			owner_resource: z
				.enum([
					'address',
					'store',
					'customer',
					'subscription',
					'order',
					'charge',
				])
				.optional(),
			page: z.string().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'updated_at-asc', 'updated_at-desc'])
				.optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			metafields: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/metafields`,
			query: {
				cursor: a['cursor'],
				limit: a['limit'],
				namespace: a['namespace'],
				owner_id: a['owner_id'],
				owner_resource: a['owner_resource'],
				page: a['page'],
				sort_by: a['sort_by'],
			},
		}),
	),
	'metafields.update': operation(
		'Update a metafield',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				description: z.string().optional(),
				owner_id: z.int().optional(),
				owner_resource: z
					.enum([
						'address',
						'store',
						'customer',
						'subscription',
						'order',
						'charge',
					])
					.optional(),
				value: z.string().optional(),
				value_type: z.enum(['string', 'integer', 'json_string']).optional(),
			}),
		}),
		z.looseObject({
			metafield: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				key: z.string().nullish(),
				namespace: z.string().nullish(),
				owner_id: z.number().nullish(),
				owner_resource: z.string().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
				value_type: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/metafields/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'onetimes.get': operation(
		'Retrieve a onetime',
		'read',
		z.strictObject({
			id: segment,
			include: z
				.enum([
					'address',
					'bundle_product',
					'bundle_selections',
					'charge_activities',
					'customer',
					'customer_entitlements',
					'metafields',
				])
				.optional(),
			include_deleted: z.boolean().optional(),
		}),
		z.looseObject({
			onetime: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				customer_id: z.number().nullish(),
				is_cancelled: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/onetimes/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'], include_deleted: a['include_deleted'] },
		}),
	),
	'onetimes.list': operation(
		'List onetimes',
		'read',
		z.strictObject({
			address_id: z.string().optional(),
			address_ids: z.string().optional(),
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			customer_id: z.string().optional(),
			include_cancelled: z.boolean().optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
			external_variant_id: z.string().optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			ids: z.string().optional(),
			cursor: z.string().optional(),
			external_customer_id: z.string().optional(),
			include: z
				.enum([
					'address',
					'bundle_product',
					'bundle_selections',
					'charge_activities',
					'customer',
					'customer_entitlements',
					'metafields',
				])
				.optional(),
			include_deleted: z.boolean().optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'created_at-asc',
					'created_at-desc',
					'updated_at-asc',
					'updated_at-desc',
				])
				.optional(),
		}),
		z.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			onetimes: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/onetimes`,
			query: {
				address_id: a['address_id'],
				address_ids: a['address_ids'],
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				customer_id: a['customer_id'],
				include_cancelled: a['include_cancelled'],
				limit: a['limit'],
				page: a['page'],
				external_variant_id: a['external_variant_id'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
				ids: a['ids'],
				cursor: a['cursor'],
				external_customer_id: a['external_customer_id'],
				include: a['include'],
				include_deleted: a['include_deleted'],
				sort_by: a['sort_by'],
			},
		}),
	),
	'orders.get': operation(
		'Retrieve an order',
		'read',
		z.strictObject({
			id: segment,
			include: z
				.enum([
					'address',
					'customer',
					'metafields',
					'order_modifications',
					'subscriptions',
				])
				.optional(),
		}),
		z.looseObject({
			order: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				external_cart_token: z.string().nullish(),
				is_prepaid: z.boolean().nullish(),
				note: z.string().nullish(),
				processed_at: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'orders.list': operation(
		'List orders',
		'read',
		z.strictObject({
			address_id: z.string().optional(),
			charge_id: z.string().optional(),
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			cursor: z.string().optional(),
			customer_email: z.string().optional(),
			customer_id: z.string().optional(),
			external_customer_id: z.string().optional(),
			external_order_id: z.string().optional(),
			external_order_ids: z.string().optional(),
			external_order_number: z.int().optional(),
			external_product_ids: z.string().optional(),
			external_variant_ids: z.string().optional(),
			ids: z.string().optional(),
			include: z
				.enum([
					'address',
					'customer',
					'metafields',
					'order_modifications',
					'subscriptions',
				])
				.optional(),
			is_prepaid: z.boolean().optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
			processed_at_max: z.string().optional(),
			processed_at_min: z.string().optional(),
			scheduled_at_max: z.string().optional(),
			scheduled_at_min: z.string().optional(),
			has_external_order: z.string().optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'updated_at-asc',
					'updated_at-desc',
					'processed_at-asc',
					'processed_at-desc',
					'scheduled_at-asc',
					'scheduled_at-desc',
				])
				.optional(),
			status: z
				.enum([
					'cancelled',
					'error',
					'pending_charge_status',
					'pending_fraud',
					'queued',
					'skipped',
					'success',
				])
				.optional(),
			type: z.enum(['checkout', 'recurring']).optional(),
			purchase_item_id: z.string().optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
		}),
		z.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			orders: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/orders`,
			query: {
				address_id: a['address_id'],
				charge_id: a['charge_id'],
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				cursor: a['cursor'],
				customer_email: a['customer_email'],
				customer_id: a['customer_id'],
				external_customer_id: a['external_customer_id'],
				external_order_id: a['external_order_id'],
				external_order_ids: a['external_order_ids'],
				external_order_number: a['external_order_number'],
				external_product_ids: a['external_product_ids'],
				external_variant_ids: a['external_variant_ids'],
				ids: a['ids'],
				include: a['include'],
				is_prepaid: a['is_prepaid'],
				limit: a['limit'],
				page: a['page'],
				processed_at_max: a['processed_at_max'],
				processed_at_min: a['processed_at_min'],
				scheduled_at_max: a['scheduled_at_max'],
				scheduled_at_min: a['scheduled_at_min'],
				has_external_order: a['has_external_order'],
				sort_by: a['sort_by'],
				status: a['status'],
				type: a['type'],
				purchase_item_id: a['purchase_item_id'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
			},
		}),
	),
	'paymentMethods.get': operation(
		'Retrieve a payment method',
		'read',
		z.strictObject({
			id: segment,
			include: z.enum(['addresses', 'customer']).optional(),
			include_deleted: z.boolean().optional(),
		}),
		z.looseObject({
			payment_method: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				created_at: z.string().nullish(),
				default: z.boolean().nullish(),
				payment_type: z.string().nullish(),
				processor_customer_token: z.string().nullish(),
				processor_name: z.string().nullish(),
				processor_payment_method_token: z.string().nullish(),
				status: z.json().nullish(),
				status_reason: z.json().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/payment_methods/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'], include_deleted: a['include_deleted'] },
		}),
	),
	'paymentMethods.list': operation(
		'List payment methods',
		'read',
		z.strictObject({
			customer_id: z.string().optional(),
			address_id: z.int().optional(),
			ids: z.string().optional(),
			include: z.enum(['addresses', 'customer']).optional(),
			include_deleted: z.boolean().optional(),
			processor_name: z
				.enum([
					'stripe',
					'braintree',
					'authorize',
					'shopify_payments',
					'mollie',
					'custom_gateway',
				])
				.optional(),
			processor_payment_method_token: z.string().optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			payment_methods: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/payment_methods`,
			query: {
				customer_id: a['customer_id'],
				address_id: a['address_id'],
				ids: a['ids'],
				include: a['include'],
				include_deleted: a['include_deleted'],
				processor_name: a['processor_name'],
				processor_payment_method_token: a['processor_payment_method_token'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'plans.chargeFrequencies': operation(
		'List plan charge frequencies',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ charge_interval_frequency: z.number() })),
		}),
		(a) => ({ path: `/plans/charge_frequencies` }),
	),
	'plans.get': operation(
		'Retrieve a plan',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			plan: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				discount_amount: z.string().nullish(),
				discount_type: z.string().nullish(),
				external_plan_group_id: z.json().nullish(),
				external_plan_id: z.json().nullish(),
				external_plan_name: z.json().nullish(),
				has_variant_restrictions: z.boolean().nullish(),
				product_quantity: z.json().nullish(),
				sort_order: z.number().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/plans/${encodeURIComponent(a['id'])}` }),
	),
	'plans.list': operation(
		'List plans',
		'read',
		z.strictObject({
			limit: z.string().optional(),
			page: z.string().optional(),
			external_product_id: z.string().optional(),
			ids: z.string().optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
			type: z
				.enum([
					'subscription',
					'prepaid',
					'prepaid_v2',
					'onetime',
					'membership_subscription',
				])
				.optional(),
			cursor: z.string().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'updated_at-asc', 'updated_at-desc'])
				.optional(),
			created_at_min: z.string().optional(),
			created_at_max: z.string().optional(),
			external_product_ids: z.string().optional(),
			external_variant_id: z.string().optional(),
			external_plan_id: z.string().optional(),
			external_plan_group_id: z.string().optional(),
		}),
		z.looseObject({ plans: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/plans`,
			query: {
				limit: a['limit'],
				page: a['page'],
				external_product_id: a['external_product_id'],
				ids: a['ids'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
				type: a['type'],
				cursor: a['cursor'],
				sort_by: a['sort_by'],
				created_at_min: a['created_at_min'],
				created_at_max: a['created_at_max'],
				external_product_ids: a['external_product_ids'],
				external_variant_id: a['external_variant_id'],
				external_plan_id: a['external_plan_id'],
				external_plan_group_id: a['external_plan_group_id'],
			},
		}),
	),
	'products.create': operation(
		'Create a product',
		'write',
		z.strictObject({
			body: z.strictObject({
				description: z.string().optional(),
				external_product_id: z.string(),
				brand: z.string().optional(),
				images: z
					.array(
						z.strictObject({
							large: z.string().optional(),
							medium: z.string().optional(),
							small: z.string().optional(),
							original: z.string().optional(),
							sort_order: z.int().optional(),
						}),
					)
					.optional(),
				options: z.array(
					z.strictObject({
						name: z.string(),
						position: z.int(),
						values: z.array(
							z.strictObject({ label: z.string(), position: z.int() }),
						),
					}),
				),
				published_at: z.string().optional(),
				requires_shipping: z.boolean().optional(),
				title: z.string(),
				variants: z.array(
					z.strictObject({
						dimensions: z.strictObject({ weight: z.number() }),
						external_variant_id: z.string(),
						image: z
							.strictObject({
								large: z.string().optional(),
								medium: z.string().optional(),
								small: z.string().optional(),
								original: z.string().optional(),
							})
							.optional(),
						option_values: z.array(z.strictObject({ label: z.string() })),
						prices: z.strictObject({
							compare_at_price: z.string().optional(),
							unit_price: z.string(),
							prices: z
								.strictObject({
									presentment_prices: z
										.strictObject({
											currency: z.json().optional(),
											unit_price_currency: z.json().optional(),
											discounted_price_currency: z.json().optional(),
										})
										.optional(),
								})
								.optional(),
						}),
						requires_shipping: z.boolean().optional(),
						sku: z.string().optional(),
						tax_code: z.string().optional(),
						taxable: z.boolean(),
						title: z.string().optional(),
					}),
				),
				vendor: z.string(),
			}),
		}),
		z.looseObject({
			product: z.looseObject({
				brand: z.string(),
				description: z.string().nullish(),
				external_created_at: z.string().nullish(),
				external_product_id: z.string().nullish(),
				external_updated_at: z.string().nullish(),
				published_at: z.string().nullish(),
				requires_shipping: z.boolean().nullish(),
				title: z.string().nullish(),
				vendor: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/products`, method: 'POST', body: a.body }),
	),
	'products.get': operation(
		'Retrieve a product',
		'read',
		z.strictObject({ external_product_id: segment }),
		z.looseObject({
			product: z.looseObject({
				brand: z.string(),
				description: z.string().nullish(),
				external_created_at: z.string().nullish(),
				external_product_id: z.string().nullish(),
				external_updated_at: z.string().nullish(),
				published_at: z.string().nullish(),
				requires_shipping: z.boolean().nullish(),
				title: z.string().nullish(),
				vendor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/products/${encodeURIComponent(a['external_product_id'])}`,
		}),
	),
	'products.list': operation(
		'List products',
		'read',
		z.strictObject({
			external_product_ids: z.string().optional(),
			limit: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			products: z.array(z.looseObject({ brand: z.string() })),
		}),
		(a) => ({
			path: `/products`,
			query: {
				external_product_ids: a['external_product_ids'],
				limit: a['limit'],
				cursor: a['cursor'],
			},
		}),
	),
	'products.update': operation(
		'Update a product',
		'write',
		z.strictObject({
			external_product_id: segment,
			body: z.strictObject({
				brand: z.string().optional(),
				description: z.string().optional(),
				images: z
					.array(
						z.strictObject({
							large: z.string().optional(),
							medium: z.string().optional(),
							small: z.string().optional(),
							original: z.string().optional(),
							sort_order: z.int().optional(),
						}),
					)
					.optional(),
				options: z
					.array(
						z.strictObject({
							name: z.string(),
							position: z.int(),
							values: z.array(
								z.strictObject({ label: z.string(), position: z.int() }),
							),
						}),
					)
					.optional(),
				published_at: z.string().optional(),
				requires_shipping: z.boolean().optional(),
				title: z.string().optional(),
				variants: z
					.array(
						z.strictObject({
							dimensions: z.strictObject({ weight: z.number().optional() }),
							external_variant_id: z.string().optional(),
							image: z
								.strictObject({
									large: z.string().optional(),
									medium: z.string().optional(),
									small: z.string().optional(),
									original: z.string().optional(),
								})
								.optional(),
							option_values: z.array(z.strictObject({ label: z.string() })),
							prices: z.strictObject({
								compare_at_price: z.string().optional(),
								unit_price: z.string(),
								prices: z
									.strictObject({
										presentment_prices: z
											.strictObject({
												currency: z.json().optional(),
												unit_price_currency: z.json().optional(),
												discounted_price_currency: z.json().optional(),
											})
											.optional(),
									})
									.optional(),
							}),
							requires_shipping: z.boolean().optional(),
							sku: z.string().optional(),
							tax_code: z.string().optional(),
							taxable: z.boolean(),
							title: z.string().optional(),
						}),
					)
					.optional(),
				vendor: z.string().optional(),
			}),
		}),
		z.looseObject({
			product: z.looseObject({
				brand: z.string(),
				description: z.string().nullish(),
				external_created_at: z.string().nullish(),
				external_product_id: z.string().nullish(),
				external_updated_at: z.string().nullish(),
				published_at: z.string().nullish(),
				requires_shipping: z.boolean().nullish(),
				title: z.string().nullish(),
				vendor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/products/${encodeURIComponent(a['external_product_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'retentionStrategies.create': operation(
		'Create a retention strategy',
		'write',
		z.strictObject({
			body: z.strictObject({
				reason: z.string(),
				prevention_text: z.string(),
				incentive_type: z
					.enum([
						'discount',
						'skip_charge',
						'delay_subscription',
						'swap_product',
					])
					.optional(),
				discount_code: z.string().optional(),
				cancellation_flow_type: z
					.enum(['subscription', 'membership'])
					.optional(),
				origin: z.enum(['active_churn_flow']).optional(),
			}),
		}),
		z.looseObject({
			retention_strategy: z.looseObject({
				id: z.number(),
				cancellation_flow_type: z.string().nullish(),
				created_at: z.string().nullish(),
				discount_code: z.string().nullish(),
				incentive_type: z.string().nullish(),
				origin: z.json().nullish(),
				prevention_text: z.string().nullish(),
				reason: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/retention_strategies`, method: 'POST', body: a.body }),
	),
	'retentionStrategies.get': operation(
		'Retrieve a retention strategy',
		'read',
		z.strictObject({ id: segment, include: z.enum(['discount']).optional() }),
		z.looseObject({
			retention_strategy: z.looseObject({
				id: z.number(),
				cancellation_flow_type: z.string().nullish(),
				created_at: z.string().nullish(),
				discount_code: z.string().nullish(),
				incentive_type: z.string().nullish(),
				origin: z.json().nullish(),
				prevention_text: z.string().nullish(),
				reason: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/retention_strategies/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'retentionStrategies.list': operation(
		'List retention strategies',
		'read',
		z.strictObject({
			cancellation_flow_type: z.enum(['subscription', 'membership']).optional(),
			origin: z.enum(['active_churn_flow']).optional(),
			include: z.enum(['discount']).optional(),
			sort_by: z.enum(['id-asc', 'id-desc']).optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			retention_strategies: z.array(z.looseObject({ id: z.number() })),
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
		}),
		(a) => ({
			path: `/retention_strategies`,
			query: {
				cancellation_flow_type: a['cancellation_flow_type'],
				origin: a['origin'],
				include: a['include'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'retentionStrategies.update': operation(
		'Update a retention strategy',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				reason: z.string().optional(),
				prevention_text: z.string().optional(),
				incentive_type: z
					.enum([
						'discount',
						'skip_charge',
						'delay_subscription',
						'swap_product',
					])
					.optional(),
				discount_code: z.string().optional(),
				cancellation_flow_type: z
					.enum(['subscription', 'membership'])
					.optional(),
				origin: z.enum(['active_churn_flow']).optional(),
			}),
		}),
		z.looseObject({
			retention_strategy: z.looseObject({
				id: z.number(),
				cancellation_flow_type: z.string().nullish(),
				created_at: z.string().nullish(),
				discount_code: z.string().nullish(),
				incentive_type: z.string().nullish(),
				origin: z.json().nullish(),
				prevention_text: z.string().nullish(),
				reason: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/retention_strategies/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'rewardCredits.get': operation(
		'Retrieve a reward credit',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			reward_credit: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				available_balance: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				expires_at: z.string().nullish(),
				initial_value: z.string().nullish(),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/reward_credits/${encodeURIComponent(a['id'])}` }),
	),
	'rewardCredits.list': operation(
		'List reward credits',
		'read',
		z.strictObject({
			customer_id: z.int().optional(),
			customer_ids: z.string().optional(),
			ids: z.string().optional(),
			expires_at_min: z.string().optional(),
			expires_at_max: z.string().optional(),
			sort_by: z
				.enum(['id-asc', 'id-desc', 'expires_at-asc', 'expires_at-desc'])
				.optional(),
			limit: z.int().optional(),
			page: z.int().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			reward_credits: z.array(z.looseObject({ id: z.number() })),
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
		}),
		(a) => ({
			path: `/reward_credits`,
			query: {
				customer_id: a['customer_id'],
				customer_ids: a['customer_ids'],
				ids: a['ids'],
				expires_at_min: a['expires_at_min'],
				expires_at_max: a['expires_at_max'],
				sort_by: a['sort_by'],
				limit: a['limit'],
				page: a['page'],
				cursor: a['cursor'],
			},
		}),
	),
	'subscriptions.get': operation(
		'Retrieve a subscription',
		'read',
		z.strictObject({
			id: segment,
			include: z
				.enum([
					'address',
					'addons',
					'bundle_product',
					'bundle_selections',
					'charge_activities',
					'customer',
					'customer_entitlements',
					'expires_at',
					'metafields',
				])
				.optional(),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}`,
			query: { include: a['include'] },
		}),
	),
	'subscriptions.list': operation(
		'List subscriptions',
		'read',
		z.strictObject({
			address_id: z.string().optional(),
			address_ids: z.string().optional(),
			bundles_only: z.boolean().optional(),
			created_at_max: z.string().optional(),
			created_at_min: z.string().optional(),
			cursor: z.string().optional(),
			customer_id: z.string().optional(),
			external_customer_id: z.string().optional(),
			external_variant_id: z.string().optional(),
			ids: z.string().optional(),
			include: z
				.enum([
					'address',
					'addons',
					'bundle_product',
					'bundle_selections',
					'charge_activities',
					'customer',
					'customer_entitlements',
					'expires_at',
					'metafields',
				])
				.optional(),
			include_onetimes: z.boolean().optional(),
			limit: z.string().optional(),
			page: z.string().optional(),
			sort_by: z
				.enum([
					'id-asc',
					'id-desc',
					'created_at-asc',
					'created_at-desc',
					'updated_at-asc',
					'updated_at-desc',
				])
				.optional(),
			status: z.enum(['active', 'cancelled', 'expired']).optional(),
			updated_at_max: z.string().optional(),
			updated_at_min: z.string().optional(),
		}),
		z.looseObject({
			next_cursor: z.string().nullish(),
			previous_cursor: z.string().nullish(),
			subscriptions: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/subscriptions`,
			query: {
				address_id: a['address_id'],
				address_ids: a['address_ids'],
				bundles_only: a['bundles_only'],
				created_at_max: a['created_at_max'],
				created_at_min: a['created_at_min'],
				cursor: a['cursor'],
				customer_id: a['customer_id'],
				external_customer_id: a['external_customer_id'],
				external_variant_id: a['external_variant_id'],
				ids: a['ids'],
				include: a['include'],
				include_onetimes: a['include_onetimes'],
				limit: a['limit'],
				page: a['page'],
				sort_by: a['sort_by'],
				status: a['status'],
				updated_at_max: a['updated_at_max'],
				updated_at_min: a['updated_at_min'],
			},
		}),
	),
	'subscriptions.skipPreview': operation(
		'Preview skipping the next charge of a subscription',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			subscription_id: z.number(),
			current_next_charge_date: z.string().nullish(),
			expected_next_charge_date: z.string().nullish(),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}/charges/skip/preview`,
		}),
	),
	'tokenInformation.get': operation(
		'Retrieve token information',
		'read',
		z.strictObject({}),
		z.looseObject({
			token_information: z.looseObject({
				client: z.looseObject({ name: z.string() }),
				contact_email: z.string().nullish(),
				created_by_email: z.json().nullish(),
				created_by_user_id: z.json().nullish(),
				name: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/token_information` }),
	),
	'webhooks.get': operation(
		'Retrieve a webhook',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			webhook: z.looseObject({
				id: z.number(),
				address: z.string().nullish(),
				topic: z.string().nullish(),
				version: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/webhooks/${encodeURIComponent(a['id'])}` }),
	),
	'webhooks.list': operation(
		'List webhooks',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			page: z.int().optional(),
			sort_by: z.enum(['id-asc', 'id-desc']).optional(),
		}),
		z.looseObject({ webhooks: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/webhooks`,
			query: { limit: a['limit'], page: a['page'], sort_by: a['sort_by'] },
		}),
	),
	'addresses.delete': operation(
		'Delete an address',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/addresses/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'addresses.merge': operation(
		'Merge addresses',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				delete_source_addresses: z.boolean().optional(),
				next_charge_date: z.string().optional(),
				target_address: z.strictObject({ id: z.int().optional() }),
				source_addresses: z.array(z.strictObject({ id: z.int().optional() })),
			}),
		}),
		z.looseObject({
			address: z.looseObject({
				id: z.number(),
				payment_method_id: z.number().nullish(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_code: z.string().nullish(),
				created_at: z.string().nullish(),
				customer_id: z.number().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				order_note: z.string().nullish(),
				phone: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				province: z.string().nullish(),
				updated_at: z.string().nullish(),
				zip: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/addresses/merge`, method: 'POST', body: a.body }),
	),
	'addresses.skipFutureCharge': operation(
		'Skip future charge',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				date: z.string(),
				subscription_ids: z.array(z.string()),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.json().nullish(),
				retry_date: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/addresses/${encodeURIComponent(a['id'])}/charges/skip`,
			method: 'POST',
			body: a.body,
		}),
	),
	'batchTasks.create': operation(
		'Create a batch task',
		'destructive',
		z.strictObject({
			batch_id: segment,
			body: z.strictObject({
				tasks: z.array(
					z.strictObject({ body: z.record(z.string(), z.json()) }),
				),
			}),
		}),
		z.looseObject({ count: z.number() }),
		(a) => ({
			path: `/async_batches/${encodeURIComponent(a['batch_id'])}/tasks`,
			method: 'POST',
			body: a.body,
		}),
	),
	'batches.create': operation(
		'Create a batch',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				batch_type: z.enum([
					'address_update',
					'bulk_customer_notification_preferences_accepted_update',
					'bulk_customer_notification_preferences_declined_update',
					'bulk_customers_update',
					'bulk_plans_create',
					'bulk_plans_delete',
					'bulk_plans_update',
					'bundle_bulk_swap',
					'bundle_selection_assign',
					'bundle_selection_update',
					'bundle_selections_delete',
					'bundle_selections_sync_price',
					'charge_process',
					'credit_account_create',
					'credit_account_update',
					'discount_create',
					'discount_delete',
					'discount_update',
					'free_gifts_add',
					'free_gifts_remove',
					'onetime_create',
					'onetime_delete',
					'onetime_update',
					'plan_create',
					'product_variant_tax_code_update',
					'subscription_update',
				]),
				tasks: z
					.array(
						z.strictObject({ body: z.record(z.string(), z.json()).optional() }),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			async_batch: z.looseObject({
				id: z.number(),
				batch_type: z.string().nullish(),
				closed_at: z.json().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				expired_at: z.string().nullish(),
				fail_task_count: z.number().nullish(),
				status: z.string().nullish(),
				submitted_at: z.json().nullish(),
				success_task_count: z.number().nullish(),
				total_task_count: z.number().nullish(),
				updated_at: z.string().nullish(),
				version: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/async_batches`, method: 'POST', body: a.body }),
	),
	'batches.delete': operation(
		'Delete a batch',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/async_batches/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'batches.process': operation(
		'Process a batch',
		'destructive',
		z.strictObject({ batch_id: segment }),
		z.looseObject({
			async_batch: z.looseObject({
				id: z.number(),
				batch_type: z.string().nullish(),
				closed_at: z.json().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				expired_at: z.string().nullish(),
				fail_task_count: z.number().nullish(),
				status: z.string().nullish(),
				submitted_at: z.string().nullish(),
				success_task_count: z.number().nullish(),
				total_task_count: z.number().nullish(),
				updated_at: z.string().nullish(),
				version: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/async_batches/${encodeURIComponent(a['batch_id'])}/process`,
			method: 'POST',
		}),
	),
	'batches.terminate': operation(
		'Terminate a batch',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ status: z.enum(['terminated']) }),
		}),
		z.strictObject({ status: z.literal(202) }),
		(a) => ({
			path: `/async_batches/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
			empty: 202,
		}),
	),
	'bundleSelections.create': operation(
		'Create a bundle selection',
		'destructive',
		z.strictObject({
			commit: z.boolean().optional(),
			skip_remote_validation: z.boolean().optional(),
			body: z.strictObject({
				purchase_item_id: z.int(),
				plan_id: z.int().optional(),
				items: z.array(
					z.strictObject({
						collection_id: z.string(),
						collection_source: z.string().optional(),
						external_product_id: z.string(),
						external_variant_id: z.string(),
						price: z.string().optional(),
						quantity: z.int(),
					}),
				),
				charge_id: z.int().optional(),
				order_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			bundle_selection: z.looseObject({
				id: z.number(),
				bundle_variant: z.number().nullish(),
				purchase_item_id: z.number().nullish(),
				created_at: z.string().nullish(),
				external_product_id: z.string().nullish(),
				external_variant_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				charge_id: z.json().nullish(),
				order_id: z.json().nullish(),
				items_count: z.number().nullish(),
			}),
		}),
		(a) => ({
			path: `/bundle_selections`,
			query: {
				commit: a['commit'],
				skip_remote_validation: a['skip_remote_validation'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'bundleSelections.delete': operation(
		'Delete a bundle selection',
		'destructive',
		z.strictObject({ id: segment, commit: z.boolean().optional() }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/bundle_selections/${encodeURIComponent(a['id'])}`,
			query: { commit: a['commit'] },
			method: 'DELETE',
			empty: 204,
		}),
	),
	'bundleSelections.update': operation(
		'Update a bundle selection',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			skip_remote_validation: z.boolean().optional(),
			body: z.strictObject({
				plan_id: z.int().optional(),
				items: z
					.array(
						z.strictObject({
							id: z.int().optional(),
							collection_id: z.string(),
							external_product_id: z.string(),
							external_variant_id: z.string(),
							price: z.string().optional(),
							quantity: z.int(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			bundle_selection: z.looseObject({
				id: z.number(),
				bundle_variant: z.number().nullish(),
				purchase_item_id: z.number().nullish(),
				created_at: z.string().nullish(),
				external_product_id: z.string().nullish(),
				external_variant_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				charge_id: z.json().nullish(),
				order_id: z.json().nullish(),
				items_count: z.number().nullish(),
			}),
		}),
		(a) => ({
			path: `/bundle_selections/${encodeURIComponent(a['id'])}`,
			query: {
				commit: a['commit'],
				skip_remote_validation: a['skip_remote_validation'],
			},
			method: 'PUT',
			body: a.body,
		}),
	),
	'bundles.updateSubscription': operation(
		'Update a bundle subscription and its contents',
		'destructive',
		z.strictObject({
			purchase_item_id: segment,
			commit: z.boolean().optional(),
			body: z.strictObject({
				external_product_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_variant_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				items: z
					.array(
						z.strictObject({
							collection_id: z.string(),
							external_product_id: z.string(),
							external_variant_id: z.string(),
							price: z.string().optional(),
							quantity: z.int(),
						}),
					)
					.optional(),
				plan_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				status: z.string().nullish(),
				quantity: z.number().nullish(),
				price: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/bundles/${encodeURIComponent(a['purchase_item_id'])}`,
			query: { commit: a['commit'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'charges.addFreeGift': operation(
		'Add a free gift',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				free_gifts: z.array(
					z.strictObject({
						external_variant_id: z.string().optional(),
						quantity: z.int(),
					}),
				),
				conserve_on_skip: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				taxes_included: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/add_free_gift`,
			method: 'POST',
			body: a.body,
		}),
	),
	'charges.applyDiscount': operation(
		'Apply a discount',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				discount_code: z.string().optional(),
				discount_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/apply_discount`,
			method: 'POST',
			body: a.body,
		}),
	),
	'charges.capture': operation(
		'Capture a charge',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/capture_payment`,
			method: 'POST',
		}),
	),
	'charges.process': operation(
		'Process a charge',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				custom_gateway: z
					.strictObject({
						external_status: z.enum(['success', 'error']).optional(),
						external_transaction_id: z.string().optional(),
						external_error_type: z.string().optional(),
						external_error_message: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/process`,
			method: 'POST',
			body: a.body,
		}),
	),
	'charges.refund': operation(
		'Refund a charge',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				amount: z.number().optional(),
				full_refund: z.boolean().optional(),
				retry: z.boolean().optional(),
				error: z.string().optional(),
				error_type: z
					.enum(['insufficient_inventory', 'bc_rejected'])
					.optional(),
				line_items: z
					.array(
						z.strictObject({
							purchase_item_id: z.int().optional(),
							quantity: z.int().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/refund`,
			method: 'POST',
			body: a.body,
		}),
	),
	'charges.removeDiscount': operation(
		'Remove a discount',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/remove_discount`,
			method: 'POST',
		}),
	),
	'charges.removeFreeGift': operation(
		'Remove a free gift',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				external_variant_ids: z.array(z.string()).optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.string().nullish(),
				retry_date: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				taxes_included: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/remove_free_gift`,
			method: 'POST',
			body: a.body,
		}),
	),
	'charges.skip': operation(
		'Skip a charge',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			update_membership_expires_at: z.boolean().optional(),
			body: z.strictObject({
				purchase_item_ids: z.array(z.string()).optional(),
				purchase_item_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.json().nullish(),
				retry_date: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/skip`,
			query: {
				commit: a['commit'],
				update_membership_expires_at: a['update_membership_expires_at'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'charges.unskip': operation(
		'Unskip a charge',
		'destructive',
		z.strictObject({
			id: segment,
			update_membership_expires_at: z.boolean().optional(),
			body: z.strictObject({
				purchase_item_ids: z.array(z.string()).optional(),
				purchase_item_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				error_type: z.json().nullish(),
				has_uncommitted_changes: z.boolean().nullish(),
				merged_at: z.json().nullish(),
				note: z.string().nullish(),
				orders_count: z.number().nullish(),
				original_scheduled_at: z.string().nullish(),
				payment_processor: z.string().nullish(),
				processed_at: z.json().nullish(),
				retry_date: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/charges/${encodeURIComponent(a['id'])}/unskip`,
			query: {
				update_membership_expires_at: a['update_membership_expires_at'],
			},
			method: 'POST',
			body: a.body,
		}),
	),
	'checkouts.import': operation(
		'Import a checkout',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				payments: z
					.array(
						z.strictObject({
							payment_processor: z.string().optional(),
							payment_type: z.string().optional(),
							processor_payment_method_token: z.string().optional(),
							authorization_token: z.string().optional(),
							payment_token: z.string().optional(),
						}),
					)
					.optional(),
				payment_data: z.array(z.string()).optional(),
				shipping_lines: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							price: z.string().optional(),
							title: z.string().optional(),
							source: z.string().optional(),
							handle: z.string().optional(),
							taxable: z.boolean().optional(),
							tax_lines: z.array(z.string()).optional(),
						}),
					)
					.optional(),
				tax_lines: z
					.array(
						z.strictObject({
							price: z.string().optional(),
							rate: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.optional(),
				line_items: z.strictObject({
					tax_lines: z
						.array(
							z.strictObject({
								price: z.string().optional(),
								rate: z.string().optional(),
								title: z.string().optional(),
							}),
						)
						.optional(),
				}),
				total_price: z.string().optional(),
				send_avalara_invoice: z.boolean().optional(),
				send_taxjar_invoice: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			checkout: z.looseObject({
				token: z.string(),
				charge_id: z.number().nullish(),
				email: z.string().nullish(),
				currency: z.string().nullish(),
				requires_shipping: z.boolean().nullish(),
				taxes_included: z.boolean().nullish(),
				subtotal_price: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_price: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/checkouts/import`, method: 'POST', body: a.body }),
	),
	'checkouts.process': operation(
		'Process a checkout',
		'destructive',
		z.strictObject({
			token: segment,
			body: z.strictObject({
				authorization_token: z.string().optional(),
				enable_upsell_opportunity: z.boolean().optional(),
				free: z.boolean().optional(),
				mandate_data: z
					.strictObject({
						customer_acceptance: z
							.strictObject({
								type: z.string().optional(),
								accepted_at: z.int().optional(),
								online: z
									.strictObject({
										ip_address: z.string().optional(),
										user_agent: z.string().optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
				payment_processor: z.enum([
					'authorize',
					'braintree',
					'stripe',
					'mollie',
				]),
				payment_processor_return_url: z.string().optional(),
				payment_type: z
					.enum([
						'CREDIT_CARD',
						'PAYPAL',
						'APPLE_PAY',
						'GOOGLE_PAY',
						'SEPA_DEBIT',
						'IDEAL',
						'SHOP_PAY',
						'PAYPAL_EXPRESS',
						'SOFORT',
						'GIROPAY',
						'STORED_VALUE',
						'AMAZON_PAY',
						'INVOICE',
						'AFTERPAY_CLEARPAY',
						'KLARNA',
					])
					.optional(),
				processor_customer_token: z.string().optional(),
				processor_payment_method_token: z.string().optional(),
			}),
		}),
		z.looseObject({
			checkout_charge: z.looseObject({
				authorization_token: z.json(),
				charge_id: z.number().nullish(),
				free: z.boolean().nullish(),
				payment_processor: z.string().nullish(),
				processor_customer_token: z.string().nullish(),
				processor_payment_method_token: z.string().nullish(),
				payment_processor_transaction_id: z.string().nullish(),
				payment_token: z.string().nullish(),
				payment_type: z.string().nullish(),
				status: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/process`,
			method: 'POST',
			body: a.body,
		}),
	),
	'collectionProducts.remove': operation(
		'Delete collection products',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				collection_products: z.array(
					z.strictObject({ external_product_id: z.string() }),
				),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/collections/${encodeURIComponent(a['id'])}/collection_products-bulk`,
			method: 'DELETE',
			body: a.body,
			empty: 204,
		}),
	),
	'collections.delete': operation(
		'Delete a collection',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/collections/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'creditAccounts.create': operation(
		'Create a credit account',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customer_id: z.int().optional(),
				expires_at: z.string().optional(),
				initial_value: z.string().optional(),
				name: z.string().optional(),
				type: z.enum(['manual', 'reward']).optional(),
			}),
		}),
		z.looseObject({
			credit_account: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				available_balance: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				expires_at: z.json().nullish(),
				initial_value: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/credit_accounts`, method: 'POST', body: a.body }),
	),
	'creditAccounts.creditAdjustmentCreate': operation(
		'Create a credit adjustment',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				amount: z.string(),
				note: z.string().optional(),
				type: z.enum(['debit', 'credit']),
				reference_type: z
					.enum([
						'charge',
						'credit_adjustment',
						'reward_program',
						'external',
						'internal',
						'manual_adjustment',
					])
					.optional(),
			}),
		}),
		z.looseObject({
			credit_adjustment: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}/credit_adjustments`,
			method: 'POST',
			body: a.body,
		}),
	),
	'creditAccounts.creditAdjustmentUpdate': operation(
		'Update a credit adjustment',
		'destructive',
		z.strictObject({
			id: segment,
			credit_adjustment_id: segment,
			body: z.strictObject({ note: z.string().optional() }),
		}),
		z.looseObject({
			credit_adjustment: z.looseObject({
				id: z.number(),
				credit_account_id: z.number().nullish(),
				amount: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				ending_balance: z.string().nullish(),
				note: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}/credit_adjustments/${encodeURIComponent(a['credit_adjustment_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'creditAccounts.update': operation(
		'Update a credit account',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				name: z.string().optional(),
				customer_id: z.int().optional(),
				expires_at: z.string().optional(),
			}),
		}),
		z.looseObject({
			credit_account: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				available_balance: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				expires_at: z.json().nullish(),
				initial_value: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/credit_accounts/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'customerEntitlements.create': operation(
		'Create a customer entitlement',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customer_id: z.int(),
				entitlement_feature_id: z.int(),
				expires_at: z.string(),
			}),
		}),
		z.looseObject({
			customer_entitlement: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				entitlement_feature_id: z.number().nullish(),
				granted_by_id: z.string().nullish(),
				granted_by_type: z.string().nullish(),
				expires_at: z.string().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/customer_entitlements`, method: 'POST', body: a.body }),
	),
	'customerEntitlements.delete': operation(
		'Delete a customer entitlement',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/customer_entitlements/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'customerEntitlements.update': operation(
		'Update a customer entitlement',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ expires_at: z.string() }),
		}),
		z.looseObject({
			customer_entitlement: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				entitlement_feature_id: z.number().nullish(),
				granted_by_id: z.string().nullish(),
				granted_by_type: z.string().nullish(),
				expires_at: z.string().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/customer_entitlements/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'customers.delete': operation(
		'Delete a customer',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'customers.notificationPreferencesUpdate': operation(
		"Update a customer's notification preferences",
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				email: z
					.strictObject({
						transactional: z
							.strictObject({
								status: z.enum(['accepted', 'declined']).optional(),
								last_opt_in_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
								last_opt_out_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
							})
							.optional(),
						promotional: z
							.strictObject({
								status: z.enum(['accepted', 'declined']).optional(),
								last_opt_in_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
								last_opt_out_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
							})
							.optional(),
						replenishment: z
							.strictObject({
								status: z.enum(['accepted', 'declined']).optional(),
								last_opt_in_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
								last_opt_out_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
							})
							.optional(),
					})
					.optional(),
				sms: z
					.strictObject({
						transactional: z
							.strictObject({
								status: z.enum(['accepted', 'declined']).optional(),
								last_opt_in_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
								last_opt_out_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
							})
							.optional(),
						promotional: z
							.strictObject({
								status: z.enum(['accepted', 'declined']).optional(),
								last_opt_in_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
								last_opt_out_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
							})
							.optional(),
						replenishment: z
							.strictObject({
								status: z.enum(['accepted', 'declined']).optional(),
								last_opt_in_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
								last_opt_out_source: z
									.enum([
										'api',
										'bulk_update',
										'concierge',
										'customer_portal',
										'customer_sms',
										'merchant_portal',
										'recharge_checkout',
										'rechargesms_app',
										'sci_cart',
										'script',
										'shopify_checkout',
										'sms_reminder',
										'store_opt_in_widget',
										'subscription_checkout_extension',
										'thank_you_page',
									])
									.optional(),
							})
							.optional(),
					})
					.optional(),
				email_address: z.string().optional(),
				phone_number: z.string().optional(),
				source_details: z.record(z.string(), z.json()).optional(),
				attestation_provided: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			notification_preferences: z.looseObject({
				email: z.looseObject({
					transactional: z.looseObject({ status: z.string() }),
				}),
			}),
		}),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}/notification_preferences`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'discounts.delete': operation(
		'Delete a discount',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ commit: z.boolean().optional() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/discounts/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			body: a.body,
			empty: 204,
		}),
	),
	'giftPurchases.delete': operation(
		'Cancel a gift purchase',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/gift_purchases/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'lineItems.bulkDelete': operation(
		'Remove line items from a checkout',
		'destructive',
		z.strictObject({
			token: segment,
			body: z.strictObject({ line_item_ids: z.array(z.string()) }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items`,
			method: 'DELETE',
			body: a.body,
			empty: 204,
		}),
	),
	'lineItems.bulkUpdate': operation(
		'Update line items of a checkout',
		'destructive',
		z.strictObject({
			token: segment,
			body: z.strictObject({
				line_items: z.array(
					z.strictObject({
						id: z.int(),
						external_variant_id: z.strictObject({ ecommerce: z.string() }),
						quantity: z.int(),
						external_product_id: z
							.strictObject({ ecommerce: z.string().optional() })
							.optional(),
						unit_price: z.string().optional(),
						recurring_unit_price: z.string().optional(),
						subscription_preferences: z
							.strictObject({
								charge_interval_frequency: z.int().optional(),
								order_interval_frequency: z.int().optional(),
								interval_unit: z.enum(['day', 'week', 'month']).optional(),
							})
							.optional(),
						properties: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
						title: z.string().optional(),
						variant_title: z.string().optional(),
						sku: z.string().optional(),
						weight: z.int().optional(),
						requires_shipping: z.boolean().optional(),
					}),
				),
			}),
		}),
		z.looseObject({ line_items: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'lineItems.delete': operation(
		'Remove a line item from a checkout',
		'destructive',
		z.strictObject({ token: segment, line_item_id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/checkouts/${encodeURIComponent(a['token'])}/line_items/${encodeURIComponent(a['line_item_id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'metafields.delete': operation(
		'Delete a metafield',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/metafields/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'notifications.send': operation(
		'Send email notification',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				type: z.enum(['email', 'sms']),
				template_type: z.enum([
					'delayed_checkout_payment_failed',
					'get_account_access',
					'subscription_activation',
					'upcoming_charge',
					'repurchase_reminder',
					'repurchase_welcome',
					'membership_enrollment',
					'membership_cancellation',
					'membership_expiration',
					'repurchase_reminder_sms',
					'repurchase_welcome_sms',
					'membership_upcoming_charge',
					'membership_reactivation',
					'membership_renewal_confirmation',
					'membership_advanced_notice_upcoming_renewal_charge',
					'membership_pricing_removed',
					'gift_skipped_shipment',
					'shopify_update_payment_information',
					'shopify_migrate_payment_information',
				]),
				template_vars: z
					.strictObject({
						'template_vars.address_id': z.int().optional(),
						'template_vars.charge_id': z.boolean().optional(),
						payment_method_id: z.int().optional(),
						include_deleted: z.boolean().optional(),
						apply_to_all_subscription_addresses: z.boolean().optional(),
						should_update_all_subs: z.boolean().optional(),
						order_id: z.int().optional(),
						membership_id: z.int().optional(),
						line_items: z
							.array(
								z.strictObject({
									id: z.int().optional(),
									product_id: z.int().optional(),
									variant_id: z.int().optional(),
									quantity: z.int().optional(),
									order_id: z.int().optional(),
								}),
							)
							.optional(),
						notification: z
							.strictObject({
								id: z.int().optional(),
								token: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
		z.strictObject({ status: z.literal(200) }),
		(a) => ({
			path: `/customers/${encodeURIComponent(a['id'])}/notifications`,
			method: 'POST',
			body: a.body,
			empty: 200,
		}),
	),
	'onetimes.create': operation(
		'Create a onetime',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				address_id: z.int(),
				add_to_next_charge: z.boolean().optional(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				external_product_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_variant_id: z.strictObject({
					ecommerce: z.string().optional(),
				}),
				next_charge_scheduled_at: z.string().optional(),
				plan_id: z.int().optional(),
				presentment_currency: z.string().optional(),
				price: z.string().optional(),
				price_manually_set: z.boolean().optional(),
				product_title: z.string().optional(),
				properties: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				quantity: z.int(),
				sku: z.string().optional(),
				sku_override: z.boolean().optional(),
				variant_title: z.string().optional(),
			}),
		}),
		z.looseObject({
			onetime: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				created_at: z.string().nullish(),
				is_cancelled: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/onetimes`, method: 'POST', body: a.body }),
	),
	'onetimes.delete': operation(
		'Delete a onetime',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/onetimes/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'onetimes.update': operation(
		'Update a onetime',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				address_id: z.int().optional(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				external_product_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				next_charge_scheduled_at: z.string().optional(),
				presentment_currency: z.string().optional(),
				price: z.string().optional(),
				price_manually_set: z.boolean().optional(),
				product_title: z.string().optional(),
				properties: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				quantity: z.int().optional(),
				external_variant_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				sku: z.string().optional(),
				sku_override: z.boolean().optional(),
				variant_title: z.string().optional(),
			}),
		}),
		z.looseObject({
			onetime: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				customer_id: z.number().nullish(),
				is_cancelled: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/onetimes/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'orders.clone': operation(
		'Clone an order',
		'destructive',
		z.strictObject({
			id: segment,
			force_update: z.boolean().optional(),
			body: z.strictObject({
				scheduled_at: z.string(),
				charge_id: z.int().optional(),
				type: z.enum(['subscriptions', 'onetimes']).optional(),
			}),
		}),
		z.looseObject({
			order: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				external_cart_token: z.string().nullish(),
				is_prepaid: z.boolean().nullish(),
				note: z.string().nullish(),
				processed_at: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}/clone`,
			query: { force_update: a['force_update'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.delay': operation(
		'Delay an order',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			order: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				external_cart_token: z.json().nullish(),
				is_prepaid: z.boolean().nullish(),
				note: z.json().nullish(),
				processed_at: z.json().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_duties: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}/delay`,
			method: 'POST',
		}),
	),
	'orders.delete': operation(
		'Delete an order',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'orders.update': operation(
		'Update an order',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				billing_address: z
					.strictObject({
						address1: z.string().optional(),
						address2: z.string().optional(),
						city: z.string().optional(),
						company: z.string().optional(),
						country_code: z.string().optional(),
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						phone: z.string().optional(),
						province: z.string().optional(),
						zip: z.string().optional(),
					})
					.optional(),
				customer: z.strictObject({ email: z.string().optional() }).optional(),
				line_items: z
					.array(
						z.strictObject({
							purchase_item_id: z.int().optional(),
							external_product_id: z.strictObject({
								ecommerce: z.string().optional(),
							}),
							external_variant_id: z.strictObject({
								ecommerce: z.string().optional(),
							}),
							grams: z.int().optional(),
							properties: z
								.array(
									z.strictObject({
										name: z.string().optional(),
										value: z.string().optional(),
									}),
								)
								.optional(),
							quantity: z.int(),
							sku: z.string().optional(),
							title: z.string().optional(),
							unit_price: z.string().optional(),
							variant_title: z.string().optional(),
						}),
					)
					.optional(),
				external_order_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				scheduled_at: z.string().optional(),
				shipping_address: z
					.strictObject({
						address1: z.string().optional(),
						address2: z.string().optional(),
						city: z.string().optional(),
						company: z.string().optional(),
						country_code: z.string().optional(),
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						phone: z.string().optional(),
						province: z.string().optional(),
						zip: z.string().optional(),
					})
					.optional(),
				status: z.enum(['cancelled']).optional(),
				external_order_number: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				order_attributes: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			order: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				created_at: z.string().nullish(),
				currency: z.string().nullish(),
				error: z.json().nullish(),
				external_cart_token: z.string().nullish(),
				is_prepaid: z.boolean().nullish(),
				note: z.string().nullish(),
				processed_at: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				status: z.string().nullish(),
				subtotal_price: z.string().nullish(),
				tags: z.string().nullish(),
				taxable: z.boolean().nullish(),
				total_discounts: z.string().nullish(),
				total_line_items_price: z.string().nullish(),
				total_price: z.string().nullish(),
				total_refunds: z.string().nullish(),
				total_tax: z.string().nullish(),
				total_weight_grams: z.number().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'paymentMethods.create': operation(
		'Create a payment method',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				address_ids: z.array(z.string()).optional(),
				apply_to_all_subscription_addresses: z.boolean().optional(),
				customer_id: z.int(),
				default: z.boolean(),
				payment_details: z.record(z.string(), z.json()).optional(),
				payment_type: z.enum([
					'CREDIT_CARD',
					'PAYPAL',
					'APPLE_PAY',
					'GOOGLE_PAY',
					'SEPA_DEBIT',
					'IDEAL',
					'SHOP_PAY',
					'PAYPAL_EXPRESS',
					'SOFORT',
					'GIROPAY',
					'AMAZON_PAY',
					'INVOICE',
					'AFTERPAY_CLEARPAY',
					'KLARNA',
				]),
				processor_customer_token: z.string().optional(),
				processor_name: z.enum([
					'stripe',
					'braintree',
					'authorize',
					'shopify_payments',
					'mollie',
					'custom_gateway',
				]),
				processor_payment_method_token: z.string().optional(),
				billing_address: z
					.strictObject({
						address1: z.string(),
						address2: z.string().optional(),
						city: z.string(),
						company: z.string().optional(),
						country: z.string().optional(),
						country_code: z.string().optional(),
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						phone: z.string().optional(),
						province: z.string().optional(),
						zip: z.string().optional(),
					})
					.optional(),
				retry_charges: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			payment_method: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				created_at: z.string().nullish(),
				default: z.boolean().nullish(),
				payment_type: z.string().nullish(),
				processor_customer_token: z.string().nullish(),
				processor_name: z.string().nullish(),
				processor_payment_method_token: z.string().nullish(),
				status: z.json().nullish(),
				status_reason: z.json().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/payment_methods`, method: 'POST', body: a.body }),
	),
	'paymentMethods.delete': operation(
		'Delete a payment method',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/payment_methods/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'paymentMethods.update': operation(
		'Update a payment method',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				default: z.boolean().optional(),
				billing_address: z
					.strictObject({
						address1: z.string().optional(),
						address2: z.string().optional(),
						city: z.string().optional(),
						company: z.string().optional(),
						country: z.string().optional(),
						country_code: z.string().optional(),
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						phone: z.string().optional(),
						province: z.string().optional(),
						zip: z.string().optional(),
					})
					.optional(),
				payment_details: z.record(z.string(), z.json()).optional(),
				payment_type: z
					.enum([
						'CREDIT_CARD',
						'PAYPAL',
						'APPLE_PAY',
						'GOOGLE_PAY',
						'SEPA_DEBIT',
						'IDEAL',
						'SHOP_PAY',
						'PAYPAL_EXPRESS',
						'SOFORT',
						'GIROPAY',
						'AMAZON_PAY',
						'INVOICE',
						'AFTERPAY_CLEARPAY',
						'KLARNA',
					])
					.optional(),
				processor_customer_token: z.string().optional(),
				processor_payment_method_token: z.string().optional(),
				retry_charges: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			payment_method: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				created_at: z.string().nullish(),
				default: z.boolean().nullish(),
				payment_type: z.string().nullish(),
				processor_customer_token: z.string().nullish(),
				processor_name: z.string().nullish(),
				processor_payment_method_token: z.string().nullish(),
				status: z.json().nullish(),
				status_reason: z.json().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/payment_methods/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'plans.bulkCreate': operation(
		'Bulk create plans',
		'destructive',
		z.strictObject({
			external_product_id: segment,
			body: z.strictObject({
				plans: z.array(
					z.strictObject({
						addon_settings: z
							.strictObject({
								expiration: z
									.strictObject({
										type: z.enum(['relative', 'absolute']).optional(),
										value: z.record(z.string(), z.json()).optional(),
									})
									.optional(),
								parent_external_variant_ids: z.array(z.string()).optional(),
							})
							.optional(),
						channel_settings: z
							.strictObject({
								api: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
								customer_portal: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
								merchant_portal: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
								checkout_page: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
							})
							.optional(),
						discount_amount: z.string().optional(),
						discount_type: z.enum(['percentage', 'fixed_amount']).optional(),
						external_variant_ids: z.array(z.string()).optional(),
						has_variant_restrictions: z.boolean().optional(),
						product_quantity: z.int().optional(),
						sort_order: z.int().optional(),
						subscription_preferences: z
							.strictObject({
								apply_cutoff_date_to_checkout: z.boolean().optional(),
								charge_interval_frequency: z.int().optional(),
								cutoff_day_of_month: z.int().optional(),
								cutoff_day_of_week: z.int().optional(),
								expire_after_specific_number_of_charges: z.int().optional(),
								order_day_of_month: z.int().optional(),
								order_day_of_week: z.int().optional(),
								order_interval_frequency: z.int().optional(),
								interval_unit: z.enum(['day', 'week', 'month']).optional(),
								pricing_progression: z
									.array(
										z.strictObject({
											recurring_discount_after_cycle: z.json().optional(),
											recurring_discount_amount: z.json().optional(),
											recurring_discount_type: z.json().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						title: z.string(),
						translations: z
							.array(
								z.strictObject({
									language: z.string().optional(),
									title: z.string().optional(),
								}),
							)
							.optional(),
						type: z.enum([
							'subscription',
							'prepaid',
							'prepaid_v2',
							'onetime',
							'membership_subscription',
						]),
					}),
				),
			}),
		}),
		z.looseObject({ plans: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['external_product_id'])}/plans-bulk`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.bulkDelete': operation(
		'Bulk delete plans',
		'destructive',
		z.strictObject({
			external_product_id: segment,
			body: z.strictObject({ plans: z.array(z.strictObject({ id: z.int() })) }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['external_product_id'])}/plans-bulk`,
			method: 'DELETE',
			body: a.body,
			empty: 204,
		}),
	),
	'plans.bulkUpdate': operation(
		'Bulk update plans',
		'destructive',
		z.strictObject({
			external_product_id: segment,
			body: z.strictObject({
				plans: z.array(
					z.strictObject({
						id: z.int(),
						addon_settings: z
							.strictObject({
								expiration: z
									.strictObject({
										type: z.enum(['relative', 'absolute']).optional(),
										value: z.record(z.string(), z.json()).optional(),
									})
									.optional(),
								parent_external_variant_ids: z.array(z.string()).optional(),
							})
							.optional(),
						channel_settings: z
							.strictObject({
								api: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
								customer_portal: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
								merchant_portal: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
								checkout_page: z
									.strictObject({ display: z.boolean().optional() })
									.optional(),
							})
							.optional(),
						discount_amount: z.string().optional(),
						discount_type: z.enum(['percentage', 'fixed_amount']).optional(),
						external_variant_ids: z.array(z.string()).optional(),
						has_variant_restrictions: z.boolean().optional(),
						product_quantity: z.int().optional(),
						sort_order: z.int().optional(),
						subscription_preferences: z
							.strictObject({
								apply_cutoff_date_to_checkout: z.boolean().optional(),
								charge_interval_frequency: z.int().optional(),
								cutoff_day_of_month: z.int().optional(),
								cutoff_day_of_week: z.int().optional(),
								expire_after_specific_number_of_charges: z.int().optional(),
								order_day_of_month: z.int().optional(),
								order_day_of_week: z.int().optional(),
								order_interval_frequency: z.int().optional(),
								interval_unit: z.enum(['day', 'week', 'month']).optional(),
								pricing_progression: z
									.array(
										z.strictObject({
											recurring_discount_after_cycle: z.json().optional(),
											recurring_discount_amount: z.json().optional(),
											recurring_discount_type: z.json().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						title: z.string().optional(),
						translations: z
							.array(
								z.strictObject({
									language: z.string().optional(),
									title: z.string().optional(),
								}),
							)
							.optional(),
					}),
				),
			}),
		}),
		z.looseObject({ plans: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['external_product_id'])}/plans-bulk`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'plans.create': operation(
		'Create a plan',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				addon_settings: z
					.strictObject({
						expiration: z
							.strictObject({
								type: z.enum(['relative', 'absolute']).optional(),
								value: z.record(z.string(), z.json()).optional(),
							})
							.optional(),
						parent_external_variant_ids: z.array(z.string()).optional(),
					})
					.optional(),
				channel_settings: z
					.strictObject({
						api: z.strictObject({ display: z.boolean().optional() }).optional(),
						customer_portal: z
							.strictObject({ display: z.boolean().optional() })
							.optional(),
						merchant_portal: z
							.strictObject({ display: z.boolean().optional() })
							.optional(),
						checkout_page: z
							.strictObject({ display: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				discount_amount: z.string().optional(),
				discount_type: z.enum(['percentage', 'fixed_amount']).optional(),
				external_product_id: z.strictObject({ ecommerce: z.string() }),
				external_variant_ids: z.array(z.string()).optional(),
				has_variant_restrictions: z.boolean().optional(),
				product_quantity: z.int().optional(),
				sort_order: z.int().optional(),
				subscription_preferences: z.strictObject({
					apply_cutoff_date_to_checkout: z.boolean().optional(),
					charge_interval_frequency: z.int(),
					cutoff_day_of_month: z.int().optional(),
					cutoff_day_of_week: z.int().optional(),
					expire_after_specific_number_of_charges: z.int().optional(),
					order_day_of_month: z.int().optional(),
					order_day_of_week: z.int().optional(),
					order_interval_frequency: z.int(),
					interval_unit: z.enum(['day', 'week', 'month']),
					pricing_progression: z
						.array(
							z.strictObject({
								recurring_discount_after_cycle: z.int().optional(),
								recurring_discount_amount: z.string().optional(),
								recurring_discount_type: z
									.enum(['percentage', 'fixed_amount'])
									.optional(),
							}),
						)
						.optional(),
				}),
				title: z.string(),
				translations: z
					.array(
						z.strictObject({
							language: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.optional(),
				type: z.enum([
					'subscription',
					'prepaid',
					'prepaid_v2',
					'onetime',
					'membership_subscription',
				]),
			}),
		}),
		z.looseObject({
			plan: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				discount_amount: z.string().nullish(),
				discount_type: z.string().nullish(),
				product_quantity: z.json().nullish(),
				sort_order: z.number().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/plans`, method: 'POST', body: a.body }),
	),
	'plans.delete': operation(
		'Delete a plan',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/plans/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'plans.update': operation(
		'Update a plan',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				addon_settings: z
					.strictObject({
						expiration: z
							.strictObject({
								type: z.enum(['relative', 'absolute']).optional(),
								value: z.record(z.string(), z.json()).optional(),
							})
							.optional(),
						parent_external_variant_ids: z.array(z.string()).optional(),
					})
					.optional(),
				channel_settings: z
					.strictObject({
						api: z.strictObject({ display: z.boolean().optional() }).optional(),
						customer_portal: z
							.strictObject({ display: z.boolean().optional() })
							.optional(),
						merchant_portal: z
							.strictObject({ display: z.boolean().optional() })
							.optional(),
						checkout_page: z
							.strictObject({ display: z.boolean().optional() })
							.optional(),
					})
					.optional(),
				discount_amount: z.string().optional(),
				discount_type: z.enum(['percentage', 'fixed_amount']).optional(),
				external_product_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_variant_ids: z.array(z.string()).optional(),
				has_variant_restrictions: z.boolean().optional(),
				product_quantity: z.int().optional(),
				sort_order: z.int().optional(),
				subscription_preferences: z
					.strictObject({
						apply_cutoff_date_to_checkout: z.boolean().optional(),
						charge_interval_frequency: z.int().optional(),
						cutoff_day_of_month: z.int().optional(),
						cutoff_day_of_week: z.int().optional(),
						expire_after_specific_number_of_charges: z.int().optional(),
						order_day_of_month: z.int().optional(),
						order_day_of_week: z.int().optional(),
						order_interval_frequency: z.int().optional(),
						interval_unit: z.enum(['day', 'week', 'month']).optional(),
						pricing_progression: z
							.array(
								z.strictObject({
									recurring_discount_after_cycle: z.int().optional(),
									recurring_discount_amount: z.string().optional(),
									recurring_discount_type: z
										.enum(['percentage', 'fixed_amount'])
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				title: z.string().optional(),
				translations: z
					.array(
						z.strictObject({
							language: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			plan: z.looseObject({
				id: z.number(),
				created_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				discount_amount: z.string().nullish(),
				discount_type: z.string().nullish(),
				product_quantity: z.json().nullish(),
				sort_order: z.number().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/plans/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'products.delete': operation(
		'Delete a product',
		'destructive',
		z.strictObject({ external_product_id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/products/${encodeURIComponent(a['external_product_id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'retentionStrategies.delete': operation(
		'Delete a retention strategy',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/retention_strategies/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'rewardCredits.create': operation(
		'Create a reward credit',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				customer_id: z.int(),
				initial_value: z.string(),
				name: z.string().optional(),
				expires_at: z.string().optional(),
			}),
		}),
		z.looseObject({
			reward_credit: z.looseObject({
				id: z.number(),
				customer_id: z.number().nullish(),
				available_balance: z.string().nullish(),
				created_at: z.string().nullish(),
				currency_code: z.string().nullish(),
				expires_at: z.string().nullish(),
				initial_value: z.string().nullish(),
				name: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/reward_credits`, method: 'POST', body: a.body }),
	),
	'subscriptions.activate': operation(
		'Activate a subscription',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			body: z.strictObject({
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}/activate`,
			query: { commit: a['commit'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.bulkChangeAddress': operation(
		'Bulk change subscription addresses',
		'destructive',
		z.strictObject({
			address_id: segment,
			commit: z.boolean().optional(),
			body: z.strictObject({
				subscriptions: z.array(
					z.strictObject({
						id: z.int(),
						address_id: z.int(),
						next_charge_scheduled_at: z.string().optional(),
					}),
				),
			}),
		}),
		z.looseObject({
			subscriptions: z.array(z.looseObject({ id: z.number() })),
		}),
		(a) => ({
			path: `/addresses/${encodeURIComponent(a['address_id'])}/subscriptions-bulk-change-address`,
			query: { commit: a['commit'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.cancel': operation(
		'Cancel a subscription',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			body: z.strictObject({
				cancellation_reason: z.string().optional(),
				cancellation_reason_comments: z.string().optional(),
				send_email: z.boolean().optional(),
				override: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}/cancel`,
			query: { commit: a['commit'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.changeAddress': operation(
		'Change a subscription address',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				address_id: z.int(),
				next_charge_scheduled_at: z.string().optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}/change_address`,
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.changeNextCharge': operation(
		'Change a subscription next charge date',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			pause: z.boolean().optional(),
			body: z.strictObject({
				date: z.string(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}/set_next_charge_date`,
			query: { commit: a['commit'], pause: a['pause'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.create': operation(
		'Create a subscription',
		'destructive',
		z.strictObject({
			commit: z.boolean().optional(),
			body: z.strictObject({
				address_id: z.int(),
				analytics_data: z
					.strictObject({
						utm_params: z
							.array(
								z.strictObject({
									utm_campaign: z.string().optional(),
									utm_content: z.string().optional(),
									utm_data_source: z.string().optional(),
									utm_medium: z.string().optional(),
									utm_source: z.string().optional(),
									utm_term: z.string().optional(),
									utm_timestamp: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				cancellation_reason: z.string().optional(),
				cancelled_at: z.string().optional(),
				charge_interval_frequency: z.int(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				expire_after_specific_number_of_charges: z.int().optional(),
				next_charge_scheduled_at: z.string(),
				order_day_of_month: z.int().optional(),
				order_day_of_week: z.int().optional(),
				order_interval_frequency: z.int(),
				order_interval_unit: z.enum(['day', 'week', 'month']),
				plan_id: z.int().optional(),
				presentment_currency: z.string().optional(),
				price: z.string().optional(),
				price_manually_set: z.boolean().optional(),
				product_title: z.string().optional(),
				properties: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				quantity: z.int(),
				external_product_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_variant_id: z.strictObject({
					ecommerce: z.string().optional(),
				}),
				sku: z.string().optional(),
				sku_override: z.boolean().optional(),
				status: z.enum(['active', 'cancelled', 'expired']).optional(),
				variant_title: z.string().optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions`,
			query: { commit: a['commit'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.delete': operation(
		'Delete a subscription',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			body: z.strictObject({ send_email: z.boolean().optional() }),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}`,
			query: { commit: a['commit'] },
			method: 'DELETE',
			body: a.body,
			empty: 204,
		}),
	),
	'subscriptions.skipFutureCharge': operation(
		'Skip a future charge for a subscription',
		'destructive',
		z.strictObject({ id: segment, body: z.strictObject({ date: z.string() }) }),
		z.looseObject({
			charge: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				scheduled_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}/charges/skip`,
			method: 'POST',
			body: a.body,
		}),
	),
	'subscriptions.skipGift': operation(
		'Gift a skipped subscription',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				purchase_item_ids: z.array(z.string()),
				recipient_address: z.strictObject({
					address1: z.string(),
					address2: z.string().optional(),
					city: z.string(),
					company: z.string().optional(),
					country_code: z.string(),
					first_name: z.string(),
					last_name: z.string(),
					phone: z.string().optional(),
					province: z.string(),
					zip: z.string(),
					email: z.string(),
				}),
			}),
		}),
		z.looseObject({ onetimes: z.array(z.looseObject({ id: z.number() })) }),
		(a) => ({ path: `/subscriptions/skip_gift`, method: 'POST', body: a.body }),
	),
	'subscriptions.update': operation(
		'Update a subscription',
		'destructive',
		z.strictObject({
			id: segment,
			commit: z.boolean().optional(),
			force_update: z.boolean().optional(),
			body: z.strictObject({
				address_id: z.int().optional(),
				analytics_data: z
					.strictObject({
						utm_params: z
							.array(
								z.strictObject({
									utm_campaign: z.string().optional(),
									utm_content: z.string().optional(),
									utm_data_source: z.string().optional(),
									utm_medium: z.string().optional(),
									utm_source: z.string().optional(),
									utm_term: z.string().optional(),
									utm_timestamp: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				cancellation_reason: z.string().optional(),
				cancellation_reason_comments: z.string().optional(),
				cancelled_at: z.string().optional(),
				charge_interval_frequency: z.int().optional(),
				custom_event_attributes: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				expire_after_specific_number_of_charges: z.int().optional(),
				external_product_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				external_variant_id: z
					.strictObject({ ecommerce: z.string().optional() })
					.optional(),
				next_charge_scheduled_at: z.string().optional(),
				order_day_of_month: z.int().optional(),
				order_day_of_week: z.int().optional(),
				order_interval_frequency: z.int().optional(),
				order_interval_unit: z.enum(['day', 'week', 'month']).optional(),
				override: z.boolean().optional(),
				plan_id: z.int().optional(),
				presentment_currency: z.string().optional(),
				price: z.string().optional(),
				price_manually_set: z.boolean().optional(),
				product_title: z.string().optional(),
				properties: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				quantity: z.int().optional(),
				sku: z.string().optional(),
				sku_override: z.boolean().optional(),
				status: z.enum(['active', 'cancelled', 'expired']).optional(),
				use_external_variant_defaults: z.boolean().optional(),
				variant_title: z.string().optional(),
			}),
		}),
		z.looseObject({
			subscription: z.looseObject({
				id: z.number(),
				address_id: z.number().nullish(),
				customer_id: z.number().nullish(),
				cancellation_reason: z.json().nullish(),
				cancellation_reason_comments: z.json().nullish(),
				cancelled_at: z.json().nullish(),
				charge_interval_frequency: z.number().nullish(),
				created_at: z.string().nullish(),
				cutoff_day_of_month_before_and_after: z.json().nullish(),
				cutoff_day_of_week_before_and_after: z.json().nullish(),
				expire_after_specific_number_of_charges: z.json().nullish(),
				has_queued_charges: z.boolean().nullish(),
				is_digital: z.boolean().nullish(),
				is_prepaid: z.boolean().nullish(),
				is_skippable: z.boolean().nullish(),
				is_swappable: z.boolean().nullish(),
				max_retries_reached: z.boolean().nullish(),
				next_charge_scheduled_at: z.string().nullish(),
				order_day_of_month: z.json().nullish(),
				order_day_of_week: z.json().nullish(),
				order_interval_frequency: z.number().nullish(),
				order_interval_unit: z.string().nullish(),
				presentment_currency: z.string().nullish(),
				price: z.string().nullish(),
				product_title: z.string().nullish(),
				quantity: z.number().nullish(),
				sku: z.string().nullish(),
				sku_override: z.boolean().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
				variant_title: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/subscriptions/${encodeURIComponent(a['id'])}`,
			query: { commit: a['commit'], force_update: a['force_update'] },
			method: 'PUT',
			body: a.body,
		}),
	),
	'webhooks.create': operation(
		'Create a webhook',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				address: z.string(),
				included_objects: z.array(z.string()).optional(),
				topic: z.string(),
				version: z.enum(['v2', '2021-01', '2021-11']).optional(),
			}),
		}),
		z.looseObject({
			webhook: z.looseObject({
				id: z.number(),
				address: z.string().nullish(),
				topic: z.string().nullish(),
				version: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/webhooks`, method: 'POST', body: a.body }),
	),
	'webhooks.delete': operation(
		'Delete a webhook',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'webhooks.test': operation(
		'Test webhooks',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(200) }),
		(a) => ({
			path: `/webhooks/${encodeURIComponent(a['id'])}/test`,
			method: 'POST',
			empty: 200,
		}),
	),
	'webhooks.update': operation(
		'Update a webhook',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				address: z.string().optional(),
				included_objects: z.array(z.string()).optional(),
				topic: z.string().optional(),
				version: z.enum(['v2', '2021-01', '2021-11']).optional(),
			}),
		}),
		z.looseObject({
			webhook: z.looseObject({
				id: z.number(),
				address: z.string().nullish(),
				topic: z.string().nullish(),
				version: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
};
export const rechargeEndpoints = {
	store: { get: operations['store.get'].endpoint },
	accounts: {
		get: operations['accounts.get'].endpoint,
		list: operations['accounts.list'].endpoint,
	},
	addresses: {
		create: operations['addresses.create'].endpoint,
		get: operations['addresses.get'].endpoint,
		list: operations['addresses.list'].endpoint,
		update: operations['addresses.update'].endpoint,
		validate: operations['addresses.validate'].endpoint,
		delete: operations['addresses.delete'].endpoint,
		merge: operations['addresses.merge'].endpoint,
		skipFutureCharge: operations['addresses.skipFutureCharge'].endpoint,
	},
	batchTasks: {
		get: operations['batchTasks.get'].endpoint,
		list: operations['batchTasks.list'].endpoint,
		create: operations['batchTasks.create'].endpoint,
	},
	batches: {
		get: operations['batches.get'].endpoint,
		list: operations['batches.list'].endpoint,
		create: operations['batches.create'].endpoint,
		delete: operations['batches.delete'].endpoint,
		process: operations['batches.process'].endpoint,
		terminate: operations['batches.terminate'].endpoint,
	},
	bundleProducts: {
		get: operations['bundleProducts.get'].endpoint,
		list: operations['bundleProducts.list'].endpoint,
	},
	bundleSelections: {
		get: operations['bundleSelections.get'].endpoint,
		list: operations['bundleSelections.list'].endpoint,
		create: operations['bundleSelections.create'].endpoint,
		delete: operations['bundleSelections.delete'].endpoint,
		update: operations['bundleSelections.update'].endpoint,
	},
	chargeActivities: { list: operations['chargeActivities.list'].endpoint },
	charges: {
		get: operations['charges.get'].endpoint,
		list: operations['charges.list'].endpoint,
		addFreeGift: operations['charges.addFreeGift'].endpoint,
		applyDiscount: operations['charges.applyDiscount'].endpoint,
		capture: operations['charges.capture'].endpoint,
		process: operations['charges.process'].endpoint,
		refund: operations['charges.refund'].endpoint,
		removeDiscount: operations['charges.removeDiscount'].endpoint,
		removeFreeGift: operations['charges.removeFreeGift'].endpoint,
		skip: operations['charges.skip'].endpoint,
		unskip: operations['charges.unskip'].endpoint,
	},
	checkouts: {
		create: operations['checkouts.create'].endpoint,
		get: operations['checkouts.get'].endpoint,
		getShippingAddress: operations['checkouts.getShippingAddress'].endpoint,
		update: operations['checkouts.update'].endpoint,
		import: operations['checkouts.import'].endpoint,
		process: operations['checkouts.process'].endpoint,
	},
	collectionProducts: {
		add: operations['collectionProducts.add'].endpoint,
		list: operations['collectionProducts.list'].endpoint,
		remove: operations['collectionProducts.remove'].endpoint,
	},
	collections: {
		create: operations['collections.create'].endpoint,
		get: operations['collections.get'].endpoint,
		list: operations['collections.list'].endpoint,
		modifySort: operations['collections.modifySort'].endpoint,
		update: operations['collections.update'].endpoint,
		delete: operations['collections.delete'].endpoint,
	},
	creditAccounts: {
		get: operations['creditAccounts.get'].endpoint,
		getAdjustment: operations['creditAccounts.getAdjustment'].endpoint,
		list: operations['creditAccounts.list'].endpoint,
		listAdjustments: operations['creditAccounts.listAdjustments'].endpoint,
		summary: operations['creditAccounts.summary'].endpoint,
		create: operations['creditAccounts.create'].endpoint,
		creditAdjustmentCreate:
			operations['creditAccounts.creditAdjustmentCreate'].endpoint,
		creditAdjustmentUpdate:
			operations['creditAccounts.creditAdjustmentUpdate'].endpoint,
		update: operations['creditAccounts.update'].endpoint,
	},
	creditAdjustments: {
		get: operations['creditAdjustments.get'].endpoint,
		list: operations['creditAdjustments.list'].endpoint,
	},
	customerEntitlements: {
		list: operations['customerEntitlements.list'].endpoint,
		create: operations['customerEntitlements.create'].endpoint,
		delete: operations['customerEntitlements.delete'].endpoint,
		update: operations['customerEntitlements.update'].endpoint,
	},
	customers: {
		create: operations['customers.create'].endpoint,
		creditSummary: operations['customers.creditSummary'].endpoint,
		deliverySchedule: operations['customers.deliverySchedule'].endpoint,
		get: operations['customers.get'].endpoint,
		list: operations['customers.list'].endpoint,
		notificationPreferencesGet:
			operations['customers.notificationPreferencesGet'].endpoint,
		update: operations['customers.update'].endpoint,
		delete: operations['customers.delete'].endpoint,
		notificationPreferencesUpdate:
			operations['customers.notificationPreferencesUpdate'].endpoint,
	},
	discounts: {
		create: operations['discounts.create'].endpoint,
		get: operations['discounts.get'].endpoint,
		list: operations['discounts.list'].endpoint,
		update: operations['discounts.update'].endpoint,
		delete: operations['discounts.delete'].endpoint,
	},
	events: { list: operations['events.list'].endpoint },
	giftPurchases: {
		get: operations['giftPurchases.get'].endpoint,
		list: operations['giftPurchases.list'].endpoint,
		delete: operations['giftPurchases.delete'].endpoint,
	},
	lineItems: {
		create: operations['lineItems.create'].endpoint,
		get: operations['lineItems.get'].endpoint,
		list: operations['lineItems.list'].endpoint,
		update: operations['lineItems.update'].endpoint,
		bulkDelete: operations['lineItems.bulkDelete'].endpoint,
		bulkUpdate: operations['lineItems.bulkUpdate'].endpoint,
		delete: operations['lineItems.delete'].endpoint,
	},
	metafields: {
		create: operations['metafields.create'].endpoint,
		get: operations['metafields.get'].endpoint,
		list: operations['metafields.list'].endpoint,
		update: operations['metafields.update'].endpoint,
		delete: operations['metafields.delete'].endpoint,
	},
	onetimes: {
		get: operations['onetimes.get'].endpoint,
		list: operations['onetimes.list'].endpoint,
		create: operations['onetimes.create'].endpoint,
		delete: operations['onetimes.delete'].endpoint,
		update: operations['onetimes.update'].endpoint,
	},
	orders: {
		get: operations['orders.get'].endpoint,
		list: operations['orders.list'].endpoint,
		clone: operations['orders.clone'].endpoint,
		delay: operations['orders.delay'].endpoint,
		delete: operations['orders.delete'].endpoint,
		update: operations['orders.update'].endpoint,
	},
	paymentMethods: {
		get: operations['paymentMethods.get'].endpoint,
		list: operations['paymentMethods.list'].endpoint,
		create: operations['paymentMethods.create'].endpoint,
		delete: operations['paymentMethods.delete'].endpoint,
		update: operations['paymentMethods.update'].endpoint,
	},
	plans: {
		chargeFrequencies: operations['plans.chargeFrequencies'].endpoint,
		get: operations['plans.get'].endpoint,
		list: operations['plans.list'].endpoint,
		bulkCreate: operations['plans.bulkCreate'].endpoint,
		bulkDelete: operations['plans.bulkDelete'].endpoint,
		bulkUpdate: operations['plans.bulkUpdate'].endpoint,
		create: operations['plans.create'].endpoint,
		delete: operations['plans.delete'].endpoint,
		update: operations['plans.update'].endpoint,
	},
	products: {
		create: operations['products.create'].endpoint,
		get: operations['products.get'].endpoint,
		list: operations['products.list'].endpoint,
		update: operations['products.update'].endpoint,
		delete: operations['products.delete'].endpoint,
	},
	retentionStrategies: {
		create: operations['retentionStrategies.create'].endpoint,
		get: operations['retentionStrategies.get'].endpoint,
		list: operations['retentionStrategies.list'].endpoint,
		update: operations['retentionStrategies.update'].endpoint,
		delete: operations['retentionStrategies.delete'].endpoint,
	},
	rewardCredits: {
		get: operations['rewardCredits.get'].endpoint,
		list: operations['rewardCredits.list'].endpoint,
		create: operations['rewardCredits.create'].endpoint,
	},
	subscriptions: {
		get: operations['subscriptions.get'].endpoint,
		list: operations['subscriptions.list'].endpoint,
		skipPreview: operations['subscriptions.skipPreview'].endpoint,
		activate: operations['subscriptions.activate'].endpoint,
		bulkChangeAddress: operations['subscriptions.bulkChangeAddress'].endpoint,
		cancel: operations['subscriptions.cancel'].endpoint,
		changeAddress: operations['subscriptions.changeAddress'].endpoint,
		changeNextCharge: operations['subscriptions.changeNextCharge'].endpoint,
		create: operations['subscriptions.create'].endpoint,
		delete: operations['subscriptions.delete'].endpoint,
		skipFutureCharge: operations['subscriptions.skipFutureCharge'].endpoint,
		skipGift: operations['subscriptions.skipGift'].endpoint,
		update: operations['subscriptions.update'].endpoint,
	},
	tokenInformation: { get: operations['tokenInformation.get'].endpoint },
	webhooks: {
		get: operations['webhooks.get'].endpoint,
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		test: operations['webhooks.test'].endpoint,
		update: operations['webhooks.update'].endpoint,
	},
	bundles: {
		updateSubscription: operations['bundles.updateSubscription'].endpoint,
	},
	notifications: { send: operations['notifications.send'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const rechargeEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const rechargeEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const rechargeEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const rechargeEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
