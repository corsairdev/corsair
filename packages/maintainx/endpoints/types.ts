import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type MaintainxEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type MaintainxEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const MaintainxEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const MaintainxEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
