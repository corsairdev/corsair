import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type HydraDbEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type HydraDbEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const HydraDbEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const HydraDbEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
