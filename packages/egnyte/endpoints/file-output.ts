import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

export const EgnyteFileOutputSchema = z.union([
	FileOutputSchema,
	FileOutputSchema.omit({ byteLength: true }).extend({
		contentOmitted: z.literal('over_limit'),
		bytesRead: z
			.number()
			.int()
			.nonnegative()
			.describe(
				'Bytes received before cancelling when Egnyte did not report the file size.',
			),
	}),
]);
export type EgnyteFileOutput = z.output<typeof EgnyteFileOutputSchema>;
