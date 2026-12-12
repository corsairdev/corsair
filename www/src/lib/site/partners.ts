import { z } from 'zod';

// The /partners application: the choices the form shows and the check the API route runs.
// Kept in one place so the two can't drift apart.

export const PARTNER_TRACKS = [
	{ value: 'integration', label: 'List my app as an integration' },
	{ value: 'one-click', label: 'One-click sign-in for my app' },
	{ value: 'managed', label: 'Offer my API without a customer key' },
	{ value: 'platform', label: 'Build Corsair into my product' },
	{ value: 'co-marketing', label: 'Co-marketing or a launch' },
	{ value: 'other', label: 'Something else' },
] as const;

export const PARTNER_SURFACES = [
	{ value: 'rest', label: 'REST API' },
	{ value: 'graphql', label: 'GraphQL' },
	{ value: 'mcp', label: 'Remote MCP server' },
	{ value: 'webhooks', label: 'Webhooks' },
	{ value: 'sdk', label: 'SDK' },
	{ value: 'openapi', label: 'OpenAPI spec' },
] as const;

export const PARTNER_AUTH = [
	{ value: 'oauth', label: 'OAuth 2.0' },
	{ value: 'api-key', label: 'API key or token' },
	{ value: 'service-account', label: 'Service account' },
	{ value: 'basic', label: 'Username and password' },
	{ value: 'none', label: 'No sign-in' },
	{ value: 'other', label: 'Other (JWT, HMAC…)' },
] as const;

export const PARTNER_TEST_ACCOUNT = [
	{ value: 'yes', label: 'Yes, with the features turned on' },
	{ value: 'setup', label: 'Needs setting up' },
	{ value: 'no', label: 'No' },
] as const;

export const PARTNER_COMPANY_ACCOUNT = [
	{ value: 'existing-terms', label: 'Yes, under our existing terms' },
	{ value: 'agreement', label: 'Yes, with a partner agreement' },
	{ value: 'discuss', label: "Let's discuss" },
] as const;

type Values<T extends readonly { value: string }[]> = T[number]['value'];

const trackValues = PARTNER_TRACKS.map((t) => t.value) as [
	Values<typeof PARTNER_TRACKS>,
	...Values<typeof PARTNER_TRACKS>[],
];
const surfaceValues = PARTNER_SURFACES.map((s) => s.value) as [
	Values<typeof PARTNER_SURFACES>,
	...Values<typeof PARTNER_SURFACES>[],
];

const authValues = PARTNER_AUTH.map((s) => s.value) as [
	Values<typeof PARTNER_AUTH>,
	...Values<typeof PARTNER_AUTH>[],
];
const pick = <T extends readonly { value: string }[]>(list: T) =>
	z.enum(list.map((o) => o.value) as [Values<T>, ...Values<T>[]]).optional();

const line = (max: number) => z.string().trim().max(max);
const optionalUrl = line(300)
	.refine(
		(v) => v === '' || /^(https?:\/\/)?[^\s/$.?#][^\s]*\.[^\s]+$/i.test(v),
		{
			message: 'Enter a web address',
		},
	)
	.optional()
	.default('');

export const partnerApplicationSchema = z.object({
	name: line(120).min(1, 'Enter your name'),
	email: z.string().trim().max(200).email('Enter a work email'),
	company: line(120).min(1, 'Enter your company'),
	role: line(120).optional().default(''),
	website: optionalUrl,
	track: z.enum(trackValues),
	docs: optionalUrl,
	surfaces: z
		.array(z.enum(surfaceValues))
		.max(PARTNER_SURFACES.length)
		.default([]),
	auth: z.array(z.enum(authValues)).max(PARTNER_AUTH.length).default([]),
	testAccount: pick(PARTNER_TEST_ACCOUNT),
	noKey: z.boolean().default(false),
	pricingPage: optionalUrl,
	billing: line(500).optional().default(''),
	partnerPricing: line(500).optional().default(''),
	companyAccount: pick(PARTNER_COMPANY_ACCOUNT),
	message: line(4000).optional().default(''),
	// Left empty by people; bots that fill every field fill this one too.
	nickname: z.string().max(200).optional().default(''),
});

export type PartnerApplication = z.infer<typeof partnerApplicationSchema>;

export const PARTNER_INBOX = 'team@corsair.dev';

export function trackLabel(value: string) {
	return PARTNER_TRACKS.find((t) => t.value === value)?.label ?? value;
}

export function optionLabel(
	list: readonly { value: string; label: string }[],
	value: string | undefined,
) {
	if (!value) return '';
	return list.find((o) => o.value === value)?.label ?? value;
}
