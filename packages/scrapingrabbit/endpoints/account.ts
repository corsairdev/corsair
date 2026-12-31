import { getScrapingRabbitData } from '../client';
import type { ScrapingRabbitEndpoints } from '../index';
import {
	ScrapingRabbitEndpointInputSchemas,
	ScrapingRabbitEndpointOutputSchemas,
} from './types';

export const credits: ScrapingRabbitEndpoints['accountCredits'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'account/credits',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.accountCredits,
		ScrapingRabbitEndpointInputSchemas.accountCredits.parse(input ?? {}),
	);
