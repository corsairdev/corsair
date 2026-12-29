import {
	FieldEntity,
	LeadEntity,
	OrderEntity,
	ProductEntity,
} from './database';

export const MailblusterSchema = {
	version: '1.0.0',
	entities: {
		leads: LeadEntity,
		fields: FieldEntity,
		products: ProductEntity,
		orders: OrderEntity,
	},
} as const;
