import { z } from 'zod';
import { callApi } from '../client';
import {
	defineOperation,
	IdInput,
	parseAnswer,
	waitField,
	waitUntilReady,
} from './shared';

const TemplateSchema = z.object({
	name: z.string().describe('Pass this as template to sandboxes.create.'),
	status: z
		.string()
		.describe('saving, ready or failed. It can be used while it is saving.'),
	revision: z.number().nullish(),
	description: z.string().nullish(),
	created: z.number().nullish().describe('Unix time in seconds.'),
});

export const createTemplate = defineOperation({
	group: 'templates',
	name: 'create',
	description:
		'Save the files of a sandbox as a template and wait until it is ready. Its storage is billed until you delete it in Agent37. A name that exists gets a new revision.',
	riskLevel: 'destructive',
	input: IdInput.extend({
		name: z
			.string()
			.regex(
				/^(?!agent37-)[a-z][a-z0-9-]{1,62}$/,
				'Use 2 to 63 lowercase letters, digits and hyphens, a letter first, and not agent37- in front',
			),
		description: z.string().max(500).optional(),
		wait_seconds: waitField(300),
	}),
	output: TemplateSchema,
	run: async (key, { id, wait_seconds, ...body }) => {
		const first = parseAnswer(
			TemplateSchema,
			await callApi(key, {
				method: 'POST',
				path: `/v1/instances/${id}/snapshot`,
				body,
			}),
		);
		// The bare name is the newest revision, which another save can replace.
		const pin = first.revision ? `@${first.revision}` : '';
		return waitUntilReady(key, {
			path: `/v1/templates/${body.name}${pin}`,
			schema: TemplateSchema,
			first,
			seconds: wait_seconds,
			check: ({ status }) =>
				status === 'ready' || (status === 'failed' && 'it is failed'),
			label: `template ${body.name}`,
			details: { template: body.name },
		});
	},
});
