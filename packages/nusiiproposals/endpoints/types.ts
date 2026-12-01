import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type NusiiProposalsEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type NusiiProposalsEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const NusiiProposalsEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const NusiiProposalsEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
