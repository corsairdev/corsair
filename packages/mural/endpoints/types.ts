import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type MuralEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type MuralEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const MuralEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const MuralEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
