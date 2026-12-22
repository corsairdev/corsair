import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ApiError } from 'corsair/http';
import type { FieldNode, OperationDefinitionNode } from 'graphql';
import { buildSchema, Kind, parse, validate } from 'graphql';
import { z } from 'zod';
import { linearGeneratedEndpointMeta } from './endpoints/generated/catalog';
import { LINEAR_OPERATION_IDS } from './endpoints/generated/operation-types';
import {
	getLinearInputSchema,
	getLinearOutputSchema,
} from './endpoints/graphql-schema';
import {
	linearDefinition,
	linearDefinitionNames,
	linearOperation,
	linearOperationIds,
} from './endpoints/manifest';
import { createLinearOperation } from './endpoints/operations';
import { errorHandlers } from './error-handlers';
import { LinearGraphQLError } from './graphql-client';
import type { LinearContext } from './index';
import { linear, linearEndpointSchemas } from './index';

const mockRequest = jest.fn();
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	// `unknown` because the mock forwards whatever core's request() receives.
	request: (...args: unknown[]) => mockRequest(...args),
}));

// Linear's SDL (packages/sdk/src/schema.graphql in linear/linear), the same
// file the generator read.
const sdl = readFileSync(
	join(__dirname, 'endpoints/generated/schema.graphql'),
	'utf8',
);
const schema = buildSchema(sdl);

// The generated operations only use the key and the event logger. A
// database-free context skips event persistence.
const ctx = {
	key: 'lin_api_test_key',
	$getAccountId: async () => 'test-account',
} as LinearContext;

const JsonSchema: z.ZodType = z.lazy(() =>
	z
		.object({
			$ref: z.string().optional(),
			type: z.union([z.string(), z.array(z.string())]).optional(),
			description: z.string().optional(),
			enum: z.array(z.string()).optional(),
			required: z.array(z.string()).optional(),
			properties: z.record(z.string(), JsonSchema).optional(),
			additionalProperties: z.union([z.boolean(), JsonSchema]).optional(),
			items: JsonSchema.optional(),
			anyOf: z.array(JsonSchema).optional(),
		})
		.strict(),
);
const Operation = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*\.[a-z][A-Za-z0-9]*$/),
		kind: z.enum(['query', 'mutation']),
		field: z.string().regex(/^[_A-Za-z][A-Za-z0-9]*$/),
		document: z.string(),
		connection: z.literal(true).optional(),
		payload: z.literal(true).optional(),
		input: JsonSchema,
		output: JsonSchema,
	})
	.strict();

// The hand-written operations (with their own inputs, outputs and database sync).
const HAND_WRITTEN = [
	'cycles.list',
	'workflowStates.list',
	'issueLabels.list',
	'issueRelations.list',
	'issueRelations.create',
	'issues.list',
	'issues.get',
	'issues.create',
	'issues.update',
	'issues.delete',
	'comments.list',
	'comments.create',
	'comments.update',
	'comments.delete',
	'projects.list',
	'projects.get',
	'projects.create',
	'projects.update',
	'projects.delete',
	'teams.list',
	'teams.get',
	'users.list',
	'users.get',
];

beforeEach(() => mockRequest.mockReset());

describe('generated manifest', () => {
	it('has one well-formed entry per operation id', () => {
		expect(linearOperationIds).toEqual([...LINEAR_OPERATION_IDS]);
		expect(linearOperationIds.length).toBeGreaterThan(400);
		for (const id of linearOperationIds) {
			const operation = Operation.parse(linearOperation(id));
			expect(operation.id).toBe(id);
			expect(
				linearGeneratedEndpointMeta[
					id as keyof typeof linearGeneratedEndpointMeta
				],
			).toBeDefined();
		}
		for (const name of linearDefinitionNames) {
			JsonSchema.parse(linearDefinition(name));
		}
	});

	it('validates every document against Linear’s schema', () => {
		const failures: string[] = [];
		for (const id of linearOperationIds) {
			const operation = linearOperation(id);
			const errors = validate(schema, parse(operation.document));
			if (errors.length > 0) failures.push(`${id}: ${errors[0]?.message}`);
		}
		expect(failures).toEqual([]);
	});

	it('selects the declared root field with every argument as its own variable', () => {
		for (const id of linearOperationIds) {
			const operation = linearOperation(id);
			const document = parse(operation.document);
			expect(document.definitions).toHaveLength(1);
			const definition = document.definitions[0] as OperationDefinitionNode;
			expect(definition.kind).toBe(Kind.OPERATION_DEFINITION);
			expect(definition.operation).toBe(operation.kind);
			const selections = definition.selectionSet.selections as FieldNode[];
			expect(selections).toHaveLength(1);
			const root = selections[0]!;
			expect(root.kind).toBe(Kind.FIELD);
			expect(root.name.value).toBe(operation.field);
			expect(root.alias).toBeUndefined();
			const declared = Object.keys(operation.input.properties ?? {}).sort();
			expect(
				(definition.variableDefinitions ?? [])
					.map((variable) => variable.variable.name.value)
					.sort(),
			).toEqual(declared);
			for (const arg of root.arguments ?? []) {
				expect(arg.value).toEqual(
					expect.objectContaining({
						kind: Kind.VARIABLE,
						name: expect.objectContaining({ value: arg.name.value }),
					}),
				);
			}
			expect(
				(root.arguments ?? []).map((arg) => arg.name.value).sort(),
			).toEqual(declared);
		}
	});

	it('declares every argument and calls the right root field', () => {
		const root = {
			query: schema.getQueryType()!.getFields(),
			mutation: schema.getMutationType()!.getFields(),
		};
		for (const id of linearOperationIds) {
			const operation = linearOperation(id);
			const field = root[operation.kind][operation.field];
			expect(field).toBeDefined();
			expect(field!.deprecationReason).toBeFalsy();
			const args = field!.args.filter((arg) => !arg.deprecationReason);
			expect(Object.keys(operation.input.properties ?? {}).sort()).toEqual(
				args.map((arg) => arg.name).sort(),
			);
			const required = args
				.filter(
					(arg) =>
						arg.type.toString().endsWith('!') && arg.defaultValue === undefined,
				)
				.map((arg) => arg.name)
				.sort();
			expect([...(operation.input.required ?? [])].sort()).toEqual(required);
		}
	});

	it('builds every input and output schema', () => {
		for (const id of linearOperationIds) {
			expect(getLinearInputSchema(id)).toBeDefined();
			expect(getLinearOutputSchema(id)).toBeDefined();
		}
	});

	it('keeps the hand-written operations and merges both trees', () => {
		const plugin = linear();
		// `unknown` because the test only checks which endpoints exist.
		const tree = plugin.endpoints as Record<string, Record<string, unknown>>;
		let count = 0;
		for (const [group, actions] of Object.entries(tree)) {
			for (const action of Object.keys(actions)) {
				count++;
				const id = `${group}.${action}`;
				expect(
					plugin.endpointMeta?.[id as keyof typeof plugin.endpointMeta],
				).toBeDefined();
				expect(
					linearEndpointSchemas[id as keyof typeof linearEndpointSchemas],
				).toBeDefined();
			}
		}
		expect(count).toBe(LINEAR_OPERATION_IDS.length + HAND_WRITTEN.length);
		for (const id of HAND_WRITTEN) {
			const [group, action] = id.split('.') as [string, string];
			expect(typeof tree[group]?.[action]).toBe('function');
			// Not generated again under the same name.
			expect(linearOperationIds).not.toContain(id);
		}
		expect(plugin.webhooks).toHaveProperty('issues.create');
	});

	it('spells out an argument’s input object but not deeply nested filters', () => {
		const input = getLinearInputSchema('comments.listAll');
		expect(
			input.safeParse({ filter: { body: { contains: 'x' } }, first: 5 })
				.success,
		).toBe(true);
		// A comparator is checked field by field.
		expect(
			input.safeParse({ filter: { body: { containz: 'x' } } }).success,
		).toBe(false);
		// A nested filter (user, issue, and/or) is passed for Linear to check.
		expect(
			input.safeParse({
				filter: {
					user: { email: { eq: 'ada@example.com' } },
					and: [{ issue: { team: { key: { eq: 'ENG' } } } }],
				},
			}).success,
		).toBe(true);
		expect(input.safeParse({ filter: {}, nope: 1 }).success).toBe(false);
		// null clears a nullable field (GraphQL's null); a required one refuses it.
		const update = getLinearInputSchema('issueLabels.update');
		expect(
			update.safeParse({ id: 'l1', input: { description: null } }).success,
		).toBe(true);
		expect(update.safeParse({ id: null, input: {} }).success).toBe(false);
		expect(
			getLinearInputSchema('issueLabels.create').safeParse({}).success,
		).toBe(false);
	});
});

describe('generated operation calls', () => {
	const page = {
		nodes: [
			{
				id: 'c1',
				body: 'Hi',
				issue: { id: 'i1', identifier: 'ENG-1', title: 'T' },
			},
		],
		pageInfo: {
			hasNextPage: true,
			endCursor: 'cur2',
			hasPreviousPage: false,
			startCursor: 'cur1',
		},
	};

	it('sends the fixed document with the validated variables and the key', async () => {
		mockRequest.mockResolvedValue({ data: { comments: page } });
		const result = await createLinearOperation('comments.listAll')(ctx, {
			first: 2,
			after: 'cur1',
			filter: { body: { contains: 'Hi' } },
		});
		expect(result).toEqual(page);
		const [config, options] = mockRequest.mock.calls[0]!;
		expect(config.BASE).toBe('https://api.linear.app/graphql');
		expect(config.HEADERS.Authorization).toBe('lin_api_test_key');
		expect(options.method).toBe('POST');
		expect(options.body.query).toBe(
			linearOperation('comments.listAll').document,
		);
		expect(options.body.variables).toEqual({
			first: 2,
			after: 'cur1',
			filter: { body: { contains: 'Hi' } },
		});
	});

	it('pages with the cursor from pageInfo', async () => {
		mockRequest
			.mockResolvedValueOnce({ data: { comments: page } })
			.mockResolvedValueOnce({
				data: {
					comments: {
						nodes: [],
						pageInfo: { hasNextPage: false, endCursor: null },
					},
				},
			});
		const list = createLinearOperation('comments.listAll');
		const first = await list(ctx, { first: 1 });
		const second = await list(ctx, {
			first: 1,
			after: first.pageInfo?.endCursor ?? undefined,
		});
		expect(second.nodes).toEqual([]);
		expect(mockRequest.mock.calls[1]![1].body.variables).toEqual({
			first: 1,
			after: 'cur2',
		});
	});

	it('refuses bad input before calling Linear, without echoing it', async () => {
		await expect(
			createLinearOperation('issueLabels.create')(ctx, {
				// @ts-expect-error an argument the operation doesn't take
				secretField: 'private',
			}),
		).rejects.toThrow(/this operation takes input, replaceTeamLabels/);
		await expect(
			createLinearOperation('issueLabels.create')(
				ctx,
				// @ts-expect-error input is required
				{},
			),
		).rejects.toThrow(/Invalid input for linear issueLabels.create: input/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('raises a root GraphQL error with a status and without the values sent', async () => {
		mockRequest.mockResolvedValue({
			data: null,
			errors: [
				{
					message: 'Entity not found: Issue ENG-404-private-title',
					path: ['issue'],
					extensions: { code: 'INPUT_ERROR', statusCode: 400 },
				},
			],
		});
		const error = await createLinearOperation('attachments.listForUrl')(ctx, {
			url: 'ENG-404-private-title',
			// `unknown` because a rejection can be any value.
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(LinearGraphQLError);
		expect((error as LinearGraphQLError).status).toBe(404);
		expect((error as Error).message).toBe(
			'Linear 404 INPUT_ERROR: Entity not found: Issue [REDACTED]',
		);
	});

	it('maps Linear error codes to statuses', async () => {
		for (const [code, status] of [
			['RATELIMITED', 429],
			['FORBIDDEN', 403],
			['AUTHENTICATION_ERROR', 401],
		] as const) {
			mockRequest.mockResolvedValueOnce({
				data: null,
				errors: [{ message: 'nope', path: ['viewer'], extensions: { code } }],
			});
			const error = await createLinearOperation('users.me')(ctx, {}).catch(
				// `unknown` because a rejection can be any value.
				(e: unknown) => e,
			);
			expect((error as LinearGraphQLError).status).toBe(status);
			expect((error as Error).message).toContain(code);
		}
	});

	it('keeps an answer whose only errors are inside the result', async () => {
		mockRequest.mockResolvedValue({
			data: { viewer: { id: 'u1', name: 'Ada', organization: null } },
			errors: [{ message: 'Forbidden', path: ['viewer', 'organization'] }],
		});
		await expect(createLinearOperation('users.me')(ctx, {})).resolves.toEqual({
			id: 'u1',
			name: 'Ada',
			organization: null,
		});
	});

	it('treats a payload with success: false as an error', async () => {
		mockRequest.mockResolvedValue({
			data: { issueLabelDelete: { success: false, lastSyncId: 1 } },
		});
		await expect(
			createLinearOperation('issueLabels.delete')(ctx, { id: 'l1' }),
		).rejects.toThrow('Linear 409: issueLabelDelete reported success: false');
	});

	it('keeps the error text of an unsuccessful payload, without the values sent', async () => {
		mockRequest.mockResolvedValue({
			data: {
				integrationGitlabTestConnection: {
					success: false,
					lastSyncId: 1,
					error:
						'Could not reach gitlab.private.example (token glpat-secret-1)',
				},
			},
		});
		await expect(
			createLinearOperation('integrations.gitlabTestConnection')(ctx, {
				integrationId: 'glpat-secret-1',
			}),
		).rejects.toThrow(
			'Linear 409: integrationGitlabTestConnection reported success: false: Could not reach gitlab.private.example (token [REDACTED])',
		);
	});

	it('does not report a write done when the payload has no success flag', async () => {
		mockRequest.mockResolvedValue({
			data: { issueLabelDelete: { lastSyncId: 1 } },
		});
		await expect(
			createLinearOperation('issueLabels.delete')(ctx, { id: 'l1' }),
		).rejects.toThrow(
			'Linear 502: issueLabelDelete answered without success: true',
		);
	});

	it('scrubs values sent at any depth from error messages', async () => {
		// `unknown` because the filter is nested test data of any depth.
		let filter: Record<string, unknown> = {
			user: { email: { eq: 'ada@example.com' } },
		};
		for (let depth = 0; depth < 12; depth++) filter = { and: [filter] };
		mockRequest.mockResolvedValue({
			data: null,
			errors: [
				{
					message: 'Unknown user ada@example.com',
					path: ['comments'],
					extensions: { code: 'INPUT_ERROR' },
				},
			],
		});
		await expect(
			createLinearOperation('comments.listAll')(ctx, { filter }),
		).rejects.toThrow('Linear 400 INPUT_ERROR: Unknown user [REDACTED]');
	});

	it('scrubs a filter that contains itself without looping', async () => {
		// `unknown` because the filter is test data built to contain itself.
		const filter: Record<string, unknown> = {
			body: { contains: 'private-cyclic-text' },
		};
		filter.and = [filter];
		mockRequest.mockResolvedValue({
			data: null,
			errors: [
				{ message: 'Bad filter private-cyclic-text', path: ['comments'] },
			],
		});
		await expect(
			createLinearOperation('comments.listAll')(ctx, { filter }),
		).rejects.toThrow('Linear 400: Bad filter [REDACTED]');
	});

	it('returns a successful payload with its entity', async () => {
		const payload = {
			success: true,
			lastSyncId: 7,
			issueLabel: { id: 'l1', name: 'corsair-test', color: '#ff0000' },
		};
		mockRequest.mockResolvedValue({ data: { issueLabelCreate: payload } });
		await expect(
			createLinearOperation('issueLabels.create')(ctx, {
				input: { name: 'corsair-test', color: '#ff0000' },
			}),
		).resolves.toEqual(payload);
	});

	it('rebuilds an HTTP error without the request data, keeping its status', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: '',
					body: { query: 'q', variables: { input: { name: 'private-name' } } },
					headers: { Authorization: 'lin_api_test_key' },
				},
				{
					url: 'https://api.linear.app/graphql',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						errors: [
							{
								message: 'Rate limit exceeded for private-name',
								extensions: { code: 'RATELIMITED' },
							},
						],
					},
				},
				'Bad Request',
				{ retryAfter: 2000 },
			),
		);
		const error = (await createLinearOperation('issueLabels.create')(ctx, {
			input: { name: 'private-name' },
			// `unknown` because a rejection can be any value.
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(400);
		expect(error.retryAfter).toBe(2000);
		expect(error.message).toBe(
			'Linear 400 RATELIMITED: Rate limit exceeded for [REDACTED]',
		);
		expect(JSON.stringify(error.request)).not.toContain('private-name');
		expect(JSON.stringify(error.request)).not.toContain('lin_api_test_key');
	});

	it('refuses a response that does not match the selected fields', async () => {
		mockRequest.mockResolvedValue({ data: { comments: { nodes: 'x' } } });
		await expect(
			createLinearOperation('comments.listAll')(ctx, {}),
		).rejects.toThrow(/response did not match its schema: nodes/);
	});
});

describe('network retries', () => {
	it.each([
		['comments.listAll', 3],
		['issues.list', 3],
		['issues.batchCreate', 0],
		['issues.create', 0],
		['issueLabels.delete', 0],
	])('%s retries a network failure %i times', async (operation, retries) => {
		const error = new Error('fetch failed');
		const context = {
			pluginId: 'linear',
			operation,
			input: {},
			originalError: error,
		};
		expect(errorHandlers.NETWORK_ERROR.match(error, context)).toBe(true);
		await expect(
			errorHandlers.NETWORK_ERROR.handler(error, context),
		).resolves.toEqual({ maxRetries: retries });
	});
});
