import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type DialMyCallsEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type DialMyCallsEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const DialMyCallsEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const DialMyCallsEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
