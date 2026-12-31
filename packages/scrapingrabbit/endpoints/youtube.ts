import { getScrapingRabbitData } from '../client';
import type { ScrapingRabbitEndpoints } from '../index';
import {
	ScrapingRabbitEndpointInputSchemas,
	ScrapingRabbitEndpointOutputSchemas,
} from './types';

export const transcript: ScrapingRabbitEndpoints['youtubeTranscript'] = async (
	ctx,
	input,
) =>
	getScrapingRabbitData(
		'youtube/transcript',
		ctx.key,
		ScrapingRabbitEndpointOutputSchemas.youtubeTranscript,
		ScrapingRabbitEndpointInputSchemas.youtubeTranscript.parse(input),
	);
