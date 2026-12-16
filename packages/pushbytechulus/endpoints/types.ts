import { z } from 'zod';

export const NoticeInput = z.object({
	title: z.string().min(1).max(200),
	body: z.string().min(1).max(4000),
});
export const GroupInput = NoticeInput.extend({
	group_id: z.string().min(1).max(65),
});
export const TeamInput = z.object({
	team: z.string().min(1).max(200),
	email: z.string().email(),
});
export const OkOutput = z.object({ ok: z.literal(true) });

export const EndpointInputSchemas = {
	'notifications.send': NoticeInput,
	'notifications.sendAsync': NoticeInput,
	'notifications.sendToGroup': GroupInput,
	'notifications.webhook': NoticeInput,
	'teams.invite': TeamInput,
	'teams.remove': TeamInput,
};

export const EndpointOutputSchemas = {
	'notifications.send': OkOutput,
	'notifications.sendAsync': OkOutput,
	'notifications.sendToGroup': OkOutput,
	'notifications.webhook': OkOutput,
	'teams.invite': OkOutput,
	'teams.remove': OkOutput,
};
