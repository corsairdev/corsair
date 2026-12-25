import { z } from 'zod';

// Vendors assign both string and numeric identifiers. Each path value occupies one segment.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
const contactRef = z.enum(['email', 'uuid', 'phone']);
export const rdstationEndpointInputSchemas = {
	'subscriptions.create': z.strictObject({
		body: z.strictObject({
			event_type: z.enum([
				'WEBHOOK.CONVERTED',
				'WEBHOOK.MARKED_OPPORTUNITY',
				'crm_deal_created',
				'crm_deal_updated',
				'crm_deal_deleted',
			]),
			entity_type: z.enum(['CONTACT']),
			event_identifiers: z.array(z.string()).optional(),
			url: z.url().refine((v) => {
				try {
					return !new URL(v).href.includes('***');
				} catch {
					return false;
				}
			}),
			http_method: z.enum(['POST']),
			include_relations: z.array(z.string()).optional(),
			auth_header: z.string().optional(),
			auth_key: z.string().optional(),
		}),
	}),
	'subscriptions.list': z.strictObject({}),
	'subscriptions.get': z.strictObject({ uuid: segment }),
	'subscriptions.replace': z.strictObject({
		uuid: segment,
		body: z.strictObject({
			event_type: z.enum([
				'WEBHOOK.CONVERTED',
				'WEBHOOK.MARKED_OPPORTUNITY',
				'crm_deal_created',
				'crm_deal_updated',
				'crm_deal_deleted',
			]),
			entity_type: z.enum(['CONTACT']),
			event_identifiers: z.array(z.string()).optional(),
			url: z.url().refine((v) => {
				try {
					return !new URL(v).href.includes('***');
				} catch {
					return false;
				}
			}),
			http_method: z.enum(['POST']),
			include_relations: z.array(z.string()).optional(),
			auth_header: z.string().optional(),
			auth_key: z.string().optional(),
		}),
	}),
	'subscriptions.delete': z.strictObject({ uuid: segment }),
	'contacts.get': z.strictObject({ identifier: contactRef, value: segment }),
	'contacts.create': z.strictObject({
		body: z
			.strictObject({
				name: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				job_title: z.string().optional(),
				birthdate: z.string().optional(),
				bio: z.string().optional(),
				website: z.string().optional(),
				personal_phone: z.string().optional(),
				mobile_phone: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				country: z.string().optional(),
				twitter: z.string().optional(),
				facebook: z.string().optional(),
				linkedin: z.string().optional(),
				tags: z.array(z.string()).optional(),
				legal_bases: z
					.array(
						z.strictObject({
							category: z.string().optional(),
							type: z.string().optional(),
							status: z.string().optional(),
						}),
					)
					.optional(),
			})
			.catchall(z.json())
			.refine((v) =>
				Object.keys(v).every(
					(k) =>
						k in
							{
								name: 1,
								email: 1,
								phone: 1,
								job_title: 1,
								birthdate: 1,
								bio: 1,
								website: 1,
								personal_phone: 1,
								mobile_phone: 1,
								city: 1,
								state: 1,
								country: 1,
								twitter: 1,
								facebook: 1,
								linkedin: 1,
								tags: 1,
								legal_bases: 1,
							} || k.startsWith('cf_'),
				),
			)
			.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
	}),
	'contacts.update': z.strictObject({
		identifier: contactRef,
		value: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				job_title: z.string().optional(),
				birthdate: z.string().optional(),
				bio: z.string().optional(),
				website: z.string().optional(),
				personal_phone: z.string().optional(),
				mobile_phone: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				country: z.string().optional(),
				twitter: z.string().optional(),
				facebook: z.string().optional(),
				linkedin: z.string().optional(),
				legal_bases: z
					.array(
						z.strictObject({
							category: z.string().optional(),
							type: z.string().optional(),
							status: z.string().optional(),
						}),
					)
					.optional(),
			})
			.catchall(z.json())
			.refine((v) =>
				Object.keys(v).every(
					(k) =>
						k in
							{
								name: 1,
								email: 1,
								phone: 1,
								job_title: 1,
								birthdate: 1,
								bio: 1,
								website: 1,
								personal_phone: 1,
								mobile_phone: 1,
								city: 1,
								state: 1,
								country: 1,
								twitter: 1,
								facebook: 1,
								linkedin: 1,
								legal_bases: 1,
							} || k.startsWith('cf_'),
				),
			),
	}),
	'contacts.replaceTags': z.strictObject({
		identifier: contactRef,
		value: segment,
		body: z.strictObject({ tags: z.array(z.string()) }),
	}),
	'contacts.delete': z.strictObject({ identifier: contactRef, value: segment }),
	'contacts.addTags': z.strictObject({
		identifier: contactRef,
		value: segment,
		body: z.strictObject({ tags: z.array(z.string()) }),
	}),
	'contacts.listEvents': z.strictObject({
		uuid: segment,
		event_type: z.enum(['CONVERSION', 'OPPORTUNITY']),
		order: z.enum(['created_at:asc', 'created_at:desc']).optional(),
		page: z.number().int().positive().optional(),
	}),
	'funnels.get': z.strictObject({ identifier: contactRef, value: segment }),
	'funnels.update': z.strictObject({
		identifier: contactRef,
		value: segment,
		body: z.strictObject({
			lifecycle_stage: z.string().optional(),
			opportunity: z.boolean().optional(),
			contact_owner_email: z
				.string()
				.nullable()
				.optional()
				.describe('Null removes the owner.'),
		}),
	}),
	'segments.listContacts': z.strictObject({
		id: segment,
		page: z.number().int().positive().optional(),
		page_size: z.number().int().positive().optional(),
		order: z.string().optional(),
	}),
	'workflows.addLeads': z.strictObject({
		id: segment,
		body: z.strictObject({ leads: z.array(z.string()) }),
	}),
	'analytics.emails': z.strictObject({
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		campaign_id: z.array(identifier).optional(),
	}),
	'analytics.workflowEmails': z.strictObject({
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		workflow_id: z.array(identifier).optional(),
	}),
	'analytics.funnel': z.strictObject({
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		grouped_by: z.enum(['daily', 'weekly', 'monthly']).optional(),
	}),
	'analytics.conversions': z.strictObject({
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		'assets_type[]': z
			.array(z.enum(['LandingPage', 'Popup', 'Forms']))
			.optional(),
		asset_id: z.array(identifier).optional(),
	}),
	'events.convert': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('CONVERSION'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					conversion_identifier: z.string(),
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					job_title: z.string().optional(),
					state: z.string().optional(),
					city: z.string().optional(),
					country: z.string().optional(),
					personal_phone: z.string().optional(),
					mobile_phone: z.string().optional(),
					twitter: z.string().optional(),
					facebook: z.string().optional(),
					linkedin: z.string().optional(),
					website: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					company_address: z.string().optional(),
					client_tracking_id: identifier.optional(),
					traffic_source: z.string().optional(),
					traffic_medium: z.string().optional(),
					traffic_campaign: z.string().optional(),
					traffic_value: z.string().optional(),
					available_for_mailing: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					cf_custom_field_name: z.string().optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.markOpportunity': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('OPPORTUNITY'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					funnel_name: z.string(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.recordSale': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('SALE'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					funnel_name: z.string(),
					value: z.number().optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.loseOpportunity': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('OPPORTUNITY_LOST'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					funnel_name: z.string(),
					reason: z.string(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.startCheckout': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_CHECKOUT_STARTED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					checkout_url: z.string(),
					currency: z.enum([
						'BRL',
						'USD',
						'COP',
						'MXN',
						'EUR',
						'ARS',
						'CLP',
						'PEN',
						'UYU',
						'CAD',
					]),
					price: z.number(),
					total_items: z.number(),
					line_items: z
						.array(
							z.strictObject({
								product_id: identifier,
								product_title: z.string(),
								product_url: z.string().optional(),
								variant_id: identifier.optional(),
								variant_title: z.string().optional(),
								sku: z.string().optional(),
								price: z.number(),
								quantity: z.number(),
								image_url: z.string().optional(),
								categories: z.array(z.string()).optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.abandonCart': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_CART_ABANDONED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					checkout_url: z.string(),
					currency: z.enum([
						'BRL',
						'USD',
						'COP',
						'MXN',
						'EUR',
						'ARS',
						'CLP',
						'PEN',
						'UYU',
						'CAD',
					]),
					price: z.number(),
					total_items: z.number(),
					line_items: z
						.array(
							z.strictObject({
								product_id: identifier,
								product_title: z.string(),
								product_url: z.string().optional(),
								variant_id: identifier.optional(),
								variant_title: z.string().optional(),
								sku: z.string().optional(),
								price: z.number(),
								quantity: z.number(),
								image_url: z.string().optional(),
								categories: z.array(z.string()).optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.placeOrder': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_ORDER_PLACED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					checkout_identifier: z.string().optional(),
					currency: z.enum([
						'BRL',
						'USD',
						'COP',
						'MXN',
						'EUR',
						'ARS',
						'CLP',
						'PEN',
						'UYU',
						'CAD',
					]),
					price: z.number(),
					shipping_price: z.number().optional(),
					shipping_city: z.string().optional(),
					shipping_state: z.string().optional(),
					shipping_country: z.string().optional(),
					total_items: z.number(),
					order_url: z.string().optional(),
					line_items: z
						.array(
							z.strictObject({
								product_id: identifier,
								product_title: z.string(),
								product_url: z.string().optional(),
								variant_id: identifier.optional(),
								variant_title: z.string().optional(),
								sku: z.string().optional(),
								price: z.number(),
								quantity: z.number(),
								image_url: z.string().optional(),
								categories: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					payment_methods: z.array(z.string()).optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.markOrderPaid': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_ORDER_PAID'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					currency: z.enum([
						'BRL',
						'USD',
						'COP',
						'MXN',
						'EUR',
						'ARS',
						'CLP',
						'PEN',
						'UYU',
						'CAD',
					]),
					price: z.number(),
					shipping_price: z.number().optional(),
					shipping_city: z.string().optional(),
					shipping_state: z.string().optional(),
					shipping_country: z.string().optional(),
					total_items: z.number(),
					order_url: z.string().optional(),
					line_items: z
						.array(
							z.strictObject({
								product_id: identifier,
								product_title: z.string(),
								product_url: z.string().optional(),
								variant_id: identifier.optional(),
								variant_title: z.string().optional(),
								sku: z.string().optional(),
								price: z.number(),
								quantity: z.number(),
								image_url: z.string().optional(),
								categories: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					payment_methods: z.array(z.string()).optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.cancelOrder': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_ORDER_CANCELLED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					cancel_reason: z
						.enum(['customer', 'fraud', 'inventory', 'declined', 'other'])
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.recordRefund': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_ORDER_REFUNDED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					currency: z.enum([
						'BRL',
						'USD',
						'COP',
						'MXN',
						'EUR',
						'ARS',
						'CLP',
						'PEN',
						'UYU',
						'CAD',
					]),
					price: z.number(),
					total_items: z.number(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.fulfillOrder': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_ORDER_FULFILLED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					order_identifier: z.string().optional(),
					tracking_company: z.string().optional(),
					tracking_code: z.string().optional(),
					tracking_url: z.string().optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.deliverShipment': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('ECOMMERCE_SHIPMENT_DELIVERED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					identifier: z.string(),
					mobile_phone: z.string().optional(),
					personal_phone: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					order_identifier: z.string(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.startChat': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('CHAT_STARTED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					chat_subject: z.string(),
					cf_chat_status: z.string(),
					cf_chat_type: z.string().optional(),
					cf_birthdate: z.string().optional(),
					cf_gender: z.string().optional(),
					name: z.string().optional(),
					email: z.string().optional(),
					phone: z.string().optional(),
					job_title: z.string().optional(),
					personal_phone: z.string().optional(),
					mobile_phone: z.string().optional(),
					twitter: z.string().optional(),
					facebook: z.string().optional(),
					linkedin: z.string().optional(),
					website: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.finishChat': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('CHAT_FINISHED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					chat_subject: z.string().optional(),
					cf_chat_status: z.string(),
					cf_chat_transcript_message: z.string(),
					cf_chat_type: z.string().optional(),
					cf_birthdate: z.string().optional(),
					cf_gender: z.string().optional(),
					name: z.string().optional(),
					email: z.string().optional(),
					phone: z.string().optional(),
					job_title: z.string().optional(),
					personal_phone: z.string().optional(),
					mobile_phone: z.string().optional(),
					twitter: z.string().optional(),
					facebook: z.string().optional(),
					linkedin: z.string().optional(),
					website: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'conversions.submitWithKey': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('CONVERSION'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					conversion_identifier: z.string(),
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					job_title: z.string().optional(),
					state: z.string().optional(),
					city: z.string().optional(),
					country: z.string().optional(),
					personal_phone: z.string().optional(),
					mobile_phone: z.string().optional(),
					twitter: z.string().optional(),
					facebook: z.string().optional(),
					linkedin: z.string().optional(),
					website: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					company_address: z.string().optional(),
					client_tracking_id: identifier.optional(),
					traffic_source: z.string().optional(),
					traffic_medium: z.string().optional(),
					traffic_campaign: z.string().optional(),
					traffic_value: z.string().optional(),
					available_for_mailing: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
					cf_custom_field_name: z.string().optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'catalogs.list': z.strictObject({}),
	'catalogs.get': z.strictObject({ feedId: segment }),
	'catalogs.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			url: z.url().refine((v) => {
				try {
					return !new URL(v).href.includes('***');
				} catch {
					return false;
				}
			}),
			format: z.enum(['xml', 'json', 'google_shopping']),
			username: z.string().optional(),
			password: z.string().optional(),
		}),
	}),
	'catalogs.update': z.strictObject({
		feedId: segment,
		body: z.strictObject({
			name: z.string(),
			url: z.url().refine((v) => {
				try {
					return !new URL(v).href.includes('***');
				} catch {
					return false;
				}
			}),
			format: z.enum(['xml', 'json', 'google_shopping']),
			username: z.string().optional(),
			password: z.string().optional(),
		}),
	}),
	'catalogs.delete': z.strictObject({ feedId: segment }),
	'fields.list': z.strictObject({}),
	'fields.create': z.strictObject({
		body: z.strictObject({
			api_identifier: z.string(),
			data_type: z.enum(['STRING', 'INTEGER', 'BOOLEAN', 'STRING[]']),
			name: z.record(z.string(), z.string()),
			label: z.record(z.string(), z.string()),
			presentation_type: z.enum([
				'TEXT_INPUT',
				'EMAIL_INPUT',
				'COMBO_BOX',
				'URL_INPUT',
				'TEXT_AREA',
				'RADIO_BUTTON',
				'PHONE_INPUT',
				'NUMBER_INPUT',
				'CHECK_BOX',
				'MULTIPLE_CHOICE',
			]),
			validation_rules: z
				.strictObject({
					valid_options: z
						.array(
							z.strictObject({
								value: z.string().optional(),
								label: z.record(z.string(), z.string()).optional(),
							}),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'fields.update': z.strictObject({
		uuid: segment,
		body: z.strictObject({
			data_type: z.enum(['STRING', 'INTEGER', 'BOOLEAN', 'STRING[]']),
			name: z.record(z.string(), z.string()),
			label: z.record(z.string(), z.string()),
			presentation_type: z.enum([
				'TEXT_INPUT',
				'EMAIL_INPUT',
				'COMBO_BOX',
				'URL_INPUT',
				'TEXT_AREA',
				'RADIO_BUTTON',
				'PHONE_INPUT',
				'NUMBER_INPUT',
				'CHECK_BOX',
				'MULTIPLE_CHOICE',
			]),
			validation_rules: z
				.strictObject({
					valid_options: z
						.array(
							z.strictObject({
								value: z.string().optional(),
								label: z.record(z.string(), z.string()).optional(),
							}),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'fields.delete': z.strictObject({ uuid: segment }),
	'segments.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().positive().optional(),
		order: z.string().optional(),
	}),
	'workflows.list': z.strictObject({
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		ids: z.array(identifier).optional(),
		order: z
			.array(
				z.enum([
					'name',
					'created_at',
					'updated_at',
					'user_email_created',
					'user_email_updated',
				]),
			)
			.optional(),
	}),
	'workflows.get': z.strictObject({ id: segment }),
	'emails.list': z.strictObject({
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		query: z.string().optional(),
		ids: z.array(identifier).optional(),
		types: z
			.array(z.enum(['CAMPAIGN_EMAIL', 'CAMPAIGN_AB_EMAIL', 'WORKFLOW_EMAIL']))
			.optional(),
	}),
	'emails.get': z.strictObject({ id: segment }),
	'landingPages.list': z.strictObject({
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		search: z.string().optional(),
		ids: z.array(identifier).optional(),
		order: z.array(z.enum(['created_at', 'updated_at', 'title'])).optional(),
	}),
	'popups.list': z.strictObject({
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		search: z.string().optional(),
		ids: z.array(identifier).optional(),
		order: z.array(z.enum(['created_at', 'updated_at', 'title'])).optional(),
		trigger: z
			.array(z.enum(['FLOATING_BUTTON', 'EXIT_INTENT', 'SCROLL']))
			.optional(),
	}),
	'forms.list': z.strictObject({
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		search: z.string().optional(),
		ids: z.array(identifier).optional(),
		order: z.array(z.enum(['created_at', 'updated_at', 'title'])).optional(),
	}),
	'campaigns.list': z.strictObject({
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		order: z.string().optional(),
		ids: identifier.optional(),
		search: z.string().optional(),
	}),
	'campaigns.get': z.strictObject({ id: segment }),
	'campaigns.listItems': z.strictObject({
		id: segment,
		page_size: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		page: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9][0-9]*$/)])
			.optional(),
		order: z.string().optional(),
		ids: identifier.optional(),
		item_type: z.string().optional(),
	}),
	'events.finishCall': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('CALL_FINISHED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					name: z.string().optional(),
					email: z.string().optional(),
					phone: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					job_title: z.string().optional(),
					personal_phone: z.string().optional(),
					call_user_email: z.string().optional(),
					call_from_number: z.string(),
					call_started_at: z.string().optional(),
					call_duration: z.string().optional(),
					call_type: z.string().optional(),
					call_status: z.string(),
					call_status_description: z.string().optional(),
					call_phone_type: z.string().optional(),
					call_carrier: z.string().optional(),
					call_record: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.startPlayback': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('MEDIA_PLAYBACK_STARTED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					job_title: z.string().optional(),
					personal_phone: z.string().optional(),
					mobile_phone: z.string().optional(),
					twitter: z.string().optional(),
					facebook: z.string().optional(),
					linkedin: z.string().optional(),
					website: z.string().optional(),
					media_type: z.string(),
					media_metadata: z.string().optional(),
					media_recorded_content: z.boolean().optional(),
					media_identifier: z.string(),
					media_category: z.string().optional(),
					media_duration: z.number().optional(),
					media_published_date_timestamp: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.stopPlayback': z.strictObject({
		body: z.strictObject({
			event_type: z.literal('MEDIA_PLAYBACK_STOPPED'),
			event_family: z.literal('CDP'),
			payload: z
				.looseObject({
					email: z.string().optional(),
					phone: z.string().optional(),
					name: z.string().optional(),
					company_name: z.string().optional(),
					company_site: z.string().optional(),
					job_title: z.string().optional(),
					personal_phone: z.string().optional(),
					mobile_phone: z.string().optional(),
					twitter: z.string().optional(),
					facebook: z.string().optional(),
					linkedin: z.string().optional(),
					website: z.string().optional(),
					media_type: z.string(),
					media_metadata: z.string().optional(),
					media_recorded_content: z.boolean().optional(),
					media_identifier: z.string(),
					media_category: z.string().optional(),
					media_duration: z.number().optional(),
					media_published_date_timestamp: z.string().optional(),
					media_finished: z.boolean().optional(),
					media_user_interaction_duration: z.number().optional(),
					media_user_interaction_percentage: z.number().optional(),
					media_user_interaction_date_timestamp: z.string().optional(),
					legal_bases: z
						.array(
							z.strictObject({
								category: z.string().optional(),
								type: z.string().optional(),
								status: z.string().optional(),
							}),
						)
						.optional(),
				})
				.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
		}),
	}),
	'events.submitBatch': z.strictObject({
		body: z
			.array(
				z.union([
					z.strictObject({
						event_type: z.literal('CONVERSION'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								conversion_identifier: z.string(),
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								job_title: z.string().optional(),
								state: z.string().optional(),
								city: z.string().optional(),
								country: z.string().optional(),
								personal_phone: z.string().optional(),
								mobile_phone: z.string().optional(),
								twitter: z.string().optional(),
								facebook: z.string().optional(),
								linkedin: z.string().optional(),
								website: z.string().optional(),
								company_name: z.string().optional(),
								company_site: z.string().optional(),
								company_address: z.string().optional(),
								client_tracking_id: identifier.optional(),
								traffic_source: z.string().optional(),
								traffic_medium: z.string().optional(),
								traffic_campaign: z.string().optional(),
								traffic_value: z.string().optional(),
								available_for_mailing: z.boolean().optional(),
								tags: z.array(z.string()).optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								cf_custom_field_name: z.string().optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('OPPORTUNITY'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								funnel_name: z.string(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('SALE'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								funnel_name: z.string(),
								value: z.number().optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('OPPORTUNITY_LOST'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								funnel_name: z.string(),
								reason: z.string(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_CHECKOUT_STARTED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								checkout_url: z.string(),
								currency: z.enum([
									'BRL',
									'USD',
									'COP',
									'MXN',
									'EUR',
									'ARS',
									'CLP',
									'PEN',
									'UYU',
									'CAD',
								]),
								price: z.number(),
								total_items: z.number(),
								line_items: z
									.array(
										z.strictObject({
											product_id: identifier,
											product_title: z.string(),
											product_url: z.string().optional(),
											variant_id: identifier.optional(),
											variant_title: z.string().optional(),
											sku: z.string().optional(),
											price: z.number(),
											quantity: z.number(),
											image_url: z.string().optional(),
											categories: z.array(z.string()).optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_CART_ABANDONED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								checkout_url: z.string(),
								currency: z.enum([
									'BRL',
									'USD',
									'COP',
									'MXN',
									'EUR',
									'ARS',
									'CLP',
									'PEN',
									'UYU',
									'CAD',
								]),
								price: z.number(),
								total_items: z.number(),
								line_items: z
									.array(
										z.strictObject({
											product_id: identifier,
											product_title: z.string(),
											product_url: z.string().optional(),
											variant_id: identifier.optional(),
											variant_title: z.string().optional(),
											sku: z.string().optional(),
											price: z.number(),
											quantity: z.number(),
											image_url: z.string().optional(),
											categories: z.array(z.string()).optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_ORDER_PLACED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								checkout_identifier: z.string().optional(),
								currency: z.enum([
									'BRL',
									'USD',
									'COP',
									'MXN',
									'EUR',
									'ARS',
									'CLP',
									'PEN',
									'UYU',
									'CAD',
								]),
								price: z.number(),
								shipping_price: z.number().optional(),
								shipping_city: z.string().optional(),
								shipping_state: z.string().optional(),
								shipping_country: z.string().optional(),
								total_items: z.number(),
								order_url: z.string().optional(),
								line_items: z
									.array(
										z.strictObject({
											product_id: identifier,
											product_title: z.string(),
											product_url: z.string().optional(),
											variant_id: identifier.optional(),
											variant_title: z.string().optional(),
											sku: z.string().optional(),
											price: z.number(),
											quantity: z.number(),
											image_url: z.string().optional(),
											categories: z.array(z.string()).optional(),
										}),
									)
									.optional(),
								payment_methods: z.array(z.string()).optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_ORDER_PAID'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								currency: z.enum([
									'BRL',
									'USD',
									'COP',
									'MXN',
									'EUR',
									'ARS',
									'CLP',
									'PEN',
									'UYU',
									'CAD',
								]),
								price: z.number(),
								shipping_price: z.number().optional(),
								shipping_city: z.string().optional(),
								shipping_state: z.string().optional(),
								shipping_country: z.string().optional(),
								total_items: z.number(),
								order_url: z.string().optional(),
								line_items: z
									.array(
										z.strictObject({
											product_id: identifier,
											product_title: z.string(),
											product_url: z.string().optional(),
											variant_id: identifier.optional(),
											variant_title: z.string().optional(),
											sku: z.string().optional(),
											price: z.number(),
											quantity: z.number(),
											image_url: z.string().optional(),
											categories: z.array(z.string()).optional(),
										}),
									)
									.optional(),
								payment_methods: z.array(z.string()).optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_ORDER_CANCELLED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								cancel_reason: z
									.enum(['customer', 'fraud', 'inventory', 'declined', 'other'])
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_ORDER_REFUNDED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								currency: z.enum([
									'BRL',
									'USD',
									'COP',
									'MXN',
									'EUR',
									'ARS',
									'CLP',
									'PEN',
									'UYU',
									'CAD',
								]),
								price: z.number(),
								total_items: z.number(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_ORDER_FULFILLED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								order_identifier: z.string().optional(),
								tracking_company: z.string().optional(),
								tracking_code: z.string().optional(),
								tracking_url: z.string().optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('ECOMMERCE_SHIPMENT_DELIVERED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								identifier: z.string(),
								mobile_phone: z.string().optional(),
								personal_phone: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
								order_identifier: z.string(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('CHAT_STARTED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								chat_subject: z.string(),
								cf_chat_status: z.string(),
								cf_chat_type: z.string().optional(),
								cf_birthdate: z.string().optional(),
								cf_gender: z.string().optional(),
								name: z.string().optional(),
								email: z.string().optional(),
								phone: z.string().optional(),
								job_title: z.string().optional(),
								personal_phone: z.string().optional(),
								mobile_phone: z.string().optional(),
								twitter: z.string().optional(),
								facebook: z.string().optional(),
								linkedin: z.string().optional(),
								website: z.string().optional(),
								company_name: z.string().optional(),
								company_site: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('CHAT_FINISHED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								chat_subject: z.string().optional(),
								cf_chat_status: z.string(),
								cf_chat_transcript_message: z.string(),
								cf_chat_type: z.string().optional(),
								cf_birthdate: z.string().optional(),
								cf_gender: z.string().optional(),
								name: z.string().optional(),
								email: z.string().optional(),
								phone: z.string().optional(),
								job_title: z.string().optional(),
								personal_phone: z.string().optional(),
								mobile_phone: z.string().optional(),
								twitter: z.string().optional(),
								facebook: z.string().optional(),
								linkedin: z.string().optional(),
								website: z.string().optional(),
								company_name: z.string().optional(),
								company_site: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('CALL_FINISHED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								name: z.string().optional(),
								email: z.string().optional(),
								phone: z.string().optional(),
								company_name: z.string().optional(),
								company_site: z.string().optional(),
								job_title: z.string().optional(),
								personal_phone: z.string().optional(),
								call_user_email: z.string().optional(),
								call_from_number: z.string(),
								call_started_at: z.string().optional(),
								call_duration: z.string().optional(),
								call_type: z.string().optional(),
								call_status: z.string(),
								call_status_description: z.string().optional(),
								call_phone_type: z.string().optional(),
								call_carrier: z.string().optional(),
								call_record: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('MEDIA_PLAYBACK_STARTED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								company_name: z.string().optional(),
								company_site: z.string().optional(),
								job_title: z.string().optional(),
								personal_phone: z.string().optional(),
								mobile_phone: z.string().optional(),
								twitter: z.string().optional(),
								facebook: z.string().optional(),
								linkedin: z.string().optional(),
								website: z.string().optional(),
								media_type: z.string(),
								media_metadata: z.string().optional(),
								media_recorded_content: z.boolean().optional(),
								media_identifier: z.string(),
								media_category: z.string().optional(),
								media_duration: z.number().optional(),
								media_published_date_timestamp: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
					z.strictObject({
						event_type: z.literal('MEDIA_PLAYBACK_STOPPED'),
						event_family: z.literal('CDP'),
						payload: z
							.looseObject({
								email: z.string().optional(),
								phone: z.string().optional(),
								name: z.string().optional(),
								company_name: z.string().optional(),
								company_site: z.string().optional(),
								job_title: z.string().optional(),
								personal_phone: z.string().optional(),
								mobile_phone: z.string().optional(),
								twitter: z.string().optional(),
								facebook: z.string().optional(),
								linkedin: z.string().optional(),
								website: z.string().optional(),
								media_type: z.string(),
								media_metadata: z.string().optional(),
								media_recorded_content: z.boolean().optional(),
								media_identifier: z.string(),
								media_category: z.string().optional(),
								media_duration: z.number().optional(),
								media_published_date_timestamp: z.string().optional(),
								media_finished: z.boolean().optional(),
								media_user_interaction_duration: z.number().optional(),
								media_user_interaction_percentage: z.number().optional(),
								media_user_interaction_date_timestamp: z.string().optional(),
								legal_bases: z
									.array(
										z.strictObject({
											category: z.string().optional(),
											type: z.string().optional(),
											status: z.string().optional(),
										}),
									)
									.optional(),
							})
							.refine((v) => Boolean(v.email || v.phone), { path: ['email'] }),
					}),
				]),
			)
			.min(1)
			.refine((v) => Buffer.byteLength(JSON.stringify(v)) <= 200000),
	}),
};
export const rdstationEndpointOutputSchemas = {
	'subscriptions.create': z.looseObject({
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		event_identifiers: z.array(z.string()).nullish(),
		event_type: z.string().nullish(),
		entity_type: z.string().nullish(),
		http_method: z.string().nullish(),
		include_relations: z.array(z.string()).nullish(),
		platform_account_id: reference.nullish(),
		source: z.string().nullish(),
		status: z.string().nullish(),
		url: z.string().nullish(),
		uuid: reference.nullish(),
	}),
	'subscriptions.list': z.looseObject({
		webhooks: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				event_identifiers: z.array(z.string()).nullish(),
				event_type: z.string().nullish(),
				http_method: z.string().nullish(),
				include_relations: z.array(z.string()).nullish(),
				platform_account_id: reference.nullish(),
				source: z.string().nullish(),
				status: z.string().nullish(),
				url: z.string().nullish(),
				entity_type: z.string().nullish(),
				uuid: reference.nullish(),
			}),
		),
	}),
	'subscriptions.get': z.looseObject({
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		event_identifiers: z.array(z.string()).nullish(),
		event_type: z.string().nullish(),
		http_method: z.string().nullish(),
		include_relations: z.array(z.string()).nullish(),
		platform_account_id: reference.nullish(),
		source: z.string().nullish(),
		status: z.string().nullish(),
		url: z.string().nullish(),
		entity_type: z.string().nullish(),
		uuid: reference.nullish(),
	}),
	'subscriptions.replace': z.looseObject({
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		event_identifiers: z.array(z.string()).nullish(),
		event_type: z.string().nullish(),
		entity_type: z.string().nullish(),
		http_method: z.string().nullish(),
		include_relations: z.array(z.string()).nullish(),
		platform_account_id: reference.nullish(),
		source: z.string().nullish(),
		status: z.string().nullish(),
		url: z.string().nullish(),
		uuid: reference.nullish(),
	}),
	'subscriptions.delete': z.null(),
	'contacts.get': z.looseObject({
		uuid: identifier,
		name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		job_title: z.string().nullish(),
		birthdate: z.string().nullish(),
		bio: z.string().nullish(),
		website: z.string().nullish(),
		personal_phone: z.string().nullish(),
		mobile_phone: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		country: z.string().nullish(),
		twitter: z.string().nullish(),
		facebook: z.string().nullish(),
		linkedin: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		extra_emails: z.array(z.string()).nullish(),
		legal_bases: z
			.array(
				z.looseObject({
					category: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					rel: z.string().nullish(),
					href: z.string().nullish(),
					media: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.create': z.looseObject({
		uuid: reference.nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		job_title: z.string().nullish(),
		birthdate: z.string().nullish(),
		bio: z.string().nullish(),
		website: z.string().nullish(),
		personal_phone: z.string().nullish(),
		mobile_phone: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		country: z.string().nullish(),
		twitter: z.string().nullish(),
		facebook: z.string().nullish(),
		linkedin: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		extra_emails: z.array(z.string()).nullish(),
		legal_bases: z
			.array(
				z.looseObject({
					category: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					rel: z.string().nullish(),
					href: z.string().nullish(),
					media: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.update': z.looseObject({
		uuid: reference.nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		job_title: z.string().nullish(),
		birthdate: z.string().nullish(),
		bio: z.string().nullish(),
		website: z.string().nullish(),
		personal_phone: z.string().nullish(),
		mobile_phone: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		country: z.string().nullish(),
		twitter: z.string().nullish(),
		facebook: z.string().nullish(),
		linkedin: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		extra_emails: z.array(z.string()).nullish(),
		legal_bases: z
			.array(
				z.looseObject({
					category: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					rel: z.string().nullish(),
					href: z.string().nullish(),
					media: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.replaceTags': z.looseObject({
		uuid: reference.nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		job_title: z.string().nullish(),
		birthdate: z.string().nullish(),
		bio: z.string().nullish(),
		website: z.string().nullish(),
		personal_phone: z.string().nullish(),
		mobile_phone: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		country: z.string().nullish(),
		twitter: z.string().nullish(),
		facebook: z.string().nullish(),
		linkedin: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		extra_emails: z.array(z.string()).nullish(),
		legal_bases: z
			.array(
				z.looseObject({
					category: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					rel: z.string().nullish(),
					href: z.string().nullish(),
					media: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.delete': z.null(),
	'contacts.addTags': z.looseObject({
		uuid: reference.nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		job_title: z.string().nullish(),
		bio: z.string().nullish(),
		website: z.string().nullish(),
		linkedin: z.string().nullish(),
		personal_phone: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		country: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		extra_emails: z.array(z.string()).nullish(),
		legal_bases: z
			.array(
				z.looseObject({
					category: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					rel: z.string().nullish(),
					href: z.string().nullish(),
					media: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.listEvents': z.array(
		z.looseObject({
			event_type: z.string().nullish(),
			event_family: z.string().nullish(),
			event_identifier: z.string().nullish(),
			event_timestamp: z.string().nullish(),
			payload: z
				.looseObject({
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'funnels.get': z.looseObject({
		lifecycle_stage: z.string().nullish(),
		opportunity: z.boolean().nullish(),
		contact_owner_email: z.string().nullish(),
		fit: reference.nullish(),
		interest: reference.nullish(),
	}),
	'funnels.update': z.looseObject({
		lifecycle_stage: z.string().nullish(),
		opportunity: z.boolean().nullish(),
		contact_owner_email: z.string().nullish(),
		fit: reference.nullish(),
		interest: reference.nullish(),
	}),
	'segments.listContacts': z.looseObject({
		contacts: z.array(
			z.looseObject({
				uuid: reference.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				last_conversion_date: z.string().nullish(),
				created_at: z.string().nullish(),
				links: z
					.array(
						z.looseObject({
							rel: z.string().nullish(),
							href: z.string().nullish(),
							media: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'workflows.addLeads': z.looseObject({
		leads_added: z.array(z.union([z.string(), z.array(z.string())])).nullish(),
		leads_not_found: z
			.array(z.union([z.string(), z.array(z.string())]))
			.nullish(),
	}),
	'analytics.emails': z.looseObject({
		account_id: reference.nullish(),
		query_date: z
			.looseObject({
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
			})
			.nullish(),
		emails: z.array(
			z.looseObject({
				campaign_id: reference.nullish(),
				campaign_name: z.string().nullish(),
				send_at: z.string().nullish(),
				contacts_count: reference.nullish(),
				email_dropped_count: reference.nullish(),
				email_delivered_count: reference.nullish(),
				email_bounced_count: reference.nullish(),
				email_opened_count: reference.nullish(),
				email_clicked_count: reference.nullish(),
				email_unsubscribed_count: reference.nullish(),
				email_spam_reported_count: reference.nullish(),
				email_delivered_rate: reference.nullish(),
				email_opened_rate: reference.nullish(),
				email_clicked_rate: reference.nullish(),
				email_spam_reported_rate: reference.nullish(),
			}),
		),
	}),
	'analytics.workflowEmails': z.looseObject({
		account_id: reference.nullish(),
		query_date: z
			.looseObject({
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
			})
			.nullish(),
		workflow_email_statistics: z.array(
			z.looseObject({
				workflow_id: reference.nullish(),
				workflow_name: z.string().nullish(),
				workflow_action_id: reference.nullish(),
				workflow_created_at: z.string().nullish(),
				workflow_updated_at: z.string().nullish(),
				email_name: z.string().nullish(),
				email_dropped_count: reference.nullish(),
				email_delivered_count: reference.nullish(),
				email_bounced_unique_count: reference.nullish(),
				email_opened_unique_count: reference.nullish(),
				email_clicked_unique_count: reference.nullish(),
				email_unsubscribed_count: reference.nullish(),
				email_spam_reported_count: reference.nullish(),
				email_delivered_rate: reference.nullish(),
				email_opened_rate: reference.nullish(),
				email_clicked_rate: reference.nullish(),
				email_spam_reported_rate: reference.nullish(),
			}),
		),
	}),
	'analytics.funnel': z.looseObject({
		account_id: reference.nullish(),
		query_date: z
			.looseObject({
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
			})
			.nullish(),
		grouped_by: z.string().nullish(),
		funnel: z.array(
			z.looseObject({
				reference_day: z.string().nullish(),
				visitors_count: reference.nullish(),
				contacts_count: reference.nullish(),
				qualified_contacts_count: reference.nullish(),
				opportunities_count: reference.nullish(),
				sales_count: reference.nullish(),
			}),
		),
	}),
	'analytics.conversions': z.looseObject({
		account_id: reference.nullish(),
		query_date: z
			.looseObject({
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
			})
			.nullish(),
		assets_type: z.union([z.string(), z.array(z.string())]).nullish(),
		conversions: z.array(
			z.looseObject({
				asset_id: reference.nullish(),
				asset_identifier: z.string().nullish(),
				asset_type: z.string().nullish(),
				asset_created_at: z.string().nullish(),
				asset_updated_at: z.string().nullish(),
				visits_count: reference.nullish(),
				conversions_count: reference.nullish(),
				conversion_rate: reference.nullish(),
			}),
		),
	}),
	'events.convert': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.markOpportunity': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.recordSale': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.loseOpportunity': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.startCheckout': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.abandonCart': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.placeOrder': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.markOrderPaid': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.cancelOrder': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.recordRefund': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.fulfillOrder': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.deliverShipment': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.startChat': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.finishChat': z.looseObject({ event_uuid: z.string().nullish() }),
	'conversions.submitWithKey': z.looseObject({
		event_uuid: z.string().nullish(),
	}),
	'catalogs.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			status: z.string().nullish(),
			format: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			credentials: z.json().nullish(),
		}),
	),
	'catalogs.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		status: z.string().nullish(),
		format: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		credentials: z.json().nullish(),
	}),
	'catalogs.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		status: z.string().nullish(),
		format: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		credentials: z.json().nullish(),
	}),
	'catalogs.update': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		status: z.string().nullish(),
		format: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		credentials: z.json().nullish(),
	}),
	'catalogs.delete': z.null(),
	'fields.list': z.looseObject({
		fields: z.array(
			z.looseObject({
				uuid: reference.nullish(),
				api_identifier: z.string().nullish(),
				custom_field: z.boolean().nullish(),
				data_type: z.string().nullish(),
				name: z
					.looseObject({
						default: z.string().nullish(),
						'pt-BR': z.string().nullish(),
					})
					.nullish(),
				label: z
					.looseObject({
						default: z.string().nullish(),
						'pt-BR': z.string().nullish(),
					})
					.nullish(),
				presentation_type: z.string().nullish(),
				validation_rules: z
					.looseObject({
						valid_options: z
							.array(
								z.looseObject({
									value: z.string().nullish(),
									label: z
										.looseObject({ 'pt-BR': z.string().nullish() })
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'fields.create': z.looseObject({
		uuid: reference.nullish(),
		api_identifier: z.string().nullish(),
		custom_field: z.boolean().nullish(),
		data_type: z.string().nullish(),
		name: z
			.looseObject({
				default: z.string().nullish(),
				'pt-BR': z.string().nullish(),
			})
			.nullish(),
		label: z
			.looseObject({
				default: z.string().nullish(),
				'pt-BR': z.string().nullish(),
			})
			.nullish(),
		presentation_type: z.string().nullish(),
		validation_rules: z
			.looseObject({
				valid_options: z
					.array(
						z.looseObject({
							value: z.string().nullish(),
							label: z.looseObject({ 'pt-BR': z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'fields.update': z.looseObject({
		uuid: reference.nullish(),
		api_identifier: z.string().nullish(),
		custom_field: z.boolean().nullish(),
		data_type: z.string().nullish(),
		name: z
			.looseObject({
				default: z.string().nullish(),
				'pt-BR': z.string().nullish(),
			})
			.nullish(),
		label: z
			.looseObject({
				default: z.string().nullish(),
				'pt-BR': z.string().nullish(),
			})
			.nullish(),
		presentation_type: z.string().nullish(),
		validation_rules: z
			.looseObject({
				valid_options: z
					.array(
						z.looseObject({
							value: z.string().nullish(),
							label: z.looseObject({ 'pt-BR': z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'fields.delete': z.null(),
	'segments.list': z.looseObject({
		segmentations: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				standard: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				process_status: z.string().nullish(),
				links: z
					.array(
						z.looseObject({
							rel: z.string().nullish(),
							href: z.string().nullish(),
							media: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'workflows.list': z.union([
		z.looseObject({
			wokflows: z.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					user_email_created: z.string().nullish(),
					created_at: z.string().nullish(),
					user_email_updated: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		z.looseObject({
			workflows: z.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					user_email_created: z.string().nullish(),
					created_at: z.string().nullish(),
					user_email_updated: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
	]),
	'workflows.get': z.looseObject({
		workflow_info: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			actions: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'emails.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				send_at: z.string().nullish(),
				leads_count: reference.nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				is_predictive_sending: z.boolean().nullish(),
				sending_is_imminent: z.boolean().nullish(),
				behavior_score_info: z
					.looseObject({
						disengaged: z.boolean().nullish(),
						engaged: z.boolean().nullish(),
						indeterminate: z.boolean().nullish(),
					})
					.nullish(),
				campaign_id: reference.nullish(),
				component_template_id: reference.nullish(),
			}),
		),
		total: reference.nullish(),
	}),
	'emails.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		send_at: z.string().nullish(),
		leads_count: reference.nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		is_predictive_sending: z.boolean().nullish(),
		sending_is_imminent: z.boolean().nullish(),
		behavior_score_info: z
			.looseObject({
				disengaged: z.boolean().nullish(),
				engaged: z.boolean().nullish(),
				indeterminate: z.boolean().nullish(),
			})
			.nullish(),
		campaign_id: reference.nullish(),
		component_template_id: reference.nullish(),
	}),
	'landingPages.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			created_at: z.string().nullish(),
			upated_at: z.string().nullish(),
			conversion_identifier: z.string().nullish(),
			status: z.string().nullish(),
			has_active_experiment: z.boolean().nullish(),
			had_experiment: z.boolean().nullish(),
		}),
	),
	'popups.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			conversion_identifier: z.string().nullish(),
			status: z.string().nullish(),
			trigger: z.string().nullish(),
		}),
	),
	'forms.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			created_at: z.string().nullish(),
			upated_at: z.string().nullish(),
			conversion_identifier: z.string().nullish(),
			status: z.string().nullish(),
		}),
	),
	'campaigns.list': z.looseObject({
		campaigns: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				total_items: reference.nullish(),
				user: z.looseObject({ email: z.string().nullish() }).nullish(),
				links: z
					.array(
						z.looseObject({
							rel: z.string().nullish(),
							href: z.string().nullish(),
							media: z.string().nullish(),
							method_type: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'campaigns.get': z.looseObject({
		campaign: z.looseObject({
			created_at: z.string().nullish(),
			id: reference.nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						media: z.string().nullish(),
						method_type: z.string().nullish(),
						rel: z.string().nullish(),
					}),
				)
				.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			total_items: reference.nullish(),
			updated_at: z.string().nullish(),
			user: z.looseObject({ email: z.string().nullish() }).nullish(),
		}),
	}),
	'campaigns.listItems': z.looseObject({
		items: z.array(
			z.looseObject({
				added_at: z.string().nullish(),
				campaign_item_id: reference.nullish(),
				item_type: z.string().nullish(),
				links: z
					.array(
						z.looseObject({
							href: z.string().nullish(),
							media: z.string().nullish(),
							method_type: z.string().nullish(),
							rel: z.string().nullish(),
						}),
					)
					.nullish(),
				platform_item_id: reference.nullish(),
			}),
		),
	}),
	'events.finishCall': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.startPlayback': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.stopPlayback': z.looseObject({ event_uuid: z.string().nullish() }),
	'events.submitBatch': z.looseObject({
		event_batch_uuid: z.string(),
		events: z
			.array(z.looseObject({ event_uuid: z.string().nullish() }))
			.nullish(),
	}),
};
