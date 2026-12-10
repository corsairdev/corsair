import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { MicrosoftDataverseContext } from '../index';

// Dataverse webhooks (learn.microsoft.com/power-apps/developer/data-platform/use-webhooks,
// register-web-hook):
// - registered per environment with the Plug-in Registration tool (or as
//   `serviceendpoint` rows with contract 8), then one step per message and
//   table (Create of contact, Update of account...).
// - each delivery is a POST whose body is the JSON of a RemoteExecutionContext:
//   MessageName, PrimaryEntityName, PrimaryEntityId, OrganizationId,
//   InputParameters (the Target row), Pre/PostEntityImages, UserId...
// - Dataverse signs nothing. A webhook proves its origin with one of three
//   authentication options; the plugin uses **WebhookKey**, which "includes a
//   query string using `code` as the key", so the URL Dataverse calls ends in
//   `?code=<key>`. "Any request to the configured endpoint should fail when the
//   authentication options passed in the request don't match. The endpoint is
//   responsible for this condition."
// - the body names the environment by `OrganizationId`: a delivery goes to the
//   account whose stored `organization_id` matches (learned with WhoAmI on the
//   account's first call).
// - over 256 KB, Dataverse adds `x-ms-dynamics-msg-size-exceeded` and drops
//   ParentContext, InputParameters, PreEntityImages and PostEntityImages.

const GUID =
	/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;

/** `[{ key, value }]`, the way RemoteExecutionContext serializes a dictionary. */
const KeyValueList = z.array(
	z
		// `unknown` because a parameter or column value is any Dataverse type.
		.object({ key: z.string(), value: z.unknown() })
		.passthrough(),
);

const EntityImage = z
	.object({
		LogicalName: z.string().nullish(),
		Id: z.string().nullish(),
		Attributes: KeyValueList.nullish(),
		FormattedValues: KeyValueList.nullish(),
	})
	.passthrough();

export const DataverseExecutionContextSchema = z
	.object({
		MessageName: z
			.string()
			.describe(
				'The message the step ran for: Create, Update, Delete, Assign, SetState...',
			),
		PrimaryEntityName: z
			.string()
			.nullish()
			.describe("The table's logical name: `contact`, `account`."),
		PrimaryEntityId: z.string().nullish().describe('The row id.'),
		SecondaryEntityName: z.string().nullish(),
		OrganizationId: z
			.string()
			.regex(GUID)
			.describe(
				"The environment's organization id; the delivery is routed by it.",
			),
		OrganizationName: z.string().nullish(),
		UserId: z.string().nullish(),
		InitiatingUserId: z.string().nullish(),
		BusinessUnitId: z.string().nullish(),
		CorrelationId: z.string().nullish(),
		OperationId: z.string().nullish(),
		OperationCreatedOn: z.string().nullish(),
		RequestId: z.string().nullish(),
		Depth: z.number().nullish(),
		Mode: z.number().nullish().describe('0 synchronous, 1 asynchronous.'),
		Stage: z
			.number()
			.nullish()
			.describe('10 pre-validation, 20 pre-operation, 40 post-operation.'),
		IsExecutingOffline: z.boolean().nullish(),
		IsInTransaction: z.boolean().nullish(),
		IsOfflinePlayback: z.boolean().nullish(),
		IsolationMode: z.number().nullish(),
		InputParameters: KeyValueList.nullish().describe(
			"The message's inputs; `Target` holds the row (its Attributes as `{ key, value }` pairs) or, for Delete, an entity reference. Dropped when the delivery is over 256 KB.",
		),
		OutputParameters: KeyValueList.nullish(),
		PreEntityImages: z
			.array(z.object({ key: z.string(), value: EntityImage }).passthrough())
			.nullish(),
		PostEntityImages: z
			.array(z.object({ key: z.string(), value: EntityImage }).passthrough())
			.nullish(),
		SharedVariables: KeyValueList.nullish(),
		OwningExtension: z
			.object({ Id: z.string().nullish(), LogicalName: z.string().nullish() })
			.passthrough()
			.nullish(),
		// `unknown` because the parent context is another RemoteExecutionContext, of any depth.
		ParentContext: z.unknown().optional(),
	})
	.passthrough();

export type DataverseExecutionContext = z.output<
	typeof DataverseExecutionContextSchema
>;

/** The body as an object: the parsed payload, or JSON text. */
// `unknown` because the body is whatever the caller passed.
export function deliveryBody(
	body: unknown,
): Record<string, unknown> | undefined {
	if (typeof body === 'string') {
		try {
			return deliveryBody(JSON.parse(body));
		} catch {
			return undefined;
		}
	}
	return body && typeof body === 'object' && !Array.isArray(body)
		? (body as Record<string, unknown>)
		: undefined;
}

/** A RemoteExecutionContext: a message name, an organization id and a primary table. */
export function isExecutionContext(body: unknown): boolean {
	const fields = deliveryBody(body);
	return (
		fields !== undefined &&
		typeof fields.MessageName === 'string' &&
		typeof fields.OrganizationId === 'string' &&
		GUID.test(fields.OrganizationId) &&
		'PrimaryEntityName' in fields &&
		'BusinessUnitId' in fields
	);
}

/** The webhook keys a tenant stored: one string, separated by commas or spaces. */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[\s,]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/**
 * Whether the delivery's `code` query parameter is one of the stored keys,
 * compared in constant time; every key is tried. No stored key, or no `code`,
 * never matches.
 */
export function verifyDataverseWebhookKey(
	request: Pick<WebhookRequest<unknown>, 'query'>,
	stored: string | undefined,
): boolean {
	const raw = request.query?.code;
	const received = Array.isArray(raw) ? raw[0] : raw;
	if (typeof received !== 'string' || received.length === 0) return false;
	const candidate = Buffer.from(received, 'utf8');
	let found = false;
	for (const secret of secretsOf(stored)) {
		const expected = Buffer.from(secret, 'utf8');
		if (
			candidate.length === expected.length &&
			timingSafeEqual(candidate, expected)
		) {
			found = true;
		}
	}
	return found;
}

function messageIs(...names: string[]) {
	return (request: RawWebhookRequest) => {
		const fields = deliveryBody(request.body);
		return (
			isExecutionContext(request.body) &&
			names.includes(String(fields?.MessageName))
		);
	};
}

const ROW_MESSAGES = ['Create', 'Update', 'Delete'];

function handlerFor(): CorsairWebhook<
	MicrosoftDataverseContext,
	unknown,
	DataverseExecutionContext
>['handler'] {
	return async (ctx, request) => {
		// Hub checked the delivery before passing it on (hubVerified).
		if (
			request.hubVerified !== true &&
			!verifyDataverseWebhookKey(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Dataverse webhook key (the `code` query parameter)',
			};
		}
		const parsed = DataverseExecutionContextSchema.safeParse(
			deliveryBody(request.payload) ?? deliveryBody(request.rawBody),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Dataverse execution context',
			};
		}
		return { success: true, data: parsed.data };
	};
}

function webhook(
	match: (request: RawWebhookRequest) => boolean,
): CorsairWebhook<
	MicrosoftDataverseContext,
	unknown,
	DataverseExecutionContext
> {
	return { match, handler: handlerFor() };
}

export const microsoftdataverseWebhooksNested = {
	records: {
		created: webhook(messageIs('Create')),
		updated: webhook(messageIs('Update')),
		deleted: webhook(messageIs('Delete')),
	},
	messages: {
		executed: webhook(
			(request) =>
				isExecutionContext(request.body) &&
				!ROW_MESSAGES.includes(String(deliveryBody(request.body)?.MessageName)),
		),
	},
};

const KEY_NOTE =
	"The plugin refuses a delivery whose `code` query parameter (the webhook's WebhookKey) matches none of the account's stored keys. Routed to the account whose `organization_id` matches the body's `OrganizationId`. Works with processWebhook (self-hosted); Hub delivery needs Hub support.";

export const microsoftdataverseWebhookSchemas = {
	'records.created': {
		description: `A row was created (a webhook step on the Create message of a table). The body is the execution context: \`PrimaryEntityName\`, \`PrimaryEntityId\`, and the new row in \`InputParameters\` (\`Target\`). ${KEY_NOTE}`,
		payload: DataverseExecutionContextSchema,
		response: DataverseExecutionContextSchema,
	},
	'records.updated': {
		description: `A row was changed (a step on Update, usually with filtering columns). \`InputParameters\` \`Target\` holds the changed columns; pre and post images hold the columns the step asked for. ${KEY_NOTE}`,
		payload: DataverseExecutionContextSchema,
		response: DataverseExecutionContextSchema,
	},
	'records.deleted': {
		description: `A row was deleted (a step on Delete). \`InputParameters\` \`Target\` is a reference to the deleted row; a pre-image holds its columns when the step asked for one. ${KEY_NOTE}`,
		payload: DataverseExecutionContextSchema,
		response: DataverseExecutionContextSchema,
	},
	'messages.executed': {
		description: `Any other message a webhook step is registered for: Assign, SetState, Associate, Disassociate, Win, Lose, QualifyLead, a custom API... \`MessageName\` names it. ${KEY_NOTE}`,
		payload: DataverseExecutionContextSchema,
		response: DataverseExecutionContextSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<
	typeof microsoftdataverseWebhooksNested
>;

/**
 * A Dataverse delivery: an execution context in the body. Only used when no
 * plugin is named (self-hosted `processWebhook`); Hub names the plugin.
 */
export function matchMicrosoftDataverseWebhook(
	request: RawWebhookRequest,
): boolean {
	return isExecutionContext(request.body);
}

/** The account a delivery belongs to: the one whose `organization_id` is the body's `OrganizationId`. */
export function matchMicrosoftDataverseTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!isExecutionContext(request.body)) return null;
	const organization = deliveryBody(request.body)?.OrganizationId;
	return typeof organization === 'string'
		? { linkType: 'organization_id', externalId: organization.toLowerCase() }
		: null;
}
