import { makeRizamoRequest } from '../client';
import type { RizamoEndpoints } from '../index';
import { logCall } from './log';
import type { MediaCreateResponse, MediaGetResponse } from './types';

/** POST /v1/media */
export const create: RizamoEndpoints['mediaCreate'] = async (ctx, input) => {
	const { idempotencyKey, ...body } = input;
	const answer = await makeRizamoRequest<MediaCreateResponse>(ctx.key, {
		method: 'POST',
		url: 'media',
		body,
		idempotencyKey,
	});
	await logCall(ctx, 'media.create', body);
	return answer;
};

/** GET /v1/media/{id} */
export const get: RizamoEndpoints['mediaGet'] = async (ctx, input) => {
	const answer = await makeRizamoRequest<MediaGetResponse>(ctx.key, {
		method: 'GET',
		url: 'media/{id}',
		path: { id: input.id },
	});
	await logCall(ctx, 'media.get', input);
	return answer;
};
