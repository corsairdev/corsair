import { z } from 'zod';
import {
	ChargeableTokenTypeSchema,
	DecimalStringSchema,
	NonEmptyStringSchema,
	PageCursorSchema,
	TokenTypeSchema,
	UuidSchema,
} from './common';

const CardTransactionSchema = z.object({
	url: z.string().optional(),
	externalReferenceId: z.string().optional(),
	productId: z.string().optional(),
	productName: z.string().optional(),
	productDescription: z.string().optional(),
	productPrice: z.number().optional(),
	quantity: z.number().optional(),
	prompt: z.string().optional(),
});

const MastercardVerificationDataSchema = z.object({
	verificationType: z.string(),
	verificationEntity: z.string(),
	verificationMethod: z.string(),
	verificationResults: z.string(),
	verificationTimestamp: z.string(),
	verificationEvents: z.array(z.string()).optional(),
	additionalData: z.string().optional(),
});

const CardAssuranceDataSchema = z.object({
	identifier: z.string().optional(),
	rpID: z.string().optional(),
	fidoBlob: z.string().optional(),
	register: z.boolean().optional(),
	verificationData: z.array(MastercardVerificationDataSchema).optional(),
	eci: z.string().optional(),
});

const CardBrowserDataSchema = z.object({
	browserHeader: z.string(),
	browserLanguage: z.string(),
	browserColorDepth: z.string(),
	browserScreenHeight: z.string(),
	browserScreenWidth: z.string(),
	browserTimeZone: z.string(),
	userAgent: z.string(),
	ipAddress: z.string(),
	browserJavaEnabled: z.boolean(),
	browserJavascriptEnabled: z.boolean(),
});

const CardIframeDataSchema = z.object({
	assuranceData: CardAssuranceDataSchema,
	browserData: CardBrowserDataSchema.optional(),
});

const CardPaymentSchema = z.object({
	transaction: CardTransactionSchema,
	iframeData: CardIframeDataSchema,
});

const AuthorizationMetadataSchema = z.object({
	browserUserAgent: z.string(),
	browserTimeZone: z.string(),
	browserIpAddress: z.string(),
	browserAuthTimestamp: z.number().int(),
	browserLanguage: z.string(),
	browserFingerprint: z.string(),
});

export const TokenAdditionalInfoSchema = z.object({
	card: CardPaymentSchema,
	authorizationMetadata: AuthorizationMetadataSchema.optional(),
});
export type TokenAdditionalInfo = z.infer<typeof TokenAdditionalInfoSchema>;

export const TokensCreateInputSchema = z
	.object({
		type: TokenTypeSchema,
		buyerTag: z.string().max(128).optional(),
		tokenAmount: DecimalStringSchema.optional(),
		sellerServiceId: NonEmptyStringSchema.optional(),
		sellerDomainOrUrl: NonEmptyStringSchema.optional(),
		expiresAt: z.number().int().positive().optional(),
		identityPermissions: z.array(NonEmptyStringSchema).optional(),
		accountId: NonEmptyStringSchema.optional(),
		additionalInfo: TokenAdditionalInfoSchema.optional(),
	})
	.superRefine((value, ctx) => {
		const hasService = value.sellerServiceId !== undefined;
		const hasDomain = value.sellerDomainOrUrl !== undefined;
		if (hasService === hasDomain) {
			ctx.addIssue({
				code: 'custom',
				path: ['sellerServiceId'],
				message:
					'Provide exactly one of sellerServiceId or sellerDomainOrUrl (never both or neither)',
			});
		}

		if (value.type === 'kya') {
			if (value.tokenAmount !== undefined) {
				ctx.addIssue({
					code: 'custom',
					path: ['tokenAmount'],
					message: 'tokenAmount must be omitted for kya tokens',
				});
			}
		} else {
			if (value.tokenAmount === undefined) {
				ctx.addIssue({
					code: 'custom',
					path: ['tokenAmount'],
					message: 'tokenAmount is required for pay and kya-pay tokens',
				});
			} else if (Number(value.tokenAmount) <= 0) {
				ctx.addIssue({
					code: 'custom',
					path: ['tokenAmount'],
					message: 'tokenAmount must be greater than zero',
				});
			}
		}

		if (value.type === 'pay' && value.identityPermissions !== undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['identityPermissions'],
				message:
					'identityPermissions is only allowed on kya and kya-pay tokens',
			});
		}

		if (value.additionalInfo !== undefined && value.accountId === undefined) {
			ctx.addIssue({
				code: 'custom',
				path: ['accountId'],
				message: 'accountId is required when additionalInfo is provided',
			});
		}
	});

export type TokensCreateInput = z.infer<typeof TokensCreateInputSchema>;

export const TokensCreateOutputSchema = z.looseObject({
	token: z.string(),
});
export type TokensCreateOutput = z.infer<typeof TokensCreateOutputSchema>;

export const TokensChargeInputSchema = z.object({
	token: NonEmptyStringSchema,
	chargeAmount: DecimalStringSchema.refine(
		(v) => Number(v) > 0,
		'chargeAmount must be greater than zero',
	).optional(),
});
export type TokensChargeInput = z.infer<typeof TokensChargeInputSchema>;

export const TokensChargeOutputSchema = z.looseObject({
	amountCharged: z.string(),
	remainingBalance: z.string(),
});
export type TokensChargeOutput = z.infer<typeof TokensChargeOutputSchema>;

export const TokensIntrospectInputSchema = z.object({
	token: NonEmptyStringSchema,
});
export type TokensIntrospectInput = z.infer<typeof TokensIntrospectInputSchema>;

export const TokensIntrospectOutputSchema = z.looseObject({
	isValid: z.boolean(),
	expiresAt: z.number().optional(),
	chargeableUntil: z.number().optional(),
	remainingBalance: z.string().optional(),
	validationError: z.string().optional(),
});
export type TokensIntrospectOutput = z.infer<
	typeof TokensIntrospectOutputSchema
>;

export const TokensGetChargesInputSchema = z.object({
	tokenId: UuidSchema,
	size: z.number().int().min(1).optional(),
	pageCursor: PageCursorSchema.optional(),
});
export type TokensGetChargesInput = z.infer<typeof TokensGetChargesInputSchema>;

export const TokenChargeSchema = z.looseObject({
	tokenId: z.string(),
	chargeId: z.string(),
	claimId: z.string(),
	value: z.string(),
	chargedAt: z.string(),
	settledAt: z.string().nullable().optional(),
	network: z.string(),
	tokenType: ChargeableTokenTypeSchema.optional(),
	audience: z.string().optional(),
	subject: z.string().optional(),
	sellerServiceId: z.string().optional(),
});
export type TokenCharge = z.infer<typeof TokenChargeSchema>;

export const TokensGetChargesOutputSchema = z.looseObject({
	data: z.array(TokenChargeSchema),
	nextPageCursor: z.string().optional(),
});
export type TokensGetChargesOutput = z.infer<
	typeof TokensGetChargesOutputSchema
>;
