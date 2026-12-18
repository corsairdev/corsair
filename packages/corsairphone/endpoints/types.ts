import { z } from 'zod';

/** Credits a lookup costs, by where the number came from (the 12-18 pricing doc). A miss costs nothing. */
export const PHONE_CREDITS = { standard: 5, deep: 250 } as const;

export const phonesFindInput = z.object({
	linkedin_url: z
		.string()
		.trim()
		.min(1)
		.describe(
			'LinkedIn profile URL of the person, such as https://www.linkedin.com/in/jane-doe. Take it from a Corsair People result.',
		),
	deep: z
		.boolean()
		.default(true)
		.describe(
			`Try the deeper phone search when the standard one finds nothing. A number found there costs ${PHONE_CREDITS.deep} credits instead of ${PHONE_CREDITS.standard}; false stops at the standard search.`,
		),
});

const Phone = z.object({
	number: z.string().describe('E.164, such as +14155550123.'),
	do_not_call: z
		.array(z.string())
		.nullable()
		.describe(
			'Do-not-call registries that list the number (us-national is the US National Do Not Call Registry), when checked. Null means not checked, not cleared.',
		),
});

export const phonesFindOutput = z.object({
	found: z.boolean(),
	phones: z.array(Phone),
	/** Which search found it: `standard`, `deep`, or null on a miss. */
	search: z.enum(['standard', 'deep']).nullable(),
	/** What the call is billed: Hub charges `usage.credits`. */
	usage: z.object({ credits: z.number().int().min(0) }),
});

export type CorsairPhoneEndpointInputs = {
	'phones.find': z.input<typeof phonesFindInput>;
};

export type CorsairPhoneEndpointOutputs = {
	'phones.find': z.infer<typeof phonesFindOutput>;
};

export const CorsairPhoneEndpointInputSchemas = {
	'phones.find': phonesFindInput,
} as const;

export const CorsairPhoneEndpointOutputSchemas = {
	'phones.find': phonesFindOutput,
} as const;
