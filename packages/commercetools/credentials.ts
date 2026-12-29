import { z } from 'zod';

const token = z.string().regex(/^[!-~]+$/);
export const credentials = z.tuple([
	token,
	token.refine((v) => !v.includes(':')),
	z.enum([
		'us-central1.gcp',
		'us-east-2.aws',
		'europe-west1.gcp',
		'eu-central-1.aws',
		'australia-southeast1.gcp',
	]),
	z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/),
]);
