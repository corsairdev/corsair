import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type L2sEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type L2sEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const L2sEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const L2sEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
