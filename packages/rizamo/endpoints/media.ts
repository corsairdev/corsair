import type { RizamoEndpoints } from '../index';
import { call } from './call';
import { logCall } from './log';

/** POST /v1/media */
export const create: RizamoEndpoints['mediaCreate'] = async (ctx, input) => {
	const answer = await call(
		ctx,
		'mediaCreate',
		input,
		({ idempotencyKey, ...body }) => ({
			method: 'POST',
			url: 'media',
			body,
			idempotencyKey,
		}),
	);
	await logCall(ctx, 'media.create', input);
	return answer;
};

/** GET /v1/media/{id} */
export const get: RizamoEndpoints['mediaGet'] = async (ctx, input) => {
	const answer = await call(ctx, 'mediaGet', input, ({ id }) => ({
		method: 'GET',
		url: 'media/{id}',
		path: { id },
	}));
	await logCall(ctx, 'media.get', input);
	return answer;
};
