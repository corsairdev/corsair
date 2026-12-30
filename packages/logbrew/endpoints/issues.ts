import type { LogBrewContext, LogBrewEndpoints } from '..';
import { segment } from '../client';
import { call, cursorQuery, scopeQuery } from './call';
import type { LogBrewIssue } from './types';
import {
	LogBrewEndpointInputSchemas as Inputs,
	LogBrewEndpointOutputSchemas as Outputs,
} from './types';

/**
 * Version 4 returns `archived` as a status, the priority, and an assignee typed
 * as a user or a team. Every issue read asks for it, so list and detail match.
 */
const ISSUE_RESPONSE_VERSION = 4;

async function saveIssues(ctx: LogBrewContext, issues: LogBrewIssue[]) {
	if (!ctx.database || !ctx.db.issues) return;
	try {
		for (const issue of issues) {
			await ctx.db.issues.upsertByEntityId(issue.id, {
				id: issue.id,
				project_id: issue.project_id,
				title: issue.title,
				severity: issue.triage.effective_severity,
				status: issue.status,
				priority: issue.priority,
				occurrence_count: issue.occurrence_count,
				environment: issue.environment,
				release: issue.release,
				service_name: issue.service_name,
				first_seen_at: issue.first_seen_at,
				last_seen_at: issue.last_seen_at,
			});
		}
	} catch (error) {
		console.warn('Failed to save LogBrew issues to the database:', error);
	}
}

export const list: LogBrewEndpoints['issuesList'] = async (ctx, input) => {
	const result = await call(
		ctx,
		{
			event: 'issues.list',
			input: Inputs.issuesList,
			output: Outputs.issuesList,
		},
		input,
		(parsed) => ({
			path: '/api/telemetry/issues',
			query: {
				...scopeQuery(parsed),
				...cursorQuery(parsed.cursor),
				status: parsed.status,
				severity: parsed.severity,
				priority: parsed.priority,
				assignee: parsed.assignee,
				response_version: ISSUE_RESPONSE_VERSION,
			},
		}),
		(_, page) => ({
			count: page.issues.length,
			has_more: page.next_cursor !== null,
		}),
	);
	await saveIssues(ctx, result.issues);
	return result;
};

export const get: LogBrewEndpoints['issuesGet'] = async (ctx, input) => {
	const result = await call(
		ctx,
		{ event: 'issues.get', input: Inputs.issuesGet, output: Outputs.issuesGet },
		input,
		(parsed) => ({
			path: `/api/telemetry/issues/${segment(parsed.issue_id)}`,
			query: { response_version: ISSUE_RESPONSE_VERSION },
		}),
		(parsed) => ({ issue_id: parsed.issue_id }),
	);
	await saveIssues(ctx, [result]);
	return result;
};

export const listEvents: LogBrewEndpoints['issuesListEvents'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'issues.listEvents',
			input: Inputs.issuesListEvents,
			output: Outputs.issuesListEvents,
		},
		input,
		(parsed) => ({
			path: `/api/telemetry/issues/${segment(parsed.issue_id)}/events`,
			query: { ...cursorQuery(parsed.cursor), limit: parsed.limit },
		}),
		(parsed, page) => ({
			issue_id: parsed.issue_id,
			count: page.events.length,
			has_more: page.next_cursor !== null,
		}),
	);
