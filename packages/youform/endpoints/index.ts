import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { YouformContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	youformEndpointInputSchemas as inputs,
	youformEndpointOutputSchemas as outputs,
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

const ON = /\b(enabled|activated|active|(turned|switched|is|now) on)\b/i;
const OFF =
	/\b(disabled|deactivated|inactive|removed|(turned|switched|is|now) off)\b/i;
const NO =
	/\b(not|no|never|nothing|cannot|unable|fail\w*|error\w*|invalid|denied|refus\w*)\b|n['’]t\b/i;
/** What it would take, and not what happened. */
const IF = /\b(can be|only|must|need\w*|requir\w*|upgrade|plan|pro)\b/i;
/**
 * Whether a reply fits a switch that was asked to be on or off. Youform documents a message
 * without its words, so one that names neither side has to say that something was changed.
 */
// The reply has passed no schema yet.
function fits(raw: unknown, on: boolean) {
	const { message, data, success, status } = Object(raw);
	const shown = Object(data).refill_link_enabled;
	if (shown !== undefined && [true, 1, '1', 'true'].includes(shown) !== on)
		return false;
	const words = String(message ?? '');
	const [yes, no] = [ON.test(words), OFF.test(words)];
	if (yes !== no && yes !== on) return false;
	if (shown !== undefined) return true;
	if (NO.test(words)) return false;
	// A plain yes or the saved record proves it. Anything else rests on the words.
	return (
		!words ||
		success === true ||
		/^(ok|success)$/i.test(String(status)) ||
		Boolean(Object(data).id) ||
		(!IF.test(words) &&
			(yes !== no || /\b(success\w*|updated|saved|changed)\b/i.test(words)))
	);
}

/** Why a change that was accepted cannot be called done. */
// Arguments and replies differ per operation; here they are looked up by name.
function doubt(route: Route, args: Record<string, unknown>, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (route.said)
		return fits(raw, args.enable === true)
			? undefined
			: `its reply does not say that the link is ${args.enable ? 'on' : 'off'}. refill_link_enabled in submissions.list shows it`;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	return undefined;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<YouformContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Youform ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const values = input.data as Record<string, unknown>;
		const raw = await send(ctx.key, id, values);
		const unclear = doubt(routes[id], values, raw);
		if (unclear)
			throw new Error(
				`Youform accepted ${id}, but ${unclear}. Check the outcome before retrying.`,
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
					? `Youform ${id} answered in a shape this operation does not know, at ${where}.`
					: `Youform accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	forms: {
		list: operation('forms.list'),
		get: operation('forms.get'),
		rename: operation('forms.rename'),
		publish: operation('forms.publish'),
		revertDraft: operation('forms.revertDraft'),
	},
	blocks: {
		duplicate: operation('blocks.duplicate'),
		delete: operation('blocks.delete'),
	},
	submissions: {
		list: operation('submissions.list'),
		getLatest: operation('submissions.getLatest'),
		setRefillLink: operation('submissions.setRefillLink'),
	},
	webhooks: {
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
	},
};
