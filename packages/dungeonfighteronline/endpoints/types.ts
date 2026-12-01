import { z } from 'zod';

const ExampleGetInputSchema = z.object({
	id: z.string(),
});

export type ExampleGetInput = z.infer<typeof ExampleGetInputSchema>;

const ExampleGetResponseSchema = z.object({
	id: z.string(),
});

export type ExampleGetResponse = z.infer<typeof ExampleGetResponseSchema>;

export type DungeonFighterOnlineEndpointInputs = {
	exampleGet: ExampleGetInput;
};

export type DungeonFighterOnlineEndpointOutputs = {
	exampleGet: ExampleGetResponse;
};

export const DungeonFighterOnlineEndpointInputSchemas = {
	exampleGet: ExampleGetInputSchema,
} as const;

export const DungeonFighterOnlineEndpointOutputSchemas = {
	exampleGet: ExampleGetResponseSchema,
} as const;
