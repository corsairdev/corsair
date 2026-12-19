import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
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

export type WikidataPluginOptions = {
	hooks?: WikidataPlugin<WikidataPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof wikidataEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type WikidataContext = CorsairPluginContext<
	typeof WikidataSchema,
	WikidataPluginOptions
>;
export type WikidataBoundEndpoints = BindEndpoints<typeof wikidataEndpoints>;
export type WikidataPlugin<T extends WikidataPluginOptions> = CorsairPlugin<
	'wikidata',
	typeof WikidataSchema,
	typeof wikidataEndpoints,
	{},
	T,
	undefined
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const meta = {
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
	options: WikidataPluginOptions & T = {} as WikidataPluginOptions & T,
): WikidataPlugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'wikidata',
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
