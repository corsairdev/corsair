import { operationData } from './generated/manifest-data';

export type OpenApiSchema = {
	type?: string;
	description?: string;
	enum?: string[];
	required?: string[];
	properties?: Record<string, OpenApiSchema>;
	additionalProperties?: boolean | OpenApiSchema;
	items?: OpenApiSchema;
	anyOf?: OpenApiSchema[];
};

export type SlackOperation = {
	id: string;
	/** The Web API method, e.g. `chat.scheduleMessage`. */
	method: string;
	/** Which tokens Slack takes: only the person's, only the bot's, or either. */
	token: 'user' | 'bot' | 'both';
	/** Use the person's token when `as_user` isn't given (user-only methods and reads). */
	defaultUser: boolean;
	scopes: { bot?: string[]; user?: string[] };
	/** Id lists Slack reads as "U1,U2" in a form body; arrays are joined. */
	csv: string[];
	input: OpenApiSchema;
	output: OpenApiSchema;
};

const operations = new Map<string, SlackOperation>();

export function slackOperation(id: string): SlackOperation {
	const cached = operations.get(id);
	if (cached) return cached;
	const build = Object.hasOwn(operationData, id)
		? operationData[id]
		: undefined;
	if (!build) throw new Error('Unknown Slack operation');
	// The generator writes SlackOperation values; generated.test.ts checks them.
	const operation = build() as SlackOperation;
	operations.set(id, operation);
	return operation;
}

export const slackOperationIds = Object.keys(operationData);
