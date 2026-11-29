import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type MXTechnologiesEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type MXTechnologiesEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const MXTechnologiesEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const MXTechnologiesEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
