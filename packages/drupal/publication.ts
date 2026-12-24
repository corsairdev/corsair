import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from './client';
import type { drupalEndpointInputSchemas } from './endpoints/types';

type Input = z.output<(typeof drupalEndpointInputSchemas)['nodes.unpublish']>;
const workflow = z.object({
	workflow_type: z.literal('content_moderation'),
	type_settings: z.object({
		entity_types: z.object({ node: z.array(z.string()) }),
		states: z.record(
			z.string().regex(/^[A-Za-z_][\w-]*$/),
			z.object({ published: z.boolean(), default_revision: z.boolean() }),
		),
	}),
});
const page = z.object({
	data: z.array(z.object({ attributes: z.json().optional() })),
	links: z.object({ next: z.json().optional() }).optional(),
});
const node = z.object({
	data: z.object({
		id: z.string(),
		type: z.string(),
		attributes: z.object({
			status: z.boolean().optional(),
			moderation_state: z.string().nullish(),
		}),
	}),
});
const chooseState =
	'Supply moderationState by machine name for an unpublished default revision (archived for Editorial). Draft leaves the published page live.';

async function current(key: string, { id, bundle, langCode }: Input) {
	const response = await send(key, 'nodes.get', {
		id,
		bundle,
		langCode,
		...(langCode ? { includeFallback: false } : {}),
		resourceVersion: 'rel:latest-version',
	});
	const parsed = node.safeParse(response);
	if (
		parsed.success &&
		parsed.data.data.id === id &&
		parsed.data.data.type === 'node--' + bundle
	)
		return parsed.data.data.attributes;
}

async function stateFor(key: string, args: Input) {
	// Read site configuration only from the same JSON:API origin. Never follow response URLs.
	for (let offset = 0; offset < 500; offset += 50) {
		const raw = await send(key, 'resources.list', {
			type: 'workflow--workflow',
			limit: 50,
			offset,
		}).catch((error) => {
			if (error instanceof ApiError && [403, 404].includes(error.status))
				return null;
			throw error;
		});
		const result = page.safeParse(raw);
		if (!result.success) break;
		for (const item of result.data.data) {
			const parsed = workflow.safeParse(item.attributes);
			if (
				!parsed.success ||
				!parsed.data.type_settings.entity_types.node.includes(args.bundle)
			)
				continue;
			const names = Object.entries(parsed.data.type_settings.states)
				.filter(
					([name, state]) =>
						name !== 'draft' &&
						name !== 'published' &&
						!state.published &&
						state.default_revision,
				)
				.map(([name]) => name);
			if (args.moderationState && names.includes(args.moderationState))
				return args.moderationState;
			if (!args.moderationState && names.length === 1) return names[0];
			throw new Error(chooseState);
		}
		if (!result.data.links?.next) break;
	}
	if (args.moderationState) return args.moderationState;
	const attributes = await current(key, args);
	if (
		!attributes ||
		attributes.moderation_state != null ||
		attributes.status === undefined
	)
		throw new Error(chooseState);
	return undefined;
}

export async function unpublish(key: string, args: Input) {
	const moderationState = await stateFor(key, args);
	const receipt = await send(key, 'nodes.unpublish', {
		...args,
		moderationState,
	});
	// A denied verification read must never trigger renewal and replay of the PATCH.
	const livePublished = await current(key, args)
		.then((value) => value?.status ?? null)
		.catch(() => null);
	const publicationCheck =
		livePublished === null
			? 'Default revision could not be verified. Check the site before retrying.'
			: livePublished
				? 'The default revision is still published.'
				: 'The default revision is unpublished.';
	return { receipt, livePublished, publicationCheck };
}
