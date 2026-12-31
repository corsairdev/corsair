import { z } from 'zod';

/**
 * The latest copy of a job that a search or a lookup returned. The posting's
 * text (`description_text`, `description_html`) and `source_fields` are
 * returned to the caller but not stored. Fields mirror the API's job object
 * (https://thejobsapi.com/docs/jobs) and stay nullable, as the API sends them.
 */
export const ThejobsapiJobEntity = z.object({
	id: z.number().int(),
	title: z.string().nullish(),
	organization: z.string().nullish(),
	url: z.string().nullish(),
	apply_url: z.string().nullish(),
	source: z.string().nullish(),
	source_type: z.string().nullish(),
	board: z.string().nullish(),
	status: z.string().nullish(),
	posted_at: z.string().nullish(),
	first_seen_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	expired_at: z.string().nullish(),
	valid_through: z.string().nullish(),
	locations: z
		.array(
			z.object({
				label: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				province: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			}),
		)
		.nullish(),
	remote: z.boolean().nullish(),
	work_arrangement: z.string().nullish(),
	employment_types: z.array(z.string()).nullish(),
	// The employer's stated figures, per `period`, in `currency`. Never estimated.
	salary: z
		.object({
			min: z.number().nullish(),
			max: z.number().nullish(),
			currency: z.string().nullish(),
			period: z.string().nullish(),
		})
		.nullish(),
});

export type ThejobsapiJobEntity = z.infer<typeof ThejobsapiJobEntity>;
