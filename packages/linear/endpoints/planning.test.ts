import { makeLinearGraphQLRequest } from '../graphql-client';
import type { LinearContext } from '../index';
import {
	cyclesList,
	issueLabelsList,
	issueRelationsCreate,
	issueRelationsList,
	workflowStatesList,
} from './planning';
import { LinearEndpointInputSchemas } from './types';

jest.mock('../graphql-client', () => ({
	...jest.requireActual('../graphql-client'),
	makeLinearGraphQLRequest: jest.fn(),
}));
const request = jest.mocked(makeLinearGraphQLRequest);
// These handlers only use the key and event logger. A database-free context skips event persistence.
const ctx = {
	key: 'test-key',
	$getAccountId: async () => 'test-account',
} as LinearContext;
const page = {
	nodes: [],
	pageInfo: { hasNextPage: false, hasPreviousPage: false },
};
beforeEach(() => request.mockReset());

it.each([
	['cycles', cyclesList, 'CycleFilter'],
	['workflowStates', workflowStatesList, 'WorkflowStateFilter'],
	['issueLabels', issueLabelsList, 'IssueLabelFilter'],
] as const)(
	'lists %s for the selected team and cursor',
	async (resource, list, filterType) => {
		request.mockResolvedValue({ result: page });
		expect(
			await list(ctx, {
				teamId: 'team',
				first: 5,
				after: 'cursor',
				includeArchived: true,
			}),
		).toEqual(page);
		const [key, { query, field, variables }] = request.mock.calls[0]!;
		expect(query).toContain('result: ' + resource + '(');
		expect(query).toContain('$filter: ' + filterType);
		expect(key).toBe('test-key');
		expect(field).toBe('result');
		expect(variables).toEqual({
			filter: { team: { id: { eq: 'team' } } },
			first: 5,
			after: 'cursor',
			includeArchived: true,
		});
	},
);
it.each([
	['incoming', 'inverseRelations'],
	['outgoing', 'relations'],
] as const)('lists %s links', async (direction, field) => {
	request.mockResolvedValue({ issue: { links: page } });
	expect(
		await issueRelationsList(ctx, { issueId: 'ENG-1', direction }),
	).toEqual(page);
	expect(request.mock.calls[0]![1].query).toContain('links: ' + field + '(');
	expect(request.mock.calls[0]![1].variables).toMatchObject({
		id: 'ENG-1',
		first: 50,
	});
});
it('preserves the direction of a blocking relation', async () => {
	const input = {
		issueId: 'ENG-1',
		relatedIssueId: 'ENG-2',
		type: 'blocks',
	} as const;
	const payload = {
		success: true,
		issueRelation: {
			id: 'new',
			type: 'blocks',
			issue: { id: 'a', identifier: 'ENG-1', title: 'First' },
			relatedIssue: { id: 'b', identifier: 'ENG-2', title: 'Second' },
		},
	};
	request.mockResolvedValue({ issueRelationCreate: payload });
	expect(await issueRelationsCreate(ctx, input)).toEqual(payload);
	expect(request).toHaveBeenCalledWith('test-key', {
		query: expect.stringContaining('IssueRelationCreateInput!'),
		field: 'issueRelationCreate',
		variables: { input },
	});
});
it('raises a relation payload that did not succeed', async () => {
	const input = {
		issueId: 'ENG-1',
		relatedIssueId: 'ENG-2',
		type: 'related',
	} as const;
	request.mockResolvedValue({
		issueRelationCreate: { success: false, issueRelation: null },
	});
	await expect(issueRelationsCreate(ctx, input)).rejects.toThrow(
		'Linear 409: issueRelationCreate reported success: false',
	);
	request.mockResolvedValue({ issueRelationCreate: { issueRelation: null } });
	await expect(issueRelationsCreate(ctx, input)).rejects.toThrow(
		'Linear 502: issueRelationCreate answered without success: true',
	);
});

it('rejects invalid pagination and unsupported relation types', () => {
	expect(
		LinearEndpointInputSchemas.cyclesList.safeParse({ first: 251 }).success,
	).toBe(false);
	expect(
		LinearEndpointInputSchemas.issueRelationsCreate.safeParse({
			issueId: 'ENG-1',
			relatedIssueId: 'ENG-2',
			type: 'blockedBy',
		}).success,
	).toBe(false);
});

it('validates calls and replies at runtime', async () => {
	await expect(cyclesList(ctx, { first: 0 })).rejects.toThrow();
	expect(request).not.toHaveBeenCalled();
	request.mockResolvedValue({ result: { nodes: [] } });
	await expect(cyclesList(ctx, {})).rejects.toThrow();
});
