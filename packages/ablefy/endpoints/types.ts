import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values ablefy leaves open: checkout data that varies with the form, and replies of the older API, whose shape it does not publish.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Records added with include. order_rate_prices are the payment lines: orders.refund takes their ids. */
const included = z.looseObject({
	id: id,
	type: z.string(),
	attributes: z
		.looseObject({
			order_rate_id: id.nullish(),
			amount: count.nullish(),
			state: text.nullish(),
			refunded_amount: count.nullish(),
			refundable_amount: count.nullish(),
		})
		.nullish(),
});
/** A session is of use only with its link. */
const session = z.looseObject({
	data: z.looseObject({
		id: id.nullish(),
		type: text.nullish(),
		attributes: z.looseObject({
			redirect_url: z.string().min(1),
			created_at: text.nullish(),
			expires_at: text.nullish(),
		}),
	}),
	meta: map.nullish(),
});
/** A real date, such as 2026-11-30, or a time with its zone, such as 2026-11-22T06:00:00Z. */
const when = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);

export const ablefyEndpointInputSchemas = {
	'orders.list': z.strictObject({
		reference_id: id.optional().describe('Your reference from checkout.start'),
		payer_id: id.optional().describe('Id of the customer'),
		payer_email: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Email of the account of the customer today, the whole address',
			),
		invoice_number: z
			.string()
			.min(1)
			.optional()
			.describe('Number of an invoice of the order'),
		transaction_number: z
			.number()
			.int()
			.optional()
			.describe('Number of a payment of the order'),
		payment_state: z
			.array(
				z.enum([
					'payment_waiting',
					'payment_pending',
					'paying',
					'paid',
					'payment_paused',
					'payment_canceled',
					'payment_refunded',
					'payment_chargebacked',
					'payment_not_completed',
				]),
			)
			.min(1)
			.optional()
			.describe('States to include. paying and paid are active'),
		include: z
			.array(z.enum(['sellables', 'sellables.product', 'order_rate_prices']))
			.min(1)
			.optional()
			.describe(
				'Related records to add. order_rate_prices gives the payment lines that orders.refund needs',
			),
		sort: z
			.enum(['-created_at', 'created_at'])
			.optional()
			.describe('Newest first is the default'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'orders.get': z.strictObject({
		id: segment.describe('Order id, the number'),
		include: z
			.array(z.enum(['sellables', 'sellables.product', 'order_rate_prices']))
			.min(1)
			.optional()
			.describe(
				'Related records to add. order_rate_prices gives the payment lines that orders.refund needs',
			),
	}),
	'orders.cancel': z.strictObject({
		id: segment.describe('Order id or order token'),
	}),
	'orders.refund': z.strictObject({
		rate_prices: z
			.array(z.strictObject({ id: id, refund_amount: z.number().positive() }))
			.min(1)
			.describe(
				'Payment lines to refund, all of one payment. Take the ids from orders.list or orders.get with include order_rate_prices',
			),
	}),
	'products.list': z.strictObject({
		query: z
			.string()
			.min(1)
			.optional()
			.describe('Word in the id, name or descriptions'),
		ready_for_sale: z
			.boolean()
			.optional()
			.describe('Only products that can, or cannot, be bought now'),
		sales_team_member_id: id
			.optional()
			.describe('Only products on which this member may close deals'),
		sales_team_member_email: z
			.string()
			.min(1)
			.optional()
			.describe('The same, by the exact email of the member'),
		total: z
			.enum(['count'])
			.optional()
			.describe('Give count to get the total in meta.stats'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'products.get': z.strictObject({ id: segment.describe('Product id') }),
	'orderItems.list': z.strictObject({
		order_id: z
			.array(id)
			.min(1)
			.optional()
			.describe('Orders whose items to list'),
		include: z
			.array(z.enum(['sellable_items', 'product']))
			.min(1)
			.optional()
			.describe(
				'Related records to add. sellable_items are the delivered items, which orderItems.renewDownloadLinks needs',
			),
		total: z
			.enum(['count'])
			.optional()
			.describe('Give count to get the total in meta.stats'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'orderItems.get': z.strictObject({
		id: segment.describe('Order item id'),
		include: z
			.array(z.enum(['sellable_items', 'product']))
			.min(1)
			.optional()
			.describe(
				'Related records to add. sellable_items are the delivered items, which orderItems.renewDownloadLinks needs',
			),
	}),
	'orderItems.getDelivered': z.strictObject({
		id: segment.describe('Id of the delivered item'),
	}),
	'orderItems.renewDownloadLinks': z.strictObject({
		id: segment.describe('Id of the delivered item'),
		extend_duration: z
			.number()
			.int()
			.min(24)
			.max(72)
			.optional()
			.describe('Hours the links work, counted from now. 24 when left out'),
	}),
	'customers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'customers.get': z.strictObject({
		id: segment.describe('Customer id, the payer_id of an order'),
	}),
	'access.list': z.strictObject({
		payer_email: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Part of the email. ann@example.com also finds joann@example.com, so compare the address yourself',
			),
		product_id: id.optional().describe('Product id'),
		access_type: z
			.enum(['GRANT', 'REVOKE'])
			.optional()
			.describe('GRANT has access now, REVOKE does not'),
		latest_only: z
			.boolean()
			.optional()
			.describe(
				'Only the newest purchase line for each email and product. Use it only together with access_type GRANT, or a newer unpaid checkout hides a paid purchase',
			),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'invoices.list': z.strictObject({
		issued_at_gt: when.optional().describe('Issued after. A date or a time'),
		issued_at_gte: when
			.optional()
			.describe('Issued at or after. A date or a time'),
		issued_at_lt: when.optional().describe('Issued before. A date or a time'),
		issued_at_lte: when
			.optional()
			.describe('Issued at or before. A date or a time'),
		created_at_gt: when.optional().describe('Created after. A date or a time'),
		created_at_gte: when
			.optional()
			.describe('Created at or after. A date or a time'),
		created_at_lt: when.optional().describe('Created before. A date or a time'),
		created_at_lte: when
			.optional()
			.describe('Created at or before. A date or a time'),
		updated_at_gt: when
			.optional()
			.describe('Last changed after. A date or a time'),
		updated_at_gte: when
			.optional()
			.describe('Last changed at or after. A date or a time'),
		updated_at_lt: when
			.optional()
			.describe('Last changed before. A date or a time'),
		updated_at_lte: when
			.optional()
			.describe('Last changed at or before. A date or a time'),
		deadline_gt: when.optional().describe('Due after. A date or a time'),
		deadline_gte: when.optional().describe('Due at or after. A date or a time'),
		deadline_lt: when.optional().describe('Due before. A date or a time'),
		deadline_lte: when
			.optional()
			.describe('Due at or before. A date or a time'),
		order_id: id.optional().describe('Order id'),
		number: z.string().min(1).optional().describe('Exact invoice number'),
		product_id: id.optional().describe('Main product of the order'),
		payer_email: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Email of the account of the customer today, the whole address',
			),
		currency: z.string().min(1).optional().describe('Currency code'),
		state: z
			.array(z.enum(['unpaid', 'paid', 'canceled', 'non_payable']))
			.min(1)
			.optional()
			.describe('States to include'),
		form: z
			.array(z.enum(['regular', 'reversal', 'corrected']))
			.min(1)
			.optional()
			.describe('Kinds to include'),
		extra_fields: z
			.array(z.enum(['child_invoice_ids', 'line_items']))
			.min(1)
			.optional()
			.describe('Fields to add to each invoice of the list'),
		sort: z
			.enum([
				'number',
				'-number',
				'deadline',
				'-deadline',
				'issued_at',
				'-issued_at',
				'created_at',
				'-created_at',
				'updated_at',
				'-updated_at',
			])
			.optional()
			.describe(
				'A minus sign puts the highest or newest first. The default is -issued_at',
			),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'invoices.get': z.strictObject({ id: segment.describe('Invoice id') }),
	'deals.list': z.strictObject({
		reference_id: id
			.optional()
			.describe('Your reference from deals.startCreation'),
		state: z
			.enum([
				'draft',
				'ready',
				'finalized',
				'closed',
				'refunded',
				'unsubscribed',
				'cancelled',
			])
			.optional()
			.describe('State'),
		sales_team_member_id: id.optional().describe('Member who closes the deal'),
		sort: z
			.enum(['-created_at', 'created_at'])
			.optional()
			.describe('Newest first is the default'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, at most 100'),
	}),
	'deals.get': z.strictObject({
		id: segment.describe('Id of the deal, not its deal number id_for_seller'),
	}),
	'salesTeam.listMembers': z.strictObject({
		id: id.optional().describe('Member id'),
		email: z
			.string()
			.min(1)
			.optional()
			.describe('Exact email the member signs in with'),
		sales_team_id: id.optional().describe('Team id'),
		extra_fields: z
			.enum(['role_incentives'])
			.optional()
			.describe('Give role_incentives to add the roles of each member'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'salesTeam.getMember': z.strictObject({
		id: segment.describe('Member id'),
		extra_fields: z
			.enum(['role_incentives'])
			.optional()
			.describe('Give role_incentives to add the roles of each member'),
	}),
	'salesTeam.listInvites': z.strictObject({
		email: z.string().min(1).optional().describe('The invited address'),
		sales_team_member_id: id
			.optional()
			.describe('Member the invite belongs to'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'salesTeam.listCommissions': z.strictObject({
		sales_team_member_id: id.optional().describe('Member who earns it'),
		deal_id: id
			.optional()
			.describe('Deal number (id_for_seller), not the id of the deal'),
		date_from: when.optional().describe('From this date or time'),
		date_to: when
			.optional()
			.describe('Up to this date, the whole day included, or time'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'seller.getPlan': z.strictObject({
		include: z
			.array(z.enum(['options_subscriptions']))
			.min(1)
			.optional()
			.describe('Give options_subscriptions to add the Live App bookings'),
		locale: z
			.string()
			.min(1)
			.optional()
			.describe('Language of option_name, such as en or de'),
	}),
	'seller.getMemberUsage': z.strictObject({}),
	'seller.get': z.strictObject({}),
	'account.get': z.strictObject({}),
	'webhookEndpoints.list': z.strictObject({
		state: z
			.enum(['active', 'paused', 'inactive'])
			.optional()
			.describe('State'),
		whitelist_product_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Endpoints whose product filter has any of these products'),
		include: z
			.array(z.enum(['seller']))
			.min(1)
			.optional()
			.describe('Give seller to add the seller'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on a page, at most 1000'),
	}),
	'webhookEndpoints.create': z.strictObject({
		name: z.string().describe('Label, which the seller sees in ablefy'),
		url: z.string().describe('Public https address that gets the events'),
		state: z
			.enum(['active', 'paused', 'inactive'])
			.optional()
			.describe('active is the default'),
		event_form: z
			.enum(['all_events', 'selected_events'])
			.optional()
			.describe(
				'all_events sends the standard events, selected_events only those in event_ids',
			),
		event_ids: z
			.array(id)
			.optional()
			.describe(
				'Ids of the events for selected_events. ablefy gives them out, no call lists them. The list replaces the old one',
			),
		request_format: z
			.enum(['x_www_form_urlencoded', 'json'])
			.optional()
			.describe('Form fields are the default of ablefy'),
		retry_till_successful: z
			.boolean()
			.optional()
			.describe(
				'true tries a failed delivery up to 8 more times, and ablefy never pauses the endpoint itself',
			),
		whitelist_product_ids: z
			.array(id)
			.optional()
			.describe(
				'Only events about orders with one of these products. The list replaces the old one, and an empty list means every product',
			),
	}),
	'webhookEndpoints.get': z.strictObject({
		id: segment.describe('Endpoint id'),
		include: z
			.array(z.enum(['seller']))
			.min(1)
			.optional()
			.describe('Give seller to add the seller'),
	}),
	'webhookEndpoints.update': z.strictObject({
		id: segment.describe('Endpoint id'),
		name: z
			.string()
			.optional()
			.describe('Label, which the seller sees in ablefy'),
		url: z
			.string()
			.optional()
			.describe('Public https address that gets the events'),
		state: z
			.enum(['active', 'paused', 'inactive'])
			.optional()
			.describe('active is the default'),
		event_form: z
			.enum(['all_events', 'selected_events'])
			.optional()
			.describe(
				'all_events sends the standard events, selected_events only those in event_ids',
			),
		event_ids: z
			.array(id)
			.optional()
			.describe(
				'Ids of the events for selected_events. ablefy gives them out, no call lists them. The list replaces the old one',
			),
		request_format: z
			.enum(['x_www_form_urlencoded', 'json'])
			.optional()
			.describe('Form fields are the default of ablefy'),
		retry_till_successful: z
			.boolean()
			.optional()
			.describe(
				'true tries a failed delivery up to 8 more times, and ablefy never pauses the endpoint itself',
			),
		whitelist_product_ids: z
			.array(id)
			.optional()
			.describe(
				'Only events about orders with one of these products. The list replaces the old one, and an empty list means every product',
			),
	}),
	'webhookEndpoints.delete': z.strictObject({
		id: segment.describe('Endpoint id'),
	}),
	'webhookEndpoints.pause': z.strictObject({
		id: segment.describe('Endpoint id'),
	}),
	'webhookEndpoints.resume': z.strictObject({
		id: segment.describe('Endpoint id'),
	}),
	'checkout.start': z.strictObject({
		product_id: id.describe(
			'Product to sell. products.get says in ready_for_sale whether it can be bought now',
		),
		return_url: z
			.string()
			.describe(
				'https address where the person goes afterwards, on a host ablefy has registered for your application',
			),
		reference_id: id
			.optional()
			.describe(
				'Your own reference, up to 128 characters. Find the result with it later',
			),
		metadata: map
			.optional()
			.describe('Any values, up to 2 KB, kept with the session only'),
	}),
	'deals.startCreation': z.strictObject({
		product_id: id.describe('Product the deal sells'),
		closer_stm_id: id.describe(
			'Member who closes the deal. Take one with can_create_deal for the product from salesTeam.listMembers',
		),
		additional_stm_ids: z
			.array(id)
			.optional()
			.describe('Setters who share the deal'),
		payer: z
			.strictObject({
				email: z.string().optional().describe('Email'),
				first_name: z.string().optional().describe('First name'),
				last_name: z.string().optional().describe('Last name'),
			})
			.optional()
			.describe('Buyer to fill in'),
		return_url: z
			.string()
			.describe(
				'https address where the person goes afterwards, on a host ablefy has registered for your application',
			),
		reference_id: id
			.optional()
			.describe(
				'Your own reference, up to 128 characters. Find the result with it later',
			),
		metadata: map
			.optional()
			.describe('Any values, up to 2 KB, kept with the session only'),
	}),
	'deals.startChange': z.strictObject({
		id_for_seller: z
			.number()
			.int()
			.describe('Deal number, the id_for_seller in deals.list'),
		return_url: z
			.string()
			.describe(
				'https address where the person goes afterwards, on a host ablefy has registered for your application',
			),
		reference_id: id
			.optional()
			.describe(
				'Your own reference, up to 128 characters. Find the result with it later',
			),
		metadata: map
			.optional()
			.describe('Any values, up to 2 KB, kept with the session only'),
	}),
	'classic.getTransfer': z.strictObject({
		id: segment.describe('Transfer ID'),
	}),
	'classic.getPayment': z.strictObject({ id: segment.describe('Payment ID') }),
	'classic.refundPayment': z.strictObject({
		id: segment.describe('Id'),
		amount: z
			.number()
			.positive()
			.describe(
				'Amount to pay back. Give the whole amount of the payment to refund all of it',
			),
	}),
	'classic.listPricingPlans': z.strictObject({}),
	'classic.getPricingPlan': z.strictObject({ id: segment.describe('Id') }),
	'classic.deletePricingPlan': z.strictObject({ id: segment.describe('Id') }),
	'classic.cancelOrder': z.strictObject({
		token: segment.describe('Order token'),
	}),
	'classic.getOrder': z.strictObject({
		id: segment.describe('Order ID or order token'),
	}),
	'classic.createFreeOrder': z.strictObject({
		product_id: id,
		email: z.string(),
		first_name: z.string(),
		last_name: z.string(),
		ticket_date_id: id.optional().describe('For an event: the id of the date'),
	}),
	'classic.listInvoices': z.strictObject({
		page: z.number().int().optional().describe('Page number'),
		date_from: when.optional().describe('Date "from" in ISO8601 format'),
		date_to: when.optional().describe('Date "to" in ISO8601 format'),
		predefined_date_range: z
			.enum(['last_month', 'current_year', 'last_year'])
			.optional()
			.describe('Predifined date range, overrides "date_from" and "date_to"'),
		invoice_state: z
			.enum(['unpaid', 'paid', 'canceled', 'non_payable', 'issued'])
			.optional()
			.describe(
				'Filter by Invoice status. This API reports credit notes as "issued" and keeps doing so; "non_payable" is accepted as an alias on input',
			),
		payment_state: z
			.enum([
				'payment_waiting',
				'paying',
				'paid',
				'payment_paused',
				'payment_canceled',
				'payment_refunded',
				'payment_not_completed',
				'payment_chargebacked',
				'payment_pending',
			])
			.optional()
			.describe('Filter by Order status'),
		product_id: id.optional().describe('Filter by Product ID'),
	}),
	'classic.getProduct': z.strictObject({
		id: segment.describe('PaymentLink ID'),
	}),
	'classic.updateProduct': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().describe('Product name'),
		success_url: z.string().optional(),
		cancel_url: z.string().optional(),
		error_url: z.string().optional(),
		webhook_endpoint_ids: z.array(id).optional(),
		webhook_url: z.string().optional(),
		page_header: z.string().optional(),
		page_footer: z.string().optional(),
		free: z.boolean().optional(),
		active: z.boolean(),
		private: z.boolean(),
		performance_period: z.boolean(),
		performance_period_type: z
			.enum(['purchase_date', 'custom_text', 'relative_date'])
			.optional(),
		performance_period_text: z.string().optional(),
		form: z.enum(['download', 'course', 'event', 'service']),
		webhook_endpoint_form: z
			.enum([
				'all_webhook_endpoints',
				'selected_webhook_endpoints',
				'no_webhook_endpoints',
			])
			.optional(),
		forward: z
			.strictObject({
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				email: z.string().optional(),
				coupon: z.string().optional(),
				campaign_id: id.optional(),
			})
			.optional(),
		team_members: z
			.array(
				z.strictObject({ id: id, commission: z.number().int().optional() }),
			)
			.optional(),
		prices_attributes: z
			.array(
				z.strictObject({
					id: id.optional(),
					position: z.number().int().optional(),
					pricing_plan_id: id,
				}),
			)
			.optional()
			.describe('An array of prices'),
		success_email: z
			.strictObject({
				subject_en: z.string().optional(),
				subject_de: z.string().optional(),
				body_en: z.string().optional(),
				body_de: z.string().optional(),
			})
			.optional(),
	}),
	'classic.listProducts': z.strictObject({}),
	'classic.createProduct': z.strictObject({
		name: z.string().describe('Product name'),
		success_url: z.string().optional(),
		cancel_url: z.string().optional(),
		error_url: z.string().optional(),
		page_header: z.string().optional(),
		page_footer: z.string().optional(),
		free: z.boolean().optional(),
		performance_period: z.boolean().optional(),
		performance_period_type: z
			.enum(['purchase_date', 'custom_text', 'relative_date'])
			.optional(),
		performance_period_text: z.string().optional(),
		form: z.enum(['download', 'course', 'event', 'service']).optional(),
		forward: z
			.strictObject({
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				email: z.string().optional(),
				coupon: z.string().optional(),
				campaign_id: id.optional(),
			})
			.optional(),
		prices_attributes: z
			.array(
				z.strictObject({
					id: id.optional(),
					position: z.number().int().optional(),
					pricing_plan_id: id,
				}),
			)
			.optional()
			.describe('An array of prices'),
		success_email: z
			.strictObject({
				subject_en: z.string().optional(),
				subject_de: z.string().optional(),
				body_en: z.string().optional(),
				body_de: z.string().optional(),
			})
			.optional(),
	}),
	'classic.listPublishers': z.strictObject({}),
	'classic.enrollPublisher': z.strictObject({
		id: segment.describe('Id'),
		affiliate_program_id: id.describe('Affilaite program ID'),
	}),
	'classic.unenrollPublisher': z.strictObject({
		id: segment.describe('Id'),
		affiliate_program_id: id.describe('Affilaite program ID'),
	}),
	'classic.listAffiliateRedirections': z.strictObject({}),
	'classic.getWebhookEndpoint': z.strictObject({ id: segment.describe('Id') }),
	'classic.updateWebhookEndpoint': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().describe('Webhook endpoint name'),
		url: z
			.string()
			.describe(
				'The whole https address. Replies show it only as far as the host, so keep it in your own records',
			),
		event_form: z.enum(['all_events', 'selected_events']).optional(),
		event_ids: z
			.array(id)
			.optional()
			.describe('Ids of the events, for selected_events'),
		request_format: z.enum(['x_www_form_urlencoded', 'json']).optional(),
	}),
	'classic.deleteWebhookEndpoint': z.strictObject({
		id: segment.describe('Id'),
	}),
	'classic.listWebhookEndpoints': z.strictObject({}),
	'classic.createWebhookEndpoint': z.strictObject({
		name: z.string().describe('Webhook endpoint name'),
		url: z
			.string()
			.describe(
				'The whole https address. Replies show it only as far as the host, so keep it in your own records',
			),
		event_form: z.enum(['all_events', 'selected_events']).optional(),
		event_ids: z
			.array(id)
			.optional()
			.describe('Ids of the events, for selected_events'),
		request_format: z.enum(['x_www_form_urlencoded', 'json']).optional(),
	}),
	'classic.getFunnel': z.strictObject({ id: segment.describe('Id') }),
	'classic.updateFunnel': z.strictObject({
		id: segment.describe('Id'),
		name: z.string().optional().describe('funnel name'),
		forward_url_params: z
			.boolean()
			.optional()
			.describe('Forward checkout URL params to the funnel pages'),
		funnel_node_attributes: z.strictObject({
			content_page_id: id.optional().describe('Required content_page_id'),
			form: z
				.enum(['node_page', 'node_link'])
				.optional()
				.describe('Funnel node form'),
			redirection_url: z
				.string()
				.optional()
				.describe('Redirection url if type is link'),
		}),
	}),
	'classic.deleteFunnel': z.strictObject({ id: segment.describe('Id') }),
	'classic.listFunnels': z.strictObject({}),
	'classic.createFunnel': z.strictObject({
		name: z.string().optional().describe('funnel name'),
		forward_url_params: z
			.boolean()
			.optional()
			.describe('Forward checkout URL params to the funnel pages'),
		funnel_node_attributes: z.strictObject({
			content_page_id: id.optional().describe('Required content_page_id'),
			form: z
				.enum(['node_page', 'node_link'])
				.optional()
				.describe('Funnel node form'),
			redirection_url: z
				.string()
				.optional()
				.describe('Redirection url if type is link'),
		}),
	}),
	'classic.getFunnelNode': z.strictObject({ id: segment.describe('Id') }),
	'classic.updateFunnelNode': z.strictObject({
		id: segment.describe('Id'),
		parent_id: id.optional(),
		direction: z
			.enum(['yes', 'no'])
			.optional()
			.describe('Funnel node direction'),
		content_page_id: id.optional().describe('Required postsell id'),
		form: z
			.enum(['node_page', 'node_link'])
			.optional()
			.describe('Funnel node form'),
		redirection_url: z
			.string()
			.optional()
			.describe('Redirection url if type is link'),
	}),
	'classic.deleteFunnelNode': z.strictObject({ id: segment.describe('Id') }),
	'classic.listFunnelNodes': z.strictObject({}),
	'classic.createFunnelNode': z.strictObject({
		parent_id: id.optional(),
		direction: z
			.enum(['yes', 'no'])
			.optional()
			.describe('Funnel node direction'),
		content_page_id: id.optional().describe('Required postsell id'),
		form: z
			.enum(['node_page', 'node_link'])
			.optional()
			.describe('Funnel node form'),
		redirection_url: z
			.string()
			.optional()
			.describe('Redirection url if type is link'),
	}),
	'classic.getProductFunnel': z.strictObject({ id: segment.describe('Id') }),
	'classic.updateProductFunnel': z.strictObject({
		id: segment.describe('Id'),
		product_id: id,
		funnel_id: id,
	}),
	'classic.deleteProductFunnel': z.strictObject({ id: segment.describe('Id') }),
	'classic.listProductFunnels': z.strictObject({}),
	'classic.createProductFunnel': z.strictObject({
		product_id: id,
		funnel_id: id,
	}),
	'classic.listTickets': z.strictObject({
		id: segment.describe('Event ID'),
		last_updated_date: when
			.optional()
			.describe('Last updated date of the tickets'),
		count: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return, at most 5000'),
	}),
};

export const ablefyEndpointOutputSchemas = {
	'orders.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						token: text.nullish(),
						payment_state: text.nullish(),
						recurring_form: text.nullish(),
						payment_method: text.nullish(),
						initiator: open.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
						currency: text.nullish(),
						payments_count: count.nullish(),
						payments_count_expected: open.nullish(),
						payment_success_dates: z.array(text).nullish(),
						payments_schedule_next_rate_date: text.nullish(),
						initial_order_amount_gross: open.nullish(),
						initial_order_amount_net: open.nullish(),
						order_amount_gross: open.nullish(),
						order_amount_net: open.nullish(),
						payer_id: text.nullish(),
						payer_data: map.nullish(),
						product_id: text.nullish(),
						upsell_type: text.nullish(),
						coupon_code: open.nullish(),
						gift_comment: open.nullish(),
						reseller: flag.nullish(),
						license_keys: open.nullish(),
						access_activated_at: text.nullish(),
						access_expiration_date: open.nullish(),
						access_lifetime: flag.nullish(),
						with_test_period: flag.nullish(),
						test_period_end_date: open.nullish(),
						with_custom_start: flag.nullish(),
						minimum_terms_data: z.array(open).nullish(),
						add_id_1: open.nullish(),
						add_id_2: open.nullish(),
						campaign_id: open.nullish(),
						publisher_id: open.nullish(),
						affiliate_program_id: open.nullish(),
						partner_referral_id: open.nullish(),
						tracking: map.nullish(),
						funnel_uniq_token: text.nullish(),
					})
					.nullish(),
				relationships: map.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
		included: z.array(included).nullish(),
	}),
	'orders.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					token: text.nullish(),
					payment_state: text.nullish(),
					recurring_form: text.nullish(),
					payment_method: text.nullish(),
					initiator: open.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					currency: text.nullish(),
					payments_count: count.nullish(),
					payments_count_expected: open.nullish(),
					payment_success_dates: z.array(text).nullish(),
					payments_schedule_next_rate_date: text.nullish(),
					initial_order_amount_gross: open.nullish(),
					initial_order_amount_net: open.nullish(),
					order_amount_gross: open.nullish(),
					order_amount_net: open.nullish(),
					payer_id: text.nullish(),
					payer_data: map.nullish(),
					product_id: text.nullish(),
					upsell_type: text.nullish(),
					coupon_code: open.nullish(),
					gift_comment: open.nullish(),
					reseller: flag.nullish(),
					license_keys: open.nullish(),
					access_activated_at: text.nullish(),
					access_expiration_date: open.nullish(),
					access_lifetime: flag.nullish(),
					with_test_period: flag.nullish(),
					test_period_end_date: open.nullish(),
					with_custom_start: flag.nullish(),
					minimum_terms_data: z.array(open).nullish(),
					add_id_1: open.nullish(),
					add_id_2: open.nullish(),
					campaign_id: open.nullish(),
					publisher_id: open.nullish(),
					affiliate_program_id: open.nullish(),
					partner_referral_id: open.nullish(),
					tracking: map.nullish(),
					funnel_uniq_token: text.nullish(),
				})
				.nullish(),
			relationships: map.nullish(),
		}),
		meta: map.nullish(),
		included: z.array(included).nullish(),
	}),
	'orders.cancel': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					token: text.nullish(),
					payment_state: text.nullish(),
					recurring_form: text.nullish(),
					payment_method: text.nullish(),
					initiator: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					currency: text.nullish(),
					payments_count: count.nullish(),
					payments_count_expected: open.nullish(),
					payment_success_dates: z.array(text).nullish(),
					payments_schedule_next_rate_date: text.nullish(),
					initial_order_amount_gross: open.nullish(),
					initial_order_amount_net: open.nullish(),
					order_amount_gross: open.nullish(),
					order_amount_net: open.nullish(),
					payer_id: text.nullish(),
					payer_data: map.nullish(),
					product_id: text.nullish(),
					upsell_type: text.nullish(),
					coupon_code: open.nullish(),
					gift_comment: open.nullish(),
					reseller: flag.nullish(),
					license_keys: open.nullish(),
					access_activated_at: text.nullish(),
					access_expiration_date: open.nullish(),
					access_lifetime: flag.nullish(),
					with_test_period: flag.nullish(),
					test_period_end_date: open.nullish(),
					with_custom_start: flag.nullish(),
					minimum_terms_data: z.array(open).nullish(),
					add_id_1: open.nullish(),
					add_id_2: open.nullish(),
					campaign_id: open.nullish(),
					publisher_id: open.nullish(),
					affiliate_program_id: open.nullish(),
					partner_referral_id: open.nullish(),
					tracking: map.nullish(),
					funnel_uniq_token: text.nullish(),
				})
				.nullish(),
			relationships: map.nullish(),
		}),
		meta: map.nullish(),
	}),
	'orders.refund': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({ status: text.nullish(), amount: count.nullish() })
				.nullish(),
		}),
		meta: map.nullish(),
	}),
	'products.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						internal_name: text.nullish(),
						description: text.nullish(),
						short_description: text.nullish(),
						form: text.nullish(),
						thumbnail_url: open.nullish(),
						focus_color: text.nullish(),
						display_price: count.nullish(),
						display_currency: text.nullish(),
						payment_url: text.nullish(),
						product_page_url: text.nullish(),
						ready_for_sale: flag.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'products.get': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						internal_name: text.nullish(),
						description: text.nullish(),
						short_description: text.nullish(),
						form: text.nullish(),
						thumbnail_url: open.nullish(),
						focus_color: text.nullish(),
						display_price: count.nullish(),
						display_currency: text.nullish(),
						payment_url: text.nullish(),
						product_page_url: text.nullish(),
						ready_for_sale: flag.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'orderItems.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						order_id: text.nullish(),
						product_id: text.nullish(),
						sellable_type: text.nullish(),
						sellable_id: text.nullish(),
						product_upsell_id: open.nullish(),
						category_key: text.nullish(),
						hidden_by_payer: flag.nullish(),
						pricing_plan_id: text.nullish(),
						pricing_plan_form: text.nullish(),
						price_count: count.nullish(),
						additional_fee_price: text.nullish(),
						currency_id: text.nullish(),
						plan_prefs: map.nullish(),
						prices_data: map.nullish(),
						vat_included: flag.nullish(),
						vat_setting_id: open.nullish(),
						tax_code: open.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						sellable_items: z
							.looseObject({
								data: z
									.array(
										z.looseObject({ type: open.nullish(), id: open.nullish() }),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'orderItems.get': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						order_id: text.nullish(),
						product_id: text.nullish(),
						sellable_type: text.nullish(),
						sellable_id: text.nullish(),
						product_upsell_id: open.nullish(),
						category_key: text.nullish(),
						hidden_by_payer: flag.nullish(),
						pricing_plan_id: text.nullish(),
						pricing_plan_form: text.nullish(),
						price_count: count.nullish(),
						additional_fee_price: text.nullish(),
						currency_id: text.nullish(),
						plan_prefs: map.nullish(),
						prices_data: map.nullish(),
						vat_included: flag.nullish(),
						vat_setting_id: open.nullish(),
						tax_code: open.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						sellable_items: z
							.looseObject({
								data: z
									.array(
										z.looseObject({ type: text.nullish(), id: text.nullish() }),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		included: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					attributes: z
						.looseObject({
							sellable_id: text.nullish(),
							product_id: text.nullish(),
							expires_at: open.nullish(),
							tickets_count: count.nullish(),
							ticket_id: open.nullish(),
							ticket_date_id: open.nullish(),
							tax_code: open.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		meta: map.nullish(),
	}),
	'orderItems.getDelivered': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						sellable_id: text.nullish(),
						product_id: text.nullish(),
						expires_at: open.nullish(),
						tickets_count: count.nullish(),
						ticket_id: open.nullish(),
						ticket_date_id: open.nullish(),
						tax_code: open.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'orderItems.renewDownloadLinks': z.looseObject({
		id: text,
		expires_at: text.nullish(),
		download_url: text.nullish(),
	}),
	'customers.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						email: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						full_name: text.nullish(),
						country_code: text.nullish(),
						orders_count: count.nullish(),
						first_order_at: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'customers.get': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						email: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						full_name: text.nullish(),
						country_code: text.nullish(),
						orders_count: count.nullish(),
						first_order_at: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'access.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						product_id: text.nullish(),
						payer_email: text.nullish(),
						access: z
							.looseObject({
								access_type: text.nullish(),
								access_valid_until: text.nullish(),
							})
							.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						product: z
							.looseObject({
								data: z
									.looseObject({ type: text.nullish(), id: text.nullish() })
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'invoices.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						number: text.nullish(),
						state: text.nullish(),
						form: text.nullish(),
						order_id: text.nullish(),
						parent_invoice_id: open.nullish(),
						product_id: text.nullish(),
						product_name: text.nullish(),
						payer_name: text.nullish(),
						payer_email: text.nullish(),
						payer_vat_no: open.nullish(),
						currency: text.nullish(),
						amount_gross: text.nullish(),
						vat_amount: text.nullish(),
						vat_rate: text.nullish(),
						deadline: text.nullish(),
						issued_at: text.nullish(),
						created_at: text.nullish(),
						child_invoice_ids: z.array(open).nullish(),
						line_items: z
							.array(
								z.looseObject({
									name: text.nullish(),
									net: count.nullish(),
									gross: count.nullish(),
									vat_amount: count.nullish(),
									vat_rate: count.nullish(),
									discount: count.nullish(),
									additional_fee: count.nullish(),
									performance_period: open.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'invoices.get': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						number: text.nullish(),
						state: text.nullish(),
						form: text.nullish(),
						order_id: text.nullish(),
						parent_invoice_id: open.nullish(),
						product_id: text.nullish(),
						product_name: text.nullish(),
						payer_name: text.nullish(),
						payer_email: text.nullish(),
						payer_vat_no: open.nullish(),
						currency: text.nullish(),
						amount_gross: text.nullish(),
						vat_amount: text.nullish(),
						vat_rate: text.nullish(),
						deadline: text.nullish(),
						issued_at: text.nullish(),
						created_at: text.nullish(),
						child_invoice_ids: z.array(open).nullish(),
						line_items: z
							.array(
								z.looseObject({
									name: text.nullish(),
									net: count.nullish(),
									gross: count.nullish(),
									vat_amount: count.nullish(),
									vat_rate: count.nullish(),
									discount: count.nullish(),
									additional_fee: count.nullish(),
									performance_period: open.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'deals.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						state: text.nullish(),
						id_for_seller: count.nullish(),
						reference_id: text.nullish(),
						deal_link: text.nullish(),
						product_id: text.nullish(),
						product_name: text.nullish(),
						pricing_plan_id: text.nullish(),
						closer_stm_id: text.nullish(),
						additional_stm_ids: z.array(text).nullish(),
						order_id: text.nullish(),
						finalized_at: text.nullish(),
						created_at: text.nullish(),
						payer_email: text.nullish(),
						payer_fullname: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'deals.get': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						state: text.nullish(),
						id_for_seller: count.nullish(),
						reference_id: text.nullish(),
						deal_link: text.nullish(),
						product_id: text.nullish(),
						product_name: text.nullish(),
						pricing_plan_id: text.nullish(),
						closer_stm_id: text.nullish(),
						additional_stm_ids: z.array(text).nullish(),
						order_id: text.nullish(),
						finalized_at: text.nullish(),
						created_at: text.nullish(),
						payer_email: text.nullish(),
						payer_fullname: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'salesTeam.listMembers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						email: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						terms_accepted: flag.nullish(),
						payout_enabled: flag.nullish(),
						sales_team_ids: z.array(text).nullish(),
						role_incentives: z
							.array(
								z.looseObject({
									product_id: text.nullish(),
									role_name: text.nullish(),
									can_create_deal: flag.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'salesTeam.getMember': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						email: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						terms_accepted: flag.nullish(),
						payout_enabled: flag.nullish(),
						sales_team_ids: z.array(text).nullish(),
						role_incentives: z
							.array(
								z.looseObject({
									product_id: text.nullish(),
									role_name: text.nullish(),
									can_create_deal: flag.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'salesTeam.listInvites': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						email: text.nullish(),
						status: text.nullish(),
						sales_team_member_id: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'salesTeam.listCommissions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						sales_team_member_id: text.nullish(),
						deal_id: text.nullish(),
						role_name: text.nullish(),
						commission_rate: count.nullish(),
						bonus: count.nullish(),
						amount: count.nullish(),
						payout_via_ablefy: flag.nullish(),
						created_at: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'seller.getPlan': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						seller_id: text.nullish(),
						plan_id: text.nullish(),
						plan_name: text.nullish(),
						billing_cycle: text.nullish(),
						state: text.nullish(),
						next_billing_date: text.nullish(),
						active_until: open.nullish(),
						live_enabled: flag.nullish(),
					})
					.nullish(),
				relationships: z
					.looseObject({
						options_subscriptions: z
							.looseObject({
								data: z
									.array(
										z.looseObject({ id: text.nullish(), type: text.nullish() }),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		included: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					attributes: z
						.looseObject({
							option_id: text.nullish(),
							option_key: text.nullish(),
							option_name: text.nullish(),
							option_price: text.nullish(),
							currency: text.nullish(),
							is_free: flag.nullish(),
							option_category_names: z.array(text).nullish(),
							state: text.nullish(),
							created_at: text.nullish(),
							canceled_at: text.nullish(),
							active_until: text.nullish(),
							pending_option_key: open.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		meta: map.nullish(),
	}),
	'seller.getMemberUsage': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					counted: flag.nullish(),
					members_count: count.nullish(),
					member_allowance: count.nullish(),
					last_reconciled_at: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'seller.get': z.looseObject({
		sub: text,
		email: text.nullish(),
		email_verified: flag.nullish(),
		name: text.nullish(),
		given_name: text.nullish(),
		family_name: text.nullish(),
		profile_picture: text.nullish(),
	}),
	'account.get': z.looseObject({
		sign_in: z.enum(['api_key', 'client_credentials', 'oauth']),
		details: open.nullish(),
	}),
	'webhookEndpoints.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						url: text.nullish(),
						state: text.nullish(),
						event_form: text.nullish(),
						event_ids: z.array(open).nullish(),
						request_format: text.nullish(),
						retry_till_successful: flag.nullish(),
						whitelist_product_ids: z.array(text).nullish(),
						seller_id: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: map.nullish(),
			}),
		),
		links: z.looseObject({ next: text.nullish() }).nullish(),
		meta: map.nullish(),
	}),
	'webhookEndpoints.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					name: text.nullish(),
					url: text.nullish(),
					state: text.nullish(),
					event_form: text.nullish(),
					event_ids: z.array(open).nullish(),
					request_format: text.nullish(),
					retry_till_successful: flag.nullish(),
					whitelist_product_ids: z.array(text).nullish(),
					seller_id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
				})
				.nullish(),
			relationships: map.nullish(),
		}),
		meta: map.nullish(),
	}),
	'webhookEndpoints.get': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						url: text.nullish(),
						state: text.nullish(),
						event_form: text.nullish(),
						event_ids: z.array(open).nullish(),
						request_format: text.nullish(),
						retry_till_successful: flag.nullish(),
						whitelist_product_ids: z.array(text).nullish(),
						seller_id: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: map.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'webhookEndpoints.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					name: text.nullish(),
					url: text.nullish(),
					state: text.nullish(),
					event_form: text.nullish(),
					event_ids: z.array(open).nullish(),
					request_format: text.nullish(),
					retry_till_successful: flag.nullish(),
					whitelist_product_ids: z.array(text).nullish(),
					seller_id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
				})
				.nullish(),
			relationships: map.nullish(),
		}),
		meta: map.nullish(),
	}),
	'webhookEndpoints.delete': z.null(),
	'webhookEndpoints.pause': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						url: text.nullish(),
						state: text.nullish(),
						event_form: text.nullish(),
						event_ids: z.array(open).nullish(),
						request_format: text.nullish(),
						retry_till_successful: flag.nullish(),
						whitelist_product_ids: z.array(text).nullish(),
						seller_id: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: map.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'webhookEndpoints.resume': z.looseObject({
		data: z
			.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						url: text.nullish(),
						state: text.nullish(),
						event_form: text.nullish(),
						event_ids: z.array(open).nullish(),
						request_format: text.nullish(),
						retry_till_successful: flag.nullish(),
						whitelist_product_ids: z.array(text).nullish(),
						seller_id: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
				relationships: map.nullish(),
			})
			.nullish(),
		meta: map.nullish(),
	}),
	'checkout.start': session,
	'deals.startCreation': session,
	'deals.startChange': session,
	'classic.getTransfer': open,
	'classic.getPayment': open,
	'classic.refundPayment': open,
	'classic.listPricingPlans': open,
	'classic.getPricingPlan': open,
	'classic.deletePricingPlan': z.null(),
	'classic.cancelOrder': open,
	'classic.getOrder': open,
	'classic.createFreeOrder': open,
	'classic.listInvoices': open,
	'classic.getProduct': open,
	'classic.updateProduct': open,
	'classic.listProducts': open,
	'classic.createProduct': open,
	'classic.listPublishers': open,
	'classic.enrollPublisher': open,
	'classic.unenrollPublisher': open,
	'classic.listAffiliateRedirections': open,
	'classic.getWebhookEndpoint': open,
	'classic.updateWebhookEndpoint': open,
	'classic.deleteWebhookEndpoint': z.null(),
	'classic.listWebhookEndpoints': open,
	'classic.createWebhookEndpoint': open,
	'classic.getFunnel': open,
	'classic.updateFunnel': open,
	'classic.deleteFunnel': z.null(),
	'classic.listFunnels': open,
	'classic.createFunnel': open,
	'classic.getFunnelNode': open,
	'classic.updateFunnelNode': open,
	'classic.deleteFunnelNode': z.null(),
	'classic.listFunnelNodes': open,
	'classic.createFunnelNode': open,
	'classic.getProductFunnel': open,
	'classic.updateProductFunnel': open,
	'classic.deleteProductFunnel': z.null(),
	'classic.listProductFunnels': open,
	'classic.createProductFunnel': open,
	'classic.listTickets': open,
};
