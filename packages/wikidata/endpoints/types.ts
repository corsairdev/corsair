import { z } from 'zod';

const text = z.string(),
	language = text.regex(/^[a-z]{2,12}(?:-[a-z0-9]{1,12}){0,3}$/);
const item = text.regex(/^Q[1-9]\d{0,9}$/),
	property = text.regex(/^P[1-9]\d{0,9}$/);
const sid = text.regex(/^[QPqp][1-9]\d{0,9}\$[a-zA-Z0-9_-]{1,128}$/);
const site = text.regex(/^[a-z][a-z0-9_]{1,49}$/);
const word = z.looseObject({ language: text, value: text });
const search = z.looseObject({
	results: z.array(
		z.looseObject({
			id: text,
			'display-label': word.optional(),
			description: word.optional(),
			match: z.looseObject({ type: text, language: text, text }).optional(),
		}),
	),
});
const searchParams = {
	q: text.trim().min(1).max(250),
	language,
	offset: z.number().int().nonnegative().optional(),
};
const list = z.array(text);
const map = z.record(text, text);
const names = z.record(text, list);
const link = z.looseObject({ title: text, badges: list, url: text.optional() });
const links = z.record(text, link);
const snak = z.looseObject({
	property: z.looseObject({ id: property, data_type: text.optional() }),
	value: z.looseObject({ type: text, content: z.unknown().optional() }),
});
const statement = snak.extend({
	id: sid,
	rank: z.enum(['normal', 'preferred', 'deprecated']),
	qualifiers: z.array(snak),
	references: z.array(z.looseObject({ parts: z.array(snak) })),
});
const claims = z.record(property, z.array(statement));
const fields = {
	labels: map,
	descriptions: map,
	aliases: names,
	statements: claims,
};

export const WikidataEndpointInputSchemas = {
	'items.search': z.strictObject({
		...searchParams,
		limit: z.number().int().min(1).max(500).optional(),
	}),
	'items.suggest': z.strictObject({
		...searchParams,
		limit: z.number().int().min(1).max(50).optional(),
	}),
	'items.get': z.strictObject({ id: item }),
	'items.labels': z.strictObject({ id: item }),
	'items.labelInLanguage': z.strictObject({ id: item, language }),
	'items.labelWithFallback': z.strictObject({ id: item, language }),
	'items.descriptions': z.strictObject({ id: item }),
	'items.descriptionInLanguage': z.strictObject({ id: item, language }),
	'items.descriptionWithFallback': z.strictObject({ id: item, language }),
	'items.aliases': z.strictObject({ id: item }),
	'items.aliasesInLanguage': z.strictObject({ id: item, language }),
	'items.statements': z.strictObject({
		id: item,
		property: property.optional(),
	}),
	'items.statement': z.strictObject({ id: item, statementId: sid }),
	'properties.search': z.strictObject({
		...searchParams,
		limit: z.number().int().min(1).max(500).optional(),
	}),
	'properties.suggest': z.strictObject({
		...searchParams,
		limit: z.number().int().min(1).max(50).optional(),
	}),
	'properties.get': z.strictObject({ id: property }),
	'properties.labels': z.strictObject({ id: property }),
	'properties.labelInLanguage': z.strictObject({ id: property, language }),
	'properties.labelWithFallback': z.strictObject({ id: property, language }),
	'properties.descriptions': z.strictObject({ id: property }),
	'properties.descriptionInLanguage': z.strictObject({
		id: property,
		language,
	}),
	'properties.descriptionWithFallback': z.strictObject({
		id: property,
		language,
	}),
	'properties.aliases': z.strictObject({ id: property }),
	'properties.aliasesInLanguage': z.strictObject({ id: property, language }),
	'properties.statements': z.strictObject({
		id: property,
		property: property.optional(),
	}),
	'properties.statement': z.strictObject({ id: property, statementId: sid }),
	'statements.get': z.strictObject({ statementId: sid }),
	'properties.dataTypes': z.strictObject({}),
	'items.sitelinks': z.strictObject({ id: item }),
	'items.sitelink': z.strictObject({ id: item, site }),
	'lexemes.get': z.strictObject({ id: text.regex(/^L[1-9]\d{0,9}$/) }),
} as const;
export const WikidataEndpointOutputSchemas = {
	'items.search': search,
	'items.suggest': search,
	'items.get': z.looseObject({
		id: item,
		type: z.literal('item'),
		...fields,
		sitelinks: links,
	}),
	'items.labels': map,
	'items.labelInLanguage': text,
	'items.labelWithFallback': text,
	'items.descriptions': map,
	'items.descriptionInLanguage': text,
	'items.descriptionWithFallback': text,
	'items.aliases': names,
	'items.aliasesInLanguage': list,
	'items.statements': claims,
	'items.statement': statement,
	'properties.search': search,
	'properties.suggest': search,
	'properties.get': z.looseObject({
		id: property,
		type: z.literal('property'),
		...fields,
		data_type: text,
	}),
	'properties.labels': map,
	'properties.labelInLanguage': text,
	'properties.labelWithFallback': text,
	'properties.descriptions': map,
	'properties.descriptionInLanguage': text,
	'properties.descriptionWithFallback': text,
	'properties.aliases': names,
	'properties.aliasesInLanguage': list,
	'properties.statements': claims,
	'properties.statement': statement,
	'statements.get': statement,
	'properties.dataTypes': map,
	'items.sitelinks': links,
	'items.sitelink': link,
	'lexemes.get': z.looseObject({
		id: text,
		lemmas: map,
		forms: z.array(z.looseObject({ id: text })),
		senses: z.array(z.looseObject({ id: text })),
	}),
} as const;
export type WikidataOperation = keyof typeof WikidataEndpointInputSchemas;
export type WikidataEndpointInputs = {
	[K in WikidataOperation]: z.input<(typeof WikidataEndpointInputSchemas)[K]>;
};
export type WikidataEndpointOutputs = {
	[K in WikidataOperation]: z.output<(typeof WikidataEndpointOutputSchemas)[K]>;
};
