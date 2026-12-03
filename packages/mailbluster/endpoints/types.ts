import { z } from 'zod';

export const RecordSchema = z.object({
	id: z.string().min(1),
});

export const RecordsResultSchema = z.object({
	records: z.array(RecordSchema),
});
export type RecordsResult = z.infer<typeof RecordsResultSchema>;

export const LeadsCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const LeadsGetInput = z.object({
	lead_hash: z.string().min(1),
});

export const LeadsUpdateInput = z.object({
	lead_hash: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const LeadsDeleteInput = z.object({
	lead_hash: z.string().min(1),
});

export const FieldsListInput = z.object({});

export const ProductsCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const ProductsListInput = z.object({});

export const ProductsGetInput = z.object({
	product_id: z.string().min(1),
});

export const ProductsUpdateInput = z.object({
	product_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const ProductsDeleteInput = z.object({
	product_id: z.string().min(1),
});

export const OrdersCreateInput = z.object({
	body: z.record(z.string(), z.unknown()).optional(),
});

export const OrdersListInput = z.object({});

export const OrdersGetInput = z.object({
	order_id: z.string().min(1),
});

export const OrdersUpdateInput = z.object({
	order_id: z.string().min(1),
	body: z.record(z.string(), z.unknown()).optional(),
});

export const OrdersDeleteInput = z.object({
	order_id: z.string().min(1),
});

export const EndpointInputSchemas = {
	'leads.create': LeadsCreateInput,
	'leads.get': LeadsGetInput,
	'leads.update': LeadsUpdateInput,
	'leads.delete': LeadsDeleteInput,
	'fields.list': FieldsListInput,
	'products.create': ProductsCreateInput,
	'products.list': ProductsListInput,
	'products.get': ProductsGetInput,
	'products.update': ProductsUpdateInput,
	'products.delete': ProductsDeleteInput,
	'orders.create': OrdersCreateInput,
	'orders.list': OrdersListInput,
	'orders.get': OrdersGetInput,
	'orders.update': OrdersUpdateInput,
	'orders.delete': OrdersDeleteInput,
} as const;

export const EndpointOutputSchemas = {
	'leads.create': RecordsResultSchema,
	'leads.get': RecordsResultSchema,
	'leads.update': RecordsResultSchema,
	'leads.delete': RecordsResultSchema,
	'fields.list': RecordsResultSchema,
	'products.create': RecordsResultSchema,
	'products.list': RecordsResultSchema,
	'products.get': RecordsResultSchema,
	'products.update': RecordsResultSchema,
	'products.delete': RecordsResultSchema,
	'orders.create': RecordsResultSchema,
	'orders.list': RecordsResultSchema,
	'orders.get': RecordsResultSchema,
	'orders.update': RecordsResultSchema,
	'orders.delete': RecordsResultSchema,
} as const;
