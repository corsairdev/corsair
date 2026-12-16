import { z } from 'zod';

export const DefineInput = z.object({ word: z.string() });
export const DefineOutput = z.object({
	entries: z.array(
		z.object({
			part_of_speech: z.string().optional(),
			definitions: z.array(z.string()),
		}),
	),
	suggestions: z.array(z.string()),
});

export const EndpointInputSchemas = {
	'words.define': DefineInput,
};

export const EndpointOutputSchemas = {
	'words.define': DefineOutput,
};
