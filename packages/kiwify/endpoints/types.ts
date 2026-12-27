import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Parts the reference leaves open or that differ by product: addresses, access, tracking values.
const open = z.json();

const day = z.iso.date({ error: 'Give a day such as 2026-11-30' });
const moment = z.union(
	[z.iso.date(), z.iso.datetime({ offset: true, local: true })],
	{
		error:
			'Give a day such as 2026-11-30, or a time such as 2026-11-30T14:00:00Z',
	},
);
const hookAddress = z.url({
	protocol: /^https$/,
	error: 'Give a public https address',
});
/** Kiwify takes at most 90 days in one search. */
const within90 = (from?: string, to?: string) =>
	from === undefined ||
	to === undefined ||
	(Date.parse(to) >= Date.parse(from) &&
		Date.parse(to) - Date.parse(from) <= 90 * 86_400_000);
const PRODUCER_ONLY = [
	'subscription_trial_started',
	'subscription_trial_canceled',
	'subscription_plan_changed',
];

const page = <T extends z.ZodType>(data: T) =>
	z.looseObject({
		pagination: z
			.looseObject({
				count: count.nullish(),
				page_number: count.nullish(),
				page_size: count.nullish(),
			})
			.nullish(),
		data,
	});
const named = z.looseObject({ id: text, name: text.nullish() });
const customer = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	cpf: text.nullish(),
	cnpj: text.nullish(),
	mobile: text.nullish(),
	instagram: text.nullish(),
	country: text.nullish(),
	address: open.nullish(),
});
const plan = z.looseObject({
	id: text,
	status: text.nullish(),
	installment_number: count.nullish(),
	installment_quantity: count.nullish(),
	due_date: text.nullish(),
	next_charge_date: text.nullish(),
	installment_amount: count.nullish(),
	total_amount: count.nullish(),
	customer_access: open.nullish(),
	charges: open.nullish(),
});
/** Amounts have no decimal point, as in 8853. */
const sale = z.looseObject({
	id: text,
	reference: text.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	product: named.nullish(),
	shipping: open.nullish(),
	payment_method: text.nullish(),
	net_amount: count.nullish(),
	currency: text.nullish(),
	customer: customer.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	approved_date: text.nullish(),
	refunded_at: text.nullish(),
	boleto_url: text.nullish(),
	card_last_digits: text.nullish(),
	card_rejection_reason: text.nullish(),
	card_type: text.nullish(),
	installments: count.nullish(),
	is_one_click: flag.nullish(),
	parent_order_id: text.nullish(),
	sale_type: text.nullish(),
	two_cards: flag.nullish(),
	payment: z
		.looseObject({
			charge_amount: count.nullish(),
			charge_currency: text.nullish(),
			net_amount: count.nullish(),
			product_base_price: count.nullish(),
			fee: count.nullish(),
		})
		.nullish(),
	tracking: open.nullish(),
	revenue_partners: z.array(open).nullish(),
	affiliate_commission: z
		.looseObject({
			name: text.nullish(),
			document: text.nullish(),
			email: text.nullish(),
			amount: count.nullish(),
		})
		.nullish(),
	scheduled_installment: plan.nullish(),
});
const product = z.looseObject({
	id: text,
	name: text.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	currency: text.nullish(),
	price: count.nullish(),
	payment_type: text.nullish(),
	affiliate_enabled: flag.nullish(),
	created_at: text.nullish(),
});
const priced = z.looseObject({
	id: text,
	name: text.nullish(),
	currency: text.nullish(),
	price: count.nullish(),
});
const affiliate = z.looseObject({
	affiliate_id: text,
	name: text.nullish(),
	email: text.nullish(),
	company_name: text.nullish(),
	director_cpf: text.nullish(),
	company_cnpj: text.nullish(),
	product: named.nullish(),
	commission: count.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
});
const balance = z.looseObject({
	available: count,
	pending: count.nullish(),
	legal_entity_id: text.nullish(),
});
const payout = z.looseObject({
	id: text,
	amount: count.nullish(),
	status: text.nullish(),
	legal_entity_id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
/** Of the address only the server is shown, and the signing token only by the call that makes the webhook. */
const webhook = z.looseObject({
	id: text,
	name: text.nullish(),
	url: text.nullish(),
	products: text.nullish(),
	triggers: z.array(text).nullish(),
	token: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});

export const kiwifyEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'affiliates.get': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
	'affiliates.update': z.strictObject({
		id: segment.describe('Its id, from the list.'),
		commission: z
			.number()
			.min(1)
			.max(8500)
			.describe(
				'Commission, written as affiliates.get shows it. The reference shows 4600 without a unit, and the connector of Kiwify takes a percentage from 0.01 to 85. So 4600 is most likely 46%, and 50 would be half a percent. Read the present value first.',
			),
		status: z
			.enum(['active', 'blocked', 'refused'])
			.describe('active lets them sell, blocked and refused stop them.'),
	}),
	'affiliates.list': z.strictObject({
		page_size: z.number().int().min(1).optional().describe('Results per page.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1.'),
		status: z
			.string()
			.optional()
			.describe(
				'Only affiliates with this status, such as active, pending, blocked or refused.',
			),
		product_id: id
			.optional()
			.describe('Only this product: its id from products.list.'),
		search: z.string().optional().describe('Part of the name.'),
	}),
	'participants.list': z.strictObject({
		product_id: segment.describe(
			'Id of the event product, from products.list.',
		),
		checked_in: z
			.boolean()
			.optional()
			.describe('true for people who checked in, false for the others.'),
		page_size: z.number().int().min(1).optional().describe('Results per page.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1.'),
		created_at_start_date: moment
			.optional()
			.describe('Only what was made from this day or moment on.'),
		created_at_end_date: moment
			.optional()
			.describe('Only what was made up to this day or moment.'),
		updated_at_start_date: moment
			.optional()
			.describe('Only what changed from this day or moment on.'),
		updated_at_end_date: moment
			.optional()
			.describe('Only what changed up to this day or moment.'),
		external_id: id.optional().describe('Only the ticket with this code.'),
		batch_id: id
			.optional()
			.describe('Only this batch of tickets: its id from products.get.'),
		phone: z.string().optional().describe('Only this phone number.'),
		cpf: z.string().optional().describe('Only this CPF, in digits.'),
		order_id: id.optional().describe('Only this sale.'),
	}),
	'balances.list': z.strictObject({}),
	'balances.get': z.strictObject({
		legal_entity_id: segment.describe(
			'Id of a company of the account, from account.get.',
		),
	}),
	'payouts.create': z.strictObject({
		amount: z
			.number()
			.int()
			.min(1)
			.describe(
				'Amount to pay out, written as in balances.list. The reference does not name the unit. It is most likely centavos, so 5000 is R$ 50.00: a payout in its examples shows 49633, which is R$ 500.00 less the fee.',
			),
		idempotency_key: z
			.uuid()
			.describe(
				'A UUID that is new for each payout, and the same when you repeat a call. It becomes the id of the payout.',
			),
	}),
	'payouts.list': z.strictObject({
		legal_entity_id: id
			.optional()
			.describe('A company of the account: its id from account.get.'),
		page_size: z.number().int().min(1).optional().describe('Results per page.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1.'),
	}),
	'payouts.get': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
	'products.list': z.strictObject({
		page_size: z.number().int().min(1).optional().describe('Results per page.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1.'),
	}),
	'products.get': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
	'sales.list': z
		.strictObject({
			status: z
				.enum([
					'approved',
					'authorized',
					'chargedback',
					'paid',
					'pending',
					'pending_refund',
					'processing',
					'refunded',
					'refund_requested',
					'refused',
					'waiting_payment',
				])
				.optional()
				.describe('Only sales with this status.'),
			view_full_sale_details: z
				.boolean()
				.optional()
				.describe('Add payment, tracking and commissions to each sale.'),
			payment_method: z
				.enum(['boleto', 'credit_card', 'pix'])
				.optional()
				.describe('Only this way to pay.'),
			product_id: id
				.optional()
				.describe('Only this product: its id from products.list.'),
			affiliate_id: id
				.optional()
				.describe(
					'Only sales of this affiliate: affiliate_id from affiliates.list.',
				),
			page_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Results per page.'),
			page_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1.'),
			start_date: moment.describe(
				'First day or moment. Kiwify does not name the time zone.',
			),
			end_date: moment.describe(
				'Last day or moment, at most 90 days after the first. Kiwify does not name the time zone or say whether the last day counts whole, so give the day after it and look at created_at.',
			),
			updated_at_start_date: moment
				.optional()
				.describe('Only what changed from this day or moment on.'),
			updated_at_end_date: moment
				.optional()
				.describe('Only what changed up to this day or moment.'),
		})
		.refine(
			(value) => within90(value.start_date, value.end_date),
			'end_date has to be at most 90 days after start_date',
		),
	'sales.refund': z.strictObject({
		id: segment.describe('Its id, from the list.'),
		pixKey: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Pix key of the buyer. A sale paid by boleto needs it, because the money cannot go back the way it came. The account has to be under the CPF the buyer used. With a wrong key the refund fails and can be tried again.',
			),
	}),
	'sales.get': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
	'sales.getStats': z.strictObject({
		product_id: id
			.optional()
			.describe('Only this product: its id from products.list.'),
		start_date: moment.optional().describe('First day or moment.'),
		end_date: moment.optional().describe('Last day or moment.'),
	}),
	'installmentPlans.list': z
		.strictObject({
			page_size: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Results per page.'),
			page_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1.'),
			created_start: day
				.optional()
				.describe('First day, in the time of São Paulo. Give created_end too.'),
			created_end: day
				.optional()
				.describe(
					'Last day, in the time of São Paulo, at most 90 days after the first.',
				),
			product_id: id
				.optional()
				.describe('Only this product: its id from products.list.'),
			offer_id: id
				.optional()
				.describe('Only this offer: its id from products.get.'),
			payment_method: z
				.enum(['pix', 'boleto', 'credit_card'])
				.optional()
				.describe('Only this way to pay.'),
			status: z
				.enum(['active', 'overdue', 'settled', 'paused', 'cancelled'])
				.optional()
				.describe('Only plans with this status.'),
			customer: z
				.string()
				.optional()
				.describe('Part of the name or email of the buyer.'),
		})
		.refine(
			(value) => within90(value.created_start, value.created_end),
			'created_end has to be at most 90 days after created_start',
		)
		.refine(
			(value) =>
				(value.created_start === undefined) ===
				(value.created_end === undefined),
			'created_start and created_end go together',
		),
	'installmentPlans.get': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
	'webhooks.list': z.strictObject({
		page_size: z.number().int().min(1).optional().describe('Results per page.'),
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1.'),
		product_id: id
			.optional()
			.describe('Only this product: its id from products.list.'),
		search: z.string().optional().describe('Part of the name.'),
	}),
	'webhooks.create': z
		.strictObject({
			name: z.string().min(1).describe('Name of the webhook.'),
			url: hookAddress.describe(
				'Public https address that takes the events. Kiwify adds ?signature= to it.',
			),
			products: z
				.string()
				.min(1)
				.describe(
					'all for every product, the id of one product, all_affiliations for products you promote, or all_coproductions for products you co-produce.',
				),
			triggers: z
				.array(
					z.enum([
						'boleto_gerado',
						'pix_gerado',
						'carrinho_abandonado',
						'compra_recusada',
						'compra_aprovada',
						'compra_reembolsada',
						'chargeback',
						'subscription_canceled',
						'subscription_late',
						'subscription_renewed',
						'subscription_trial_started',
						'subscription_trial_canceled',
						'subscription_plan_changed',
					]),
				)
				.min(1)
				.describe(
					'What to send. compra_aprovada is an approved order, compra_reembolsada a refund, carrinho_abandonado an abandoned cart.',
				),
			token: z
				.string()
				.min(12)
				.describe(
					'Secret that signs the events. Take a long random text and keep it: no other call shows it.',
				),
		})
		.refine(
			(value) =>
				!['all_affiliations', 'all_coproductions'].includes(value.products) ||
				!value.triggers.some((name) => PRODUCER_ONLY.includes(name)),
			'Trial and plan change events are only for your own products',
		),
	'webhooks.get': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
	'webhooks.update': z
		.strictObject({
			id: segment.describe('Its id, from the list.'),
			name: z.string().min(1).describe('Name of the webhook.'),
			url: hookAddress.describe(
				'Public https address that takes the events. Kiwify adds ?signature= to it.',
			),
			products: z
				.string()
				.min(1)
				.describe(
					'all for every product, the id of one product, all_affiliations for products you promote, or all_coproductions for products you co-produce.',
				),
			triggers: z
				.array(
					z.enum([
						'boleto_gerado',
						'pix_gerado',
						'carrinho_abandonado',
						'compra_recusada',
						'compra_aprovada',
						'compra_reembolsada',
						'chargeback',
						'subscription_canceled',
						'subscription_late',
						'subscription_renewed',
						'subscription_trial_started',
						'subscription_trial_canceled',
						'subscription_plan_changed',
					]),
				)
				.min(1)
				.describe(
					'What to send. compra_aprovada is an approved order, compra_reembolsada a refund, carrinho_abandonado an abandoned cart.',
				),
			token: z
				.string()
				.min(1)
				.describe(
					'Secret that signs the events. Give the present one to keep it. No call shows it, so it has to come from the person.',
				),
		})
		.refine(
			(value) =>
				!['all_affiliations', 'all_coproductions'].includes(value.products) ||
				!value.triggers.some((name) => PRODUCER_ONLY.includes(name)),
			'Trial and plan change events are only for your own products',
		),
	'webhooks.delete': z.strictObject({
		id: segment.describe('Its id, from the list.'),
	}),
};

export const kiwifyEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: text,
		company_name: text.nullish(),
		director_cpf: text.nullish(),
		company_cnpj: text.nullish(),
		legal_entities: z
			.array(
				z.looseObject({
					id: text,
					active: flag.nullish(),
					company_name: text.nullish(),
					director_cpf: text.nullish(),
					company_cnpj: text.nullish(),
					pix_key: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'affiliates.get': affiliate,
	'affiliates.update': affiliate,
	'affiliates.list': page(z.array(affiliate)),
	'participants.list': page(
		z.looseObject({
			max_tickets: count.nullish(),
			available: count.nullish(),
			issued_tickets: count.nullish(),
			sold_tickets: count.nullish(),
			total_checkin: count.nullish(),
			participants: z.array(
				z.looseObject({
					id: text,
					external_id: text.nullish(),
					batch_id: text.nullish(),
					batch_name: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
					cpf: text.nullish(),
					phone: text.nullish(),
					order_id: text.nullish(),
					checkin_at: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
				}),
			),
		}),
	),
	'balances.list': z.union([balance, z.array(balance)]),
	'balances.get': balance,
	'payouts.create': payout.extend({
		id: z.string().min(1),
		note: z
			.string()
			.optional()
			.describe(
				'Set by the plugin when something about the payout needs attention.',
			),
	}),
	'payouts.list': page(z.array(payout)),
	'payouts.get': payout,
	'products.list': page(z.array(product)),
	'products.get': product.extend({
		links: z.array(open).nullish(),
		offers: z.array(priced).nullish(),
		subscriptions: z.array(priced).nullish(),
		bumps: z.array(open).nullish(),
		event_settings: open.nullish(),
		event_batches: z.array(priced).nullish(),
		revenue_partners: z.array(open).nullish(),
	}),
	'sales.list': page(z.array(sale)),
	'sales.refund': z.looseObject({
		refunded: z.union([z.literal(true), z.literal('true')]),
	}),
	'sales.get': sale,
	'sales.getStats': z.looseObject({
		total_sales: count,
		total_net_amount: count.nullish(),
		credit_card_approval_rate: count.nullish(),
		refund_rate: count.nullish(),
		chargeback_rate: count.nullish(),
		total_boleto_generated: count.nullish(),
		total_boleto_paid: count.nullish(),
		boleto_rate: count.nullish(),
	}),
	'installmentPlans.list': page(
		z.array(
			plan.extend({
				payment_method: text.nullish(),
				installments: open.nullish(),
				product: named.nullish(),
				customer: customer.nullish(),
				created_at: text.nullish(),
			}),
		),
	),
	'installmentPlans.get': plan.extend({
		payment_method: text.nullish(),
		interest_total: count.nullish(),
		product: named.nullish(),
		customer: customer.nullish(),
		purchase_order: open.nullish(),
		created_at: text.nullish(),
	}),
	'webhooks.list': page(z.array(webhook)),
	'webhooks.create': webhook,
	'webhooks.get': webhook,
	'webhooks.update': webhook,
	'webhooks.delete': z.null(),
};
