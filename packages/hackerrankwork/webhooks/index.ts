import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { HackerRankWorkContext } from '../index';
import { maskOutput } from '../privacy';

// The assessment callback sends the report as JSON. Its fields vary with the
// assessment configuration, so the receiver keeps additional report fields.
const assessmentReport = z.looseObject({});
type AssessmentReport = z.output<typeof assessmentReport>;

function route(request: RawWebhookRequest) {
	return request.query?.hackerrankwork === 'assessment' &&
		typeof request.query.tenantId === 'string'
		? request.query.tenantId
		: undefined;
}

function hash(value: string) {
	return createHash('sha256').update(value).digest();
}

export function matchHackerRankWorkWebhook(request: RawWebhookRequest) {
	return Boolean(route(request));
}

const receive: CorsairWebhook<
	HackerRankWorkContext,
	AssessmentReport,
	AssessmentReport
> = {
	match: matchHackerRankWorkWebhook,
	handler: async (ctx, request) => {
		const tenant = route({ ...request, body: request.payload });
		const authorization = request.headers.authorization;
		if (
			tenant !== (ctx.tenantId ?? 'default') ||
			!ctx.key ||
			typeof authorization !== 'string' ||
			!timingSafeEqual(hash(authorization), hash(`Bearer ${ctx.key}`))
		) {
			return {
				success: false,
				statusCode: 403,
				error: 'Invalid HackerRank Work webhook authorization',
			};
		}
		const report = assessmentReport.safeParse(request.payload);
		if (!report.success || Object.keys(report.data).length === 0) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid HackerRank Work assessment report',
			};
		}
		return {
			success: true,
			data: assessmentReport.parse(maskOutput(report.data, ctx.key, true)),
		};
	},
};

export const hackerrankworkWebhooks = { assessmentResults: { receive } };
export const hackerrankworkWebhookSchemas = {
	'assessmentResults.receive': {
		payload: assessmentReport,
		description:
			'Receive an assessment result authenticated by its configured bearer token.',
	},
};
