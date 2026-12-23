import { z } from 'zod';
import type { NocoDBOperationDefinitions } from './operations';

export const NocoDBJsonSchema = z.json();

export type NocoDBJson = z.infer<typeof NocoDBJsonSchema>;

export type NocoDBQueryValue =
	| string
	| number
	| boolean
	| NocoDBJson[]
	| Record<string, NocoDBJson>;

export type NocoDBOperationInput = {
	path: object;
	query?: object;
	body?: NocoDBJson | object;
};

export type NocoDBOperationOutput = NocoDBJson | object | undefined;

export type NocoDBOperationKey = keyof typeof NocoDBOperationDefinitions;

export type NocoDBOperationInputFor<Key extends NocoDBOperationKey> = z.input<
	(typeof NocoDBOperationDefinitions)[Key]['inputSchema']
>;

export type NocoDBOperationOutputFor<Key extends NocoDBOperationKey> = z.output<
	(typeof NocoDBOperationDefinitions)[Key]['outputSchema']
>;

export type NocoDBEndpointInputSchemas = {
	[Key in NocoDBOperationKey]: (typeof NocoDBOperationDefinitions)[Key]['inputSchema'];
};

export type NocoDBEndpointOutputSchemas = {
	[Key in NocoDBOperationKey]: (typeof NocoDBOperationDefinitions)[Key]['outputSchema'];
};

export const NocoDBOperationOutputSchema = z.union([
	NocoDBJsonSchema,
	z.undefined(),
]);
