import { z } from 'zod';

const GetCurrentUserInputSchema = z.object({});

export type GetCurrentUserInput = z.infer<typeof GetCurrentUserInputSchema>;

const GetCurrentUserDataSchema = z.object({
	id: z.string(),
	// New accounts have no username yet and WakaTime sends null for it.
	username: z.string().nullish(),
	display_name: z.string().nullish(),
	email: z.string().nullish(),
});

const GetCurrentUserResponseSchema = z.object({
	data: GetCurrentUserDataSchema,
});

export type GetCurrentUserResponse = z.infer<
	typeof GetCurrentUserResponseSchema
>;

export type WakaTimeEndpointInputs = {
	getCurrentUser: GetCurrentUserInput;
};

export type WakaTimeEndpointOutputs = {
	getCurrentUser: GetCurrentUserResponse;
};

export const WakaTimeEndpointInputSchemas = {
	getCurrentUser: GetCurrentUserInputSchema,
} as const;

export const WakaTimeEndpointOutputSchemas = {
	getCurrentUser: GetCurrentUserResponseSchema,
} as const;
