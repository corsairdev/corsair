import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import { apiFlashRequest } from '../client';
import type { ApiFlashContext } from '../index';
import type { ApiFlashEndpointInputs } from './types';
import { apiFlashEndpointSchemas, links } from './types';

const {
	'screenshots.capture': captureSchema,
	'screenshots.download': downloadSchema,
	'quota.get': quotaSchema,
} = apiFlashEndpointSchemas;

async function capture(
	ctx: ApiFlashContext,
	input: ApiFlashEndpointInputs['screenshots.capture'],
) {
	const args = captureSchema.input.parse(input);
	const form = new URLSearchParams({ access_key: ctx.key });
	for (const [field, value] of Object.entries(args)) {
		if (value !== undefined) form.set(field, String(value));
	}
	const request = {
		method: 'POST' as const,
		url: '/v1/urltoimage',
		body: form.toString(),
		mediaType: 'application/x-www-form-urlencoded',
	};
	const values = [...form.values()];
	if (args.response_type === 'json') {
		const result = await apiFlashRequest<unknown>(
			ctx.key,
			{ ...request, requireJsonResponse: true },
			values,
		);
		return links.parse(result);
	}
	const result = await apiFlashRequest<BinaryResponse>(
		ctx.key,
		{ ...request, responseType: 'binary' },
		values,
	);
	return captureSchema.output.parse(
		toFileOutput(result.bytes, result.contentType),
	);
}

async function download(
	ctx: ApiFlashContext,
	input: ApiFlashEndpointInputs['screenshots.download'],
) {
	const { url } = downloadSchema.input.parse(input);
	const link = new URL(url);
	const query = Object.fromEntries(link.searchParams);
	if ('access_key' in query || !link.search) query.access_key = ctx.key;
	const result = await apiFlashRequest<BinaryResponse>(
		ctx.key,
		{
			method: 'GET',
			url: link.pathname,
			query,
			responseType: 'binary',
		},
		[url, ...Object.values(query)],
	);
	return downloadSchema.output.parse(
		toFileOutput(result.bytes, result.contentType, {
			filename: link.pathname.split('/').at(-1),
		}),
	);
}

async function getQuota(
	ctx: ApiFlashContext,
	input: ApiFlashEndpointInputs['quota.get'],
) {
	quotaSchema.input.parse(input);
	const result = await apiFlashRequest<unknown>(ctx.key, {
		method: 'GET',
		url: '/v1/urltoimage/quota',
		query: { access_key: ctx.key },
		requireJsonResponse: true,
	});
	return quotaSchema.output.parse(result);
}

export const apiFlashEndpoints = {
	screenshots: { capture, download },
	quota: { get: getQuota },
};
