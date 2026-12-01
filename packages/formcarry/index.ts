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
import type { FormcarryContext } from './context';
import {
	authVerify,
	formsCreate,
	formsDelete,
	submissionsList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FormcarrySchema } from './schema';

export type { FormcarryContext };

const formcarryEndpointsNested = {
	auth: { verify: authVerify },
	forms: { create: formsCreate, delete: formsDelete },
	submissions: { list: submissionsList },
} as const;

const formcarryWebhooksNested = {} as const;

export const formcarryEndpointSchemas = {
	'auth.verify': {
		input: EndpointInputSchemas['auth.verify'],
		output: EndpointOutputSchemas['auth.verify'],
	},
	'forms.create': {
		input: EndpointInputSchemas['forms.create'],
		output: EndpointOutputSchemas['forms.create'],
	},
	'forms.delete': {
		input: EndpointInputSchemas['forms.delete'],
		output: EndpointOutputSchemas['forms.delete'],
	},
	'submissions.list': {
		input: EndpointInputSchemas['submissions.list'],
		output: EndpointOutputSchemas['submissions.list'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof formcarryEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const formcarryEndpointMeta = {
	'auth.verify': read(
		'Check the API key against the current account. Email addresses are not stored.',
	),
	'forms.create': write('Create a form. Submission values are not stored.'),
	'forms.delete': destructive('Delete a form and its submissions.'),
	'submissions.list': read(
		'List submission ids for a form. Field values are not stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof formcarryEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const formcarryAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type FormcarryPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalFormcarryPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof formcarryEndpointsNested>;
};

export type FormcarryKeyBuilderContext =
	KeyBuilderContext<FormcarryPluginOptions>;

export type BaseFormcarryPlugin<T extends FormcarryPluginOptions> =
	CorsairPlugin<
		'formcarry',
		typeof FormcarrySchema,
		typeof formcarryEndpointsNested,
		typeof formcarryWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalFormcarryPlugin =
	BaseFormcarryPlugin<FormcarryPluginOptions>;
export type ExternalFormcarryPlugin<T extends FormcarryPluginOptions> =
	BaseFormcarryPlugin<T>;

export function formcarry<const T extends FormcarryPluginOptions>(
	incomingOptions: FormcarryPluginOptions & T = {} as FormcarryPluginOptions &
		T,
): ExternalFormcarryPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'formcarry',
		authConfig: formcarryAuthConfig,
		schema: FormcarrySchema,
		options,
		hooks: options.hooks,
		endpoints: formcarryEndpointsNested,
		webhooks: formcarryWebhooksNested,
		endpointMeta: formcarryEndpointMeta,
		endpointSchemas: formcarryEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: FormcarryKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('formcarry', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('formcarry', 'api_key');
			return '';
		},
	} satisfies InternalFormcarryPlugin;
}
