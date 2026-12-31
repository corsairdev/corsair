import { getScrapingRabbitData } from '../client';
import type { ScrapingRabbitEndpoints } from '../index';
import {
	ScrapingRabbitEndpointInputSchemas,
	ScrapingRabbitEndpointOutputSchemas,
} from './types';

export const profile: ScrapingRabbitEndpoints['tiktokProfile'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'tiktok/profile',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.tiktokProfile,
		ScrapingRabbitEndpointInputSchemas.tiktokProfile.parse(input),
	);
