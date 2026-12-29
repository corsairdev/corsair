import { z } from 'zod';

// One table per resource, so a product and an order that share an id (both
// are ids you choose) never overwrite each other. Emails, names, IP
// addresses and custom field values are not stored.

export const LeadEntity = z.object({
	id: z.string().min(1),
	subscribed: z.boolean().optional(),
	optInStatus: z.string().optional(),
	tags: z.array(z.string()).optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional(),
});
export type LeadEntity = z.infer<typeof LeadEntity>;

export const FieldEntity = z.object({
	id: z.string().min(1),
	fieldLabel: z.string().optional(),
	fieldMergeTag: z.string().optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional(),
});
export type FieldEntity = z.infer<typeof FieldEntity>;

export const ProductEntity = z.object({
	id: z.string().min(1),
	name: z.string().optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional(),
});
export type ProductEntity = z.infer<typeof ProductEntity>;

export const OrderEntity = z.object({
	id: z.string().min(1),
	currency: z.string().optional(),
	totalPrice: z.string().optional(),
	leadId: z.string().optional(),
	campaignId: z.string().optional(),
	itemCount: z.number().optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional(),
});
export type OrderEntity = z.infer<typeof OrderEntity>;
