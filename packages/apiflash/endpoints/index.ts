import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import { apiFlashRequest, stripAccessKeys } from '../client';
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
	const values = [
		args.url,
		args.js,
		args.css,
		args.cookies,
		args.headers,
		args.element && !/^[A-Za-z][A-Za-z0-9-]*$/.test(args.element)
			? args.element
			: undefined,
	].filter((value): value is string => typeof value === 'string');
	if (args.response_type === 'json') {
		const result = await apiFlashRequest<unknown>(
			ctx.key,
			{ ...request, requireJsonResponse: true },
			values,
		);
		const parsed = links.parse(result);
		return {
			url: parsed.url == null ? parsed.url : stripAccessKeys(parsed.url),
			extracted_html:
				parsed.extracted_html == null
					? parsed.extracted_html
					: stripAccessKeys(parsed.extracted_html),
			extracted_text:
				parsed.extracted_text == null
					? parsed.extracted_text
					: stripAccessKeys(parsed.extracted_text),
		};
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
	const link = new URL(stripAccessKeys(url));
	const query = Object.fromEntries(
		[...link.searchParams].filter(
			([name]) => name.toLowerCase() !== 'access_key',
		),
	);
	query.access_key = ctx.key;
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
