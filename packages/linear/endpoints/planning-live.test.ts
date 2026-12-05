import { makeLinearRequest } from '../client';
import * as p from './planning';
import { LinearEndpointOutputSchemas as outputs } from './types';

const key = process.env.LINEAR_API_KEY;
const ctx = { key, $getAccountId: async () => null } as never;
const liveTest = key ? it : it.skip;
liveTest(
	'checks live read operations and validates responses without printing workspace data',
	async () => {
		const teams = await makeLinearRequest<{
			teams: { nodes: { id: string }[] };
			issues: { nodes: { id: string }[] };
		}>('query { teams(first:1) {nodes{id}} issues(first:1){nodes{id}} }', key!);
		const teamId = teams.teams.nodes[0]?.id;
		expect(teamId).toBeTruthy();
		outputs.cyclesList.parse(await p.cyclesList(ctx, { teamId, first: 1 }));
		outputs.workflowStatesList.parse(
			await p.workflowStatesList(ctx, { teamId, first: 1 }),
		);
		outputs.issueLabelsList.parse(
			await p.issueLabelsList(ctx, { teamId, first: 1 }),
		);
		const issueId = teams.issues.nodes[0]?.id;
		if (!issueId) return;
		for (const direction of ['incoming', 'outgoing'] as const)
			outputs.issueRelationsList.parse(
				await p.issueRelationsList(ctx, { issueId, direction, first: 1 }),
			);
	},
);
