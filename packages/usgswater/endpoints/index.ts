import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { pageAfter, segment } from '../client';
import { operation } from './operation';
import {
	ChannelMeasurements,
	Code,
	CombinedMetadata,
	Daily,
	FieldMeasurements,
	FieldMeasurementsMetadata,
	featuresOf,
	LatestContinuous,
	LatestFieldMeasurements,
	Location,
	MonitoringLocations,
	ParameterCodes,
	Peaks,
	SampleLocations,
	TimeSeriesMetadata,
} from './schemas';

const words = z.string().trim().min(1);
const locationId = z
	.string()
	.trim()
	.toUpperCase()
	.regex(
		/^[A-Z][A-Z0-9]*-[A-Z0-9_.-]{1,60}$/,
		'use an ID such as USGS-01646500',
	);
const area = z
	.strictObject({
		west: z.number().min(-180).max(180),
		south: z.number().min(-90).max(90),
		east: z.number().min(-180).max(180),
		north: z.number().min(-90).max(90),
	})
	.refine(
		(box) => box.south < box.north && box.west < box.east,
		'west has to be smaller than east, and south smaller than north',
	)
	.transform((box) => [box.west, box.south, box.east, box.north].join(','));
type SampleFilters = Partial<
	Record<
		| 'location_ids'
		| 'parameters'
		| 'characteristics'
		| 'groups'
		| 'media'
		| 'states'
		| 'counties'
		| 'watersheds'
		| 'site_types',
		string[]
	> &
		Record<'from' | 'to' | 'area', string>
>;
/** The names that the samples service gives these filters. */
const sampleFilters = (a: SampleFilters) => ({
	monitoringLocationIdentifier: a.location_ids,
	usgsPCode: a.parameters,
	characteristic: a.characteristics,
	characteristicGroup: a.groups,
	activityMediaName: a.media,
	activityStartDateLower: a.from,
	activityStartDateUpper: a.to,
	stateFips: a.states,
	countyFips: a.counties,
	hydrologicUnit: a.watersheds,
	siteTypeCode: a.site_types,
	boundingBox: a.area,
});

const operations = {
	'locations.search': operation(
		'Search monitoring stations by name, place or kind.',
		z.strictObject({
			text: words
				.optional()
				.describe(
					'Words from the name, number, state, county or kind of the station. All have to match.',
				),
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			state: words
				.optional()
				.describe('Full name of the state, such as Colorado.'),
			county: words
				.optional()
				.describe('Full name of the county, such as Boulder County.'),
			site_type: words
				.toUpperCase()
				.optional()
				.describe(
					'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
				),
			watershed: z
				.string()
				.trim()
				.regex(/^\d{2,12}$/, 'use digits such as 14010001')
				.optional()
				.describe('Hydrologic unit code (HUC) of the watershed.'),
			area: area
				.optional()
				.describe(
					'Only stations in this box, as west, south, east and north in degrees.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(MonitoringLocations),
		(a) => ({
			path: '/ogcapi/v1/collections/monitoring-locations/items',
			query: {
				q: a.text,
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'locations.get': operation(
		'Read one station: name, place, watershed, drainage area, altitude and well depth.',
		z.strictObject({
			location_id: locationId.describe(
				'ID of the station, such as USGS-01646500.',
			),
		}),
		Location,
		({ location_id }) => ({
			path: `/ogcapi/v1/collections/monitoring-locations/items/${segment(location_id)}`,
			query: { f: 'json' },
		}),
	),
	'readings.listLatest': operation(
		'Read the newest value of each sensor, such as the present flow and level of a river. Check the time of each value, because a sensor that stopped shows its last one.',
		z.strictObject({
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			state: words
				.optional()
				.describe('Full name of the state, such as Colorado.'),
			county: words
				.optional()
				.describe('Full name of the county, such as Boulder County.'),
			site_type: words
				.toUpperCase()
				.optional()
				.describe(
					'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
				),
			watershed: z
				.string()
				.trim()
				.regex(/^\d{2,12}$/, 'use digits such as 14010001')
				.optional()
				.describe('Hydrologic unit code (HUC) of the watershed.'),
			area: area
				.optional()
				.describe(
					'Only stations in this box, as west, south, east and north in degrees.',
				),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00060')
				.array()
				.min(1)
				.optional()
				.describe(
					'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
				),
			time: z
				.string()
				.trim()
				.regex(
					/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
					'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
				)
				.optional()
				.describe(
					'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(LatestContinuous),
		(a) => ({
			path: '/ogcapi/v1/collections/latest-continuous/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'readings.listContinuous': operation(
		'List sensor readings, usually one every 15 minutes. Without a time it covers the last year, and one request holds three years at most.',
		z
			.strictObject({
				location_ids: locationId
					.array()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Stations, such as USGS-01646500. locations.search finds them.',
					),
				state: words
					.optional()
					.describe('Full name of the state, such as Colorado.'),
				county: words
					.optional()
					.describe('Full name of the county, such as Boulder County.'),
				site_type: words
					.toUpperCase()
					.optional()
					.describe(
						'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
					),
				watershed: z
					.string()
					.trim()
					.regex(/^\d{2,12}$/, 'use digits such as 14010001')
					.optional()
					.describe('Hydrologic unit code (HUC) of the watershed.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00060')
					.array()
					.min(1)
					.optional()
					.describe(
						'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
					),
				time: z
					.string()
					.trim()
					.regex(
						/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
						'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
					)
					.optional()
					.describe(
						'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
					),
				newest_first: z
					.boolean()
					.optional()
					.describe(
						'Newest first. Such a reply has one page only, so raise limit instead of using cursor.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(50000)
					.optional()
					.describe('Results a page, up to 50000. The default is 10.'),
				cursor: words
					.optional()
					.describe(
						'next_cursor of the page before. Give the same filters again.',
					),
			})
			.refine(
				(a) => !(a.newest_first && a.cursor),
				'newest_first has one page only, so leave cursor out',
			),
		featuresOf(LatestContinuous),
		(a) => ({
			path: '/ogcapi/v1/collections/continuous/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				sortby: a.newest_first ? '-time' : undefined,
				f: 'json',
			},
		}),
	),
	'readings.listDaily': operation(
		'List daily values, such as the mean flow of each day.',
		z
			.strictObject({
				location_ids: locationId
					.array()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Stations, such as USGS-01646500. locations.search finds them.',
					),
				state: words
					.optional()
					.describe('Full name of the state, such as Colorado.'),
				county: words
					.optional()
					.describe('Full name of the county, such as Boulder County.'),
				site_type: words
					.toUpperCase()
					.optional()
					.describe(
						'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
					),
				watershed: z
					.string()
					.trim()
					.regex(/^\d{2,12}$/, 'use digits such as 14010001')
					.optional()
					.describe('Hydrologic unit code (HUC) of the watershed.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00060')
					.array()
					.min(1)
					.optional()
					.describe(
						'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
					),
				statistic: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00003')
					.optional()
					.describe(
						'Which daily figure: 00003 mean, 00001 highest, 00002 lowest.',
					),
				time: z
					.string()
					.trim()
					.regex(
						/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
						'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
					)
					.optional()
					.describe(
						'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
					),
				newest_first: z
					.boolean()
					.optional()
					.describe(
						'Newest first. Such a reply has one page only, so raise limit instead of using cursor.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(50000)
					.optional()
					.describe('Results a page, up to 50000. The default is 10.'),
				cursor: words
					.optional()
					.describe(
						'next_cursor of the page before. Give the same filters again.',
					),
			})
			.refine(
				(a) => !(a.newest_first && a.cursor),
				'newest_first has one page only, so leave cursor out',
			),
		featuresOf(Daily),
		(a) => ({
			path: '/ogcapi/v1/collections/daily/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				statistic_id: a.statistic,
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				sortby: a.newest_first ? '-time' : undefined,
				f: 'json',
			},
		}),
	),
	'readings.listLatestDaily': operation(
		'Read the newest daily value of each series at the stations.',
		z.strictObject({
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			state: words
				.optional()
				.describe('Full name of the state, such as Colorado.'),
			county: words
				.optional()
				.describe('Full name of the county, such as Boulder County.'),
			site_type: words
				.toUpperCase()
				.optional()
				.describe(
					'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
				),
			watershed: z
				.string()
				.trim()
				.regex(/^\d{2,12}$/, 'use digits such as 14010001')
				.optional()
				.describe('Hydrologic unit code (HUC) of the watershed.'),
			area: area
				.optional()
				.describe(
					'Only stations in this box, as west, south, east and north in degrees.',
				),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00060')
				.array()
				.min(1)
				.optional()
				.describe(
					'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
				),
			statistic: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00003')
				.optional()
				.describe(
					'Which daily figure: 00003 mean, 00001 highest, 00002 lowest.',
				),
			time: z
				.string()
				.trim()
				.regex(
					/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
					'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
				)
				.optional()
				.describe(
					'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(Daily),
		(a) => ({
			path: '/ogcapi/v1/collections/latest-daily/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				statistic_id: a.statistic,
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'readings.listField': operation(
		'List values that people measured by hand on a visit, such as groundwater levels and streamflow.',
		z
			.strictObject({
				location_ids: locationId
					.array()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Stations, such as USGS-01646500. locations.search finds them.',
					),
				state: words
					.optional()
					.describe('Full name of the state, such as Colorado.'),
				county: words
					.optional()
					.describe('Full name of the county, such as Boulder County.'),
				site_type: words
					.toUpperCase()
					.optional()
					.describe(
						'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
					),
				watershed: z
					.string()
					.trim()
					.regex(/^\d{2,12}$/, 'use digits such as 14010001')
					.optional()
					.describe('Hydrologic unit code (HUC) of the watershed.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00060')
					.array()
					.min(1)
					.optional()
					.describe(
						'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
					),
				time: z
					.string()
					.trim()
					.regex(
						/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
						'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
					)
					.optional()
					.describe(
						'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
					),
				newest_first: z
					.boolean()
					.optional()
					.describe(
						'Newest first. Such a reply has one page only, so raise limit instead of using cursor.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(50000)
					.optional()
					.describe('Results a page, up to 50000. The default is 10.'),
				cursor: words
					.optional()
					.describe(
						'next_cursor of the page before. Give the same filters again.',
					),
			})
			.refine(
				(a) => !(a.newest_first && a.cursor),
				'newest_first has one page only, so leave cursor out',
			),
		featuresOf(FieldMeasurements),
		(a) => ({
			path: '/ogcapi/v1/collections/field-measurements/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				sortby: a.newest_first ? '-time' : undefined,
				f: 'json',
			},
		}),
	),
	'readings.listLatestField': operation(
		'Read the newest hand-measured value of each kind at the stations.',
		z.strictObject({
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			state: words
				.optional()
				.describe('Full name of the state, such as Colorado.'),
			county: words
				.optional()
				.describe('Full name of the county, such as Boulder County.'),
			site_type: words
				.toUpperCase()
				.optional()
				.describe(
					'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
				),
			watershed: z
				.string()
				.trim()
				.regex(/^\d{2,12}$/, 'use digits such as 14010001')
				.optional()
				.describe('Hydrologic unit code (HUC) of the watershed.'),
			area: area
				.optional()
				.describe(
					'Only stations in this box, as west, south, east and north in degrees.',
				),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00060')
				.array()
				.min(1)
				.optional()
				.describe(
					'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
				),
			time: z
				.string()
				.trim()
				.regex(
					/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
					'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
				)
				.optional()
				.describe(
					'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(LatestFieldMeasurements),
		(a) => ({
			path: '/ogcapi/v1/collections/latest-field-measurements/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'readings.listAnnualPeaks': operation(
		'List the highest flow and level of each water year, which runs from October to September.',
		z
			.strictObject({
				location_ids: locationId
					.array()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Stations, such as USGS-01646500. locations.search finds them.',
					),
				state: words
					.optional()
					.describe('Full name of the state, such as Colorado.'),
				county: words
					.optional()
					.describe('Full name of the county, such as Boulder County.'),
				site_type: words
					.toUpperCase()
					.optional()
					.describe(
						'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
					),
				watershed: z
					.string()
					.trim()
					.regex(/^\d{2,12}$/, 'use digits such as 14010001')
					.optional()
					.describe('Hydrologic unit code (HUC) of the watershed.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00060')
					.array()
					.min(1)
					.optional()
					.describe(
						'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
					),
				water_year: z
					.number()
					.int()
					.optional()
					.describe('Year the water year ends in.'),
				newest_first: z
					.boolean()
					.optional()
					.describe(
						'Newest first. Such a reply has one page only, so raise limit instead of using cursor.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(50000)
					.optional()
					.describe('Results a page, up to 50000. The default is 10.'),
				cursor: words
					.optional()
					.describe(
						'next_cursor of the page before. Give the same filters again.',
					),
			})
			.refine(
				(a) => !(a.newest_first && a.cursor),
				'newest_first has one page only, so leave cursor out',
			),
		featuresOf(Peaks),
		(a) => ({
			path: '/ogcapi/v1/collections/peaks/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				water_year: a.water_year,
				limit: a.limit,
				...pageAfter(a.cursor),
				sortby: a.newest_first ? '-time' : undefined,
				f: 'json',
			},
		}),
	),
	'readings.listChannels': operation(
		'List the width, area and speed of the water measured in a channel during field visits.',
		z
			.strictObject({
				location_ids: locationId
					.array()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'Stations, such as USGS-01646500. locations.search finds them.',
					),
				time: z
					.string()
					.trim()
					.regex(
						/^(?:P[\dYMWDTHS.]+|[\dT:.Z+-]+(?:\/(?:\.\.|[\dT:.Z+-]+))?|\.\.\/[\dT:.Z+-]+)$/,
						'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D',
					)
					.optional()
					.describe(
						'When: a date such as 2024-05-01, a span such as 2024-05-01/2024-05-31 or 2024-05-01/.., or P7D for the last seven days.',
					),
				newest_first: z
					.boolean()
					.optional()
					.describe(
						'Newest first. Such a reply has one page only, so raise limit instead of using cursor.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(50000)
					.optional()
					.describe('Results a page, up to 50000. The default is 10.'),
				cursor: words
					.optional()
					.describe(
						'next_cursor of the page before. Give the same filters again.',
					),
			})
			.refine(
				(a) => !(a.newest_first && a.cursor),
				'newest_first has one page only, so leave cursor out',
			),
		featuresOf(ChannelMeasurements),
		(a) => ({
			path: '/ogcapi/v1/collections/channel-measurements/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				time: a.time,
				limit: a.limit,
				...pageAfter(a.cursor),
				sortby: a.newest_first ? '-time' : undefined,
				f: 'json',
			},
		}),
	),
	'series.list': operation(
		'List what was measured at a station with sensors or as daily values, with the first and last date of each series.',
		z.strictObject({
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00060')
				.array()
				.min(1)
				.optional()
				.describe(
					'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
				),
			statistic: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00003')
				.optional()
				.describe(
					'Which daily figure: 00003 mean, 00001 highest, 00002 lowest.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(TimeSeriesMetadata),
		(a) => ({
			path: '/ogcapi/v1/collections/time-series-metadata/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				parameter_code: a.parameters?.join(','),
				statistic_id: a.statistic,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'series.listField': operation(
		'List what was measured by hand at a station, with the first and last date.',
		z.strictObject({
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00060')
				.array()
				.min(1)
				.optional()
				.describe(
					'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(FieldMeasurementsMetadata),
		(a) => ({
			path: '/ogcapi/v1/collections/field-measurements-metadata/items',
			query: {
				monitoring_location_id: a.location_ids?.join(','),
				parameter_code: a.parameters?.join(','),
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'series.search': operation(
		'Search all series together with the facts of their stations, such as every station in a county that measures nitrate.',
		z.strictObject({
			text: words
				.optional()
				.describe(
					'Words from the name, number, state, county or kind of the station.',
				),
			location_ids: locationId
				.array()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Stations, such as USGS-01646500. locations.search finds them.',
				),
			state: words
				.optional()
				.describe('Full name of the state, such as Colorado.'),
			county: words
				.optional()
				.describe('Full name of the county, such as Boulder County.'),
			site_type: words
				.toUpperCase()
				.optional()
				.describe(
					'Code of the kind of station: ST stream, LK lake, GW well, SP spring, ES estuary. reference.listCodes with site-types has the rest.',
				),
			watershed: z
				.string()
				.trim()
				.regex(/^\d{2,12}$/, 'use digits such as 14010001')
				.optional()
				.describe('Hydrologic unit code (HUC) of the watershed.'),
			area: area
				.optional()
				.describe(
					'Only stations in this box, as west, south, east and north in degrees.',
				),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00060')
				.array()
				.min(1)
				.optional()
				.describe(
					'What was measured: 00060 streamflow, 00065 gage height, 00010 water temperature, 72019 depth to groundwater. parameters.search finds others.',
				),
			statistic: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00003')
				.optional()
				.describe(
					'Which daily figure: 00003 mean, 00001 highest, 00002 lowest.',
				),
			data_type: words
				.optional()
				.describe(
					'Kind of data, such as Continuous values, Daily values or Field measurements.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(50000)
				.optional()
				.describe('Results a page, up to 50000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(CombinedMetadata),
		(a) => ({
			path: '/ogcapi/v1/collections/combined-metadata/items',
			query: {
				q: a.text,
				monitoring_location_id: a.location_ids?.join(','),
				state_name: a.state,
				county_name: a.county,
				site_type_code: a.site_type,
				hydrologic_unit_code: a.watershed,
				bbox: a.area,
				parameter_code: a.parameters?.join(','),
				statistic_id: a.statistic,
				data_type: a.data_type,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'parameters.search': operation(
		'Search the codes for what is measured, such as nitrate or water temperature, with their units.',
		z.strictObject({
			text: words.optional().describe('Words from the name or description.'),
			group: words
				.optional()
				.describe('Only this group of parameters, such as PHY.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('Results a page, up to 10000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(ParameterCodes),
		(a) => ({
			path: '/ogcapi/v1/collections/parameter-codes/items',
			query: {
				q: a.text,
				parameter_group_code: a.group,
				limit: a.limit,
				...pageAfter(a.cursor),
				f: 'json',
			},
		}),
	),
	'reference.listCodes': operation(
		'List the meaning of the codes in the other replies, such as site types, statistics, aquifers or watersheds.',
		z.strictObject({
			list: z
				.enum([
					'agency-codes',
					'altitude-datums',
					'aquifer-codes',
					'aquifer-types',
					'coordinate-accuracy-codes',
					'coordinate-datum-codes',
					'coordinate-method-codes',
					'counties',
					'countries',
					'hydrologic-unit-codes',
					'medium-codes',
					'national-aquifer-codes',
					'reliability-codes',
					'site-types',
					'states',
					'statistic-codes',
					'time-zone-codes',
					'topographic-codes',
				])
				.describe('Which list.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe('Results a page, up to 10000. The default is 10.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		featuresOf(Code),
		({ list, limit, cursor }) => ({
			path: `/ogcapi/v1/collections/${list}/items`,
			query: { limit, ...pageAfter(cursor), f: 'json' },
		}),
	),
	'quality.getResults': operation(
		'Download laboratory and field results of water samples as a CSV file, one line for each result.',
		z
			.strictObject({
				detail: z
					.enum([
						'narrow',
						'basicphyschem',
						'fullphyschem',
						'basicbio',
						'fullbio',
						'resultdetectionquantitationlimit',
						'labsampleprep',
						'count',
					])
					.default('basicphyschem')
					.describe(
						'Which columns: narrow, basic or full, for chemistry (physchem) or biology (bio). count only counts the results.',
					),
				location_ids: locationId
					.array()
					.min(1)
					.optional()
					.describe('Stations, such as USGS-04183500.'),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00665')
					.array()
					.min(1)
					.optional()
					.describe('Parameter codes, such as 00665 for phosphorus.'),
				characteristics: words
					.array()
					.min(1)
					.optional()
					.describe('Names of what was measured, such as Phosphorus.'),
				groups: words
					.array()
					.min(1)
					.optional()
					.describe('Groups, such as Nutrient or Sediment.'),
				media: words
					.array()
					.min(1)
					.optional()
					.describe('What was sampled, such as Water or Sediment.'),
				from: z.iso
					.date()
					.optional()
					.describe('Samples taken on or after this date.'),
				to: z.iso
					.date()
					.optional()
					.describe('Samples taken on or before this date.'),
				states: z
					.string()
					.trim()
					.regex(/^[A-Z]{2}:\d{2}$/, 'use a code such as US:39')
					.array()
					.min(1)
					.optional()
					.describe('States by FIPS code, such as US:39 for Ohio.'),
				counties: z
					.string()
					.trim()
					.regex(/^[A-Z]{2}:\d{2}:\d{3}$/, 'use a code such as US:39:125')
					.array()
					.min(1)
					.optional()
					.describe('Counties by FIPS code, such as US:39:125.'),
				watersheds: z
					.string()
					.trim()
					.regex(/^\d{2,12}\*?$/, 'use digits such as 04100005')
					.array()
					.min(1)
					.optional()
					.describe('Hydrologic unit codes.'),
				site_types: words
					.array()
					.min(1)
					.optional()
					.describe('Codes of the kinds of station, such as ST.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
			})
			.refine(
				(a) =>
					[a.location_ids, a.states, a.counties, a.watersheds, a.area].some(
						(place) => place !== undefined,
					),
				'name stations, a state, a county, a watershed or an area',
			),
		FileOutputSchema,
		(a) => ({
			path: `/samples-data/results/${a.detail}`,
			query: { ...sampleFilters(a), mimeType: 'text/csv' },
			file: 'results.csv',
		}),
	),
	'quality.getSamples': operation(
		'Download the list of samples taken as a CSV file: when, where and how.',
		z
			.strictObject({
				detail: z
					.enum(['sampact', 'actmetric', 'actgroup', 'count'])
					.default('sampact')
					.describe(
						'sampact is the samples, actmetric their metrics, actgroup how they are grouped, and count only counts them.',
					),
				location_ids: locationId
					.array()
					.min(1)
					.optional()
					.describe('Stations, such as USGS-04183500.'),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00665')
					.array()
					.min(1)
					.optional()
					.describe('Parameter codes, such as 00665 for phosphorus.'),
				characteristics: words
					.array()
					.min(1)
					.optional()
					.describe('Names of what was measured, such as Phosphorus.'),
				groups: words
					.array()
					.min(1)
					.optional()
					.describe('Groups, such as Nutrient or Sediment.'),
				media: words
					.array()
					.min(1)
					.optional()
					.describe('What was sampled, such as Water or Sediment.'),
				from: z.iso
					.date()
					.optional()
					.describe('Samples taken on or after this date.'),
				to: z.iso
					.date()
					.optional()
					.describe('Samples taken on or before this date.'),
				states: z
					.string()
					.trim()
					.regex(/^[A-Z]{2}:\d{2}$/, 'use a code such as US:39')
					.array()
					.min(1)
					.optional()
					.describe('States by FIPS code, such as US:39 for Ohio.'),
				counties: z
					.string()
					.trim()
					.regex(/^[A-Z]{2}:\d{2}:\d{3}$/, 'use a code such as US:39:125')
					.array()
					.min(1)
					.optional()
					.describe('Counties by FIPS code, such as US:39:125.'),
				watersheds: z
					.string()
					.trim()
					.regex(/^\d{2,12}\*?$/, 'use digits such as 04100005')
					.array()
					.min(1)
					.optional()
					.describe('Hydrologic unit codes.'),
				site_types: words
					.array()
					.min(1)
					.optional()
					.describe('Codes of the kinds of station, such as ST.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
			})
			.refine(
				(a) =>
					[a.location_ids, a.states, a.counties, a.watersheds, a.area].some(
						(place) => place !== undefined,
					),
				'name stations, a state, a county, a watershed or an area',
			),
		FileOutputSchema,
		(a) => ({
			path: `/samples-data/activities/${a.detail}`,
			query: { ...sampleFilters(a), mimeType: 'text/csv' },
			file: 'samples.csv',
		}),
	),
	'quality.getProjects': operation(
		'Download the projects that took water samples as a CSV file.',
		z
			.strictObject({
				detail: z
					.enum(['project', 'projectmonitoringlocationweight'])
					.default('project')
					.describe(
						'project is the projects, projectmonitoringlocationweight how much each station counts in them.',
					),
				location_ids: locationId
					.array()
					.min(1)
					.optional()
					.describe('Stations, such as USGS-04183500.'),
				parameters: z
					.string()
					.trim()
					.regex(/^\d{5}$/, 'use five digits such as 00665')
					.array()
					.min(1)
					.optional()
					.describe('Parameter codes, such as 00665 for phosphorus.'),
				characteristics: words
					.array()
					.min(1)
					.optional()
					.describe('Names of what was measured, such as Phosphorus.'),
				groups: words
					.array()
					.min(1)
					.optional()
					.describe('Groups, such as Nutrient or Sediment.'),
				media: words
					.array()
					.min(1)
					.optional()
					.describe('What was sampled, such as Water or Sediment.'),
				from: z.iso
					.date()
					.optional()
					.describe('Samples taken on or after this date.'),
				to: z.iso
					.date()
					.optional()
					.describe('Samples taken on or before this date.'),
				states: z
					.string()
					.trim()
					.regex(/^[A-Z]{2}:\d{2}$/, 'use a code such as US:39')
					.array()
					.min(1)
					.optional()
					.describe('States by FIPS code, such as US:39 for Ohio.'),
				counties: z
					.string()
					.trim()
					.regex(/^[A-Z]{2}:\d{2}:\d{3}$/, 'use a code such as US:39:125')
					.array()
					.min(1)
					.optional()
					.describe('Counties by FIPS code, such as US:39:125.'),
				watersheds: z
					.string()
					.trim()
					.regex(/^\d{2,12}\*?$/, 'use digits such as 04100005')
					.array()
					.min(1)
					.optional()
					.describe('Hydrologic unit codes.'),
				site_types: words
					.array()
					.min(1)
					.optional()
					.describe('Codes of the kinds of station, such as ST.'),
				area: area
					.optional()
					.describe(
						'Only stations in this box, as west, south, east and north in degrees.',
					),
			})
			.refine(
				(a) =>
					[a.location_ids, a.states, a.counties, a.watersheds, a.area].some(
						(place) => place !== undefined,
					),
				'name stations, a state, a county, a watershed or an area',
			),
		FileOutputSchema,
		(a) => ({
			path: `/samples-data/projects/${a.detail}`,
			query: { ...sampleFilters(a), mimeType: 'text/csv' },
			file: 'projects.csv',
		}),
	),
	'quality.getSummary': operation(
		'Download a table of everything that was ever sampled at one station, with the number of results and the first and last date, as a CSV file.',
		z.strictObject({
			location_id: locationId.describe(
				'ID of the station, such as USGS-04183500.',
			),
		}),
		FileOutputSchema,
		({ location_id }) => ({
			path: `/samples-data/summary/${segment(location_id)}`,
			query: { mimeType: 'text/csv' },
			file: `${location_id}-summary.csv`,
		}),
	),
	'quality.listLocations': operation(
		'List stations with water samples and the parameter codes measured at each.',
		z.strictObject({
			location_ids: locationId
				.array()
				.min(1)
				.optional()
				.describe('Stations, such as USGS-04183500.'),
			parameters: z
				.string()
				.trim()
				.regex(/^\d{5}$/, 'use five digits such as 00665')
				.array()
				.min(1)
				.optional()
				.describe('Parameter codes, such as 00665 for phosphorus.'),
			from: z.iso
				.date()
				.optional()
				.describe('Samples taken on or after this date.'),
			to: z.iso
				.date()
				.optional()
				.describe('Samples taken on or before this date.'),
			site_types: words
				.array()
				.min(1)
				.optional()
				.describe('Codes of the kinds of station, such as ST.'),
			area: area
				.optional()
				.describe(
					'Only stations in this box, as west, south, east and north in degrees.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.default(100)
				.describe('Results a page, up to 10000. The default is 100.'),
			cursor: words
				.optional()
				.describe(
					'next_cursor of the page before. Give the same filters again.',
				),
		}),
		SampleLocations,
		({ limit, cursor, ...a }) => ({
			path: '/samples-data/monitoring-locations',
			query: {
				...sampleFilters(a),
				pageSize: limit,
				nextToken: cursor,
				mimeType: 'application/json',
			},
		}),
	),
};

export const usgsWaterEndpoints = {
	locations: {
		search: operations['locations.search'].endpoint,
		get: operations['locations.get'].endpoint,
	},
	readings: {
		listLatest: operations['readings.listLatest'].endpoint,
		listContinuous: operations['readings.listContinuous'].endpoint,
		listDaily: operations['readings.listDaily'].endpoint,
		listLatestDaily: operations['readings.listLatestDaily'].endpoint,
		listField: operations['readings.listField'].endpoint,
		listLatestField: operations['readings.listLatestField'].endpoint,
		listAnnualPeaks: operations['readings.listAnnualPeaks'].endpoint,
		listChannels: operations['readings.listChannels'].endpoint,
	},
	series: {
		list: operations['series.list'].endpoint,
		listField: operations['series.listField'].endpoint,
		search: operations['series.search'].endpoint,
	},
	parameters: {
		search: operations['parameters.search'].endpoint,
	},
	reference: {
		listCodes: operations['reference.listCodes'].endpoint,
	},
	quality: {
		getResults: operations['quality.getResults'].endpoint,
		getSamples: operations['quality.getSamples'].endpoint,
		getProjects: operations['quality.getProjects'].endpoint,
		getSummary: operations['quality.getSummary'].endpoint,
		listLocations: operations['quality.listLocations'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type UsgsWaterEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type UsgsWaterEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const usgsWaterEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const usgsWaterEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const usgsWaterEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const usgsWaterEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
