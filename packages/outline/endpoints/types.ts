import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type OutlineEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type OutlineEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const OutlineEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const OutlineEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
