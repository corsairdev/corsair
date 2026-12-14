import { z } from 'zod';

const id = z.string().regex(/^[1-9]\d{0,11}$/);
const name = z.string().trim().min(1).max(120);
const email = z.string().trim().min(3).max(160);

export const EndpointInputSchemas = {
	'projects.list': z.object({}),
	'projects.get': z.object({ project_id: id }),
	'projects.create': z.object({ name, workspace_id: id.optional() }),
	'projects.delete': z.object({ project_id: id }),
	'projects.archive': z.object({ project_id: id }),
	'projects.people': z.object({ project_id: id }),
	'projects.addPeople': z.object({
		project_id: id,
		emails: z.array(email).min(1).max(10),
	}),
	'projects.removePerson': z.object({ project_id: id, user_id: id }),
	'workspaces.list': z.object({}),
	'workspaces.get': z.object({ workspace_id: id }),
	'workspaces.create': z.object({ name }),
	'workspaces.delete': z.object({ workspace_id: id }),
	'cards.list': z.object({ project_id: id }),
	'cards.get': z.object({ project_id: id, card_id: id }),
	'cards.create': z.object({ project_id: id, name, stage_id: id }),
	'cards.delete': z.object({ project_id: id, card_id: id }),
	'cards.move': z.object({
		project_id: id,
		card_id: id,
		stage_id: id,
		prev_id: id,
	}),
	'lists.create': z.object({ project_id: id, name }),
} as const;

const named = z.object({ id: z.number(), name: z.string() });
const ok = z.object({ ok: z.boolean() });
const created = z.object({ id: z.number() });

export const EndpointOutputSchemas = {
	'projects.list': z.object({ projects: z.array(named) }),
	'projects.get': named,
	'projects.create': created,
	'projects.delete': ok,
	'projects.archive': ok,
	'projects.people': z.object({
		people: z.array(z.object({ id: z.number(), name: z.string() })),
	}),
	'projects.addPeople': ok,
	'projects.removePerson': ok,
	'workspaces.list': z.object({ workspaces: z.array(named) }),
	'workspaces.get': z.object({
		id: z.number(),
		name: z.string(),
		projects: z.array(named),
	}),
	'workspaces.create': created,
	'workspaces.delete': ok,
	'cards.list': z.object({
		cards: z.array(
			z.object({ id: z.number(), name: z.string(), stage_id: z.number() }),
		),
	}),
	'cards.get': z.object({
		id: z.number(),
		name: z.string(),
		stage_id: z.number(),
	}),
	'cards.create': created,
	'cards.delete': ok,
	'cards.move': ok,
	'lists.create': created,
} as const;
