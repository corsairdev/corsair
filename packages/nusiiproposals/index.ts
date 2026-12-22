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
import {
	NusiiProposalsEndpointInputSchemas,
	NusiiProposalsEndpointOutputSchemas,
	taxCreate,
	taxDelete,
	taxesList,
	taxUpdate,
} from './endpoints';
import {
	accountMe,
	clientCreate,
	clientDelete,
	clientGet,
	clientsList,
	clientUpdate,
	currenciesList,
	lineItemCreate,
	lineItemDelete,
	lineItemGet,
	lineItemsList,
	lineItemUpdate,
	localesList,
	pdfPageSizesList,
	proposalActivitiesList,
	proposalActivityGet,
	proposalArchive,
	proposalCreate,
	proposalDelete,
	proposalGet,
	proposalSend,
	proposalsList,
	proposalUpdate,
	sectionCreate,
	sectionDelete,
	sectionGet,
	sectionLineItemUpdate,
	sectionsList,
	sectionUpdate,
	templateGet,
	templatesList,
	themesList,
	usersList,
} from './endpoints/api';
import type {
	NusiiProposalsEndpointInputs,
	NusiiProposalsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NusiiProposalsSchema } from './schema';

export type NusiiProposalsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalNusiiProposalsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nusiiProposalsEndpointsNested>;
};

export type NusiiProposalsContext = CorsairPluginContext<
	typeof NusiiProposalsSchema,
	NusiiProposalsPluginOptions
>;
export type NusiiProposalsKeyBuilderContext =
	KeyBuilderContext<NusiiProposalsPluginOptions>;

type NusiiProposalsEndpoint<K extends keyof NusiiProposalsEndpointOutputs> =
	CorsairEndpoint<
		NusiiProposalsContext,
		NusiiProposalsEndpointInputs[K],
		NusiiProposalsEndpointOutputs[K]
	>;

const nusiiProposalsEndpointsNested = {
	account: { me: accountMe },
	clients: {
		list: clientsList,
		get: clientGet,
		create: clientCreate,
		update: clientUpdate,
		delete: clientDelete,
	},
	currencies: { list: currenciesList },
	locales: { list: localesList },
	pdfPageSizes: { list: pdfPageSizesList },
	proposals: {
		list: proposalsList,
		get: proposalGet,
		create: proposalCreate,
		update: proposalUpdate,
		archive: proposalArchive,
		delete: proposalDelete,
		send: proposalSend,
		taxations: {
			list: taxesList,
			create: taxCreate,
			update: taxUpdate,
			delete: taxDelete,
		},
	},
	sections: {
		list: sectionsList,
		get: sectionGet,
		create: sectionCreate,
		update: sectionUpdate,
		delete: sectionDelete,
		lineItems: { list: lineItemsList, update: sectionLineItemUpdate },
	},
	lineItems: {
		get: lineItemGet,
		create: lineItemCreate,
		update: lineItemUpdate,
		delete: lineItemDelete,
	},
	templates: { list: templatesList, get: templateGet },
	proposalActivities: {
		list: proposalActivitiesList,
		get: proposalActivityGet,
	},
	users: { list: usersList },
	themes: { list: themesList },
} as const;

export type NusiiProposalsEndpoints = typeof nusiiProposalsEndpointsNested;
export type NusiiProposalsBoundEndpoints = BindEndpoints<
	typeof nusiiProposalsEndpointsNested
>;
export type NusiiProposalsEndpointFunctions = {
	[K in keyof NusiiProposalsEndpointOutputs]: NusiiProposalsEndpoint<K>;
};

export const nusiiProposalsEndpointSchemas = {
	'account.me': {
		input: NusiiProposalsEndpointInputSchemas.accountMe,
		output: NusiiProposalsEndpointOutputSchemas.accountMe,
	},
	'clients.list': {
		input: NusiiProposalsEndpointInputSchemas.clientsList,
		output: NusiiProposalsEndpointOutputSchemas.clientsList,
	},
	'clients.get': {
		input: NusiiProposalsEndpointInputSchemas.clientGet,
		output: NusiiProposalsEndpointOutputSchemas.clientGet,
	},
	'clients.create': {
		input: NusiiProposalsEndpointInputSchemas.clientCreate,
		output: NusiiProposalsEndpointOutputSchemas.clientCreate,
	},
	'clients.update': {
		input: NusiiProposalsEndpointInputSchemas.clientUpdate,
		output: NusiiProposalsEndpointOutputSchemas.clientUpdate,
	},
	'clients.delete': {
		input: NusiiProposalsEndpointInputSchemas.clientDelete,
		output: NusiiProposalsEndpointOutputSchemas.clientDelete,
	},
	'currencies.list': {
		input: NusiiProposalsEndpointInputSchemas.currenciesList,
		output: NusiiProposalsEndpointOutputSchemas.currenciesList,
	},
	'locales.list': {
		input: NusiiProposalsEndpointInputSchemas.localesList,
		output: NusiiProposalsEndpointOutputSchemas.localesList,
	},
	'pdfPageSizes.list': {
		input: NusiiProposalsEndpointInputSchemas.pdfPageSizesList,
		output: NusiiProposalsEndpointOutputSchemas.pdfPageSizesList,
	},
	'proposals.list': {
		input: NusiiProposalsEndpointInputSchemas.proposalsList,
		output: NusiiProposalsEndpointOutputSchemas.proposalsList,
	},
	'proposals.get': {
		input: NusiiProposalsEndpointInputSchemas.proposalGet,
		output: NusiiProposalsEndpointOutputSchemas.proposalGet,
	},
	'proposals.create': {
		input: NusiiProposalsEndpointInputSchemas.proposalCreate,
		output: NusiiProposalsEndpointOutputSchemas.proposalCreate,
	},
	'proposals.update': {
		input: NusiiProposalsEndpointInputSchemas.proposalUpdate,
		output: NusiiProposalsEndpointOutputSchemas.proposalUpdate,
	},
	'proposals.archive': {
		input: NusiiProposalsEndpointInputSchemas.proposalArchive,
		output: NusiiProposalsEndpointOutputSchemas.proposalArchive,
	},
	'proposals.delete': {
		input: NusiiProposalsEndpointInputSchemas.proposalDelete,
		output: NusiiProposalsEndpointOutputSchemas.proposalDelete,
	},
	'proposals.send': {
		input: NusiiProposalsEndpointInputSchemas.proposalSend,
		output: NusiiProposalsEndpointOutputSchemas.proposalSend,
	},
	'proposals.taxations.list': {
		input: NusiiProposalsEndpointInputSchemas.taxesList,
		output: NusiiProposalsEndpointOutputSchemas.taxesList,
	},
	'proposals.taxations.create': {
		input: NusiiProposalsEndpointInputSchemas.taxCreate,
		output: NusiiProposalsEndpointOutputSchemas.taxCreate,
	},
	'proposals.taxations.update': {
		input: NusiiProposalsEndpointInputSchemas.taxUpdate,
		output: NusiiProposalsEndpointOutputSchemas.taxUpdate,
	},
	'proposals.taxations.delete': {
		input: NusiiProposalsEndpointInputSchemas.taxDelete,
		output: NusiiProposalsEndpointOutputSchemas.taxDelete,
	},
	'sections.list': {
		input: NusiiProposalsEndpointInputSchemas.sectionsList,
		output: NusiiProposalsEndpointOutputSchemas.sectionsList,
	},
	'sections.get': {
		input: NusiiProposalsEndpointInputSchemas.sectionGet,
		output: NusiiProposalsEndpointOutputSchemas.sectionGet,
	},
	'sections.create': {
		input: NusiiProposalsEndpointInputSchemas.sectionCreate,
		output: NusiiProposalsEndpointOutputSchemas.sectionCreate,
	},
	'sections.update': {
		input: NusiiProposalsEndpointInputSchemas.sectionUpdate,
		output: NusiiProposalsEndpointOutputSchemas.sectionUpdate,
	},
	'sections.delete': {
		input: NusiiProposalsEndpointInputSchemas.sectionDelete,
		output: NusiiProposalsEndpointOutputSchemas.sectionDelete,
	},
	'sections.lineItems.list': {
		input: NusiiProposalsEndpointInputSchemas.lineItemsList,
		output: NusiiProposalsEndpointOutputSchemas.lineItemsList,
	},
	'sections.lineItems.update': {
		input: NusiiProposalsEndpointInputSchemas.sectionLineItemUpdate,
		output: NusiiProposalsEndpointOutputSchemas.sectionLineItemUpdate,
	},
	'lineItems.get': {
		input: NusiiProposalsEndpointInputSchemas.lineItemGet,
		output: NusiiProposalsEndpointOutputSchemas.lineItemGet,
	},
	'lineItems.create': {
		input: NusiiProposalsEndpointInputSchemas.lineItemCreate,
		output: NusiiProposalsEndpointOutputSchemas.lineItemCreate,
	},
	'lineItems.update': {
		input: NusiiProposalsEndpointInputSchemas.lineItemUpdate,
		output: NusiiProposalsEndpointOutputSchemas.lineItemUpdate,
	},
	'lineItems.delete': {
		input: NusiiProposalsEndpointInputSchemas.lineItemDelete,
		output: NusiiProposalsEndpointOutputSchemas.lineItemDelete,
	},
	'templates.list': {
		input: NusiiProposalsEndpointInputSchemas.templatesList,
		output: NusiiProposalsEndpointOutputSchemas.templatesList,
	},
	'templates.get': {
		input: NusiiProposalsEndpointInputSchemas.templateGet,
		output: NusiiProposalsEndpointOutputSchemas.templateGet,
	},
	'proposalActivities.list': {
		input: NusiiProposalsEndpointInputSchemas.proposalActivitiesList,
		output: NusiiProposalsEndpointOutputSchemas.proposalActivitiesList,
	},
	'proposalActivities.get': {
		input: NusiiProposalsEndpointInputSchemas.proposalActivityGet,
		output: NusiiProposalsEndpointOutputSchemas.proposalActivityGet,
	},
	'users.list': {
		input: NusiiProposalsEndpointInputSchemas.usersList,
		output: NusiiProposalsEndpointOutputSchemas.usersList,
	},
	'themes.list': {
		input: NusiiProposalsEndpointInputSchemas.themesList,
		output: NusiiProposalsEndpointOutputSchemas.themesList,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof nusiiProposalsEndpointsNested
>;

const nusiiProposalsEndpointMeta = {
	'account.me': {
		riskLevel: 'read',
		description: 'Read the authenticated Nusii account profile',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'List and search Nusii clients',
	},
	'clients.get': { riskLevel: 'read', description: 'Read one Nusii client' },
	'clients.create': {
		riskLevel: 'write',
		description: 'Create a Nusii client record',
	},
	'clients.update': {
		riskLevel: 'write',
		description: 'Update a Nusii client record',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Nusii client record',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'List currencies supported by the account',
	},
	'locales.list': {
		riskLevel: 'read',
		description: 'List locales supported by Nusii',
	},
	'pdfPageSizes.list': {
		riskLevel: 'read',
		description: 'List available proposal PDF page sizes',
	},
	'proposals.list': {
		riskLevel: 'read',
		description: 'List and filter Nusii proposals',
	},
	'proposals.get': {
		riskLevel: 'read',
		description: 'Read one proposal and its relationships',
	},
	'proposals.create': {
		riskLevel: 'write',
		description: 'Create a Nusii proposal draft',
	},
	'proposals.update': {
		riskLevel: 'write',
		description:
			'Edit proposal settings, including the requested payment percentage',
	},
	'proposals.archive': {
		riskLevel: 'write',
		description: 'Archive a Nusii proposal',
	},
	'proposals.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a proposal; Nusii rejects deletion of accepted or signed proposals',
	},
	'proposals.send': {
		riskLevel: 'destructive',
		description:
			'Send a proposal email to recipients; plan limits may block delivery',
	},
	'proposals.taxations.list': {
		riskLevel: 'read',
		description: 'List taxes applied to a proposal',
	},
	'proposals.taxations.create': {
		riskLevel: 'write',
		description: 'Add a tax that changes proposal financial totals',
	},
	'proposals.taxations.update': {
		riskLevel: 'write',
		description: 'Change a tax that affects proposal financial totals',
	},
	'proposals.taxations.delete': {
		riskLevel: 'destructive',
		description: 'Remove a tax from proposal pricing',
	},
	'sections.list': {
		riskLevel: 'read',
		description: 'List reusable, proposal, or template sections',
	},
	'sections.get': {
		riskLevel: 'read',
		description: 'Read one section and its line-item relationships',
	},
	'sections.create': {
		riskLevel: 'write',
		description: 'Create a proposal section',
	},
	'sections.update': {
		riskLevel: 'write',
		description: 'Edit section text, ordering, and display settings',
	},
	'sections.delete': {
		riskLevel: 'destructive',
		description: 'Delete a section and any contained line items',
	},
	'sections.lineItems.list': {
		riskLevel: 'read',
		description: 'List line items belonging to a section',
	},
	'sections.lineItems.update': {
		riskLevel: 'write',
		description:
			'Change a line item through its section route; pricing changes affect financial totals',
	},
	'lineItems.get': { riskLevel: 'read', description: 'Read one line item' },
	'lineItems.create': {
		riskLevel: 'write',
		description:
			'Add a priced line item to a proposal section; changes can affect financial totals',
	},
	'lineItems.update': {
		riskLevel: 'write',
		description:
			'Change line-item pricing or choice behavior; changes can affect financial totals',
	},
	'lineItems.delete': {
		riskLevel: 'destructive',
		description: 'Delete a priced line item',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List proposal templates',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Read one proposal template',
	},
	'proposalActivities.list': {
		riskLevel: 'read',
		description: 'List proposal activity records',
	},
	'proposalActivities.get': {
		riskLevel: 'read',
		description: 'Read one proposal activity record',
	},
	'users.list': { riskLevel: 'read', description: 'List Nusii account users' },
	'themes.list': {
		riskLevel: 'read',
		description: 'List available proposal themes',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof nusiiProposalsEndpointsNested
>;

export const nusiiProposalsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

const defaultAuthType: 'api_key' = 'api_key';

export type BaseNusiiProposalsPlugin<T extends NusiiProposalsPluginOptions> =
	CorsairPlugin<
		'nusiiproposals',
		typeof NusiiProposalsSchema,
		typeof nusiiProposalsEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType
	>;

export type InternalNusiiProposalsPlugin =
	BaseNusiiProposalsPlugin<NusiiProposalsPluginOptions>;
export type ExternalNusiiProposalsPlugin<
	T extends NusiiProposalsPluginOptions,
> = BaseNusiiProposalsPlugin<T>;

export function nusiiproposals<const T extends NusiiProposalsPluginOptions>(
	incomingOptions: NusiiProposalsPluginOptions &
		T = {} as NusiiProposalsPluginOptions & T,
): ExternalNusiiProposalsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtIns } = errorHandlers;
	const { DEFAULT: callerDefault, ...callers } = options.errorHandlers ?? {};
	return {
		id: 'nusiiproposals',
		authConfig: nusiiProposalsAuthConfig,
		schema: NusiiProposalsSchema,
		options,
		hooks: options.hooks,
		endpoints: nusiiProposalsEndpointsNested,
		webhooks: {},
		endpointMeta: nusiiProposalsEndpointMeta,
		endpointSchemas: nusiiProposalsEndpointSchemas,
		errorHandlers: {
			...callers,
			...builtIns,
			...callers,
			DEFAULT: callerDefault ?? builtInDefault,
		},
		keyBuilder: async (ctx: NusiiProposalsKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key !== undefined) {
				if (options.key.length === 0) {
					throw new AuthMissingError('nusiiproposals', 'api_key');
				}
				return options.key;
			}
			if (!ctx.keys) throw new AuthMissingError('nusiiproposals', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('nusiiproposals', 'api_key');
			return apiKey;
		},
	} satisfies InternalNusiiProposalsPlugin;
}

export type {
	NusiiProposalsEndpointInput,
	NusiiProposalsEndpointInputs,
	NusiiProposalsEndpointName,
	NusiiProposalsEndpointOutput,
	NusiiProposalsEndpointOutputs,
} from './endpoints/types';
