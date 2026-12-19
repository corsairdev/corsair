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
	// The property datatype determines the nested Wikibase value and reference structure.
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

const comment = text.trim().min(1).max(400);
const revision = z
	.number()
	.int()
	.positive()
	.describe('Expected current entity revision for the If-Match precondition.');
const term = text.trim().min(1).max(1000);
const inputSnak = z.strictObject({
	property: z.strictObject({ id: property }),
	value: z.union([
		z.strictObject({ type: z.enum(['somevalue', 'novalue']) }),
		z.strictObject({
			type: z.literal('value'),
			content: z.union([
				z.string(),
				z.number(),
				z.record(z.string(), z.unknown()),
			]),
		}),
	]),
});
const newStatement = inputSnak.extend({
	rank: z.enum(['normal', 'preferred', 'deprecated']).optional(),
	qualifiers: z.array(inputSnak).optional(),
	references: z
		.array(z.strictObject({ parts: z.array(inputSnak).min(1) }))
		.optional(),
});
const sitelink = z.strictObject({
	title: term,
	badges: z.array(item).optional(),
});
const labels = z.record(language, term);
const newItem = z.strictObject({
	labels: labels.refine((v) => Object.keys(v).length > 0),
	descriptions: labels.optional(),
	aliases: z.record(language, z.array(term)).optional(),
	sitelinks: z.record(site, sitelink).optional(),
	statements: z.record(property, z.array(newStatement)).optional(),
});
const jsonPath = text.regex(/^\/(?:[^~]|~[01])*$/).max(512);
const patch = z
	.array(
		z.discriminatedUnion('op', [
			z.strictObject({
				op: z.enum(['add', 'replace', 'test']),
				path: jsonPath,
				value: z.json(),
			}),
			z.strictObject({ op: z.literal('remove'), path: jsonPath }),
			z.strictObject({
				op: z.enum(['copy', 'move']),
				from: jsonPath,
				path: jsonPath,
			}),
		]),
	)
	.min(1)
	.max(50);

export const WikidataEndpointInputSchemas = {
	'entities.revision': z.strictObject({ id: z.union([item, property]) }),
	'properties.removeStatement': z
		.strictObject({ id: property, comment, revision, statementId: sid })
		.refine((a) => a.statementId.split('$')[0]?.toUpperCase() === a.id),
	'properties.patchStatement': z
		.strictObject({
			id: property,
			comment,
			revision,
			statementId: sid,
			patch: patch,
		})
		.refine((a) => a.statementId.split('$')[0]?.toUpperCase() === a.id),
	'properties.replaceStatement': z
		.strictObject({
			id: property,
			comment,
			revision,
			statementId: sid,
			statement: newStatement,
		})
		.refine((a) => a.statementId.split('$')[0]?.toUpperCase() === a.id),
	'properties.addStatement': z.strictObject({
		id: property,
		comment,
		revision,
		statement: newStatement,
	}),
	'properties.patchAliases': z.strictObject({
		id: property,
		comment,
		revision,
		patch: patch,
	}),
	'properties.addAliases': z.strictObject({
		id: property,
		comment,
		revision,
		language: language,
		aliases: z.array(term).min(1),
	}),
	'properties.patchDescriptions': z.strictObject({
		id: property,
		comment,
		revision,
		patch: patch,
	}),
	'properties.removeDescription': z.strictObject({
		id: property,
		comment,
		revision,
		language: language,
	}),
	'properties.setDescription': z.strictObject({
		id: property,
		comment,
		revision,
		language: language,
		description: term,
	}),
	'properties.patchLabels': z.strictObject({
		id: property,
		comment,
		revision,
		patch: patch,
	}),
	'properties.removeLabel': z.strictObject({
		id: property,
		comment,
		revision,
		language: language,
	}),
	'properties.setLabel': z.strictObject({
		id: property,
		comment,
		revision,
		language: language,
		label: term,
	}),
	'items.patchSitelinks': z.strictObject({
		id: item,
		comment,
		revision,
		patch: patch,
	}),
	'items.removeSitelink': z.strictObject({
		id: item,
		comment,
		revision,
		site: site,
	}),
	'items.setSitelink': z.strictObject({
		id: item,
		comment,
		revision,
		site: site,
		sitelink: sitelink,
	}),
	'items.removeStatement': z
		.strictObject({ id: item, comment, revision, statementId: sid })
		.refine((a) => a.statementId.split('$')[0]?.toUpperCase() === a.id),
	'items.patchStatement': z
		.strictObject({
			id: item,
			comment,
			revision,
			statementId: sid,
			patch: patch,
		})
		.refine((a) => a.statementId.split('$')[0]?.toUpperCase() === a.id),
	'items.replaceStatement': z
		.strictObject({
			id: item,
			comment,
			revision,
			statementId: sid,
			statement: newStatement,
		})
		.refine((a) => a.statementId.split('$')[0]?.toUpperCase() === a.id),
	'items.addStatement': z.strictObject({
		id: item,
		comment,
		revision,
		statement: newStatement,
	}),
	'items.patchAliases': z.strictObject({
		id: item,
		comment,
		revision,
		patch: patch,
	}),
	'items.addAliases': z.strictObject({
		id: item,
		comment,
		revision,
		language: language,
		aliases: z.array(term).min(1),
	}),
	'items.patchDescriptions': z.strictObject({
		id: item,
		comment,
		revision,
		patch: patch,
	}),
	'items.removeDescription': z.strictObject({
		id: item,
		comment,
		revision,
		language: language,
	}),
	'items.setDescription': z.strictObject({
		id: item,
		comment,
		revision,
		language: language,
		description: term,
	}),
	'items.patchLabels': z.strictObject({
		id: item,
		comment,
		revision,
		patch: patch,
	}),
	'items.removeLabel': z.strictObject({
		id: item,
		comment,
		revision,
		language: language,
	}),
	'items.setLabel': z.strictObject({
		id: item,
		comment,
		revision,
		language: language,
		label: term,
	}),
	'items.create': z.strictObject({ item: newItem, comment }),
	'account.me': z.strictObject({}),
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
	'entities.revision': z.object({
		id: z.union([item, property]),
		revision: z.number().int().positive(),
	}),
	'properties.removeStatement': text,
	'properties.patchStatement': statement,
	'properties.replaceStatement': statement,
	'properties.addStatement': statement,
	'properties.patchAliases': names,
	'properties.addAliases': list,
	'properties.patchDescriptions': map,
	'properties.removeDescription': text,
	'properties.setDescription': text,
	'properties.patchLabels': map,
	'properties.removeLabel': text,
	'properties.setLabel': text,
	'items.patchSitelinks': links,
	'items.removeSitelink': text,
	'items.setSitelink': link,
	'items.removeStatement': text,
	'items.patchStatement': statement,
	'items.replaceStatement': statement,
	'items.addStatement': statement,
	'items.patchAliases': names,
	'items.addAliases': list,
	'items.patchDescriptions': map,
	'items.removeDescription': text,
	'items.setDescription': text,
	'items.patchLabels': map,
	'items.removeLabel': text,
	'items.setLabel': text,
	'items.create': z.looseObject({
		id: item,
		type: z.literal('item'),
		...fields,
		sitelinks: links,
	}),
	'account.me': z.object({ id: z.number().int().positive(), name: text }),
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
