import {
	InfisicalEndpointInputSchemas,
	InfisicalEndpointOutputSchemas,
} from './endpoints/types';
import { infisical } from './index';

// YAML examples can contain any nested provider input. The test validates each one with its route schema.
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

it('documents valid arguments for each registered operation', () => {
	expect(Object.keys(docs.apiExamples).sort()).toEqual(
		Object.keys(InfisicalEndpointOutputSchemas).sort(),
	);
	for (const [name, schema] of Object.entries(InfisicalEndpointInputSchemas)) {
		expect(schema.safeParse(docs.apiExamples[name]?.args).success).toBe(true);
	}
});

it('keeps Infisical secret values out of the plugin database', () => {
	expect(infisical().schema?.entities).toEqual({});
});

it('keeps named-secret writes on their single-resource routes', () => {
	const input = {
		projectId: 'project-id',
		environment: 'dev',
		secretValue: 'fixture-value',
	};
	expect(
		InfisicalEndpointInputSchemas['secrets.create'].safeParse({
			...input,
			secretName: 'move',
		}).success,
	).toBe(false);
	expect(
		InfisicalEndpointInputSchemas['secrets.delete'].safeParse({
			...input,
			secretName: 'batch',
		}).success,
	).toBe(false);
	expect(
		InfisicalEndpointInputSchemas['secrets.create'].safeParse({
			...input,
			secretName: 'BATCH',
		}).success,
	).toBe(true);
});
