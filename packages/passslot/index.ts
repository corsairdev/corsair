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
import type { PassslotContext } from './context';
import {
	passesByPassType,
	passTypesList,
	scannersCreate,
	scannersDelete,
	scannersGet,
	scannersList,
	scannersUpdate,
	templatesList,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PassslotSchema } from './schema';

export type { PassslotContext };

const passslotEndpointsNested = {
	scanners: {
		create: scannersCreate,
		delete: scannersDelete,
		get: scannersGet,
		list: scannersList,
		update: scannersUpdate,
	},
	passTypes: { list: passTypesList },
	passes: { byPassType: passesByPassType },
	templates: { list: templatesList },
} as const;

const passslotWebhooksNested = {} as const;

export const passslotEndpointSchemas = {
	'scanners.create': {
		input: EndpointInputSchemas['scanners.create'],
		output: EndpointOutputSchemas['scanners.create'],
	},
	'scanners.delete': {
		input: EndpointInputSchemas['scanners.delete'],
		output: EndpointOutputSchemas['scanners.delete'],
	},
	'passTypes.list': {
		input: EndpointInputSchemas['passTypes.list'],
		output: EndpointOutputSchemas['passTypes.list'],
	},
	'passes.byPassType': {
		input: EndpointInputSchemas['passes.byPassType'],
		output: EndpointOutputSchemas['passes.byPassType'],
	},
	'scanners.get': {
		input: EndpointInputSchemas['scanners.get'],
		output: EndpointOutputSchemas['scanners.get'],
	},
	'scanners.list': {
		input: EndpointInputSchemas['scanners.list'],
		output: EndpointOutputSchemas['scanners.list'],
	},
	'templates.list': {
		input: EndpointInputSchemas['templates.list'],
		output: EndpointOutputSchemas['templates.list'],
	},
	'scanners.update': {
		input: EndpointInputSchemas['scanners.update'],
		output: EndpointOutputSchemas['scanners.update'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof passslotEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const passslotEndpointMeta = {
	'scanners.create': write('Create a scanner. Tokens and pins are not stored.'),
	'scanners.delete': destructive('Delete a scanner by id.'),
	'passTypes.list': read('List pass type ids.'),
	'passes.byPassType': read(
		'List wallet passes, optionally for one pass type. Pass contents are not stored.',
	),
	'scanners.get': read('Read one scanner. Tokens and pins are not stored.'),
	'scanners.list': read('List scanners. Tokens and pins are not stored.'),
	'templates.list': read(
		'List pass templates. Template secrets are not stored.',
	),
	'scanners.update': write(
		'Update a scanner name, access flag, or allowed templates.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof passslotEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const passslotAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PassslotPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalPassslotPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof passslotEndpointsNested>;
};

export type PassslotKeyBuilderContext =
	KeyBuilderContext<PassslotPluginOptions>;

export type BasePassslotPlugin<T extends PassslotPluginOptions> = CorsairPlugin<
	'passslot',
	typeof PassslotSchema,
	typeof passslotEndpointsNested,
	typeof passslotWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalPassslotPlugin = BasePassslotPlugin<PassslotPluginOptions>;
export type ExternalPassslotPlugin<T extends PassslotPluginOptions> =
	BasePassslotPlugin<T>;

export function passslot<const T extends PassslotPluginOptions>(
	incomingOptions: PassslotPluginOptions & T = {} as PassslotPluginOptions & T,
): ExternalPassslotPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'passslot',
		authConfig: passslotAuthConfig,
		schema: PassslotSchema,
		options,
		hooks: options.hooks,
		endpoints: passslotEndpointsNested,
		webhooks: passslotWebhooksNested,
		endpointMeta: passslotEndpointMeta,
		endpointSchemas: passslotEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: PassslotKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('passslot', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('passslot', 'api_key');
			return '';
		},
	} satisfies InternalPassslotPlugin;
}
