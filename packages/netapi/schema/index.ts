// NetAPI answers are point-in-time lookups (feed status, rank, DNS and
// registration data), so nothing is stored locally.
export const NetapiSchema = {
	version: '1.0.0',
	entities: {},
} as const;
