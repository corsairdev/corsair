import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TavusContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	tavusEndpointInputSchemas as inputs,
	tavusEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TavusContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Tavus ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Tavus ${id} answered in a shape this operation does not know, at ${where}.`
					: `Tavus accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	videos: {
		list: operation('videos.list'),
		create: operation('videos.create'),
		get: operation('videos.get'),
		delete: operation('videos.delete'),
		erase: operation('videos.erase'),
		rename: operation('videos.rename'),
	},
	faces: {
		list: operation('faces.list'),
		create: operation('faces.create'),
		validateImage: operation('faces.validateImage'),
		get: operation('faces.get'),
		update: operation('faces.update'),
		delete: operation('faces.delete'),
		erase: operation('faces.erase'),
	},
	voices: {
		list: operation('voices.list'),
		create: operation('voices.create'),
		get: operation('voices.get'),
		update: operation('voices.update'),
		delete: operation('voices.delete'),
	},
	memories: {
		list: operation('memories.list'),
		create: operation('memories.create'),
		get: operation('memories.get'),
		delete: operation('memories.delete'),
		listFacts: operation('memories.listFacts'),
		addFact: operation('memories.addFact'),
		updateFact: operation('memories.updateFact'),
		deleteFact: operation('memories.deleteFact'),
		getLearned: operation('memories.getLearned'),
		deleteProfile: operation('memories.deleteProfile'),
		deleteTimeline: operation('memories.deleteTimeline'),
	},
	conversations: {
		list: operation('conversations.list'),
		create: operation('conversations.create'),
		joinMeeting: operation('conversations.joinMeeting'),
		get: operation('conversations.get'),
		delete: operation('conversations.delete'),
		erase: operation('conversations.erase'),
		end: operation('conversations.end'),
		sendMessage: operation('conversations.sendMessage'),
		speak: operation('conversations.speak'),
		interrupt: operation('conversations.interrupt'),
		setContext: operation('conversations.setContext'),
		listCanvasAnswers: operation('conversations.listCanvasAnswers'),
	},
	deployments: {
		list: operation('deployments.list'),
		create: operation('deployments.create'),
		get: operation('deployments.get'),
		update: operation('deployments.update'),
		setStatus: operation('deployments.setStatus'),
		delete: operation('deployments.delete'),
	},
	pals: {
		list: operation('pals.list'),
		create: operation('pals.create'),
		checkUsername: operation('pals.checkUsername'),
		get: operation('pals.get'),
		update: operation('pals.update'),
		setMeetingEmail: operation('pals.setMeetingEmail'),
		removeMeetingEmail: operation('pals.removeMeetingEmail'),
		delete: operation('pals.delete'),
		listTools: operation('pals.listTools'),
		attachTools: operation('pals.attachTools'),
		detachTool: operation('pals.detachTool'),
		listSkills: operation('pals.listSkills'),
		getSkill: operation('pals.getSkill'),
		setSkill: operation('pals.setSkill'),
		updateSkill: operation('pals.updateSkill'),
		detachSkill: operation('pals.detachSkill'),
	},
	connectors: {
		list: operation('connectors.list'),
		create: operation('connectors.create'),
		get: operation('connectors.get'),
		rename: operation('connectors.rename'),
		delete: operation('connectors.delete'),
		listTools: operation('connectors.listTools'),
		check: operation('connectors.check'),
		reconnect: operation('connectors.reconnect'),
	},
	tools: {
		list: operation('tools.list'),
		create: operation('tools.create'),
		get: operation('tools.get'),
		update: operation('tools.update'),
		delete: operation('tools.delete'),
	},
	skills: { list: operation('skills.list'), get: operation('skills.get') },
	objectives: {
		list: operation('objectives.list'),
		create: operation('objectives.create'),
		get: operation('objectives.get'),
		update: operation('objectives.update'),
		delete: operation('objectives.delete'),
	},
	guardrails: {
		list: operation('guardrails.list'),
		create: operation('guardrails.create'),
		listTags: operation('guardrails.listTags'),
		get: operation('guardrails.get'),
		update: operation('guardrails.update'),
		delete: operation('guardrails.delete'),
	},
	documents: {
		list: operation('documents.list'),
		create: operation('documents.create'),
		get: operation('documents.get'),
		update: operation('documents.update'),
		delete: operation('documents.delete'),
		recrawl: operation('documents.recrawl'),
	},
	pronunciations: {
		list: operation('pronunciations.list'),
		create: operation('pronunciations.create'),
		get: operation('pronunciations.get'),
		update: operation('pronunciations.update'),
		delete: operation('pronunciations.delete'),
	},
};
