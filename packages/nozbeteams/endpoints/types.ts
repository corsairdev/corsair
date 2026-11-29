import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type NozbeTeamsEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type NozbeTeamsEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const NozbeTeamsEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const NozbeTeamsEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
