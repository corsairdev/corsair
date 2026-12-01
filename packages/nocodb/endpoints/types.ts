import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type NocoDBEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type NocoDBEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const NocoDBEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const NocoDBEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
