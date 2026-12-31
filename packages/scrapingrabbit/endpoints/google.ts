import { getScrapingRabbitData } from '../client';
import type { ScrapingRabbitEndpoints } from '../index';
import {
	ScrapingRabbitEndpointInputSchemas,
	ScrapingRabbitEndpointOutputSchemas,
} from './types';

export const searchLight: ScrapingRabbitEndpoints['googleSearchLight'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'google/search/light',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.googleSearchLight,
		ScrapingRabbitEndpointInputSchemas.googleSearchLight.parse(input),
	);

export const mapsSearch: ScrapingRabbitEndpoints['googleMapsSearch'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'google/maps',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.googleMapsSearch,
		ScrapingRabbitEndpointInputSchemas.googleMapsSearch.parse(input),
	);

export const mapsPlace: ScrapingRabbitEndpoints['googleMapsPlace'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'google/maps/place',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.googleMapsPlace,
		ScrapingRabbitEndpointInputSchemas.googleMapsPlace.parse(input),
	);

export const mapsReviews: ScrapingRabbitEndpoints['googleMapsReviews'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'google/maps/reviews',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.googleMapsReviews,
		ScrapingRabbitEndpointInputSchemas.googleMapsReviews.parse(input),
	);
