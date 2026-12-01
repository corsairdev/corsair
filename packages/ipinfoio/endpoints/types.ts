import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type IpinfoIoEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type IpinfoIoEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const IpinfoIoEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const IpinfoIoEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
