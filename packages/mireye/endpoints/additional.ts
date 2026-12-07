import type { ApiRequestOptions } from 'corsair/http';
import { z } from 'zod';
import type { MireyeContext } from '..';
import { requestMireye } from '../client';
import { FetchOutputSchema } from './types';

const pathSegment = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);

function operation<Input extends z.ZodType, Output>(
	input: Input,
	output: z.ZodType<Output>,
	request: (args: z.output<Input>) => ApiRequestOptions,
	timeout?: number,
) {
	return {
		input,
		output,
		execute: (ctx: MireyeContext, args: z.input<Input>) =>
			requestMireye(ctx.key, request(input.parse(args)), output, timeout),
	};
}

const outputEndpointPricing = z.looseObject({
	currency: z.string().nullish(),
	unit: z.string().nullish(),
	price_usd: z.string().nullish(),
	plan_prices_usd: z.record(z.string(), z.string()),
	charged_when: z.string().nullish(),
});
const outputEnrichDiscoveryPreset = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	fields: z.array(z.string()),
});
const outputEnrichDiscoveryField = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	unit: z.string().nullish(),
	description: z.string().nullish(),
	interpretation_hints: z.string().nullish(),
	null_meaning: z.string().nullish(),
	nullable: z.boolean().nullish(),
	source: z.string().nullish(),
	label: z.string().nullish(),
	priority: z.number().int().nullish(),
	source_short_name: z.string().nullish(),
	presets: z.array(z.string()),
});
const outputEnrichFieldsResponse = z.looseObject({
	version: z.string().nullish(),
	pricing: outputEndpointPricing,
	presets: z.array(outputEnrichDiscoveryPreset),
	fields: z.array(outputEnrichDiscoveryField),
});
const outputSearchDiscoveryField = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	unit: z.string().nullish(),
	description: z.string().nullish(),
	interpretation_hints: z.string().nullish(),
	null_meaning: z.string().nullish(),
	nullable: z.boolean().nullish(),
	source: z.string().nullish(),
	label: z.string().nullish(),
	priority: z.number().int().nullish(),
	source_short_name: z.string().nullish(),
	filter_ops: z.array(z.string()),
	returnable: z.boolean().nullish(),
});
const outputSearchFieldsResponse = z.looseObject({
	version: z.string().nullish(),
	pricing: outputEndpointPricing,
	fields: z.array(outputSearchDiscoveryField),
});
const inputEnrichRequest = z.strictObject({
	lat: z.union([z.number(), z.null()]).optional(),
	lng: z.union([z.number(), z.null()]).optional(),
	address: z.union([z.string().min(1).max(256), z.null()]).optional(),
	max_cost_usd: z
		.union([
			z.string().regex(new RegExp('^(?:0|[1-9][0-9]*)(?:\\.[0-9]{1,6})?$')),
			z.null(),
		])
		.optional(),
	fields: z.union([z.array(z.string()).min(1), z.null()]).optional(),
	preset: z
		.union([
			z
				.array(
					z.enum([
						'parcel',
						'zoning',
						'buildings',
						'valuation',
						'legal',
						'power',
						'access',
						'water',
						'terrain',
						'environment',
						'climate',
						'hazards',
						'market',
						'constraints',
					]),
				)
				.min(1),
			z.null(),
		])
		.optional(),
	permits: z.union([z.looseObject({}), z.null()]).optional(),
	permits_limit: z.union([z.number().int(), z.null()]).optional(),
});
const outputPaidBilling = z.looseObject({
	operation_id: z.string().nullish(),
	currency: z.string().nullish(),
	charged_usd: z.string().nullish(),
	pricing_version: z.string().nullish(),
	replayed: z.boolean().nullish(),
});
const outputResolvedLocation = z.looseObject({
	lat: z.number().nullish(),
	lng: z.number().nullish(),
	source: z.string().nullish(),
});
const outputGeocodeDetails = z.looseObject({
	accuracy: z.number().nullish(),
	accuracy_type: z.string().nullish(),
	match_type: z.string().nullish(),
	normalized_address: z.string().nullish(),
	provider: z.string().nullish(),
	source: z.string().nullish(),
	parcel_grade: z.boolean().nullish(),
	precision_note: z.string().nullish(),
});
const outputPublicAnalysisPoint = z.looseObject({
	lat: z.number().nullish(),
	lng: z.number().nullish(),
	method: z.string().nullish(),
	source: z.string().nullish(),
});
const outputPublicParcelCandidate = z.looseObject({
	parcelnumb: z.string().nullish(),
	address: z.string().nullish(),
	source: z.string().nullish(),
	match_type: z.string().nullish(),
	match_distance_m: z.number().nullish(),
});
const outputPublicParcelMatch = z.looseObject({
	status: z.string().nullish(),
	parcel: z.union([outputPublicParcelCandidate, z.null()]).optional(),
	candidates: z.array(outputPublicParcelCandidate).optional(),
	reason: z.string().nullish(),
});
const outputConfidence = z.string().nullish();
const outputEnrichPublicField = z.looseObject({
	value: z.json(),
	source: z.string().nullish(),
	confidence: outputConfidence,
	interpretation_hints: z.string().nullish(),
	unit: z.string().nullish(),
	flags: z.union([z.array(z.string()), z.null()]).optional(),
});
const outputEnrichPublicResponse = z.looseObject({
	lat: z.number().nullish(),
	lng: z.number().nullish(),
	billing: z.union([outputPaidBilling, z.null()]).optional(),
	resolved_location: outputResolvedLocation,
	geocode: z.union([outputGeocodeDetails, z.null()]).optional(),
	analysis_point: z.union([outputPublicAnalysisPoint, z.null()]).optional(),
	parcel_match: outputPublicParcelMatch,
	fields: z.record(z.string(), outputEnrichPublicField),
	permit_fields_unavailable: z
		.union([z.array(z.looseObject({})), z.null()])
		.optional(),
	permits: z.union([z.looseObject({}), z.null()]).optional(),
});
const inputSearchFilter = z.strictObject({
	field: z.string().min(1).regex(new RegExp('^[a-z][a-z0-9_]*$')),
	op: z.enum([
		'eq',
		'ne',
		'lt',
		'lte',
		'gt',
		'gte',
		'in',
		'between',
		'intersects',
		'within',
		'match',
	]),
	value: z.json(),
});
const inputSearchRequest = z.strictObject({
	max_cost_usd: z
		.union([
			z.string().regex(new RegExp('^(?:0|[1-9][0-9]*)(?:\\.[0-9]{1,6})?$')),
			z.null(),
		])
		.optional(),
	filters: z.array(inputSearchFilter).min(1),
	limit: z.number().int().min(1.0).optional(),
	cursor: z.union([z.string().min(1).max(2048), z.null()]).optional(),
	fields: z
		.array(z.string().min(1).regex(new RegExp('^[a-z][a-z0-9_]*$')))
		.optional(),
});
const outputSearchPoint = z.looseObject({
	lat: z.number().nullish(),
	lng: z.number().nullish(),
	method: z.string().nullish(),
});
const outputSearchMatch = z.looseObject({
	parcelnumb: z.string().nullish(),
	address: z.string().nullish(),
	state2: z.string().nullish(),
	county: z.string().nullish(),
	scity: z.string().nullish(),
	szip5: z.string().nullish(),
	source: z.string().nullish(),
	pvd_gisacre: z.number().nullish(),
	analysis_point: outputSearchPoint,
	fields: z.record(z.string(), z.json()),
});
const outputSearchRemark = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
	path: z.string().optional(),
	hint: z.string().optional(),
	candidates: z.number().int().optional(),
	matches: z.number().int().optional(),
});
const outputSearchResponse = z.looseObject({
	billing: z.union([outputPaidBilling, z.null()]).optional(),
	matches: z.array(outputSearchMatch),
	next_cursor: z.string().nullish(),
	remarks: z.array(outputSearchRemark),
	request_id: z.string().nullish(),
});
const inputBatchFetchLocation = z.looseObject({
	lat: z.union([z.number(), z.null()]).optional(),
	lng: z.union([z.number(), z.null()]).optional(),
	address: z.union([z.string().min(1).max(256), z.null()]).optional(),
});
const inputBatchFetchRequest = z.looseObject({
	fields: z.union([z.array(z.string()), z.null()]).optional(),
	preset: z
		.union([
			z.enum([
				'terrain',
				'flood_risk',
				'wildfire_underwrite',
				'land_cover',
				'site_selection',
				'building_lookup',
				'points_of_interest',
				'utilities',
				'boundaries',
				'solar_siting',
				'wind_siting',
				'storage_siting',
				'data_center_siting',
				'grid_interconnect',
				'natural_hazard',
			]),
			z.null(),
		])
		.optional(),
	locations: z.array(inputBatchFetchLocation).min(1).max(25),
});
const inputDistanceOp = z
	.strictObject({
		op: z.literal('distance'),
		origins: z.array(z.string()).min(1).max(500),
		destinations: z.array(z.string()).min(1).max(500),
		mode: z.enum(['driving', 'straightline']).optional(),
		units: z.enum(['miles', 'km']).optional(),
		max_cost_usd: z
			.union([
				z.string().regex(new RegExp('^(?:0|[1-9][0-9]*)(?:\\.[0-9]{1,6})?$')),
				z.null(),
			])
			.optional(),
	})
	.refine(
		(op) => op.origins.length * op.destinations.length <= 10_000,
		'origins x destinations may not exceed 10,000 pairs.',
	);
const inputNearestOp = z.strictObject({
	op: z.literal('nearest'),
	origin: z.string(),
	set: z.string(),
	n: z.number().int().min(1.0).max(25.0).optional(),
	filters: z
		.union([
			z.record(
				z.string(),
				z.union([z.number(), z.string(), z.array(z.string())]),
			),
			z.null(),
		])
		.optional(),
	mode: z.enum(['driving', 'straightline']).optional(),
	max_cost_usd: z
		.union([
			z.string().regex(new RegExp('^(?:0|[1-9][0-9]*)(?:\\.[0-9]{1,6})?$')),
			z.null(),
		])
		.optional(),
	radius_m: z.union([z.number().min(1.0).max(50000.0), z.null()]).optional(),
	return: z.enum(['candidates', 'count']).optional(),
});
const inputScreenOp = z.strictObject({
	op: z.literal('screen'),
	origins: z.array(z.string()).min(1).max(500),
	anchors: z.array(z.string()).min(1).max(10),
	max_minutes: z.number().int().min(1.0).max(300.0),
	min_minutes: z.union([z.number().int(), z.null()]).optional(),
	max_cost_usd: z
		.union([
			z.string().regex(new RegExp('^(?:0|[1-9][0-9]*)(?:\\.[0-9]{1,6})?$')),
			z.null(),
		])
		.optional(),
});
const inputLaborShedOp = z.strictObject({
	op: z.literal('labor_shed'),
	origin: z.string(),
	minutes: z.number().int().min(5.0).max(90.0),
	max_cost_usd: z
		.union([
			z.string().regex(new RegExp('^(?:0|[1-9][0-9]*)(?:\\.[0-9]{1,6})?$')),
			z.null(),
		])
		.optional(),
	estimate: z.boolean().optional(),
	include: z.array(z.literal('demographics')).max(1).optional(),
});
const inputPermitParcelSelector = z.strictObject({
	address: z.union([z.string().min(1).max(256), z.null()]).optional(),
	lat: z.union([z.number().min(-90).max(90), z.null()]).optional(),
	lng: z.union([z.number().min(-180).max(180), z.null()]).optional(),
	parcel_id: z.union([z.string().min(1).max(80), z.null()]).optional(),
});
const inputPermitWhere = z.strictObject({
	county: z
		.union([z.string().min(1), z.null()])
		.optional()
		.describe('County name, with state. Mireye resolves it to county_fips.'),
	authority_id: z.union([z.string().max(60), z.null()]).optional(),
	state: z.union([z.string(), z.null()]).optional(),
	city: z.union([z.string().min(1).max(120), z.null()]).optional(),
	county_fips: z.union([z.string(), z.null()]).optional(),
	lat: z.union([z.number().min(-90).max(90), z.null()]).optional(),
	lng: z.union([z.number().min(-180).max(180), z.null()]).optional(),
	radius_m: z.union([z.number().max(50000.0).gt(0), z.null()]).optional(),
	geojson: z.union([z.looseObject({}), z.null()]).optional(),
	parcel: z.union([inputPermitParcelSelector, z.null()]).optional(),
	zip: z.union([z.string(), z.null()]).optional(),
	parcels: z
		.union([z.array(inputPermitParcelSelector).min(1).max(100), z.null()])
		.optional(),
});
const inputPermitFilters = z.strictObject({
	date_field: z.enum(['filed', 'issued', 'finaled', 'earliest']).optional(),
	date_from: z.union([z.string(), z.null()]).optional(),
	date_to: z.union([z.string(), z.null()]).optional(),
	earliest_from: z.union([z.string(), z.null()]).optional(),
	latest_to: z.union([z.string(), z.null()]).optional(),
	issued_since: z.union([z.string(), z.null()]).optional(),
	updated_since: z.union([z.string(), z.null()]).optional(),
	status: z.union([z.array(z.string()), z.null()]).optional(),
	category: z.union([z.array(z.string()), z.null()]).optional(),
	use_class: z.union([z.array(z.string()), z.null()]).optional(),
	work_tags: z.union([z.array(z.string()), z.null()]).optional(),
	detail_tags: z.union([z.array(z.string()), z.null()]).optional(),
	tags_match: z.enum(['any', 'all']).optional(),
	valuation_min_usd: z.union([z.number().min(0), z.null()]).optional(),
	valuation_max_usd: z.union([z.number().min(0), z.null()]).optional(),
	exclude_flagged_valuation: z.boolean().optional(),
	contractor: z.union([z.string().min(2).max(120), z.null()]).optional(),
	contractor_id: z.union([z.string(), z.null()]).optional(),
	include_undated: z.boolean().optional(),
	include_reissued: z.boolean().optional(),
	min_date_precision: z
		.union([z.enum(['day', 'month', 'year']), z.null()])
		.optional(),
});
const inputPermitSearchRequest = z.strictObject({
	where: inputPermitWhere,
	filters: inputPermitFilters.optional(),
	sort: z
		.enum(['date_desc', 'date_asc', 'valuation_desc', 'distance'])
		.optional(),
	limit: z.number().int().min(0).max(100).optional(),
	cursor: z.union([z.string().max(2000), z.null()]).optional(),
	max_cost_usd: z
		.union([z.string().max(20), z.number().min(0), z.null()])
		.optional()
		.describe('Spending ceiling for this call, such as "0.50".'),
	limit_per_parcel: z
		.union([z.number().int().min(0).max(100), z.null()])
		.optional(),
});
const inputPermitStatsWhere = z.strictObject({
	county: z
		.union([z.string().min(1), z.null()])
		.optional()
		.describe('County name, with state. Mireye resolves it to county_fips.'),
	authority_id: z.union([z.string().max(60), z.null()]).optional(),
	state: z.union([z.string(), z.null()]).optional(),
	city: z.union([z.string().min(1).max(120), z.null()]).optional(),
	county_fips: z.union([z.string(), z.null()]).optional(),
	lat: z.union([z.number().min(-90).max(90), z.null()]).optional(),
	lng: z.union([z.number().min(-180).max(180), z.null()]).optional(),
	radius_m: z.union([z.number().max(50000.0).gt(0), z.null()]).optional(),
	geojson: z.union([z.looseObject({}), z.null()]).optional(),
	parcel: z.union([inputPermitParcelSelector, z.null()]).optional(),
	zip: z.union([z.string(), z.null()]).optional(),
});
const inputPermitStatsRequest = z.strictObject({
	where: inputPermitStatsWhere,
	filters: inputPermitFilters.optional(),
	group_by: z.string(),
	measures: z.array(z.string()).optional(),
	limit: z.number().int().min(0).max(500).optional(),
	max_cost_usd: z
		.union([z.string().max(20), z.number().min(0), z.null()])
		.optional()
		.describe('Spending ceiling for this call, such as "0.50".'),
});
const inputPermitParcelsWhere = z.strictObject({
	county: z
		.union([z.string().min(1), z.null()])
		.optional()
		.describe('County name, with state. Mireye resolves it to county_fips.'),
	state: z.union([z.string(), z.null()]).optional(),
	county_fips: z.union([z.string(), z.null()]).optional(),
	parcels: z.union([z.array(z.string()).min(1).max(100), z.null()]).optional(),
});
const inputPermitParcelsFilters = z.strictObject({
	date_field: z.enum(['filed', 'issued', 'finaled', 'earliest']).optional(),
	date_from: z.union([z.string(), z.null()]).optional(),
	date_to: z.union([z.string(), z.null()]).optional(),
	status: z.union([z.array(z.string()), z.null()]).optional(),
	category: z.union([z.array(z.string()), z.null()]).optional(),
	work_tags: z.union([z.array(z.string()), z.null()]).optional(),
	tags_match: z.enum(['any', 'all']).optional(),
	include_reissued: z.boolean().optional(),
	min_date_precision: z
		.union([z.enum(['day', 'month', 'year']), z.null()])
		.optional(),
});
const inputPermitParcelsWith = z.strictObject({
	work_tags: z.union([z.array(z.string()), z.null()]).optional(),
	category: z.union([z.array(z.string()), z.null()]).optional(),
	since: z.union([z.string(), z.null()]).optional(),
});
const inputPermitParcelsRequest = z.strictObject({
	where: inputPermitParcelsWhere,
	filters: inputPermitParcelsFilters.optional(),
	with: z.union([inputPermitParcelsWith, z.null()]).optional(),
	sort: z.enum(['permit_count_desc', 'latest_date_desc']).optional(),
	limit: z.number().int().min(0).max(500).optional(),
	cursor: z.union([z.string().max(2000), z.null()]).optional(),
	max_cost_usd: z
		.union([z.string().max(20), z.number().min(0), z.null()])
		.optional()
		.describe('Spending ceiling for this call, such as "0.50".'),
});
const inputExampleLocation = z.strictObject({
	address: z.union([z.string().max(500), z.null()]).optional(),
	lat: z.union([z.number(), z.null()]).optional(),
	lng: z.union([z.number(), z.null()]).optional(),
	polygon: z.union([z.looseObject({}), z.null()]).optional(),
	claimed_value: z.union([z.string().max(500), z.null()]).optional(),
	note: z.union([z.string().max(1000), z.null()]).optional(),
});
const inputAreaOfInterest = z.strictObject({
	level: z
		.union([
			z.enum(['city', 'county', 'state', 'region', 'national']),
			z.null(),
		])
		.optional(),
	names: z.array(z.string()).max(50).optional(),
});
const inputExpectedVolume = z.strictObject({
	locations: z.union([z.number().int().min(0.0), z.null()]).optional(),
	geography: z.union([z.string().max(200), z.null()]).optional(),
	cadence: z.union([z.enum(['one_off', 'recurring']), z.null()]).optional(),
});
const inputFreshness = z.strictObject({
	max_staleness: z.union([z.string().max(64), z.null()]).optional(),
	changes_how_often: z.union([z.string().max(500), z.null()]).optional(),
});
const inputConstraints = z.strictObject({
	must_not_be: z.array(z.string()).max(20).optional(),
	already_have: z.array(z.string()).max(20).optional(),
	acceptable_substitutes: z.array(z.string()).max(20).optional(),
});
const inputKnownSource = z.strictObject({
	name: z.union([z.string().max(200), z.null()]).optional(),
	url: z.union([z.string().max(2000), z.null()]).optional(),
	note: z.union([z.string().max(1000), z.null()]).optional(),
	why: z.union([z.string().max(1000), z.null()]).optional(),
});
const inputKnownSources = z.strictObject({
	suggested: z.array(inputKnownSource).max(10).optional(),
	excluded: z.array(inputKnownSource).max(10).optional(),
});
const inputOutputPreference = z.strictObject({
	value_kind: z
		.union([
			z.enum(['boolean', 'category', 'number', 'distance', 'geometry']),
			z.null(),
		])
		.optional(),
	units: z.union([z.string().max(100), z.null()]).optional(),
	buckets_ok: z.union([z.boolean(), z.null()]).optional(),
});
const inputRequestedField = z.strictObject({ ask: z.string().max(1000) });
const inputCallback = z.strictObject({
	webhook_url: z.union([z.string().max(2000), z.null()]).optional(),
	email: z.union([z.string().max(320), z.null()]).optional(),
});
const inputFieldRequestPayload = z.strictObject({
	description: z.string().min(1).max(8000),
	example_locations: z.array(inputExampleLocation).min(1).max(10),
	use_case: z.union([z.string().max(4000), z.null()]).optional(),
	decision_threshold: z.union([z.string().max(2000), z.null()]).optional(),
	area_of_interest: z.union([inputAreaOfInterest, z.null()]).optional(),
	expected_volume: z.union([inputExpectedVolume, z.null()]).optional(),
	freshness: z.union([inputFreshness, z.null()]).optional(),
	constraints: z.union([inputConstraints, z.null()]).optional(),
	known_sources: z.union([inputKnownSources, z.null()]).optional(),
	deadline: z.union([z.string().max(64), z.null()]).optional(),
	output_preference: z.union([inputOutputPreference, z.null()]).optional(),
	requested_fields: z.array(inputRequestedField).max(20).optional(),
	idempotency_key: z.union([z.string().max(255), z.null()]).optional(),
	callback: z.union([inputCallback, z.null()]).optional(),
	context_blob: z.union([z.string(), z.null()]).optional(),
});
const inputRunSubmitRequest = z.looseObject({
	kind: z.literal('fetch_batch'),
	request: inputBatchFetchRequest,
});

const fieldsListEnrich = operation(
	z.object({}),
	outputEnrichFieldsResponse,
	() => ({ method: 'GET', url: '/v1/enrich/fields' }),
);
const fieldsListSearch = operation(
	z.object({}),
	outputSearchFieldsResponse,
	() => ({ method: 'GET', url: '/v1/search/fields' }),
);
const locationsEnrich = operation(
	z.object({
		body: inputEnrichRequest,
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
	}),
	outputEnrichPublicResponse,
	(args) => ({
		method: 'POST',
		url: '/v1/enrich',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
	210000,
);
const parcelsSearch = operation(
	z.object({
		body: inputSearchRequest,
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
	}),
	outputSearchResponse,
	(args) => ({
		method: 'POST',
		url: '/v1/search',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
	630000,
);
const locationsFetchBatch = operation(
	z.object({
		body: inputBatchFetchRequest,
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
	}),
	z.looseObject({
		fetched_at: z.string().nullish(),
		results: z.array(
			z.discriminatedUnion('ok', [
				FetchOutputSchema.extend({
					index: z.number().int().nullish(),
					ok: z.literal(true),
				}),
				z.looseObject({
					index: z.number().int().nullish(),
					ok: z.literal(false),
					error: z.json(),
				}),
			]),
		),
		replayed: z.boolean().optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/v1/fetch/batch',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
	120000,
);
const locationsProximity = operation(
	z.object({
		body: z.union([
			inputDistanceOp,
			inputNearestOp,
			inputScreenOp,
			inputLaborShedOp,
		]),
		idempotencyKey: z
			.string()
			.optional()
			.describe(
				'Stable key for this paid request; a retry with the same key is not charged again.',
			),
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/v1/proximity',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const permitsVocabulary = operation(z.object({}), z.json(), () => ({
	method: 'GET',
	url: '/v1/permits/vocabulary',
}));
const permitsCoverage = operation(
	z.object({
		state: z.string(),
		countyFips: z.union([z.string(), z.null()]).optional(),
		authorityId: z.union([z.string().max(60), z.null()]).optional(),
		status: z.union([z.string(), z.null()]).optional(),
	}),
	z.json(),
	(args) => ({
		method: 'GET',
		url: '/v1/permits/coverage',
		query: {
			state: args.state,
			county_fips: args.countyFips,
			authority_id: args.authorityId,
			status: args.status,
		},
	}),
);
const permitsLookup = operation(
	z.object({
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
		id: z.array(z.string()).min(1).max(50),
		maxCostUsd: z.union([z.string().max(20), z.null()]).optional(),
	}),
	z.looseObject({
		permits: z.array(z.looseObject({})).nullish(),
		total: z.number().nullish(),
		next_cursor: z.string().nullish(),
		coverage: z.json().optional(),
		note: z.string().nullish(),
		billing: outputPaidBilling.nullish(),
	}),
	(args) => ({
		method: 'GET',
		url: '/v1/permits',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		query: { id: args.id, max_cost_usd: args.maxCostUsd },
	}),
);
const permitsSearch = operation(
	z.object({
		body: inputPermitSearchRequest,
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
	}),
	z.looseObject({
		permits: z.array(z.looseObject({})).nullish(),
		total: z.number().nullish(),
		next_cursor: z.string().nullish(),
		coverage: z.json().optional(),
		note: z.string().nullish(),
		billing: outputPaidBilling.nullish(),
	}),
	(args) => ({
		method: 'POST',
		url: '/v1/permits/search',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const permitsStats = operation(
	z.object({
		body: inputPermitStatsRequest,
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
	}),
	z.looseObject({
		groups: z.array(z.looseObject({})).nullish(),
		billing: outputPaidBilling.nullish(),
	}),
	(args) => ({
		method: 'POST',
		url: '/v1/permits/stats',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const permitsByParcel = operation(
	z.object({
		body: inputPermitParcelsRequest,
		idempotencyKey: z.union([z.string(), z.null()]).optional(),
	}),
	z.looseObject({
		rows: z
			.array(
				z.looseObject({
					parcel_id: z.string().nullish(),
					permit_address: z.string().nullish(),
					permit_count: z.number().nullish(),
					latest_date: z.string().nullish(),
					open_permits: z.number().nullish(),
					tags: z
						.record(
							z.string(),
							z.looseObject({
								count: z.number().nullish(),
								latest_date: z.string().nullish(),
							}),
						)
						.nullish(),
					coverage: z.string().nullish(),
				}),
			)
			.nullish()
			.describe('One row per parcel.'),
		total_parcels: z.number().nullish(),
		coverage: z.string().nullish(),
		note: z.string().nullish(),
		next_cursor: z.string().nullish(),
		billing: outputPaidBilling.nullish(),
	}),
	(args) => ({
		method: 'POST',
		url: '/v1/permits/parcels',
		headers: { 'Idempotency-Key': args.idempotencyKey },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const fieldRequestsCreate = operation(
	z.object({ body: inputFieldRequestPayload }),
	z.looseObject({}),
	(args) => ({
		method: 'POST',
		url: '/v1/field-requests',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const fieldRequestsGet = operation(
	z.object({ requestId: pathSegment.pipe(z.string()) }),
	z.looseObject({}),
	(args) => ({
		method: 'GET',
		url: '/v1/field-requests/{request_id}',
		path: { request_id: args.requestId },
	}),
);
const operationsGet = operation(
	z.object({ operationId: pathSegment.pipe(z.string()) }),
	z.looseObject({}),
	(args) => ({
		method: 'GET',
		url: '/v1/operations/{operation_id}',
		path: { operation_id: args.operationId },
	}),
);
const runsSubmit = operation(
	z.object({ body: inputRunSubmitRequest }),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/v1/runs',
		body: args.body,
		mediaType: 'application/json',
	}),
);
const runsGet = operation(
	z.object({ runId: pathSegment.pipe(z.string()) }),
	z.json(),
	(args) => ({
		method: 'GET',
		url: '/v1/runs/{run_id}',
		path: { run_id: args.runId },
	}),
);

const runsDownloadArtifact = operation(
	z.object({
		runId: pathSegment.pipe(z.string()),
		format: z
			.enum(['csv', 'geojson'])
			.describe(
				'csv: one row per location. geojson: a FeatureCollection with one Point per location.',
			),
	}),
	z.union([z.string(), z.json()]),
	(args) => ({
		method: 'GET',
		url: '/v1/runs/{run_id}/artifacts/{fmt}',
		path: { run_id: args.runId, fmt: args.format },
	}),
);

const metaPlans = operation(z.object({}), z.looseObject({}), () => ({
	method: 'GET',
	url: '/v1/meta/plans',
}));

const accountGet = operation(
	z.object({}),
	z.looseObject({ user: z.looseObject({}).nullish() }),
	() => ({ method: 'GET', url: '/v1/users/me' }),
);
const cursorPage = {
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Rows per page, 1-100 (default 25).'),
	cursor: z
		.string()
		.max(512)
		.optional()
		.describe('next_cursor from the previous page.'),
};
const accountListRequests = operation(
	z.object(cursorPage),
	z.looseObject({
		requests: z.array(z.looseObject({})).nullish(),
		next_cursor: z.string().nullish(),
	}),
	(args) => ({
		method: 'GET',
		url: '/v1/users/me/requests',
		query: { limit: args.limit, cursor: args.cursor },
	}),
);
const walletGet = operation(
	z.object({}),
	z.looseObject({
		active_plan: z.string().nullish(),
		available_usd: z.string().nullish(),
		reserved_usd: z.string().nullish(),
	}),
	() => ({ method: 'GET', url: '/v1/users/me/wallet' }),
);
const walletListOperations = operation(
	z.object({
		...cursorPage,
		cursor: cursorPage.cursor.unwrap().max(256).optional(),
	}),
	z.looseObject({
		operations: z.array(z.looseObject({})).nullish(),
		next_cursor: z.string().nullish(),
		pending_usd: z.string().nullish(),
	}),
	(args) => ({
		method: 'GET',
		url: '/v1/users/me/wallet/operations',
		query: { limit: args.limit, cursor: args.cursor },
	}),
);
const walletGetControls = operation(
	z.object({}),
	z.looseObject({
		paused: z.boolean().nullish(),
		monthly_limit_usd: z.string().nullish(),
		consumed_usd: z.string().nullish(),
	}),
	() => ({ method: 'GET', url: '/v1/users/me/wallet/controls' }),
);
const billingGet = operation(
	z.object({}),
	z.looseObject({ plan: z.looseObject({}).nullish() }),
	() => ({ method: 'GET', url: '/v1/users/me/billing' }),
);

const maxCostUsd = z
	.string()
	.regex(/^(?:0|[1-9][0-9]*)(?:\.[0-9]{1,6})?$/)
	.describe(
		'Most this may charge, as a dollar string such as "2.00" (at most "25.00").',
	);
const outputAgentTurn = z.looseObject({
	conversation_id: z.string().nullish(),
	turn_id: z.string().nullish(),
	status: z
		.string()
		.nullish()
		.describe(
			'complete, running, awaiting_confirmation, needs_funds, balance_empty, failed or cancelled.',
		),
	answer: z.string().nullish(),
	results: z.array(z.looseObject({})).nullish(),
	cost_usd: z.string().nullish(),
	confirmation: z.looseObject({}).nullish(),
	funds: z.looseObject({}).nullish(),
	error: z.json().optional(),
	report: z.looseObject({}).nullish(),
	time_limited: z.boolean().nullish(),
});
const turnPath = {
	conversationId: pathSegment
		.pipe(z.string())
		.describe('conversation_id from agent.ask.'),
	turnId: pathSegment.pipe(z.string()).describe('turn_id from agent.ask.'),
};
const agentAsk = operation(
	z.object({
		message: z
			.string()
			.min(1)
			.max(4000)
			.describe('The task in plain language.'),
		conversationId: z
			.string()
			.optional()
			.describe('An earlier conversation_id, to ask a follow-up.'),
		maxCostUsd: maxCostUsd
			.optional()
			.describe(
				'Spending cap for this question, such as "2.00" (at most "25.00"). Without it there is no cap. If the plan costs more, nothing runs and the turn is awaiting_confirmation.',
			),
		targetResultId: z
			.string()
			.optional()
			.describe('The earlier table a follow-up is about, such as "t1.s1".'),
	}),
	outputAgentTurn,
	(args) => ({
		method: 'POST',
		url: '/v1/agent',
		body: {
			message: args.message,
			conversation_id: args.conversationId,
			max_cost_usd: args.maxCostUsd,
			target_result_id: args.targetResultId,
		},
		mediaType: 'application/json',
	}),
	60_000,
);
const agentGetTurn = operation(
	z.object(turnPath),
	outputAgentTurn,
	(args) => ({
		method: 'GET',
		url: '/v1/agent/{conversation_id}/turns/{turn_id}',
		path: { conversation_id: args.conversationId, turn_id: args.turnId },
	}),
	60_000,
);
const agentConfirmTurn = operation(
	z.object({
		...turnPath,
		maxCostUsd: maxCostUsd
			.optional()
			.describe('A higher cap, such as the quote_usd from the confirmation.'),
	}),
	outputAgentTurn,
	(args) => ({
		method: 'POST',
		url: '/v1/agent/{conversation_id}/turns/{turn_id}/confirm',
		path: { conversation_id: args.conversationId, turn_id: args.turnId },
		body: args.maxCostUsd ? { max_cost_usd: args.maxCostUsd } : {},
		mediaType: 'application/json',
	}),
	60_000,
);
const agentCancelTurn = operation(
	z.object(turnPath),
	outputAgentTurn,
	(args) => ({
		method: 'POST',
		url: '/v1/agent/{conversation_id}/turns/{turn_id}/cancel',
		path: { conversation_id: args.conversationId, turn_id: args.turnId },
	}),
);
const agentResumeTurn = operation(
	z.object(turnPath),
	outputAgentTurn,
	(args) => ({
		method: 'POST',
		url: '/v1/agent/{conversation_id}/turns/{turn_id}/resume',
		path: { conversation_id: args.conversationId, turn_id: args.turnId },
	}),
	60_000,
);
const agentGetResultRows = operation(
	z.object({
		conversationId: turnPath.conversationId,
		resultId: pathSegment
			.pipe(z.string())
			.describe('A results[].id from the answer, such as "t1.s1".'),
		offset: z.number().int().min(0).optional(),
		limit: z.number().int().min(1).max(200).optional(),
	}),
	z.looseObject({
		columns: z.array(z.looseObject({})).nullish(),
		rows: z.array(z.looseObject({})).nullish(),
		offset: z.number().nullish(),
		limit: z.number().nullish(),
		row_count: z.number().nullish(),
	}),
	(args) => ({
		method: 'GET',
		url: '/v1/agent/{conversation_id}/results/{result_id}/rows',
		path: { conversation_id: args.conversationId, result_id: args.resultId },
		query: { offset: args.offset, limit: args.limit },
	}),
);

export const additionalEndpoints = {
	fields: {
		listEnrich: fieldsListEnrich.execute,
		listSearch: fieldsListSearch.execute,
	},
	locations: {
		enrich: locationsEnrich.execute,
		fetchBatch: locationsFetchBatch.execute,
		proximity: locationsProximity.execute,
	},
	parcels: { search: parcelsSearch.execute },
	permits: {
		vocabulary: permitsVocabulary.execute,
		coverage: permitsCoverage.execute,
		lookup: permitsLookup.execute,
		search: permitsSearch.execute,
		stats: permitsStats.execute,
		byParcel: permitsByParcel.execute,
	},
	fieldRequests: {
		create: fieldRequestsCreate.execute,
		get: fieldRequestsGet.execute,
	},
	operations: { get: operationsGet.execute },
	runs: {
		submit: runsSubmit.execute,
		get: runsGet.execute,
		downloadArtifact: runsDownloadArtifact.execute,
	},
	meta: { plans: metaPlans.execute },
	account: {
		get: accountGet.execute,
		listRequests: accountListRequests.execute,
	},
	wallet: {
		get: walletGet.execute,
		listOperations: walletListOperations.execute,
		getControls: walletGetControls.execute,
	},
	billing: { get: billingGet.execute },
	agent: {
		ask: agentAsk.execute,
		getTurn: agentGetTurn.execute,
		confirmTurn: agentConfirmTurn.execute,
		cancelTurn: agentCancelTurn.execute,
		resumeTurn: agentResumeTurn.execute,
		getResultRows: agentGetResultRows.execute,
	},
} as const;
export const additionalSchemas = {
	'fields.listEnrich': {
		input: fieldsListEnrich.input,
		output: fieldsListEnrich.output,
	},
	'fields.listSearch': {
		input: fieldsListSearch.input,
		output: fieldsListSearch.output,
	},
	'locations.enrich': {
		input: locationsEnrich.input,
		output: locationsEnrich.output,
	},
	'parcels.search': {
		input: parcelsSearch.input,
		output: parcelsSearch.output,
	},
	'locations.fetchBatch': {
		input: locationsFetchBatch.input,
		output: locationsFetchBatch.output,
	},
	'locations.proximity': {
		input: locationsProximity.input,
		output: locationsProximity.output,
	},
	'permits.vocabulary': {
		input: permitsVocabulary.input,
		output: permitsVocabulary.output,
	},
	'permits.coverage': {
		input: permitsCoverage.input,
		output: permitsCoverage.output,
	},
	'permits.lookup': {
		input: permitsLookup.input,
		output: permitsLookup.output,
	},
	'permits.search': {
		input: permitsSearch.input,
		output: permitsSearch.output,
	},
	'permits.stats': { input: permitsStats.input, output: permitsStats.output },
	'permits.byParcel': {
		input: permitsByParcel.input,
		output: permitsByParcel.output,
	},
	'fieldRequests.create': {
		input: fieldRequestsCreate.input,
		output: fieldRequestsCreate.output,
	},
	'fieldRequests.get': {
		input: fieldRequestsGet.input,
		output: fieldRequestsGet.output,
	},
	'operations.get': {
		input: operationsGet.input,
		output: operationsGet.output,
	},
	'runs.submit': { input: runsSubmit.input, output: runsSubmit.output },
	'runs.get': { input: runsGet.input, output: runsGet.output },
	'runs.downloadArtifact': {
		input: runsDownloadArtifact.input,
		output: runsDownloadArtifact.output,
	},
	'meta.plans': { input: metaPlans.input, output: metaPlans.output },
	'account.get': { input: accountGet.input, output: accountGet.output },
	'account.listRequests': {
		input: accountListRequests.input,
		output: accountListRequests.output,
	},
	'wallet.get': { input: walletGet.input, output: walletGet.output },
	'wallet.listOperations': {
		input: walletListOperations.input,
		output: walletListOperations.output,
	},
	'wallet.getControls': {
		input: walletGetControls.input,
		output: walletGetControls.output,
	},
	'billing.get': { input: billingGet.input, output: billingGet.output },
	'agent.ask': { input: agentAsk.input, output: agentAsk.output },
	'agent.getTurn': { input: agentGetTurn.input, output: agentGetTurn.output },
	'agent.confirmTurn': {
		input: agentConfirmTurn.input,
		output: agentConfirmTurn.output,
	},
	'agent.cancelTurn': {
		input: agentCancelTurn.input,
		output: agentCancelTurn.output,
	},
	'agent.resumeTurn': {
		input: agentResumeTurn.input,
		output: agentResumeTurn.output,
	},
	'agent.getResultRows': {
		input: agentGetResultRows.input,
		output: agentGetResultRows.output,
	},
} as const;
export const additionalMeta = {
	'fields.listEnrich': {
		riskLevel: 'read',
		description:
			'List every Enrich field ID and preset, with types, units, hints and price.',
	},
	'fields.listSearch': {
		riskLevel: 'read',
		description:
			'List every Search filter and output field, with its filter operators, hints and price.',
	},
	'locations.enrich': {
		riskLevel: 'read',
		description:
			'Match one US address or coordinate to a parcel and return the fields you choose (owner, zoning, valuation and more). Charged per matched parcel from the Mireye balance ($0.02 on Free); max_cost_usd caps it. Check parcel_match.status first.',
	},
	'parcels.search': {
		riskLevel: 'read',
		description:
			'Find parcels in one state that match all filters, with the output fields you choose. One charge per page from the Mireye balance ($0.20 on Free), even for an empty page; follow next_cursor for more.',
	},
	'locations.fetchBatch': {
		riskLevel: 'read',
		description:
			'Fetch the same free public fields for up to 25 locations in one request. Check each result for ok and partial_failures.',
	},
	'locations.proximity': {
		riskLevel: 'read',
		description:
			'Distance, nearest, screen and labor-shed calculations. Straight-line work and labor estimates are free; driving work is charged from the Mireye balance ($0.004 per calculation, $0.02 per nearest result on Free); max_cost_usd caps it.',
	},
	'permits.vocabulary': {
		riskLevel: 'read',
		description: 'List the values every permit filter accepts (free).',
	},
	'permits.coverage': {
		riskLevel: 'read',
		description:
			'List which permit offices in one state are collected and how complete each is (free).',
	},
	'permits.lookup': {
		riskLevel: 'read',
		description:
			'Look up building permits by id. Charged per permit found from the Mireye balance ($0.012 on Free).',
	},
	'permits.search': {
		riskLevel: 'read',
		description:
			'Search US building permits by place and filters. Charged per permit returned ($0.012 on Free); limit 0 counts for free.',
	},
	'permits.stats': {
		riskLevel: 'read',
		description:
			'Count permits in one area grouped by month, work tag, category or office, with valuation and time-to-issue measures. Each group returned is charged as one permit row ($0.012 on Free); limit 0 counts for free. Set max_cost_usd to cap it.',
	},
	'permits.byParcel': {
		riskLevel: 'read',
		description:
			'One row per parcel with permits in a county or a list of parcel ids, with counts, latest date and tags. Each row returned is charged as one permit row ($0.012 on Free); limit 0 counts for free.',
	},
	'fieldRequests.create': {
		riskLevel: 'destructive',
		description:
			'Ask Mireye for a data point it does not have yet, in plain language (free). If the catalog already answers it, the value comes back now; otherwise Mireye builds it and notifies callback.email or callback.webhook_url.',
	},
	'fieldRequests.get': {
		riskLevel: 'read',
		description:
			'Poll a field request: status, queue position, ETA and the resume call once the field is live.',
	},
	'operations.get': {
		riskLevel: 'read',
		description:
			'Read a paid operation by the operation_id from a billing receipt or an error, to recover a lost response without paying twice.',
	},
	'runs.submit': {
		riskLevel: 'write',
		description:
			'Submit a fetch_batch job and get a run_id at once; poll it with runs.get. Fetch is free.',
	},
	'runs.get': {
		riskLevel: 'read',
		description:
			'Poll a run: status, progress and, once done, the result. Runs expire after 30 days.',
	},
	'runs.downloadArtifact': {
		riskLevel: 'read',
		description:
			'Download a finished run as CSV text or a GeoJSON FeatureCollection (free).',
	},
	'meta.plans': {
		riskLevel: 'read',
		description:
			"Mireye's public price list and allowance rules, to see what a call costs before making it.",
	},
	'account.get': {
		riskLevel: 'read',
		description: 'Get the account the API key belongs to.',
	},
	'account.listRequests': {
		riskLevel: 'read',
		description:
			'List the API calls of the last 30 days, free and paid, newest first.',
	},
	'wallet.get': {
		riskLevel: 'read',
		description:
			'Get the Mireye balance: plan, available and reserved dollars.',
	},
	'wallet.listOperations': {
		riskLevel: 'read',
		description: 'List paid operations with what each charged, newest first.',
	},
	'wallet.getControls': {
		riskLevel: 'read',
		description:
			'Get the spending controls: paused, monthly limit and what this period has used.',
	},
	'billing.get': {
		riskLevel: 'read',
		description: 'Get the plan and billing state of the account.',
	},
	'agent.ask': {
		riskLevel: 'destructive',
		description:
			'Give Mireye Agent a search, research or analysis task in plain language. The Agent is free, but it runs paid Search, Enrich and Proximity calls on the balance with no cap unless maxCostUsd is set. A slow answer comes back with status running: poll agent.getTurn.',
	},
	'agent.getTurn': {
		riskLevel: 'read',
		description:
			'Read an Agent turn until its status is no longer running (waits up to 25 seconds per call).',
	},
	'agent.confirmTurn': {
		riskLevel: 'destructive',
		description:
			'Approve an Agent turn that is awaiting_confirmation, optionally with a higher maxCostUsd. Its paid calls run and are charged.',
	},
	'agent.cancelTurn': {
		riskLevel: 'write',
		description:
			'Cancel an Agent turn that is awaiting confirmation or running.',
	},
	'agent.resumeTurn': {
		riskLevel: 'destructive',
		description:
			'Resume an Agent turn that stopped with needs_funds after the balance was topped up. Finished work is not charged again.',
	},
	'agent.getResultRows': {
		riskLevel: 'read',
		description: 'Read one page of rows from an Agent result table (free).',
	},
} as const;
