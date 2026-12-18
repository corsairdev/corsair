import type {
	BindEndpoints,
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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import {
	companies_enrich,
	companies_listEmployees,
	people_enrich,
	people_findByEmail,
	people_findWorkEmail,
} from './endpoints';
import * as schemas from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CorsairPeopleSchema } from './schema';

export type CorsairPeoplePluginOptions = {
	/**
	 * Corsair People is a Corsair product: every call runs on Corsair's own data account and is billed in Corsair
	 * credits, so `managed_pricing` is its only auth type and there is no key to pass.
	 */
	authType?: PickAuth<'managed_pricing'>;
	hooks?: InternalCorsairPeoplePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof corsairPeopleEndpointsNested>;
};

export type CorsairPeopleContext = CorsairPluginContext<
	typeof CorsairPeopleSchema,
	CorsairPeoplePluginOptions
>;

export type CorsairPeopleKeyBuilderContext =
	KeyBuilderContext<CorsairPeoplePluginOptions>;

const corsairPeopleEndpointsNested = {
	people: {
		enrich: people_enrich,
		findByEmail: people_findByEmail,
		findWorkEmail: people_findWorkEmail,
	},
	companies: {
		enrich: companies_enrich,
		listEmployees: companies_listEmployees,
	},
} as const;

export type CorsairPeopleBoundEndpoints = BindEndpoints<
	typeof corsairPeopleEndpointsNested
>;

export const corsairPeopleEndpointSchemas = {
	'people.enrich': {
		input: schemas.peopleEnrichInput,
		output: schemas.peopleEnrichOutput,
	},
	'people.findByEmail': {
		input: schemas.peopleFindByEmailInput,
		output: schemas.peopleFindByEmailOutput,
	},
	'people.findWorkEmail': {
		input: schemas.peopleFindWorkEmailInput,
		output: schemas.peopleFindWorkEmailOutput,
	},
	'companies.enrich': {
		input: schemas.companiesEnrichInput,
		output: schemas.companiesEnrichOutput,
	},
	'companies.listEmployees': {
		input: schemas.companiesListEmployeesInput,
		output: schemas.companiesListEmployeesOutput,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof corsairPeopleEndpointsNested
>;

// Lookups spend credits only on what they find and change nothing, so each is a metered `read` (R8).
const corsairPeopleEndpointMeta = {
	'people.enrich': {
		riskLevel: 'read',
		description:
			"A person's profile from their LinkedIn URL: name, headline, location, work history, education, skills",
	},
	'people.findByEmail': {
		riskLevel: 'read',
		description:
			'The person behind an email address, with the same profile as people.enrich',
	},
	'people.findWorkEmail': {
		riskLevel: 'read',
		description:
			"A person's work email from their LinkedIn URL, and other work addresses found for them",
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			"A company's profile from its LinkedIn URL: industry, size, revenue range, HQ, domain, website",
	},
	'companies.listEmployees': {
		riskLevel: 'read',
		description:
			'People who work at a company, filtered by job level, function and country, a page at a time',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof corsairPeopleEndpointsNested
>;

export const corsairPeopleAuthConfig = {
	managed_pricing: {},
} as const satisfies PluginAuthConfig;

// Short-lived keys Hub mints for Corsair's account, one per metered operation, cached until they expire.
const corsairPeopleManagedPricingCache = createManagedPricingCredentialCache();

const defaultAuthType = 'managed_pricing' as const;

export type BaseCorsairPeoplePlugin<T extends CorsairPeoplePluginOptions> =
	CorsairPlugin<
		'corsairpeople',
		typeof CorsairPeopleSchema,
		typeof corsairPeopleEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType,
		typeof corsairPeopleAuthConfig
	>;

export type InternalCorsairPeoplePlugin =
	BaseCorsairPeoplePlugin<CorsairPeoplePluginOptions>;

export type ExternalCorsairPeoplePlugin<T extends CorsairPeoplePluginOptions> =
	BaseCorsairPeoplePlugin<T>;

export function corsairpeople<const T extends CorsairPeoplePluginOptions>(
	// Safe: every CorsairPeoplePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CorsairPeoplePluginOptions &
		T = {} as CorsairPeoplePluginOptions & T,
): ExternalCorsairPeoplePlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	const { DEFAULT, ...specificHandlers } = {
		...errorHandlers,
		...options.errorHandlers,
	};
	return {
		id: 'corsairpeople',
		authConfig: corsairPeopleAuthConfig,
		schema: CorsairPeopleSchema,
		options,
		hooks: options.hooks,
		endpoints: corsairPeopleEndpointsNested,
		webhooks: {},
		endpointMeta: corsairPeopleEndpointMeta,
		endpointSchemas: corsairPeopleEndpointSchemas,
		webhookSchemas: {},
		pluginWebhookMatcher: () => false,
		// DEFAULT matches everything, so it goes last, after any handler a caller adds.
		errorHandlers: { ...specificHandlers, DEFAULT },
		keyBuilder: async (ctx: CorsairPeopleKeyBuilderContext, source) => {
			// The plugin has no webhooks.
			if (source !== 'endpoint') return '';
			return resolveManagedPricingApiKey(ctx, {
				plugin: 'corsairpeople',
				cache: corsairPeopleManagedPricingCache,
				operation: ctx.meteredOperationId,
			});
		},
	} satisfies InternalCorsairPeoplePlugin;
}

export * from './endpoints/types';
