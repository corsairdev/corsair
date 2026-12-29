import type { z } from 'zod';
import { scrapingRabbitEndpointSchemas, scrapingrabbit } from '../index';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('../plugin-docs.yaml') as {
	connect: { check: { op: string } };
	examples: { read: { path: string; args: object } };
	apiExamples: Record<string, { args: object }>;
};
const schemas = new Map<string, { input: z.ZodType }>(
	Object.entries(scrapingRabbitEndpointSchemas),
);
const plugin = scrapingrabbit();

it('has only read operations', () => {
	const risks = Object.values(plugin.endpointMeta ?? {}).map(
		(meta) => meta.riskLevel,
	);
	expect(risks).toHaveLength(schemas.size);
	expect(new Set(risks)).toEqual(new Set(['read']));
});

it('stores nothing', () => {
	expect(plugin.schema?.entities).toEqual({});
});

it('documents every operation with an input its schema accepts', () => {
	expect(Object.keys(docs.apiExamples).sort()).toEqual(
		[...schemas.keys()].sort(),
	);
	const examples = [
		...Object.entries(docs.apiExamples),
		[docs.examples.read.path, docs.examples.read] as const,
	];
	for (const [operation, { args }] of examples) {
		expect(schemas.get(operation)?.input.safeParse(args).error).toBeUndefined();
	}
});

it('checks a pasted key with the free read', () => {
	expect(docs.connect.check.op).toBe('account.credits');
});
