// Generated with endpoints/operation-types.ts from Accuweather's OpenAPI spec:
// one entry per operation in accuweather-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { accuweatherSchemaEntry } from './openapi-schema';
import { createAccuweatherOperation as op } from './operations';

export const accuweatherEndpointsNested = {
	adminAreas: {
		get: op('adminAreas.get'),
		list: op('adminAreas.list'),
		listByCountry: op('adminAreas.listByCountry'),
		search: op('adminAreas.search'),
		searchByCountry: op('adminAreas.searchByCountry'),
	},
	alarms: {
		list10Day: op('alarms.list10Day'),
		list15Day: op('alarms.list15Day'),
		list1Day: op('alarms.list1Day'),
		list5Day: op('alarms.list5Day'),
	},
	alerts: {
		list: op('alerts.list'),
	},
	cities: {
		autocomplete: op('cities.autocomplete'),
		autocompleteByCountry: op('cities.autocompleteByCountry'),
		listNeighbors: op('cities.listNeighbors'),
		listTop100: op('cities.listTop100'),
		listTop150: op('cities.listTop150'),
		listTop50: op('cities.listTop50'),
		listTopByRegion: op('cities.listTopByRegion'),
		lookupIp: op('cities.lookupIp'),
		search: op('cities.search'),
		searchByArea: op('cities.searchByArea'),
		searchByCoordinates: op('cities.searchByCoordinates'),
		searchByCountry: op('cities.searchByCountry'),
		translate: op('cities.translate'),
		translateByArea: op('cities.translateByArea'),
		translateByCountry: op('cities.translateByCountry'),
	},
	countries: {
		get: op('countries.get'),
		list: op('countries.list'),
		listByRegion: op('countries.listByRegion'),
	},
	currentConditions: {
		get: op('currentConditions.get'),
		listPast24Hours: op('currentConditions.listPast24Hours'),
		listRecent: op('currentConditions.listRecent'),
		listTopCities: op('currentConditions.listTopCities'),
	},
	dailyForecasts: {
		get10Day: op('dailyForecasts.get10Day'),
		get15Day: op('dailyForecasts.get15Day'),
		get1Day: op('dailyForecasts.get1Day'),
		get5Day: op('dailyForecasts.get5Day'),
		get7Day: op('dailyForecasts.get7Day'),
	},
	dailyIndices: {
		get10Day: op('dailyIndices.get10Day'),
		get10DayByGroup: op('dailyIndices.get10DayByGroup'),
		get10DayByType: op('dailyIndices.get10DayByType'),
		get15Day: op('dailyIndices.get15Day'),
		get15DayByGroup: op('dailyIndices.get15DayByGroup'),
		get15DayByType: op('dailyIndices.get15DayByType'),
		get1Day: op('dailyIndices.get1Day'),
		get1DayByGroup: op('dailyIndices.get1DayByGroup'),
		get1DayByType: op('dailyIndices.get1DayByType'),
		get5Day: op('dailyIndices.get5Day'),
		get5DayByGroup: op('dailyIndices.get5DayByGroup'),
		get5DayByType: op('dailyIndices.get5DayByType'),
		getGroup: op('dailyIndices.getGroup'),
		getType: op('dailyIndices.getType'),
		listGroups: op('dailyIndices.listGroups'),
		listTypes: op('dailyIndices.listTypes'),
	},
	hourlyForecasts: {
		get120Hour: op('hourlyForecasts.get120Hour'),
		get12Hour: op('hourlyForecasts.get12Hour'),
		get1Hour: op('hourlyForecasts.get1Hour'),
		get24Hour: op('hourlyForecasts.get24Hour'),
		get72Hour: op('hourlyForecasts.get72Hour'),
	},
	hourlyIndices: {
		get120Hour: op('hourlyIndices.get120Hour'),
		get120HourByType: op('hourlyIndices.get120HourByType'),
		get12Hour: op('hourlyIndices.get12Hour'),
		get12HourByType: op('hourlyIndices.get12HourByType'),
		get1Hour: op('hourlyIndices.get1Hour'),
		get1HourByType: op('hourlyIndices.get1HourByType'),
		get240Hour: op('hourlyIndices.get240Hour'),
		get240HourByType: op('hourlyIndices.get240HourByType'),
		get24Hour: op('hourlyIndices.get24Hour'),
		get24HourByType: op('hourlyIndices.get24HourByType'),
		get360Hour: op('hourlyIndices.get360Hour'),
		get360HourByType: op('hourlyIndices.get360HourByType'),
		get72Hour: op('hourlyIndices.get72Hour'),
		get72HourByType: op('hourlyIndices.get72HourByType'),
		getType: op('hourlyIndices.getType'),
		listTypes: op('hourlyIndices.listTypes'),
	},
	imagery: {
		getRadar1024By1024: op('imagery.getRadar1024By1024'),
		getRadar480By480: op('imagery.getRadar480By480'),
		getRadar640By480: op('imagery.getRadar640By480'),
	},
	lightning: {
		getForecast: op('lightning.getForecast'),
		listHistorical: op('lightning.listHistorical'),
		listInBounds: op('lightning.listInBounds'),
		listNearPoint: op('lightning.listNearPoint'),
	},
	locations: {
		autocomplete: op('locations.autocomplete'),
		autocompleteByCountry: op('locations.autocompleteByCountry'),
		get: op('locations.get'),
		search: op('locations.search'),
		searchByArea: op('locations.searchByArea'),
		searchByCoordinates: op('locations.searchByCoordinates'),
		searchByCountry: op('locations.searchByCountry'),
	},
	minutecast: {
		get: op('minutecast.get'),
		listColorBands: op('minutecast.listColorBands'),
		listColors: op('minutecast.listColors'),
	},
	pointsOfInterest: {
		autocomplete: op('pointsOfInterest.autocomplete'),
		autocompleteByCountry: op('pointsOfInterest.autocompleteByCountry'),
		search: op('pointsOfInterest.search'),
		searchByArea: op('pointsOfInterest.searchByArea'),
		searchByCoordinates: op('pointsOfInterest.searchByCoordinates'),
		searchByCountry: op('pointsOfInterest.searchByCountry'),
	},
	postalCodes: {
		search: op('postalCodes.search'),
		searchByCountry: op('postalCodes.searchByCountry'),
	},
	regions: {
		get: op('regions.get'),
		list: op('regions.list'),
	},
	storms: {
		getActive: op('storms.getActive'),
		getCurrentPosition: op('storms.getCurrentPosition'),
		getHistorical: op('storms.getHistorical'),
		listActive: op('storms.listActive'),
		listActiveByBasin: op('storms.listActiveByBasin'),
		listForecasts: op('storms.listForecasts'),
		listHistorical: op('storms.listHistorical'),
		listHistoricalByBasin: op('storms.listHistoricalByBasin'),
		listPositions: op('storms.listPositions'),
		listStatuses: op('storms.listStatuses'),
		listStatusesByBasin: op('storms.listStatusesByBasin'),
	},
	translations: {
		getGroup: op('translations.getGroup'),
		getLanguageByCode: op('translations.getLanguageByCode'),
		getLanguageById: op('translations.getLanguageById'),
		listGroups: op('translations.listGroups'),
		listLanguages: op('translations.listLanguages'),
	},
} as const;

export const accuweatherEndpointSchemas = {
	'adminAreas.get': accuweatherSchemaEntry('adminAreas.get'),
	'adminAreas.list': accuweatherSchemaEntry('adminAreas.list'),
	'adminAreas.listByCountry': accuweatherSchemaEntry(
		'adminAreas.listByCountry',
	),
	'adminAreas.search': accuweatherSchemaEntry('adminAreas.search'),
	'adminAreas.searchByCountry': accuweatherSchemaEntry(
		'adminAreas.searchByCountry',
	),
	'alarms.list10Day': accuweatherSchemaEntry('alarms.list10Day'),
	'alarms.list15Day': accuweatherSchemaEntry('alarms.list15Day'),
	'alarms.list1Day': accuweatherSchemaEntry('alarms.list1Day'),
	'alarms.list5Day': accuweatherSchemaEntry('alarms.list5Day'),
	'alerts.list': accuweatherSchemaEntry('alerts.list'),
	'cities.autocomplete': accuweatherSchemaEntry('cities.autocomplete'),
	'cities.autocompleteByCountry': accuweatherSchemaEntry(
		'cities.autocompleteByCountry',
	),
	'cities.listNeighbors': accuweatherSchemaEntry('cities.listNeighbors'),
	'cities.listTop100': accuweatherSchemaEntry('cities.listTop100'),
	'cities.listTop150': accuweatherSchemaEntry('cities.listTop150'),
	'cities.listTop50': accuweatherSchemaEntry('cities.listTop50'),
	'cities.listTopByRegion': accuweatherSchemaEntry('cities.listTopByRegion'),
	'cities.lookupIp': accuweatherSchemaEntry('cities.lookupIp'),
	'cities.search': accuweatherSchemaEntry('cities.search'),
	'cities.searchByArea': accuweatherSchemaEntry('cities.searchByArea'),
	'cities.searchByCoordinates': accuweatherSchemaEntry(
		'cities.searchByCoordinates',
	),
	'cities.searchByCountry': accuweatherSchemaEntry('cities.searchByCountry'),
	'cities.translate': accuweatherSchemaEntry('cities.translate'),
	'cities.translateByArea': accuweatherSchemaEntry('cities.translateByArea'),
	'cities.translateByCountry': accuweatherSchemaEntry(
		'cities.translateByCountry',
	),
	'countries.get': accuweatherSchemaEntry('countries.get'),
	'countries.list': accuweatherSchemaEntry('countries.list'),
	'countries.listByRegion': accuweatherSchemaEntry('countries.listByRegion'),
	'currentConditions.get': accuweatherSchemaEntry('currentConditions.get'),
	'currentConditions.listPast24Hours': accuweatherSchemaEntry(
		'currentConditions.listPast24Hours',
	),
	'currentConditions.listRecent': accuweatherSchemaEntry(
		'currentConditions.listRecent',
	),
	'currentConditions.listTopCities': accuweatherSchemaEntry(
		'currentConditions.listTopCities',
	),
	'dailyForecasts.get10Day': accuweatherSchemaEntry('dailyForecasts.get10Day'),
	'dailyForecasts.get15Day': accuweatherSchemaEntry('dailyForecasts.get15Day'),
	'dailyForecasts.get1Day': accuweatherSchemaEntry('dailyForecasts.get1Day'),
	'dailyForecasts.get5Day': accuweatherSchemaEntry('dailyForecasts.get5Day'),
	'dailyForecasts.get7Day': accuweatherSchemaEntry('dailyForecasts.get7Day'),
	'dailyIndices.get10Day': accuweatherSchemaEntry('dailyIndices.get10Day'),
	'dailyIndices.get10DayByGroup': accuweatherSchemaEntry(
		'dailyIndices.get10DayByGroup',
	),
	'dailyIndices.get10DayByType': accuweatherSchemaEntry(
		'dailyIndices.get10DayByType',
	),
	'dailyIndices.get15Day': accuweatherSchemaEntry('dailyIndices.get15Day'),
	'dailyIndices.get15DayByGroup': accuweatherSchemaEntry(
		'dailyIndices.get15DayByGroup',
	),
	'dailyIndices.get15DayByType': accuweatherSchemaEntry(
		'dailyIndices.get15DayByType',
	),
	'dailyIndices.get1Day': accuweatherSchemaEntry('dailyIndices.get1Day'),
	'dailyIndices.get1DayByGroup': accuweatherSchemaEntry(
		'dailyIndices.get1DayByGroup',
	),
	'dailyIndices.get1DayByType': accuweatherSchemaEntry(
		'dailyIndices.get1DayByType',
	),
	'dailyIndices.get5Day': accuweatherSchemaEntry('dailyIndices.get5Day'),
	'dailyIndices.get5DayByGroup': accuweatherSchemaEntry(
		'dailyIndices.get5DayByGroup',
	),
	'dailyIndices.get5DayByType': accuweatherSchemaEntry(
		'dailyIndices.get5DayByType',
	),
	'dailyIndices.getGroup': accuweatherSchemaEntry('dailyIndices.getGroup'),
	'dailyIndices.getType': accuweatherSchemaEntry('dailyIndices.getType'),
	'dailyIndices.listGroups': accuweatherSchemaEntry('dailyIndices.listGroups'),
	'dailyIndices.listTypes': accuweatherSchemaEntry('dailyIndices.listTypes'),
	'hourlyForecasts.get120Hour': accuweatherSchemaEntry(
		'hourlyForecasts.get120Hour',
	),
	'hourlyForecasts.get12Hour': accuweatherSchemaEntry(
		'hourlyForecasts.get12Hour',
	),
	'hourlyForecasts.get1Hour': accuweatherSchemaEntry(
		'hourlyForecasts.get1Hour',
	),
	'hourlyForecasts.get24Hour': accuweatherSchemaEntry(
		'hourlyForecasts.get24Hour',
	),
	'hourlyForecasts.get72Hour': accuweatherSchemaEntry(
		'hourlyForecasts.get72Hour',
	),
	'hourlyIndices.get120Hour': accuweatherSchemaEntry(
		'hourlyIndices.get120Hour',
	),
	'hourlyIndices.get120HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get120HourByType',
	),
	'hourlyIndices.get12Hour': accuweatherSchemaEntry('hourlyIndices.get12Hour'),
	'hourlyIndices.get12HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get12HourByType',
	),
	'hourlyIndices.get1Hour': accuweatherSchemaEntry('hourlyIndices.get1Hour'),
	'hourlyIndices.get1HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get1HourByType',
	),
	'hourlyIndices.get240Hour': accuweatherSchemaEntry(
		'hourlyIndices.get240Hour',
	),
	'hourlyIndices.get240HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get240HourByType',
	),
	'hourlyIndices.get24Hour': accuweatherSchemaEntry('hourlyIndices.get24Hour'),
	'hourlyIndices.get24HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get24HourByType',
	),
	'hourlyIndices.get360Hour': accuweatherSchemaEntry(
		'hourlyIndices.get360Hour',
	),
	'hourlyIndices.get360HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get360HourByType',
	),
	'hourlyIndices.get72Hour': accuweatherSchemaEntry('hourlyIndices.get72Hour'),
	'hourlyIndices.get72HourByType': accuweatherSchemaEntry(
		'hourlyIndices.get72HourByType',
	),
	'hourlyIndices.getType': accuweatherSchemaEntry('hourlyIndices.getType'),
	'hourlyIndices.listTypes': accuweatherSchemaEntry('hourlyIndices.listTypes'),
	'imagery.getRadar1024By1024': accuweatherSchemaEntry(
		'imagery.getRadar1024By1024',
	),
	'imagery.getRadar480By480': accuweatherSchemaEntry(
		'imagery.getRadar480By480',
	),
	'imagery.getRadar640By480': accuweatherSchemaEntry(
		'imagery.getRadar640By480',
	),
	'lightning.getForecast': accuweatherSchemaEntry('lightning.getForecast'),
	'lightning.listHistorical': accuweatherSchemaEntry(
		'lightning.listHistorical',
	),
	'lightning.listInBounds': accuweatherSchemaEntry('lightning.listInBounds'),
	'lightning.listNearPoint': accuweatherSchemaEntry('lightning.listNearPoint'),
	'locations.autocomplete': accuweatherSchemaEntry('locations.autocomplete'),
	'locations.autocompleteByCountry': accuweatherSchemaEntry(
		'locations.autocompleteByCountry',
	),
	'locations.get': accuweatherSchemaEntry('locations.get'),
	'locations.search': accuweatherSchemaEntry('locations.search'),
	'locations.searchByArea': accuweatherSchemaEntry('locations.searchByArea'),
	'locations.searchByCoordinates': accuweatherSchemaEntry(
		'locations.searchByCoordinates',
	),
	'locations.searchByCountry': accuweatherSchemaEntry(
		'locations.searchByCountry',
	),
	'minutecast.get': accuweatherSchemaEntry('minutecast.get'),
	'minutecast.listColorBands': accuweatherSchemaEntry(
		'minutecast.listColorBands',
	),
	'minutecast.listColors': accuweatherSchemaEntry('minutecast.listColors'),
	'pointsOfInterest.autocomplete': accuweatherSchemaEntry(
		'pointsOfInterest.autocomplete',
	),
	'pointsOfInterest.autocompleteByCountry': accuweatherSchemaEntry(
		'pointsOfInterest.autocompleteByCountry',
	),
	'pointsOfInterest.search': accuweatherSchemaEntry('pointsOfInterest.search'),
	'pointsOfInterest.searchByArea': accuweatherSchemaEntry(
		'pointsOfInterest.searchByArea',
	),
	'pointsOfInterest.searchByCoordinates': accuweatherSchemaEntry(
		'pointsOfInterest.searchByCoordinates',
	),
	'pointsOfInterest.searchByCountry': accuweatherSchemaEntry(
		'pointsOfInterest.searchByCountry',
	),
	'postalCodes.search': accuweatherSchemaEntry('postalCodes.search'),
	'postalCodes.searchByCountry': accuweatherSchemaEntry(
		'postalCodes.searchByCountry',
	),
	'regions.get': accuweatherSchemaEntry('regions.get'),
	'regions.list': accuweatherSchemaEntry('regions.list'),
	'storms.getActive': accuweatherSchemaEntry('storms.getActive'),
	'storms.getCurrentPosition': accuweatherSchemaEntry(
		'storms.getCurrentPosition',
	),
	'storms.getHistorical': accuweatherSchemaEntry('storms.getHistorical'),
	'storms.listActive': accuweatherSchemaEntry('storms.listActive'),
	'storms.listActiveByBasin': accuweatherSchemaEntry(
		'storms.listActiveByBasin',
	),
	'storms.listForecasts': accuweatherSchemaEntry('storms.listForecasts'),
	'storms.listHistorical': accuweatherSchemaEntry('storms.listHistorical'),
	'storms.listHistoricalByBasin': accuweatherSchemaEntry(
		'storms.listHistoricalByBasin',
	),
	'storms.listPositions': accuweatherSchemaEntry('storms.listPositions'),
	'storms.listStatuses': accuweatherSchemaEntry('storms.listStatuses'),
	'storms.listStatusesByBasin': accuweatherSchemaEntry(
		'storms.listStatusesByBasin',
	),
	'translations.getGroup': accuweatherSchemaEntry('translations.getGroup'),
	'translations.getLanguageByCode': accuweatherSchemaEntry(
		'translations.getLanguageByCode',
	),
	'translations.getLanguageById': accuweatherSchemaEntry(
		'translations.getLanguageById',
	),
	'translations.listGroups': accuweatherSchemaEntry('translations.listGroups'),
	'translations.listLanguages': accuweatherSchemaEntry(
		'translations.listLanguages',
	),
} satisfies RequiredPluginEndpointSchemas<typeof accuweatherEndpointsNested>;

export const accuweatherEndpointMeta = {
	'adminAreas.get': {
		riskLevel: 'read',
		description:
			'Administrative area search by country code and administrative area code.',
	},
	'adminAreas.list': {
		riskLevel: 'read',
		description: 'Administrative area list.',
	},
	'adminAreas.listByCountry': {
		riskLevel: 'read',
		description: 'Administrative area list by country code.',
	},
	'adminAreas.search': {
		riskLevel: 'read',
		description: 'Administrative area search by text string.',
	},
	'adminAreas.searchByCountry': {
		riskLevel: 'read',
		description: 'Administrative area search by country code and text string.',
	},
	'alarms.list10Day': {
		riskLevel: 'read',
		description: '10 days by location key.',
	},
	'alarms.list15Day': {
		riskLevel: 'read',
		description: '15 days by location key.',
	},
	'alarms.list1Day': {
		riskLevel: 'read',
		description: '1 day by location key.',
	},
	'alarms.list5Day': {
		riskLevel: 'read',
		description: '5 days by location key.',
	},
	'alerts.list': {
		riskLevel: 'read',
		description: 'Goverment-issued alerts by location key.',
	},
	'cities.autocomplete': {
		riskLevel: 'read',
		description: 'Autocomplete for cities.',
	},
	'cities.autocompleteByCountry': {
		riskLevel: 'read',
		description: 'Autocomplete for cities by country code.',
	},
	'cities.listNeighbors': {
		riskLevel: 'read',
		description: 'Neighboring location data by location key.',
	},
	'cities.listTop100': {
		riskLevel: 'read',
		description: 'Returns location data for the top 100 cities, worldwide.',
	},
	'cities.listTop150': {
		riskLevel: 'read',
		description: 'Returns location data for the top 150 cities, worldwide.',
	},
	'cities.listTop50': {
		riskLevel: 'read',
		description: 'Returns location data for the top 50 cities, worldwide.',
	},
	'cities.listTopByRegion': {
		riskLevel: 'read',
		description: 'Top cities list by region.',
	},
	'cities.lookupIp': {
		riskLevel: 'read',
		description: 'Cities search by IP address.',
	},
	'cities.search': {
		riskLevel: 'read',
		description: 'Provide a **city name** to return location data.',
	},
	'cities.searchByArea': {
		riskLevel: 'read',
		description: 'City search by country code and administrative code.',
	},
	'cities.searchByCoordinates': {
		riskLevel: 'read',
		description: 'Cities search by geoposition.',
	},
	'cities.searchByCountry': {
		riskLevel: 'read',
		description: 'City search by country code.',
	},
	'cities.translate': {
		riskLevel: 'read',
		description: 'City translation by city name.',
	},
	'cities.translateByArea': {
		riskLevel: 'read',
		description:
			'City translation by country code, admin code, and name search.',
	},
	'cities.translateByCountry': {
		riskLevel: 'read',
		description: 'City translation by country code and city name.',
	},
	'countries.get': {
		riskLevel: 'read',
		description: 'Country by region code and country code.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'This endpoint returns a list of available countries.',
	},
	'countries.listByRegion': {
		riskLevel: 'read',
		description: 'Countries list by region code.',
	},
	'currentConditions.get': {
		riskLevel: 'read',
		description: 'Current conditions by location key.',
	},
	'currentConditions.listPast24Hours': {
		riskLevel: 'read',
		description:
			'Historical current conditions for past 24 hours by location key.',
	},
	'currentConditions.listRecent': {
		riskLevel: 'read',
		description:
			'Historical current conditions for past 6 hours by location key.',
	},
	'currentConditions.listTopCities': {
		riskLevel: 'read',
		description: 'Current conditions for top cities.',
	},
	'dailyForecasts.get10Day': {
		riskLevel: 'read',
		description: '10 days by location key.',
	},
	'dailyForecasts.get15Day': {
		riskLevel: 'read',
		description: '15 days by location key.',
	},
	'dailyForecasts.get1Day': {
		riskLevel: 'read',
		description: '1 day by location key.',
	},
	'dailyForecasts.get5Day': {
		riskLevel: 'read',
		description: '5 days by location key.',
	},
	'dailyForecasts.get7Day': {
		riskLevel: 'read',
		description: '7 days by location key.',
	},
	'dailyIndices.get10Day': {
		riskLevel: 'read',
		description: '10 days by location key.',
	},
	'dailyIndices.get10DayByGroup': {
		riskLevel: 'read',
		description: '10 days by location key and group id.',
	},
	'dailyIndices.get10DayByType': {
		riskLevel: 'read',
		description: '10 days by location key and index id.',
	},
	'dailyIndices.get15Day': {
		riskLevel: 'read',
		description: '15 days by location key.',
	},
	'dailyIndices.get15DayByGroup': {
		riskLevel: 'read',
		description: '15 days by location key and group id.',
	},
	'dailyIndices.get15DayByType': {
		riskLevel: 'read',
		description: '15 days by location key and index id.',
	},
	'dailyIndices.get1Day': {
		riskLevel: 'read',
		description: '1 day by location key.',
	},
	'dailyIndices.get1DayByGroup': {
		riskLevel: 'read',
		description: '1 day by location key and group Id.',
	},
	'dailyIndices.get1DayByType': {
		riskLevel: 'read',
		description: '1 day by location key and index Id.',
	},
	'dailyIndices.get5Day': {
		riskLevel: 'read',
		description: '5 days by location key.',
	},
	'dailyIndices.get5DayByGroup': {
		riskLevel: 'read',
		description: '5 days by location key and group id.',
	},
	'dailyIndices.get5DayByType': {
		riskLevel: 'read',
		description: '5 days by location key and index id.',
	},
	'dailyIndices.getGroup': {
		riskLevel: 'read',
		description: 'Index metadata by group id.',
	},
	'dailyIndices.getType': {
		riskLevel: 'read',
		description: 'Index metadata by index Id.',
	},
	'dailyIndices.listGroups': {
		riskLevel: 'read',
		description: 'Returns a list of all index groups.',
	},
	'dailyIndices.listTypes': {
		riskLevel: 'read',
		description: 'Returns all indices and associated metadata.',
	},
	'hourlyForecasts.get120Hour': {
		riskLevel: 'read',
		description: '120 hours by location key.',
	},
	'hourlyForecasts.get12Hour': {
		riskLevel: 'read',
		description: '12 hours by location key.',
	},
	'hourlyForecasts.get1Hour': {
		riskLevel: 'read',
		description: '1 hour by location key.',
	},
	'hourlyForecasts.get24Hour': {
		riskLevel: 'read',
		description: '24 hours by location key.',
	},
	'hourlyForecasts.get72Hour': {
		riskLevel: 'read',
		description: '72 hours by location key.',
	},
	'hourlyIndices.get120Hour': {
		riskLevel: 'read',
		description: '120 hours by location key.',
	},
	'hourlyIndices.get120HourByType': {
		riskLevel: 'read',
		description: '120 hours by location key and index id.',
	},
	'hourlyIndices.get12Hour': {
		riskLevel: 'read',
		description: '12 hours by location key.',
	},
	'hourlyIndices.get12HourByType': {
		riskLevel: 'read',
		description: '12 hours by location key and index id.',
	},
	'hourlyIndices.get1Hour': {
		riskLevel: 'read',
		description: '1 hour by location key.',
	},
	'hourlyIndices.get1HourByType': {
		riskLevel: 'read',
		description: '1 hour by location key and index id.',
	},
	'hourlyIndices.get240Hour': {
		riskLevel: 'read',
		description: '🔒 240 hours by location key.',
	},
	'hourlyIndices.get240HourByType': {
		riskLevel: 'read',
		description: '🔒 240 hours by location key and index id.',
	},
	'hourlyIndices.get24Hour': {
		riskLevel: 'read',
		description: '24 hours by location key.',
	},
	'hourlyIndices.get24HourByType': {
		riskLevel: 'read',
		description: '24 hours by location key and index id.',
	},
	'hourlyIndices.get360Hour': {
		riskLevel: 'read',
		description: '🔒 360 hours by location key.',
	},
	'hourlyIndices.get360HourByType': {
		riskLevel: 'read',
		description: '🔒 360 hours by location key and index id.',
	},
	'hourlyIndices.get72Hour': {
		riskLevel: 'read',
		description: '72 hours by location key.',
	},
	'hourlyIndices.get72HourByType': {
		riskLevel: 'read',
		description: '72 hours by location key and index id.',
	},
	'hourlyIndices.getType': {
		riskLevel: 'read',
		description: 'Hourly index metadata by index Id.',
	},
	'hourlyIndices.listTypes': {
		riskLevel: 'read',
		description: 'Hourly index metadata.',
	},
	'imagery.getRadar1024By1024': {
		riskLevel: 'read',
		description: '1024x1024 radar and satellite images by location key.',
	},
	'imagery.getRadar480By480': {
		riskLevel: 'read',
		description: '480x480 radar and satellite images by location key.',
	},
	'imagery.getRadar640By480': {
		riskLevel: 'read',
		description: '640x480 radar and satellite images by location key.',
	},
	'lightning.getForecast': {
		riskLevel: 'read',
		description: '🔒 Lightning forecasts by latitude/longitude.',
	},
	'lightning.listHistorical': {
		riskLevel: 'read',
		description:
			'🔒 Historical daily lightning strikes by latitude/longitude and distance radius.',
	},
	'lightning.listInBounds': {
		riskLevel: 'read',
		description: '🔒 Lightning strikes by time interval and bounding box.',
	},
	'lightning.listNearPoint': {
		riskLevel: 'read',
		description:
			'🔒 Lightning strikes by time interval, latitude/longitude and distance radius.',
	},
	'locations.autocomplete': {
		riskLevel: 'read',
		description: 'Autocomplete for cities and points of interest.',
	},
	'locations.autocompleteByCountry': {
		riskLevel: 'read',
		description: 'Autocomplete by country code.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Location search by location key.',
	},
	'locations.search': {
		riskLevel: 'read',
		description:
			'Specify a **city name**, [**postal code**](https://developer.accuweather.com/documentation/locations-info#postal-codes) or [**point of interest**](https://developer.accuweather.com/documentation/point-of-interest-types) to return location data.',
	},
	'locations.searchByArea': {
		riskLevel: 'read',
		description: 'Location search by country code and administrative code.',
	},
	'locations.searchByCoordinates': {
		riskLevel: 'read',
		description: 'Location search by geoposition.',
	},
	'locations.searchByCountry': {
		riskLevel: 'read',
		description: 'Location search by country code.',
	},
	'minutecast.get': {
		riskLevel: 'read',
		description: '1 minute forecasts by latitude/longitude.',
	},
	'minutecast.listColorBands': {
		riskLevel: 'read',
		description: 'Simplified color codes.',
	},
	'minutecast.listColors': {
		riskLevel: 'read',
		description: 'Color codes from AccuWeather.',
	},
	'pointsOfInterest.autocomplete': {
		riskLevel: 'read',
		description: 'Autocomplete for points of interest.',
	},
	'pointsOfInterest.autocompleteByCountry': {
		riskLevel: 'read',
		description: 'Autocomplete for points of interest by country code.',
	},
	'pointsOfInterest.search': {
		riskLevel: 'read',
		description: 'Point of interest search.',
	},
	'pointsOfInterest.searchByArea': {
		riskLevel: 'read',
		description: 'Point of interest by country code and administrative code.',
	},
	'pointsOfInterest.searchByCoordinates': {
		riskLevel: 'read',
		description: 'Point of interest by latitude, longitude.',
	},
	'pointsOfInterest.searchByCountry': {
		riskLevel: 'read',
		description: 'Point of interest by country code.',
	},
	'postalCodes.search': {
		riskLevel: 'read',
		description:
			'Specify a [postal code](https://developer.accuweather.com/documentation/locations-info#postal-codes) to search for a specific location.',
	},
	'postalCodes.searchByCountry': {
		riskLevel: 'read',
		description: 'Postal code search by country code.',
	},
	'regions.get': {
		riskLevel: 'read',
		description:
			'Returns data about a specific [region](https://developer.accuweather.com/documentation/regions-and-countries).',
	},
	'regions.list': {
		riskLevel: 'read',
		description:
			'List of all available [regions](https://developer.accuweather.com/documentation/regions-and-countries).',
	},
	'storms.getActive': {
		riskLevel: 'read',
		description: 'Active government-issued storms by basin and government Id.',
	},
	'storms.getCurrentPosition': {
		riskLevel: 'read',
		description:
			'Current position of government-issued storm by year, basin, and government Id.',
	},
	'storms.getHistorical': {
		riskLevel: 'read',
		description: 'Government-issued storms by year, basin, and government Id.',
	},
	'storms.listActive': {
		riskLevel: 'read',
		description: 'Active government-issued storms.',
	},
	'storms.listActiveByBasin': {
		riskLevel: 'read',
		description: 'Active government-issued storms by basin.',
	},
	'storms.listForecasts': {
		riskLevel: 'read',
		description:
			'Forecasts of government-issued storm by year, basin, and government Id.',
	},
	'storms.listHistorical': {
		riskLevel: 'read',
		description: 'Government-issued storms by year.',
	},
	'storms.listHistoricalByBasin': {
		riskLevel: 'read',
		description: 'Government-issued storms by year and basin.',
	},
	'storms.listPositions': {
		riskLevel: 'read',
		description:
			'Positions of government-issued storm by year, basin, and government Id.',
	},
	'storms.listStatuses': {
		riskLevel: 'read',
		description: 'Statuses for government-issued storms.',
	},
	'storms.listStatusesByBasin': {
		riskLevel: 'read',
		description: 'Statuses for government-issued storms by basin.',
	},
	'translations.getGroup': {
		riskLevel: 'read',
		description: 'Translations by group id.',
	},
	'translations.getLanguageByCode': {
		riskLevel: 'read',
		description: 'Language id by language code.',
	},
	'translations.getLanguageById': {
		riskLevel: 'read',
		description: 'Language code by language id.',
	},
	'translations.listGroups': {
		riskLevel: 'read',
		description: 'Returns a list of available translation groups.',
	},
	'translations.listLanguages': {
		riskLevel: 'read',
		description: 'Returns a list of all available languages.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof accuweatherEndpointsNested
>;
