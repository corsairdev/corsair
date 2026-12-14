import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { oksignEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OksignSchema } from './schema';

export type OksignPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account number, authorization token, and organization token, joined with semicolons. */
	key?: string;
	hooks?: InternalOksignPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof oksignEndpointsNested>;
};

export const oksignAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OksignContext = CorsairPluginContext<
	typeof OksignSchema,
	OksignPluginOptions,
	undefined,
	typeof oksignAuthConfig
>;

export type OksignKeyBuilderContext = KeyBuilderContext<
	OksignPluginOptions,
	typeof oksignAuthConfig
>;

const ids = [
	'documents.exists',
	'documents.active',
	'documents.remove',
	'documents.upload',
	'documents.linked',
	'forms.upload',
	'notifications.upload',
	'sessions.create',
	'briefcases.retrieve',
	'briefcases.remove',
	'signexpress.remove',
	'credits.retrieve',
	'contacts.retrieve',
	'contacts.upload',
	'contacts.remove',
	'users.retrieve',
	'tokens.update',
] as const;

export const oksignEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof oksignEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const gone = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const oksignEndpointMeta = {
	'documents.exists': read('Check whether a document exists'),
	'documents.active': read('List active documents'),
	'documents.remove': gone('Remove a document'),
	'documents.upload': write('Upload a PDF document'),
	'documents.linked': read('Read the linked source and signed document ids'),
	'forms.upload': write('Upload a form descriptor for a document'),
	'notifications.upload': gone('Send a signing notification'),
	'sessions.create': write('Create an editor session'),
	'briefcases.retrieve': read('Read a briefcase'),
	'briefcases.remove': gone('Remove a briefcase'),
	'signexpress.remove': gone('Remove a SignExpress token'),
	'credits.retrieve': read('Read the credit balance'),
	'contacts.retrieve': read('List contact names'),
	'contacts.upload': write('Add a contact'),
	'contacts.remove': gone('Remove a contact'),
	'users.retrieve': read('List account users'),
	'tokens.update': write('Update organization token callback URLs'),
} as const satisfies RequiredPluginEndpointMeta<typeof oksignEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseOksignPlugin<T extends OksignPluginOptions> = CorsairPlugin<
	'oksign',
	typeof OksignSchema,
	typeof oksignEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof oksignAuthConfig
>;

export type InternalOksignPlugin = BaseOksignPlugin<OksignPluginOptions>;
export type ExternalOksignPlugin<T extends OksignPluginOptions> =
	BaseOksignPlugin<T>;

export function oksign<const T extends OksignPluginOptions>(
	incomingOptions: OksignPluginOptions & T = {} as OksignPluginOptions & T,
): ExternalOksignPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'oksign',
		authConfig: oksignAuthConfig,
		schema: OksignSchema,
		options,
		hooks: options.hooks,
		endpoints: oksignEndpointsNested,
		webhooks: {},
		endpointMeta: oksignEndpointMeta,
		endpointSchemas: oksignEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: OksignKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (fallback && options.key?.trim()) return options.key.trim();
			throw new AuthMissingError('oksign', 'api_key');
		},
	} satisfies InternalOksignPlugin;
}
