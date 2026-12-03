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
	fieldsList,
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

const endpointsNested = {
	leads: {
		create: leadsCreate,
		get: leadsGet,
		update: leadsUpdate,
		delete: leadsDelete,
	},
	fields: {
		list: fieldsList,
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

export const endpointSchemas = {
	'leads.create': {
		input: EndpointInputSchemas['leads.create'],
		output: EndpointOutputSchemas['leads.create'],
	},
	'leads.get': {
		input: EndpointInputSchemas['leads.get'],
		output: EndpointOutputSchemas['leads.get'],
	},
	'leads.update': {
		input: EndpointInputSchemas['leads.update'],
		output: EndpointOutputSchemas['leads.update'],
	},
	'leads.delete': {
		input: EndpointInputSchemas['leads.delete'],
		output: EndpointOutputSchemas['leads.delete'],
	},
	'fields.list': {
		input: EndpointInputSchemas['fields.list'],
		output: EndpointOutputSchemas['fields.list'],
	},
	'products.create': {
		input: EndpointInputSchemas['products.create'],
		output: EndpointOutputSchemas['products.create'],
	},
	'products.list': {
		input: EndpointInputSchemas['products.list'],
		output: EndpointOutputSchemas['products.list'],
	},
	'products.get': {
		input: EndpointInputSchemas['products.get'],
		output: EndpointOutputSchemas['products.get'],
	},
	'products.update': {
		input: EndpointInputSchemas['products.update'],
		output: EndpointOutputSchemas['products.update'],
	},
	'products.delete': {
		input: EndpointInputSchemas['products.delete'],
		output: EndpointOutputSchemas['products.delete'],
	},
	'orders.create': {
		input: EndpointInputSchemas['orders.create'],
		output: EndpointOutputSchemas['orders.create'],
	},
	'orders.list': {
		input: EndpointInputSchemas['orders.list'],
		output: EndpointOutputSchemas['orders.list'],
	},
	'orders.get': {
		input: EndpointInputSchemas['orders.get'],
		output: EndpointOutputSchemas['orders.get'],
	},
	'orders.update': {
		input: EndpointInputSchemas['orders.update'],
		output: EndpointOutputSchemas['orders.update'],
	},
	'orders.delete': {
		input: EndpointInputSchemas['orders.delete'],
		output: EndpointOutputSchemas['orders.delete'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'leads.create': write('Create a lead. The email address is not stored.'),
	'leads.get': read('Get a lead by hash. The email address is not stored.'),
	'leads.update': write('Update a lead. The email address is not stored.'),
	'leads.delete': destructive('Delete a lead by hash.'),
	'fields.list': read('List custom fields.'),
	'products.create': write('Create a product.'),
	'products.list': read('List products.'),
	'products.get': read('Get a product by id.'),
	'products.update': write('Update a product.'),
	'products.delete': destructive('Delete a product.'),
	'orders.create': write('Create an order. Customer email is not stored.'),
	'orders.list': read('List orders.'),
	'orders.get': read('Get an order by id.'),
	'orders.update': write('Update an order. Customer email is not stored.'),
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
