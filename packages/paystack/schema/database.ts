import { z } from 'zod';

/** Paystack payloads include emails, account numbers, and authorization codes. Nothing is stored. */
export const PaystackEmptyEntity = z.object({}).strict();

export type PaystackEmptyEntity = z.infer<typeof PaystackEmptyEntity>;
