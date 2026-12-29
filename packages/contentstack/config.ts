import { z } from 'zod';

export const regions = {
	'aws-na': ['https://api.contentstack.io', 'https://app.contentstack.com'],
	'aws-eu': [
		'https://eu-api.contentstack.com',
		'https://eu-app.contentstack.com',
	],
	'aws-au': [
		'https://au-api.contentstack.com',
		'https://au-app.contentstack.com',
	],
	'azure-na': [
		'https://azure-na-api.contentstack.com',
		'https://azure-na-app.contentstack.com',
	],
	'azure-eu': [
		'https://azure-eu-api.contentstack.com',
		'https://azure-eu-app.contentstack.com',
	],
	'gcp-na': [
		'https://gcp-na-api.contentstack.com',
		'https://gcp-na-app.contentstack.com',
	],
	'gcp-eu': [
		'https://gcp-eu-api.contentstack.com',
		'https://gcp-eu-app.contentstack.com',
	],
} as const;

export const regionSchema = z.enum(
	Object.keys(regions) as (keyof typeof regions)[],
);
export type ContentstackRegion = z.infer<typeof regionSchema>;
const credential = z.string().regex(/^[\x21-\x7e]+$/);
export const connectionSchema = z.strictObject({
	stackKey: credential,
	token: credential.optional(),
	region: regionSchema,
	webhookSecret: z.string().min(1).optional(),
});
