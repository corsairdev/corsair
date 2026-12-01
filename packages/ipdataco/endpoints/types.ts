import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type IpdataCoEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type IpdataCoEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const IpdataCoEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const IpdataCoEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
