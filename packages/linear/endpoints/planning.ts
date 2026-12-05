import { logEventFromContext } from 'corsair/core';
import { makeLinearRequest } from '../client';
import type { LinearContext, LinearEndpoints } from '../index';
import type { LinearEndpointInputs, LinearEndpointOutputs } from './types';

const pageInfo =
	'pageInfo { hasNextPage hasPreviousPage startCursor endCursor }';
const relation =
	'id type issue { id identifier title } relatedIssue { id identifier title }';

const lists = {
	cycles: {
		filter: 'CycleFilter',
		fields: 'id number name startsAt endsAt team { id name key }',
	},
	workflowStates: {
		filter: 'WorkflowStateFilter',
		fields: 'id name type position team { id name key }',
	},
	issueLabels: {
		filter: 'IssueLabelFilter',
		fields: 'id name color team { id name key }',
	},
} as const;

async function listPlanningResource<K extends keyof typeof lists>(
	ctx: LinearContext,
	input: LinearEndpointInputs['cyclesList'],
	resource: K,
): Promise<LinearEndpointOutputs[`${K}List`]> {
	const { filter, fields } = lists[resource];
	const query = `query PlanningList($first: Int!, $after: String, $filter: ${filter}, $includeArchived: Boolean) {
  result: ${resource}(first: $first, after: $after, filter: $filter, includeArchived: $includeArchived) {
   nodes { ${fields} } ${pageInfo}
  }
 }`;
	const { result } = await makeLinearRequest<{
		result: LinearEndpointOutputs[`${K}List`];
	}>(query, ctx.key, {
		first: input.first ?? 50,
		after: input.after,
		includeArchived: input.includeArchived,
		filter: input.teamId ? { team: { id: { eq: input.teamId } } } : undefined,
	});
	await logEventFromContext(
		ctx,
		`linear.${resource}.list`,
		{ ...input },
		'completed',
	);
	return result;
}

export const cyclesList: LinearEndpoints['cyclesList'] = (ctx, input) =>
	listPlanningResource(ctx, input, 'cycles');
export const workflowStatesList: LinearEndpoints['workflowStatesList'] = (
	ctx,
	input,
) => listPlanningResource(ctx, input, 'workflowStates');
export const issueLabelsList: LinearEndpoints['issueLabelsList'] = (
	ctx,
	input,
) => listPlanningResource(ctx, input, 'issueLabels');

export const issueRelationsList: LinearEndpoints['issueRelationsList'] = async (
	ctx,
	input,
) => {
	const field =
		input.direction === 'incoming' ? 'inverseRelations' : 'relations';
	const query = `query IssueRelations($id: String!, $first: Int!, $after: String, $includeArchived: Boolean) {
  issue(id: $id) { links: ${field}(first: $first, after: $after, includeArchived: $includeArchived) {
   nodes { ${relation} } ${pageInfo}
  } }
 }`;
	const data = await makeLinearRequest<{
		issue: { links: LinearEndpointOutputs['issueRelationsList'] };
	}>(query, ctx.key, {
		id: input.issueId,
		first: input.first ?? 50,
		after: input.after,
		includeArchived: input.includeArchived,
	});
	await logEventFromContext(
		ctx,
		'linear.issueRelations.list',
		{ ...input },
		'completed',
	);
	return data.issue.links;
};

export const issueRelationsCreate: LinearEndpoints['issueRelationsCreate'] =
	async (ctx, input) => {
		const query = `mutation CreateRelation($input: IssueRelationCreateInput!) {
  issueRelationCreate(input: $input) { success issueRelation { ${relation} } }
 }`;
		const data = await makeLinearRequest<{
			issueRelationCreate: LinearEndpointOutputs['issueRelationsCreate'];
		}>(query, ctx.key, { input });
		await logEventFromContext(
			ctx,
			'linear.issueRelations.create',
			{ ...input },
			'completed',
		);
		return data.issueRelationCreate;
	};
