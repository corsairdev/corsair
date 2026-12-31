import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { agentMailEvents } from '../endpoints/generated/events';
import type { AgentMailEventPayloads } from '../endpoints/generated/operation-types';
import { payloadSchema } from '../endpoints/openapi-schema';
import { describeIssues } from '../endpoints/operations';
import type { AgentMailContext } from '../index';
import { saveMessage } from '../local';
import { parseBody, verifyAgentMailWebhookSignature } from './signature';
import { subscribeAgentMail, unsubscribeAgentMail } from './subscribe';

/** An event's path in the plugin: `message.received`, `calendarEvent.created`. */
export type AgentMailEventPath = keyof AgentMailEventPayloads;
type Group = AgentMailEventPath extends `${infer G}.${string}` ? G : never;
type ActionOf<G extends Group> = Extract<
	AgentMailEventPath,
	`${G}.${string}`
> extends `${G}.${infer A}`
	? A
	: never;
export type AgentMailWebhook<Path extends AgentMailEventPath> = CorsairWebhook<
	AgentMailContext,
	AgentMailEventPayloads[Path],
	AgentMailEventPayloads[Path]
>;
export type AgentMailWebhookTree = {
	[G in Group]: {
		[A in ActionOf<G>]: AgentMailWebhook<
			Extract<`${G}.${A}`, AgentMailEventPath>
		>;
	};
};

const pathByType = new Map<string, string>(
	agentMailEvents.map(([type, path]) => [type, path]),
);

/** The event a body is, from the body alone: Hub's retries drop the headers. */
// `unknown` because the body is untrusted JSON, narrowed by parseBody.
function eventOf(body: unknown): string | undefined {
	const fields = parseBody(body);
	return fields?.type === 'event' && typeof fields.event_type === 'string'
		? fields.event_type
		: undefined;
}

/** Whether a delivery is AgentMail's: Svix signature headers and a known event. */
export function matchAgentMailPluginWebhook(
	request: RawWebhookRequest,
): boolean {
	return (
		Object.keys(request.headers).some(
			(name) => name.toLowerCase() === 'svix-signature',
		) && pathByType.has(eventOf(request.body) ?? '')
	);
}

function webhookFor(
	type: string,
	path: string,
	schemaName: string,
): AgentMailWebhook<AgentMailEventPath> {
	return {
		match: (request) => eventOf(request.body) === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const { valid, error } = verifyAgentMailWebhookSignature(
					request,
					ctx.key,
				);
				if (!valid)
					return {
						success: false,
						statusCode: 401,
						error: error ?? 'Invalid AgentMail webhook signature',
					};
			}
			const body = parseBody(request.rawBody ?? request.payload);
			if (!body || eventOf(body) !== type)
				return {
					success: false,
					statusCode: 400,
					error: `Invalid AgentMail ${type} payload`,
				};
			const parsed = payloadSchema(schemaName).safeParse(body);
			// Core has no way to hand over an event and mark it unchecked, and
			// refusing it would lose an email over one odd field. It goes on as
			// AgentMail sent it, and the log says which fields differ.
			if (!parsed.success)
				console.warn(
					`Unexpected AgentMail ${type} event: ${describeIssues(path, parsed.error.issues)}`,
				);
			const event = (
				parsed.success ? parsed.data : body
			) as AgentMailEventPayloads[AgentMailEventPath];
			const corsairEntityId =
				'message' in event && type.startsWith('message.received')
					? await saveMessage(ctx, event.message).catch(() => '')
					: '';
			await logEventFromContext(
				ctx,
				`agentmail.webhook.${path}`,
				{ event_id: body.event_id },
				'completed',
			);
			return {
				success: true,
				...(corsairEntityId ? { corsairEntityId } : {}),
				data: event,
			};
		},
	};
}

const tree: Record<string, Record<string, unknown>> = {};
for (const [type, path, schema] of agentMailEvents) {
	const [group = '', action = ''] = path.split('.');
	(tree[group] ??= {})[action] = webhookFor(type, path, schema);
}
/** Every documented event, built from the generated list its type also comes from. */
export const agentMailWebhooks = tree as AgentMailWebhookTree;

/** By path; `payload` and `response` are built the first time they are read. */
export const agentMailWebhookSchemas = Object.fromEntries(
	agentMailEvents.map(([type, path, schema, description]) => [
		path,
		{
			description: `${description} AgentMail event \`${type}\`.`,
			get payload() {
				return payloadSchema(schema);
			},
			get response() {
				return payloadSchema(schema);
			},
		},
	]),
);

export const agentMailWebhookContract: PluginWebhookContract = {
	verify: (request, secret) =>
		verifyAgentMailWebhookSignature(
			{
				headers: request.headers,
				rawBody: request.rawBody,
				payload: undefined,
			},
			secret,
		).valid,
	eventName: (request) =>
		pathByType.get(eventOf(request.rawBody) ?? '') ?? null,
	subscribe: subscribeAgentMail,
	unsubscribe: unsubscribeAgentMail,
};

export { verifyAgentMailWebhookSignature } from './signature';
