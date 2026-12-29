import type { z } from 'zod';
import { operations } from './routes';

export type OuraOperationId = keyof typeof operations;
type MethodKey<K extends string> = K extends `${infer Group}.${infer Method}`
	? `${Group}${Capitalize<Method>}`
	: never;
type SchemaMap<S extends 'input' | 'output'> = {
	[K in OuraOperationId as MethodKey<K>]: (typeof operations)[K][S];
};

function schemas<S extends 'input' | 'output'>(side: S) {
	// Recreate the plugin's existing camelCase keys for every operation.
	return Object.fromEntries(
		Object.entries(operations).map(([id, route]) => [
			id.replace(/\.([a-z])/, (_, c: string) => c.toUpperCase()),
			route[side],
		]),
	) as SchemaMap<S>;
}
export const OuraEndpointInputSchemas = schemas('input');
export const OuraEndpointOutputSchemas = schemas('output');
export type OuraEndpointInputs = {
	[K in keyof SchemaMap<'input'>]: z.infer<SchemaMap<'input'>[K]>;
};
export type OuraEndpointOutputs = {
	[K in keyof SchemaMap<'output'>]: z.infer<SchemaMap<'output'>[K]>;
};
export type ProfileGetInput = OuraEndpointInputs['profileGet'];
export type ProfileGetResponse = OuraEndpointOutputs['profileGet'];
export type SummaryGetActivityInput = OuraEndpointInputs['summaryGetActivity'];
export type SummaryGetActivityResponse =
	OuraEndpointOutputs['summaryGetActivity'];
export type SummaryGetReadinessInput =
	OuraEndpointInputs['summaryGetReadiness'];
export type SummaryGetReadinessResponse =
	OuraEndpointOutputs['summaryGetReadiness'];
export type SummaryGetSleepInput = OuraEndpointInputs['summaryGetSleep'];
export type SummaryGetSleepResponse = OuraEndpointOutputs['summaryGetSleep'];
