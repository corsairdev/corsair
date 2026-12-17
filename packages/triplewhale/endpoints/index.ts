import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { TripleWhaleContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		TripleWhaleContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid TripleWhale input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected TripleWhale response. ' +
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
	'account.validate': operation(
		'Validate Your Triple Whale API Key',
		'read',
		z.strictObject({}),
		z.strictObject({}),
		(a) => ({ path: `/developers/api-keys/me` }),
	),
	'imports.createAdRecord': operation(
		'Create Ad Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				channel: z.string(),
				channel_account_id: z.string().optional(),
				event_date: z.string(),
				currency: z.string(),
				campaign: z
					.strictObject({
						id: z.string(),
						name: z.string(),
						status: z.enum(['PAUSED', 'ACTIVE']),
					})
					.optional(),
				adset: z
					.strictObject({
						id: z.string(),
						name: z.string(),
						status: z.enum(['PAUSED', 'ACTIVE']),
					})
					.optional(),
				ad: z
					.strictObject({
						id: z.string(),
						name: z.string(),
						status: z.enum(['PAUSED', 'ACTIVE']),
						ad_image_url: z.string().optional(),
					})
					.optional(),
				metrics: z
					.strictObject({
						clicks: z.number().optional(),
						conversions: z.number().optional(),
						conversion_value: z.number().optional(),
						impressions: z.number().optional(),
						spend: z.number().optional(),
						visits: z.number().optional(),
					})
					.optional(),
				updated_at: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/ads`, method: 'POST', body: a.body }),
	),
	'imports.createCustomerRecord': operation(
		'Create Customer Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				customer_id: z.string(),
				platform: z.string().optional(),
				platform_account_id: z.string().optional(),
				address1: z.string().optional(),
				address2: z.string().optional(),
				amount_spent: z.number().optional(),
				city: z.string().optional(),
				country: z.string().optional(),
				country_code: z.string().optional(),
				created_at: z.string().optional(),
				customer_tags: z.array(z.string()).optional(),
				display_name: z.string().optional(),
				email_address: z.string().optional(),
				email_marketing_consent_collected_from: z.string().optional(),
				email_marketing_consent_opt_in_level: z.string().optional(),
				email_marketing_consent_status: z.string().optional(),
				email_marketing_consent_updated_at: z.string().optional(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				last_order_id: z.string().optional(),
				latitude: z.number().optional(),
				locale: z.string().optional(),
				longitude: z.number().optional(),
				note: z.string().optional(),
				orders: z.int().optional(),
				phone: z.string().optional(),
				product_subscriber_status: z.string().optional(),
				sms_marketing_consent_collected_from: z.string().optional(),
				sms_marketing_consent_opt_in_level: z.string().optional(),
				sms_marketing_consent_updated_at: z.string().optional(),
				state: z.string().optional(),
				state_code: z.string().optional(),
				status: z.string().optional(),
				tax_exempt: z.boolean().optional(),
				zip: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/customers`, method: 'POST', body: a.body }),
	),
	'imports.createEmailSmsRecord': operation(
		'Create Email/SMS Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				currency: z.string(),
				event_date: z.string(),
				channel: z.string().optional(),
				account_id: z.string().optional(),
				campaign_type: z.enum(['campaign', 'flow']).optional(),
				campaign: z
					.strictObject({
						id: z.string(),
						name: z.string().optional(),
						status: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
						archived: z.boolean().optional(),
						send_time: z.string().optional(),
						scheduled_at: z.string().optional(),
						trigger_type: z.string().optional(),
					})
					.optional(),
				flow_action: z
					.strictObject({
						id: z.string(),
						name: z.string().optional(),
						status: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.optional(),
				message: z
					.strictObject({
						id: z.string(),
						name: z.string().optional(),
						variation: z.string().optional(),
						subject: z.string().optional(),
						preview_text: z.string().optional(),
						content: z.string().optional(),
						template_html_url: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.optional(),
				metrics: z
					.strictObject({
						sent: z.number().optional(),
						delivered: z.number().optional(),
						opened: z.number().optional(),
						clicks: z.number().optional(),
						received: z.number().optional(),
						purchases: z.number().optional(),
						conversion_value: z.number().optional(),
						spend: z.number().optional(),
						unsubscribed: z.number().optional(),
						marked_as_spam: z.number().optional(),
					})
					.optional(),
				updated_at: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/email-sms`, method: 'POST', body: a.body }),
	),
	'imports.createOrderRecord': operation(
		'Create Order Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				order_id: z.string(),
				platform: z.string().optional(),
				platform_account_id: z.string().optional(),
				created_at: z.string(),
				currency: z.string(),
				customer: z.strictObject({
					id: z.string(),
					email: z.string().optional(),
					phone: z.string().optional(),
					first_name: z.string().optional(),
					last_name: z.string().optional(),
				}),
				custom_expenses: z.number().optional(),
				is_new_customer: z.boolean().optional(),
				discount_codes: z
					.array(
						z.strictObject({
							code: z.string().optional(),
							amount: z.number().optional(),
							type: z.enum(['percentage', 'fixed_amount']).optional(),
						}),
					)
					.optional(),
				line_items: z
					.array(
						z.strictObject({
							id: z.string(),
							name: z.string().optional(),
							price: z.number(),
							quantity: z.int(),
							product_id: z.string(),
							product_name: z.string().optional(),
							variant_id: z.string(),
							variant_name: z.string().optional(),
							sku: z.string().optional(),
						}),
					)
					.optional(),
				name: z.string().optional(),
				payment_gateway_names: z.array(z.string()).optional(),
				refunds: z
					.array(
						z.strictObject({
							refund_id: z.string(),
							refunded_at: z.string(),
							line_items: z
								.array(
									z.strictObject({
										id: z.string(),
										line_item_id: z.string().optional(),
										quantity: z.int(),
										product_id: z.string().optional(),
										variant_id: z.string(),
										price: z.number(),
										currency: z.string().optional(),
										total_discount: z.number().optional(),
									}),
								)
								.optional(),
							total_refund: z.number(),
							total_tax_refund: z.number().optional(),
							total_shipping_refund: z.number().optional(),
							tags: z.array(z.string()).optional(),
							void: z.boolean().optional(),
						}),
					)
					.optional(),
				shipping_address: z
					.strictObject({
						address_1: z.string().optional(),
						address_2: z.string().optional(),
						zip: z.string().optional(),
						city: z.string().optional(),
						country: z.string().optional(),
						country_code: z.string().optional(),
						province_code: z.string().optional(),
					})
					.optional(),
				shipping_lines: z
					.array(
						z.strictObject({
							shipping_discounted_price: z.number().optional(),
							shipping_price: z.number().optional(),
							source: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.optional(),
				shipping_price: z.number().optional(),
				shipping_costs: z.number().optional(),
				source_name: z.string().optional(),
				subscription_id: z.string().optional(),
				tags: z.array(z.string()).optional(),
				taxes_included: z.boolean().optional(),
				order_revenue: z.number(),
				total_discounts: z.number().optional(),
				taxes: z.number().optional(),
				status: z.string().optional(),
				updated_at: z.string().optional(),
				void: z.boolean().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/orders`, method: 'POST', body: a.body }),
	),
	'imports.createPpsRecord': operation(
		'Create Post-Purchase Survey (PPS) Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				platform: z.string().optional(),
				platform_account_id: z.string().optional(),
				order_id: z.string(),
				created_at: z.string().optional(),
				total_price: z.number().optional(),
				question_id: z.string().optional(),
				question_text: z.string().optional(),
				response_id: z.string().optional(),
				response: z.string().optional(),
				include_in_attribution: z.boolean().optional(),
				source: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/pps`, method: 'POST', body: a.body }),
	),
	'imports.createProductRecord': operation(
		'Create Product Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				platform: z.string().optional(),
				platform_account_id: z.string().optional(),
				product_id: z.string(),
				product_title: z.string(),
				vendor: z.string().optional(),
				product_status: z.string().optional(),
				product_tags: z.array(z.string()).optional(),
				product_type: z.string().optional(),
				collections: z.array(z.string()).optional(),
				images: z
					.array(
						z.strictObject({ image_id: z.string(), image_src: z.string() }),
					)
					.optional(),
				variants: z.array(
					z.strictObject({
						variant_id: z.string(),
						variant_title: z.string(),
						variant_price: z.number().optional(),
						sku: z.string().optional(),
						variant_cost: z.number().optional(),
						handling_fee: z.number().optional(),
						inventory_quantity: z.number().optional(),
						image_src: z.string().optional(),
						compare_at_price: z.number().optional(),
					}),
				),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/products`, method: 'POST', body: a.body }),
	),
	'imports.createShippingRecord': operation(
		'Create Shipping Record',
		'write',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				platform: z.string().optional(),
				platform_account_id: z.string().optional(),
				order_id: z.string(),
				shipping_costs: z.number(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/shipping`, method: 'POST', body: a.body }),
	),
	'imports.enrichOrdersData': operation(
		'Enrich Orders Data',
		'write',
		z.strictObject({
			body: z.strictObject({
				custom_expenses: z.number().optional(),
				custom_gross_profit: z.number().optional(),
				custom_gross_sales: z.number().optional(),
				custom_net_revenue: z.number().optional(),
				custom_number: z.number().optional(),
				custom_status: z.string().optional(),
				custom_string: z.string().optional(),
				ignore_order: z.boolean().optional(),
				order_id: z.string(),
				orders_quantity: z.number().optional(),
				platform: z.string().optional(),
				shipping_costs: z.number().optional(),
				shop: z.string(),
				total_items_quantity: z.number().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({
			path: `/data-in/orders-enrichment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'imports.enrichProductsData': operation(
		'Enrich Products Data',
		'write',
		z.strictObject({
			body: z.strictObject({
				product_id: z.string(),
				shop: z.string(),
				variant_cost: z.number().optional(),
				variant_id: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({
			path: `/data-in/products-enrichment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'reports.customerJourneys': operation(
		'Get Customer Journey Attribution Data',
		'read',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				startDate: z.string(),
				endDate: z.string(),
				page: z.number().optional(),
				pageSize: z.number().optional(),
				excludeJourneyData: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			totalForRange: z.number(),
			count: z.number(),
			startDate: z.string(),
			endDate: z.string(),
			page: z.number().nullish(),
			ordersWithJourneys: z.array(
				z
					.looseObject({
						order_id: z.number(),
						created_at: z.string().nullish(),
						order_name: z.string().nullish(),
						customer_id: z.number().nullish(),
						total_price: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			earliestDate: z.string(),
			error: z.string().nullish(),
		}),
		(a) => ({
			path: `/attribution/get-orders-with-journeys-v2`,
			method: 'POST',
			body: a.body,
		}),
	),
	'reports.query': operation(
		'Execute Custom SQL Query',
		'read',
		z.strictObject({
			body: z.strictObject({
				shopId: z.string(),
				query: z.string(),
				currency: z.string().optional(),
				period: z.strictObject({ startDate: z.string(), endDate: z.string() }),
			}),
		}),
		z.looseObject({
			success: z.boolean(),
			message: z.string().nullish(),
			data: z.array(z.json()).nullish(),
		}),
		(a) => ({ path: `/orcabase/api/sql`, method: 'POST', body: a.body }),
	),
	'reports.summary': operation(
		'Get Summary Page Data',
		'read',
		z.strictObject({
			body: z.strictObject({
				shopDomain: z.string(),
				period: z.strictObject({ start: z.string(), end: z.string() }),
				todayHour: z.number(),
			}),
		}),
		z.looseObject({
			metrics: z.array(
				z
					.looseObject({ metricName: z.string(), value: z.number().nullish() })
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/summary-page/get-data`, method: 'POST', body: a.body }),
	),
	'compliance.requestDeletion': operation(
		'Create Compliance Data Deletion Request',
		'destructive',
		z
			.strictObject({
				body: z.strictObject({
					shop: z.string(),
					emails: z.array(z.string()).optional(),
					phones: z.array(z.string()).optional(),
				}),
			})
			.refine((v) => Boolean(v.body.emails?.length || v.body.phones?.length)),
		z.looseObject({ success: z.boolean(), message: z.string() }),
		(a) => ({
			path: `/compliance/requests/create-request`,
			method: 'POST',
			body: a.body,
		}),
	),
	'imports.bulkCreateOrderRecords': operation(
		'Bulk Create Order Records',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				orders: z.array(
					z.strictObject({
						shop: z.string().optional(),
						order_id: z.string(),
						platform: z.string().optional(),
						platform_account_id: z.string().optional(),
						created_at: z.string(),
						currency: z.string(),
						customer: z.strictObject({
							id: z.string(),
							email: z.string().optional(),
							phone: z.string().optional(),
							first_name: z.string().optional(),
							last_name: z.string().optional(),
						}),
						custom_expenses: z.number().optional(),
						is_new_customer: z.boolean().optional(),
						discount_codes: z
							.array(
								z.strictObject({
									code: z.string().optional(),
									amount: z.number().optional(),
									type: z.enum(['percentage', 'fixed_amount']).optional(),
								}),
							)
							.optional(),
						line_items: z
							.array(
								z.strictObject({
									id: z.string(),
									name: z.string().optional(),
									price: z.number(),
									quantity: z.int(),
									product_id: z.string(),
									product_name: z.string().optional(),
									variant_id: z.string(),
									variant_name: z.string().optional(),
									sku: z.string().optional(),
								}),
							)
							.optional(),
						name: z.string().optional(),
						payment_gateway_names: z.array(z.string()).optional(),
						refunds: z
							.array(
								z.strictObject({
									refund_id: z.string(),
									refunded_at: z.string(),
									line_items: z.array(z.json()).optional(),
									total_refund: z.number(),
									total_tax_refund: z.number().optional(),
									total_shipping_refund: z.number().optional(),
									tags: z.array(z.json()).optional(),
									void: z.boolean().optional(),
								}),
							)
							.optional(),
						shipping_address: z
							.strictObject({
								address_1: z.string().optional(),
								address_2: z.string().optional(),
								zip: z.string().optional(),
								city: z.string().optional(),
								country: z.string().optional(),
								country_code: z.string().optional(),
								province_code: z.string().optional(),
							})
							.optional(),
						shipping_lines: z
							.array(
								z.strictObject({
									shipping_discounted_price: z.number().optional(),
									shipping_price: z.number().optional(),
									source: z.string().optional(),
									title: z.string().optional(),
								}),
							)
							.optional(),
						shipping_price: z.number().optional(),
						shipping_costs: z.number().optional(),
						source_name: z.string().optional(),
						subscription_id: z.string().optional(),
						tags: z.array(z.string()).optional(),
						taxes_included: z.boolean().optional(),
						order_revenue: z.number(),
						total_discounts: z.number().optional(),
						taxes: z.number().optional(),
						status: z.string().optional(),
						updated_at: z.string().optional(),
						void: z.boolean().optional(),
					}),
				),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/bulk-orders`, method: 'POST', body: a.body }),
	),
	'imports.createSubscriptionRecord': operation(
		'Create Subscription Record',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				subscription_id: z.string(),
				platform: z.string().optional(),
				platform_account_id: z.string().optional(),
				created_at: z.string(),
				canceled_at: z.string().optional(),
				ended_at: z.string().optional(),
				cancellation_reason: z.string().optional(),
				cancellation_comments: z.string().optional(),
				currency: z.string(),
				customer: z.strictObject({
					id: z.string(),
					email: z.string().optional(),
					phone: z.string().optional(),
					first_name: z.string().optional(),
					last_name: z.string().optional(),
				}),
				subscription_items: z.array(
					z.strictObject({
						subscription_item_id: z.string(),
						created_at: z.string(),
						canceled_at: z.string().optional(),
						ended_at: z.string().optional(),
						status: z.enum(['active', 'canceled', 'expired', 'deleted']),
						interval: z.enum(['day', 'week', 'month', 'year']),
						interval_count: z.int(),
						product_id: z.string().optional(),
						price: z.number(),
						quantity: z.int(),
						variant_id: z.string().optional(),
						discount: z
							.strictObject({
								amount_off: z.number().optional(),
								percent_off: z.number().optional(),
							})
							.optional(),
					}),
				),
				status: z.string(),
				metadata: z.string().optional(),
				updated_at: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/subscriptions`, method: 'POST', body: a.body }),
	),
	'imports.enrichPixelWithOfflineEvents': operation(
		'Enrich Pixel With Offline Events',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				shop: z.string(),
				type: z.enum([
					'lead',
					'mql',
					'sql',
					'opportunity',
					'book_demo',
					'custom',
				]),
				profileIdentifiers: z.strictObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					externalId: z.string().optional(),
				}),
				eventId: z.string().optional(),
				timestamp: z.number().optional(),
				event_name: z.string().optional(),
				source: z.string().optional(),
				campaign: z.string().optional(),
				ad: z.string().optional(),
				adset: z.string().optional(),
			}),
		}),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(a) => ({ path: `/data-in/event`, method: 'POST', body: a.body }),
	),
};
export const triplewhaleEndpoints = {
	account: { validate: operations['account.validate'].endpoint },
	imports: {
		createAdRecord: operations['imports.createAdRecord'].endpoint,
		createCustomerRecord: operations['imports.createCustomerRecord'].endpoint,
		createEmailSmsRecord: operations['imports.createEmailSmsRecord'].endpoint,
		createOrderRecord: operations['imports.createOrderRecord'].endpoint,
		createPpsRecord: operations['imports.createPpsRecord'].endpoint,
		createProductRecord: operations['imports.createProductRecord'].endpoint,
		createShippingRecord: operations['imports.createShippingRecord'].endpoint,
		enrichOrdersData: operations['imports.enrichOrdersData'].endpoint,
		enrichProductsData: operations['imports.enrichProductsData'].endpoint,
		bulkCreateOrderRecords:
			operations['imports.bulkCreateOrderRecords'].endpoint,
		createSubscriptionRecord:
			operations['imports.createSubscriptionRecord'].endpoint,
		enrichPixelWithOfflineEvents:
			operations['imports.enrichPixelWithOfflineEvents'].endpoint,
	},
	reports: {
		customerJourneys: operations['reports.customerJourneys'].endpoint,
		query: operations['reports.query'].endpoint,
		summary: operations['reports.summary'].endpoint,
	},
	compliance: {
		requestDeletion: operations['compliance.requestDeletion'].endpoint,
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
export const triplewhaleEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const triplewhaleEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const triplewhaleEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const triplewhaleEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
