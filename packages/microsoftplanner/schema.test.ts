import { microsoftplannerEndpointMeta } from './endpoints/catalog';
import {
	MicrosoftPlannerManifestSchema,
	microsoftplannerDefinitions,
	microsoftplannerManifest,
	microsoftplannerOperations,
} from './endpoints/manifest';
import {
	getMicrosoftPlannerInputSchema,
	getMicrosoftPlannerOutputSchema,
} from './endpoints/openapi-schema';
import type {
	MicrosoftPlannerOperationInputs,
	MicrosoftPlannerOperationOutputs,
} from './endpoints/operation-types';
import { MICROSOFTPLANNER_OPERATION_IDS } from './endpoints/operation-types';

const ids = microsoftplannerOperations.map((operation) => operation.id);
const OPERATION_COUNT = 30;

describe('microsoftplanner-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			MicrosoftPlannerManifestSchema.safeParse(microsoftplannerManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...MICROSOFTPLANNER_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			microsoftplannerOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in microsoftplannerDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(microsoftplannerManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of microsoftplannerOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{([^{}]+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('accepts and preserves dynamic assignee keys', () => {
		const assigneeId = '00000000-0000-4000-8000-000000000001';
		const input: MicrosoftPlannerOperationInputs['assignedToTaskBoardFormat.update'] =
			{
				plannerTaskId: 'task-1',
				ifMatch: 'etag',
				orderHintsByAssignee: { [assigneeId]: ' !' },
			};
		const output: MicrosoftPlannerOperationOutputs['assignedToTaskBoardFormat.get'] =
			{
				orderHintsByAssignee: { [assigneeId]: ' !' },
			};
		expect(
			getMicrosoftPlannerInputSchema('assignedToTaskBoardFormat.update').parse(
				input,
			),
		).toEqual(input);
		expect(
			getMicrosoftPlannerOutputSchema('assignedToTaskBoardFormat.get').parse(
				output,
			),
		).toEqual(output);
		expect(output.orderHintsByAssignee?.[assigneeId]).toBe(' !');
	});

	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getMicrosoftPlannerInputSchema(id);
				getMicrosoftPlannerOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const schema = getMicrosoftPlannerInputSchema('tasks.get');
		const valid = { plannerTaskId: 'task-1' };
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const response = { __added_later__: { nested: true } };
		expect(
			getMicrosoftPlannerOutputSchema('tasks.get').parse(response),
		).toEqual(response);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = microsoftplannerOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					microsoftplannerEndpointMeta[
						o.id as keyof typeof microsoftplannerEndpointMeta
					].riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = microsoftplannerOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					microsoftplannerEndpointMeta[
						o.id as keyof typeof microsoftplannerEndpointMeta
					].riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					microsoftplannerEndpointMeta[
						id as keyof typeof microsoftplannerEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
