import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { makeL2sRequest } from '../client';
import type { L2sEndpoints } from '../index';
import type { ShortenInput } from './types';
import { L2sEndpointInputSchemas, L2sEndpointOutputSchemas } from './types';

function shortenBody(input: ShortenInput): Record<string, unknown> {
	const body: Record<string, unknown> = { url: input.url };
	if (input.customKey !== undefined) body.customKey = input.customKey;
	if (input.title !== undefined) body.title = input.title;
	if (input.tags !== undefined) body.tags = input.tags;
	if (input.utmSource !== undefined) body.utmSource = input.utmSource;
	if (input.utmMedium !== undefined) body.utmMedium = input.utmMedium;
	if (input.utmCampaign !== undefined) body.utmCampaign = input.utmCampaign;
	if (input.utmTerm !== undefined) body.utmTerm = input.utmTerm;
	if (input.utmContent !== undefined) body.utmContent = input.utmContent;
	return body;
}

/** POST /url — creates a short link. The destination URL is not logged. */
export const shorten: L2sEndpoints['shorten'] = async (ctx, rawInput) => {
	if (!ctx.key) {
		throw new AuthMissingError('l2s', 'api_key');
	}

	const input = L2sEndpointInputSchemas.shorten.parse(rawInput);
	const response = L2sEndpointOutputSchemas.shorten.parse(
		await makeL2sRequest('/url', ctx.key, {
			method: 'POST',
			body: shortenBody(input),
		}),
	);

	await logEventFromContext(ctx, 'l2s.urls.shorten', {}, 'completed');
	return response;
};

/** GET /url/{id} */
export const get: L2sEndpoints['get'] = async (ctx, rawInput) => {
	if (!ctx.key) {
		throw new AuthMissingError('l2s', 'api_key');
	}

	const input = L2sEndpointInputSchemas.get.parse(rawInput);
	const response = L2sEndpointOutputSchemas.get.parse(
		await makeL2sRequest(`/url/${encodeURIComponent(input.id)}`, ctx.key),
	);

	await logEventFromContext(ctx, 'l2s.urls.get', { id: input.id }, 'completed');
	return response;
};

/**
 * GET /url with optional `page` and `page_size`.
 * The published L2S toolkit lists links this way; the vendor OpenAPI page
 * for listing is not published alongside POST /url and GET /url/{id}.
 */
export const list: L2sEndpoints['list'] = async (ctx, rawInput) => {
	if (!ctx.key) {
		throw new AuthMissingError('l2s', 'api_key');
	}

	const input = L2sEndpointInputSchemas.list.parse(rawInput ?? {});
	const response = L2sEndpointOutputSchemas.list.parse(
		await makeL2sRequest('/url', ctx.key, {
			query: {
				page: input.page,
				page_size: input.pageSize,
			},
		}),
	);

	await logEventFromContext(
		ctx,
		'l2s.urls.list',
		{ page: input.page, pageSize: input.pageSize },
		'completed',
	);
	return response;
};
