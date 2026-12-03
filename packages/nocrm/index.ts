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
import type { NocrmContext } from './context';
import {
	leadsAddTag,
	leadsAppend,
	leadsAssign,
	leadsCancel,
	leadsCreate,
	leadsDelete,
	leadsDuplicate,
	leadsStandby,
	teamsList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NocrmSchema } from './schema';

export type { NocrmContext };

const endpointsNested = {
	leads: {
		addTag: leadsAddTag,
		append: leadsAppend,
		assign: leadsAssign,
		cancel: leadsCancel,
		standby: leadsStandby,
		create: leadsCreate,
		delete: leadsDelete,
		duplicate: leadsDuplicate,
	},
	teams: {
		list: teamsList,
	},
} as const;

const webhooksNested = {} as const;

export const endpointSchemas = {
	'leads.addTag': {
		input: EndpointInputSchemas['leads.addTag'],
		output: EndpointOutputSchemas['leads.addTag'],
	},
	'leads.append': {
		input: EndpointInputSchemas['leads.append'],
		output: EndpointOutputSchemas['leads.append'],
	},
	'leads.assign': {
		input: EndpointInputSchemas['leads.assign'],
		output: EndpointOutputSchemas['leads.assign'],
	},
	'leads.cancel': {
		input: EndpointInputSchemas['leads.cancel'],
		output: EndpointOutputSchemas['leads.cancel'],
	},
	'leads.standby': {
		input: EndpointInputSchemas['leads.standby'],
		output: EndpointOutputSchemas['leads.standby'],
	},
	'leads.create': {
		input: EndpointInputSchemas['leads.create'],
		output: EndpointOutputSchemas['leads.create'],
	},
	'leads.delete': {
		input: EndpointInputSchemas['leads.delete'],
		output: EndpointOutputSchemas['leads.delete'],
	},
	'leads.duplicate': {
		input: EndpointInputSchemas['leads.duplicate'],
		output: EndpointOutputSchemas['leads.duplicate'],
	},
	'teams.list': {
		input: EndpointInputSchemas['teams.list'],
		output: EndpointOutputSchemas['teams.list'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'leads.addTag': write('Add a tag to a lead.'),
	'leads.append': write(
		'Append text to a lead. The description is not stored.',
	),
	'leads.assign': write('Assign a lead to a user.'),
	'leads.cancel': write('Mark a lead cancelled.'),
	'leads.standby': write('Put a lead on standby.'),
	'leads.create': write('Create a lead. The description is not stored.'),
	'leads.delete': destructive('Delete a lead.'),
	'leads.duplicate': write('Duplicate a lead.'),
	'teams.list': read('List teams.'),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type NocrmPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalNocrmPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type NocrmKeyBuilderContext = KeyBuilderContext<NocrmPluginOptions>;

export type BaseNocrmPlugin<T extends NocrmPluginOptions> = CorsairPlugin<
	'nocrm',
	typeof NocrmSchema,
	typeof endpointsNested,
	typeof webhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalNocrmPlugin = BaseNocrmPlugin<NocrmPluginOptions>;
export type ExternalNocrmPlugin<T extends NocrmPluginOptions> =
	BaseNocrmPlugin<T>;

export function nocrm<const T extends NocrmPluginOptions>(
	incomingOptions: NocrmPluginOptions & T = {} as NocrmPluginOptions & T,
): ExternalNocrmPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nocrm',
		authConfig,
		schema: NocrmSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: NocrmKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('nocrm', 'api_key');
				return key;
			}
			if (source === 'endpoint') throw new AuthMissingError('nocrm', 'api_key');
			return '';
		},
	} satisfies InternalNocrmPlugin;
}
