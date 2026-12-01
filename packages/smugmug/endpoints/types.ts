import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type SmugMugEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type SmugMugEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const SmugMugEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const SmugMugEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
