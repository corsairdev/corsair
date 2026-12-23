import { z } from 'zod';
import { OrderIdSchema } from './common';
import { OrderQueryInputSchema, OrderQueryOutputSchema } from './orders';

const IdListSchema = z
	.string()
	.trim()
	.regex(/^[1-9]\d*(?:,\s*[1-9]\d*)*$/);

export const PartnersQueryOrdersInputSchema = OrderQueryInputSchema.extend({
	companyId: z.union([OrderIdSchema, IdListSchema]),
	carrierId: z.union([OrderIdSchema, IdListSchema]).optional(),
	pickupId: z.string().min(1).optional(),
});
export const PartnersQueryOrdersOutputSchema = OrderQueryOutputSchema;

export const PartnersListMembersInputSchema = z.object({});
export const PartnersListMembersOutputSchema = z.array(
	z.looseObject({
		dispatcherId: z.number().int().nullish(),
		dispatcherName: z.string().nullish(),
		companyId: z.number().int().nullish(),
		companyName: z.string().nullish(),
		companyAddress: z.string().nullish(),
		phone: z.string().nullish(),
		email: z.string().nullish(),
	}),
);

export const PartnersListMemberOrdersInputSchema = z.object({
	companyId: OrderIdSchema,
});
export const PartnersListMemberOrdersOutputSchema = OrderQueryOutputSchema;
