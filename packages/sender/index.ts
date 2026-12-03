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
import type { SenderContext } from './context';
import {
	campaignsGet,
	fieldsCreate,
	fieldsList,
	groupsGet,
	subscribersGet,
	subscribersUpdate,
	subscribersUpsert,
	workflowsList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SenderSchema } from './schema';

export type { SenderContext };

const endpointsNested = {
	fields: {
		create: fieldsCreate,
		list: fieldsList,
	},
	subscribers: {
		upsert: subscribersUpsert,
		get: subscribersGet,
		update: subscribersUpdate,
	},
	workflows: {
		list: workflowsList,
	},
	campaigns: {
		get: campaignsGet,
	},
	groups: {
		get: groupsGet,
	},
} as const;

const webhooksNested = {} as const;

export const endpointSchemas = {
	'fields.create': {
		input: EndpointInputSchemas['fields.create'],
		output: EndpointOutputSchemas['fields.create'],
	},
	'subscribers.upsert': {
		input: EndpointInputSchemas['subscribers.upsert'],
		output: EndpointOutputSchemas['subscribers.upsert'],
	},
	'fields.list': {
		input: EndpointInputSchemas['fields.list'],
		output: EndpointOutputSchemas['fields.list'],
	},
	'workflows.list': {
		input: EndpointInputSchemas['workflows.list'],
		output: EndpointOutputSchemas['workflows.list'],
	},
	'campaigns.get': {
		input: EndpointInputSchemas['campaigns.get'],
		output: EndpointOutputSchemas['campaigns.get'],
	},
	'groups.get': {
		input: EndpointInputSchemas['groups.get'],
		output: EndpointOutputSchemas['groups.get'],
	},
	'subscribers.get': {
		input: EndpointInputSchemas['subscribers.get'],
		output: EndpointOutputSchemas['subscribers.get'],
	},
	'subscribers.update': {
		input: EndpointInputSchemas['subscribers.update'],
		output: EndpointOutputSchemas['subscribers.update'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

const endpointMeta = {
	'fields.create': write('Create a custom field.'),
	'subscribers.upsert': write(
		'Create or update a subscriber. The email address is not stored.',
	),
	'fields.list': read('List custom fields.'),
	'workflows.list': read('List workflows.'),
	'campaigns.get': read('Get a campaign by id.'),
	'groups.get': read('Get a group by id.'),
	'subscribers.get': read(
		'Get a subscriber by id. The email address is not stored.',
	),
	'subscribers.update': write(
		'Update subscriber fields. The email address is not stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SenderPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalSenderPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type SenderKeyBuilderContext = KeyBuilderContext<SenderPluginOptions>;

export type BaseSenderPlugin<T extends SenderPluginOptions> = CorsairPlugin<
	'sender',
	typeof SenderSchema,
	typeof endpointsNested,
	typeof webhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSenderPlugin = BaseSenderPlugin<SenderPluginOptions>;
export type ExternalSenderPlugin<T extends SenderPluginOptions> =
	BaseSenderPlugin<T>;

export function sender<const T extends SenderPluginOptions>(
	incomingOptions: SenderPluginOptions & T = {} as SenderPluginOptions & T,
): ExternalSenderPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sender',
		authConfig,
		schema: SenderSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SenderKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('sender', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('sender', 'api_key');
			return '';
		},
	} satisfies InternalSenderPlugin;
}
