import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OrttoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	orttoEndpointInputSchemas as inputs,
	orttoEndpointOutputSchemas as outputs,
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

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
	return (
		names.some((name) =>
			/^(message|msg|details?|description|reason)$/i.test(name),
		) &&
		names.every((name) =>
			/^(message|msg|details?|description|reason|title|type|code|status|timestamp|(request|trace|correlation)_?id)$/i.test(
				name,
			),
		) &&
		!/^(ok|success)$/i.test(String(Object(raw).status))
	);
};

/** Why a change that was accepted cannot be called done. */
// Arguments and replies differ per operation; here they are looked up by name.
function doubt(route: Route, args: Record<string, unknown>, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	if (!route.lines) return undefined;
	const sent = args[route.lines];
	const back = Object(raw)[route.lines];
	if (!Array.isArray(sent)) return undefined;
	// Only a queued change, or one that needs no answer at all, may leave the lines out.
	if (!Array.isArray(back))
		return (route.queue ? args[route.queue] === true : route.empty)
			? undefined
			: `its reply does not say what happened to the ${route.lines}`;
	if (back.length !== sent.length)
		return `its reply is about ${back.length} of ${sent.length} ${route.lines}`;
	// Ortto takes the call and leaves out each event whose person it cannot find or save.
	return back.length &&
		back.every(
			(line) =>
				Object(line).person_status === 'invalid' &&
				Object(line).status !== 'ingested',
		)
		? `person_status is invalid for each of the ${route.lines}, so nothing was recorded`
		: undefined;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OrttoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Ortto ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const values = input.data as Record<string, unknown>;
		const raw = await send(ctx.key, id, values);
		const unclear = doubt(routes[id], values, raw);
		if (unclear)
			throw new Error(
				`Ortto accepted ${id}, but ${unclear}. Check the outcome before retrying.`,
			);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Ortto ${id} answered in a shape this operation does not know, at ${where}.`
					: `Ortto accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	people: {
		list: operation('people.list'),
		getByIds: operation('people.getByIds'),
		getSubscriptions: operation('people.getSubscriptions'),
		listActivities: operation('people.listActivities'),
		update: operation('people.update'),
		merge: operation('people.merge'),
		archive: operation('people.archive'),
		restore: operation('people.restore'),
		delete: operation('people.delete'),
	},
	accounts: {
		archive: operation('accounts.archive'),
		restore: operation('accounts.restore'),
		delete: operation('accounts.delete'),
		list: operation('accounts.list'),
		getByIds: operation('accounts.getByIds'),
		merge: operation('accounts.merge'),
		addPeople: operation('accounts.addPeople'),
		removePeople: operation('accounts.removePeople'),
	},
	personFields: {
		list: operation('personFields.list'),
		create: operation('personFields.create'),
		addOptions: operation('personFields.addOptions'),
		removeOptions: operation('personFields.removeOptions'),
		replaceOptions: operation('personFields.replaceOptions'),
	},
	accountFields: {
		list: operation('accountFields.list'),
		create: operation('accountFields.create'),
		addOptions: operation('accountFields.addOptions'),
		removeOptions: operation('accountFields.removeOptions'),
		replaceOptions: operation('accountFields.replaceOptions'),
	},
	tags: { list: operation('tags.list') },
	audiences: {
		list: operation('audiences.list'),
		setSubscriptions: operation('audiences.setSubscriptions'),
	},
	activities: {
		create: operation('activities.create'),
		createWithPerson: operation('activities.createWithPerson'),
	},
	activityDefinitions: {
		create: operation('activityDefinitions.create'),
		replace: operation('activityDefinitions.replace'),
		archive: operation('activityDefinitions.archive'),
	},
	account: { getSchema: operation('account.getSchema') },
	campaigns: {
		listSent: operation('campaigns.listSent'),
		getReport: operation('campaigns.getReport'),
	},
	assets: {
		getEmailHtml: operation('assets.getEmailHtml'),
		getSms: operation('assets.getSms'),
	},
	articles: {
		list: operation('articles.list'),
		get: operation('articles.get'),
	},
	conversations: { create: operation('conversations.create') },
	messages: {
		sendEmail: operation('messages.sendEmail'),
		sendSms: operation('messages.sendSms'),
	},
};
