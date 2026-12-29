import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	ElasticsearchOpenApiSchema,
	ElasticsearchOperationDefinition,
} from './manifest';
import { elasticsearchDefinitions, elasticsearchOperations } from './manifest';

// `unknown` is necessary because raw OpenAPI documents contain arbitrary provider schema keywords.
type OpenApiDocument = Record<string, unknown>;

// `unknown` is necessary because OpenAPI JSON values are untrusted until narrowed by this guard.
function isRecord(value: unknown): value is OpenApiDocument {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * `request` keeps the published contract for what a caller sends: required
 * fields, closed enums, patterns, and length and number limits. Objects keep
 * keys the spec doesn't list, so a field Elasticsearch adds before this plugin is
 * regenerated still reaches it; Elasticsearch ignores or refuses a key it doesn't know.
 * Objects the spec closes (`additionalProperties: false`) refuse extra keys.
 *
 * `response` parses what Elasticsearch sends: every field is optional and nullable,
 * enums are open and unknown fields pass through, so a field the provider adds
 * or leaves empty doesn't fail a read. Types the spec declares (string, number,
 * array, object) are still checked.
 */
type SchemaMode = 'request' | 'response';

/** A file field: a public URL, `{ url }`, `{ base64 }`, or (in TypeScript) a Blob. */
export const ElasticsearchFileInputSchema = z
	.union([FileInputSchema, z.instanceof(Blob)])
	.describe(FileInputSchema.description ?? 'A file');

function unionOf(options: z.ZodType[]): z.ZodType {
	const [first, second, ...rest] = options;
	if (!first) return z.never();
	if (!second) return first;
	return z.union([first, second, ...rest]);
}

/**
 * The spec's `pattern` as a RegExp (an E.164 number, a hex hash, a handle).
 * A pattern JavaScript can't compile is skipped rather than failing the whole
 * schema: Elasticsearch still checks it.
 */
// `unknown` is necessary because the keyword comes from provider JSON.
function patternOf(value: unknown): RegExp | undefined {
	if (typeof value !== 'string') return undefined;
	try {
		return new RegExp(value);
	} catch {
		return undefined;
	}
}

/** A number written as a digit string ("100", "9.5"). */
const NUMERIC_STRING = /^-?\d+(\.\d+)?$/;

function withDescription(schema: z.ZodType, value: OpenApiDocument) {
	return typeof value.description === 'string'
		? schema.describe(value.description)
		: schema;
}

/**
 * An open enum for responses: any value of the declared type, so a status
 * Elasticsearch adds later still parses, but never a value of another type.
 */
// `unknown` is necessary because enum and const members are provider JSON scalars of any type.
function openScalarSchema(type: unknown, members: unknown[]): z.ZodType {
	const kinds = new Set<string>();
	if (type === 'string') kinds.add('string');
	else if (type === 'integer' || type === 'number') kinds.add('number');
	else if (type === 'boolean') kinds.add('boolean');
	else for (const member of members) kinds.add(typeof member);
	const options: z.ZodType[] = [];
	if (kinds.has('string')) options.push(z.string());
	if (kinds.has('number')) options.push(z.number());
	if (kinds.has('boolean')) options.push(z.boolean());
	return options.length > 0 ? unionOf(options) : z.unknown();
}

// `unknown` is necessary because enum members are provider JSON scalars of any type.
function enumSchema(members: unknown[]): z.ZodType {
	const strings = members.filter(
		(member): member is string => typeof member === 'string',
	);
	if (strings.length > 0 && strings.length === members.length) {
		// A zod enum, so get_schema and the docs show the allowed values.
		return z.enum(strings as [string, ...string[]]);
	}
	return unionOf(
		members
			.filter(
				(member): member is string | number | boolean | null =>
					member === null ||
					typeof member === 'string' ||
					typeof member === 'number' ||
					typeof member === 'boolean',
			)
			.map((member) => z.literal(member)),
	);
}

// `unknown` is necessary because union members are provider JSON Schema values of any shape.
function isNullSchema(value: unknown): boolean {
	return isRecord(value) && value.type === 'null';
}

/** `{ required: [...] }` alone: "provide either id or name", not a shape of its own. */
// `unknown` is necessary because union members are provider JSON Schema values of any shape.
function isConstraintOnly(value: unknown): boolean {
	return (
		isRecord(value) && Object.keys(value).every((key) => key === 'required')
	);
}

/** The field sets of an `anyOf` made only of `{ required: [...] }` members. */
// `unknown` because the anyOf list is raw provider JSON Schema.
function requiredAlternatives(list: unknown): string[][] {
	if (!Array.isArray(list) || list.length === 0) return [];
	if (!list.every(isConstraintOnly)) return [];
	return list.map((member) =>
		(Array.isArray(member.required) ? member.required : []).filter(
			// `unknown` because required entries are parsed from provider JSON.
			(name: unknown): name is string => typeof name === 'string',
		),
	);
}

// `unknown` is necessary because a reference resolves to a provider schema document.
function resolve(value: unknown): unknown {
	let current = value;
	for (let depth = 0; depth < 20; depth++) {
		if (!isRecord(current) || typeof current.$ref !== 'string') return current;
		current = elasticsearchDefinitions[current.$ref];
	}
	return current;
}

// `unknown` is necessary because schema conversion starts with untrusted provider JSON.
const compactTypes = new Set<string>([
	'_global.search._types.FieldCollapse',
	'_global.search._types.Highlight',
	'_global.search._types.HighlightBase',
	'_global.search._types.HighlightField',
	'_global.search._types.InnerHits',
	'_global.search._types.Rescore',
	'_global.search._types.RescoreQuery',
	'_global.search._types.ScriptRescore',
	'_global.search._types.SearchRequestBody',
	'_types.DiversifyRetriever',
	'_types.GeoDistanceSort',
	'_types.InnerRetriever',
	'_types.KnnQuery',
	'_types.KnnRetriever',
	'_types.KnnSearch',
	'_types.LinearRetriever',
	'_types.NestedSortValue',
	'_types.PinnedRetriever',
	'_types.RRFRetriever',
	'_types.RRFRetrieverComponent',
	'_types.RRFRetrieverEntry',
	'_types.RescorerRetriever',
	'_types.RetrieverBase',
	'_types.RetrieverContainer',
	'_types.RuleRetriever',
	'_types.Script',
	'_types.ScriptField',
	'_types.ScriptSort',
	'_types.ScriptSource',
	'_types.Sort',
	'_types.SortCombinations',
	'_types.SortOptions',
	'_types.StandardRetriever',
	'_types.TextSimilarityReranker',
	'_types.aggregations.AdjacencyMatrixAggregation',
	'_types.aggregations.AggregationContainer',
	'_types.aggregations.AutoDateHistogramAggregation',
	'_types.aggregations.AverageAggregation',
	'_types.aggregations.BoxplotAggregation',
	'_types.aggregations.BucketScriptAggregation',
	'_types.aggregations.BucketSelectorAggregation',
	'_types.aggregations.BucketSortAggregation',
	'_types.aggregations.BucketsQueryContainer',
	'_types.aggregations.CardinalityAggregation',
	'_types.aggregations.CartesianBoundsAggregation',
	'_types.aggregations.CartesianCentroidAggregation',
	'_types.aggregations.CompositeAggregation',
	'_types.aggregations.CompositeAggregationBase',
	'_types.aggregations.CompositeAggregationSource',
	'_types.aggregations.CompositeDateHistogramAggregation',
	'_types.aggregations.CompositeGeoTileGridAggregation',
	'_types.aggregations.CompositeHistogramAggregation',
	'_types.aggregations.CompositeTermsAggregation',
	'_types.aggregations.DateHistogramAggregation',
	'_types.aggregations.DiversifiedSamplerAggregation',
	'_types.aggregations.ExtendedStatsAggregation',
	'_types.aggregations.FiltersAggregation',
	'_types.aggregations.FormatMetricAggregationBase',
	'_types.aggregations.FormattableMetricAggregation',
	'_types.aggregations.FrequentItemSetsAggregation',
	'_types.aggregations.GeoBoundsAggregation',
	'_types.aggregations.GeoCentroidAggregation',
	'_types.aggregations.HistogramAggregation',
	'_types.aggregations.MaxAggregation',
	'_types.aggregations.MedianAbsoluteDeviationAggregation',
	'_types.aggregations.MetricAggregationBase',
	'_types.aggregations.MinAggregation',
	'_types.aggregations.MultiTermLookup',
	'_types.aggregations.MultiTermsAggregation',
	'_types.aggregations.PercentileRanksAggregation',
	'_types.aggregations.PercentilesAggregation',
	'_types.aggregations.RangeAggregation',
	'_types.aggregations.RateAggregation',
	'_types.aggregations.ScriptedHeuristic',
	'_types.aggregations.ScriptedMetricAggregation',
	'_types.aggregations.SignificantTermsAggregation',
	'_types.aggregations.SignificantTextAggregation',
	'_types.aggregations.StatsAggregation',
	'_types.aggregations.StringStatsAggregation',
	'_types.aggregations.SumAggregation',
	'_types.aggregations.TTestAggregation',
	'_types.aggregations.TermsAggregation',
	'_types.aggregations.TestPopulation',
	'_types.aggregations.TopHitsAggregation',
	'_types.aggregations.TopMetricsAggregation',
	'_types.aggregations.ValueCountAggregation',
	'_types.aggregations.VariableWidthHistogramAggregation',
	'_types.aggregations.WeightedAverageAggregation',
	'_types.aggregations.WeightedAverageValue',
	'_types.mapping.AggregateMetricDoubleProperty',
	'_types.mapping.BinaryProperty',
	'_types.mapping.BooleanProperty',
	'_types.mapping.ByteNumberProperty',
	'_types.mapping.CompletionProperty',
	'_types.mapping.ConstantKeywordProperty',
	'_types.mapping.CorePropertyBase',
	'_types.mapping.CountedKeywordProperty',
	'_types.mapping.DateNanosProperty',
	'_types.mapping.DateProperty',
	'_types.mapping.DateRangeProperty',
	'_types.mapping.DenseVectorProperty',
	'_types.mapping.DocValuesPropertyBase',
	'_types.mapping.DoubleNumberProperty',
	'_types.mapping.DoubleRangeProperty',
	'_types.mapping.DynamicProperty',
	'_types.mapping.ExponentialHistogramProperty',
	'_types.mapping.FieldAliasProperty',
	'_types.mapping.FlattenedProperty',
	'_types.mapping.FloatNumberProperty',
	'_types.mapping.FloatRangeProperty',
	'_types.mapping.GeoPointProperty',
	'_types.mapping.GeoShapeProperty',
	'_types.mapping.HalfFloatNumberProperty',
	'_types.mapping.HistogramProperty',
	'_types.mapping.IcuCollationProperty',
	'_types.mapping.IntegerNumberProperty',
	'_types.mapping.IntegerRangeProperty',
	'_types.mapping.IpProperty',
	'_types.mapping.IpRangeProperty',
	'_types.mapping.JoinProperty',
	'_types.mapping.KeywordProperty',
	'_types.mapping.LongNumberProperty',
	'_types.mapping.LongRangeProperty',
	'_types.mapping.MatchOnlyTextProperty',
	'_types.mapping.Murmur3HashProperty',
	'_types.mapping.NestedProperty',
	'_types.mapping.NumberPropertyBase',
	'_types.mapping.ObjectProperty',
	'_types.mapping.PassthroughObjectProperty',
	'_types.mapping.PercolatorProperty',
	'_types.mapping.PointProperty',
	'_types.mapping.Property',
	'_types.mapping.PropertyBase',
	'_types.mapping.RangePropertyBase',
	'_types.mapping.RankFeatureProperty',
	'_types.mapping.RankFeaturesProperty',
	'_types.mapping.RankVectorProperty',
	'_types.mapping.RuntimeField',
	'_types.mapping.RuntimeFields',
	'_types.mapping.ScaledFloatNumberProperty',
	'_types.mapping.SearchAsYouTypeProperty',
	'_types.mapping.SemanticTextProperty',
	'_types.mapping.ShapeProperty',
	'_types.mapping.ShortNumberProperty',
	'_types.mapping.SparseVectorProperty',
	'_types.mapping.TextProperty',
	'_types.mapping.TokenCountProperty',
	'_types.mapping.UnsignedLongNumberProperty',
	'_types.mapping.VersionProperty',
	'_types.mapping.WildcardProperty',
	'_types.query_dsl.BoolQuery',
	'_types.query_dsl.BoostingQuery',
	'_types.query_dsl.ConstantScoreQuery',
	'_types.query_dsl.DisMaxQuery',
	'_types.query_dsl.FunctionScoreContainer',
	'_types.query_dsl.FunctionScoreQuery',
	'_types.query_dsl.HasChildQuery',
	'_types.query_dsl.HasParentQuery',
	'_types.query_dsl.IntervalsAllOf',
	'_types.query_dsl.IntervalsAnyOf',
	'_types.query_dsl.IntervalsContainer',
	'_types.query_dsl.IntervalsFilter',
	'_types.query_dsl.IntervalsMatch',
	'_types.query_dsl.IntervalsQuery',
	'_types.query_dsl.NestedQuery',
	'_types.query_dsl.PinnedQuery',
	'_types.query_dsl.QueryContainer',
	'_types.query_dsl.RuleQuery',
	'_types.query_dsl.ScriptQuery',
	'_types.query_dsl.ScriptScoreFunction',
	'_types.query_dsl.ScriptScoreQuery',
	'_types.query_dsl.SpanContainingQuery',
	'_types.query_dsl.SpanFieldMaskingQuery',
	'_types.query_dsl.SpanFirstQuery',
	'_types.query_dsl.SpanMultiTermQuery',
	'_types.query_dsl.SpanNearQuery',
	'_types.query_dsl.SpanNotQuery',
	'_types.query_dsl.SpanOrQuery',
	'_types.query_dsl.SpanQuery',
	'_types.query_dsl.SpanWithinQuery',
	'_types.query_dsl.TermsSetQuery',
	'ingest._types.AppendProcessor',
	'ingest._types.AttachmentProcessor',
	'ingest._types.BytesProcessor',
	'ingest._types.CefProcessor',
	'ingest._types.CircleProcessor',
	'ingest._types.CommunityIDProcessor',
	'ingest._types.ConvertProcessor',
	'ingest._types.CsvProcessor',
	'ingest._types.DateIndexNameProcessor',
	'ingest._types.DateProcessor',
	'ingest._types.DissectProcessor',
	'ingest._types.DotExpanderProcessor',
	'ingest._types.DropProcessor',
	'ingest._types.EnrichProcessor',
	'ingest._types.FailProcessor',
	'ingest._types.FingerprintProcessor',
	'ingest._types.ForeachProcessor',
	'ingest._types.GeoGridProcessor',
	'ingest._types.GeoIpProcessor',
	'ingest._types.GrokProcessor',
	'ingest._types.GsubProcessor',
	'ingest._types.HtmlStripProcessor',
	'ingest._types.InferenceProcessor',
	'ingest._types.IpLocationProcessor',
	'ingest._types.JoinProcessor',
	'ingest._types.JsonProcessor',
	'ingest._types.KeyValueProcessor',
	'ingest._types.LowercaseProcessor',
	'ingest._types.NetworkDirectionProcessor',
	'ingest._types.NormalizeForStreamProcessor',
	'ingest._types.PipelineProcessor',
	'ingest._types.ProcessorBase',
	'ingest._types.ProcessorContainer',
	'ingest._types.RecoverFailureDocumentProcessor',
	'ingest._types.RedactProcessor',
	'ingest._types.RegisteredDomainProcessor',
	'ingest._types.RemoveProcessor',
	'ingest._types.RenameProcessor',
	'ingest._types.RerouteProcessor',
	'ingest._types.ScriptProcessor',
	'ingest._types.SetProcessor',
	'ingest._types.SetSecurityUserProcessor',
	'ingest._types.SortProcessor',
	'ingest._types.SplitProcessor',
	'ingest._types.TerminateProcessor',
	'ingest._types.TrimProcessor',
	'ingest._types.UppercaseProcessor',
	'ingest._types.UriPartsProcessor',
	'ingest._types.UrlDecodeProcessor',
	'ingest._types.UserAgentProcessor',
]);

function schemaFromOpenApi(
	value: unknown,
	mode: SchemaMode,
	cache: Map<string, z.ZodType>,
): z.ZodType {
	const strict = mode === 'request';
	if (!isRecord(value) || Object.keys(value).length === 0) {
		// `unknown` is necessary because the spec leaves this JSON value untyped.
		return z.unknown();
	}

	const reference = value.$ref;
	if (typeof reference === 'string') {
		const cacheKey = `${mode}:${reference}`;
		let schema = cache.get(cacheKey);
		if (!schema) {
			let target: z.ZodType | undefined;
			const resolveTarget = () =>
				(target ??= schemaFromOpenApi(
					elasticsearchDefinitions[reference],
					mode,
					cache,
				));
			// These clusters each contain dozens of mutually recursive types. Keep
			// full validation while giving the docs renderer a bounded schema.
			schema = compactTypes.has(reference)
				? z.unknown().superRefine((value, context) => {
						const parsed = resolveTarget().safeParse(value);
						if (!parsed.success) {
							for (const issue of parsed.error.issues)
								context.addIssue({ ...issue });
						}
					})
				: z.lazy(resolveTarget);
			cache.set(cacheKey, schema);
		}
		return value.nullable === true ? schema.nullable() : schema;
	}

	let nullable = value.nullable === true;
	let type = value.type;
	if (Array.isArray(type)) {
		// OpenAPI 3.1 writes a nullable field as type: [X, "null"].
		nullable = nullable || type.includes('null');
		const rest = type.filter((entry) => entry !== 'null');
		if (rest.length > 1) {
			// A field typed `["string", "integer"]`: one member per type, each
			// with the field's own limits (a pattern, a range).
			const schema = unionOf(
				rest.map((entry) =>
					schemaFromOpenApi(
						{ ...value, type: entry, nullable: false, description: undefined },
						mode,
						cache,
					),
				),
			);
			return withDescription(nullable ? schema.nullable() : schema, value);
		}
		type = rest[0];
	}

	for (const key of ['oneOf', 'anyOf'] as const) {
		const list = value[key];
		if (!Array.isArray(list)) continue;
		const members = list.filter((member) => !isNullSchema(member));
		if (members.length > 0 && members.every(isConstraintOnly)) break;
		const schema = unionOf(
			members.map((member) => schemaFromOpenApi(member, mode, cache)),
		);
		const isNullable = nullable || members.length !== list.length;
		return withDescription(isNullable ? schema.nullable() : schema, value);
	}

	if (Array.isArray(value.allOf) && value.allOf.length > 0) {
		const parts = value.allOf.map((member) =>
			schemaFromOpenApi(member, mode, cache),
		);
		if (isRecord(value.properties)) {
			parts.push(
				schemaFromOpenApi(
					{
						type: 'object',
						properties: value.properties,
						required: value.required,
					},
					mode,
					cache,
				),
			);
		}
		const schema = parts.reduce((left, right) => z.intersection(left, right));
		return withDescription(nullable ? schema.nullable() : schema, value);
	}

	let schema: z.ZodType;
	if (value.format === 'binary') {
		schema = strict ? ElasticsearchFileInputSchema : z.string();
	} else if ('const' in value) {
		schema = strict
			? z.literal(value.const as string | number | boolean)
			: openScalarSchema(type, [value.const]);
	} else if (Array.isArray(value.enum)) {
		if (value.enum.includes(null)) nullable = true;
		const members = value.enum.filter((member) => member !== null);
		schema = strict ? enumSchema(members) : openScalarSchema(type, members);
	} else if (type === 'string') {
		let stringSchema = z.string();
		// JSON Schema counts characters (code points), not UTF-16 units: an emoji is one.
		const minLength = value.minLength;
		const maxLength = value.maxLength;
		if (strict && typeof minLength === 'number') {
			stringSchema = stringSchema.refine(
				(text) => [...text].length >= minLength,
				{
					message: `Too short: expected at least ${minLength} characters`,
				},
			);
		}
		if (strict && typeof maxLength === 'number') {
			stringSchema = stringSchema.refine(
				(text) => [...text].length <= maxLength,
				{
					message: `Too long: expected at most ${maxLength} characters`,
				},
			);
		}
		const pattern = strict ? patternOf(value.pattern) : undefined;
		if (pattern) stringSchema = stringSchema.regex(pattern);
		schema = stringSchema;
		// The string member of a `["integer", "string"]` field (a page size) carries
		// the field's range too: a digit string gets the same bounds as the number.
		if (strict && hasNumericBounds(value)) {
			schema = stringSchema.refine(
				(text) =>
					!NUMERIC_STRING.test(text) || withinBounds(Number(text), value),
				{ message: 'Number out of range' },
			);
		}
	} else if (type === 'integer' || type === 'number') {
		let numberSchema = z.number();
		// A cursor or count that comes back fractional would be refused when sent back.
		if (type === 'integer') numberSchema = numberSchema.int();
		// OpenAPI 3.0 writes an exclusive bound as `exclusiveMinimum: true` next to
		// `minimum`; 3.1 writes the bound itself as `exclusiveMinimum: 0`. The spec
		// uses both.
		if (strict && typeof value.minimum === 'number') {
			numberSchema =
				value.exclusiveMinimum === true
					? numberSchema.gt(value.minimum)
					: numberSchema.min(value.minimum);
		}
		if (strict && typeof value.exclusiveMinimum === 'number') {
			numberSchema = numberSchema.gt(value.exclusiveMinimum);
		}
		if (strict && typeof value.maximum === 'number') {
			numberSchema =
				value.exclusiveMaximum === true
					? numberSchema.lt(value.maximum)
					: numberSchema.max(value.maximum);
		}
		if (strict && typeof value.exclusiveMaximum === 'number') {
			numberSchema = numberSchema.lt(value.exclusiveMaximum);
		}
		schema = numberSchema;
	} else if (type === 'boolean') {
		schema = z.boolean();
	} else if (type === 'null') {
		schema = z.null();
	} else if (type === 'array') {
		let arraySchema = z.array(schemaFromOpenApi(value.items, mode, cache));
		if (strict && typeof value.minItems === 'number') {
			arraySchema = arraySchema.min(value.minItems);
		}
		if (strict && typeof value.maxItems === 'number') {
			arraySchema = arraySchema.max(value.maxItems);
		}
		schema = arraySchema;
	} else if (
		type === 'object' ||
		isRecord(value.properties) ||
		isRecord(value.additionalProperties)
	) {
		const properties = isRecord(value.properties) ? value.properties : {};
		const required = Array.isArray(value.required)
			? value.required.filter(
					// `unknown` is necessary because JSON Schema required entries are parsed from provider JSON.
					(name: unknown): name is string => typeof name === 'string',
				)
			: [];
		if (
			Object.keys(properties).length === 0 &&
			isRecord(value.additionalProperties)
		) {
			// A map (metadata by key): check the values, keep any key.
			schema = z.record(
				z.string(),
				schemaFromOpenApi(value.additionalProperties, mode, cache),
			);
		} else {
			const shape: Record<string, z.ZodType> = {};
			for (const [name, property] of Object.entries(properties)) {
				// Server-set fields (an id, a sync status) are never part of a request.
				if (strict && isRecord(property) && property.readOnly === true)
					continue;
				const propertySchema = schemaFromOpenApi(property, mode, cache);
				shape[name] =
					strict && required.includes(name)
						? propertySchema
						: strict
							? propertySchema.optional()
							: propertySchema.nullish();
			}
			// Unknown keys are kept (see SchemaMode), except in a request object the
			// spec closes with `additionalProperties: false`.
			let objectSchema =
				strict && value.additionalProperties === false
					? z.object(shape).strict()
					: z.object(shape).passthrough();
			// `anyOf: [{required: [a]}, {required: [b]}]` on a request: at least one
			// of those fields must be set.
			const alternatives = strict ? requiredAlternatives(value.anyOf) : [];
			if (alternatives.length > 0) {
				objectSchema = objectSchema.superRefine((input, ctx) => {
					const given = input as Record<string, unknown>;
					const met = alternatives.some((names) =>
						names.every((name) => given[name] !== undefined),
					);
					if (!met) {
						ctx.addIssue({
							code: 'custom',
							message: `Elasticsearch needs at least one of: ${alternatives
								.map((names) => names.join(' + '))
								.join(', ')}`,
						});
					}
				});
			}
			schema = objectSchema;
		}
	} else {
		// `unknown` is necessary because the spec leaves this JSON value untyped.
		schema = z.unknown();
	}
	return withDescription(nullable ? schema.nullable() : schema, value);
}

/** What a route that answers with text (Markdown, plain text) returns. */
export const ElasticsearchTextResponseSchema = z
	.object({
		text: z.string().describe('The response body as text.'),
		contentType: z
			.string()
			.nullable()
			.describe('The content type Elasticsearch answered with.'),
	})
	.strict();

/** What a call that answers 2xx with no body returns. */
export const ElasticsearchEmptyResponseSchema = z
	.object({
		success: z
			.literal(true)
			.describe('Elasticsearch accepted the call; it answered with no body.'),
	})
	.strict();

// Built on first use, one operation at a time: converting every operation at
// import would build every response model for an instance that may call two.
const definitionCache = new Map<string, z.ZodType>();
// `unknown` is necessary because each cached request schema has its own fields.
const inputSchemaCache = new Map<string, z.ZodType<Record<string, unknown>>>();
const outputSchemaCache = new Map<string, z.ZodType>();
const operationsById = new Map(
	elasticsearchOperations.map((operation) => [operation.id, operation]),
);

export function elasticsearchOperationFor(
	id: string,
): ElasticsearchOperationDefinition {
	const operation = operationsById.get(id);
	if (!operation) throw new Error('Elasticsearch operation is unavailable');
	return operation;
}

function buildInputSchema(
	operation: ElasticsearchOperationDefinition,
): z.ZodType {
	const schema = schemaFromOpenApi(operation.input, 'request', new Map());
	// With no body every field is a path, query or header parameter, so an
	// unknown key can only be a mistake (it would be dropped silently).
	return operation.request === 'none' && schema instanceof z.ZodObject
		? schema.strict()
		: schema;
}

// `unknown` is necessary because each operation's input has its own fields.
export function getElasticsearchInputSchema(
	id: string,
): z.ZodType<Record<string, unknown>> {
	let schema = inputSchemaCache.get(id);
	if (!schema) {
		schema = buildInputSchema(elasticsearchOperationFor(id)) as z.ZodType<
			// `unknown` because each cached request schema has its own fields.
			Record<string, unknown>
		>;
		inputSchemaCache.set(id, schema);
	}
	return schema;
}

function buildOutputSchema(
	operation: ElasticsearchOperationDefinition,
): z.ZodType {
	if (operation.response === 'empty') return ElasticsearchEmptyResponseSchema;
	if (operation.response === 'file') return FileOutputSchema;
	// The top-level response stays non-null: a null or empty body is malformed,
	// unless the spec documents a bodiless 2xx for the route (`emptyOk`).
	if (operation.response === 'text') return ElasticsearchTextResponseSchema;
	const schema = schemaFromOpenApi(
		operation.output,
		'response',
		definitionCache,
	);
	const paging = operation.headerCursor;
	if (paging) {
		return z.object({
			[paging.items]: schema.describe('This page of results.'),
			nextCursor: z
				.string()
				.nullable()
				.describe(
					`Pass as ${paging.input} to read the next page; null on the last page.`,
				),
		});
	}
	return operation.emptyOk
		? z.union([schema, ElasticsearchEmptyResponseSchema])
		: schema;
}

export function getElasticsearchOutputSchema(id: string): z.ZodType {
	let schema = outputSchemaCache.get(id);
	if (!schema) {
		schema = buildOutputSchema(elasticsearchOperationFor(id));
		outputSchemaCache.set(id, schema);
	}
	return schema;
}

/** `input` and `output` are getters, so a schema is built only when something reads it. */
export function elasticsearchSchemaEntry(id: string): {
	readonly input: z.ZodType;
	readonly output: z.ZodType;
} {
	return {
		get input() {
			return getElasticsearchInputSchema(id);
		},
		get output() {
			return getElasticsearchOutputSchema(id);
		},
	};
}

function lazyRecord(
	build: (id: string) => z.ZodType,
): Readonly<Record<string, z.ZodType>> {
	const record: Record<string, z.ZodType> = {};
	for (const { id } of elasticsearchOperations) {
		Object.defineProperty(record, id, {
			enumerable: true,
			get: () => build(id),
		});
	}
	return record;
}

/** Every operation's schemas by id. Reading a key builds that schema (then cached). */
export const elasticsearchInputSchemas = lazyRecord(
	getElasticsearchInputSchema,
);
export const elasticsearchOutputSchemas = lazyRecord(
	getElasticsearchOutputSchema,
);

/**
 * - `path`, `query`, `header`: the named parameter.
 * - `body`: one field of the JSON body (the default).
 * - `rawBody`: the whole body (a JSON array or a file the route takes as-is).
 */
export type ElasticsearchFieldLocation =
	| 'path'
	| 'query'
	| 'header'
	| 'body'
	| 'rawBody';

export type ElasticsearchInputField = {
	name: string;
	in: ElasticsearchFieldLocation;
	/** The name on the wire when the input renames it (a body field that clashes with a path id). */
	wire: string;
	/** The HTTP header a header field is sent as. */
	header?: string;
	/** A query list sent as one joined value (`include=chunks,memories`). */
	join?: string;
	/** A path value that may hold slashes (a file path): each segment is encoded on its own. */
	slashes?: boolean;
	/** A route segment the vendor marks optional: left out of the route when the value is not given. */
	optionalSegment?: boolean;
};

const fieldCache = new Map<string, readonly ElasticsearchInputField[]>();

/** Where each named input goes. Body fields are whatever is left over. */
export function elasticsearchInputFields(
	id: string,
): readonly ElasticsearchInputField[] {
	let fields = fieldCache.get(id);
	if (fields) return fields;
	const operation = elasticsearchOperationFor(id);
	const properties = isRecord(operation.input.properties)
		? operation.input.properties
		: {};
	fields = Object.entries(properties).map(([name, property]) => {
		const record = isRecord(property) ? property : {};
		const location =
			typeof record['x-corsair-in'] === 'string'
				? (record['x-corsair-in'] as ElasticsearchFieldLocation)
				: 'body';
		return {
			name,
			in: location,
			wire:
				typeof record['x-corsair-name'] === 'string'
					? record['x-corsair-name']
					: name,
			...(typeof record['x-corsair-header'] === 'string'
				? { header: record['x-corsair-header'] }
				: {}),
			...(typeof record['x-corsair-join'] === 'string'
				? { join: record['x-corsair-join'] }
				: {}),
			...(record['x-corsair-slashes'] === true ? { slashes: true } : {}),
			...(record['x-corsair-optional-segment'] === true
				? { optionalSegment: true }
				: {}),
		};
	});
	fieldCache.set(id, fields);
	return fields;
}

/**
 * The keys a caller chose inside map-shaped fields (metadata, filters by
 * key): customer data the transport can't tell from field names, so the
 * client scrubs them from error bodies too. Declared field names are not
 * collected.
 */
// `unknown` because the walk pairs a validated value with its raw JSON Schema.
export function customerMapKeys(
	schema: unknown,
	value: unknown,
	depth = 0,
): string[] {
	if (depth > 10 || value === null || typeof value !== 'object') return [];
	const options = alternatives(schema);
	if (Array.isArray(value)) {
		const items = options.find((option) => option.items !== undefined)?.items;
		return value.flatMap((item) => customerMapKeys(items, item, depth + 1));
	}
	const keys: string[] = [];
	for (const [key, inner] of Object.entries(value)) {
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		if (declared && isRecord(declared.properties)) {
			keys.push(...customerMapKeys(declared.properties[key], inner, depth + 1));
			continue;
		}
		keys.push(key);
		const map = options.find((option) =>
			isRecord(option.additionalProperties),
		)?.additionalProperties;
		keys.push(...customerMapKeys(map, inner, depth + 1));
	}
	return keys;
}

/** Shown in place of a map key (a metadata key, a header name) in an issue path. */
export const MASKED_KEY = '<key>';

/** The schemas a value may match: the schema itself, or each union member. */
// `unknown` is necessary because the walk covers raw JSON Schema documents.
function alternatives(value: unknown, depth = 0): OpenApiDocument[] {
	const schema = resolve(value);
	if (!isRecord(schema) || depth > 10) return [];
	const members = [
		...(Array.isArray(schema.anyOf) ? schema.anyOf : []),
		...(Array.isArray(schema.oneOf) ? schema.oneOf : []),
		...(Array.isArray(schema.allOf) ? schema.allOf : []),
	];
	return members.length > 0
		? [schema, ...members.flatMap((member) => alternatives(member, depth + 1))]
		: [schema];
}

/**
 * A zod issue path with every map key masked: `<field>.<key>` rather than
 * the key the caller sent. Field names the spec declares and list
 * indexes stay, so the message still says which field is wrong.
 */
export function maskedIssuePath(
	id: string,
	path: readonly PropertyKey[],
	mode: 'input' | 'output',
): string {
	const operation = elasticsearchOperationFor(id);
	// `unknown` is necessary because the walk covers raw JSON Schema documents.
	let current: unknown = mode === 'input' ? operation.input : operation.output;
	const parts: string[] = [];
	let rest = path;
	// A header-paged output wraps the documented list in `{ <items>, nextCursor }`.
	const paging = mode === 'output' ? operation.headerCursor : undefined;
	if (paging && (path[0] === paging.items || path[0] === 'nextCursor')) {
		parts.push(String(path[0]));
		if (path[0] === 'nextCursor') return parts.join('.');
		rest = path.slice(1);
	}
	for (const segment of rest) {
		const options = alternatives(current);
		if (typeof segment === 'number') {
			parts.push(String(segment));
			current = options.find((option) => option.items !== undefined)?.items;
			continue;
		}
		const key = String(segment);
		const declared = options.find(
			(option) => isRecord(option.properties) && key in option.properties,
		);
		if (declared && isRecord(declared.properties)) {
			parts.push(key);
			current = declared.properties[key];
			continue;
		}
		parts.push(MASKED_KEY);
		current = options.find((option) =>
			isRecord(option.additionalProperties),
		)?.additionalProperties;
	}
	return parts.join('.');
}

export type { ElasticsearchOpenApiSchema, ElasticsearchOperationDefinition };

function hasNumericBounds(value: OpenApiDocument): boolean {
	return (
		typeof value.minimum === 'number' ||
		typeof value.maximum === 'number' ||
		typeof value.exclusiveMinimum === 'number' ||
		typeof value.exclusiveMaximum === 'number'
	);
}

/** The same bounds the number branch of schemaFromOpenApi applies. */
function withinBounds(number: number, value: OpenApiDocument): boolean {
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum } = value;
	if (typeof minimum === 'number') {
		if (exclusiveMinimum === true ? number <= minimum : number < minimum)
			return false;
	}
	if (typeof exclusiveMinimum === 'number' && number <= exclusiveMinimum)
		return false;
	if (typeof maximum === 'number') {
		if (exclusiveMaximum === true ? number >= maximum : number > maximum)
			return false;
	}
	if (typeof exclusiveMaximum === 'number' && number >= exclusiveMaximum)
		return false;
	return true;
}
