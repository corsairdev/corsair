/**
 * Live checks against the LogBrew API. Every read goes through its operation's
 * output schema. Create a token in LogBrew under Settings > API Tokens with
 * the `projects:read` and `telemetry:read` scopes, then run:
 *
 *   LOGBREW_API_TOKEN=lbw_pat_... pnpm --filter @corsair-dev/logbrew test
 */

import { Issues, Logs, Projects, Releases, Traces } from './endpoints';
import type { LogBrewContext } from './index';

const apiKey = process.env.LOGBREW_API_TOKEN;

const describeIfKey = apiKey ? describe : describe.skip;

if (!apiKey) {
	// A skipped run must not read as a green one.
	console.warn(
		'LOGBREW_API_TOKEN is not set: the live LogBrew suite is skipped, not passing.',
	);
}

function liveContext(): LogBrewContext {
	// unknown: a real context also carries hooks, the key manager and the event
	// database; the endpoints read only `key`, `db` and `$getAccountId`.
	return {
		key: apiKey,
		db: {},
		$getAccountId: async () => 'live-test',
	} as unknown as LogBrewContext;
}

describeIfKey('live LogBrew API', () => {
	let projectId: string;

	beforeAll(async () => {
		const projects = await Projects.list(liveContext(), {});
		const first = projects[0];
		if (!first) throw new Error('The token reads no project');
		projectId = first.id;
	});

	it('lists issues and reads the first one with its occurrences', async () => {
		const page = await Issues.list(liveContext(), {
			project_id: projectId,
			limit: 5,
		});
		expect(Array.isArray(page.issues)).toBe(true);

		const first = page.issues[0];
		if (!first) return;
		const issue = await Issues.get(liveContext(), { issue_id: first.id });
		expect(issue.id).toBe(first.id);

		const events = await Issues.listEvents(liveContext(), {
			issue_id: first.id,
			limit: 1,
		});
		expect(events.issue_id).toBe(first.id);
	});

	it('lists logs', async () => {
		const page = await Logs.list(liveContext(), {
			project_id: projectId,
			since: '30d',
			limit: 5,
		});
		expect(Array.isArray(page.logs)).toBe(true);
	});

	it('lists traces and reads the first one', async () => {
		const page = await Traces.list(liveContext(), {
			project_id: projectId,
			since: '30d',
			limit: 5,
		});
		expect(Array.isArray(page.traces)).toBe(true);

		const first = page.traces[0];
		if (!first) return;
		const spans = await Traces.get(liveContext(), { trace_id: first.trace_id });
		expect(spans.length).toBeGreaterThan(0);

		const summary = await Traces.getSummary(liveContext(), {
			trace_id: first.trace_id,
		});
		expect(summary.trace_id).toBe(first.trace_id);
	});

	it('lists releases and follows the cursor', async () => {
		const page = await Releases.list(liveContext(), {
			project_id: projectId,
			limit: 1,
		});
		expect(Array.isArray(page.releases)).toBe(true);

		if (!page.next_cursor) return;
		const next = await Releases.list(liveContext(), {
			project_id: projectId,
			limit: 1,
			cursor: page.next_cursor,
		});
		expect(next.releases[0]).not.toEqual(page.releases[0]);
	});
});
