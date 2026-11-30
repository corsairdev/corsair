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
	currency: z.literal('USD'),
	unit: z.string(),
	price_usd: z.string(),
	plan_prices_usd: z.record(z.string(), z.string()),
	charged_when: z.string(),
});
const outputEnrichDiscoveryPreset = z.looseObject({
	name: z.string(),
	description: z.string(),
	fields: z.array(z.string()),
});
const outputEnrichDiscoveryField = z.looseObject({
	name: z.string(),
	type: z.string(),
	unit: z.union([z.string(), z.null()]),
	description: z.union([z.string(), z.null()]),
	interpretation_hints: z.union([z.string(), z.null()]),
	null_meaning: z.union([z.string(), z.null()]),
	nullable: z.boolean(),
	source: z.union([z.string(), z.null()]),
	label: z.union([z.string(), z.null()]),
	priority: z.union([z.number().int(), z.null()]),
	source_short_name: z.union([z.string(), z.null()]),
	presets: z.array(z.string()),
});
const outputEnrichFieldsResponse = z.looseObject({
	version: z.string(),
	pricing: outputEndpointPricing,
	presets: z.array(outputEnrichDiscoveryPreset),
	fields: z.array(outputEnrichDiscoveryField),
});
const outputSearchDiscoveryField = z.looseObject({
	name: z.string(),
	type: z.string(),
	unit: z.union([z.string(), z.null()]),
	description: z.union([z.string(), z.null()]),
	interpretation_hints: z.union([z.string(), z.null()]),
	null_meaning: z.union([z.string(), z.null()]),
	nullable: z.boolean(),
	source: z.union([z.string(), z.null()]),
	label: z.union([z.string(), z.null()]),
	priority: z.union([z.number().int(), z.null()]),
	source_short_name: z.union([z.string(), z.null()]),
	filter_ops: z.array(z.string()),
	returnable: z.boolean(),
});
const outputSearchFieldsResponse = z.looseObject({
	version: z.string(),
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
	operation_id: z.string(),
	currency: z.literal('USD'),
	charged_usd: z.string(),
	pricing_version: z.string(),
	replayed: z.boolean(),
});
const outputResolvedLocation = z.looseObject({
	lat: z.number().min(-90.0).max(90.0),
	lng: z.number().min(-180.0).max(180.0),
	source: z.string(),
});
const outputGeocodeDetails = z.looseObject({
	accuracy: z.union([z.number(), z.null()]),
	accuracy_type: z.union([z.string(), z.null()]),
	match_type: z.union([z.string(), z.null()]),
	normalized_address: z.union([z.string(), z.null()]),
	provider: z.union([z.string(), z.null()]),
	source: z.union([z.string(), z.null()]),
	parcel_grade: z.boolean(),
	precision_note: z.union([z.string(), z.null()]),
});
const outputPublicAnalysisPoint = z.looseObject({
	lat: z.number().min(-90.0).max(90.0),
	lng: z.number().min(-180.0).max(180.0),
	method: z.string(),
	source: z.string(),
});
const outputPublicParcelCandidate = z.looseObject({
	parcelnumb: z.union([z.string(), z.null()]).optional(),
	address: z.union([z.string(), z.null()]).optional(),
	source: z.string().min(1),
	match_type: z.union([z.string(), z.null()]).optional(),
	match_distance_m: z.union([z.number().min(0.0), z.null()]).optional(),
});
const outputPublicParcelMatch = z.looseObject({
	status: z.string(),
	parcel: z.union([outputPublicParcelCandidate, z.null()]).optional(),
	candidates: z.array(outputPublicParcelCandidate).optional(),
	reason: z.union([z.string().min(1), z.null()]).optional(),
});
const outputConfidence = z.string();
const outputEnrichPublicField = z.looseObject({
	value: z.json(),
	source: z.string().min(1),
	confidence: outputConfidence,
	interpretation_hints: z.string().min(1),
	unit: z.union([z.string(), z.null()]).optional(),
	flags: z.union([z.array(z.string().min(1)), z.null()]).optional(),
});
const outputEnrichPublicResponse = z.looseObject({
	lat: z.number().min(-90.0).max(90.0),
	lng: z.number().min(-180.0).max(180.0),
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
	lat: z.number(),
	lng: z.number(),
	method: z.literal('parcel_stored_lat_lon'),
});
const outputSearchMatch = z.looseObject({
	parcelnumb: z.union([z.string(), z.null()]),
	address: z.union([z.string(), z.null()]),
	state2: z.union([z.string(), z.null()]),
	county: z.union([z.string(), z.null()]),
	scity: z.union([z.string(), z.null()]),
	szip5: z.union([z.string(), z.null()]),
	source: z.string(),
	pvd_gisacre: z.union([z.number(), z.null()]),
	analysis_point: outputSearchPoint,
	fields: z.record(z.string(), z.json()),
});
const outputSearchRemark = z.looseObject({
	code: z.string(),
	message: z.string(),
	path: z.string().optional(),
	hint: z.string().optional(),
	candidates: z.number().int().min(1.0).optional(),
	matches: z.number().int().min(1.0).optional(),
});
const outputSearchResponse = z.looseObject({
	billing: z.union([outputPaidBilling, z.null()]).optional(),
	matches: z.array(outputSearchMatch),
	next_cursor: z.union([z.string(), z.null()]),
	remarks: z.array(outputSearchRemark),
	request_id: z.string(),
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
const inputDistanceOp = z.strictObject({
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
});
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
	max_cost_usd: z.union([z.string().max(20), z.null()]).optional(),
	limit_per_parcel: z
		.union([z.number().int().min(0).max(100), z.null()])
		.optional(),
});
const inputPermitStatsWhere = z.strictObject({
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
	max_cost_usd: z.union([z.string().max(20), z.null()]).optional(),
});
const inputPermitParcelsWhere = z.strictObject({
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
	max_cost_usd: z.union([z.string().max(20), z.null()]).optional(),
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
		fetched_at: z.string(),
		results: z.array(
			z.discriminatedUnion('ok', [
				FetchOutputSchema.extend({
					index: z.number().int().nonnegative(),
					ok: z.literal(true),
				}),
				z.looseObject({
					index: z.number().int().nonnegative(),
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
	}),
	z.json(),
	(args) => ({
		method: 'POST',
		url: '/v1/proximity',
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
	z.json(),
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
	z.json(),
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
	z.json(),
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
	z.json(),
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
	runs: { submit: runsSubmit.execute, get: runsGet.execute },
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
} as const;
export const additionalMeta = {
	'fields.listEnrich': {
		riskLevel: 'read',
		description: 'List Enrich fields and presets',
	},
	'fields.listSearch': {
		riskLevel: 'read',
		description: 'List Search filters and output fields',
	},
	'locations.enrich': { riskLevel: 'read', description: 'Enrich a parcel' },
	'parcels.search': {
		riskLevel: 'read',
		description: 'Find parcels matching all filters',
	},
	'locations.fetchBatch': {
		riskLevel: 'read',
		description: 'Fetch fields for up to 25 locations in one request',
	},
	'locations.proximity': { riskLevel: 'read', description: 'Compute Endpoint' },
	'permits.vocabulary': { riskLevel: 'read', description: 'Vocabulary' },
	'permits.coverage': { riskLevel: 'read', description: 'Coverage' },
	'permits.lookup': { riskLevel: 'read', description: 'Lookup Permits' },
	'permits.search': { riskLevel: 'read', description: 'Search Permits' },
	'permits.stats': { riskLevel: 'read', description: 'Permit Stats' },
	'permits.byParcel': { riskLevel: 'read', description: 'Permit Parcels' },
	'fieldRequests.create': {
		riskLevel: 'write',
		description: 'Create Field Request',
	},
	'fieldRequests.get': { riskLevel: 'read', description: 'Get Field Request' },
	'operations.get': { riskLevel: 'read', description: 'Read Operation' },
	'runs.submit': {
		riskLevel: 'destructive',
		description: 'Submit a job and get a run_id immediately',
	},
	'runs.get': { riskLevel: 'read', description: 'Poll a run' },
} as const;
