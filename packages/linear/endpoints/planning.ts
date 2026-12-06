import { logEventFromContext } from 'corsair/core';
import { makeLinearRequest } from '../client';
import type { LinearContext, LinearEndpoints } from '../index';
import type { LinearEndpointInputs, LinearEndpointOutputs } from './types';

import {
	LinearEndpointInputSchemas as inputs,
	LinearEndpointOutputSchemas as outputs,
} from './types';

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

async function listPlanningResource<T>(
	ctx: LinearContext,
	rawInput: LinearEndpointInputs['cyclesList'],
	resource: keyof typeof lists,
	// GraphQL returns resource-specific JSON. Only the selected schema establishes T.
	outputSchema: { parse(value: unknown): T },
): Promise<T> {
	const input = inputs.cyclesList.parse(rawInput);
	const { filter, fields } = lists[resource];
	const query = `query PlanningList($first: Int!, $after: String, $filter: ${filter}, $includeArchived: Boolean) {
  result: ${resource}(first: $first, after: $after, filter: $filter, includeArchived: $includeArchived) {
   nodes { ${fields} } ${pageInfo}
  }
 }`;
	const { result } = await makeLinearRequest<{
		// A generic request type cannot validate the remote payload.
		result: unknown;
	}>(query, ctx.key, {
		first: input.first ?? 50,
		after: input.after,
		includeArchived: input.includeArchived,
		filter: input.teamId ? { team: { id: { eq: input.teamId } } } : undefined,
	});
	const output = outputSchema.parse(result);
	await logEventFromContext(
		ctx,
		`linear.${resource}.list`,
		{ ...input },
		'completed',
	);
	return output;
}

export const cyclesList: LinearEndpoints['cyclesList'] = (ctx, input) =>
	listPlanningResource(ctx, input, 'cycles', outputs.cyclesList);
export const workflowStatesList: LinearEndpoints['workflowStatesList'] = (
	ctx,
	input,
) =>
	listPlanningResource(
		ctx,
		input,
		'workflowStates',
		outputs.workflowStatesList,
	);
export const issueLabelsList: LinearEndpoints['issueLabelsList'] = (
	ctx,
	input,
) => listPlanningResource(ctx, input, 'issueLabels', outputs.issueLabelsList);

export const issueRelationsList: LinearEndpoints['issueRelationsList'] = async (
	ctx,
	rawInput,
) => {
	const input = inputs.issueRelationsList.parse(rawInput);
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
	const output = outputs.issueRelationsList.parse(data.issue.links);
	await logEventFromContext(
		ctx,
		'linear.issueRelations.list',
		{ ...input },
		'completed',
	);
	return output;
};

export const issueRelationsCreate: LinearEndpoints['issueRelationsCreate'] =
	async (ctx, rawInput) => {
		const input = inputs.issueRelationsCreate.parse(rawInput);
		const query = `mutation CreateRelation($input: IssueRelationCreateInput!) {
  issueRelationCreate(input: $input) { success issueRelation { ${relation} } }
 }`;
		const data = await makeLinearRequest<{
			issueRelationCreate: LinearEndpointOutputs['issueRelationsCreate'];
		}>(query, ctx.key, { input });
		const output = outputs.issueRelationsCreate.parse(data.issueRelationCreate);
		await logEventFromContext(
			ctx,
			'linear.issueRelations.create',
			{ ...input },
			'completed',
		);
		return output;
	};
