import { compact, defineApiEndpoint, PROJECT, pathId } from './api';

// PostHog's typed error tracking queries. They answer with less than the
// general query endpoint does: counts, the frame that failed, and per
// occurrence the page, the browser and the recorded session.
const QUERY = `${PROJECT}/error_tracking/query`;

const range = (from?: string, to?: string) =>
	from || to ? compact({ date_from: from, date_to: to }) : undefined;

export const errorTrackingIssuesGet =
	defineApiEndpoint<'errorTrackingIssuesGet'>(
		'errorTrackingIssuesGet',
		'posthog.errorTracking.issuesGet',
		(input) => ({
			path: `${QUERY}/issue/`,
			method: 'POST',
			body: {
				issueId: input.id,
				dateRange: range(input.date_from, input.date_to),
				filterTestAccounts: input.filter_test_accounts,
				includeBreakdown: input.breakdown,
			},
			log: { id: input.id, date_from: input.date_from },
		}),
	);

export const errorTrackingIssuesEvents =
	defineApiEndpoint<'errorTrackingIssuesEvents'>(
		'errorTrackingIssuesEvents',
		'posthog.errorTracking.issuesEvents',
		(input) => ({
			path: `${QUERY}/issue_events/`,
			method: 'POST',
			body: {
				issueId: input.id,
				dateRange: range(input.date_from, input.date_to),
				filterTestAccounts: input.filter_test_accounts,
				searchQuery: input.search,
				orderDirection: input.order_direction,
				limit: input.limit,
				offset: input.offset,
				// PostHog leaves the stack trace out unless it is asked for.
				include: input.include ?? [
					'exception',
					'stacktrace',
					'environment',
					'navigation',
					'correlation',
				],
				onlyAppFrames: input.only_app_frames,
			},
			log: { id: input.id, limit: input.limit, offset: input.offset },
		}),
	);

export const errorTrackingIssuesUpdate =
	defineApiEndpoint<'errorTrackingIssuesUpdate'>(
		'errorTrackingIssuesUpdate',
		'posthog.errorTracking.issuesUpdate',
		({ id, ...changes }) => ({
			path: `${PROJECT}/error_tracking/issues/${pathId(id)}/`,
			method: 'PATCH',
			body: changes,
			log: { id, status: changes.status, severity: changes.severity },
		}),
	);
