import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { microsoftadvertisingEndpointMeta } from './endpoints/catalog';
import { microsoftadvertisingOperations } from './endpoints/manifest';

// Microsoft Advertising returns an HTTP status for API errors.
// The status is the signal; the message text is a fallback for an error that
// lost it.
function text(error: Error): string {
	return error.message.toLowerCase();
}

function status(error: Error): number | undefined {
	return error instanceof ApiError ? error.status : undefined;
}

/**
 * Reads that can start a job (a report, a bulk download, a video ad
 * recommendation) and answer with its id: a retry after a 5xx could start a
 * second job, so they are not retried.
 */
const JOB_SUBMISSIONS = new Set([
	'POST /Reporting/v13/GenerateReport/Submit',
	'POST /Bulk/v13/Campaigns/DownloadByAccountIds',
	'POST /Bulk/v13/Campaigns/DownloadByCampaignIds',
	'POST /CampaignManagement/v13/ResponsiveAdRecommendation/Create',
]);

/** Routes that only read, whatever their method (a search sent as POST), and may be retried. */
const READ_ROUTES = new Set(
	microsoftadvertisingOperations
		.filter(
			(operation) =>
				microsoftadvertisingEndpointMeta[
					operation.id as keyof typeof microsoftadvertisingEndpointMeta
				]?.riskLevel === 'read',
		)
		.map((operation) => `${operation.method} ${operation.path}`)
		.filter((route) => !JOB_SUBMISSIONS.has(route)),
);

function isRead(error: Error): boolean {
	if (!(error instanceof ApiError)) return false;
	const method = error.request?.method;
	if (method === 'GET') return true;
	return READ_ROUTES.has(`${method} ${error.request?.url}`);
}

export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			const msg = text(error);
			// Microsoft's throttle answers are fault codes, whatever the status:
			// 117 CallRateExceeded and Bulk's 4204.
			if (
				msg.includes('callrateexceeded') ||
				msg.includes('bulkservicenomorecallspermittedforthetimeperiod')
			) {
				return true;
			}
			const code = status(error);
			if (code !== undefined) return code === 429;
			return msg.includes('too many requests') || msg.includes('rate limit');
		},
		// Raised at once (the client's rate-limit retries are off): Microsoft
		// asks for a 60-second wait after CallRateExceeded and up to 15 minutes
		// after Bulk's limit, longer than a call should block.
		handler: async () => ({ maxRetries: 0 }),
	},
	AUTH_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 401 || code === 403;
			const msg = text(error);
			return msg.includes('unauthorized') || msg.includes('forbidden');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined) return code === 404;
			return text(error).includes('not found');
		},
		// A record that was deleted: retrying won't bring it back.
		handler: async () => ({ maxRetries: 0 }),
	},
	BAD_REQUEST_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			if (code !== undefined)
				return (
					code === 400 ||
					code === 402 ||
					code === 405 ||
					code === 406 ||
					code === 409 ||
					code === 413 ||
					code === 415 ||
					code === 422
				);
			const msg = text(error);
			return msg.includes('bad request') || msg.includes('invalid input');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	SERVER_ERROR: {
		match: (error: Error) => {
			const code = status(error);
			return code !== undefined && code >= 500;
		},
		// Only reads are retried: a write may already have happened, and
		// MicrosoftAdvertising documents no idempotency keys.
		handler: async (error: Error) =>
			isRead(error)
				? { maxRetries: 2, retryStrategy: 'exponential_backoff' as const }
				: { maxRetries: 0 },
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
