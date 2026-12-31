import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ThejobsapiQuery } from '../client';
import { makeThejobsapiRequest } from '../client';
import type { ThejobsapiContext } from '../context';
import { ThejobsapiJobEntity } from '../schema/database';
import type {
	Job,
	JobsGetInput,
	JobsGetResponse,
	JobsSearchInput,
	JobsSearchResponse,
} from './types';
import {
	JobsGetInputSchema,
	JobsGetResponseSchema,
	JobsSearchInputSchema,
	JobsSearchResponseSchema,
	THEJOBSAPI_DEFAULT_LIMIT,
} from './types';

/** The API takes lists comma-separated: `state=NY,TX`. */
function list(values: readonly string[] | undefined): string | undefined {
	return values?.length ? values.join(',') : undefined;
}

export const search: CorsairEndpoint<
	ThejobsapiContext,
	JobsSearchInput,
	JobsSearchResponse
> = async (ctx, input) => {
	const parsed = JobsSearchInputSchema.parse(input);
	const query: ThejobsapiQuery = {
		country: parsed.country,
		q: parsed.q,
		title: parsed.title,
		state: list(parsed.state),
		province: list(parsed.province),
		region: list(parsed.region),
		city: parsed.city,
		source: list(parsed.source),
		employment_type: list(parsed.employment_type),
		remote: parsed.remote,
		has_salary: parsed.has_salary,
		window: parsed.window,
		description: parsed.description,
		limit: parsed.limit ?? THEJOBSAPI_DEFAULT_LIMIT,
		cursor: parsed.cursor,
	};
	// `unknown` until JobsSearchResponseSchema parses it: untrusted provider JSON.
	const body = await makeThejobsapiRequest<unknown>(
		'/v1/jobs',
		ctx.key ?? '',
		query,
	);
	const result = JobsSearchResponseSchema.parse(body);
	for (const job of result.jobs) {
		await storeJob(ctx, job);
	}
	// Search terms and places stay out of the event payload.
	await logEventFromContext(
		ctx,
		'thejobsapi.jobs.search',
		{
			country: parsed.country ?? null,
			returned: result.jobs.length,
			has_more: result.next_cursor !== null,
		},
		'completed',
	);
	return result;
};

export const get: CorsairEndpoint<
	ThejobsapiContext,
	JobsGetInput,
	JobsGetResponse
> = async (ctx, input) => {
	const parsed = JobsGetInputSchema.parse(input);
	// `unknown` until JobsGetResponseSchema parses it: untrusted provider JSON.
	const body = await makeThejobsapiRequest<unknown>(
		`/v1/jobs/${parsed.id}`,
		ctx.key ?? '',
	);
	const result = JobsGetResponseSchema.parse(body);
	await storeJob(ctx, result);
	await logEventFromContext(
		ctx,
		'thejobsapi.jobs.get',
		{ id: parsed.id },
		'completed',
	);
	return result;
};

async function storeJob(ctx: ThejobsapiContext, job: Job): Promise<void> {
	if (!ctx.db?.jobs) return;
	// The entity keeps the job's facts and drops the posting's text. A record
	// that does not fit is still returned to the caller, just not saved.
	const row = ThejobsapiJobEntity.safeParse(job);
	if (!row.success) return;
	try {
		await ctx.db.jobs.upsertByEntityId(String(row.data.id), row.data);
	} catch {
		console.warn('Failed to save The Jobs API job');
	}
}

export const Jobs = { search, get };
