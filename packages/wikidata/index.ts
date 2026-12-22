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
import { wikidataEndpoints } from './endpoints';
import type { WikidataOperation } from './endpoints/types';
import {
	WikidataEndpointInputSchemas,
	WikidataEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WikidataSchema } from './schema';

export { WikidataEndpointInputSchemas, WikidataEndpointOutputSchemas };
export type {
	WikidataEndpointInputs,
	WikidataEndpointOutputs,
	WikidataOperation,
} from './endpoints/types';

export const wikidataAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type WikidataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: WikidataPlugin<WikidataPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof wikidataEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type WikidataContext = CorsairPluginContext<
	typeof WikidataSchema,
	WikidataPluginOptions,
	undefined,
	typeof wikidataAuthConfig
>;
export type WikidataBoundEndpoints = BindEndpoints<typeof wikidataEndpoints>;
export type WikidataPlugin<T extends WikidataPluginOptions> = CorsairPlugin<
	'wikidata',
	typeof WikidataSchema,
	typeof wikidataEndpoints,
	{},
	T,
	'api_key',
	typeof wikidataAuthConfig
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
	'entities.revision': read(
		'Get the latest revision number of an item or property for a conditional edit.',
	),
	'properties.removeStatement': {
		riskLevel: 'destructive',
		description: 'Remove one property statement and its references.',
	},
	'properties.patchStatement': {
		riskLevel: 'destructive',
		description: 'Update part of an property statement with a JSON Patch.',
	},
	'properties.replaceStatement': {
		riskLevel: 'destructive',
		description: 'Replace one complete property statement.',
	},
	'properties.addStatement': {
		riskLevel: 'destructive',
		description:
			'Attach a statement with optional qualifiers and references to the property.',
	},
	'properties.patchAliases': {
		riskLevel: 'destructive',
		description:
			'Update or remove aliases across property languages with a JSON Patch.',
	},
	'properties.addAliases': {
		riskLevel: 'destructive',
		description: 'Add aliases for one property language.',
	},
	'properties.patchDescriptions': {
		riskLevel: 'destructive',
		description:
			'Apply a JSON Patch to property descriptions across languages.',
	},
	'properties.removeDescription': {
		riskLevel: 'destructive',
		description: 'Remove an property description in one language.',
	},
	'properties.setDescription': {
		riskLevel: 'destructive',
		description: 'Set an property description in one language.',
	},
	'properties.patchLabels': {
		riskLevel: 'destructive',
		description: 'Apply a JSON Patch to property labels across languages.',
	},
	'properties.removeLabel': {
		riskLevel: 'destructive',
		description: 'Remove an property label in one language.',
	},
	'properties.setLabel': {
		riskLevel: 'destructive',
		description: 'Set an property label in one language.',
	},
	'items.patchSitelinks': {
		riskLevel: 'destructive',
		description: 'Update several site links with a JSON Patch.',
	},
	'items.removeSitelink': {
		riskLevel: 'destructive',
		description: 'Remove one site link from an item.',
	},
	'items.setSitelink': {
		riskLevel: 'destructive',
		description: 'Link an item to a page on a Wikimedia site.',
	},
	'items.removeStatement': {
		riskLevel: 'destructive',
		description: 'Remove one item statement and its references.',
	},
	'items.patchStatement': {
		riskLevel: 'destructive',
		description: 'Update part of an item statement with a JSON Patch.',
	},
	'items.replaceStatement': {
		riskLevel: 'destructive',
		description: 'Replace one complete item statement.',
	},
	'items.addStatement': {
		riskLevel: 'destructive',
		description:
			'Attach a statement with optional qualifiers and references to the item.',
	},
	'items.patchAliases': {
		riskLevel: 'destructive',
		description:
			'Update or remove aliases across item languages with a JSON Patch.',
	},
	'items.addAliases': {
		riskLevel: 'destructive',
		description: 'Add aliases for one item language.',
	},
	'items.patchDescriptions': {
		riskLevel: 'destructive',
		description: 'Apply a JSON Patch to item descriptions across languages.',
	},
	'items.removeDescription': {
		riskLevel: 'destructive',
		description: 'Remove an item description in one language.',
	},
	'items.setDescription': {
		riskLevel: 'destructive',
		description: 'Set an item description in one language.',
	},
	'items.patchLabels': {
		riskLevel: 'destructive',
		description: 'Apply a JSON Patch to item labels across languages.',
	},
	'items.removeLabel': {
		riskLevel: 'destructive',
		description: 'Remove an item label in one language.',
	},
	'items.setLabel': {
		riskLevel: 'destructive',
		description: 'Set an item label in one language.',
	},
	'items.create': {
		riskLevel: 'destructive',
		description: 'Create a public item with labels and optional statements.',
	},
	'account.me': {
		riskLevel: 'read',
		description: 'Verify the authenticated Wikimedia account.',
	},
	'items.search': read(
		'Search the index of Wikidata items. Increase offset by the page size to continue.',
	),
	'items.suggest': read(
		'Autocomplete the names of Wikidata items. Increase offset by the page size to continue.',
	),
	'items.get': read(
		'Read all labels, aliases, descriptions and statements for one item.',
	),
	'items.labels': read('Read all localized labels of one item.'),
	'items.labelInLanguage': read(
		'Read the label of one item in an exact language.',
	),
	'items.labelWithFallback': read(
		'Read the label of one item with language fallback.',
	),
	'items.descriptions': read('Read all localized descriptions of one item.'),
	'items.descriptionInLanguage': read(
		'Read the description of one item in an exact language.',
	),
	'items.descriptionWithFallback': read(
		'Read the description of one item with language fallback.',
	),
	'items.aliases': read('Read all localized aliases of one item.'),
	'items.aliasesInLanguage': read(
		'Read aliases of one item in an exact language.',
	),
	'items.statements': read(
		'List statements attached to a item, optionally filtered by property ID.',
	),
	'items.statement': read(
		'Read a statement by its full ID under a specific item.',
	),
	'properties.search': read(
		'Search the index of Wikidata properties. Increase offset by the page size to continue.',
	),
	'properties.suggest': read(
		'Autocomplete the names of Wikidata properties. Increase offset by the page size to continue.',
	),
	'properties.get': read(
		'Read all labels, aliases, descriptions and statements for one property.',
	),
	'properties.labels': read('Read all localized labels of one property.'),
	'properties.labelInLanguage': read(
		'Read the label of one property in an exact language.',
	),
	'properties.labelWithFallback': read(
		'Read the label of one property with language fallback.',
	),
	'properties.descriptions': read(
		'Read all localized descriptions of one property.',
	),
	'properties.descriptionInLanguage': read(
		'Read the description of one property in an exact language.',
	),
	'properties.descriptionWithFallback': read(
		'Read the description of one property with language fallback.',
	),
	'properties.aliases': read('Read all localized aliases of one property.'),
	'properties.aliasesInLanguage': read(
		'Read aliases of one property in an exact language.',
	),
	'properties.statements': read(
		'List statements attached to a property, optionally filtered by property ID.',
	),
	'properties.statement': read(
		'Read a statement by its full ID under a specific property.',
	),
	'statements.get': read(
		'Read a statement with references, rank and qualifiers by global statement ID.',
	),
	'properties.dataTypes': read(
		'List property data types supported by Wikidata.',
	),
	'items.sitelinks': read('Read every sitelink to articles about an item.'),
	'items.sitelink': read(
		'Read a single site link by database identifier, such as enwiki.',
	),
	'lexemes.get': read(
		'Read a lexeme, its lemmas, forms, senses and statements.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof wikidataEndpoints>;

type Schemas = {
	[K in WikidataOperation]: {
		input: (typeof WikidataEndpointInputSchemas)[K];
		output: (typeof WikidataEndpointOutputSchemas)[K];
	};
};
// Object.keys and Object.fromEntries erase literal keys. Both schema maps
// cover WikidataOperation, and this loop pairs each input with its own output.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const wikidataEndpointSchemas = Object.fromEntries(
	(Object.keys(WikidataEndpointInputSchemas) as WikidataOperation[]).map(
		(id) => [
			id,
			{
				input: WikidataEndpointInputSchemas[id],
				output: WikidataEndpointOutputSchemas[id],
			},
		],
	),
) as Schemas satisfies RequiredPluginEndpointSchemas<typeof wikidataEndpoints>;

export function wikidata<const T extends WikidataPluginOptions>(
	incoming: WikidataPluginOptions & T = {} as WikidataPluginOptions & T,
): WikidataPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'wikidata',
		authConfig: wikidataAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<WikidataPluginOptions, typeof wikidataAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			// Only authenticated requests use a token. Validate it in auth().
			return key ?? '';
		},
		schema: WikidataSchema,
		options,
		hooks: options.hooks,
		endpoints: wikidataEndpoints,
		webhooks: {},
		endpointSchemas: wikidataEndpointSchemas,
		endpointMeta: meta,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
