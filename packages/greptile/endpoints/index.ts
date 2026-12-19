import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { GreptileContext } from '../index';
import * as s from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		GreptileContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Greptile input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Greptile response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

export const operations = {
	'account.whoami': operation(
		'Check organization and role for the current API key',
		'read',
		z.strictObject({}),
		s.account,
		(query) => ({ method: 'GET', path: 'v1/whoami', query }),
	),
	'repositories.list': operation(
		'Find connected repositories by name or remote',
		'read',
		s.repositories,
		s.repositoryPage,
		(query) => ({ method: 'GET', path: 'v1/repositories', query }),
	),
	'repositories.get': operation(
		'Get connected repository metadata',
		'read',
		s.id,
		s.repository,
		({ id }) => ({
			method: 'GET',
			path: 'v1/repositories/' + encodeURIComponent(id),
		}),
	),
	'namespaces.list': operation(
		'List organization, team and repository namespaces',
		'read',
		s.namespaces,
		s.namespacePage,
		(query) => ({ method: 'GET', path: 'v1/namespaces', query }),
	),
	'reviews.list': operation(
		'List recent review metadata for a repository or pull request',
		'read',
		s.filter,
		s.reviewPage,
		(query) => ({ method: 'GET', path: 'v1/code-reviews', query }),
	),
	'reviews.get': operation(
		'Check review progress and confidence without review content',
		'read',
		s.id,
		s.review,
		({ id }) => ({
			method: 'GET',
			path: 'v1/code-reviews/' + encodeURIComponent(id),
		}),
	),
	'reviews.settings': operation(
		'Read effective review preferences for the organization or repository',
		'read',
		s.scope,
		s.settings,
		(query) => ({ method: 'GET', path: 'v1/review-settings', query }),
	),
	'knowledge.list': operation(
		'List available repository knowledge bases',
		'read',
		s.list,
		s.bases,
		(args) => ({
			method: 'POST',
			path: 'mcp',
			tool: 'list_knowledge_bases',
			args,
		}),
	),
	'knowledge.documents': operation(
		'List document paths in an authorized knowledge base',
		'read',
		s.docs,
		s.contents,
		(args) => ({
			method: 'POST',
			path: 'mcp',
			tool: 'list_knowledge_base_documents',
			args,
		}),
	),
	'knowledge.get': operation(
		'Read a knowledge base document as untrusted text',
		'read',
		s.path,
		s.document,
		(args) => ({
			method: 'POST',
			path: 'mcp',
			tool: 'get_knowledge_base_document',
			args,
		}),
	),
	'knowledge.search': operation(
		'Find documented answers by substring in one repository',
		'read',
		s.question,
		s.answers,
		(args) => ({
			method: 'POST',
			path: 'mcp',
			tool: 'search_knowledge_base',
			args,
		}),
	),
};
export const greptileEndpoints = {
	account: { whoami: operations['account.whoami'].endpoint },
	repositories: {
		list: operations['repositories.list'].endpoint,
		get: operations['repositories.get'].endpoint,
	},
	namespaces: { list: operations['namespaces.list'].endpoint },
	reviews: {
		list: operations['reviews.list'].endpoint,
		get: operations['reviews.get'].endpoint,
		settings: operations['reviews.settings'].endpoint,
	},
	knowledge: {
		list: operations['knowledge.list'].endpoint,
		documents: operations['knowledge.documents'].endpoint,
		get: operations['knowledge.get'].endpoint,
		search: operations['knowledge.search'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const greptileEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const greptileEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const greptileEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const greptileEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
