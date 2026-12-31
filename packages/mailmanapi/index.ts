import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { mailmanApiEndpointsNested } from './endpoints';
import type {
	MailmanApiEndpointInputs,
	MailmanApiEndpointOutputs,
} from './endpoints/types';
import {
	MailmanApiEndpointInputSchemas,
	MailmanApiEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MailmanApiSchema } from './schema';

export const mailmanApiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MailmanApiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A key from mailmanapi.com/account/keys. Prices and drafts work without one. */
	key?: string;
	hooks?: InternalMailmanApiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailmanApiEndpointsNested>;
};

export type MailmanApiContext = CorsairPluginContext<
	typeof MailmanApiSchema,
	MailmanApiPluginOptions,
	undefined,
	typeof mailmanApiAuthConfig
>;

export type MailmanApiKeyBuilderContext = KeyBuilderContext<
	MailmanApiPluginOptions,
	typeof mailmanApiAuthConfig
>;

export type MailmanApiBoundEndpoints = BindEndpoints<
	typeof mailmanApiEndpointsNested
>;

export type MailmanApiEndpoints = {
	[K in keyof MailmanApiEndpointOutputs]: CorsairEndpoint<
		MailmanApiContext,
		MailmanApiEndpointInputs[K],
		MailmanApiEndpointOutputs[K]
	>;
};

export const mailmanApiEndpointSchemas = {
	'mail.create': {
		input: MailmanApiEndpointInputSchemas.mailCreate,
		output: MailmanApiEndpointOutputSchemas.mailCreate,
	},
	'mail.get': {
		input: MailmanApiEndpointInputSchemas.mailGet,
		output: MailmanApiEndpointOutputSchemas.mailGet,
	},
	'quotes.create': {
		input: MailmanApiEndpointInputSchemas.quotesCreate,
		output: MailmanApiEndpointOutputSchemas.quotesCreate,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof mailmanApiEndpointsNested
>;

const mailmanApiEndpointMeta = {
	'mail.create': {
		riskLevel: 'write',
		description:
			'Make a free draft of a letter or postcard for USPS, with its exact price and a private approval_url. Nothing prints until the person opens approval_url, approves and pays, so hand them that link exactly as it is. With notify_email, MailmanAPI also emails that link to the address you give',
	},
	'mail.get': {
		riskLevel: 'read',
		description:
			'Read where a letter or postcard is now: draft, paid, printed, mailed or delivered, with the USPS tracking number and the signed return receipt once there is one',
	},
	'quotes.create': {
		riskLevel: 'read',
		description:
			'Get the exact price of a letter or postcard, split into USPS postage and printing. Makes no draft and charges nothing',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof mailmanApiEndpointsNested
>;

export type BaseMailmanApiPlugin<T extends MailmanApiPluginOptions> =
	CorsairPlugin<
		'mailmanapi',
		typeof MailmanApiSchema,
		typeof mailmanApiEndpointsNested,
		{},
		T,
		'api_key',
		typeof mailmanApiAuthConfig
	>;

export type InternalMailmanApiPlugin =
	BaseMailmanApiPlugin<MailmanApiPluginOptions>;

export type ExternalMailmanApiPlugin<T extends MailmanApiPluginOptions> =
	BaseMailmanApiPlugin<T>;

/** The saved key, or undefined when this account has none. */
async function savedKey(ctx: MailmanApiKeyBuilderContext) {
	try {
		return (await ctx.keys?.get_api_key?.()) ?? undefined;
	} catch (error) {
		// Without a stored credential the key store throws instead of answering null.
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function mailmanapi<const T extends MailmanApiPluginOptions>(
	incomingOptions: MailmanApiPluginOptions & T = {} as MailmanApiPluginOptions &
		T,
): ExternalMailmanApiPlugin<T> {
	const options = { ...incomingOptions, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailmanapi',
		authConfig: mailmanApiAuthConfig,
		schema: MailmanApiSchema,
		options,
		hooks: options.hooks,
		endpoints: mailmanApiEndpointsNested,
		webhooks: {},
		endpointMeta: mailmanApiEndpointMeta,
		endpointSchemas: mailmanApiEndpointSchemas,
		pluginWebhookMatcher: () => false,
		// Handlers match in order: the caller's first, DEFAULT last.
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: MailmanApiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The option belongs to the default account. A named one never borrows
			// it: mail.get would show it letters that aren't its own.
			const isDefault =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key =
				(await savedKey(ctx)) ?? (isDefault ? options.key : undefined);
			// No key is fine: prices and drafts work without one.
			if (key === undefined) return '';
			if (!/^mm_(test|live)_\w+$/.test(key))
				throw new AuthMissingError('mailmanapi', 'api_key');
			return key;
		},
	} satisfies InternalMailmanApiPlugin;
}

export type {
	MailmanApiEndpointInputs,
	MailmanApiEndpointOutputs,
} from './endpoints/types';
