import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export const SCREENSHOTFYI_API_BASE = 'https://screenshot.fyi';

const config: OpenAPIConfig = {
	BASE: SCREENSHOTFYI_API_BASE,
	VERSION: '1',
	WITH_CREDENTIALS: false,
	CREDENTIALS: 'omit',
	HEADERS: { Accept: 'application/json' },
};

function strip(error: unknown): never {
	if (error instanceof ApiError) {
		throw Object.assign(error, {
			message: `Screenshot.fyi request failed with status ${error.status}`,
			body: undefined,
			request: undefined,
			url: '',
			statusText: '',
			stack: '',
		});
	}
	throw new Error('Screenshot.fyi request failed');
}

export async function screenshotRequest(
	query: Record<string, string>,
): Promise<unknown> {
	try {
		return await request(config, { method: 'GET', url: '/api/take', query });
	} catch (error) {
		strip(error);
	}
}

const capture = z.object({
	id: z.string().min(1).nullish().catch(undefined),
	url: z
		.url({ protocol: /^https?$/ })
		.nullish()
		.catch(undefined),
});

const providerResponse = capture
	.extend({
		data: capture.nullish().catch(undefined),
		error: z.unknown().optional(),
	})
	.refine(
		(row) => row.error == null && Boolean(row.url ?? row.data?.url),
		'Screenshot.fyi returned no capture URL',
	);

function containsKey(value: string, apiKey: string): boolean {
	if (value.includes(apiKey)) return true;
	try {
		return decodeURIComponent(value).includes(apiKey);
	} catch {
		// A malformed escape can hide a percent-encoded key.
		return true;
	}
}

export type ScreenshotRecord = { id?: string; url?: string };

export function toPublicResult(
	body: unknown,
	apiKey: string | undefined,
): { screenshots: ScreenshotRecord[] } {
	const row = providerResponse.safeParse(body);
	if (!row.success)
		throw new Error('Screenshot.fyi returned an invalid capture response');
	const url = row.data.data?.url ?? row.data.url;
	const rawId = row.data.data?.id ?? row.data.id;
	const id =
		rawId && (!apiKey || !containsKey(rawId, apiKey)) ? rawId : undefined;
	const safeUrl =
		url && (!apiKey || !containsKey(url, apiKey)) ? url : undefined;
	if (!id && !safeUrl) return { screenshots: [] };
	return {
		screenshots: [
			{ ...(id ? { id } : {}), ...(safeUrl ? { url: safeUrl } : {}) },
		],
	};
}
