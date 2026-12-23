import { z } from 'zod';

/** A contact as Brevo returns it. Unset fields come back as null. */
export const ContactSchema = z
	.object({
		id: z.number(),
		email: z.string().nullish(),
		emailBlacklisted: z.boolean().nullish(),
		smsBlacklisted: z.boolean().nullish(),
		whatsappBlacklisted: z.boolean().nullish(),
		createdAt: z.string().nullish(),
		modifiedAt: z.string().nullish(),
		listIds: z.array(z.number()).nullish(),
		// Null unless unsubscribing per list is turned on for the account.
		listUnsubscribed: z.array(z.number()).nullish(),
		attributes: z.record(z.string(), z.unknown()).nullish(),
	})
	.catchall(z.unknown());
export type Contact = z.infer<typeof ContactSchema>;
