import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { SendcloudContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SendcloudContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid Sendcloud input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Sendcloud response. ' +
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
	'organization.get': operation(
		'Retrieve organization information',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					registered: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/organization` }),
	),
	'analytics.carrierTransitTimes': operation(
		'Retrieve carrier transit times',
		'read',
		z.strictObject({
			carrier_code: z.array(z.string()),
			from_country_code: z.array(z.string()).optional(),
			to_country_code: z.array(z.string()).optional(),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		}),
		z.looseObject({
			transit_times: z.array(
				z
					.looseObject({
						carrier_code: z.string(),
						from_country_code: z.string().nullish(),
						to_country_code: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						total_parcels: z.int().nullish(),
						transit_time_hours: z.number().nullish(),
						transit_time_days: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/analytics/transit-times/carriers`,
			query: {
				carrier_code: a['carrier_code'],
				from_country_code: a['from_country_code'],
				to_country_code: a['to_country_code'],
				start_date: a['start_date'],
				end_date: a['end_date'],
			},
		}),
	),
	'analytics.shippingOptionTransitTimes': operation(
		'Retrieve shipping option transit times',
		'read',
		z.strictObject({
			shipping_option_code: z.array(z.string()),
			from_country_code: z.array(z.string()).optional(),
			to_country_code: z.array(z.string()).optional(),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		}),
		z.looseObject({
			transit_times: z.array(
				z
					.looseObject({
						shipping_option_code: z.string(),
						from_country_code: z.string().nullish(),
						to_country_code: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						total_parcels: z.int().nullish(),
						transit_time_hours: z.number().nullish(),
						transit_time_days: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/analytics/transit-times/shipping-options`,
			query: {
				shipping_option_code: a['shipping_option_code'],
				from_country_code: a['from_country_code'],
				to_country_code: a['to_country_code'],
				start_date: a['start_date'],
				end_date: a['end_date'],
			},
		}),
	),
	'brands.allBrands': operation(
		'Retrieve a list of brands',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						name: z.string().nullish(),
						domain: z.string().nullish(),
						color: z.string().nullish(),
						website: z.string().nullish(),
						screen_logo: z.string().nullish(),
						print_logo: z.string().nullish(),
						screen_thumb: z.string().nullish(),
						print_thumb: z.string().nullish(),
						notify_reply_to_email: z.string().nullish(),
						notify_bcc_email: z.string().nullish(),
						hide_powered_by: z.boolean().nullish(),
						google_analytics_id: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/brands`,
			query: { cursor: a['cursor'], page_size: a['page_size'] },
		}),
	),
	'brands.brandById': operation(
		'Retrieve a brand',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					domain: z.string().nullish(),
					color: z.string().nullish(),
					website: z.string().nullish(),
					screen_logo: z.string().nullish(),
					print_logo: z.string().nullish(),
					screen_thumb: z.string().nullish(),
					print_thumb: z.string().nullish(),
					notify_reply_to_email: z.string().nullish(),
					notify_bcc_email: z.string().nullish(),
					hide_powered_by: z.boolean().nullish(),
					google_analytics_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/brands/${encodeURIComponent(a['id'])}` }),
	),
	'compat.compatShippingOptions': operation(
		'Retrieve a list of shipping options',
		'write',
		z.strictObject({
			body: z.strictObject({ shipping_method_ids: z.array(z.int()) }),
		}),
		z.looseObject({ data: z.json() }),
		(a) => ({ path: `/compat/shipping-options`, method: 'POST', body: a.body }),
	),
	'contracts.allContracts': operation(
		'Retrieve a list of contracts',
		'read',
		z.strictObject({
			carrier_code: z.string().optional(),
			is_active: z.boolean().optional(),
			client_id: z.string().optional(),
			name: z.string().optional(),
			country_code: z.string().optional(),
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						client_id: z.string().nullish(),
						name: z.string().nullish(),
						country_code: z.string().nullish(),
						is_default_per_carrier: z.boolean().nullish(),
						state: z.string().nullish(),
						type: z.string().nullish(),
						error: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/contracts`,
			query: {
				carrier_code: a['carrier_code'],
				is_active: a['is_active'],
				client_id: a['client_id'],
				name: a['name'],
				country_code: a['country_code'],
				cursor: a['cursor'],
				page_size: a['page_size'],
			},
		}),
	),
	'contracts.allContractsSchemas': operation(
		'Retrieve a list of contract schemas',
		'read',
		z.strictObject({ carrier_code: z.string().optional() }),
		z.looseObject({
			data: z.array(
				z
					.looseObject({ carrier_code: z.string() })
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/contracts/schemas`,
			query: { carrier_code: a['carrier_code'] },
		}),
	),
	'contracts.specificContract': operation(
		'Retrieve a contract',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					client_id: z.string().nullish(),
					name: z.string().nullish(),
					country_code: z.string().nullish(),
					is_default_per_carrier: z.boolean().nullish(),
					state: z.string().nullish(),
					type: z.string().nullish(),
					error: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/contracts/${encodeURIComponent(a['id'])}` }),
	),
	'cutOffTimes.createACutOffTime': operation(
		'Create a cut-off time',
		'write',
		z.strictObject({
			body: z.strictObject({
				shipping_option_id: z.int(),
				active_from: z.string().optional(),
				active_to: z.string().optional(),
				monday: z.string().optional(),
				tuesday: z.string().optional(),
				wednesday: z.string().optional(),
				thursday: z.string().optional(),
				friday: z.string().optional(),
				saturday: z.string().optional(),
				sunday: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					shipping_option_id: z.int().nullish(),
					warehouse_id: z.int().nullish(),
					active_from: z.string().nullish(),
					active_to: z.string().nullish(),
					monday: z.string().nullish(),
					tuesday: z.string().nullish(),
					wednesday: z.string().nullish(),
					thursday: z.string().nullish(),
					friday: z.string().nullish(),
					saturday: z.string().nullish(),
					sunday: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/operational-settings/cut-off-times`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cutOffTimes.retrieveACutOffTime': operation(
		'Retrieve a cut-off time',
		'read',
		z.strictObject({ cut_off_time_id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					shipping_option_id: z.int().nullish(),
					warehouse_id: z.int().nullish(),
					active_from: z.string().nullish(),
					active_to: z.string().nullish(),
					monday: z.string().nullish(),
					tuesday: z.string().nullish(),
					wednesday: z.string().nullish(),
					thursday: z.string().nullish(),
					friday: z.string().nullish(),
					saturday: z.string().nullish(),
					sunday: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/operational-settings/cut-off-times/${encodeURIComponent(a['cut_off_time_id'])}`,
		}),
	),
	'cutOffTimes.retrieveAListOfCutOffTimes': operation(
		'Retrieve a list of cut-off times',
		'read',
		z.strictObject({
			shipping_option_id: z.int().optional(),
			is_active: z.boolean().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						shipping_option_id: z.int().nullish(),
						warehouse_id: z.int().nullish(),
						active_from: z.string().nullish(),
						active_to: z.string().nullish(),
						monday: z.string().nullish(),
						tuesday: z.string().nullish(),
						wednesday: z.string().nullish(),
						thursday: z.string().nullish(),
						friday: z.string().nullish(),
						saturday: z.string().nullish(),
						sunday: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						deleted_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/operational-settings/cut-off-times`,
			query: {
				shipping_option_id: a['shipping_option_id'],
				is_active: a['is_active'],
			},
		}),
	),
	'cutOffTimes.updateACutOffTime': operation(
		'Update a cut-off time',
		'write',
		z.strictObject({
			cut_off_time_id: segment,
			body: z.strictObject({
				active_from: z.string().optional(),
				active_to: z.string().optional(),
				monday: z.string().optional(),
				tuesday: z.string().optional(),
				wednesday: z.string().optional(),
				thursday: z.string().optional(),
				friday: z.string().optional(),
				saturday: z.string().optional(),
				sunday: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					shipping_option_id: z.int().nullish(),
					warehouse_id: z.int().nullish(),
					active_from: z.string().nullish(),
					active_to: z.string().nullish(),
					monday: z.string().nullish(),
					tuesday: z.string().nullish(),
					wednesday: z.string().nullish(),
					thursday: z.string().nullish(),
					friday: z.string().nullish(),
					saturday: z.string().nullish(),
					sunday: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/operational-settings/cut-off-times/${encodeURIComponent(a['cut_off_time_id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'dutiesAndTaxes.createADutiesAndTaxesCalculation': operation(
		'Create a duties and taxes calculation',
		'read',
		z.strictObject({
			body: z.strictObject({
				from_address: z.strictObject({
					country_code: z.string(),
					postal_code: z.string().optional(),
				}),
				to_address: z.strictObject({
					country_code: z.string(),
					postal_code: z.string().optional(),
				}),
				items: z.array(
					z.strictObject({
						description: z.string(),
						hs_code: z.string().optional(),
						quantity: z.int().optional(),
						price: z.strictObject({
							value: z.number().optional(),
							currency: z.string().optional(),
						}),
						weight: z
							.strictObject({
								value: z.string(),
								unit: z.enum(['kg', 'g', 'lbs', 'oz']),
							})
							.optional(),
						origin_country: z.string().optional(),
						sku: z.string().optional(),
					}),
				),
				shipping_cost: z
					.strictObject({
						value: z.number().optional(),
						currency: z.string().optional(),
					})
					.optional(),
				weight: z
					.strictObject({
						value: z.string(),
						unit: z.enum(['kg', 'g', 'lbs', 'oz']),
					})
					.optional(),
				currency: z.string().optional(),
				options: z
					.strictObject({
						is_gift: z.boolean().optional(),
						is_tax_registered: z.boolean().optional(),
						tax_registration_id: z.string().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({ calculated_at: z.string() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/shipping/duties-and-taxes`,
			method: 'POST',
			body: a.body,
		}),
	),
	'dynamicCheckout.deliveryOptions': operation(
		'Generate a list of delivery options',
		'read',
		z.strictObject({
			body: z.strictObject({
				total_weight: z.strictObject({
					value: z.string(),
					unit: z.enum(['kg', 'g', 'lbs', 'oz']).optional(),
				}),
				total_price: z.strictObject({ value: z.string() }),
				parcel_dimensions: z
					.strictObject({
						length: z.string().optional(),
						width: z.string().optional(),
						height: z.string().optional(),
						unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']).optional(),
					})
					.optional(),
				from_address: z.union([
					z.strictObject({
						country_code: z.string(),
						postal_code: z.string().optional(),
					}),
					z.strictObject({ sender_address_id: z.int() }),
				]),
				to_address: z.strictObject({
					country_code: z.string(),
					postal_code: z.string().optional(),
				}),
				metadata: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			configuration_id: z.string(),
			delivery_options: z
				.array(
					z
						.looseObject({
							id: z.string(),
							title: z.string().nullish(),
							internal_title: z.string().nullish(),
							description: z.string().nullish(),
							delivery_method_type: z.string().nullish(),
							cut_off_time: z.string().nullish(),
							carrier: z
								.looseObject({
									code: z.json(),
									name: z.json().nullish(),
									logo_url: z.json().nullish(),
								})
								.refine((v) => Object.keys(v).length > 0)
								.nullish(),
							sustainability_rating: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/checkout/delivery-options`,
			method: 'POST',
			body: a.body,
		}),
	),
	'events.events': operation(
		'Retrieve a list of events',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			page_size: z.int().optional(),
			resource_type: z.enum(['shipment']).optional(),
			resource_id: z.string().optional(),
			operation: z.enum(['create', 'update', 'delete']).optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						user_id: z.int(),
						actor_id: z.int().nullish(),
						organization_id: z.int().nullish(),
						resource_type: z.string().nullish(),
						operation: z.string().nullish(),
						resource_id: z.string().nullish(),
						timestamp: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/events`,
			query: {
				cursor: a['cursor'],
				page_size: a['page_size'],
				resource_type: a['resource_type'],
				resource_id: a['resource_id'],
				operation: a['operation'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'exchangeRates.exchangeRates': operation(
		'Retrieve exchange rates',
		'read',
		z.strictObject({
			from_currency: z.string(),
			to_currency: z.string(),
			date_after: z.string().optional(),
			date_before: z.string().optional(),
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						from_currency: z.string(),
						to_currency: z.string().nullish(),
						date: z.string().nullish(),
						rate: z.string().nullish(),
						reference_rate: z.string().nullish(),
						currency_conversion_fee_rate: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/exchange-rates`,
			query: {
				from_currency: a['from_currency'],
				to_currency: a['to_currency'],
				date_after: a['date_after'],
				date_before: a['date_before'],
				cursor: a['cursor'],
				page_size: a['page_size'],
			},
		}),
	),
	'integrations.listIntegrations': operation(
		'Retrieve a list of integrations',
		'read',
		z.strictObject({ sort: z.string().optional() }),
		z.looseObject({ data: z.json() }),
		(a) => ({ path: `/integrations`, query: { sort: a['sort'] } }),
	),
	'integrations.retrieveIntegration': operation(
		'Retrieve an integration',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					shop_name: z.string(),
					shop_url: z.string().nullish(),
					service_point_enabled: z.boolean().nullish(),
					webhook_active: z.boolean().nullish(),
					webhook_url: z.string().nullish(),
					feedback_type: z.string().nullish(),
					id: z.int().nullish(),
					type: z.string().nullish(),
					started_failing_at: z.string().nullish(),
					last_fetched_at: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/integrations/${encodeURIComponent(a['id'])}` }),
	),
	'integrations.retrieveIntegrationLogs': operation(
		'Retrieve exception logs for a specific integration',
		'read',
		z.strictObject({
			id: segment,
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						integration_id: z.int().nullish(),
						base_url: z.string().nullish(),
						full_url: z.string().nullish(),
						method: z.string().nullish(),
						response_code: z.int().nullish(),
						created_at: z.string().nullish(),
						exception_type: z.string().nullish(),
						exception: z.string().nullish(),
						protected: z.boolean().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/integrations/${encodeURIComponent(a['id'])}/logs`,
			query: { cursor: a['cursor'], page_size: a['page_size'] },
		}),
	),
	'integrations.retrieveIntegrationsLogs': operation(
		'Retrieve all integration exception logs',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						integration_id: z.int().nullish(),
						base_url: z.string().nullish(),
						full_url: z.string().nullish(),
						method: z.string().nullish(),
						response_code: z.int().nullish(),
						created_at: z.string().nullish(),
						exception_type: z.string().nullish(),
						exception: z.string().nullish(),
						protected: z.boolean().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/integrations/logs`,
			query: { cursor: a['cursor'], page_size: a['page_size'] },
		}),
	),
	'integrations.shopOrderStatuses': operation(
		'Retrieve shop order statuses for an integration',
		'read',
		z.strictObject({
			integration_id: z.int(),
			language: z
				.enum([
					'en-us',
					'en-gb',
					'fr-fr',
					'de-de',
					'nl-nl',
					'es-es',
					'it-it',
					'pt-pt',
					'da-dk',
					'sv-se',
				])
				.optional(),
			show_deleted: z.boolean().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						external_id: z.string(),
						status: z.string().nullish(),
						deleted_at: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/shop-order-statuses`,
			query: {
				integration_id: a['integration_id'],
				language: a['language'],
				show_deleted: a['show_deleted'],
			},
		}),
	),
	'integrations.shopOrderStatusesMapping': operation(
		'Retrieve custom status mapping for an integration',
		'read',
		z.strictObject({ integration_id: z.int() }),
		z.looseObject({
			data: z
				.looseObject({ integration_id: z.int() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/shop-order-statuses/mapping`,
			query: { integration_id: a['integration_id'] },
		}),
	),
	'invoiceItems.invoiceItem': operation(
		'Retrieve an invoice item',
		'read',
		z.strictObject({ invoice_item_id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					type: z.string().nullish(),
					subtype: z.string().nullish(),
					description: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					conversion: z.json().nullish(),
					tax: z.json().nullish(),
					tax_rate: z.string().nullish(),
					vat_code: z.string().nullish(),
					reference: z.string().nullish(),
					parcel_id: z.int().nullish(),
					brand: z.json().nullish(),
					integration: z.json().nullish(),
					pickup_id: z.int().nullish(),
					carrier_id: z.int().nullish(),
					from_country: z.string().nullish(),
					invoice_id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/invoice-items/${encodeURIComponent(a['invoice_item_id'])}`,
		}),
	),
	'invoiceItems.invoiceItems': operation(
		'Retrieve a list of invoice items',
		'read',
		z.strictObject({
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			parcel_id: z.int().optional(),
			invoice_id: z.int().optional(),
			type: z
				.enum([
					'addon',
					'addon_refund',
					'carrier_impl_fee',
					'carrier_parcel_fee',
					'claim',
					'coulance',
					'customer_impl_fee',
					'earned_credit',
					'fuel_refund',
					'fuel_surcharge',
					'import_adm_fee',
					'import_duties',
					'import_vat',
					'insurance',
					'insurance_refund',
					'invoice_check_fee',
					'invoice_check_fee_refund',
					'notification',
					'overcharge_fee',
					'parcel_cancelled',
					'parcel_fee',
					'parcel_fee_refund',
					'pickup',
					'pickup_cancelled',
					'pickup_subscription',
					'refund',
					'shipment',
					'subscription',
					'subscription_refund',
					'surcharge',
					'surcharge_refund',
					'unblock',
					'validation',
				])
				.optional(),
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						type: z.string().nullish(),
						subtype: z.string().nullish(),
						description: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						conversion: z.json().nullish(),
						tax: z.json().nullish(),
						tax_rate: z.string().nullish(),
						vat_code: z.string().nullish(),
						reference: z.string().nullish(),
						parcel_id: z.int().nullish(),
						brand: z.json().nullish(),
						integration: z.json().nullish(),
						pickup_id: z.int().nullish(),
						carrier_id: z.int().nullish(),
						from_country: z.string().nullish(),
						invoice_id: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/invoice-items`,
			query: {
				created_after: a['created_after'],
				created_before: a['created_before'],
				parcel_id: a['parcel_id'],
				invoice_id: a['invoice_id'],
				type: a['type'],
				cursor: a['cursor'],
				page_size: a['page_size'],
			},
		}),
	),
	'invoices.invoice': operation(
		'Retrieve an invoice',
		'read',
		z.strictObject({ invoice_id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					reference: z.string().nullish(),
					created_at: z.string().nullish(),
					due_date: z.string().nullish(),
					price_taxable: z.json().nullish(),
					price_non_taxable: z.json().nullish(),
					description: z.string().nullish(),
					category: z.string().nullish(),
					issuer: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/invoices/${encodeURIComponent(a['invoice_id'])}` }),
	),
	'invoices.invoices': operation(
		'Retrieve a list of invoices',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						reference: z.string().nullish(),
						created_at: z.string().nullish(),
						due_date: z.string().nullish(),
						price_taxable: z.json().nullish(),
						price_non_taxable: z.json().nullish(),
						description: z.string().nullish(),
						category: z.string().nullish(),
						issuer: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/invoices`,
			query: { cursor: a['cursor'], page_size: a['page_size'] },
		}),
	),
	'orders.listOrders': operation(
		'Retrieve a list of orders',
		'read',
		z.strictObject({
			integration: z.int().optional(),
			order_number: z.string().optional(),
			order_id: z.string().optional(),
			status: z.string().optional(),
			order_created_at: z.string().optional(),
			order_created_at_min: z.string().optional(),
			order_created_at_max: z.string().optional(),
			order_updated_at: z.string().optional(),
			order_updated_at_min: z.string().optional(),
			order_updated_at_max: z.string().optional(),
			sort: z.string().optional(),
			page_size: z.number().optional(),
			cursor: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.string(),
						order_id: z.string().nullish(),
						order_number: z.string().nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						billing_address: z.json().nullish(),
						shipping_address: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/orders`,
			query: {
				integration: a['integration'],
				order_number: a['order_number'],
				order_id: a['order_id'],
				status: a['status'],
				order_created_at: a['order_created_at'],
				order_created_at_min: a['order_created_at_min'],
				order_created_at_max: a['order_created_at_max'],
				order_updated_at: a['order_updated_at'],
				order_updated_at_min: a['order_updated_at_min'],
				order_updated_at_max: a['order_updated_at_max'],
				sort: a['sort'],
				page_size: a['page_size'],
				cursor: a['cursor'],
			},
		}),
	),
	'orders.retrieveOrder': operation(
		'Retrieve an order',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string(),
					order_id: z.string().nullish(),
					order_number: z.string().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					billing_address: z.json().nullish(),
					shipping_address: z.json().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/orders/${encodeURIComponent(a['id'])}` }),
	),
	'parcelStatuses.allParcelStatuses': operation(
		'Retrieve a list of parcel statuses',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({ code: z.string(), message: z.string().nullish() })
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/parcels/statuses` }),
	),
	'parcelTracking.getParcelByTrackingNumber': operation(
		'Retrieve tracking information for a parcel',
		'read',
		z.strictObject({
			tracking_number: segment,
			exclude_informative_events: z.boolean().optional(),
		}),
		z.looseObject({
			announced_at: z.string(),
			created_at: z.string().nullish(),
			details: z
				.looseObject({
					brand_id: z.int(),
					expected_delivery_date: z.string().nullish(),
					integration_id: z.int().nullish(),
					is_mail_box: z.boolean().nullish(),
					is_return: z.boolean().nullish(),
					is_to_service_point: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			events: z
				.array(
					z
						.looseObject({
							event_at: z.string(),
							event_type: z.string().nullish(),
							phase: z.string().nullish(),
							exception: z.string().nullish(),
							sub_status: z.string().nullish(),
							description: z.string().nullish(),
							status_type: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			from_address: z
				.looseObject({
					address_line_1: z.string(),
					address_line_2: z.string().nullish(),
					city: z.string().nullish(),
					company_name: z.string().nullish(),
					country_code: z.string().nullish(),
					email: z.string().nullish(),
					house_number: z.string().nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					po_box: z.string().nullish(),
					postal_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			parcel_items: z
				.array(
					z
						.looseObject({
							item_id: z.string(),
							description: z.string().nullish(),
							quantity: z.int().nullish(),
							weight: z.json().nullish(),
							price: z
								.looseObject({ value: z.json(), currency: z.json().nullish() })
								.refine((v) => Object.keys(v).length > 0)
								.nullish(),
							hs_code: z.string().nullish(),
							origin_country: z.string().nullish(),
							sku: z.string().nullish(),
							product_id: z.string().nullish(),
							mid_code: z.string().nullish(),
							material_content: z.string().nullish(),
							intended_use: z.string().nullish(),
							cpsc: z.json().nullish(),
							dds_reference: z.string().nullish(),
							taric_doc_code: z.string().nullish(),
							manufacturer_product_id: z.string().nullish(),
							manufacturer_product_id_std: z.string().nullish(),
							source_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			ship_with: z.json().nullish(),
			source_id: z.string().nullish(),
			to_address: z
				.looseObject({
					address_line_1: z.string(),
					address_line_2: z.string().nullish(),
					city: z.string().nullish(),
					company_name: z.string().nullish(),
					country_code: z.string().nullish(),
					email: z.string().nullish(),
					house_number: z.string().nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					po_box: z.string().nullish(),
					postal_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			tracking_numbers: z
				.array(
					z
						.looseObject({
							carrier_code: z.string(),
							tracking_identifier: z.string().nullish(),
							tracking_number: z.string().nullish(),
							tracking_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/parcels/tracking/${encodeURIComponent(a['tracking_number'])}`,
			query: { exclude_informative_events: a['exclude_informative_events'] },
		}),
	),
	'pickups.allPickups': operation(
		'Retrieve a list of pickups',
		'read',
		z.strictObject({ page_size: z.int().optional() }),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						carrier_code: z.string().nullish(),
						country: z.string().nullish(),
						tracking_number: z.string().nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
						cancelled_at: z.string().nullish(),
						contract_id: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/pickups`, query: { page_size: a['page_size'] } }),
	),
	'pickups.pickup': operation(
		'Retrieve a pickup',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({ data: z.json() }),
		(a) => ({ path: `/pickups/${encodeURIComponent(a['id'])}` }),
	),
	'reporting.createParcelsReport': operation(
		'Create a parcels report',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				fields: z.array(
					z.enum([
						'parcel_id',
						'direction',
						'carrier_code',
						'carrier_name',
						'from_address_company_name',
						'contract_id',
						'contract_type',
						'from_address_city',
						'from_address_postal_code',
						'from_address_country_code',
						'from_address_country_name',
						'to_address_city',
						'to_address_postal_code',
						'to_address_country_code',
						'to_address_country_name',
						'order_number',
						'tracking_number',
						'announced_at',
						'shipped_at',
						'first_offer_at',
						'delivered_at',
						'shipping_option_code',
						'total_cost',
						'status',
						'sub_status',
						'integration_id',
						'integration_type',
						'weight',
						'brand_id',
						'brand_name',
					]),
				),
				filters: z.strictObject({
					announced_after: z.string(),
					announced_before: z.string(),
					direction: z.enum(['incoming', 'outgoing']).optional(),
					integration_id: z.int().optional(),
					brand_id: z.int().optional(),
					shipping_option_code: z.string().optional(),
					updated_after: z.string().optional(),
					updated_before: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			id: z.string(),
			organization_id: z.int().nullish(),
			status: z.string().nullish(),
			status_message: z.string().nullish(),
			fields: z.array(z.string()).nullish(),
			filters: z
				.looseObject({
					announced_after: z.string(),
					announced_before: z.string().nullish(),
					direction: z.string().nullish(),
					integration_id: z.int().nullish(),
					brand_id: z.int().nullish(),
					shipping_option_code: z.string().nullish(),
					updated_after: z.string().nullish(),
					updated_before: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			url: z.string().nullish(),
			expires_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({ path: `/reporting/parcels`, method: 'POST', body: a.body }),
	),
	'reporting.retrieveParcelsReport': operation(
		'Retrieve a parcels report',
		'read',
		z.strictObject({ report_id: segment }),
		z.looseObject({
			id: z.string(),
			organization_id: z.int().nullish(),
			status: z.string().nullish(),
			status_message: z.string().nullish(),
			fields: z.array(z.string()).nullish(),
			filters: z
				.looseObject({
					announced_after: z.string(),
					announced_before: z.string().nullish(),
					direction: z.string().nullish(),
					integration_id: z.int().nullish(),
					brand_id: z.int().nullish(),
					shipping_option_code: z.string().nullish(),
					updated_after: z.string().nullish(),
					updated_before: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			url: z.string().nullish(),
			expires_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/reporting/parcels/${encodeURIComponent(a['report_id'])}`,
		}),
	),
	'returns.returnsGetDetails': operation(
		'Retrieve a return',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			from_address: z.json().nullish(),
			to_address: z.json().nullish(),
			shipping_product: z
				.looseObject({ code: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			shipping_option: z
				.looseObject({ code: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			dimensions: z
				.looseObject({
					length: z.number(),
					width: z.number().nullish(),
					height: z.number().nullish(),
					unit: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			weight: z
				.looseObject({ value: z.number(), unit: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			collo_count: z.int().nullish(),
			parcel_items: z
				.array(
					z
						.looseObject({
							item_id: z.string(),
							description: z.string().nullish(),
							quantity: z.int().nullish(),
							hs_code: z.string().nullish(),
							origin_country: z.string().nullish(),
							sku: z.string().nullish(),
							product_id: z.string().nullish(),
							return_reason_id: z.string().nullish(),
							return_message: z.string().nullish(),
							mid_code: z.string().nullish(),
							material_content: z.string().nullish(),
							intended_use: z.string().nullish(),
							dds_reference: z.string().nullish(),
							taric_doc_code: z.string().nullish(),
							manufacturer_product_id: z.string().nullish(),
							manufacturer_product_id_std: z.string().nullish(),
							cpsc: z.json().nullish(),
							variant_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			send_tracking_emails: z.boolean().nullish(),
			brand_id: z.int().nullish(),
			label_url: z.string().nullish(),
			label: z
				.looseObject({ label_printer: z.string() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			label_cost: z
				.looseObject({ value: z.number(), currency: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			converted_label_cost: z
				.looseObject({
					value: z.string(),
					currency: z.string().nullish(),
					rate: z.string().nullish(),
					rate_date: z.string().nullish(),
					reference_rate: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			insurance: z.boolean().nullish(),
			tracking_number: z.string(),
			tracking_numbers: z
				.array(
					z
						.looseObject({ tracking_number: z.string() })
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			tracking_url: z.string().nullish(),
			is_cancellable: z.boolean().nullish(),
			status_history: z
				.array(
					z
						.looseObject({
							carrier_update_timestamp: z.string(),
							parcel_status_history_id: z.string().nullish(),
							parent_status: z.string().nullish(),
							carrier_code: z.string().nullish(),
							carrier_message: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			created_at: z.string().nullish(),
			delivered_at: z.number().nullish(),
			delivered_at_iso: z.string().nullish(),
			reason: z
				.looseObject({ id: z.int(), description: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			refund: z
				.looseObject({ refund_type: z.string(), message: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			return_fee: z
				.looseObject({ value: z.number(), currency: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			order_number: z.string().nullish(),
			contract: z.int().nullish(),
			customs_invoice_nr: z.string().nullish(),
			customs_shipment_type: z.int().nullish(),
			delivery_option: z.string().nullish(),
			images: z
				.array(
					z
						.looseObject({
							product_id: z.string(),
							uploaded_image: z.string().nullish(),
							thumbnail_image: z.string().nullish(),
							description: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			status: z.string().nullish(),
			customs_information: z
				.looseObject({
					invoice_number: z.string(),
					export_reason: z.string().nullish(),
					export_type: z.string().nullish(),
					invoice_date: z.string().nullish(),
					discount_granted: z.json().nullish(),
					freight_costs: z.json().nullish(),
					insurance_costs: z.json().nullish(),
					other_costs: z.json().nullish(),
					general_notes: z.string().nullish(),
					mrn: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			errors: z
				.array(
					z
						.looseObject({
							id: z.string(),
							status: z.string().nullish(),
							code: z.string().nullish(),
							title: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({ path: `/returns/${encodeURIComponent(a['id'])}` }),
	),
	'returns.returnsGetReturns': operation(
		'Retrieve a list of returns',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			from_date: z.string(),
			to_date: z.string(),
			parent_parcel_status: z
				.enum([
					'ready-to-send',
					'announced',
					'to-sorting',
					'delayed',
					'sorted',
					'unsorted',
					'sorting',
					'delivery-failed',
					'delivery-forced',
					'delivered',
					'awaiting-customer-pickup',
					'announced-uncollected',
					'collect-error',
					'unsorted2',
					'undeliverable',
					'shipment-on-route',
					'driver-on-route',
					'picked-up-by-driver',
					'collected-by-customer',
					'no-label',
					'announcing',
					'cancelling-upstream',
					'cancelling',
					'cancelled',
					'cancelled-upstream',
					'unknown',
					'announcement-failed',
					'at-customs',
					'at-sorting-centre',
					'refused-by-recipient',
					'returned-to-sender',
					'delivery-method-changed',
					'delivery-date-changed',
					'delivery-address-changed',
					'exception',
					'address-invalid',
				])
				.optional(),
			page_size: z.number().optional(),
		}),
		z.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			data: z.array(
				z
					.looseObject({
						collo_count: z.int(),
						send_tracking_emails: z.boolean().nullish(),
						brand_id: z.int().nullish(),
						label_url: z.string().nullish(),
						insurance: z.boolean().nullish(),
						tracking_number: z.string().nullish(),
						tracking_url: z.string().nullish(),
						is_cancellable: z.boolean().nullish(),
						created_at: z.string().nullish(),
						delivered_at: z.number().nullish(),
						delivered_at_iso: z.string().nullish(),
						order_number: z.string().nullish(),
						contract: z.int().nullish(),
						customs_invoice_nr: z.string().nullish(),
						customs_shipment_type: z.int().nullish(),
						delivery_option: z.string().nullish(),
						status: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/returns`,
			query: {
				cursor: a['cursor'],
				from_date: a['from_date'],
				to_date: a['to_date'],
				parent_parcel_status: a['parent_parcel_status'],
				page_size: a['page_size'],
			},
		}),
	),
	'returns.returnsValidate': operation(
		'Validate a return',
		'read',
		z.strictObject({
			body: z.strictObject({
				from_address: z.strictObject({
					name: z.string().optional(),
					company_name: z.string().optional(),
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
					email: z.string().optional(),
					phone_number: z.string().optional(),
				}),
				to_address: z.strictObject({
					name: z.string().optional(),
					company_name: z.string().optional(),
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
					email: z.string().optional(),
					phone_number: z.string().optional(),
				}),
				from_service_point: z.int().optional(),
				ship_with: z.strictObject({
					type: z
						.enum(['shipping_option_code', 'shipping_product_code'])
						.optional(),
					shipping_option_code: z.string().optional(),
					shipping_product_code: z.string().optional(),
					functionalities: z
						.strictObject({
							age_check: z.int().optional(),
							b2b: z.boolean().optional(),
							b2c: z.boolean().optional(),
							boxable: z.boolean().optional(),
							bulky_goods: z.boolean().optional(),
							carrier_billing_type: z.string().optional(),
							cash_on_delivery: z.int().optional(),
							dangerous_goods: z.boolean().optional(),
							delivery_attempts: z.int().optional(),
							delivery_before: z.string().optional(),
							delivery_deadline: z.string().optional(),
							direct_contract_only: z.boolean().optional(),
							eco_delivery: z.boolean().optional(),
							first_mile: z.string().optional(),
							flex_delivery: z.boolean().optional(),
							form_factor: z.string().optional(),
							fragile_goods: z.boolean().optional(),
							fresh_goods: z.boolean().optional(),
							harmonized_label: z.boolean().optional(),
							id_check: z.boolean().optional(),
							incoterm: z.string().optional(),
							insurance: z.int().optional(),
							last_mile: z
								.enum([
									'home_delivery',
									'service_point',
									'mailbox',
									'locker',
									'locker_or_service_point',
								])
								.optional(),
							manually: z.boolean().optional(),
							multicollo: z.boolean().optional(),
							neighbor_delivery: z.boolean().optional(),
							non_conveyable: z.boolean().optional(),
							personalized_delivery: z.boolean().optional(),
							premium: z.boolean().optional(),
							priority: z.string().optional(),
							registered_delivery: z.boolean().optional(),
							returns: z.boolean().optional(),
							segment: z.string().optional(),
							service_area: z.string().optional(),
							signature: z.boolean().optional(),
							size: z.string().optional(),
							sorted: z.boolean().optional(),
							surcharge: z.boolean().optional(),
							tracked: z.boolean().optional(),
							tyres: z.boolean().optional(),
							weekend_delivery: z.string().optional(),
							ers: z.boolean().optional(),
							pick_up: z.boolean().optional(),
							labelless: z.boolean().optional(),
						})
						.optional(),
					contract: z.int().optional(),
				}),
				dimensions: z
					.strictObject({
						length: z.number(),
						width: z.number(),
						height: z.number(),
						unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
					})
					.optional(),
				weight: z.strictObject({
					value: z.number(),
					unit: z.enum(['kg', 'g', 'lbs', 'oz']),
				}),
				collo_count: z.int().optional(),
				parcel_items: z
					.array(
						z.union([
							z.strictObject({
								item_id: z.string().optional(),
								description: z.string().optional(),
								quantity: z.int().optional(),
								weight: z
									.strictObject({
										value: z.number(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
								price: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								value: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								hs_code: z.string().optional(),
								origin_country: z.string().optional(),
								sku: z.string().optional(),
								product_id: z.string().optional(),
								return_reason_id: z.string().optional(),
								return_message: z.string().optional(),
								mid_code: z.string().optional(),
								material_content: z.string().optional(),
								intended_use: z.string().optional(),
								dangerous_goods: z
									.strictObject({
										chemical_record_identifier: z.string().optional(),
										regulation_set: z.enum(['IATA', 'ADR']).optional(),
										packaging_type_quantity: z.string().optional(),
										packaging_type: z.string().optional(),
										packaging_instruction_code: z.string().optional(),
										id_number: z.string().optional(),
										class_division_number: z.string().optional(),
										quantity: z.string().optional(),
										unit_of_measurement: z
											.enum(['kg', 'g', 'l', 'ml'])
											.optional(),
										proper_shipping_name: z.string().optional(),
										commodity_regulated_level_code: z
											.enum(['LQ', 'EQ'])
											.optional(),
										transportation_mode: z
											.enum(['Highway', 'Ground', 'PAX', 'CAO'])
											.optional(),
										emergency_contact_name: z.string().optional(),
										emergency_contact_phone: z.string().optional(),
										adr_packing_group_letter: z
											.enum(['I', 'II', 'III'])
											.optional(),
										local_proper_shipping_name: z.string().optional(),
										transport_category: z.string().optional(),
										tunnel_restriction_code: z.string().optional(),
										weight_type: z.enum(['net', 'gross']).optional(),
									})
									.optional(),
								dds_reference: z.string().optional(),
								taric_doc_code: z.string().optional(),
								manufacturer_product_id: z.string().optional(),
								manufacturer_product_id_std: z.string().optional(),
								cpsc: z.string().optional(),
								properties: z.record(z.string(), z.json()).optional(),
							}),
							z.strictObject({
								item_id: z.string().optional(),
								description: z.string().optional(),
								quantity: z.int().optional(),
								weight: z
									.strictObject({
										value: z.number(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
								price: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								value: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								hs_code: z.string().optional(),
								origin_country: z.string().optional(),
								sku: z.string().optional(),
								product_id: z.string().optional(),
								return_reason_id: z.string().optional(),
								return_message: z.string().optional(),
								mid_code: z.string().optional(),
								material_content: z.string().optional(),
								intended_use: z.string().optional(),
								dangerous_goods: z
									.strictObject({
										chemical_record_identifier: z.string().optional(),
										regulation_set: z.enum(['IATA', 'ADR']).optional(),
										packaging_type_quantity: z.string().optional(),
										packaging_type: z.string().optional(),
										packaging_instruction_code: z.string().optional(),
										id_number: z.string().optional(),
										class_division_number: z.string().optional(),
										quantity: z.string().optional(),
										unit_of_measurement: z
											.enum(['kg', 'g', 'l', 'ml'])
											.optional(),
										proper_shipping_name: z.string().optional(),
										commodity_regulated_level_code: z
											.enum(['LQ', 'EQ'])
											.optional(),
										transportation_mode: z
											.enum(['Highway', 'Ground', 'PAX', 'CAO'])
											.optional(),
										emergency_contact_name: z.string().optional(),
										emergency_contact_phone: z.string().optional(),
										adr_packing_group_letter: z
											.enum(['I', 'II', 'III'])
											.optional(),
										local_proper_shipping_name: z.string().optional(),
										transport_category: z.string().optional(),
										tunnel_restriction_code: z.string().optional(),
										weight_type: z.enum(['net', 'gross']).optional(),
									})
									.optional(),
								dds_reference: z.string().optional(),
								taric_doc_code: z.string().optional(),
								manufacturer_product_id: z.string().optional(),
								manufacturer_product_id_std: z.string().optional(),
								cpsc: z.string().optional(),
								properties: z.record(z.string(), z.json()).optional(),
							}),
						]),
					)
					.optional(),
				send_tracking_emails: z.boolean().optional(),
				brand_id: z.int().optional(),
				total_insured_value: z
					.strictObject({
						value: z.number().optional(),
						currency: z.enum(['EUR', 'GBP', 'USD', 'SEK', 'DKK']).optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_value: z
					.strictObject({ value: z.number(), currency: z.string() })
					.optional(),
				external_reference: z.string().optional(),
				customs_invoice_nr: z.string().optional(),
				delivery_option: z.string().optional(),
				customs_information: z
					.strictObject({
						invoice_number: z.string(),
						export_reason: z.enum([
							'gift',
							'documents',
							'commercial_goods',
							'commercial_sample',
							'returned_goods',
							'personal_use',
						]),
						export_type: z
							.enum(['private', 'commercial_b2c', 'commercial_b2b'])
							.optional(),
						invoice_date: z.string().optional(),
						discount_granted: z.string().optional(),
						freight_costs: z.string().optional(),
						insurance_costs: z.string().optional(),
						other_costs: z.string().optional(),
						general_notes: z.string().optional(),
						additional_declaration_statements: z.array(z.string()).optional(),
						importer_of_record: z
							.strictObject({
								name: z.string(),
								company_name: z.string().optional(),
								address_line_1: z.string(),
								address_line_2: z.string().optional(),
								house_number: z.string().optional(),
								city: z.string(),
								postal_code: z.string(),
								country_code: z.string(),
								state_province_code: z.string().optional(),
								telephone: z.string().optional(),
								email: z.string().optional(),
							})
							.optional(),
						mrn: z.string().optional(),
						tax_numbers: z
							.strictObject({
								sender: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
								receiver: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
								importer_of_record: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
							})
							.optional(),
						return_data: z
							.strictObject({
								return_postal_code: z.string(),
								outbound_tracking_number: z.string(),
								outbound_shipment_date: z.string(),
								outbound_carrier_name: z.string(),
							})
							.optional(),
					})
					.optional(),
				apply_rules: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			from_address: z.json(),
			to_address: z.json().nullish(),
			ship_with: z
				.looseObject({
					type: z.string(),
					shipping_option_code: z.string().nullish(),
					shipping_product_code: z.string().nullish(),
					contract: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			dimensions: z
				.looseObject({
					height: z.number(),
					width: z.number().nullish(),
					length: z.number().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			weight: z.number().nullish(),
			collo_count: z.int().nullish(),
			parcel_items: z
				.array(
					z
						.looseObject({
							item_id: z.string(),
							description: z.string().nullish(),
							quantity: z.int().nullish(),
							hs_code: z.string().nullish(),
							origin_country: z.string().nullish(),
							sku: z.string().nullish(),
							product_id: z.string().nullish(),
							return_reason_id: z.string().nullish(),
							return_message: z.string().nullish(),
							mid_code: z.string().nullish(),
							material_content: z.string().nullish(),
							intended_use: z.string().nullish(),
							dds_reference: z.string().nullish(),
							taric_doc_code: z.string().nullish(),
							manufacturer_product_id: z.string().nullish(),
							manufacturer_product_id_std: z.string().nullish(),
							cpsc: z.json().nullish(),
							variant_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			send_tracking_emails: z.boolean().nullish(),
			brand_id: z.int().nullish(),
			total_insured_value: z
				.looseObject({ value: z.number(), currency: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			order_number: z.string().nullish(),
			total_order_value: z
				.looseObject({ value: z.number(), currency: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			external_reference: z.string().nullish(),
			customs_shipment_type: z.int().nullish(),
			delivery_option: z.string().nullish(),
		}),
		(a) => ({ path: `/returns/validate`, method: 'POST', body: a.body }),
	),
	'savedContacts.savedContact': operation(
		'Create a saved contact',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string().optional(),
				company_name: z.string().optional(),
				email: z.string().optional(),
				phone_number: z.string().optional(),
				address_line_1: z.string().optional(),
				house_number: z.string().optional(),
				address_line_2: z.string().optional(),
				postal_code: z.string().optional(),
				city: z.string().optional(),
				country_code: z.string().optional(),
				state_province_code: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					company_name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					address_line_1: z.string().nullish(),
					house_number: z.string().nullish(),
					address_line_2: z.string().nullish(),
					postal_code: z.string().nullish(),
					city: z.string().nullish(),
					country_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/addresses/saved-contacts`,
			method: 'POST',
			body: a.body,
		}),
	),
	'savedContacts.savedContactGet': operation(
		'Retrieve a saved contact',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					company_name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					address_line_1: z.string().nullish(),
					house_number: z.string().nullish(),
					address_line_2: z.string().nullish(),
					postal_code: z.string().nullish(),
					city: z.string().nullish(),
					country_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/addresses/saved-contacts/${encodeURIComponent(a['id'])}`,
		}),
	),
	'savedContacts.savedContactPatch': operation(
		'Update a saved contact',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				name: z.string().optional(),
				company_name: z.string().optional(),
				email: z.string().optional(),
				phone_number: z.string().optional(),
				address_line_1: z.string().optional(),
				house_number: z.string().optional(),
				address_line_2: z.string().optional(),
				postal_code: z.string().optional(),
				city: z.string().optional(),
				country_code: z.string().optional(),
				state_province_code: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					company_name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					address_line_1: z.string().nullish(),
					house_number: z.string().nullish(),
					address_line_2: z.string().nullish(),
					postal_code: z.string().nullish(),
					city: z.string().nullish(),
					country_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/addresses/saved-contacts/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'savedContacts.savedContacts': operation(
		'Retrieve a list of saved contacts',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			page_size: z.int().optional(),
			search: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						name: z.string().nullish(),
						company_name: z.string().nullish(),
						email: z.string().nullish(),
						phone_number: z.string().nullish(),
						address_line_1: z.string().nullish(),
						house_number: z.string().nullish(),
						address_line_2: z.string().nullish(),
						postal_code: z.string().nullish(),
						city: z.string().nullish(),
						country_code: z.string().nullish(),
						state_province_code: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/addresses/saved-contacts`,
			query: {
				cursor: a['cursor'],
				page_size: a['page_size'],
				search: a['search'],
			},
		}),
	),
	'senderAddresses.allSenderAddresses': operation(
		'Retrieve a list of sender addresses',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						name: z.string(),
						company_name: z.string().nullish(),
						address_line_1: z.string().nullish(),
						house_number: z.string().nullish(),
						address_line_2: z.string().nullish(),
						postal_code: z.string().nullish(),
						city: z.string().nullish(),
						po_box: z.string().nullish(),
						state_province_code: z.string().nullish(),
						country_code: z.string().nullish(),
						email: z.string().nullish(),
						phone_number: z.string().nullish(),
						id: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/addresses/sender-addresses`,
			query: { cursor: a['cursor'], page_size: a['page_size'] },
		}),
	),
	'senderAddresses.senderAddressById': operation(
		'Retrieve a sender address',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					name: z.string(),
					company_name: z.string().nullish(),
					address_line_1: z.string().nullish(),
					house_number: z.string().nullish(),
					address_line_2: z.string().nullish(),
					postal_code: z.string().nullish(),
					city: z.string().nullish(),
					po_box: z.string().nullish(),
					state_province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					id: z.int().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/addresses/sender-addresses/${encodeURIComponent(a['id'])}`,
		}),
	),
	'servicePoints.checkAvailability': operation(
		'Check availability of a service point',
		'read',
		z.strictObject({ service_point_id: segment }),
		z.looseObject({
			data: z
				.looseObject({ is_available: z.boolean() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/service-points/${encodeURIComponent(a['service_point_id'])}/check-availability`,
			method: 'POST',
		}),
	),
	'servicePoints.listServicePoints': operation(
		'Retrieve a list of service points',
		'read',
		z.strictObject({
			country_code: z.string(),
			carrier_code: z.array(z.string()).optional(),
			use_integration_carriers: z.boolean().optional(),
			address: z.string().optional(),
			address_street: z.string().optional(),
			address_house_number: z.string().optional(),
			address_postal_code: z.string().optional(),
			address_city: z.string().optional(),
			latitude: z.number().optional(),
			longitude: z.number().optional(),
			ne_latitude: z.number().optional(),
			ne_longitude: z.number().optional(),
			sw_latitude: z.number().optional(),
			sw_longitude: z.number().optional(),
			radius: z.int().optional(),
			carrier_service_point_id: z.array(z.string()).optional(),
			carrier_shop_type: z.string().optional(),
			general_shop_type: z
				.array(
					z.enum(['servicepoint', 'locker', 'post_office', 'carrier_depot']),
				)
				.optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			data: z
				.looseObject({ geocoding: z.json() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/service-points`,
			query: {
				country_code: a['country_code'],
				carrier_code: a['carrier_code'],
				use_integration_carriers: a['use_integration_carriers'],
				address: a['address'],
				address_street: a['address_street'],
				address_house_number: a['address_house_number'],
				address_postal_code: a['address_postal_code'],
				address_city: a['address_city'],
				latitude: a['latitude'],
				longitude: a['longitude'],
				ne_latitude: a['ne_latitude'],
				ne_longitude: a['ne_longitude'],
				sw_latitude: a['sw_latitude'],
				sw_longitude: a['sw_longitude'],
				radius: a['radius'],
				carrier_service_point_id: a['carrier_service_point_id'],
				carrier_shop_type: a['carrier_shop_type'],
				general_shop_type: a['general_shop_type'],
				limit: a['limit'],
			},
		}),
	),
	'servicePoints.servicePoint': operation(
		'Retrieve a service point',
		'read',
		z.strictObject({ service_point_id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					name: z.string().nullish(),
					carrier_service_point_id: z.string().nullish(),
					carrier_shop_type: z.string().nullish(),
					general_shop_type: z.string().nullish(),
					is_open_tomorrow: z.boolean().nullish(),
					next_open_at: z.string().nullish(),
					is_expired: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/service-points/${encodeURIComponent(a['service_point_id'])}`,
		}),
	),
	'shipments.allShipments': operation(
		'Retrieve shipments',
		'read',
		z.strictObject({
			parcel_status: z.union([z.string(), z.int()]).optional(),
			tracking_number: z.string().optional(),
			external_reference_id: z.string().optional(),
			order_number: z.string().optional(),
			integration_id: z.string().optional(),
			updated_before: z.string().optional(),
			updated_after: z.string().optional(),
			announced_before: z.string().optional(),
			announced_after: z.string().optional(),
			ids: z.string().optional(),
			shipment_uuids: z.string().optional(),
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						brand_id: z.int(),
						order_number: z.string().nullish(),
						total_order_price: z.json().nullish(),
						reference: z.string().nullish(),
						external_reference_id: z.string().nullish(),
						customs_information: z
							.looseObject({})
							.refine((v) => Object.keys(v).length > 0)
							.nullish(),
						id: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/shipments`,
			query: {
				parcel_status: a['parcel_status'],
				tracking_number: a['tracking_number'],
				external_reference_id: a['external_reference_id'],
				order_number: a['order_number'],
				integration_id: a['integration_id'],
				updated_before: a['updated_before'],
				updated_after: a['updated_after'],
				announced_before: a['announced_before'],
				announced_after: a['announced_after'],
				ids: a['ids'],
				shipment_uuids: a['shipment_uuids'],
				cursor: a['cursor'],
				page_size: a['page_size'],
			},
		}),
	),
	'shipments.returnPortalUrl': operation(
		'Retrieve a return portal URL',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({ url: z.string() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/return-portal-url`,
		}),
	),
	'shipments.shipmentById': operation(
		'Retrieve a shipment',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({
					brand_id: z.int(),
					order_number: z.string().nullish(),
					total_order_price: z.json().nullish(),
					reference: z.string().nullish(),
					external_reference_id: z.string().nullish(),
					customs_information: z
						.looseObject({})
						.refine((v) => Object.keys(v).length > 0)
						.nullish(),
					id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/shipments/${encodeURIComponent(a['id'])}` }),
	),
	'shipments.validateAddress': operation(
		'Validate an address',
		'read',
		z.strictObject({
			body: z.strictObject({
				address: z.strictObject({
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
				}),
				carrier_code: z.string(),
				validation_methods: z.array(z.enum(['here'])).optional(),
			}),
		}),
		z.looseObject({
			input_address_is_valid: z.json().nullish(),
			results: z.array(
				z
					.looseObject({
						address: z.json(),
						validation_method: z.json().nullish(),
						recommended: z.boolean().nullish(),
						analysis: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/addresses/validate`, method: 'POST', body: a.body }),
	),
	'shippingDefaults.retrieveYourShippingDefaults': operation(
		'Retrieve your shipping defaults',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z
				.looseObject({ ship_with: z.json(), insurance: z.json().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/shipping-defaults` }),
	),
	'shippingDefaults.updateYourShippingDefaults': operation(
		'Update your shipping defaults',
		'write',
		z.strictObject({
			body: z.strictObject({
				weight: z
					.strictObject({
						value: z.string(),
						unit: z.enum(['kg', 'g', 'lbs', 'oz']),
					})
					.optional(),
				ship_with: z
					.union([
						z.strictObject({
							type: z.string(),
							properties: z.strictObject({ shipping_method_id: z.int() }),
						}),
						z.string(),
					])
					.optional(),
				insurance: z
					.union([
						z.strictObject({
							type: z.string(),
							properties: z.strictObject({ percentage: z.int() }),
						}),
						z.strictObject({
							type: z.string(),
							properties: z.strictObject({ value: z.int() }),
						}),
						z.string(),
					])
					.optional(),
				customs_options: z
					.strictObject({
						export_reason: z
							.union([
								z.enum([
									'gift',
									'documents',
									'commercial_goods',
									'commercial_sample',
									'returned_goods',
									'personal_use',
								]),
								z.string(),
							])
							.optional(),
						use_order_number_as_invoice_number: z.boolean().optional(),
					})
					.optional(),
				label_options: z
					.strictObject({
						label_notes: z
							.array(z.enum(['order_reference', 'shop_note', 'skus']))
							.optional(),
						show_qr_code_letter: z.boolean().optional(),
						show_port_letter: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({ ship_with: z.json(), insurance: z.json().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/shipping-defaults`, method: 'PATCH', body: a.body }),
	),
	'shippingOptions.shippingOptions': operation(
		'Return a list of available shipping options',
		'read',
		z.strictObject({
			body: z.strictObject({
				from_address: z
					.union([
						z.strictObject({
							country_code: z.string(),
							postal_code: z.string().optional(),
							address_line_1: z.string().optional(),
							city: z.string().optional(),
							state_province_code: z.string().optional(),
						}),
						z.string(),
					])
					.optional(),
				to_address: z
					.union([
						z.strictObject({
							country_code: z.string(),
							postal_code: z.string().optional(),
							address_line_1: z.string().optional(),
							city: z.string().optional(),
							state_province_code: z.string().optional(),
						}),
						z.string(),
					])
					.optional(),
				from_country_code: z.string().optional(),
				to_country_code: z.string().optional(),
				from_postal_code: z.string().optional(),
				to_postal_code: z.string().optional(),
				to_service_point_id: z.int().optional(),
				to_service_point: z.record(z.string(), z.json()).optional(),
				parcels: z
					.array(
						z.strictObject({
							dimensions: z
								.strictObject({
									length: z.string(),
									width: z.string(),
									height: z.string(),
									unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
								})
								.optional(),
							weight: z
								.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								})
								.optional(),
							additional_insured_price: z.number().optional(),
							total_insured_price: z.number().optional(),
						}),
					)
					.optional(),
				functionalities: z
					.union([
						z.strictObject({
							age_check: z.int().optional(),
							b2b: z.boolean().optional(),
							b2c: z.boolean().optional(),
							boxable: z.boolean().optional(),
							bulky_goods: z.boolean().optional(),
							carrier_billing_type: z.string().optional(),
							cash_on_delivery: z.int().optional(),
							dangerous_goods: z.boolean().optional(),
							delivery_attempts: z.int().optional(),
							delivery_before: z.string().optional(),
							delivery_deadline: z.string().optional(),
							direct_contract_only: z.boolean().optional(),
							eco_delivery: z.boolean().optional(),
							first_mile: z.string().optional(),
							flex_delivery: z.boolean().optional(),
							form_factor: z.string().optional(),
							fragile_goods: z.boolean().optional(),
							fresh_goods: z.boolean().optional(),
							harmonized_label: z.boolean().optional(),
							id_check: z.boolean().optional(),
							incoterm: z.string().optional(),
							insurance: z.int().optional(),
							last_mile: z
								.enum([
									'home_delivery',
									'service_point',
									'mailbox',
									'locker',
									'locker_or_service_point',
								])
								.optional(),
							manually: z.boolean().optional(),
							multicollo: z.boolean().optional(),
							neighbor_delivery: z.boolean().optional(),
							non_conveyable: z.boolean().optional(),
							personalized_delivery: z.boolean().optional(),
							premium: z.boolean().optional(),
							priority: z.string().optional(),
							registered_delivery: z.boolean().optional(),
							returns: z.boolean().optional(),
							segment: z.string().optional(),
							service_area: z.string().optional(),
							signature: z.boolean().optional(),
							size: z.string().optional(),
							sorted: z.boolean().optional(),
							surcharge: z.boolean().optional(),
							tracked: z.boolean().optional(),
							tyres: z.boolean().optional(),
							weekend_delivery: z.string().optional(),
							ers: z.boolean().optional(),
							pick_up: z.boolean().optional(),
							labelless: z.boolean().optional(),
						}),
						z.string(),
					])
					.optional(),
				carrier_code: z.string().optional(),
				contract_id: z.int().optional(),
				shipping_product_code: z.string().optional(),
				shipping_option_code: z.string().optional(),
				lead_time: z
					.strictObject({
						gt: z.number().optional(),
						gte: z.number().optional(),
						eq: z.number().optional(),
						lt: z.number().optional(),
						lte: z.number().optional(),
					})
					.optional(),
				calculate_quotes: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						code: z.string(),
						name: z.string().nullish(),
						charging_type: z.string().nullish(),
						quote_source: z.string().nullish(),
						quote_error: z.json().nullish(),
						usage_counter: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			message: z.string().nullish(),
		}),
		(a) => ({ path: `/shipping-options`, method: 'POST', body: a.body }),
	),
	'shippingRules.action': operation(
		'Retrieve an action',
		'read',
		z.strictObject({ identifier: segment }),
		z.looseObject({
			identifier: z.string(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			help_text: z.string().nullish(),
			trigger_update: z.boolean().nullish(),
			possibilities: z.array(z.array(z.string())).nullish(),
		}),
		(a) => ({
			path: `/shipping-rules/actions/${encodeURIComponent(a['identifier'])}`,
		}),
	),
	'shippingRules.condition': operation(
		'Retrieve a condition property',
		'read',
		z.strictObject({ identifier: segment }),
		z.looseObject({
			identifier: z.string(),
			name: z.string().nullish(),
			operators: z
				.array(
					z
						.looseObject({
							identifier: z.string(),
							name: z.string().nullish(),
							multiple: z.boolean().nullish(),
							unary: z.boolean().nullish(),
							help_text: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			type: z.string().nullish(),
			help_text: z.string().nullish(),
			multiple: z.boolean().nullish(),
			delimiter: z.string().nullish(),
			trigger_update: z.boolean().nullish(),
			possibilities: z.array(z.array(z.string())).nullish(),
		}),
		(a) => ({
			path: `/shipping-rules/conditions/${encodeURIComponent(a['identifier'])}`,
		}),
	),
	'shippingRules.retrieveAListOfAvailableActions': operation(
		'Retrieve a list of available actions',
		'read',
		z.strictObject({}),
		z.looseObject({
			actions: z.array(
				z
					.looseObject({
						identifier: z.string(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						help_text: z.string().nullish(),
						trigger_update: z.boolean().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/shipping-rules/actions` }),
	),
	'shippingRules.retrieveAListOfAvailableConditions': operation(
		'Retrieve a list of available conditions',
		'read',
		z.strictObject({}),
		z.looseObject({
			properties: z.array(
				z
					.looseObject({
						identifier: z.string(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						help_text: z.string().nullish(),
						multiple: z.boolean().nullish(),
						delimiter: z.string().nullish(),
						trigger_update: z.boolean().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			operators: z
				.array(
					z
						.looseObject({
							identifier: z.string(),
							name: z.string().nullish(),
							multiple: z.boolean().nullish(),
							unary: z.boolean().nullish(),
							help_text: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({ path: `/shipping-rules/conditions` }),
	),
	'shippingRules.retrieveAListOfAvailableOperators': operation(
		'Retrieve a list of available operators',
		'read',
		z.strictObject({}),
		z.looseObject({
			operators: z.array(
				z
					.looseObject({
						identifier: z.string(),
						name: z.string().nullish(),
						multiple: z.boolean().nullish(),
						unary: z.boolean().nullish(),
						help_text: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/shipping-rules/operators` }),
	),
	'shippingRules.retrieveAListOfShippingRules': operation(
		'Retrieve a list of shipping rules',
		'read',
		z.strictObject({
			active: z.boolean().optional(),
			cursor: z.string().optional(),
			page_size: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						name: z.string().nullish(),
						is_active: z.boolean().nullish(),
						is_invalid: z.boolean().nullish(),
						order: z.int().nullish(),
						updated_at: z.string().nullish(),
						criteria: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/shipping-rules/rules`,
			query: {
				active: a['active'],
				cursor: a['cursor'],
				page_size: a['page_size'],
			},
		}),
	),
	'shippingRules.rule': operation(
		'Retrieve a shipping rule',
		'read',
		z.strictObject({ rule_id: segment }),
		z.looseObject({
			id: z.int(),
			name: z.string().nullish(),
			is_active: z.boolean().nullish(),
			is_invalid: z.boolean().nullish(),
			order: z.int().nullish(),
			updated_at: z.string().nullish(),
			criteria: z.json().nullish(),
			actions: z
				.array(
					z
						.looseObject({
							identifier: z.string(),
							value: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/shipping-rules/rules/${encodeURIComponent(a['rule_id'])}`,
		}),
	),
	'support.carrierSupportContactsGet': operation(
		'Retrieve carrier support contacts',
		'read',
		z.strictObject({}),
		z.looseObject({
			id: z.int(),
			carrier_code: z.string().nullish(),
			email: z.string().nullish(),
			language: z.string().nullish(),
		}),
		(a) => ({ path: `/dsf/carrier-support-contacts` }),
	),
	'support.requestedData': operation(
		'Retrieve requested data for open tickets',
		'read',
		z.strictObject({ page: z.int().optional(), size: z.int().optional() }),
		z.looseObject({
			total: z.int().nullish(),
			page: z.int().nullish(),
			pages: z.int().nullish(),
			size: z.int().nullish(),
			items: z.array(
				z
					.looseObject({
						created_at: z.string(),
						request_id: z.int().nullish(),
						title: z.string().nullish(),
						tracking_number: z.string().nullish(),
						order_number: z.string().nullish(),
						data_type: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/dsf/tickets/requested-data`,
			query: { page: a['page'], size: a['size'] },
		}),
	),
	'support.tickets': operation(
		'Retrieve support tickets',
		'read',
		z.strictObject({
			page: z.int().optional(),
			size: z.int().optional(),
			status: z
				.enum([
					'action_required',
					'carrier_reminder_sent',
					'carrier_update_received',
					'claim_paid',
					'closed',
					'communicated_to_carrier',
					'customer_documents_requested',
					'customer_reminder_sent',
					'delayed',
					'delivered_scan_received',
					'delivery_confirmation_rejected',
					'delivery_confirmation_requested',
					'documents_forwarded_to_carrier',
					'escalated',
					'escalated_ava',
					'hold',
					'manually_solved',
					'new_scan_received',
					'pending',
					'processing',
					'smart_refund_available',
					'smart_refund_update',
					'solved',
					'solved_by_automation',
					'unknown',
					'waiting_for_carrier',
					'waiting_for_customer',
					'waiting_for_scan',
				])
				.optional(),
			parcel_id: z.int().optional(),
			carrier: z.string().optional(),
			tracking_number: z.string().optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
		}),
		z.looseObject({
			total: z.int().nullish(),
			page: z.int().nullish(),
			pages: z.int().nullish(),
			size: z.int().nullish(),
			items: z.array(
				z
					.looseObject({
						id: z.int(),
						status: z.string().nullish(),
						stage: z.string().nullish(),
						type: z.string().nullish(),
						parcel_id: z.int().nullish(),
						carrier: z.string().nullish(),
						tracking_number: z.string().nullish(),
						order_number: z.string().nullish(),
						brand_id: z.int().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						resolution: z.json().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/dsf/tickets`,
			query: {
				page: a['page'],
				size: a['size'],
				status: a['status'],
				parcel_id: a['parcel_id'],
				carrier: a['carrier'],
				tracking_number: a['tracking_number'],
				created_after: a['created_after'],
				created_before: a['created_before'],
			},
		}),
	),
	'support.ticketsId': operation(
		'Retrieve a support ticket',
		'read',
		z.strictObject({ ticket_id: segment }),
		z.looseObject({
			id: z.int(),
			status: z.string().nullish(),
			stage: z.string().nullish(),
			type: z.string().nullish(),
			parcel_id: z.int().nullish(),
			carrier: z.string().nullish(),
			tracking_number: z.string().nullish(),
			order_number: z.string().nullish(),
			brand_id: z.int().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			requested_actions: z
				.array(
					z
						.looseObject({
							id: z.int(),
							data_type: z.string().nullish(),
							created_at: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			resolution: z.json().nullish(),
		}),
		(a) => ({ path: `/dsf/tickets/${encodeURIComponent(a['ticket_id'])}` }),
	),
	'user.userAuthMetadata': operation(
		'Retrieve metadata associated with the authentication method',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z
				.looseObject({ user_id: z.int(), integration_id: z.int().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/user/auth/metadata` }),
	),
	'carriersDp.dpCarrierFinalizeOrder': operation(
		'Finalize a Deutsche Post order',
		'destructive',
		z.strictObject({
			body: z.strictObject({ copy_count: z.int().optional() }),
		}),
		z.looseObject({
			data: z
				.looseObject({
					copy_count: z.int(),
					awb_document_url: z.string().nullish(),
					next_order_id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/carriers/dp/finalize-order`,
			method: 'POST',
			body: a.body,
		}),
	),
	'contracts.contract': operation(
		'Update a contract',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				is_active: z.boolean().optional(),
				is_default_per_carrier: z.boolean().optional(),
				contract_data: z.record(z.string(), z.json()).optional(),
				name: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					client_id: z.string().nullish(),
					name: z.string().nullish(),
					country_code: z.string().nullish(),
					is_default_per_carrier: z.boolean().nullish(),
					state: z.string().nullish(),
					type: z.string().nullish(),
					error: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/contracts/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'contracts.contractDelete': operation(
		'Delete a contract',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/contracts/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'contracts.createContract': operation(
		'Create a contract for a carrier',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				is_active: z.boolean().optional(),
				is_default_per_carrier: z.boolean().optional(),
				contract_data: z.record(z.string(), z.json()).optional(),
				carrier_code: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					client_id: z.string().nullish(),
					name: z.string().nullish(),
					country_code: z.string().nullish(),
					is_default_per_carrier: z.boolean().nullish(),
					state: z.string().nullish(),
					type: z.string().nullish(),
					error: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/contracts`, method: 'POST', body: a.body }),
	),
	'integrations.createIntegrationLogs': operation(
		'Create integration exception logs',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				base_url: z.string(),
				full_url: z.string().optional(),
				method: z.string().optional(),
				response_code: z.int().optional(),
				response: z
					.strictObject({
						headers: z.record(z.string(), z.json()).optional(),
						body: z.string().optional(),
					})
					.optional(),
				request: z
					.strictObject({
						headers: z.record(z.string(), z.json()).optional(),
						payload: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				created_at: z.string().optional(),
				exception_type: z.string().optional(),
				exception: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					integration_id: z.int().nullish(),
					base_url: z.string().nullish(),
					full_url: z.string().nullish(),
					method: z.string().nullish(),
					response_code: z.int().nullish(),
					created_at: z.string().nullish(),
					exception_type: z.string().nullish(),
					exception: z.string().nullish(),
					protected: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/integrations/${encodeURIComponent(a['id'])}/logs`,
			method: 'POST',
			body: a.body,
		}),
	),
	'integrations.deleteIntegration': operation(
		'Delete an integration',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/integrations/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'integrations.updateIntegration': operation(
		'Update certain parts of an integration',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				shop_name: z.string().optional(),
				shop_url: z.url().optional(),
				service_point_enabled: z.boolean().optional(),
				service_point_carriers: z.array(z.string()).optional(),
				webhook_active: z.boolean().optional(),
				webhook_url: z.url().optional(),
				feedback_type: z.enum(['eager', 'delayed', 'none']).optional(),
			}),
		}),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/integrations/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
			empty: 204,
		}),
	),
	'orders.createOrders': operation(
		'Create/Update orders in batch',
		'destructive',
		z.strictObject({
			body: z.array(
				z.strictObject({
					id: z.string().optional(),
					order_id: z.string().optional(),
					order_number: z.string().optional(),
					order_details: z
						.strictObject({
							integration: z.strictObject({ id: z.int() }),
							status: z.strictObject({
								code: z.string(),
								message: z.string().optional(),
							}),
							order_created_at: z.string(),
							order_updated_at: z.string().optional(),
							order_items: z.array(
								z.strictObject({
									item_id: z.string().optional(),
									product_id: z.string().optional(),
									variant_id: z.string().optional(),
									image_url: z.string().optional(),
									name: z.string(),
									description: z.string().optional(),
									quantity: z.int(),
									sku: z.string().optional(),
									hs_code: z.string().optional(),
									country_of_origin: z.string().optional(),
									properties: z.record(z.string(), z.json()).optional(),
									unit_price: z
										.strictObject({
											value: z.json().optional(),
											currency: z.json().optional(),
										})
										.optional(),
									total_price: z.strictObject({
										value: z.json().optional(),
										currency: z.json().optional(),
									}),
									measurement: z
										.strictObject({
											dimension: z.json().optional(),
											weight: z.json().optional(),
											volume: z.json().optional(),
										})
										.optional(),
									ean: z.string().optional(),
									delivery_dates: z
										.strictObject({
											handover_at: z.json().optional(),
											deliver_at: z.json().optional(),
										})
										.optional(),
									mid_code: z.string().optional(),
									material_content: z.string().optional(),
									intended_use: z.string().optional(),
									manufacturer_product_id: z.string().optional(),
									manufacturer_product_id_std: z.string().optional(),
									dangerous_goods: z
										.strictObject({
											chemical_record_identifier: z.json().optional(),
											regulation_set: z.json().optional(),
											packaging_type_quantity: z.json().optional(),
											packaging_type: z.json().optional(),
											packaging_instruction_code: z.json().optional(),
											id_number: z.json().optional(),
											class_division_number: z.json().optional(),
											quantity: z.json().optional(),
											unit_of_measurement: z.json().optional(),
											proper_shipping_name: z.json().optional(),
											commodity_regulated_level_code: z.json().optional(),
											transportation_mode: z.json().optional(),
											emergency_contact_name: z.json().optional(),
											emergency_contact_phone: z.json().optional(),
											adr_packing_group_letter: z.json().optional(),
											local_proper_shipping_name: z.json().optional(),
											transport_category: z.json().optional(),
											tunnel_restriction_code: z.json().optional(),
											weight_type: z.json().optional(),
										})
										.optional(),
									dds_reference: z.string().optional(),
									taric_code: z.string().optional(),
									cpsc: z.string().optional(),
								}),
							),
							notes: z.string().optional(),
							tags: z.array(z.string()).optional(),
						})
						.optional(),
					payment_details: z
						.strictObject({
							is_cash_on_delivery: z.boolean().optional(),
							total_price: z.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							}),
							subtotal_price: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							estimated_shipping_price: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							estimated_tax_price: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							status: z.strictObject({
								code: z.string(),
								message: z.string().optional(),
							}),
							invoice_date: z.string().optional(),
							discount_granted: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							insurance_costs: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							freight_costs: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							other_costs: z
								.strictObject({
									value: z.number().optional(),
									currency: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					customs_details: z
						.strictObject({
							commercial_invoice_number: z.string().optional(),
							shipment_type: z
								.enum([
									'gift',
									'documents',
									'commercial_goods',
									'commercial_sample',
									'returned_goods',
									'personal_use',
								])
								.optional(),
							export_type: z
								.enum(['private', 'commercial_b2c', 'commercial_b2b'])
								.optional(),
							tax_numbers: z
								.strictObject({
									sender: z
										.array(
											z.strictObject({
												name: z.json().optional(),
												country_code: z.json().optional(),
												value: z.json().optional(),
											}),
										)
										.optional(),
									receiver: z
										.array(
											z.strictObject({
												name: z.json().optional(),
												country_code: z.json().optional(),
												value: z.json().optional(),
											}),
										)
										.optional(),
									importer_of_record: z
										.array(
											z.strictObject({
												name: z.json().optional(),
												country_code: z.json().optional(),
												value: z.json().optional(),
											}),
										)
										.optional(),
								})
								.optional(),
						})
						.optional(),
					customer_details: z
						.strictObject({
							name: z.string(),
							phone_number: z.string().optional(),
							email: z.string().optional(),
						})
						.optional(),
					billing_address: z
						.strictObject({
							name: z.string().optional(),
							company_name: z.string().optional(),
							address_line_1: z.string().optional(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string().optional(),
							city: z.string().optional(),
							po_box: z.string().optional(),
							state_province_code: z.string().optional(),
							country_code: z.string().optional(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
					shipping_address: z
						.strictObject({
							name: z.string().optional(),
							company_name: z.string().optional(),
							address_line_1: z.string().optional(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string().optional(),
							city: z.string().optional(),
							po_box: z.string().optional(),
							state_province_code: z.string().optional(),
							country_code: z.string().optional(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
					shipping_details: z
						.strictObject({
							is_local_pickup: z.boolean().optional(),
							delivery_indicator: z.string().optional(),
							measurement: z
								.strictObject({
									dimension: z
										.strictObject({
											length: z.number(),
											width: z.number(),
											height: z.number(),
											unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
										})
										.optional(),
									weight: z
										.strictObject({
											value: z.number(),
											unit: z.enum(['kg', 'g', 'lbs', 'oz']),
										})
										.optional(),
									volume: z
										.strictObject({
											value: z.int(),
											unit: z.enum(['m3', 'cm3', 'l', 'ml', 'gal']),
										})
										.optional(),
								})
								.optional(),
							ship_with: z
								.strictObject({
									type: z.enum(['shipping_option_code']),
									properties: z.strictObject({
										shipping_option_code: z.string(),
										contract_id: z.int().optional(),
									}),
								})
								.optional(),
						})
						.optional(),
					service_point_details: z
						.union([
							z.strictObject({
								id: z.string(),
								post_number: z.string().optional(),
								latitude: z.string().optional(),
								longitude: z.string().optional(),
								type: z.string().optional(),
								extra_data: z.record(z.string(), z.json()).optional(),
							}),
							z.strictObject({
								carrier_service_point_id: z.string(),
								post_number: z.string().optional(),
								latitude: z.string().optional(),
								longitude: z.string().optional(),
								type: z.string().optional(),
								extra_data: z.record(z.string(), z.json()).optional(),
							}),
						])
						.optional(),
				}),
			),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						id: z.int(),
						order_id: z.string().nullish(),
						order_number: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({ path: `/orders`, method: 'POST', body: a.body }),
	),
	'orders.deleteOrder': operation(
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
	'orders.partialUpdateOrder': operation(
		'Update an order',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				order_id: z.string().optional(),
				order_number: z.string().optional(),
				order_details: z
					.strictObject({
						integration: z.strictObject({ id: z.int().optional() }).optional(),
						status: z
							.strictObject({
								code: z.string().optional(),
								message: z.string().optional(),
							})
							.optional(),
						order_created_at: z.string().optional(),
						order_updated_at: z.string().optional(),
						order_items: z
							.array(
								z.strictObject({
									item_id: z.string().optional(),
									product_id: z.string().optional(),
									variant_id: z.string().optional(),
									image_url: z.string().optional(),
									name: z.string().optional(),
									description: z.string().optional(),
									quantity: z.int().optional(),
									sku: z.string().optional(),
									hs_code: z.string().optional(),
									country_of_origin: z.string().optional(),
									properties: z.record(z.string(), z.json()).optional(),
									unit_price: z
										.strictObject({
											value: z.number().optional(),
											currency: z.string().optional(),
										})
										.optional(),
									total_price: z
										.strictObject({
											value: z.number().optional(),
											currency: z.string().optional(),
										})
										.optional(),
									measurement: z
										.strictObject({
											dimension: z
												.strictObject({
													length: z.json(),
													width: z.json(),
													height: z.json(),
													unit: z.json(),
												})
												.optional(),
											weight: z
												.strictObject({ value: z.json(), unit: z.json() })
												.optional(),
											volume: z
												.strictObject({ value: z.json(), unit: z.json() })
												.optional(),
										})
										.optional(),
									ean: z.string().optional(),
									dangerous_goods: z
										.strictObject({
											chemical_record_identifier: z.string().optional(),
											regulation_set: z.enum(['IATA', 'ADR']).optional(),
											packaging_type_quantity: z.string().optional(),
											packaging_type: z.string().optional(),
											packaging_instruction_code: z.string().optional(),
											id_number: z.string().optional(),
											class_division_number: z.string().optional(),
											quantity: z.string().optional(),
											unit_of_measurement: z
												.enum(['kg', 'g', 'l', 'ml'])
												.optional(),
											proper_shipping_name: z.string().optional(),
											commodity_regulated_level_code: z
												.enum(['LQ', 'EQ'])
												.optional(),
											transportation_mode: z
												.enum(['Highway', 'Ground', 'PAX', 'CAO'])
												.optional(),
											emergency_contact_name: z.string().optional(),
											emergency_contact_phone: z.string().optional(),
											adr_packing_group_letter: z
												.enum(['I', 'II', 'III'])
												.optional(),
											local_proper_shipping_name: z.string().optional(),
											transport_category: z.string().optional(),
											tunnel_restriction_code: z.string().optional(),
											weight_type: z.enum(['net', 'gross']).optional(),
										})
										.optional(),
									mid_code: z.string().optional(),
									material_content: z.string().optional(),
									intended_use: z.string().optional(),
									manufacturer_product_id: z.string().optional(),
									manufacturer_product_id_std: z.string().optional(),
									delivery_dates: z
										.strictObject({
											handover_at: z.string().optional(),
											deliver_at: z.string().optional(),
										})
										.optional(),
									dds_reference: z.string().optional(),
									taric_code: z.string().optional(),
									cpsc: z.string().optional(),
								}),
							)
							.optional(),
						notes: z.string().optional(),
						tags: z.array(z.string()).optional(),
					})
					.optional(),
				payment_details: z
					.strictObject({
						total_price: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						subtotal_price: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						estimated_shipping_price: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						estimated_tax_price: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						status: z
							.strictObject({
								code: z.string().optional(),
								message: z.string().optional(),
							})
							.optional(),
						invoice_date: z.string().optional(),
						discount_granted: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						insurance_costs: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						freight_costs: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
						other_costs: z
							.strictObject({
								value: z.number().optional(),
								currency: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				customs_details: z
					.strictObject({
						commercial_invoice_number: z.string().optional(),
						shipment_type: z
							.enum([
								'gift',
								'documents',
								'commercial_goods',
								'commercial_sample',
								'returned_goods',
								'personal_use',
							])
							.optional(),
						export_type: z
							.enum(['private', 'commercial_b2c', 'commercial_b2b'])
							.optional(),
						tax_numbers: z
							.strictObject({
								sender: z
									.array(
										z.strictObject({
											name: z.string().optional(),
											country_code: z.string().optional(),
											value: z.string().optional(),
										}),
									)
									.optional(),
								receiver: z
									.array(
										z.strictObject({
											name: z.string().optional(),
											country_code: z.string().optional(),
											value: z.string().optional(),
										}),
									)
									.optional(),
								importer_of_record: z
									.array(
										z.strictObject({
											name: z.string().optional(),
											country_code: z.string().optional(),
											value: z.string().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
					})
					.optional(),
				customer_details: z
					.strictObject({
						name: z.string().optional(),
						phone_number: z.string().optional(),
						email: z.string().optional(),
					})
					.optional(),
				billing_address: z
					.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.optional(),
				shipping_address: z
					.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.optional(),
				shipping_details: z
					.strictObject({
						is_local_pickup: z.boolean().optional(),
						delivery_indicator: z.string().optional(),
						measurement: z
							.strictObject({
								dimension: z
									.strictObject({
										length: z.number().optional(),
										width: z.number().optional(),
										height: z.number().optional(),
										unit: z
											.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in'])
											.optional(),
									})
									.optional(),
								weight: z
									.strictObject({
										value: z.number().optional(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']).optional(),
									})
									.optional(),
								volume: z
									.strictObject({
										value: z.int().optional(),
										unit: z.enum(['m3', 'cm3', 'l', 'ml', 'gal']).optional(),
									})
									.optional(),
							})
							.optional(),
						ship_with: z
							.strictObject({
								type: z.enum(['shipping_option_code']),
								properties: z.strictObject({
									shipping_option_code: z.string(),
									contract_id: z.int().optional(),
								}),
							})
							.optional(),
					})
					.optional(),
				service_point_details: z
					.union([
						z.strictObject({
							id: z.string(),
							post_number: z.string().optional(),
							latitude: z.string().optional(),
							longitude: z.string().optional(),
							type: z.string().optional(),
							extra_data: z.record(z.string(), z.json()).optional(),
						}),
						z.strictObject({
							carrier_service_point_id: z.string(),
							post_number: z.string().optional(),
							latitude: z.string().optional(),
							longitude: z.string().optional(),
							type: z.string().optional(),
							extra_data: z.record(z.string(), z.json()).optional(),
						}),
					])
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.int(),
					order_id: z.string().nullish(),
					order_number: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'parcelTracking.registerParcelForTracking': operation(
		'Create an external parcel for tracking',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				announced_at: z.string(),
				details: z
					.strictObject({
						brand_id: z.int().optional(),
						integration_id: z.int().optional(),
						is_return: z.boolean().optional(),
					})
					.optional(),
				from_address: z.strictObject({
					address_line_1: z.string().optional(),
					address_line_2: z.string().optional(),
					city: z.string().optional(),
					company_name: z.string().optional(),
					country_code: z.string(),
					email: z.string().optional(),
					house_number: z.string().optional(),
					name: z.string().optional(),
					phone_number: z.string().optional(),
					po_box: z.string().optional(),
					postal_code: z.string(),
					state_province_code: z.string().optional(),
				}),
				insurance: z
					.strictObject({
						insured_value: z.string().optional(),
						policy_id: z.string().optional(),
					})
					.optional(),
				parcel_items: z
					.array(
						z.strictObject({
							item_id: z.string().optional(),
							description: z.string().optional(),
							quantity: z.int().optional(),
							weight: z
								.strictObject({
									value: z.number(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								})
								.optional(),
							price: z
								.strictObject({
									value: z.string().optional(),
									currency: z.string().optional(),
								})
								.optional(),
							hs_code: z.string().optional(),
							origin_country: z.string().optional(),
							sku: z.string().optional(),
							product_id: z.string().optional(),
							mid_code: z.string().optional(),
							material_content: z.string().optional(),
							intended_use: z.string().optional(),
							dangerous_goods: z
								.strictObject({
									chemical_record_identifier: z.string().optional(),
									regulation_set: z.enum(['IATA', 'ADR']).optional(),
									packaging_type_quantity: z.string().optional(),
									packaging_type: z.string().optional(),
									packaging_instruction_code: z.string().optional(),
									id_number: z.string().optional(),
									class_division_number: z.string().optional(),
									quantity: z.string().optional(),
									unit_of_measurement: z
										.enum(['kg', 'g', 'l', 'ml'])
										.optional(),
									proper_shipping_name: z.string().optional(),
									commodity_regulated_level_code: z
										.enum(['LQ', 'EQ'])
										.optional(),
									transportation_mode: z
										.enum(['Highway', 'Ground', 'PAX', 'CAO'])
										.optional(),
									emergency_contact_name: z.string().optional(),
									emergency_contact_phone: z.string().optional(),
									adr_packing_group_letter: z
										.enum(['I', 'II', 'III'])
										.optional(),
									local_proper_shipping_name: z.string().optional(),
									transport_category: z.string().optional(),
									tunnel_restriction_code: z.string().optional(),
									weight_type: z.enum(['net', 'gross']).optional(),
								})
								.optional(),
							cpsc: z.string().optional(),
							dds_reference: z.string().optional(),
							taric_doc_code: z.string().optional(),
							manufacturer_product_id: z.string().optional(),
							manufacturer_product_id_std: z.string().optional(),
							properties: z.record(z.string(), z.json()).optional(),
							price_per_item: z
								.strictObject({
									value: z.string().optional(),
									currency: z.string().optional(),
								})
								.optional(),
						}),
					)
					.optional(),
				measurements: z
					.strictObject({
						dimension: z
							.strictObject({
								length: z.number(),
								width: z.number(),
								height: z.number(),
								unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
							})
							.optional(),
						weight: z
							.strictObject({
								value: z.number(),
								unit: z.enum(['kg', 'g', 'lbs', 'oz']),
							})
							.optional(),
						volume: z
							.strictObject({
								value: z.int(),
								unit: z.enum(['m3', 'cm3', 'l', 'ml', 'gal']),
							})
							.optional(),
					})
					.optional(),
				return_price: z.string().optional(),
				ship_with: z.union([
					z.strictObject({
						type: z.string(),
						properties: z.strictObject({
							shipping_option_code: z.string(),
							contract_id: z.int(),
							user_shipping_method_name: z.string().optional(),
							user_shipping_method_id: z.string().optional(),
						}),
					}),
					z.strictObject({
						type: z.string(),
						properties: z.strictObject({
							contract_id: z.int(),
							user_shipping_method_name: z.string().optional(),
							user_shipping_method_id: z.string().optional(),
						}),
					}),
				]),
				shipment: z.strictObject({
					external_reference_id: z.string().optional(),
					order: z
						.strictObject({
							order_number: z.string().optional(),
							source_external_id: z.string().optional(),
							source_id: z.string(),
							total_order_price: z.string().optional(),
						})
						.optional(),
					price: z.string().optional(),
					source_id: z.string(),
				}),
				source_id: z.string(),
				to_address: z.strictObject({
					address_line_1: z.string().optional(),
					address_line_2: z.string().optional(),
					city: z.string().optional(),
					company_name: z.string().optional(),
					country_code: z.string(),
					email: z.string().optional(),
					house_number: z.string().optional(),
					name: z.string().optional(),
					phone_number: z.string().optional(),
					po_box: z.string().optional(),
					postal_code: z.string(),
					state_province_code: z.string().optional(),
				}),
				tracking_number: z.strictObject({
					carrier_code: z.string(),
					tracking_identifier: z.string().optional(),
					tracking_number: z.string(),
					tracking_url: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			announced_at: z.string(),
			created: z.boolean().nullish(),
			created_at: z.string().nullish(),
			details: z
				.looseObject({
					brand_id: z.int(),
					expected_delivery_date: z.string().nullish(),
					integration_id: z.int().nullish(),
					is_mail_box: z.boolean().nullish(),
					is_return: z.boolean().nullish(),
					is_to_service_point: z.boolean().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			from_address: z
				.looseObject({
					address_line_1: z.string(),
					address_line_2: z.string().nullish(),
					city: z.string().nullish(),
					company_name: z.string().nullish(),
					country_code: z.string().nullish(),
					email: z.string().nullish(),
					house_number: z.string().nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					po_box: z.string().nullish(),
					postal_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			parcel_items: z
				.array(
					z
						.looseObject({
							item_id: z.string(),
							description: z.string().nullish(),
							quantity: z.int().nullish(),
							weight: z.json().nullish(),
							price: z
								.looseObject({ value: z.json(), currency: z.json().nullish() })
								.refine((v) => Object.keys(v).length > 0)
								.nullish(),
							hs_code: z.string().nullish(),
							origin_country: z.string().nullish(),
							sku: z.string().nullish(),
							product_id: z.string().nullish(),
							mid_code: z.string().nullish(),
							material_content: z.string().nullish(),
							intended_use: z.string().nullish(),
							cpsc: z.json().nullish(),
							dds_reference: z.string().nullish(),
							taric_doc_code: z.string().nullish(),
							manufacturer_product_id: z.string().nullish(),
							manufacturer_product_id_std: z.string().nullish(),
							source_id: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
			ship_with: z.json().nullish(),
			source_id: z.string().nullish(),
			to_address: z
				.looseObject({
					address_line_1: z.string(),
					address_line_2: z.string().nullish(),
					city: z.string().nullish(),
					company_name: z.string().nullish(),
					country_code: z.string().nullish(),
					email: z.string().nullish(),
					house_number: z.string().nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					po_box: z.string().nullish(),
					postal_code: z.string().nullish(),
					state_province_code: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0)
				.nullish(),
			tracking_numbers: z
				.array(
					z
						.looseObject({
							carrier_code: z.string(),
							tracking_identifier: z.string().nullish(),
							tracking_number: z.string().nullish(),
							tracking_url: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({ path: `/parcels/tracking`, method: 'POST', body: a.body }),
	),
	'pickups.cancelPickup': operation(
		'Cancel a pickup',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ data: z.json() }),
		(a) => ({
			path: `/pickups/${encodeURIComponent(a['id'])}/cancel`,
			method: 'POST',
		}),
	),
	'pickups.pickupPost': operation(
		'Create a pickup',
		'destructive',
		z.strictObject({
			body: z.union([
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['brt']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					carrier_code: z.enum(['chronopost']),
					address: z.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					}),
					time_slots: z.array(
						z.strictObject({
							start_at: z.string().optional(),
							end_at: z.string().optional(),
						}),
					),
					items: z.array(
						z.strictObject({
							quantity: z.int(),
							container_type: z.enum(['parcel']).optional(),
							total_weight: z
								.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								})
								.optional(),
						}),
					),
					parcel_numbers: z.string(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					contract_id: z.int().optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
								volumetric_weight_kind: z.enum([
									'envelope',
									'small',
									'medium',
									'large',
									'very_large',
									'pallet',
								]),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['correos']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['correos_express']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel', 'pallet']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dhl']).optional(),
					contract_id: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel', 'pallet']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dpd_at']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']).optional(),
								total_weight: z
									.strictObject({
										value: z.string(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dhl_de']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dhl_express']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dhl_parcel_iberia']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z.array(
						z.strictObject({
							start_at: z.string().optional(),
							end_at: z.string().optional(),
						}),
					),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dhl_parcel_gb']),
					contract_id: z.int().optional(),
					quantity: z.int(),
					total_weight: z.strictObject({
						value: z.string(),
						unit: z.enum(['kg', 'g', 'lbs', 'oz']),
					}),
					address: z.strictObject({
						name: z.string(),
						company_name: z.string().optional(),
						address_line_1: z.string(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string(),
						city: z.string(),
						state_province_code: z.string().optional(),
						country_code: z.string(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					}),
					customer_account_number: z.string(),
					trading_location_id: z.string(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['dpd']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z.array(
						z.strictObject({
							start_at: z.string().optional(),
							end_at: z.string().optional(),
						}),
					),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['fedex']),
					contract_id: z.int().optional(),
					quantity: z.int(),
					total_weight: z.strictObject({
						value: z.string(),
						unit: z.enum(['kg', 'g', 'lbs', 'oz']),
					}),
					address: z.strictObject({
						name: z.string(),
						company_name: z.string().optional(),
						address_line_1: z.string(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string(),
						city: z.string(),
						state_province_code: z.string().optional(),
						country_code: z.string(),
						email: z.string().optional(),
						phone_number: z.string(),
					}),
					origin_detail: z.strictObject({
						package_location: z.enum(['front', 'none', 'rear', 'side']),
						building_part: z.enum([
							'apartment',
							'building',
							'department',
							'floor',
							'room',
							'suite',
						]),
						building_part_description: z.string().optional(),
						company_close_time: z.string(),
					}),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['gls_it']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['hermes_de']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string().optional(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z
						.array(
							z.strictObject({
								start_at: z.string().optional(),
								end_at: z.string().optional(),
							}),
						)
						.optional(),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['poste_it_delivery']).optional(),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z
						.strictObject({
							value: z.string(),
							unit: z.enum(['kg', 'g', 'lbs', 'oz']),
						})
						.optional(),
					address: z
						.strictObject({
							name: z.string(),
							company_name: z.string().optional(),
							address_line_1: z.string(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string(),
							city: z.string(),
							state_province_code: z.string(),
							country_code: z.string(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						})
						.optional(),
				}),
				z.strictObject({
					time_slots: z.array(
						z.strictObject({
							start_at: z.string().optional(),
							end_at: z.string().optional(),
						}),
					),
					items: z
						.array(
							z.strictObject({
								quantity: z.int(),
								container_type: z.enum(['parcel', 'pallet']),
								total_weight: z.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								}),
								destination_country_code: z.string(),
								shipping_option: z.enum([
									'standard',
									'express',
									'express_saver',
								]),
							}),
						)
						.optional(),
					reference: z.string().optional(),
					special_instructions: z.string().optional(),
					carrier_code: z.enum(['ups']),
					contract_id: z.int().optional(),
					quantity: z.int().optional(),
					total_weight: z.strictObject({
						value: z.string(),
						unit: z.enum(['kg', 'g', 'lbs', 'oz']),
					}),
					address: z.strictObject({
						name: z.string(),
						company_name: z.string().optional(),
						address_line_1: z.string(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string(),
						city: z.string(),
						state_province_code: z.string().optional(),
						country_code: z.string(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
						floor: z.string().optional(),
						room: z.string().optional(),
						is_alternate_address: z.boolean().optional(),
						is_residential: z.boolean().optional(),
					}),
					is_overweight: z.boolean().optional(),
				}),
			]),
		}),
		z.looseObject({ data: z.json() }),
		(a) => ({ path: `/pickups`, method: 'POST', body: a.body }),
	),
	'returns.returnsCancel': operation(
		'Request cancellation of a return',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ message: z.string() }),
		(a) => ({
			path: `/returns/${encodeURIComponent(a['id'])}/cancel`,
			method: 'PATCH',
		}),
	),
	'returns.returnsCreateNewReturn': operation(
		'Create a return',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				from_address: z.strictObject({
					name: z.string().optional(),
					company_name: z.string().optional(),
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
					email: z.string().optional(),
					phone_number: z.string().optional(),
				}),
				to_address: z.strictObject({
					name: z.string().optional(),
					company_name: z.string().optional(),
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
					email: z.string().optional(),
					phone_number: z.string().optional(),
				}),
				from_service_point: z.int().optional(),
				ship_with: z.strictObject({
					type: z
						.enum(['shipping_option_code', 'shipping_product_code'])
						.optional(),
					shipping_option_code: z.string().optional(),
					shipping_product_code: z.string().optional(),
					functionalities: z
						.strictObject({
							age_check: z.int().optional(),
							b2b: z.boolean().optional(),
							b2c: z.boolean().optional(),
							boxable: z.boolean().optional(),
							bulky_goods: z.boolean().optional(),
							carrier_billing_type: z.string().optional(),
							cash_on_delivery: z.int().optional(),
							dangerous_goods: z.boolean().optional(),
							delivery_attempts: z.int().optional(),
							delivery_before: z.string().optional(),
							delivery_deadline: z.string().optional(),
							direct_contract_only: z.boolean().optional(),
							eco_delivery: z.boolean().optional(),
							first_mile: z.string().optional(),
							flex_delivery: z.boolean().optional(),
							form_factor: z.string().optional(),
							fragile_goods: z.boolean().optional(),
							fresh_goods: z.boolean().optional(),
							harmonized_label: z.boolean().optional(),
							id_check: z.boolean().optional(),
							incoterm: z.string().optional(),
							insurance: z.int().optional(),
							last_mile: z
								.enum([
									'home_delivery',
									'service_point',
									'mailbox',
									'locker',
									'locker_or_service_point',
								])
								.optional(),
							manually: z.boolean().optional(),
							multicollo: z.boolean().optional(),
							neighbor_delivery: z.boolean().optional(),
							non_conveyable: z.boolean().optional(),
							personalized_delivery: z.boolean().optional(),
							premium: z.boolean().optional(),
							priority: z.string().optional(),
							registered_delivery: z.boolean().optional(),
							returns: z.boolean().optional(),
							segment: z.string().optional(),
							service_area: z.string().optional(),
							signature: z.boolean().optional(),
							size: z.string().optional(),
							sorted: z.boolean().optional(),
							surcharge: z.boolean().optional(),
							tracked: z.boolean().optional(),
							tyres: z.boolean().optional(),
							weekend_delivery: z.string().optional(),
							ers: z.boolean().optional(),
							pick_up: z.boolean().optional(),
							labelless: z.boolean().optional(),
						})
						.optional(),
					contract: z.int().optional(),
				}),
				dimensions: z
					.strictObject({
						length: z.number(),
						width: z.number(),
						height: z.number(),
						unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
					})
					.optional(),
				weight: z.strictObject({
					value: z.number(),
					unit: z.enum(['kg', 'g', 'lbs', 'oz']),
				}),
				collo_count: z.int().optional(),
				parcel_items: z
					.array(
						z.union([
							z.strictObject({
								item_id: z.string().optional(),
								description: z.string().optional(),
								quantity: z.int().optional(),
								weight: z
									.strictObject({
										value: z.number(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
								price: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								value: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								hs_code: z.string().optional(),
								origin_country: z.string().optional(),
								sku: z.string().optional(),
								product_id: z.string().optional(),
								return_reason_id: z.string().optional(),
								return_message: z.string().optional(),
								mid_code: z.string().optional(),
								material_content: z.string().optional(),
								intended_use: z.string().optional(),
								dangerous_goods: z
									.strictObject({
										chemical_record_identifier: z.string().optional(),
										regulation_set: z.enum(['IATA', 'ADR']).optional(),
										packaging_type_quantity: z.string().optional(),
										packaging_type: z.string().optional(),
										packaging_instruction_code: z.string().optional(),
										id_number: z.string().optional(),
										class_division_number: z.string().optional(),
										quantity: z.string().optional(),
										unit_of_measurement: z
											.enum(['kg', 'g', 'l', 'ml'])
											.optional(),
										proper_shipping_name: z.string().optional(),
										commodity_regulated_level_code: z
											.enum(['LQ', 'EQ'])
											.optional(),
										transportation_mode: z
											.enum(['Highway', 'Ground', 'PAX', 'CAO'])
											.optional(),
										emergency_contact_name: z.string().optional(),
										emergency_contact_phone: z.string().optional(),
										adr_packing_group_letter: z
											.enum(['I', 'II', 'III'])
											.optional(),
										local_proper_shipping_name: z.string().optional(),
										transport_category: z.string().optional(),
										tunnel_restriction_code: z.string().optional(),
										weight_type: z.enum(['net', 'gross']).optional(),
									})
									.optional(),
								dds_reference: z.string().optional(),
								taric_doc_code: z.string().optional(),
								manufacturer_product_id: z.string().optional(),
								manufacturer_product_id_std: z.string().optional(),
								cpsc: z.string().optional(),
								properties: z.record(z.string(), z.json()).optional(),
							}),
							z.strictObject({
								item_id: z.string().optional(),
								description: z.string().optional(),
								quantity: z.int().optional(),
								weight: z
									.strictObject({
										value: z.number(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
								price: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								value: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								hs_code: z.string().optional(),
								origin_country: z.string().optional(),
								sku: z.string().optional(),
								product_id: z.string().optional(),
								return_reason_id: z.string().optional(),
								return_message: z.string().optional(),
								mid_code: z.string().optional(),
								material_content: z.string().optional(),
								intended_use: z.string().optional(),
								dangerous_goods: z
									.strictObject({
										chemical_record_identifier: z.string().optional(),
										regulation_set: z.enum(['IATA', 'ADR']).optional(),
										packaging_type_quantity: z.string().optional(),
										packaging_type: z.string().optional(),
										packaging_instruction_code: z.string().optional(),
										id_number: z.string().optional(),
										class_division_number: z.string().optional(),
										quantity: z.string().optional(),
										unit_of_measurement: z
											.enum(['kg', 'g', 'l', 'ml'])
											.optional(),
										proper_shipping_name: z.string().optional(),
										commodity_regulated_level_code: z
											.enum(['LQ', 'EQ'])
											.optional(),
										transportation_mode: z
											.enum(['Highway', 'Ground', 'PAX', 'CAO'])
											.optional(),
										emergency_contact_name: z.string().optional(),
										emergency_contact_phone: z.string().optional(),
										adr_packing_group_letter: z
											.enum(['I', 'II', 'III'])
											.optional(),
										local_proper_shipping_name: z.string().optional(),
										transport_category: z.string().optional(),
										tunnel_restriction_code: z.string().optional(),
										weight_type: z.enum(['net', 'gross']).optional(),
									})
									.optional(),
								dds_reference: z.string().optional(),
								taric_doc_code: z.string().optional(),
								manufacturer_product_id: z.string().optional(),
								manufacturer_product_id_std: z.string().optional(),
								cpsc: z.string().optional(),
								properties: z.record(z.string(), z.json()).optional(),
							}),
						]),
					)
					.optional(),
				send_tracking_emails: z.boolean().optional(),
				brand_id: z.int().optional(),
				total_insured_value: z
					.strictObject({
						value: z.number().optional(),
						currency: z.enum(['EUR', 'GBP', 'USD', 'SEK', 'DKK']).optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_value: z
					.strictObject({ value: z.number(), currency: z.string() })
					.optional(),
				external_reference: z.string().optional(),
				customs_invoice_nr: z.string().optional(),
				delivery_option: z.string().optional(),
				customs_information: z
					.strictObject({
						invoice_number: z.string(),
						export_reason: z.enum([
							'gift',
							'documents',
							'commercial_goods',
							'commercial_sample',
							'returned_goods',
							'personal_use',
						]),
						export_type: z
							.enum(['private', 'commercial_b2c', 'commercial_b2b'])
							.optional(),
						invoice_date: z.string().optional(),
						discount_granted: z.string().optional(),
						freight_costs: z.string().optional(),
						insurance_costs: z.string().optional(),
						other_costs: z.string().optional(),
						general_notes: z.string().optional(),
						additional_declaration_statements: z.array(z.string()).optional(),
						importer_of_record: z
							.strictObject({
								name: z.string(),
								company_name: z.string().optional(),
								address_line_1: z.string(),
								address_line_2: z.string().optional(),
								house_number: z.string().optional(),
								city: z.string(),
								postal_code: z.string(),
								country_code: z.string(),
								state_province_code: z.string().optional(),
								telephone: z.string().optional(),
								email: z.string().optional(),
							})
							.optional(),
						mrn: z.string().optional(),
						tax_numbers: z
							.strictObject({
								sender: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
								receiver: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
								importer_of_record: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
							})
							.optional(),
						return_data: z
							.strictObject({
								return_postal_code: z.string(),
								outbound_tracking_number: z.string(),
								outbound_shipment_date: z.string(),
								outbound_carrier_name: z.string(),
							})
							.optional(),
					})
					.optional(),
				apply_rules: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			return_id: z.int(),
			parcel_id: z.int().nullish(),
			multi_collo_ids: z.array(z.int()).nullish(),
		}),
		(a) => ({ path: `/returns`, method: 'POST', body: a.body }),
	),
	'returns.returnsCreateNewReturnSynchronously': operation(
		'Create a return synchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				from_address: z.strictObject({
					name: z.string().optional(),
					company_name: z.string().optional(),
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
					email: z.string().optional(),
					phone_number: z.string().optional(),
				}),
				to_address: z.strictObject({
					name: z.string().optional(),
					company_name: z.string().optional(),
					address_line_1: z.string().optional(),
					house_number: z.string().optional(),
					address_line_2: z.string().optional(),
					postal_code: z.string().optional(),
					city: z.string().optional(),
					po_box: z.string().optional(),
					state_province_code: z.string().optional(),
					country_code: z.string().optional(),
					email: z.string().optional(),
					phone_number: z.string().optional(),
				}),
				from_service_point: z.int().optional(),
				ship_with: z.strictObject({
					type: z
						.enum(['shipping_option_code', 'shipping_product_code'])
						.optional(),
					shipping_option_code: z.string().optional(),
					shipping_product_code: z.string().optional(),
					functionalities: z
						.strictObject({
							age_check: z.int().optional(),
							b2b: z.boolean().optional(),
							b2c: z.boolean().optional(),
							boxable: z.boolean().optional(),
							bulky_goods: z.boolean().optional(),
							carrier_billing_type: z.string().optional(),
							cash_on_delivery: z.int().optional(),
							dangerous_goods: z.boolean().optional(),
							delivery_attempts: z.int().optional(),
							delivery_before: z.string().optional(),
							delivery_deadline: z.string().optional(),
							direct_contract_only: z.boolean().optional(),
							eco_delivery: z.boolean().optional(),
							first_mile: z.string().optional(),
							flex_delivery: z.boolean().optional(),
							form_factor: z.string().optional(),
							fragile_goods: z.boolean().optional(),
							fresh_goods: z.boolean().optional(),
							harmonized_label: z.boolean().optional(),
							id_check: z.boolean().optional(),
							incoterm: z.string().optional(),
							insurance: z.int().optional(),
							last_mile: z
								.enum([
									'home_delivery',
									'service_point',
									'mailbox',
									'locker',
									'locker_or_service_point',
								])
								.optional(),
							manually: z.boolean().optional(),
							multicollo: z.boolean().optional(),
							neighbor_delivery: z.boolean().optional(),
							non_conveyable: z.boolean().optional(),
							personalized_delivery: z.boolean().optional(),
							premium: z.boolean().optional(),
							priority: z.string().optional(),
							registered_delivery: z.boolean().optional(),
							returns: z.boolean().optional(),
							segment: z.string().optional(),
							service_area: z.string().optional(),
							signature: z.boolean().optional(),
							size: z.string().optional(),
							sorted: z.boolean().optional(),
							surcharge: z.boolean().optional(),
							tracked: z.boolean().optional(),
							tyres: z.boolean().optional(),
							weekend_delivery: z.string().optional(),
							ers: z.boolean().optional(),
							pick_up: z.boolean().optional(),
							labelless: z.boolean().optional(),
						})
						.optional(),
					contract: z.int().optional(),
				}),
				dimensions: z
					.strictObject({
						length: z.number(),
						width: z.number(),
						height: z.number(),
						unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
					})
					.optional(),
				weight: z.strictObject({
					value: z.number(),
					unit: z.enum(['kg', 'g', 'lbs', 'oz']),
				}),
				collo_count: z.int().optional(),
				parcel_items: z
					.array(
						z.union([
							z.strictObject({
								item_id: z.string().optional(),
								description: z.string().optional(),
								quantity: z.int().optional(),
								weight: z
									.strictObject({
										value: z.number(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
								price: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								value: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								hs_code: z.string().optional(),
								origin_country: z.string().optional(),
								sku: z.string().optional(),
								product_id: z.string().optional(),
								return_reason_id: z.string().optional(),
								return_message: z.string().optional(),
								mid_code: z.string().optional(),
								material_content: z.string().optional(),
								intended_use: z.string().optional(),
								dangerous_goods: z
									.strictObject({
										chemical_record_identifier: z.string().optional(),
										regulation_set: z.enum(['IATA', 'ADR']).optional(),
										packaging_type_quantity: z.string().optional(),
										packaging_type: z.string().optional(),
										packaging_instruction_code: z.string().optional(),
										id_number: z.string().optional(),
										class_division_number: z.string().optional(),
										quantity: z.string().optional(),
										unit_of_measurement: z
											.enum(['kg', 'g', 'l', 'ml'])
											.optional(),
										proper_shipping_name: z.string().optional(),
										commodity_regulated_level_code: z
											.enum(['LQ', 'EQ'])
											.optional(),
										transportation_mode: z
											.enum(['Highway', 'Ground', 'PAX', 'CAO'])
											.optional(),
										emergency_contact_name: z.string().optional(),
										emergency_contact_phone: z.string().optional(),
										adr_packing_group_letter: z
											.enum(['I', 'II', 'III'])
											.optional(),
										local_proper_shipping_name: z.string().optional(),
										transport_category: z.string().optional(),
										tunnel_restriction_code: z.string().optional(),
										weight_type: z.enum(['net', 'gross']).optional(),
									})
									.optional(),
								dds_reference: z.string().optional(),
								taric_doc_code: z.string().optional(),
								manufacturer_product_id: z.string().optional(),
								manufacturer_product_id_std: z.string().optional(),
								cpsc: z.string().optional(),
								properties: z.record(z.string(), z.json()).optional(),
							}),
							z.strictObject({
								item_id: z.string().optional(),
								description: z.string().optional(),
								quantity: z.int().optional(),
								weight: z
									.strictObject({
										value: z.number(),
										unit: z.enum(['kg', 'g', 'lbs', 'oz']),
									})
									.optional(),
								price: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								value: z
									.strictObject({ value: z.number(), currency: z.string() })
									.optional(),
								hs_code: z.string().optional(),
								origin_country: z.string().optional(),
								sku: z.string().optional(),
								product_id: z.string().optional(),
								return_reason_id: z.string().optional(),
								return_message: z.string().optional(),
								mid_code: z.string().optional(),
								material_content: z.string().optional(),
								intended_use: z.string().optional(),
								dangerous_goods: z
									.strictObject({
										chemical_record_identifier: z.string().optional(),
										regulation_set: z.enum(['IATA', 'ADR']).optional(),
										packaging_type_quantity: z.string().optional(),
										packaging_type: z.string().optional(),
										packaging_instruction_code: z.string().optional(),
										id_number: z.string().optional(),
										class_division_number: z.string().optional(),
										quantity: z.string().optional(),
										unit_of_measurement: z
											.enum(['kg', 'g', 'l', 'ml'])
											.optional(),
										proper_shipping_name: z.string().optional(),
										commodity_regulated_level_code: z
											.enum(['LQ', 'EQ'])
											.optional(),
										transportation_mode: z
											.enum(['Highway', 'Ground', 'PAX', 'CAO'])
											.optional(),
										emergency_contact_name: z.string().optional(),
										emergency_contact_phone: z.string().optional(),
										adr_packing_group_letter: z
											.enum(['I', 'II', 'III'])
											.optional(),
										local_proper_shipping_name: z.string().optional(),
										transport_category: z.string().optional(),
										tunnel_restriction_code: z.string().optional(),
										weight_type: z.enum(['net', 'gross']).optional(),
									})
									.optional(),
								dds_reference: z.string().optional(),
								taric_doc_code: z.string().optional(),
								manufacturer_product_id: z.string().optional(),
								manufacturer_product_id_std: z.string().optional(),
								cpsc: z.string().optional(),
								properties: z.record(z.string(), z.json()).optional(),
							}),
						]),
					)
					.optional(),
				send_tracking_emails: z.boolean().optional(),
				brand_id: z.int().optional(),
				total_insured_value: z
					.strictObject({
						value: z.number().optional(),
						currency: z.enum(['EUR', 'GBP', 'USD', 'SEK', 'DKK']).optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_value: z
					.strictObject({ value: z.number(), currency: z.string() })
					.optional(),
				external_reference: z.string().optional(),
				customs_invoice_nr: z.string().optional(),
				delivery_option: z.string().optional(),
				customs_information: z
					.strictObject({
						invoice_number: z.string(),
						export_reason: z.enum([
							'gift',
							'documents',
							'commercial_goods',
							'commercial_sample',
							'returned_goods',
							'personal_use',
						]),
						export_type: z
							.enum(['private', 'commercial_b2c', 'commercial_b2b'])
							.optional(),
						invoice_date: z.string().optional(),
						discount_granted: z.string().optional(),
						freight_costs: z.string().optional(),
						insurance_costs: z.string().optional(),
						other_costs: z.string().optional(),
						general_notes: z.string().optional(),
						additional_declaration_statements: z.array(z.string()).optional(),
						importer_of_record: z
							.strictObject({
								name: z.string(),
								company_name: z.string().optional(),
								address_line_1: z.string(),
								address_line_2: z.string().optional(),
								house_number: z.string().optional(),
								city: z.string(),
								postal_code: z.string(),
								country_code: z.string(),
								state_province_code: z.string().optional(),
								telephone: z.string().optional(),
								email: z.string().optional(),
							})
							.optional(),
						mrn: z.string().optional(),
						tax_numbers: z
							.strictObject({
								sender: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
								receiver: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
								importer_of_record: z.array(
									z.strictObject({
										name: z.enum([
											'VAT',
											'EIN',
											'GST',
											'SSN',
											'EORI',
											'DUN',
											'FED',
											'STA',
											'CNP',
											'IE',
											'INN',
											'KPP',
											'OGR',
											'OKP',
											'IOSS',
											'FTZ',
											'DAN',
											'TAN',
											'DTF',
											'RGP',
											'DLI',
											'NID',
											'PAS',
											'MID',
											'UKIMS',
											'VOEC',
										]),
										country_code: z.string(),
										value: z.string(),
									}),
								),
							})
							.optional(),
						return_data: z
							.strictObject({
								return_postal_code: z.string(),
								outbound_tracking_number: z.string(),
								outbound_shipment_date: z.string(),
								outbound_carrier_name: z.string(),
							})
							.optional(),
					})
					.optional(),
				apply_rules: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			return_id: z.int(),
			parcel_id: z.int().nullish(),
			multi_collo_ids: z.array(z.int()).nullish(),
		}),
		(a) => ({
			path: `/returns/announce-synchronously`,
			method: 'POST',
			body: a.body,
		}),
	),
	'savedContacts.savedContactDelete': operation(
		'Delete a saved contact',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/addresses/saved-contacts/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'shipAnOrder.createLabelsAsync': operation(
		'Request a label for one or more orders asynchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				integration_id: z.int().optional(),
				sender_address_id: z.int().optional(),
				brand_id: z.int().optional(),
				ship_with: z
					.strictObject({
						type: z.enum(['shipping_option_code']),
						properties: z.strictObject({
							shipping_option_code: z.string().optional(),
							contract_id: z.int().optional(),
						}),
					})
					.optional(),
				orders: z
					.array(
						z.strictObject({
							parcels: z
								.array(
									z.strictObject({
										dimensions: z
											.strictObject({
												length: z.json(),
												width: z.json(),
												height: z.json(),
												unit: z.json(),
											})
											.optional(),
										weight: z.strictObject({ value: z.json(), unit: z.json() }),
										parcel_items: z.array(z.json()),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						shipment_id: z.string(),
						order_id: z.string().nullish(),
						order_number: z.string().nullish(),
						parcel_id: z.int().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
			errors: z
				.array(
					z
						.looseObject({
							status: z.string(),
							code: z.string().nullish(),
							detail: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/orders/create-labels-async`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipAnOrder.createLabelsSync': operation(
		'Request a label for a single order synchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				integration_id: z.int().optional(),
				sender_address_id: z.int().optional(),
				brand_id: z.int().optional(),
				ship_with: z
					.strictObject({
						type: z.enum(['shipping_option_code']),
						properties: z.strictObject({
							shipping_option_code: z.string().optional(),
							contract_id: z.int().optional(),
						}),
					})
					.optional(),
				order: z
					.union([
						z.strictObject({
							order_id: z.string(),
							order_number: z.string().optional(),
							apply_shipping_rules: z.boolean().optional(),
						}),
						z.strictObject({
							order_id: z.string().optional(),
							order_number: z.string(),
							apply_shipping_rules: z.boolean().optional(),
						}),
					])
					.optional(),
				label_details: z
					.strictObject({
						mime_type: z
							.enum(['application/pdf', 'application/zpl', 'image/png'])
							.optional(),
						dpi: z.int().optional(),
					})
					.optional(),
			}),
		}),
		z.looseObject({
			data: z.array(
				z
					.looseObject({
						shipment_id: z.string(),
						order_id: z.string().nullish(),
						order_number: z.string().nullish(),
						parcel_id: z.int().nullish(),
						tracking_number: z.string().nullish(),
						tracking_url: z.string().nullish(),
					})
					.refine((v) => Object.keys(v).length > 0),
			),
		}),
		(a) => ({
			path: `/orders/create-label-sync`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipments.announceShipment': operation(
		'Create and announce a shipment synchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				brand_id: z.int().optional(),
				ship_with: z
					.strictObject({
						type: z.enum(['shipping_option_code']),
						properties: z.strictObject({
							shipping_option_code: z.string().optional(),
							contract_id: z.int().optional(),
						}),
					})
					.optional(),
				to_address: z
					.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_price: z.string().optional(),
				reference: z.string().optional(),
				external_reference_id: z.string().optional(),
				validation_methods: z.array(z.enum(['here'])).optional(),
				carrier_fields: z
					.union([
						z.record(z.string(), z.json()),
						z.strictObject({ hide_sender: z.boolean().optional() }),
						z.strictObject({
							tail_lift_loading: z.boolean().optional(),
							tail_lift_unloading: z.boolean().optional(),
							fixed_delivery_date: z
								.strictObject({ date: z.string() })
								.optional(),
							time_slot_booking_delivery: z.boolean().optional(),
						}),
						z.strictObject({ expiry_date: z.string().optional() }),
					])
					.optional(),
				customs_information: z
					.strictObject({ additional_documents: z.array(z.uuid()).optional() })
					.optional(),
				from_address: z
					.union([
						z.strictObject({ sender_address_id: z.int() }),
						z.strictObject({
							name: z.string().optional(),
							company_name: z.string().optional(),
							address_line_1: z.string().optional(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string().optional(),
							city: z.string().optional(),
							po_box: z.string().optional(),
							state_province_code: z.string().optional(),
							country_code: z.string().optional(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						}),
					])
					.optional(),
				to_service_point: z.record(z.string(), z.json()).optional(),
				label_details: z
					.strictObject({
						mime_type: z
							.enum(['application/pdf', 'application/zpl', 'image/png'])
							.optional(),
						dpi: z.int().optional(),
					})
					.optional(),
				delivery_dates: z
					.union([
						z.strictObject({
							handover_at: z.string().optional(),
							deliver_at: z.string().optional(),
							earliest_delivery_time: z.string().optional(),
							latest_delivery_time: z.string().optional(),
						}),
						z.string(),
					])
					.optional(),
				parcels: z
					.array(
						z.strictObject({
							dimensions: z
								.strictObject({
									length: z.string(),
									width: z.string(),
									height: z.string(),
									unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
								})
								.optional(),
							weight: z
								.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								})
								.optional(),
							additional_insured_price: z.string().optional(),
							label_notes: z.array(z.string()).optional(),
							sscc: z.string().optional(),
							package_type: z.string().optional(),
							carrier_fields: z
								.union([
									z.record(z.string(), z.json()),
									z.strictObject({ collo_barcode: z.string().optional() }),
									z.strictObject({ expiration_date: z.string().optional() }),
								])
								.optional(),
							parcel_items: z
								.array(
									z.union([
										z.strictObject({
											item_id: z.json().optional(),
											description: z.json().optional(),
											quantity: z.json().optional(),
											weight: z.json().optional(),
											price: z.json().optional(),
											hs_code: z.json().optional(),
											origin_country: z.json().optional(),
											sku: z.json().optional(),
											product_id: z.json().optional(),
											mid_code: z.json().optional(),
											material_content: z.json().optional(),
											intended_use: z.json().optional(),
											dangerous_goods: z.json().optional(),
											cpsc: z.json().optional(),
											dds_reference: z.json().optional(),
											taric_doc_code: z.json().optional(),
											manufacturer_product_id: z.json().optional(),
											manufacturer_product_id_std: z.json().optional(),
											properties: z.json().optional(),
										}),
										z.strictObject({
											item_id: z.json().optional(),
											description: z.json().optional(),
											quantity: z.json().optional(),
											weight: z.json().optional(),
											price: z.json().optional(),
											hs_code: z.json().optional(),
											origin_country: z.json().optional(),
											sku: z.json().optional(),
											product_id: z.json().optional(),
											mid_code: z.json().optional(),
											material_content: z.json().optional(),
											intended_use: z.json().optional(),
											dangerous_goods: z.json().optional(),
											cpsc: z.json().optional(),
											dds_reference: z.json().optional(),
											taric_doc_code: z.json().optional(),
											manufacturer_product_id: z.json().optional(),
											manufacturer_product_id_std: z.json().optional(),
											properties: z.json().optional(),
										}),
									]),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					brand_id: z.int(),
					order_number: z.string().nullish(),
					total_order_price: z.json().nullish(),
					reference: z.string().nullish(),
					external_reference_id: z.string().nullish(),
					customs_information: z
						.looseObject({})
						.refine((v) => Object.keys(v).length > 0)
						.nullish(),
					id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/shipments/announce`, method: 'POST', body: a.body }),
	),
	'shipments.announceShipmentWithRules': operation(
		'Create a shipment with rules and/or defaults and announce it synchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				brand_id: z.int().optional(),
				ship_with: z
					.strictObject({
						type: z.enum(['shipping_option_code']),
						properties: z.strictObject({
							shipping_option_code: z.string().optional(),
							contract_id: z.int().optional(),
						}),
					})
					.optional(),
				to_address: z
					.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_price: z.string().optional(),
				reference: z.string().optional(),
				external_reference_id: z.string().optional(),
				validation_methods: z.array(z.enum(['here'])).optional(),
				carrier_fields: z
					.union([
						z.record(z.string(), z.json()),
						z.strictObject({ hide_sender: z.boolean().optional() }),
						z.strictObject({
							tail_lift_loading: z.boolean().optional(),
							tail_lift_unloading: z.boolean().optional(),
							fixed_delivery_date: z
								.strictObject({ date: z.string() })
								.optional(),
							time_slot_booking_delivery: z.boolean().optional(),
						}),
						z.strictObject({ expiry_date: z.string().optional() }),
					])
					.optional(),
				from_address: z
					.union([
						z.strictObject({ sender_address_id: z.int() }),
						z.strictObject({
							name: z.string().optional(),
							company_name: z.string().optional(),
							address_line_1: z.string().optional(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string().optional(),
							city: z.string().optional(),
							po_box: z.string().optional(),
							state_province_code: z.string().optional(),
							country_code: z.string().optional(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						}),
					])
					.optional(),
				customs_information: z
					.strictObject({ additional_documents: z.array(z.uuid()).optional() })
					.optional(),
				to_service_point: z.record(z.string(), z.json()).optional(),
				label_details: z
					.strictObject({
						mime_type: z
							.enum(['application/pdf', 'application/zpl', 'image/png'])
							.optional(),
						dpi: z.int().optional(),
					})
					.optional(),
				delivery_dates: z
					.union([
						z.strictObject({
							handover_at: z.string().optional(),
							deliver_at: z.string().optional(),
							earliest_delivery_time: z.string().optional(),
							latest_delivery_time: z.string().optional(),
						}),
						z.string(),
					])
					.optional(),
				parcels: z.array(z.string()).optional(),
				apply_shipping_defaults: z.boolean().optional(),
				apply_shipping_rules: z.boolean().optional(),
				delivery_indicator: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					brand_id: z.int(),
					order_number: z.string().nullish(),
					total_order_price: z.json().nullish(),
					reference: z.string().nullish(),
					external_reference_id: z.string().nullish(),
					customs_information: z
						.looseObject({})
						.refine((v) => Object.keys(v).length > 0)
						.nullish(),
					id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/shipments/announce-with-shipping-rules`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipments.cancelShipment': operation(
		'Cancel a shipment',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z
				.looseObject({ status: z.string(), message: z.string().nullish() })
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/cancel`,
			method: 'POST',
		}),
	),
	'shipments.createShipment': operation(
		'Create and announce a shipment asynchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				brand_id: z.int().optional(),
				ship_with: z
					.strictObject({
						type: z.enum(['shipping_option_code']),
						properties: z.strictObject({
							shipping_option_code: z.string().optional(),
							contract_id: z.int().optional(),
						}),
					})
					.optional(),
				to_address: z
					.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_price: z.string().optional(),
				reference: z.string().optional(),
				external_reference_id: z.string().optional(),
				validation_methods: z.array(z.enum(['here'])).optional(),
				carrier_fields: z
					.union([
						z.record(z.string(), z.json()),
						z.strictObject({ hide_sender: z.boolean().optional() }),
						z.strictObject({
							tail_lift_loading: z.boolean().optional(),
							tail_lift_unloading: z.boolean().optional(),
							fixed_delivery_date: z
								.strictObject({ date: z.string() })
								.optional(),
							time_slot_booking_delivery: z.boolean().optional(),
						}),
						z.strictObject({ expiry_date: z.string().optional() }),
					])
					.optional(),
				customs_information: z
					.strictObject({ additional_documents: z.array(z.uuid()).optional() })
					.optional(),
				from_address: z
					.union([
						z.strictObject({ sender_address_id: z.int() }),
						z.strictObject({
							name: z.string().optional(),
							company_name: z.string().optional(),
							address_line_1: z.string().optional(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string().optional(),
							city: z.string().optional(),
							po_box: z.string().optional(),
							state_province_code: z.string().optional(),
							country_code: z.string().optional(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						}),
					])
					.optional(),
				to_service_point: z.record(z.string(), z.json()).optional(),
				label_details: z
					.strictObject({
						mime_type: z
							.enum(['application/pdf', 'application/zpl', 'image/png'])
							.optional(),
						dpi: z.int().optional(),
					})
					.optional(),
				delivery_dates: z
					.union([
						z.strictObject({
							handover_at: z.string().optional(),
							deliver_at: z.string().optional(),
							earliest_delivery_time: z.string().optional(),
							latest_delivery_time: z.string().optional(),
						}),
						z.string(),
					])
					.optional(),
				parcels: z
					.array(
						z.strictObject({
							dimensions: z
								.strictObject({
									length: z.string(),
									width: z.string(),
									height: z.string(),
									unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
								})
								.optional(),
							weight: z
								.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								})
								.optional(),
							additional_insured_price: z.string().optional(),
							label_notes: z.array(z.string()).optional(),
							sscc: z.string().optional(),
							package_type: z.string().optional(),
							carrier_fields: z
								.union([
									z.record(z.string(), z.json()),
									z.strictObject({ collo_barcode: z.string().optional() }),
									z.strictObject({ expiration_date: z.string().optional() }),
								])
								.optional(),
							parcel_items: z
								.array(
									z.union([
										z.strictObject({
											item_id: z.json().optional(),
											description: z.json().optional(),
											quantity: z.json().optional(),
											weight: z.json().optional(),
											price: z.json().optional(),
											hs_code: z.json().optional(),
											origin_country: z.json().optional(),
											sku: z.json().optional(),
											product_id: z.json().optional(),
											mid_code: z.json().optional(),
											material_content: z.json().optional(),
											intended_use: z.json().optional(),
											dangerous_goods: z.json().optional(),
											cpsc: z.json().optional(),
											dds_reference: z.json().optional(),
											taric_doc_code: z.json().optional(),
											manufacturer_product_id: z.json().optional(),
											manufacturer_product_id_std: z.json().optional(),
											properties: z.json().optional(),
										}),
										z.strictObject({
											item_id: z.json().optional(),
											description: z.json().optional(),
											quantity: z.json().optional(),
											weight: z.json().optional(),
											price: z.json().optional(),
											hs_code: z.json().optional(),
											origin_country: z.json().optional(),
											sku: z.json().optional(),
											product_id: z.json().optional(),
											mid_code: z.json().optional(),
											material_content: z.json().optional(),
											intended_use: z.json().optional(),
											dangerous_goods: z.json().optional(),
											cpsc: z.json().optional(),
											dds_reference: z.json().optional(),
											taric_doc_code: z.json().optional(),
											manufacturer_product_id: z.json().optional(),
											manufacturer_product_id_std: z.json().optional(),
											properties: z.json().optional(),
										}),
									]),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					brand_id: z.int(),
					order_number: z.string().nullish(),
					total_order_price: z.json().nullish(),
					reference: z.string().nullish(),
					external_reference_id: z.string().nullish(),
					customs_information: z
						.looseObject({})
						.refine((v) => Object.keys(v).length > 0)
						.nullish(),
					id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({ path: `/shipments`, method: 'POST', body: a.body }),
	),
	'shipments.createShipmentWithRules': operation(
		'Create a shipment with rules and/or defaults and announce it asynchronously',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				brand_id: z.int().optional(),
				ship_with: z
					.strictObject({
						type: z.enum(['shipping_option_code']),
						properties: z.strictObject({
							shipping_option_code: z.string().optional(),
							contract_id: z.int().optional(),
						}),
					})
					.optional(),
				to_address: z
					.strictObject({
						name: z.string().optional(),
						company_name: z.string().optional(),
						address_line_1: z.string().optional(),
						house_number: z.string().optional(),
						address_line_2: z.string().optional(),
						postal_code: z.string().optional(),
						city: z.string().optional(),
						po_box: z.string().optional(),
						state_province_code: z.string().optional(),
						country_code: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.optional(),
				order_number: z.string().optional(),
				total_order_price: z.string().optional(),
				reference: z.string().optional(),
				external_reference_id: z.string().optional(),
				validation_methods: z.array(z.enum(['here'])).optional(),
				carrier_fields: z
					.union([
						z.record(z.string(), z.json()),
						z.strictObject({ hide_sender: z.boolean().optional() }),
						z.strictObject({
							tail_lift_loading: z.boolean().optional(),
							tail_lift_unloading: z.boolean().optional(),
							fixed_delivery_date: z
								.strictObject({ date: z.string() })
								.optional(),
							time_slot_booking_delivery: z.boolean().optional(),
						}),
						z.strictObject({ expiry_date: z.string().optional() }),
					])
					.optional(),
				from_address: z
					.union([
						z.strictObject({ sender_address_id: z.int() }),
						z.strictObject({
							name: z.string().optional(),
							company_name: z.string().optional(),
							address_line_1: z.string().optional(),
							house_number: z.string().optional(),
							address_line_2: z.string().optional(),
							postal_code: z.string().optional(),
							city: z.string().optional(),
							po_box: z.string().optional(),
							state_province_code: z.string().optional(),
							country_code: z.string().optional(),
							email: z.string().optional(),
							phone_number: z.string().optional(),
						}),
					])
					.optional(),
				customs_information: z
					.strictObject({ additional_documents: z.array(z.uuid()).optional() })
					.optional(),
				to_service_point: z.record(z.string(), z.json()).optional(),
				label_details: z
					.strictObject({
						mime_type: z
							.enum(['application/pdf', 'application/zpl', 'image/png'])
							.optional(),
						dpi: z.int().optional(),
					})
					.optional(),
				delivery_dates: z
					.union([
						z.strictObject({
							handover_at: z.string().optional(),
							deliver_at: z.string().optional(),
							earliest_delivery_time: z.string().optional(),
							latest_delivery_time: z.string().optional(),
						}),
						z.string(),
					])
					.optional(),
				parcels: z
					.array(
						z.strictObject({
							dimensions: z
								.strictObject({
									length: z.string(),
									width: z.string(),
									height: z.string(),
									unit: z.enum(['cm', 'mm', 'm', 'yd', 'ft', 'in']),
								})
								.optional(),
							weight: z
								.strictObject({
									value: z.string(),
									unit: z.enum(['kg', 'g', 'lbs', 'oz']),
								})
								.optional(),
							additional_insured_price: z.string().optional(),
							label_notes: z.array(z.string()).optional(),
							sscc: z.string().optional(),
							package_type: z.string().optional(),
							carrier_fields: z
								.union([
									z.record(z.string(), z.json()),
									z.strictObject({ collo_barcode: z.string().optional() }),
									z.strictObject({ expiration_date: z.string().optional() }),
								])
								.optional(),
							parcel_items: z
								.array(
									z.union([
										z.strictObject({
											item_id: z.json().optional(),
											description: z.json().optional(),
											quantity: z.json().optional(),
											weight: z.json().optional(),
											price: z.json().optional(),
											hs_code: z.json().optional(),
											origin_country: z.json().optional(),
											sku: z.json().optional(),
											product_id: z.json().optional(),
											mid_code: z.json().optional(),
											material_content: z.json().optional(),
											intended_use: z.json().optional(),
											dangerous_goods: z.json().optional(),
											cpsc: z.json().optional(),
											dds_reference: z.json().optional(),
											taric_doc_code: z.json().optional(),
											manufacturer_product_id: z.json().optional(),
											manufacturer_product_id_std: z.json().optional(),
											properties: z.json().optional(),
										}),
										z.strictObject({
											item_id: z.json().optional(),
											description: z.json().optional(),
											quantity: z.json().optional(),
											weight: z.json().optional(),
											price: z.json().optional(),
											hs_code: z.json().optional(),
											origin_country: z.json().optional(),
											sku: z.json().optional(),
											product_id: z.json().optional(),
											mid_code: z.json().optional(),
											material_content: z.json().optional(),
											intended_use: z.json().optional(),
											dangerous_goods: z.json().optional(),
											cpsc: z.json().optional(),
											dds_reference: z.json().optional(),
											taric_doc_code: z.json().optional(),
											manufacturer_product_id: z.json().optional(),
											manufacturer_product_id_std: z.json().optional(),
											properties: z.json().optional(),
										}),
									]),
								)
								.optional(),
						}),
					)
					.optional(),
				apply_shipping_defaults: z.boolean().optional(),
				apply_shipping_rules: z.boolean().optional(),
				delivery_indicator: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					brand_id: z.int(),
					order_number: z.string().nullish(),
					total_order_price: z.json().nullish(),
					reference: z.string().nullish(),
					external_reference_id: z.string().nullish(),
					customs_information: z
						.looseObject({})
						.refine((v) => Object.keys(v).length > 0)
						.nullish(),
					id: z.string().nullish(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
		(a) => ({
			path: `/shipments/create-with-shipping-rules`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shippingRules.createAShippingRule': operation(
		'Create a shipping rule',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				is_active: z.boolean().optional(),
				criteria: z.strictObject({
					is_and: z.boolean().optional(),
					conditions: z
						.array(
							z.strictObject({
								property: z.string(),
								operator: z.string(),
								compare_to: z.string().optional(),
							}),
						)
						.optional(),
				}),
				actions: z.array(
					z.strictObject({
						identifier: z.string(),
						value: z.string().optional(),
					}),
				),
			}),
		}),
		z.looseObject({
			id: z.int(),
			name: z.string().nullish(),
			is_active: z.boolean().nullish(),
			is_invalid: z.boolean().nullish(),
			order: z.int().nullish(),
			updated_at: z.string().nullish(),
			criteria: z.json().nullish(),
			actions: z
				.array(
					z
						.looseObject({
							identifier: z.string(),
							value: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({ path: `/shipping-rules/rules`, method: 'POST', body: a.body }),
	),
	'shippingRules.ruleDelete': operation(
		'Delete a shipping rule',
		'destructive',
		z.strictObject({ rule_id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/shipping-rules/rules/${encodeURIComponent(a['rule_id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'shippingRules.updateAShippingRule': operation(
		'Update a shipping rule',
		'destructive',
		z.strictObject({
			rule_id: segment,
			body: z.strictObject({
				name: z.string().optional(),
				is_active: z.boolean().optional(),
				criteria: z
					.union([
						z.strictObject({
							is_and: z.boolean().optional(),
							conditions: z.array(
								z.strictObject({
									property: z.string(),
									operator: z.string(),
									compare_to: z.string().optional(),
								}),
							),
						}),
						z.string(),
					])
					.optional(),
				actions: z
					.array(
						z.strictObject({
							identifier: z.string(),
							value: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.int(),
			name: z.string().nullish(),
			is_active: z.boolean().nullish(),
			is_invalid: z.boolean().nullish(),
			order: z.int().nullish(),
			updated_at: z.string().nullish(),
			criteria: z.json().nullish(),
			actions: z
				.array(
					z
						.looseObject({
							identifier: z.string(),
							value: z.string().nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/shipping-rules/rules/${encodeURIComponent(a['rule_id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'support.carrierSupportContacts': operation(
		'Create carrier support contact',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				carrier_code: z.enum([
					'amazon',
					'bpost',
					'bol',
					'bring',
					'brt',
					'budbee',
					'cainiao',
					'chronopost',
					'colisprive',
					'colissimo',
					'colissimo_ec2c',
					'correos',
					'correos_express',
					'cirro',
					'dachser',
					'dbschenker',
					'delivengo',
					'der_kurier',
					'dp',
					'dhl',
					'dhl_de',
					'dhl_ecommerce',
					'dhl_freight',
					'dhl_gb',
					'dhl_parcel_gb',
					'dhl_parcel_iberia',
					'dhl_express',
					'dpd',
					'dpd_at',
					'dpd_fr',
					'dpd_gb',
					'dpd_local',
					'fadello',
					'fairsenden',
					'fedex',
					'fedexcrossborder',
					'fietskoeriers',
					'geodis',
					'gls_de',
					'gls_es',
					'gls_eu',
					'gls_it',
					'gls_nl',
					'glovo',
					'hermes_c2c_gb',
					'hermes_at',
					'hermes_de',
					'hermes_gb',
					'hived',
					'homerr',
					'hurby',
					'inpost_gb',
					'inpost_es',
					'inpost_it',
					'inpost_pl',
					'jongstra',
					'landmark',
					'lettresuivie',
					'mondial_relay',
					'mhi',
					'nacex',
					'ontime',
					'paack',
					'packs',
					'parcelforce',
					'mrw',
					'plx',
					'postat',
					'poste_italiane',
					'poste_it_delivery',
					'postnl',
					'postnl_fulfilment',
					'postnl_large',
					'postnord',
					'quicargo',
					'relais_colis',
					'rjpv2',
					'rjp',
					'royal_mail',
					'royal_mailv2',
					'sandd',
					'sendcloud',
					'seur',
					'skymail',
					'storeshippers',
					'tipsa',
					'transmission',
					'trunkrs',
					'ups',
					'van_straaten',
					'viatim',
					'ctt_express',
					'tnt_it',
					'yodel',
					'europaket',
					'spring',
					'evri_international',
					'asendia',
					'transforce',
					'dhl_2_man_handling',
				]),
				email: z.string(),
				language: z.enum([
					'de-de',
					'en-gb',
					'en-us',
					'es-es',
					'fr-fr',
					'nl-nl',
					'it-it',
				]),
			}),
		}),
		z.looseObject({
			id: z.int(),
			carrier_code: z.string().nullish(),
			email: z.string().nullish(),
			language: z.string().nullish(),
		}),
		(a) => ({
			path: `/dsf/carrier-support-contacts`,
			method: 'POST',
			body: a.body,
		}),
	),
	'support.carrierSupportContactsDelete': operation(
		'Delete a carrier support contact',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ status: z.literal(204) }),
		(a) => ({
			path: `/dsf/carrier-support-contacts/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			empty: 204,
		}),
	),
	'support.carrierSupportContactsPatch': operation(
		'Update a carrier support contact',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				email: z.string().optional(),
				language: z
					.enum(['de-de', 'en-gb', 'en-us', 'es-es', 'fr-fr', 'nl-nl', 'it-it'])
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.int(),
			carrier_code: z.string().nullish(),
			email: z.string().nullish(),
			language: z.string().nullish(),
		}),
		(a) => ({
			path: `/dsf/carrier-support-contacts/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'support.documentsGenerateClaimLetter': operation(
		'Create a claim letter',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				tracking_number: z.string(),
				items: z.array(
					z.strictObject({
						description: z.string(),
						quantity: z.int(),
						unit_price: z.number(),
					}),
				),
				currency_code: z.string(),
				tax_rate: z.number(),
				ticket_category: z.enum([
					'damaged',
					'lost',
					'unjust_return',
					'delivered_not_received',
				]),
				force: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			file_token: z.string(),
			preview_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/dsf/documents/generate/claim-letter`,
			method: 'POST',
			body: a.body,
		}),
	),
	'support.documentsGenerateInvoice': operation(
		'Create a sales invoice',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				tracking_number: z.string(),
				items: z.array(
					z.strictObject({
						description: z.string(),
						quantity: z.int(),
						unit_price: z.number(),
					}),
				),
				currency_code: z.string(),
				tax_rate: z.number(),
				company_logo_path: z.string().optional(),
				force: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			file_token: z.string(),
			preview_url: z.string().nullish(),
		}),
		(a) => ({
			path: `/dsf/documents/generate/invoice`,
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsAddressChange': operation(
		'Create a ticket for an address change',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.union([
				z.strictObject({
					tracking_number: z.string(),
					new_address: z.string(),
					additional_details: z.string().optional(),
				}),
				z.strictObject({
					tracking_number: z.string(),
					carrier_contract_id: z.int().optional(),
					new_address: z.string(),
					additional_details: z.string().optional(),
				}),
			]),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/address-change`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsDamage': operation(
		'Create a ticket for a damaged parcel',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.union([
				z.strictObject({
					tracking_number: z.string(),
					carrier_contract_id: z.int().optional(),
					contents_sales_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_purchase_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_description: z.string().optional(),
					parcel_exterior_description: z.string().optional(),
					additional_remarks: z.string().optional(),
					customer_confirmation: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					sales_invoice: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					purchase_invoice: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					exterior_photo: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					interior_photo: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					damage_photo_1: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					damage_photo_2: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					package_photo: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					entire_product_photo: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
				}),
				z.strictObject({
					tracking_number: z.string(),
					contents_sales_price: z.strictObject({
						price: z.number().optional(),
						currency: z.string().optional(),
					}),
					contents_purchase_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_description: z.string(),
					parcel_exterior_description: z.string(),
					additional_remarks: z.string(),
					customer_confirmation: z.strictObject({
						file_token: z.string().optional(),
					}),
					sales_invoice: z.strictObject({ file_token: z.string().optional() }),
					purchase_invoice: z.strictObject({
						file_token: z.string().optional(),
					}),
					exterior_photo: z.strictObject({ file_token: z.string().optional() }),
					interior_photo: z.strictObject({ file_token: z.string().optional() }),
					damage_photo_1: z.strictObject({ file_token: z.string().optional() }),
					damage_photo_2: z.strictObject({ file_token: z.string().optional() }),
					package_photo: z.strictObject({ file_token: z.string().optional() }),
					entire_product_photo: z.strictObject({
						file_token: z.string().optional(),
					}),
				}),
			]),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/damage`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsDelay': operation(
		'Create a ticket for a delayed parcel',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.strictObject({
				tracking_number: z.string(),
				contents_sales_price: z.strictObject({
					price: z.number().optional(),
					currency: z.string().optional(),
				}),
				contents_purchase_price: z
					.strictObject({
						price: z.number().optional(),
						currency: z.string().optional(),
					})
					.optional(),
				contents_description: z.string(),
				parcel_exterior_description: z.string(),
				sales_invoice: z.strictObject({ file_token: z.string().optional() }),
				purchase_invoice: z.strictObject({ file_token: z.string().optional() }),
			}),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/delay`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsDeliveredButNotReceived': operation(
		'Create a ticket for a delivered but not received parcel',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.union([
				z.strictObject({
					tracking_number: z.string(),
					carrier_contract_id: z.int().optional(),
					contents_sales_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_purchase_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_description: z.string().optional(),
					parcel_exterior_description: z.string().optional(),
					parcel_dimensions: z
						.strictObject({
							length: z.number(),
							width: z.number(),
							height: z.number(),
						})
						.optional(),
					additional_remarks: z.string().optional(),
					sales_invoice: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					purchase_invoice: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					carrier_claim_form: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
				}),
				z.strictObject({
					tracking_number: z.string(),
					contents_sales_price: z.strictObject({
						price: z.number().optional(),
						currency: z.string().optional(),
					}),
					contents_purchase_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_description: z.string(),
					parcel_exterior_description: z.string(),
					parcel_dimensions: z.strictObject({
						length: z.number(),
						width: z.number(),
						height: z.number(),
					}),
					additional_remarks: z.string(),
					sales_invoice: z.strictObject({ file_token: z.string().optional() }),
					purchase_invoice: z.strictObject({
						file_token: z.string().optional(),
					}),
					carrier_claim_form: z.strictObject({
						file_token: z.string().optional(),
					}),
				}),
			]),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/delivered-but-not-received`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsLateDelivery': operation(
		'Create a ticket for a late delivery',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.strictObject({
				tracking_number: z.string(),
				carrier_contract_id: z.int().optional(),
				additional_remarks: z.string().optional(),
			}),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/late-delivery`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsLost': operation(
		'Create a ticket for a lost parcel',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.union([
				z.strictObject({
					tracking_number: z.string(),
					carrier_contract_id: z.int().optional(),
					contents_sales_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_purchase_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_description: z.string().optional(),
					parcel_exterior_description: z.string().optional(),
					parcel_dimensions: z
						.strictObject({
							length: z.number(),
							width: z.number(),
							height: z.number(),
						})
						.optional(),
					additional_remarks: z.string().optional(),
					sales_invoice: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					purchase_invoice: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					customer_confirmation: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
					carrier_claim_form: z
						.strictObject({ file_token: z.string().optional() })
						.optional(),
				}),
				z.strictObject({
					tracking_number: z.string(),
					contents_sales_price: z.strictObject({
						price: z.number().optional(),
						currency: z.string().optional(),
					}),
					contents_purchase_price: z
						.strictObject({
							price: z.number().optional(),
							currency: z.string().optional(),
						})
						.optional(),
					contents_description: z.string(),
					parcel_exterior_description: z.string(),
					parcel_dimensions: z.strictObject({
						length: z.number(),
						width: z.number(),
						height: z.number(),
					}),
					additional_remarks: z.string(),
					sales_invoice: z.strictObject({ file_token: z.string().optional() }),
					purchase_invoice: z.strictObject({
						file_token: z.string().optional(),
					}),
					customer_confirmation: z.strictObject({
						file_token: z.string().optional(),
					}),
					carrier_claim_form: z.strictObject({
						file_token: z.string().optional(),
					}),
				}),
			]),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/lost`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsOther': operation(
		'Create a ticket for another issue',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.union([
				z.strictObject({
					tracking_number: z.string(),
					subject: z.string(),
					question: z.string(),
				}),
				z.strictObject({
					tracking_number: z.string(),
					carrier_contract_id: z.int().optional(),
					subject: z.string(),
					question: z.string(),
				}),
			]),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/other`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
	'support.ticketsUnjustReturn': operation(
		'Create a ticket for an unjustly returned parcel',
		'destructive',
		z.strictObject({
			is_portal_claim: z.boolean().optional(),
			body: z.union([
				z.strictObject({
					tracking_number: z.string(),
					carrier_contract_id: z.int().optional(),
					is_parcel_returned: z.boolean().optional(),
					additional_details: z.string().optional(),
				}),
				z.strictObject({
					tracking_number: z.string(),
					is_parcel_returned: z.boolean(),
					additional_details: z.string(),
				}),
			]),
		}),
		z.looseObject({ ticket_id: z.int() }),
		(a) => ({
			path: `/dsf/tickets/unjust-return`,
			query: { is_portal_claim: a['is_portal_claim'] },
			method: 'POST',
			body: a.body,
		}),
	),
};
export const sendcloudEndpoints = {
	organization: { get: operations['organization.get'].endpoint },
	analytics: {
		carrierTransitTimes: operations['analytics.carrierTransitTimes'].endpoint,
		shippingOptionTransitTimes:
			operations['analytics.shippingOptionTransitTimes'].endpoint,
	},
	brands: {
		allBrands: operations['brands.allBrands'].endpoint,
		brandById: operations['brands.brandById'].endpoint,
	},
	compat: {
		compatShippingOptions: operations['compat.compatShippingOptions'].endpoint,
	},
	contracts: {
		allContracts: operations['contracts.allContracts'].endpoint,
		allContractsSchemas: operations['contracts.allContractsSchemas'].endpoint,
		specificContract: operations['contracts.specificContract'].endpoint,
		contract: operations['contracts.contract'].endpoint,
		contractDelete: operations['contracts.contractDelete'].endpoint,
		createContract: operations['contracts.createContract'].endpoint,
	},
	cutOffTimes: {
		createACutOffTime: operations['cutOffTimes.createACutOffTime'].endpoint,
		retrieveACutOffTime: operations['cutOffTimes.retrieveACutOffTime'].endpoint,
		retrieveAListOfCutOffTimes:
			operations['cutOffTimes.retrieveAListOfCutOffTimes'].endpoint,
		updateACutOffTime: operations['cutOffTimes.updateACutOffTime'].endpoint,
	},
	dutiesAndTaxes: {
		createADutiesAndTaxesCalculation:
			operations['dutiesAndTaxes.createADutiesAndTaxesCalculation'].endpoint,
	},
	dynamicCheckout: {
		deliveryOptions: operations['dynamicCheckout.deliveryOptions'].endpoint,
	},
	events: { events: operations['events.events'].endpoint },
	exchangeRates: {
		exchangeRates: operations['exchangeRates.exchangeRates'].endpoint,
	},
	integrations: {
		listIntegrations: operations['integrations.listIntegrations'].endpoint,
		retrieveIntegration:
			operations['integrations.retrieveIntegration'].endpoint,
		retrieveIntegrationLogs:
			operations['integrations.retrieveIntegrationLogs'].endpoint,
		retrieveIntegrationsLogs:
			operations['integrations.retrieveIntegrationsLogs'].endpoint,
		shopOrderStatuses: operations['integrations.shopOrderStatuses'].endpoint,
		shopOrderStatusesMapping:
			operations['integrations.shopOrderStatusesMapping'].endpoint,
		createIntegrationLogs:
			operations['integrations.createIntegrationLogs'].endpoint,
		deleteIntegration: operations['integrations.deleteIntegration'].endpoint,
		updateIntegration: operations['integrations.updateIntegration'].endpoint,
	},
	invoiceItems: {
		invoiceItem: operations['invoiceItems.invoiceItem'].endpoint,
		invoiceItems: operations['invoiceItems.invoiceItems'].endpoint,
	},
	invoices: {
		invoice: operations['invoices.invoice'].endpoint,
		invoices: operations['invoices.invoices'].endpoint,
	},
	orders: {
		listOrders: operations['orders.listOrders'].endpoint,
		retrieveOrder: operations['orders.retrieveOrder'].endpoint,
		createOrders: operations['orders.createOrders'].endpoint,
		deleteOrder: operations['orders.deleteOrder'].endpoint,
		partialUpdateOrder: operations['orders.partialUpdateOrder'].endpoint,
	},
	parcelStatuses: {
		allParcelStatuses: operations['parcelStatuses.allParcelStatuses'].endpoint,
	},
	parcelTracking: {
		getParcelByTrackingNumber:
			operations['parcelTracking.getParcelByTrackingNumber'].endpoint,
		registerParcelForTracking:
			operations['parcelTracking.registerParcelForTracking'].endpoint,
	},
	pickups: {
		allPickups: operations['pickups.allPickups'].endpoint,
		pickup: operations['pickups.pickup'].endpoint,
		cancelPickup: operations['pickups.cancelPickup'].endpoint,
		pickupPost: operations['pickups.pickupPost'].endpoint,
	},
	reporting: {
		createParcelsReport: operations['reporting.createParcelsReport'].endpoint,
		retrieveParcelsReport:
			operations['reporting.retrieveParcelsReport'].endpoint,
	},
	returns: {
		returnsGetDetails: operations['returns.returnsGetDetails'].endpoint,
		returnsGetReturns: operations['returns.returnsGetReturns'].endpoint,
		returnsValidate: operations['returns.returnsValidate'].endpoint,
		returnsCancel: operations['returns.returnsCancel'].endpoint,
		returnsCreateNewReturn:
			operations['returns.returnsCreateNewReturn'].endpoint,
		returnsCreateNewReturnSynchronously:
			operations['returns.returnsCreateNewReturnSynchronously'].endpoint,
	},
	savedContacts: {
		savedContact: operations['savedContacts.savedContact'].endpoint,
		savedContactGet: operations['savedContacts.savedContactGet'].endpoint,
		savedContactPatch: operations['savedContacts.savedContactPatch'].endpoint,
		savedContacts: operations['savedContacts.savedContacts'].endpoint,
		savedContactDelete: operations['savedContacts.savedContactDelete'].endpoint,
	},
	senderAddresses: {
		allSenderAddresses:
			operations['senderAddresses.allSenderAddresses'].endpoint,
		senderAddressById: operations['senderAddresses.senderAddressById'].endpoint,
	},
	servicePoints: {
		checkAvailability: operations['servicePoints.checkAvailability'].endpoint,
		listServicePoints: operations['servicePoints.listServicePoints'].endpoint,
		servicePoint: operations['servicePoints.servicePoint'].endpoint,
	},
	shipments: {
		allShipments: operations['shipments.allShipments'].endpoint,
		returnPortalUrl: operations['shipments.returnPortalUrl'].endpoint,
		shipmentById: operations['shipments.shipmentById'].endpoint,
		validateAddress: operations['shipments.validateAddress'].endpoint,
		announceShipment: operations['shipments.announceShipment'].endpoint,
		announceShipmentWithRules:
			operations['shipments.announceShipmentWithRules'].endpoint,
		cancelShipment: operations['shipments.cancelShipment'].endpoint,
		createShipment: operations['shipments.createShipment'].endpoint,
		createShipmentWithRules:
			operations['shipments.createShipmentWithRules'].endpoint,
	},
	shippingDefaults: {
		retrieveYourShippingDefaults:
			operations['shippingDefaults.retrieveYourShippingDefaults'].endpoint,
		updateYourShippingDefaults:
			operations['shippingDefaults.updateYourShippingDefaults'].endpoint,
	},
	shippingOptions: {
		shippingOptions: operations['shippingOptions.shippingOptions'].endpoint,
	},
	shippingRules: {
		action: operations['shippingRules.action'].endpoint,
		condition: operations['shippingRules.condition'].endpoint,
		retrieveAListOfAvailableActions:
			operations['shippingRules.retrieveAListOfAvailableActions'].endpoint,
		retrieveAListOfAvailableConditions:
			operations['shippingRules.retrieveAListOfAvailableConditions'].endpoint,
		retrieveAListOfAvailableOperators:
			operations['shippingRules.retrieveAListOfAvailableOperators'].endpoint,
		retrieveAListOfShippingRules:
			operations['shippingRules.retrieveAListOfShippingRules'].endpoint,
		rule: operations['shippingRules.rule'].endpoint,
		createAShippingRule:
			operations['shippingRules.createAShippingRule'].endpoint,
		ruleDelete: operations['shippingRules.ruleDelete'].endpoint,
		updateAShippingRule:
			operations['shippingRules.updateAShippingRule'].endpoint,
	},
	support: {
		carrierSupportContactsGet:
			operations['support.carrierSupportContactsGet'].endpoint,
		requestedData: operations['support.requestedData'].endpoint,
		tickets: operations['support.tickets'].endpoint,
		ticketsId: operations['support.ticketsId'].endpoint,
		carrierSupportContacts:
			operations['support.carrierSupportContacts'].endpoint,
		carrierSupportContactsDelete:
			operations['support.carrierSupportContactsDelete'].endpoint,
		carrierSupportContactsPatch:
			operations['support.carrierSupportContactsPatch'].endpoint,
		documentsGenerateClaimLetter:
			operations['support.documentsGenerateClaimLetter'].endpoint,
		documentsGenerateInvoice:
			operations['support.documentsGenerateInvoice'].endpoint,
		ticketsAddressChange: operations['support.ticketsAddressChange'].endpoint,
		ticketsDamage: operations['support.ticketsDamage'].endpoint,
		ticketsDelay: operations['support.ticketsDelay'].endpoint,
		ticketsDeliveredButNotReceived:
			operations['support.ticketsDeliveredButNotReceived'].endpoint,
		ticketsLateDelivery: operations['support.ticketsLateDelivery'].endpoint,
		ticketsLost: operations['support.ticketsLost'].endpoint,
		ticketsOther: operations['support.ticketsOther'].endpoint,
		ticketsUnjustReturn: operations['support.ticketsUnjustReturn'].endpoint,
	},
	user: { userAuthMetadata: operations['user.userAuthMetadata'].endpoint },
	carriersDp: {
		dpCarrierFinalizeOrder:
			operations['carriersDp.dpCarrierFinalizeOrder'].endpoint,
	},
	shipAnOrder: {
		createLabelsAsync: operations['shipAnOrder.createLabelsAsync'].endpoint,
		createLabelsSync: operations['shipAnOrder.createLabelsSync'].endpoint,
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
export const sendcloudEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const sendcloudEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const sendcloudEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const sendcloudEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
