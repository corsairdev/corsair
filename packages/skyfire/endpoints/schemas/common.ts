import { z } from 'zod';

/**
 * Rejects empty strings, `.` / `..`, path separators, query/fragment delimiters,
 * percent signs, quotes, and whitespace/control characters before a route segment
 * is URL-encoded into a path.
 */
export function isSafeRouteSegment(value: string): boolean {
	if (value.length === 0 || value === '.' || value === '..') {
		return false;
	}
	return !/[/\\?%#'"\s\x00-\x1f\x7f]/.test(value);
}

export const NonEmptyStringSchema = z.string().trim().min(1);

export const UuidSchema = z
	.string()
	.uuid()
	.refine(isSafeRouteSegment, 'Identifier contains unsafe path characters');

export const EmailPathSchema = z
	.string()
	.trim()
	.email()
	.refine(isSafeRouteSegment, 'Email contains unsafe path characters');

export const EmptyInputSchema = z.object({}).strict();

export const TokenTypeSchema = z.enum(['kya', 'pay', 'kya-pay']);
export type TokenType = z.infer<typeof TokenTypeSchema>;

export const ChargeableTokenTypeSchema = z.enum(['pay', 'kya-pay']);
export type ChargeableTokenType = z.infer<typeof ChargeableTokenTypeSchema>;

export const ServiceTypeSchema = z.enum([
	'API',
	'WEB_PAGE',
	'VERIFIED_DOMAIN',
	'MCP_SERVER_LOCAL',
	'MCP_SERVER_REMOTE',
	'FETCH_AGENT',
]);
export type ServiceType = z.infer<typeof ServiceTypeSchema>;

export const SellerServiceCreateTypeSchema = z.enum([
	'API',
	'WEB_PAGE',
	'MCP_SERVER_REMOTE',
	'MCP_SERVER_LOCAL',
	'FETCH_AGENT',
]);
export type SellerServiceCreateType = z.infer<
	typeof SellerServiceCreateTypeSchema
>;

export const PriceModelSchema = z.enum([
	'PAY_PER_USE',
	'SUBSCRIPTION',
	'PAY_PER_MB',
	'CUSTOM',
]);
export type PriceModel = z.infer<typeof PriceModelSchema>;

export const DecimalStringSchema = z
	.string()
	.regex(
		/^\d+(\.\d+)?$/,
		'Must be a plain non-negative decimal string without sign or exponent',
	);

export const PrintableAsciiNameSchema = z
	.string()
	.min(1)
	.max(100)
	.regex(
		/^[\x20-\x7e]+$/,
		'Must contain only printable ASCII characters (0x20-0x7E)',
	)
	.refine((v) => /\S/.test(v), 'Must contain at least one non-space character');

export const AsciiTextDescriptionSchema = z
	.string()
	.min(1)
	.max(1000)
	.regex(/^[\t\n\r\x20-\x7e]+$/, 'Must contain only ASCII text characters')
	.refine(
		(v) => /\S/.test(v),
		'Must contain at least one non-whitespace character',
	);

export const PageSizeSchema = z.number().int().min(1).max(1000);
export const PageCursorSchema = NonEmptyStringSchema;

export const TermsOfServiceSchema = z.looseObject({
	url: z.string(),
	required: z.boolean(),
});
export type TermsOfService = z.infer<typeof TermsOfServiceSchema>;

export const HumanIdentityRequirementInputSchema = z.object({
	individual: z.array(z.string()),
	organization: z.array(z.string()),
});
export type HumanIdentityRequirementInput = z.infer<
	typeof HumanIdentityRequirementInputSchema
>;

export const HumanIdentityRequirementOutputSchema = z.looseObject({
	identityLevels: z.array(z.string()).optional(),
	organization: z.array(z.string()),
	individual: z.array(z.string()),
});
export type HumanIdentityRequirementOutput = z.infer<
	typeof HumanIdentityRequirementOutputSchema
>;

export const ServiceSellerSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	identityLevel: z.string().optional(),
});
export type ServiceSeller = z.infer<typeof ServiceSellerSchema>;
