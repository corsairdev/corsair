import { z } from 'zod';

export const IdInput = z.object({ id: z.string() });
export const PageInput = z.object({
	team_id: z.string(),
	page_size: z.number().optional(),
	/** The `next` value from the previous page. */
	cursor: z.string().optional(),
});

export const EmptyInput = z.object({});
export const TeamIdInput = z.object({ team_id: z.string() });
export const CreditsInput = TeamIdInput;
export const CompleteInput = z.object({
	team_id: z.string(),
	prompt: z.string(),
	n: z.number(),
});
export const StartInput = z.object({
	team_id: z.string(),
	content_length: z.number(),
	content_type: z.string().optional(),
	file_name: z.string().optional(),
});
export const ImportInput = z.object({ team_id: z.string(), url: z.string() });
export const IdsInput = z.object({ ids: z.array(z.string()) });
export const NameInput = z.object({ name: z.string() });
export const RenameInput = z.object({ team_id: z.string(), name: z.string() });

export const ItemsOutput = z.object({
	items: z.array(
		z.object({
			id: z.string(),
			name: z.string().optional(),
			network: z.string().optional(),
			mime_type: z.string().optional(),
			status: z.number().optional(),
			role: z.number().optional(),
		}),
	),
});
export const PageOutput = ItemsOutput.extend({
	/** Pass back as `cursor` for the next page; absent on the last page. */
	next: z.string().optional(),
});
export const CreditsOutput = z.object({ credits: z.number().optional() });
export const TextsOutput = z.object({ texts: z.array(z.string()) });
export const MediaOutput = z.object({ media_id: z.string().optional() });
export const TeamIdOutput = z.object({ team_id: z.string().optional() });
export const TeamOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	role: z.number().optional(),
});
export const UsersOutput = z.object({
	users: z.array(
		z.object({
			id: z.string(),
			name: z.string().optional(),
			role: z.number().optional(),
		}),
	),
});
export const OkOutput = z.object({ ok: z.literal(true) });

export const EndpointInputSchemas = {
	'credits.get': CreditsInput,
	'prompts.complete': CompleteInput,
	'channels.list': TeamIdInput,
	'media.start': StartInput,
	'media.import': ImportInput,
	'media.list': PageInput,
	'media.delete': IdsInput,
	'groups.list': PageInput,
	'schedules.list': PageInput,
	'teams.create': NameInput,
	'teams.list': EmptyInput,
	'teams.get': IdInput,
	'teams.edit': RenameInput,
	'teams.delete': IdInput,
	'teams.users': IdInput,
};

export const EndpointOutputSchemas = {
	'credits.get': CreditsOutput,
	'prompts.complete': TextsOutput,
	'channels.list': ItemsOutput,
	'media.start': MediaOutput,
	'media.import': MediaOutput,
	'media.list': PageOutput,
	'media.delete': OkOutput,
	'groups.list': PageOutput,
	'schedules.list': PageOutput,
	'teams.create': TeamIdOutput,
	'teams.list': ItemsOutput,
	'teams.get': TeamOutput,
	'teams.edit': OkOutput,
	'teams.delete': OkOutput,
	'teams.users': UsersOutput,
};
