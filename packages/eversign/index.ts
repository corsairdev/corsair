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
import type { EversignContext } from './context';
import {
	bulkJobsList,
	bulkJobsStatus,
	businessesList,
	documentsAudit,
	documentsCreate,
	documentsDelete,
	documentsList,
	documentsReassign,
	templatesCreate,
	templatesList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EversignSchema } from './schema';

export type { EversignContext };

const endpointsNested = {
	documents: {
		create: documentsCreate,
		delete: documentsDelete,
		audit: documentsAudit,
		list: documentsList,
		reassign: documentsReassign,
	},
	templates: {
		create: templatesCreate,
		list: templatesList,
	},
	bulkJobs: {
		status: bulkJobsStatus,
		list: bulkJobsList,
	},
	businesses: {
		list: businessesList,
	},
} as const;

const webhooksNested = {} as const;

export const endpointSchemas = {
	'documents.create': {
		input: EndpointInputSchemas['documents.create'],
		output: EndpointOutputSchemas['documents.create'],
	},
	'templates.create': {
		input: EndpointInputSchemas['templates.create'],
		output: EndpointOutputSchemas['templates.create'],
	},
	'documents.delete': {
		input: EndpointInputSchemas['documents.delete'],
		output: EndpointOutputSchemas['documents.delete'],
	},
	'bulkJobs.status': {
		input: EndpointInputSchemas['bulkJobs.status'],
		output: EndpointOutputSchemas['bulkJobs.status'],
	},
	'bulkJobs.list': {
		input: EndpointInputSchemas['bulkJobs.list'],
		output: EndpointOutputSchemas['bulkJobs.list'],
	},
	'documents.audit': {
		input: EndpointInputSchemas['documents.audit'],
		output: EndpointOutputSchemas['documents.audit'],
	},
	'businesses.list': {
		input: EndpointInputSchemas['businesses.list'],
		output: EndpointOutputSchemas['businesses.list'],
	},
	'documents.list': {
		input: EndpointInputSchemas['documents.list'],
		output: EndpointOutputSchemas['documents.list'],
	},
	'templates.list': {
		input: EndpointInputSchemas['templates.list'],
		output: EndpointOutputSchemas['templates.list'],
	},
	'documents.reassign': {
		input: EndpointInputSchemas['documents.reassign'],
		output: EndpointOutputSchemas['documents.reassign'],
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof endpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const endpointMeta = {
	'documents.create': write(
		'Create a document. Signer emails and files are not stored.',
	),
	'templates.create': write(
		'Create a template. Signer emails and files are not stored.',
	),
	'documents.delete': destructive('Delete a document or template by hash.'),
	'bulkJobs.status': read('Get bulk job status.'),
	'bulkJobs.list': read('List bulk jobs.'),
	'documents.audit': read(
		'Get a document audit log. Signer emails are not stored.',
	),
	'businesses.list': read('List businesses.'),
	'documents.list': read('List documents. Signer emails are not stored.'),
	'templates.list': read('List templates.'),
	'documents.reassign': write(
		'Reassign a signer. Signer emails are not stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof endpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const authConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type EversignPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalEversignPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpointsNested>;
};

export type EversignKeyBuilderContext =
	KeyBuilderContext<EversignPluginOptions>;

export type BaseEversignPlugin<T extends EversignPluginOptions> = CorsairPlugin<
	'eversign',
	typeof EversignSchema,
	typeof endpointsNested,
	typeof webhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalEversignPlugin = BaseEversignPlugin<EversignPluginOptions>;
export type ExternalEversignPlugin<T extends EversignPluginOptions> =
	BaseEversignPlugin<T>;

export function eversign<const T extends EversignPluginOptions>(
	incomingOptions: EversignPluginOptions & T = {} as EversignPluginOptions & T,
): ExternalEversignPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'eversign',
		authConfig,
		schema: EversignSchema,
		options,
		hooks: options.hooks,
		endpoints: endpointsNested,
		webhooks: webhooksNested,
		endpointMeta,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: EversignKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('eversign', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('eversign', 'api_key');
			return '';
		},
	} satisfies InternalEversignPlugin;
}
