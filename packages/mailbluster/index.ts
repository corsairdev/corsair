import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { MailblusterContext } from './context';
import {
	fieldsCreate,
	fieldsDelete,
	fieldsList,
	fieldsUpdate,
	leadsCreate,
	leadsDelete,
	leadsGet,
	leadsUpdate,
	ordersCreate,
	ordersDelete,
	ordersGet,
	ordersList,
	ordersUpdate,
	productsCreate,
	productsDelete,
	productsGet,
	productsList,
	productsUpdate,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MailblusterSchema } from './schema';

export type { MailblusterContext };
export type * from './endpoints/types';

const endpointsNested = {
	leads: {
		create: leadsCreate,
		get: leadsGet,
		update: leadsUpdate,
		delete: leadsDelete,
	},
	fields: {
		create: fieldsCreate,
		list: fieldsList,
		update: fieldsUpdate,
		delete: fieldsDelete,
	},
	products: {
		create: productsCreate,
		list: productsList,
		get: productsGet,
		update: productsUpdate,
		delete: productsDelete,
	},
	orders: {
		create: ordersCreate,
		list: ordersList,
		get: ordersGet,
		update: ordersUpdate,
		delete: ordersDelete,
	},
} as const;

const webhooksNested = {} as const;

type OperationName = keyof typeof EndpointInputSchemas;

const schemaFor = <K extends OperationName>(name: K) => ({
	input: EndpointInputSchemas[name],
	output: EndpointOutputSchemas[name],
});

export const endpointSchemas = {
	'leads.create': schemaFor('leads.create'),
	'leads.get': schemaFor('leads.get'),
	'leads.update': schemaFor('leads.update'),
	'leads.delete': schemaFor('leads.delete'),
	'fields.create': schemaFor('fields.create'),
	'fields.list': schemaFor('fields.list'),
	'fields.update': schemaFor('fields.update'),
	'fields.delete': schemaFor('fields.delete'),
	'products.create': schemaFor('products.create'),
	'products.list': schemaFor('products.list'),
	'products.get': schemaFor('products.get'),
	'products.update': schemaFor('products.update'),
	'products.delete': schemaFor('products.delete'),
	'orders.create': schemaFor('orders.create'),
	'orders.list': schemaFor('orders.list'),
	'orders.get': schemaFor('orders.get'),
	'orders.update': schemaFor('orders.update'),
	'orders.delete': schemaFor('orders.delete'),
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'leads.create': destructive(
		'Add a lead (subscriber) to the brand. With doubleOptIn it emails the lead an opt-in confirmation; a subscribed lead also receives campaigns and automations.',
	),
	'leads.get': read('Get one lead by email or by its MD5 email hash.'),
	'leads.update': write(
		'Update a lead found by email or hash: name, email, custom fields, timezone, subscription, and tags to add or remove.',
	),
	'leads.delete': destructive('Delete a lead. It cannot be restored.'),
	'fields.create': write('Create a custom lead field (label and merge tag).'),
	'fields.list': read('List the brand’s custom lead fields.'),
	'fields.update': write('Rename a custom field or change its merge tag.'),
	'fields.delete': destructive(
		'Delete a custom field and the values every lead holds in it.',
	),
	'products.create': write('Create a product with your own id.'),
	'products.list': read('List products, one page at a time.'),
	'products.get': read('Get one product by id.'),
	'products.update': write('Rename a product.'),
	'products.delete': destructive('Delete a product.'),
	'orders.create': destructive(
		'Record an order for a customer email. A new email becomes a lead; with customer.doubleOptIn it gets an opt-in email. Order revenue feeds campaign reports.',
	),
	'orders.list': read('List orders with customer, campaign and items.'),
	'orders.get': read('Get one order by id.'),
	'orders.update': destructive(
		'Update an order: customer, currency, total, campaign, or replace all items. With customer.doubleOptIn it emails the customer.',
	),
	'orders.delete': destructive('Delete an order.'),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type MailblusterPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalMailblusterPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type MailblusterKeyBuilderContext =
	KeyBuilderContext<MailblusterPluginOptions>;

export type BaseMailblusterPlugin<T extends MailblusterPluginOptions> =
	CorsairPlugin<
		'mailbluster',
		typeof MailblusterSchema,
		typeof endpointsNested,
		typeof webhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalMailblusterPlugin =
	BaseMailblusterPlugin<MailblusterPluginOptions>;
export type ExternalMailblusterPlugin<T extends MailblusterPluginOptions> =
	BaseMailblusterPlugin<T>;

export function mailbluster<const T extends MailblusterPluginOptions>(
	incomingOptions: MailblusterPluginOptions &
		T = {} as MailblusterPluginOptions & T,
): ExternalMailblusterPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mailbluster',
		authConfig,
		schema: MailblusterSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: MailblusterKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('mailbluster', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('mailbluster', 'api_key');
			return '';
		},
	} satisfies InternalMailblusterPlugin;
}
