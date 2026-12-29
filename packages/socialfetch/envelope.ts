import { z } from 'zod';

/** What every successful call returns next to its `data`. */
export type SocialfetchMeta = {
	requestId?: string | null;
	/** Credits this call cost. */
	creditsCharged?: number | null;
	version?: string | null;
	/** True when the source was down and this is its last good answer, up to 24 hours old. */
	stale?: boolean | null;
	/** When a stale answer was fetched. */
	fetchedAt?: string | null;
};

export type SocialfetchResult<Data> = {
	data: Data;
	meta: SocialfetchMeta;
};

export const metaSchema = z.looseObject({
	requestId: z
		.string()
		.nullish()
		.describe('Names this call; quote it to Social Fetch support.'),
	creditsCharged: z.number().nullish().describe('Credits this call cost.'),
	version: z.string().nullish(),
	stale: z
		.boolean()
		.nullish()
		.describe(
			'True when the source was down and this is its last good answer, up to 24 hours old.',
		),
	fetchedAt: z.string().nullish().describe('When a stale answer was fetched.'),
});
