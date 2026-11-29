import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type ProductlaneEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type ProductlaneEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const ProductlaneEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const ProductlaneEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
