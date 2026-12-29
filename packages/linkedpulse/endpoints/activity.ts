import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestLinkedPulse } from '../client';
import type { LinkedpulseContext } from '../index';

export const input = z.strictObject({
	linkedin_url: z.url({ protocol: /^https$/ }).refine((value) => {
		let url: URL;
		try {
			url = new URL(value);
		} catch {
			return false;
		}
		return (
			(url.hostname === 'linkedin.com' ||
				url.hostname.endsWith('.linkedin.com')) &&
			!url.username &&
			!url.password &&
			!url.port &&
			/^\/in\/[^/]{1,200}\/?$/.test(url.pathname)
		);
	}, 'Enter a public LinkedIn profile URL.'),
});

const signals = z.object({
	activity_status: z.string().nullish(),
	activity_level: z.string().nullish(),
	activity_confidence: z.string().nullish(),
	active_7d: z.boolean().nullish(),
	active_30d: z.boolean().nullish(),
	active_90d: z.boolean().nullish(),
	recent_activity_evidence_at: z.string().nullish(),
	most_recent_observed_authored_post_at: z.string().nullish(),
	most_recent_observed_authored_comment_at: z.string().nullish(),
	reaction_evidence_sample_size: z.int().nonnegative().nullish(),
	recent_reaction_evidence_count_7d: z.int().nonnegative().nullish(),
	recent_reaction_evidence_count_30d: z.int().nonnegative().nullish(),
	recent_reaction_evidence_count_90d: z.int().nonnegative().nullish(),
	linkedin_outreach_ready: z.boolean().nullish(),
	data_quality_warning: z.boolean().nullish(),
	linkedin_url: z.string().nullish(),
	username: z.string().nullish(),
	status_code: z.int().nullish(),
});

const metadata = {
	request_id: z.string().nullish(),
	cost_cents: z.int().nonnegative().nullish(),
	balance_cents_remaining: z.int().nullish(),
};
export const checkOutput = z.object({ ...metadata, result: signals });
export const intelligenceOutput = z.object({
	...metadata,
	result: signals.extend({
		engagement_topics: z.array(z.string()).nullish(),
		engagement_summary: z.string().nullish(),
		outreach_signals: z.array(z.string()).nullish(),
	}),
});

export function analyze<O extends z.ZodType>(
	path: '/v1/activity-check' | '/v1/activity-intelligence',
	output: O,
) {
	const endpoint: CorsairEndpoint<
		LinkedpulseContext,
		z.input<typeof input>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error('Enter a public LinkedIn profile URL.');
		const url = new URL(parsed.data.linkedin_url);
		const profile = url.origin + url.pathname;
		const value = await requestLinkedPulse(ctx.key, path, profile);
		if (value === undefined)
			throw new Error(
				'LinkedPulse returned an empty response for an analysis that requires a body. Check whether the analysis was billed before retrying.',
			);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'LinkedPulse returned an invalid result. Check whether the analysis was billed before retrying.',
			);
		return result.data;
	};
	return endpoint;
}
