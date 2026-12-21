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
	'rules.delete': operation(
		'Permanently delete a custom review rule.',
		'destructive',
		s.id,
		z.object({ deleted: z.literal(true) }),
		({ id }) => ({
			method: 'DELETE',
			path: 'v1/custom-rules/' + encodeURIComponent(id),
		}),
	),
	'rules.update': operation(
		'Change rule text, scope, namespace or status.',
		'destructive',
		s.updateRule,
		s.rule,
		({ id, ...body }) => ({
			method: 'PATCH',
			path: 'v1/custom-rules/' + encodeURIComponent(id),
			body,
		}),
	),
	'rules.create': operation(
		'Create a rule in a namespace. New rules default to inactive until enabled.',
		'destructive',
		s.createRule,
		s.rule,
		(body) => ({ method: 'POST', path: 'v1/custom-rules', body }),
	),
	'rules.get': operation(
		'Read the instructions and scope of a custom rule.',
		'read',
		s.id,
		s.rule,
		({ id }) => ({
			method: 'GET',
			path: 'v1/custom-rules/' + encodeURIComponent(id),
		}),
	),
	'rules.list': operation(
		'List custom rules with namespace, origin and lifecycle filters.',
		'read',
		s.listRules,
		s.rulesPage,
		(query) => ({ method: 'GET', path: 'v1/custom-rules', query }),
	),
	'reviews.updateSettings': operation(
		'Change draft review, strictness and status checks for a specific repository.',
		'destructive',
		s.settingsUpdate,
		s.settings,
		({ repositoryId, ...body }) => ({
			method: 'PATCH',
			path: 'v1/review-settings',
			query: { repositoryId },
			body,
		}),
	),
	'reviews.findings': operation(
		'Give a reviewId by itself, a customRuleId, or both repositoryId and mergeRequestKey. The last pair can also be restricted by customRuleId.',
		'read',
		s.findings,
		s.findingPage,
		(query) => ({ method: 'GET', path: 'v1/findings', query }),
	),
	'reviews.create': operation(
		'Start a billable review of a pull request, two pushed commits or a diff. Posting on a pull request is opt-in.',
		'destructive',
		s.createReview,
		s.review,
		(body) => ({ method: 'POST', path: 'v1/code-reviews', body }),
	),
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
	rules: {
		delete: operations['rules.delete'].endpoint,
		update: operations['rules.update'].endpoint,
		create: operations['rules.create'].endpoint,
		get: operations['rules.get'].endpoint,
		list: operations['rules.list'].endpoint,
	},
	account: { whoami: operations['account.whoami'].endpoint },
	repositories: {
		list: operations['repositories.list'].endpoint,
		get: operations['repositories.get'].endpoint,
	},
	namespaces: { list: operations['namespaces.list'].endpoint },
	reviews: {
		updateSettings: operations['reviews.updateSettings'].endpoint,
		findings: operations['reviews.findings'].endpoint,
		create: operations['reviews.create'].endpoint,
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
type Operation = typeof operations;
type Field = keyof Operation[keyof Operation];

// Object.entries erases the link between a route and its own schemas. Each
// projection below copies the named fields from that same route, so the
// result can retain the per-route types without widening them to a union.
function project<K extends Field, L extends Field>(first: K, second: L) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			{ [first]: op[first], [second]: op[second] },
		]),
	) as { [Id in keyof Operation]: Pick<Operation[Id], K | L> };
}
function schemas<K extends 'input' | 'output'>(field: K) {
	// Only the selected field is extracted. Object.fromEntries loses its key-specific type.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operation]: Operation[Id][K] };
}

export const greptileEndpointSchemas = project('input', 'output');
export const greptileEndpointMeta = project('riskLevel', 'description');
export const greptileEndpointInputSchemas = schemas('input');
export const greptileEndpointOutputSchemas = schemas('output');
