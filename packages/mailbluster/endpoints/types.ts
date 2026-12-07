import { z } from 'zod';

// Responses. Every field is optional or nullable so a field MailBluster adds,
// drops or nulls does not break a read; unknown fields pass through.

const FieldValues = z.record(z.string(), z.unknown());

export const LeadSchema = z
	.object({
		id: z.union([z.number(), z.string()]).nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		fullName: z.string().nullish(),
		/** Custom field values keyed by field merge tag. */
		fields: FieldValues.nullish(),
		email: z.string().nullish(),
		timezone: z.string().nullish(),
		ipAddress: z.string().nullish(),
		subscribed: z.boolean().nullish(),
		/** "waiting" while a double opt-in mail is unanswered, else null. */
		optInStatus: z.string().nullish(),
		/** Deprecated by MailBluster; use `fields`. */
		meta: z.record(z.string(), z.unknown()).nullish(),
		tags: z.array(z.string()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	})
	.passthrough();
export type Lead = z.infer<typeof LeadSchema>;

export const FieldSchema = z
	.object({
		id: z.union([z.number(), z.string()]).nullish(),
		fieldLabel: z.string().nullish(),
		fieldMergeTag: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	})
	.passthrough();
export type Field = z.infer<typeof FieldSchema>;

export const ProductSchema = z
	.object({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	})
	.passthrough();
export type Product = z.infer<typeof ProductSchema>;

const Money = z.union([z.string(), z.number()]);

export const OrderSchema = z
	.object({
		id: z.union([z.string(), z.number()]).nullish(),
		currency: z.string().nullish(),
		/** A decimal string such as "10.64". */
		totalPrice: Money.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		/** The customer, as a lead. */
		lead: LeadSchema.nullish(),
		campaign: z
			.object({
				id: z.union([z.number(), z.string()]).nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				recipientName: z.string().nullish(),
			})
			.passthrough()
			.nullish(),
		orderItems: z
			.array(
				z
					.object({
						price: Money.nullish(),
						quantity: z.number().nullish(),
						totalPrice: Money.nullish(),
						product: ProductSchema.nullish(),
					})
					.passthrough(),
			)
			.nullish(),
	})
	.passthrough();
export type Order = z.infer<typeof OrderSchema>;

/** Page details on the product and order lists. */
export const PageMetaSchema = z
	.object({
		total: z.number().nullish(),
		prevPageNo: z.number().nullish(),
		pageNo: z.number().nullish(),
		nextPageNo: z.number().nullish(),
		perPage: z.number().nullish(),
		totalPage: z.number().nullish(),
	})
	.passthrough();

const message = z.string().nullish();

export const LeadResultSchema = z
	.object({ message, lead: LeadSchema })
	.passthrough();
export const LeadDeleteResultSchema = z
	.object({ message, leadHash: z.string() })
	.passthrough();

export const FieldResultSchema = z
	.object({ message, field: FieldSchema })
	.passthrough();
export const FieldListSchema = z
	.object({ fields: z.array(FieldSchema) })
	.passthrough();

export const ProductResultSchema = z
	.object({ message, product: ProductSchema })
	.passthrough();
export const ProductListSchema = z
	.object({ products: z.array(ProductSchema), meta: PageMetaSchema.nullish() })
	.passthrough();

export const OrderResultSchema = z
	.object({ message, order: OrderSchema })
	.passthrough();
export const OrderListSchema = z
	.object({ orders: z.array(OrderSchema), meta: PageMetaSchema.nullish() })
	.passthrough();

/** Answer to every delete except a lead's: the deleted id. */
export const DeleteResultSchema = z
	.object({ message, id: z.union([z.string(), z.number()]) })
	.passthrough();

// Inputs

const tagList = z.array(z.string().min(1));

/** The lead to act on: its MailBluster hash, or its email (hashed for you). */
const LeadRef = z.object({
	leadHash: z
		.string()
		.regex(/^[0-9a-fA-F]{32}$/, 'leadHash is the 32-character MD5 hash')
		.optional()
		.describe('MD5 hash of the lead email, as MailBluster keys leads.'),
	email: z
		.string()
		.trim()
		.email()
		.optional()
		.describe(
			'The lead email. The plugin sends its MD5 hash; give this or leadHash.',
		),
});

const refine = <T extends { leadHash?: string; email?: string }>(v: T) =>
	Boolean(v.leadHash) !== Boolean(v.email);
const refineMessage = { message: 'Give exactly one of leadHash or email' };

const LeadFields = {
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	fields: FieldValues.optional().describe(
		'Custom field values keyed by field merge tag (see fields.list).',
	),
	timezone: z
		.string()
		.optional()
		.describe('IANA timezone, e.g. America/New_York.'),
	ipAddress: z
		.string()
		.optional()
		.describe('Used to look up country, city and timezone.'),
	meta: z
		.record(z.string(), z.unknown())
		.optional()
		.describe('Deprecated by MailBluster; use fields.'),
};

export const LeadsCreateInputSchema = z.object({
	email: z.string().email(),
	subscribed: z
		.boolean()
		.describe(
			'Whether the lead may receive campaigns. Ignored when doubleOptIn is true.',
		),
	...LeadFields,
	doubleOptIn: z
		.boolean()
		.optional()
		.describe(
			'Send the lead an opt-in confirmation email (needs a connected sending provider).',
		),
	tags: tagList.optional().describe('Tag names; missing tags are created.'),
	overrideExisting: z
		.boolean()
		.optional()
		.describe(
			'If a lead with this email exists, overwrite it instead of failing.',
		),
});

export const LeadsGetInputSchema = LeadRef.refine(refine, refineMessage);

export const LeadsUpdateInputSchema = LeadRef.extend({
	newEmail: z
		.string()
		.email()
		.optional()
		.describe("Change the lead's email address."),
	...LeadFields,
	subscribed: z.boolean().optional(),
	addTags: tagList.optional().describe('Tags to attach (created if missing).'),
	removeTags: tagList
		.optional()
		.describe('Tags to detach. Runs after addTags.'),
}).refine(refine, refineMessage);

export const LeadsDeleteInputSchema = LeadRef.refine(refine, refineMessage);

export const FieldsCreateInputSchema = z.object({
	fieldLabel: z.string().min(1).describe('Label shown in MailBluster.'),
	fieldMergeTag: z
		.string()
		.min(1)
		.describe('Merge tag used as the key in lead `fields`.'),
});

export const FieldsListInputSchema = z.object({});

const fieldId = z.union([z.number().int(), z.string().min(1)]);

export const FieldsUpdateInputSchema = FieldsCreateInputSchema.extend({
	fieldId,
});

export const FieldsDeleteInputSchema = z.object({ fieldId });

const page = {
	pageNo: z.number().int().min(1).optional().describe('Page number, from 1.'),
	perPage: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Items per page (MailBluster default 10).'),
};

export const ProductsCreateInputSchema = z.object({
	id: z.string().min(1).describe('Your own unique product id.'),
	name: z.string().min(1),
});

export const ProductsListInputSchema = z.object(page);

const productId = z.string().min(1);

export const ProductsGetInputSchema = z.object({ productId });

export const ProductsUpdateInputSchema = z.object({
	productId,
	name: z.string().min(1),
});

export const ProductsDeleteInputSchema = z.object({ productId });

const OrderCustomer = z.object({
	email: z
		.string()
		.email()
		.describe('A lead with this email is used, or created if missing.'),
	firstName: z.string().optional(),
	lastName: z.string().optional(),
	fields: FieldValues.optional(),
	timezone: z.string().optional(),
	ipAddress: z.string().optional(),
	subscribed: z
		.boolean()
		.optional()
		.describe('MailBluster default: true for a new customer lead.'),
	doubleOptIn: z
		.boolean()
		.optional()
		.describe('Send the customer an opt-in confirmation email.'),
	meta: z.record(z.string(), z.unknown()).optional(),
	tags: tagList.optional().describe('Merged with the lead’s existing tags.'),
});

const OrderItem = z.object({
	id: z.string().min(1).describe('Product id (created if missing).'),
	name: z.string().min(1),
	price: z.number().nonnegative(),
	quantity: z.number().int().positive(),
});

export const OrdersCreateInputSchema = z.object({
	id: z.string().min(1).describe('Your own unique order id.'),
	customer: OrderCustomer,
	currency: z.string().min(3).max(3).describe('ISO currency code, e.g. USD.'),
	totalPrice: z.number().nonnegative(),
	items: z.array(OrderItem).min(1),
	campaignId: z
		.number()
		.int()
		.optional()
		.describe('The campaign this order came from.'),
});

export const OrdersListInputSchema = z.object(page);

const orderId = z.string().min(1);

export const OrdersGetInputSchema = z.object({ orderId });

export const OrdersUpdateInputSchema = z.object({
	orderId,
	customer: OrderCustomer.partial().optional(),
	currency: z.string().min(3).max(3).optional(),
	totalPrice: z.number().nonnegative().optional(),
	items: z
		.array(OrderItem)
		.optional()
		.describe('Replaces every item on the order.'),
	campaignId: z.number().int().optional(),
});

export const OrdersDeleteInputSchema = z.object({ orderId });

export const EndpointInputSchemas = {
	'leads.create': LeadsCreateInputSchema,
	'leads.get': LeadsGetInputSchema,
	'leads.update': LeadsUpdateInputSchema,
	'leads.delete': LeadsDeleteInputSchema,
	'fields.create': FieldsCreateInputSchema,
	'fields.list': FieldsListInputSchema,
	'fields.update': FieldsUpdateInputSchema,
	'fields.delete': FieldsDeleteInputSchema,
	'products.create': ProductsCreateInputSchema,
	'products.list': ProductsListInputSchema,
	'products.get': ProductsGetInputSchema,
	'products.update': ProductsUpdateInputSchema,
	'products.delete': ProductsDeleteInputSchema,
	'orders.create': OrdersCreateInputSchema,
	'orders.list': OrdersListInputSchema,
	'orders.get': OrdersGetInputSchema,
	'orders.update': OrdersUpdateInputSchema,
	'orders.delete': OrdersDeleteInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'leads.create': LeadResultSchema,
	'leads.get': LeadSchema,
	'leads.update': LeadResultSchema,
	'leads.delete': LeadDeleteResultSchema,
	'fields.create': FieldResultSchema,
	'fields.list': FieldListSchema,
	'fields.update': FieldResultSchema,
	'fields.delete': DeleteResultSchema,
	'products.create': ProductResultSchema,
	'products.list': ProductListSchema,
	'products.get': ProductSchema,
	'products.update': ProductResultSchema,
	'products.delete': DeleteResultSchema,
	'orders.create': OrderResultSchema,
	'orders.list': OrderListSchema,
	'orders.get': OrderSchema,
	'orders.update': OrderResultSchema,
	'orders.delete': DeleteResultSchema,
} as const;

export type EndpointInputs = {
	[K in keyof typeof EndpointInputSchemas]: z.input<
		(typeof EndpointInputSchemas)[K]
	>;
};
export type EndpointOutputs = {
	[K in keyof typeof EndpointOutputSchemas]: z.infer<
		(typeof EndpointOutputSchemas)[K]
	>;
};
