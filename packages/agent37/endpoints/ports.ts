import { z } from 'zod';
import { callApi } from '../client';
import { defineOperation, IdInput } from './shared';

export const publishPort = defineOperation({
	group: 'ports',
	name: 'publish',
	description:
		'Give a port of a sandbox a public HTTPS URL. Anyone with the URL can reach the port, and a request to it wakes a sleeping sandbox.',
	riskLevel: 'write',
	input: IdInput.extend({
		port: z
			.number()
			.int()
			.min(1)
			.max(65_535)
			.refine(
				(p) => p !== 22_022 && p !== 22_023,
				'Agent37 does not publish ports 22022 and 22023',
			),
		prefix: z
			.string()
			.regex(
				/^[a-z0-9]([a-z0-9-]{0,28}[a-z0-9])?$/,
				'Use 1 to 30 lowercase letters, digits and hyphens, no hyphen at either end',
			)
			.optional()
			.describe(
				'Makes the URL https://{prefix}-{id}.agent37.app, which others can guess. Without it the name is random.',
			),
	}),
	output: z.object({
		port: z.number(),
		url: z.string(),
		prefix: z.string().nullish(),
	}),
	run: (key, { id, ...body }) =>
		callApi(key, {
			method: 'POST',
			path: `/v1/instances/${id}/public-ports`,
			body,
		}),
});
