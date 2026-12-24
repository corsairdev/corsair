import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { LanguageToolContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		LanguageToolContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid LanguageTool input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const wire = route(parsed.data);
		const value = await request(ctx.key, wire, changing);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid LanguageTool response.' +
					(changing
						? ' Check the outcome before retrying.'
						: wire.path === 'check'
							? ' Check request usage before retrying.'
							: ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

const text = z.string(),
	nonempty = text.min(1);
const csv = nonempty.refine((value) =>
	value.split(',').every((item) => item.trim().length > 0),
);
const annotation = z.strictObject({
	annotation: z
		.union([
			z.strictObject({ text }),
			z.strictObject({ markup: text, interpretAs: text.optional() }),
		])
		.array()
		.min(1),
});
const proofread = z
	.strictObject({
		language: nonempty,
		text: nonempty.optional(),
		data: annotation.optional(),
		dicts: csv.optional(),
		motherTongue: nonempty.optional(),
		preferredVariants: csv.optional(),
		enabledRules: csv.optional(),
		disabledRules: csv.optional(),
		enabledCategories: csv.optional(),
		disabledCategories: csv.optional(),
		enabledOnly: z.boolean().optional(),
		level: z.enum(['default', 'picky']).optional(),
	})
	.refine((v) => !!v.text !== !!v.data, { path: ['text'] })
	.refine((v) => !v.enabledOnly || !!v.enabledCategories || !!v.enabledRules, {
		path: ['enabledOnly'],
	});
const lang = z.looseObject({ name: text, code: text });
const offset = z.int().nonnegative();
const match = z.looseObject({
	message: text,
	shortMessage: text.nullish(),
	offset,
	length: offset,
	replacements: z.looseObject({ value: text }).array().nullish(),
	context: z.looseObject({ text, offset, length: offset }).nullish(),
	sentence: text.nullish(),
	rule: z
		.looseObject({
			id: text,
			description: text.nullish(),
			category: z.looseObject({ id: text, name: text }).nullish(),
			issueType: text.nullish(),
		})
		.nullish(),
});
const report = z.looseObject({
	software: z
		.looseObject({
			name: text,
			version: text,
			buildDate: text.nullish(),
			apiVersion: z.int().nullish(),
			premium: z.boolean().nullish(),
		})
		.nullish(),
	language: lang.extend({ detectedLanguage: lang.nullish() }).nullish(),
	matches: match.array(),
});
const entry = z.strictObject({ word: nonempty, dict: nonempty.optional() });

const operations = {
	'text.check': operation(
		proofread,
		report,
		'Check plain text or annotated data for grammar, spelling and style. Uses API quota. Choose a language code or auto. Offsets refer to the original text.',
		({ data, ...rest }) => ({
			path: 'check',
			fields: { ...rest, data: data ? JSON.stringify(data) : undefined },
		}),
		'read',
	),
	'languages.list': operation(
		z.strictObject({}),
		lang.extend({ longCode: text }).array(),
		'List supported language codes and regional variants.',
		() => ({ path: 'languages' }),
		'read',
	),
	'dictionary.list': operation(
		z.strictObject({
			offset: offset.optional(),
			limit: z.int().positive().optional(),
			dicts: csv.optional(),
		}),
		z.looseObject({ words: text.array() }),
		'List saved words. Page with offset and limit. Use comma-separated dictionary names for dicts.',
		(fields) => ({ path: 'words', fields }),
		'read',
	),
	'dictionary.add': operation(
		entry.extend({ word: nonempty.regex(/^\S+$/) }),
		z.looseObject({ added: z.boolean() }),
		'Save a word. Returns added=false if already present.',
		(fields) => ({ path: 'words/add', fields }),
		'write',
	),
	'dictionary.remove': operation(
		entry,
		z.looseObject({ deleted: z.boolean() }),
		'Remove a word. Returns deleted=false if already absent.',
		(fields) => ({ path: 'words/delete', fields }),
		'destructive',
	),
};
export const languagetoolEndpoints = {
	text: { check: operations['text.check'].endpoint },
	languages: { list: operations['languages.list'].endpoint },
	dictionary: {
		list: operations['dictionary.list'].endpoint,
		add: operations['dictionary.add'].endpoint,
		remove: operations['dictionary.remove'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const languagetoolEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const languagetoolEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const languagetoolEndpointInputSchemas = project('input');
export const languagetoolEndpointOutputSchemas = project('output');
