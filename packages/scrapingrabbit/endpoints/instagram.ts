import { getScrapingRabbitData } from '../client';
import type { ScrapingRabbitEndpoints } from '../index';
import {
	ScrapingRabbitEndpointInputSchemas,
	ScrapingRabbitEndpointOutputSchemas,
} from './types';

export const profile: ScrapingRabbitEndpoints['instagramProfile'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'instagram/profile',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.instagramProfile,
		ScrapingRabbitEndpointInputSchemas.instagramProfile.parse(input),
	);
