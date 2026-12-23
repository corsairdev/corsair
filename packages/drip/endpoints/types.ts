import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.refine((x) => !['.', '..'].includes(x) && !/[\\/\x00-\x1f\x7f]/.test(x));

import { FileInputSchema } from 'corsair/http';

const text = z.string().min(1);
// Dot-only path segments would be normalized by URL. Preserve spaces and
// separators in all other tag names, then encode the complete segment once.
const tagName = text.refine((name) => name !== '.' && name !== '..');
const identifier = z.union([text, z.number()]);
// Property names are defined by each Drip account or automation.
const attributes = z.record(z.string(), z.json());
const documentPart = z.strictObject({ type: text, value: z.string() });
const content = z
	.strictObject({
		html: documentPart.optional(),
		text: documentPart.optional(),
	})
	.refine((v) => !!(v.html || v.text));
const address = z.strictObject({
	label: text.optional(),
	name: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	company: z.string().optional(),
	address_1: text.optional(),
	address_2: z.string().optional(),
	city: text.optional(),
	state: text.optional(),
	zip: identifier.optional(),
	postal_code: identifier.optional(),
	country: text.optional(),
	phone: z.string().optional(),
	email: text.optional(),
});
const item = z.strictObject({
	id: identifier.optional(),
	color: text.optional(),
	sale_price: z.number().optional(),
	product_id: identifier.optional(),
	product_variant_id: identifier.optional(),
	sku: text.optional(),
	name: z.string(),
	brand: text.optional(),
	categories: z.array(text).optional(),
	price: z.number().optional(),
	quantity: z.number().int().positive().optional(),
	discounts: z.number().optional(),
	taxes: z.number().optional(),
	fees: z.number().optional(),
	shipping: z.number().optional(),
	total: z.number().optional(),
	product_url: text.optional(),
	image_url: text.optional(),
	product_tag: text.optional(),
	amount: z.number().optional(),
	tax: z.number().optional(),
	discount: z.number().optional(),
	upstream_id: identifier.optional(),
	upstream_product_id: identifier.optional(),
	upstream_product_variant_id: identifier.optional(),
	taxable: z.boolean().optional(),
	properties: attributes.optional(),
});
const subscriber = z
	.strictObject({
		email: text.optional(),
		id: identifier.optional(),
		visitor_uuid: text.optional(),
		new_email: text.optional(),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		address1: text.optional(),
		address2: text.optional(),
		city: text.optional(),
		state: text.optional(),
		zip: identifier.optional(),
		country: text.optional(),
		phone: z.string().optional(),
		sms_number: text.optional(),
		sms_consent: z.boolean().optional(),
		user_id: identifier.optional(),
		time_zone: text.optional(),
		lifetime_value: z.number().optional(),
		ip_address: text.optional(),
		custom_fields: attributes.optional(),
		tags: z.array(text).optional(),
		remove_tags: z.array(text).optional(),
		prospect: z.boolean().optional(),
		base_lead_score: z.number().int().optional(),
		eu_consent: text.optional(),
		eu_consent_message: text.optional(),
		status: text.optional(),
		initial_status: text.optional(),
		utc_offset: z.number().int().optional(),
	})
	.refine((v) => !!(v.email || v.id || v.visitor_uuid));
const legacyOrder = z
	.strictObject({
		email: text.optional(),
		id: identifier.optional(),
		amount: z.number(),
		provider: text.optional(),
		tax: z.number().optional(),
		fees: z.number().optional(),
		discount: z.number().optional(),
		permalink: text.optional(),
		currency_code: text.optional(),
		upstream_id: identifier.optional(),
		identifier: text.optional(),
		properties: attributes.optional(),
		occurred_at: text.optional(),
		closed_at: text.nullable().optional(),
		cancelled_at: text.nullable().optional(),
		financial_state: text.optional(),
		billing_address: address.optional(),
		fulfillment_state: text.optional(),
		shipping_address: address.optional(),
		items: z.array(item).optional(),
	})
	.refine((v) => !!(v.email || v.id));
const event = z
	.strictObject({
		email: text.optional(),
		id: identifier.optional(),
		action: text,
		prospect: z.boolean().optional(),
		properties: attributes.optional(),
		occurred_at: text.optional(),
	})
	.refine((v) => !!(v.email || v.id));
const unsubscribe = z
	.strictObject({ email: text.optional(), id: identifier.optional() })
	.refine((v) => !!(v.email || v.id));
// Shopper Activity allows additional merchant-defined properties on cart and order events and items.
const shopperItem = item.catchall(z.json());
const cart = z
	.strictObject({
		provider: text,
		person_id: identifier.optional(),
		email: text.optional(),
		initial_status: text.optional(),
		action: z.enum(['created', 'updated']),
		cart_id: identifier,
		occurred_at: text.optional(),
		cart_public_id: identifier.optional(),
		grand_total: z.number().optional(),
		total_discounts: z.number().optional(),
		currency: text.optional(),
		cart_url: text.optional(),
		items: z.array(shopperItem).optional(),
		order_url: text.optional(),
	})
	.catchall(z.json())
	.refine((v) => !!(v.email || v.person_id))
	.refine((v) => !!(v.cart_url || v.order_url));
const order = z
	.strictObject({
		provider: text,
		person_id: identifier.optional(),
		email: text.optional(),
		initial_status: text.optional(),
		action: z.enum([
			'placed',
			'updated',
			'paid',
			'fulfilled',
			'refunded',
			'canceled',
		]),
		occurred_at: text.optional(),
		order_id: identifier,
		order_public_id: identifier.optional(),
		grand_total: z.number().optional(),
		total_discounts: z.number().optional(),
		total_taxes: z.number().optional(),
		total_fees: z.number().optional(),
		total_shipping: z.number().optional(),
		refund_amount: z.number().optional(),
		currency: text.optional(),
		order_url: text.optional(),
		items: z.array(shopperItem).optional(),
		shipping_address: address.optional(),
		billing_address: address.optional(),
	})
	.catchall(z.json())
	.refine((v) => !!(v.email || v.person_id));
const product = z.strictObject({
	provider: text,
	action: z.enum(['created', 'updated', 'deleted']),
	occurred_at: text.optional(),
	product_id: identifier,
	product_variant_id: identifier,
	sku: text.optional(),
	name: z.string(),
	brand: text.optional(),
	categories: z.array(text).optional(),
	currency: text.optional(),
	price: z.number(),
	inventory: z.number().int().optional(),
	product_url: text.optional(),
	image_url: text.optional(),
});
const accountsRecord = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	default_from_name: z.string().nullish(),
	default_from_email: z.string().nullish(),
	default_postal_address: z.string().nullish(),
	primary_email: z.string().nullish(),
	enable_third_party_cookies: z.boolean().nullish(),
	phone_number: z.string().nullish(),
	created_at: z.string().nullish(),
	href: z.string().nullish(),
});
const subscribersRecord = z.looseObject({
	id: identifier.nullish(),
	status: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	sms_number: z.string().nullish(),
	sms_consent: z.boolean().nullish(),
	eu_consent: z.string().nullish(),
	time_zone: z.string().nullish(),
	utc_offset: identifier.nullish(),
	visitor_uuid: z.string().nullish(),
	deliverable: z.boolean().nullish(),
	custom_fields: z.looseObject({}).nullish(),
	tags: z.array(z.json()).nullish(),
	ip_address: z.string().nullish(),
	user_agent: z.string().nullish(),
	original_referrer: z.string().nullish(),
	landing_url: z.string().nullish(),
	prospect: z.boolean().nullish(),
	lead_score: identifier.nullish(),
	lifetime_value: identifier.nullish(),
	created_at: z.string().nullish(),
	href: z.string().nullish(),
	user_id: identifier.nullish(),
	base_lead_score: identifier.nullish(),
	links: z.looseObject({}).nullish(),
});
const formsRecord = z.looseObject({
	id: identifier.nullish(),
	href: z.string().nullish(),
	headline: z.string().nullish(),
	description: z.string().nullish(),
	button_text: z.string().nullish(),
	confirmation_heading: z.string().nullish(),
	confirmation_text: z.string().nullish(),
	send_ga_event: z.boolean().nullish(),
	seconds_before_popup: identifier.nullish(),
	days_between_popup: identifier.nullish(),
	days_between_popup_after_close: identifier.nullish(),
	orientation: z.string().nullish(),
	opacity: identifier.nullish(),
	show_labels: z.boolean().nullish(),
	primary_color: z.string().nullish(),
	secondary_color: z.string().nullish(),
	is_widget_enabled: z.boolean().nullish(),
	whitelist: z.array(z.json()).nullish(),
	blacklist: z.array(z.json()).nullish(),
	is_whitelist_enabled: z.boolean().nullish(),
	is_blacklist_enabled: z.boolean().nullish(),
	hide_on_mobile: z.boolean().nullish(),
	is_embeddable: z.boolean().nullish(),
	created_at: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
const workflowsRecord = z.looseObject({
	id: identifier.nullish(),
	href: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
const webhooksRecord = z.looseObject({
	id: identifier.nullish(),
	href: z.string().nullish(),
	post_url: z.string().nullish(),
	version: z.string().nullish(),
	include_received_email: z.boolean().nullish(),
	events: z.array(z.json()).nullish(),
	created_at: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
const imagesRecord = z.looseObject({
	id: identifier.nullish(),
	href: z.string().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	failure_reason: z.json().nullish(),
	url: z.string().nullish(),
	content_type: z.string().nullish(),
	file_size: identifier.nullish(),
	original_filename: z.string().nullish(),
	created_at: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
const goalsRecord = z.looseObject({
	id: identifier.nullish(),
	status: z.string().nullish(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	default_value: identifier.nullish(),
	counting_method: z.string().nullish(),
	created_at: z.string().nullish(),
	href: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
const campaignsRecord = z.looseObject({
	id: identifier.nullish(),
	status: z.string().nullish(),
	name: z.string().nullish(),
	from_name: z.string().nullish(),
	from_email: z.string().nullish(),
	reply_to: z.string().nullish(),
	postal_address: z.string().nullish(),
	minutes_from_midnight: identifier.nullish(),
	localize_sending_time: z.boolean().nullish(),
	days_of_the_week_mask: z.string().nullish(),
	start_immediately: z.boolean().nullish(),
	double_optin: z.boolean().nullish(),
	send_to_confirmation_page: z.boolean().nullish(),
	use_custom_confirmation_page: z.boolean().nullish(),
	confirmation_url: z.json().nullish(),
	notify_subscribe_email: z.string().nullish(),
	notify_unsubscribe_email: z.string().nullish(),
	bcc: z.json().nullish(),
	email_count: identifier.nullish(),
	active_subscriber_count: identifier.nullish(),
	unsubscribed_subscriber_count: identifier.nullish(),
	created_at: z.string().nullish(),
	href: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
const broadcastsRecord = z.looseObject({
	id: identifier.nullish(),
	status: z.string().nullish(),
	name: z.string().nullish(),
	from_name: z.string().nullish(),
	from_email: z.string().nullish(),
	from_email_address_id: identifier.nullish(),
	reply_to: z.string().nullish(),
	reply_to_email_address_id: identifier.nullish(),
	postal_address: z.string().nullish(),
	localize_sending_time: z.boolean().nullish(),
	send_at: z.string().nullish(),
	bcc: z.json().nullish(),
	created_at: z.string().nullish(),
	href: z.string().nullish(),
	preview_url: z.string().nullish(),
	subject: z.string().nullish(),
	html_body: z.string().nullish(),
	text_body: z.string().nullish(),
	links: z.looseObject({}).nullish(),
});
export const dripEndpointInputSchemas = {
	'batches.upsertSubscribers': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			batches: z
				.array(
					z.strictObject({ subscribers: z.array(subscriber).min(1).max(1000) }),
				)
				.length(1),
		}),
	}),
	'batches.unsubscribe': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			batches: z
				.array(
					z.strictObject({
						subscribers: z.array(unsubscribe).min(1).max(1000),
					}),
				)
				.length(1),
		}),
	}),
	'batches.recordEvents': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			batches: z
				.array(z.strictObject({ events: z.array(event).min(1).max(1000) }))
				.length(1),
		}),
	}),
	'batches.recordCarts': z.strictObject({
		account_id: segment,
		body: z.strictObject({ carts: z.array(cart).min(1).max(1000) }),
	}),
	'batches.recordLegacyOrders': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			batches: z
				.array(
					z.strictObject({ orders: z.array(legacyOrder).min(1).max(1000) }),
				)
				.length(1),
		}),
	}),
	'batches.recordOrders': z.strictObject({
		account_id: segment,
		body: z.strictObject({ orders: z.array(order).min(1).max(1000) }),
	}),
	'batches.recordProducts': z.strictObject({
		account_id: segment,
		body: z.strictObject({ products: z.array(product).min(1).max(1000) }),
	}),
	'accounts.list': z.strictObject({}),
	'accounts.get': z.strictObject({ account_id: segment }),
	'broadcasts.list': z.strictObject({
		account_id: segment,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		status: text.optional(),
		sort: text.optional(),
		direction: text.optional(),
	}),
	'broadcasts.create': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			broadcasts: z
				.array(
					z
						.strictObject({
							name: z.string(),
							subject: z.string(),
							content: content,
							preheader: z.string().optional(),
							postal_address: z.string().optional(),
							from_name: z.string().optional(),
							from_email_address_id: identifier.optional(),
							reply_to_email_address_id: identifier.optional(),
						})
						.refine((v) => !!v.content.html),
				)
				.length(1),
		}),
	}),
	'broadcasts.get': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
	}),
	'broadcasts.update': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
		body: z.strictObject({
			broadcasts: z
				.array(
					z
						.strictObject({
							name: z.string().optional(),
							subject: z.string().optional(),
							content: content.optional(),
							preheader: z.string().optional(),
							postal_address: z.string().optional(),
							from_name: z.string().optional(),
							from_email_address_id: identifier.or(z.literal('')).nullish(),
							reply_to_email_address_id: identifier.or(z.literal('')).nullish(),
						})
						.refine((v) => Object.keys(v).length > 0),
				)
				.length(1),
		}),
	}),
	'broadcasts.delete': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
	}),
	'broadcasts.sendTest': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
		body: z.strictObject({
			to_emails: z.array(text).min(1).max(5),
			preview_as: text.optional(),
		}),
	}),
	'broadcasts.setAudience': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
		body: z.strictObject({
			filter: z
				.array(z.array(z.strictObject({ type: text, properties: attributes })))
				.min(1),
			confirm: z.boolean().optional(),
		}),
	}),
	'broadcasts.getAudience': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
	}),
	'broadcasts.schedule': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
		body: z
			.strictObject({
				send_at: text.optional(),
				localize_sending_time: z.boolean().optional(),
				send_immediately: z.boolean().optional(),
				auto_resend: z.boolean().optional(),
				resend_subject: text.optional(),
				resend_delay: z.number().int().positive().optional(),
			})
			.refine((v) =>
				v.send_immediately === true
					? !v.send_at
					: !!v.send_at && v.localize_sending_time !== undefined,
			)
			.refine((v) => !v.auto_resend || !!v.resend_delay),
	}),
	'broadcasts.unschedule': z.strictObject({
		account_id: segment,
		broadcast_id: segment,
	}),
	'campaigns.list': z.strictObject({
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		account_id: segment,
		status: text.optional(),
		sort: text.optional(),
		direction: text.optional(),
	}),
	'campaigns.get': z.strictObject({
		account_id: segment,
		campaign_id: segment,
	}),
	'campaigns.activate': z.strictObject({
		account_id: segment,
		campaign_id: segment,
	}),
	'campaigns.pause': z.strictObject({
		account_id: segment,
		campaign_id: segment,
	}),
	'campaigns.listSubscribers': z.strictObject({
		account_id: segment,
		campaign_id: segment,
		status: text.optional(),
		page: z.number().int().positive().optional(),
		direction: text.optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'campaigns.subscribe': z.strictObject({
		account_id: segment,
		campaign_id: segment,
		body: z.strictObject({
			subscribers: z
				.array(
					z.strictObject({
						email: text,
						user_id: identifier.optional(),
						time_zone: text.optional(),
						double_optin: z.boolean().optional(),
						starting_email_index: z.number().int().optional(),
						custom_fields: attributes.optional(),
						tags: z.array(text).optional(),
						reactivate_if_removed: z.boolean().optional(),
						prospect: z.boolean().optional(),
						base_lead_score: z.number().int().optional(),
						eu_consent: text.optional(),
						eu_consent_message: text.optional(),
						utc_offset: z.number().int().optional(),
					}),
				)
				.length(1),
		}),
	}),
	'campaigns.listSubscriptions': z.strictObject({
		account_id: segment,
		subscriber_id: segment,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'customFields.list': z.strictObject({ account_id: segment }),
	'conversions.list': z.strictObject({
		account_id: segment,
		status: text.optional(),
		sort: text.optional(),
		direction: text.optional(),
	}),
	'conversions.get': z.strictObject({
		account_id: segment,
		conversion_id: segment,
	}),
	'events.record': z.strictObject({
		account_id: segment,
		body: z.strictObject({ events: z.array(event).length(1) }),
	}),
	'events.listActions': z.strictObject({
		account_id: segment,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'forms.list': z.strictObject({ account_id: segment }),
	'forms.get': z.strictObject({ account_id: segment, form_id: segment }),
	'images.list': z.strictObject({
		account_id: segment,
		query: text.optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'images.get': z.strictObject({ account_id: segment, image_id: segment }),
	'images.importUrl': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			images: z
				.array(
					z.strictObject({
						url: z.url({ protocol: /^https$/ }),
						name: z.string().optional(),
					}),
				)
				.length(1),
		}),
	}),
	'images.upload': z.strictObject({
		account_id: segment,
		body: z.strictObject({ file: FileInputSchema, name: text.optional() }),
	}),
	'images.rename': z.strictObject({
		account_id: segment,
		image_id: segment,
		body: z.strictObject({
			images: z.array(z.strictObject({ name: z.string() })).length(1),
		}),
	}),
	'images.delete': z.strictObject({ account_id: segment, image_id: segment }),
	'metrics.email': z.strictObject({
		account_id: segment,
		start_date: text.optional(),
		end_date: text.optional(),
		broadcast_ids: z.array(identifier).min(1).max(25).optional(),
		workflow_ids: z.array(identifier).min(1).max(25).optional(),
		campaign_ids: z.array(identifier).min(1).max(25).optional(),
		limit: z.number().int().positive().optional(),
		interval: text.optional(),
	}),
	'metrics.links': z
		.strictObject({
			account_id: segment,
			broadcast_id: identifier.optional(),
			email_id: identifier.optional(),
			start_date: text.optional(),
			end_date: text.optional(),
			basis: text.optional(),
		})
		.refine((v) => !!v.broadcast_id !== !!v.email_id),
	'metrics.listClickers': z
		.strictObject({
			account_id: segment,
			key: text,
			broadcast_id: identifier.optional(),
			email_id: identifier.optional(),
			start_date: text.optional(),
			end_date: text.optional(),
			basis: text.optional(),
			limit: z.number().int().positive().optional(),
			cursor: text.optional(),
		})
		.refine((v) => !!v.broadcast_id !== !!v.email_id),
	'legacyOrders.record': z.strictObject({
		account_id: segment,
		body: z.strictObject({ orders: z.array(legacyOrder).length(1) }),
	}),
	'legacyOrders.recordRefund': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			refunds: z
				.array(
					z.strictObject({
						provider: text,
						order_upstream_id: identifier,
						amount: z.number(),
						upstream_id: identifier.optional(),
						note: z.string().optional(),
						processed_at: text.optional(),
					}),
				)
				.length(1),
		}),
	}),
	'segments.list': z.strictObject({
		account_id: segment,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		q: text.optional(),
	}),
	'segments.get': z.strictObject({ account_id: segment, segment_id: segment }),
	'subscribers.upsert': z.strictObject({
		account_id: segment,
		body: z.strictObject({ subscribers: z.array(subscriber).length(1) }),
	}),
	'subscribers.list': z.strictObject({
		account_id: segment,
		status: text.optional(),
		tags: text.optional(),
		subscribed_before: text.optional(),
		subscribed_after: text.optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'subscribers.get': z.strictObject({
		account_id: segment,
		id_or_email_or_visitor_uuid: segment,
	}),
	'subscribers.removeFromCampaign': z.strictObject({
		account_id: segment,
		id_or_email: segment,
		campaign_id: identifier.optional(),
	}),
	'subscribers.unsubscribeAll': z.strictObject({
		account_id: segment,
		id_or_email: segment,
	}),
	'subscribers.delete': z.strictObject({
		account_id: segment,
		id_or_email: segment,
	}),
	'tags.list': z.strictObject({ account_id: segment }),
	'tags.apply': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			tags: z.array(z.strictObject({ email: text, tag: tagName })).length(1),
		}),
	}),
	'tags.remove': z.strictObject({
		account_id: segment,
		email: segment,
		tag: tagName,
	}),
	'users.current': z.strictObject({}),
	'workflows.list': z.strictObject({
		account_id: segment,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		sort: text.optional(),
		direction: text.optional(),
		status: text.optional(),
	}),
	'workflows.get': z.strictObject({
		account_id: segment,
		workflow_id: segment,
	}),
	'workflows.getDetails': z.strictObject({
		account_id: segment,
		workflow_id: segment,
	}),
	'workflows.getEmail': z.strictObject({
		account_id: segment,
		workflow_id: segment,
		workflow_email_id: segment,
	}),
	'workflows.activate': z.strictObject({
		account_id: segment,
		workflow_id: segment,
	}),
	'workflows.pause': z.strictObject({
		account_id: segment,
		workflow_id: segment,
	}),
	'workflows.start': z.strictObject({
		account_id: segment,
		workflow_id: segment,
		body: z.strictObject({
			subscribers: z
				.array(
					z
						.strictObject({
							email: text.optional(),
							id: identifier.optional(),
							first_name: z.string().optional(),
							last_name: z.string().optional(),
							address1: text.optional(),
							address2: text.optional(),
							city: text.optional(),
							state: text.optional(),
							zip: identifier.optional(),
							country: text.optional(),
							phone: z.string().optional(),
							user_id: identifier.optional(),
							time_zone: text.optional(),
							custom_fields: attributes.optional(),
							tags: z.array(text).optional(),
							prospect: z.boolean().optional(),
							eu_consent: text.optional(),
							eu_consent_message: text.optional(),
						})
						.refine((v) => !!(v.email || v.id)),
				)
				.length(1),
		}),
	}),
	'workflows.removeSubscriber': z.strictObject({
		account_id: segment,
		workflow_id: segment,
		id_or_email: segment,
	}),
	'workflows.listTriggers': z.strictObject({
		account_id: segment,
		workflow_id: segment,
	}),
	'workflows.createTrigger': z.strictObject({
		account_id: segment,
		workflow_id: segment,
		body: z.strictObject({
			triggers: z
				.array(
					z.strictObject({
						provider: text,
						trigger_type: text,
						properties: attributes.optional(),
					}),
				)
				.length(1),
		}),
	}),
	'workflows.updateTrigger': z.strictObject({
		account_id: segment,
		workflow_id: segment,
		trigger_id: segment,
		body: z.strictObject({
			triggers: z
				.array(
					z.strictObject({
						provider: text,
						trigger_type: text,
						properties: attributes.optional(),
					}),
				)
				.length(1),
		}),
	}),
	'webhooks.list': z.strictObject({ account_id: segment }),
	'webhooks.get': z.strictObject({ account_id: segment, webhook_id: segment }),
	'webhooks.create': z.strictObject({
		account_id: segment,
		body: z.strictObject({
			webhooks: z
				.array(
					z.strictObject({
						post_url: z.url({ protocol: /^https?$/ }),
						include_received_email: z.boolean().optional(),
						events: z.array(text).optional(),
					}),
				)
				.length(1),
		}),
	}),
	'webhooks.delete': z.strictObject({
		account_id: segment,
		webhook_id: segment,
	}),
	'shopper.recordCart': z.strictObject({ account_id: segment, body: cart }),
	'shopper.recordOrder': z.strictObject({ account_id: segment, body: order }),
	'shopper.recordProduct': z.strictObject({
		account_id: segment,
		body: product,
	}),
};
export const dripEndpointOutputSchemas = {
	'batches.upsertSubscribers': z.looseObject({}).nullable(),
	'batches.unsubscribe': z.looseObject({}).nullable(),
	'batches.recordEvents': z.looseObject({}).nullable(),
	'batches.recordCarts': z
		.looseObject({ request_ids: z.array(z.json()) })
		.nullable(),
	'batches.recordLegacyOrders': z.looseObject({}).nullable(),
	'batches.recordOrders': z
		.looseObject({ request_ids: z.array(z.json()) })
		.nullable(),
	'batches.recordProducts': z
		.looseObject({ request_ids: z.array(z.json()) })
		.nullable(),
	'accounts.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		accounts: z.array(accountsRecord),
	}),
	'accounts.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		accounts: z.array(accountsRecord),
	}),
	'broadcasts.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		broadcasts: z.array(broadcastsRecord),
	}),
	'broadcasts.create': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			broadcasts: z.array(broadcastsRecord),
		})
		.nullable(),
	'broadcasts.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		broadcasts: z.array(broadcastsRecord),
	}),
	'broadcasts.update': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			broadcasts: z.array(broadcastsRecord),
		})
		.nullable(),
	'broadcasts.delete': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			broadcasts: z.array(broadcastsRecord),
		})
		.nullable(),
	'broadcasts.sendTest': z.looseObject({}).nullable(),
	'broadcasts.setAudience': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			broadcasts: z.array(broadcastsRecord),
		})
		.nullable(),
	'broadcasts.getAudience': z.looseObject({
		audience: z.looseObject({}).nullish(),
	}),
	'broadcasts.schedule': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			broadcasts: z.array(broadcastsRecord),
		})
		.nullable(),
	'broadcasts.unschedule': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			broadcasts: z.array(broadcastsRecord),
		})
		.nullable(),
	'campaigns.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		campaigns: z.array(campaignsRecord),
	}),
	'campaigns.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		campaigns: z.array(campaignsRecord),
		linked: z.looseObject({}).nullish(),
	}),
	'campaigns.activate': z.looseObject({}).nullable(),
	'campaigns.pause': z.looseObject({}).nullable(),
	'campaigns.listSubscribers': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		subscribers: z.array(subscribersRecord),
	}),
	'campaigns.subscribe': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			subscribers: z.array(subscribersRecord),
		})
		.nullable(),
	'campaigns.listSubscriptions': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		campaign_subscriptions: z.array(z.json()),
	}),
	'customFields.list': z.looseObject({
		custom_field_identifiers: z.array(z.json()),
	}),
	'conversions.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		goals: z.array(goalsRecord),
	}),
	'conversions.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		goals: z.array(goalsRecord),
	}),
	'events.record': z.looseObject({}).nullable(),
	'events.listActions': z.looseObject({
		meta: z.looseObject({}).nullish(),
		event_actions: z.array(z.json()),
	}),
	'forms.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		forms: z.array(formsRecord),
	}),
	'forms.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		forms: z.array(formsRecord),
	}),
	'images.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		images: z.array(imagesRecord),
	}),
	'images.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		images: z.array(imagesRecord),
	}),
	'images.importUrl': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			images: z.array(imagesRecord),
		})
		.nullable(),
	'images.upload': z.object({ image_id: text }),
	'images.rename': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			images: z.array(imagesRecord),
		})
		.nullable(),
	'images.delete': z.looseObject({}).nullable(),
	'metrics.email': z.looseObject({
		summary: z.looseObject({}).nullish(),
		emails_total: identifier.nullish(),
		emails_truncated: z.boolean().nullish(),
		emails: z.array(z.json()),
	}),
	'metrics.links': z.looseObject({
		broadcast_id: identifier.nullish(),
		email_ids: z.array(z.json()).optional(),
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		basis: z.string().nullish(),
		sends: identifier.nullish(),
		links_total: identifier.nullish(),
		links_truncated: z.boolean().nullish(),
		links: z.array(z.json()),
	}),
	'metrics.listClickers': z.looseObject({
		key: z.string().nullish(),
		broadcast_id: identifier.nullish(),
		email_ids: z.array(z.json()).optional(),
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		basis: z.string().nullish(),
		total_count: identifier.nullish(),
		active_count: identifier.nullish(),
		subscribers: z.array(subscribersRecord),
		next_cursor: z.string().nullish(),
	}),
	'legacyOrders.record': z.looseObject({}).nullable(),
	'legacyOrders.recordRefund': z.looseObject({}).nullable(),
	'segments.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		segments: z.array(z.json()),
	}),
	'segments.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		segments: z.array(z.json()),
	}),
	'subscribers.upsert': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			subscribers: z.array(subscribersRecord),
		})
		.nullable(),
	'subscribers.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		subscribers: z.array(subscribersRecord),
	}),
	'subscribers.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		subscribers: z.array(subscribersRecord),
	}),
	'subscribers.removeFromCampaign': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			subscribers: z.array(subscribersRecord),
		})
		.nullable(),
	'subscribers.unsubscribeAll': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			subscribers: z.array(subscribersRecord),
		})
		.nullable(),
	'subscribers.delete': z.looseObject({}).nullable(),
	'tags.list': z.looseObject({ tags: z.array(z.json()) }),
	'tags.apply': z.looseObject({}).nullable(),
	'tags.remove': z.looseObject({}).nullable(),
	'users.current': z.looseObject({ users: z.array(z.json()) }),
	'workflows.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		meta: z.looseObject({}).nullish(),
		workflows: z.array(workflowsRecord),
	}),
	'workflows.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		workflows: z.array(workflowsRecord),
	}),
	'workflows.getDetails': z.looseObject({
		links: z.looseObject({}).nullish(),
		workflows: z.array(workflowsRecord),
	}),
	'workflows.getEmail': z.looseObject({
		links: z.looseObject({}).nullish(),
		emails: z.array(z.json()),
	}),
	'workflows.activate': z.looseObject({}).nullable(),
	'workflows.pause': z.looseObject({}).nullable(),
	'workflows.start': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			subscribers: z.array(subscribersRecord),
		})
		.nullable(),
	'workflows.removeSubscriber': z.looseObject({}).nullable(),
	'workflows.listTriggers': z.looseObject({ triggers: z.array(z.json()) }),
	'workflows.createTrigger': z
		.looseObject({ triggers: z.array(z.json()) })
		.nullable(),
	'workflows.updateTrigger': z
		.looseObject({ triggers: z.array(z.json()) })
		.nullable(),
	'webhooks.list': z.looseObject({
		links: z.looseObject({}).nullish(),
		webhooks: z.array(webhooksRecord),
	}),
	'webhooks.get': z.looseObject({
		links: z.looseObject({}).nullish(),
		webhooks: z.array(webhooksRecord),
	}),
	'webhooks.create': z
		.looseObject({
			links: z.looseObject({}).nullish(),
			webhooks: z.array(webhooksRecord),
		})
		.nullable(),
	'webhooks.delete': z.looseObject({}).nullable(),
	'shopper.recordCart': z
		.looseObject({ request_id: identifier.nullish() })
		.nullable(),
	'shopper.recordOrder': z
		.looseObject({ request_id: identifier.nullish() })
		.nullable(),
	'shopper.recordProduct': z
		.looseObject({ request_id: identifier.nullish() })
		.nullable(),
};
