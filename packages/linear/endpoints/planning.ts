import { logEventFromContext } from 'corsair/core';
import {
	LinearGraphQLError,
	makeLinearGraphQLRequest,
} from '../graphql-client';
import type { LinearContext, LinearEndpoints } from '../index';
import type { LinearEndpointInputs } from './types';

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
	// HTTP errors stay core's ApiError (status and Retry-After intact, request
	// data stripped); GraphQL errors become LinearGraphQLError with a status.
	const { result } = await makeLinearGraphQLRequest(ctx.key, {
		query,
		field: 'result',
		variables: {
			first: input.first ?? 50,
			after: input.after,
			includeArchived: input.includeArchived,
			filter: input.teamId ? { team: { id: { eq: input.teamId } } } : undefined,
		},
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
	const data = await makeLinearGraphQLRequest(ctx.key, {
		query,
		field: 'issue',
		variables: {
			id: input.issueId,
			first: input.first ?? 50,
			after: input.after,
			includeArchived: input.includeArchived,
		},
	});
	// The schema parse below checks the shape; `links` is the aliased connection.
	const issue = data.issue as { links?: unknown } | null | undefined;
	const output = outputs.issueRelationsList.parse(issue?.links);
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
		const data = await makeLinearGraphQLRequest(ctx.key, {
			query,
			field: 'issueRelationCreate',
			variables: { input },
		});
		// Like the generated mutations: the link exists only if Linear says so.
		const success = (data.issueRelationCreate as { success?: unknown } | null)
			?.success;
		if (success !== true) {
			throw new LinearGraphQLError(
				success === false ? 409 : 502,
				[
					success === false
						? 'issueRelationCreate reported success: false'
						: 'issueRelationCreate answered without success: true',
				],
				[],
			);
		}
		const output = outputs.issueRelationsCreate.parse(data.issueRelationCreate);
		await logEventFromContext(
			ctx,
			'linear.issueRelations.create',
			{ ...input },
			'completed',
		);
		return output;
	};
