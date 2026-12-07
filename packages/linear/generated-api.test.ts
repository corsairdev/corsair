import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LINEAR_OPERATION_IDS } from './endpoints/generated/operation-types';
import { linearOperation } from './endpoints/manifest';
import { createLinearOperation } from './endpoints/operations';
import { makeLinearGraphQLRequest } from './graphql-client';
import type { LinearContext } from './index';

/**
 * Live run of the generated operations against a Linear workspace.
 *
 *   LINEAR_API_KEY=... pnpm exec jest generated-api
 *   LINEAR_LIVE_WRITES=1 also runs the write flow: everything it changes it
 *   creates first (a label, two issues, a comment, a document, a custom view,
 *   an initiative, ...) and deletes again at the end; nothing that was in the
 *   workspace before is changed.
 *   LINEAR_EVIDENCE_DIR=<dir> writes the per-operation results (ids, counts and
 *   error messages only, no workspace content) to <dir>/live-*.json.
 *
 * Calls run one at a time with a short pause, far under Linear's limit of
 * 5,000 requests an hour per key.
 */
const key = process.env.LINEAR_API_KEY;
const writes = process.env.LINEAR_LIVE_WRITES === '1';
const evidence = process.env.LINEAR_EVIDENCE_DIR;
if (!key) {
	console.warn(
		'Skipping the Linear live run because LINEAR_API_KEY is missing.',
	);
}
const liveTest = key ? it : it.skip;
const writeTest = key && writes ? it : it.skip;

// The generated operations only use the key and the event logger. A
// database-free context skips event persistence.
const ctx = {
	key: key ?? '',
	$getAccountId: async () => 'live-test',
} as LinearContext;

type Outcome = {
	id: string;
	/**
	 * `refused`: Linear answered the call and turned it down for this
	 * workspace or key (a feature it doesn't have, a call that needs OAuth or a
	 * session): the request was valid and the error came back as documented.
	 */
	status: 'passed' | 'failed' | 'refused' | 'not run';
	detail?: string;
	count?: number;
};

// Refusals for this workspace's plan and features or for an API key (as
// opposed to an OAuth token or a browser session).
const REFUSED =
	/^Linear 40[03] (FORBIDDEN|INPUT_ERROR): (.*not available in this workspace|Feature .* is not enabled|Feature not available|Using an unexpected authentication method \(apiKey\)|Invalid scope: `oauth:create` required)/;

const pause = () => new Promise((resolve) => setTimeout(resolve, 150));

// `unknown` because each operation returns its own shape; the run only reads ids and counts.
type Result = Record<string, unknown> | unknown[] | null;

// `unknown` because the live run only reads ids and counts from each result.
function nodesOf(result: Result): Array<Record<string, unknown>> {
	if (Array.isArray(result)) return result as Array<Record<string, unknown>>;
	const nodes = result?.nodes;
	// `unknown` because the live run only reads ids and counts from each result.
	return Array.isArray(nodes) ? (nodes as Array<Record<string, unknown>>) : [];
}

function countOf(result: Result): number | undefined {
	if (Array.isArray(result)) return result.length;
	if (result && Array.isArray(result.nodes)) return result.nodes.length;
	return undefined;
}

async function call(
	outcomes: Outcome[],
	id: string,
	// `unknown` because each operation takes its own arguments.
	input: Record<string, unknown>,
): Promise<Result | undefined> {
	await pause();
	try {
		const op = createLinearOperation(
			id as (typeof LINEAR_OPERATION_IDS)[number],
		);
		// The ids are generated and the input is validated by the operation itself.
		const result = (await op(ctx, input as never)) as Result;
		outcomes.push({ id, status: 'passed', count: countOf(result) });
		return result;
	} catch (error) {
		const detail =
			error instanceof Error ? error.message.slice(0, 300) : 'error';
		outcomes.push({
			id,
			status: REFUSED.test(detail) ? 'refused' : 'failed',
			detail,
		});
		return undefined;
	}
}

function save(name: string, outcomes: Outcome[]) {
	if (!evidence) return;
	const summary = {
		passed: outcomes.filter((o) => o.status === 'passed').length,
		refused: outcomes.filter((o) => o.status === 'refused').length,
		failed: outcomes.filter((o) => o.status === 'failed').length,
		notRun: outcomes.filter((o) => o.status === 'not run').length,
	};
	writeFileSync(
		join(evidence, `live-${name}.json`),
		JSON.stringify({ summary, outcomes }, null, 1),
	);
}

/** Arguments for the queries that need more than an id from their list. */
function argsFor(
	id: string,
	ids: Record<string, string>,
	// `unknown` because each operation takes its own arguments.
): Record<string, unknown> | string {
	switch (id) {
		case 'attachments.listForUrl':
			return { url: 'https://example.com/corsair-live-test', first: 3 };
		case 'dependencyPackages.metadata':
			return { packages: [] };
		case 'documents.search':
		case 'issues.search':
		case 'projects.search':
			return { term: 'test', first: 3 };
		case 'search.semantic':
			return { query: 'test', maxResults: 3 };
		case 'issues.filterSuggestion':
		case 'projects.filterSuggestion':
		case 'initiatives.filterSuggestion':
			return { prompt: 'created this week' };
		case 'issues.titleSuggestionFromCustomerRequest':
			return { request: 'The login button does nothing on Safari' };
		case 'issues.findByBranchName':
			return { branchName: 'corsair-live-test-no-such-branch' };
		case 'issues.listByFigmaFileKey':
			return { fileKey: 'corsairlivetestnofile', first: 3 };
		case 'issues.repositorySuggestions':
			return ids.issues
				? {
						issueId: ids.issues,
						candidateRepositories: [
							{
								hostname: 'github.com',
								repositoryFullName: 'corsairdev/corsair',
							},
						],
					}
				: 'no issue in the workspace';
		case 'organizations.exists':
			return { urlKey: 'corsair-live-test-no-such-workspace' };
		case 'teams.slaConfigurations':
			return ids.teams ? { teamId: ids.teams } : 'no team';
		case 'templates.listForIntegration':
			return { integrationType: 'slack' };
		case 'users.listSessions':
			return ids.users ? { id: ids.users } : 'no user';
		case 'viewPreferences.getForUser':
			return { viewType: 'activeIssues' };
		case 'documents.contentHistory':
			return ids.documents ? { id: ids.documents } : 'no document';
		case 'customViews.hasSubscribers':
			return ids.customViews ? { id: ids.customViews } : 'no custom view';
		case 'integrations.hasScopes':
			return ids.integrations
				? { integrationId: ids.integrations, scopes: ['read'] }
				: 'no integration';
		case 'organizationInvites.details':
			return ids.organizationInvites
				? { id: ids.organizationInvites }
				: 'no pending invite';
		case 'applications.info':
			return 'needs a third-party OAuth client id';
		case 'integrations.verifyGitHubEnterpriseServerInstallation':
			return 'needs a GitHub Enterprise Server integration';
		case 'issueImports.checkCsv':
		case 'issueImports.checkJql':
		case 'issueImports.checkSync':
			return 'needs an import (CSV URL, Jira credentials or a running import)';
		default:
			return {};
	}
}

/** A `get` that reads one record by id (`comments.get` takes `id` or `hash`, neither required). */
function needsDiscoveredId(id: string): boolean {
	return (
		id.endsWith('.get') && 'id' in (linearOperation(id).input.properties ?? {})
	);
}

// Lists the hand-written operations cover: read an id with a plain query.
const RAW_LISTS: Record<string, string> = {
	cycles: 'cycles',
	workflowStates: 'workflowStates',
	issueLabels: 'issueLabels',
	issues: 'issues',
	teams: 'teams',
	projects: 'projects',
};

describe('Linear generated operations (live)', () => {
	liveTest(
		'runs every read that needs no unknown id',
		async () => {
			const outcomes: Outcome[] = [];
			const queries = LINEAR_OPERATION_IDS.filter(
				(id) => linearOperation(id).kind === 'query',
			);
			const ids: Record<string, string> = {};
			const me = await call(outcomes, 'users.me', {});
			if (me && !Array.isArray(me) && typeof me.id === 'string')
				ids.users = me.id;
			for (const [group, field] of Object.entries(RAW_LISTS)) {
				await pause();
				const data = await makeLinearGraphQLRequest(key!, {
					query: `query { ${field}(first: 1) { nodes { id } } }`,
					field,
					variables: {},
				});
				const first = nodesOf(data[field] as Result)[0]?.id;
				if (typeof first === 'string') ids[group] = first;
			}
			// Lists and other id-free reads first, so the gets can use their ids.
			const lists = queries.filter((id) => {
				const op = linearOperation(id);
				return (
					id !== 'users.me' &&
					!needsDiscoveredId(id) &&
					!(op.input.required ?? []).length
				);
			});
			for (const id of lists) {
				const op = linearOperation(id);
				const result = await call(
					outcomes,
					id,
					op.connection ? { first: 3 } : {},
				);
				const group = id.split('.')[0]!;
				const first = nodesOf(result ?? null)[0]?.id;
				if (typeof first === 'string' && !ids[group]) ids[group] = first;
			}
			for (const id of queries) {
				const op = linearOperation(id);
				const required = op.input.required ?? [];
				const isGet = needsDiscoveredId(id);
				if ((!required.length && !isGet) || id === 'users.me') continue;
				// `unknown` because each operation takes its own arguments.
				let args: Record<string, unknown> | string;
				if (isGet && required.every((name) => name === 'id')) {
					const found = ids[id.split('.')[0]!];
					args = found
						? { id: found }
						: 'no record of this kind in the workspace';
				} else {
					args = argsFor(id, ids);
				}
				if (typeof args === 'string') {
					outcomes.push({ id, status: 'not run', detail: args });
					continue;
				}
				await call(outcomes, id, args);
			}
			save('reads', outcomes);
			const failed = outcomes.filter((o) => o.status === 'failed');
			const counts = (status: Outcome['status']) =>
				outcomes.filter((o) => o.status === status).length;
			console.log(
				`Linear live reads: ${counts('passed')} passed, ${counts('refused')} refused for this workspace or key, ${failed.length} failed, ${counts('not run')} not run`,
			);
			expect(failed).toEqual([]);
		},
		600_000,
	);

	writeTest(
		'creates, changes and deletes its own records',
		async () => {
			const outcomes: Outcome[] = [];
			const stamp = `corsair-live-${Date.now()}`;
			// `unknown` because each cleanup call takes its own arguments.
			const cleanup: Array<[string, Record<string, unknown>]> = [];
			const raw = async (
				query: string,
				field: string,
				// `unknown` because each raw call has its own variables.
				variables: Record<string, unknown>,
			) => {
				await pause();
				return makeLinearGraphQLRequest(key!, { query, field, variables });
			};
			try {
				const teams = await raw(
					'query { teams(first: 1) { nodes { id } } }',
					'teams',
					{},
				);
				const teamId = nodesOf(teams.teams as Result)[0]?.id as string;
				expect(teamId).toBeTruthy();

				// Labels
				const label = (await call(outcomes, 'issueLabels.create', {
					input: { name: stamp, color: '#4f46e5', teamId },
				})) as { issueLabel?: { id: string } } | undefined;
				const labelId = label?.issueLabel?.id;
				if (labelId) cleanup.push(['issueLabels.delete', { id: labelId }]);
				if (labelId) {
					await call(outcomes, 'issueLabels.update', {
						id: labelId,
						input: { description: 'Corsair live test' },
					});
					// null clears a value.
					const cleared = (await call(outcomes, 'issueLabels.update', {
						id: labelId,
						input: { description: null },
					})) as { issueLabel?: { description?: string | null } } | undefined;
					expect(cleared?.issueLabel?.description ?? null).toBeNull();
					await call(outcomes, 'issueLabels.get', { id: labelId });
				}

				// Issues
				const batch = (await call(outcomes, 'issues.batchCreate', {
					input: {
						issues: [
							{ teamId, title: `${stamp} A` },
							{ teamId, title: `${stamp} B` },
						],
					},
				})) as { issues?: Array<{ id: string }> } | undefined;
				const [issueA, issueB] = (batch?.issues ?? []).map((issue) => issue.id);
				for (const id of [issueA, issueB]) {
					if (id) {
						cleanup.push(['raw:issueDelete', { id }]);
					}
				}
				if (issueA && issueB) {
					await call(outcomes, 'issues.batchUpdate', {
						ids: [issueA, issueB],
						input: { priority: 4 },
					});
					if (labelId) {
						await call(outcomes, 'issues.addLabel', { id: issueA, labelId });
						await call(outcomes, 'issues.removeLabel', { id: issueA, labelId });
					}
					await call(outcomes, 'issues.unsubscribe', { id: issueA });
					await call(outcomes, 'issues.subscribe', { id: issueA });
					await call(outcomes, 'issues.archive', { id: issueB });
					await call(outcomes, 'issues.unarchive', { id: issueB });

					// Relations
					const relation = await raw(
						'mutation ($input: IssueRelationCreateInput!) { issueRelationCreate(input: $input) { issueRelation { id } } }',
						'issueRelationCreate',
						{
							input: {
								issueId: issueA,
								relatedIssueId: issueB,
								type: 'blocks',
							},
						},
					);
					const relationId = (
						relation.issueRelationCreate as { issueRelation: { id: string } }
					).issueRelation.id;
					await call(outcomes, 'issueRelations.get', { id: relationId });
					await call(outcomes, 'issueRelations.update', {
						id: relationId,
						input: { type: 'related' },
					});
					await call(outcomes, 'issueRelations.delete', { id: relationId });

					// Comments and reactions
					const comment = await raw(
						'mutation ($input: CommentCreateInput!) { commentCreate(input: $input) { comment { id } } }',
						'commentCreate',
						{ input: { issueId: issueA, body: 'Corsair live test' } },
					);
					const commentId = (
						comment.commentCreate as { comment: { id: string } }
					).comment.id;
					await call(outcomes, 'comments.get', { id: commentId });
					await call(outcomes, 'comments.resolve', { id: commentId });
					await call(outcomes, 'comments.unresolve', { id: commentId });
					const reaction = (await call(outcomes, 'reactions.create', {
						input: { commentId, emoji: '+1' },
					})) as { reaction?: { id: string } } | undefined;
					if (reaction?.reaction?.id) {
						await call(outcomes, 'reactions.delete', {
							id: reaction.reaction.id,
						});
					}

					// Attachments
					const attachment = (await call(outcomes, 'attachments.linkUrl', {
						issueId: issueA,
						url: `https://corsair.dev/?linear-live-test=${stamp}`,
						title: stamp,
					})) as { attachment?: { id: string } } | undefined;
					const attachmentId = attachment?.attachment?.id;
					if (attachmentId) {
						await call(outcomes, 'attachments.update', {
							id: attachmentId,
							input: { title: `${stamp} (renamed)` },
						});
						await call(outcomes, 'attachments.get', { id: attachmentId });
						await call(outcomes, 'attachments.delete', { id: attachmentId });
					}

					// Favorites
					const favorite = (await call(outcomes, 'favorites.create', {
						input: { issueId: issueA },
					})) as { favorite?: { id: string } } | undefined;
					if (favorite?.favorite?.id) {
						await call(outcomes, 'favorites.get', { id: favorite.favorite.id });
						await call(outcomes, 'favorites.delete', {
							id: favorite.favorite.id,
						});
					}

					// Documents (on the issue)
					const document = (await call(outcomes, 'documents.create', {
						input: {
							title: stamp,
							content: 'Corsair live test',
							issueId: issueA,
						},
					})) as { document?: { id: string } } | undefined;
					const documentId = document?.document?.id;
					if (documentId) {
						await call(outcomes, 'documents.update', {
							id: documentId,
							input: { content: 'Corsair live test (edited)' },
						});
						await call(outcomes, 'documents.get', { id: documentId });
						await call(outcomes, 'documents.contentHistory', {
							id: documentId,
						});
						await call(outcomes, 'documents.delete', { id: documentId });
					}
				}

				// A personal custom view
				const view = (await call(outcomes, 'customViews.create', {
					input: {
						name: stamp,
						filterData: { title: { contains: stamp } },
						shared: false,
					},
				})) as { customView?: { id: string } } | undefined;
				if (view?.customView?.id) {
					await call(outcomes, 'customViews.update', {
						id: view.customView.id,
						input: { description: 'Corsair live test' },
					});
					await call(outcomes, 'customViews.get', { id: view.customView.id });
					await call(outcomes, 'customViews.hasSubscribers', {
						id: view.customView.id,
					});
					await call(outcomes, 'customViews.delete', {
						id: view.customView.id,
					});
				}

				// An initiative
				const initiative = (await call(outcomes, 'initiatives.create', {
					input: { name: stamp },
				})) as { initiative?: { id: string } } | undefined;
				if (initiative?.initiative?.id) {
					await call(outcomes, 'initiatives.update', {
						id: initiative.initiative.id,
						input: { description: 'Corsair live test' },
					});
					await call(outcomes, 'initiatives.get', {
						id: initiative.initiative.id,
					});
					await call(outcomes, 'initiatives.archive', {
						id: initiative.initiative.id,
					});
					await call(outcomes, 'initiatives.unarchive', {
						id: initiative.initiative.id,
					});
					await call(outcomes, 'initiatives.delete', {
						id: initiative.initiative.id,
					});
				}

				// Linear's GraphQL error for a missing record comes back as a status.
				const missing = await call(outcomes, 'issueLabels.update', {
					id: '00000000-0000-4000-8000-000000000000',
					input: { description: 'x' },
				});
				expect(missing).toBeUndefined();
				const last = outcomes.pop()!;
				expect(last.detail).toMatch(
					/^Linear 404 INPUT_ERROR: Entity not found/,
				);
				outcomes.push({
					...last,
					id: 'issueLabels.update (missing id)',
					status: 'passed',
				});
			} finally {
				for (const [id, input] of cleanup.reverse()) {
					if (id === 'raw:issueDelete') {
						// Permanent deletion needs an admin key (the test key is one). A
						// failure is recorded, so the run fails rather than leave issues.
						const deleted = await raw(
							'mutation ($id: String!) { issueDelete(id: $id, permanentlyDelete: true) { success } }',
							'issueDelete',
							input,
							// `unknown` because a rejection can be any value.
						).catch((error: unknown) => error);
						const ok =
							!(deleted instanceof Error) &&
							// `unknown` because the raw answer is provider JSON.
							(deleted as { issueDelete?: { success?: unknown } }).issueDelete
								?.success === true;
						outcomes.push(
							ok
								? { id: 'cleanup: issueDelete (permanent)', status: 'passed' }
								: {
										id: 'cleanup: issueDelete (permanent)',
										status: 'failed',
										detail:
											deleted instanceof Error
												? deleted.message.slice(0, 300)
												: 'issueDelete did not report success',
									},
						);
						continue;
					}
					await call(outcomes, id, input);
				}
				save('writes', outcomes);
			}
			const failed = outcomes.filter((o) => o.status === 'failed');
			console.log(
				`Linear live writes: ${outcomes.length - failed.length} passed, ${failed.length} failed`,
			);
			expect(failed).toEqual([]);
		},
		600_000,
	);
});
