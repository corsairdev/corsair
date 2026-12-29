import { z } from 'zod';

/**
 * A document or template by its hash, with its state. Signer names, emails,
 * phone numbers, PINs and files are not stored.
 */
export const DocumentEntity = z.object({
	id: z.string().min(1),
	title: z.string().optional(),
	isTemplate: z.boolean().optional(),
	isDraft: z.boolean().optional(),
	isCompleted: z.boolean().optional(),
	isCancelled: z.boolean().optional(),
	isSandbox: z.boolean().optional(),
	signerCount: z.number().optional(),
	signedCount: z.number().optional(),
	created: z.number().optional(),
});
export type DocumentEntity = z.infer<typeof DocumentEntity>;

export const BusinessEntity = z.object({
	id: z.string().min(1),
	name: z.string().optional(),
	identifier: z.string().optional(),
	isPrimary: z.boolean().optional(),
	active: z.boolean().optional(),
});
export type BusinessEntity = z.infer<typeof BusinessEntity>;
