import { z } from 'zod';

// Inputs use descriptive names; outputs are `.loose()` with documented fields
// nullish, because both products add fields and withhold some per plan (a
// Telegram `post_url` comes back `null` with `post_url_locked: true` below
// the plans that may see it).
// References: https://haveibeenransom.com/howapi and https://breach.house/docs

const HOSTNAME =
	/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

/**
 * A plain domain name — no scheme, path, port or trailing dot — because the
 * metadata endpoint matches the value against its `domain` field, and a URL
 * would silently match nothing. Lowercased here so the lookup, the log line
 * and the caller's own records all agree on one spelling.
 */
const DomainSchema = z
	.string()
	.transform((value) => value.trim().toLowerCase())
	.pipe(
		z
			.string()
			.regex(HOSTNAME, 'Expected a plain domain name, e.g. example.com')
			.describe('The domain to check, e.g. example.com.'),
	);

// ── haveibeenransom ─────────────────────────────────────────────────────────

/**
 * One breach-metadata row from HaveIBeenRansom: which leak sourced it, who
 * posted it, and the company it touches. The docs' example names the count
 * `Identities Found`, space and all, so the schema keeps the provider's key.
 */
const MetadataRecordSchema = z
	.object({
		id: z.union([z.string(), z.number()]).nullish(),
		id_source: z.union([z.string(), z.number()]).nullish(),
		group_name: z.string().nullish(),
		post_title: z.string().nullish(),
		// null with `post_url_locked: true` when the post is a Telegram link
		// the caller's plan may not see.
		post_url: z.string().nullish(),
		post_url_locked: z.boolean().nullish(),
		website: z.string().nullish(),
		country: z.string().nullish(),
		description: z.string().nullish(),
		discovered: z.string().nullish(),
		indexed: z.string().nullish(),
		'Identities Found': z.number().nullish(),
	})
	.loose();

export type HaveIBeenRansomMetadataRecord = z.infer<
	typeof MetadataRecordSchema
>;

const MetadataPaginationSchema = z
	.object({
		current_page: z.number().nullish(),
		total_pages: z.number().nullish(),
		total_sources: z.number().nullish(),
		has_next: z.boolean().nullish(),
		has_previous: z.boolean().nullish(),
	})
	.loose();

const DomainLookupInputSchema = z.object({
	domain: DomainSchema,
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'1-based page of results, 20 per page. Defaults to 1; stop when `pagination.has_next` is false.',
		),
	dataset: z
		.enum(['ransomware', 'breach'])
		.optional()
		.describe(
			'Limit the sources to ransomware leaks (`ransomware`) or traditional breaches (`breach`). Omit it to search every dataset.',
		),
});

export type DomainLookupInput = z.infer<typeof DomainLookupInputSchema>;

const DomainLookupResponseSchema = z
	.object({
		success: z.boolean().nullish(),
		results: z.array(MetadataRecordSchema).nullish(),
		pagination: MetadataPaginationSchema.nullish(),
		// Echoed by the provider only when `dataset` was sent.
		dataset: z.string().nullish(),
	})
	.loose();

export type DomainLookupResponse = z.infer<typeof DomainLookupResponseSchema>;

// ── breachhouse ─────────────────────────────────────────────────────────────

/**
 * One Breach House record. The four sources (ransomware victims, breaches,
 * leads, stealers) share the listing fields below; each adds its own on top
 * (`t2_time` and the `hibr` block on ransomware, `telegram` on breaches and
 * stealers), which `.loose()` passes through rather than modelling here.
 */
const BreachHouseRecordSchema = z
	.object({
		id: z.union([z.string(), z.number()]).nullish(),
		victim_id: z.string().nullish(),
		post_title: z.string().nullish(),
		group_name: z.string().nullish(),
		country: z.string().nullish(),
		website: z.string().nullish(),
		description: z.string().nullish(),
		discovered: z.string().nullish(),
		post_url: z.string().nullish(),
		post_url_locked: z.boolean().nullish(),
		// Ransomware only: when the victim was publicly disclosed, whether
		// HaveIBeenRansom has indexed the leak, and its live leak-site status.
		t2_time: z.string().nullish(),
		hibr_indexed: z.boolean().nullish(),
		is_indexed: z.boolean().nullish(),
		indexed: z.string().nullish(),
		leak_status: z.string().nullish(),
		download_available: z.boolean().nullish(),
		download_locked: z.boolean().nullish(),
	})
	.loose();

export type BreachHouseRecord = z.infer<typeof BreachHouseRecordSchema>;

/** One source's slice of a cross-source search: its total and this page. */
const BreachHouseSearchSectionSchema = z
	.object({
		total: z.number().nullish(),
		results: z.array(BreachHouseRecordSchema).nullish(),
	})
	.loose();

export type BreachHouseSearchSection = z.infer<
	typeof BreachHouseSearchSectionSchema
>;

const SearchInputSchema = z.object({
	query: z
		.string()
		.trim()
		.min(1)
		.describe(
			'Free text matched against titles, descriptions, websites, countries and names across all four sources; a bare domain works, as vendor due diligence usually wants.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'Maximum results per source. Breach House defaults to 25 and caps at 200.',
		),
});

export type SearchInput = z.infer<typeof SearchInputSchema>;

/**
 * The search answer is keyed by source, and the key is the category: a record
 * under `ransomware` is a leak-site victim, under `stealers` an infostealer
 * log listing, and so on. Sections with no hits still answer, with a total
 * of 0, so an empty section is a checked-and-clear result, not a gap.
 */
const SearchResponseSchema = z
	.object({
		ransomware: BreachHouseSearchSectionSchema.nullish(),
		breaches: BreachHouseSearchSectionSchema.nullish(),
		leads: BreachHouseSearchSectionSchema.nullish(),
		stealers: BreachHouseSearchSectionSchema.nullish(),
	})
	.loose();

export type SearchResponse = z.infer<typeof SearchResponseSchema>;

// ── Registry ──────────────────────────────────────────────────────────────

export type DarkEyeEndpointInputs = {
	haveibeenransomDomainLookup: DomainLookupInput;
	breachhouseSearch: SearchInput;
};

export type DarkEyeEndpointOutputs = {
	haveibeenransomDomainLookup: DomainLookupResponse;
	breachhouseSearch: SearchResponse;
};

export const DarkEyeEndpointInputSchemas = {
	haveibeenransomDomainLookup: DomainLookupInputSchema,
	breachhouseSearch: SearchInputSchema,
} as const;

export const DarkEyeEndpointOutputSchemas = {
	haveibeenransomDomainLookup: DomainLookupResponseSchema,
	breachhouseSearch: SearchResponseSchema,
} as const;
