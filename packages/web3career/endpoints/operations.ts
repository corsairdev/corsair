import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { Web3CareerContext } from '../index';
import { asRecord, maskOutput } from '../privacy';
import {
	getWeb3CareerInputSchema,
	getWeb3CareerOutputSchema,
	web3careerInputFields,
	web3careerOperationFor,
} from './openapi-schema';
import type {
	Web3CareerOperationId,
	Web3CareerOperationInputs,
	Web3CareerOperationOutputs,
} from './operation-types';

function hasRssRoot(xml: string) {
	const prolog = /\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->)/gy;
	let rootOffset = 0;
	while (prolog.test(xml)) rootOffset = prolog.lastIndex;
	return /^\s*<rss(?:\s|>)/.test(xml.slice(rootOffset));
}

export function createWeb3CareerOperation<Id extends Web3CareerOperationId>(
	id: Id,
): CorsairEndpoint<
	Web3CareerContext,
	Web3CareerOperationInputs[Id],
	Web3CareerOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = web3careerOperationFor(id);
		const parsed = getWeb3CareerInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const message = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const path = issue.path.join('.') || 'input';
					if (issue.code === 'unrecognized_keys') {
						const root = asRecord(operation.input.properties);
						let shape = { properties: root } as Record<string, unknown>;
						for (const segment of issue.path) {
							shape =
								typeof segment === 'number'
									? asRecord(shape.items)
									: asRecord(asRecord(shape.properties)[String(segment)]);
						}
						const allowed = Object.keys(asRecord(shape.properties)).join(', ');
						return `${path}: unrecognized input fields. Accepted fields: ${allowed || 'see the operation schema'}`;
					}
					return `${path}: ${issue.message}`;
				})
				.join('; ');
			throw new Error(`Invalid Web3Career input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const url = new URL(operation.path, API_ORIGIN);
		url.searchParams.set('token', token);
		for (const { name, wire } of web3careerInputFields(id)) {
			const value = parsed.data[name];
			if (value !== undefined) url.searchParams.set(wire, String(value));
		}
		const rss = id === 'jobs.rss';
		const response = await send(
			url,
			{
				method: 'GET',
				headers: {
					Accept: rss
						? 'application/rss+xml, application/xml'
						: 'application/json',
				},
			},
			true,
		);
		if (!response.ok) {
			const raw = await readBody(response).catch(() => undefined);
			throw providerError('GET', operation.path, response, raw, [
				{ text: token, exact: false },
			]);
		}

		// The wire branch determines the shape before the operation schema validates it.
		let data: unknown;
		if (rss) {
			const raw = await response.text();
			if (!hasRssRoot(raw))
				throw new Error('Web3 Career returned an invalid RSS feed');
			const safe = raw
				.replaceAll(token, '[REDACTED]')
				.replaceAll(
					encodeURIComponent(token.replace(/\p{Surrogate}/gu, '\uFFFD')),
					'[REDACTED]',
				);
			data = {
				text: safe,
				contentType:
					response.headers.get('Content-Type') ?? 'application/rss+xml',
			};
		} else {
			const raw = await readBody(response);
			if (!Array.isArray(raw))
				throw new Error('Web3 Career returned an invalid jobs response');
			const jobs = raw.find(Array.isArray) ?? raw;
			const invalid = jobs.some(
				(job) => job === null || typeof job !== 'object' || Array.isArray(job),
			);
			if (invalid) throw new Error('Web3 Career returned an invalid jobs list');
			data = {
				jobs: jobs.map((job) => {
					const masked = asRecord(maskOutput(job, token));
					const original = asRecord(job);
					const applyUrl = original.apply_url;
					if (typeof applyUrl === 'string') {
						if (
							applyUrl.includes(token) ||
							applyUrl.includes(
								encodeURIComponent(token.replace(/\p{Surrogate}/gu, '\uFFFD')),
							)
						)
							throw new Error('Web3 Career returned an unsafe attribution URL');
						// The provider requires preserving this exact URL for attribution.
						masked.apply_url = applyUrl;
					}
					return masked;
				}),
			};
		}
		const result = getWeb3CareerOutputSchema(id).safeParse(data);
		if (result.success) return result.data as Web3CareerOperationOutputs[Id];
		throw new Error(
			`Web3 Career ${id} response did not match its documented schema`,
		);
	};
}
