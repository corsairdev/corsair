import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type MezmoEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type MezmoEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const MezmoEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const MezmoEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
