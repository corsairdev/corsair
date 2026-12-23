import { z } from 'zod';
import inputs from './inputs.json';
import models from './models.json';
import type { Route } from './routes';
import { routes } from './routes';

// Compact Swagger descriptors keep shared and recursive resources in one table.
// ! required input, @ model, [ array, { string-keyed map. Output fields may be sparse
// (expand, permissions, API evolution). An entity listing must still carry its array.
const definitions: Record<string, Record<string, string>> = models;
// Swagger descriptions and string choices are input-only. Response enums may expand.
type InputFields = Record<string, Record<string, [string, string[]?]>>;
// The JSON import widens tuples to arrays.
export const inputFields = inputs as unknown as InputFields;
const cache = new Map<string, z.ZodType>();
const json = z.json();
const pathId = z
	.string()
	.min(1)
	.refine((x) => x !== '.' && x !== '..' && !/[\\/\x00-\x1f\x7f]/.test(x));
const safeHeader = z.string().regex(/^[ -~]+$/);
const primitives: Record<string, z.ZodType> = {
	integer: z.number().int(),
	number: z.number(),
	boolean: z.boolean(),
	string: z.string(),
	// Unspecified Swagger object values include scalar and mixed-array examples.
	object: json,
	json,
	empty: z.null(),
};
export function schema(code: string, input = false, depth = 0): z.ZodType {
	// Jackson generic JSON nodes are opaque in Swagger. ArrayNode serializes as an array.
	if (code === '@ArrayNode') return z.array(json);
	if (code === '@JsonNode') return json;
	const key = (input ? 'i' : 'o') + depth + code;
	const saved = cache.get(key);
	if (saved) return saved;
	if (code.startsWith('@')) {
		const name = code.slice(1);
		const fields = definitions[name];
		if (!fields)
			throw new Error('Missing Genesys resource definition: ' + name);
		const model = z.lazy(() => {
			const properties: Record<string, z.ZodType> = {};
			for (const [field, type] of Object.entries(fields)) {
				const required = type.startsWith('!');
				const child = required ? type.slice(1) : type;
				let value = nested(child, input, depth);
				if (input) {
					const [description, choices] = inputFields[name]?.[field] ?? [];
					if (choices?.length && child === 'string') value = z.enum(choices);
					if (choices?.length && child === '[string')
						value = z.array(z.enum(choices));
					if (description) value = value.describe(description);
				}
				properties[field] = input
					? required
						? value
						: value.nullish()
					: field === 'entities' && type.includes('[')
						? value
						: value.nullish();
			}
			return z.looseObject(properties);
		});
		cache.set(key, model);
		return model;
	}
	const value = code.startsWith('[')
		? z.array(schema(code.slice(1), input, depth))
		: code.startsWith('{')
			? z.record(z.string(), schema(code.slice(1), input, depth))
			: primitives[code];
	if (!value) throw new Error('Unsupported Genesys field type: ' + code);
	cache.set(key, value);
	return value;
}
// Bound introspection for recursive resources. Always validate the complete
// graph on the wire and keep the field path of nested errors.
function nested(code: string, input: boolean, depth: number): z.ZodType {
	if (!code.includes('@') || code === '@ArrayNode' || code === '@JsonNode')
		return schema(code, input);
	if (code.startsWith('[')) return z.array(nested(code.slice(1), input, depth));
	if (code.startsWith('{'))
		return z.record(z.string(), nested(code.slice(1), input, depth));
	if (depth > 0) return schema(code, input, depth - 1);
	return z
		.record(z.string(), json)
		.superRefine((value, ctx) => {
			const result = schema(code, input).safeParse(value);
			if (!result.success)
				for (const issue of result.error.issues)
					ctx.addIssue({
						code: 'custom',
						message: 'Invalid Genesys resource field',
						path: issue.path,
					});
		})
		.describe(code.slice(1));
}
export function inputFor(route: Route) {
	const fields: Record<string, z.ZodType> = {};
	for (const [name, [where, type, required, choices]] of Object.entries(
		route.parameters,
	)) {
		let field =
			where === 'path'
				? type === 'integer'
					? z.union([z.number().int(), z.string().regex(/^-?\d+$/)])
					: pathId
				: where === 'header'
					? safeHeader
					: schema(type, true);
		if (choices?.length && type === '[string') field = z.array(z.enum(choices));
		if (choices?.length && type === 'string') field = z.enum(choices);
		fields[name] = required ? field : field.optional();
	}
	if (route.body) {
		const detailed =
			/^\[*@(AsyncConversationQuery|ConversationQuery|ConversationActivityQuery|ConversationAsyncAggregationQuery|ConversationAggregationQuery|QueueObservationQuery|UserObservationQuery|User|UpdateUser|CreateUser|Queue|CreateQueueRequest|QueueMember|Member|.*MessageRequest)$/.test(
				route.body,
			);
		let payload = schema(route.body, true, detailed ? 3 : 0);
		// Reject unknown top-level fields on low-risk edits. Open maps inside
		// custom attributes and schema definitions keep their customer-defined keys.
		if (route.riskLevel === 'write' && /^\[?@/.test(route.body)) {
			const model = definitions[route.body.replace(/^\[?@/, '')]!;
			if (Object.keys(model).length)
				payload = payload.refine((value) =>
					(Array.isArray(value) ? value : [value]).every(
						(row) =>
							!!row &&
							typeof row === 'object' &&
							Object.keys(row).every((key) => Object.hasOwn(model, key)),
					),
				);
		}
		fields.body = route.required ? payload : payload.optional();
	}
	const request = z.strictObject(fields);
	const blocked = route.blocked;
	if (!blocked?.length) return request;
	return request.superRefine((args, ctx) => {
		const bodies = Array.isArray(args.body) ? args.body : [args.body];
		for (const key of blocked) {
			if (
				Object.hasOwn(args, key) ||
				bodies.some(
					(body) =>
						body && typeof body === 'object' && Object.hasOwn(body, key),
				)
			)
				ctx.addIssue({
					code: 'custom',
					message: 'Restricted in this operation',
					path: Object.hasOwn(args, key) ? [key] : ['body', key],
				});
		}
	});
}
export function outputFor(route: Route) {
	const results = [...new Set(Object.values(route.success))].map((code) =>
		schema(code),
	);
	if (route.path === '/api/v2/conversations/{conversationId}/recordings')
		results.push(z.object({ status: z.literal('pending') }));
	if (route.method !== 'GET' || route.parameters['If-None-Match'])
		results.push(z.null());
	if (route.path === '/api/v2/audits/query/{transactionId}/results')
		results.push(z.object({ downloadUrl: z.url() }));
	const allowsEmpty = Object.values(route.success).includes('@Empty');
	const reply = results.length === 1 ? results[0]! : z.union(results);
	return reply.refine(
		(data) =>
			!data ||
			typeof data !== 'object' ||
			Array.isArray(data) ||
			allowsEmpty ||
			Object.keys(data).length > 0,
	);
}

// Only scrub known credentials in vendor models. Customer maps and free text
// may contain arbitrary keys, including names shared with these fields.
const privateFields: Record<string, string[]> = {
	Credential: ['credentialFields'],
	OAuthClient: ['secret'],
	LocalEncryptionConfiguration: ['apiKey'],
	RecordingEncryptionConfiguration: ['apiKey'],
	AppleAuthentication: ['oauthClientSecret'],
	OpenIntegration: [
		'outboundNotificationWebhookSignatureSecretToken',
		'webhookHeaders',
	],
	ScimV2User: ['password'],
	VmPairingInfo: ['auth-token', 'pairing-token'],
	MetaData: ['auth-token', 'pairing-token'],
	HomerRecord: ['auth'],
	SipSearchResult: ['auth'],
	ConversationEventVideo: ['jwt'],
	WebMessagingEventVideo: ['jwt'],
	ConversationEventCoBrowse: ['sessionJoinToken'],
	WebMessagingEventCoBrowse: ['sessionJoinToken'],
	NuanceBotCredentials: ['clientSecret'],
	ClientExtensionResults: ['hmacCreateSecret'],
	ReplaceRequest: ['authToken'],
};
export function scrub(
	code: string,
	// Request and response shapes vary by operation and are checked at runtime.
	value: unknown,
	createdSecret = false,
): void {
	if (!value || typeof value !== 'object') return;
	// Keys depend on the selected route and its validated input schema.
	const row = value as Record<string, unknown>;
	if (code.startsWith('!')) return scrub(code.slice(1), value);
	if (code.startsWith('{') || code.startsWith('[')) {
		for (const item of Object.values(row)) scrub(code.slice(1), item);
		return;
	}
	if (!code.startsWith('@')) return;
	const name = code.slice(1);
	if (
		(name === 'TrunkBase' || name === 'EdgeTrunkBase') &&
		row.properties &&
		typeof row.properties === 'object'
	)
		Reflect.deleteProperty(
			row.properties,
			'trunk_sip_authentication_credentials_password',
		);
	if (!(name === 'OAuthClient' && createdSecret)) {
		for (const field of privateFields[name] ?? [])
			Reflect.deleteProperty(row, field);
	}
	if (
		name === 'OpenIntegration' &&
		typeof row.outboundNotificationWebhookUrl === 'string'
	) {
		try {
			const url = new URL(row.outboundNotificationWebhookUrl);
			if (url.password) {
				url.password = '***';
				row.outboundNotificationWebhookUrl = url.href;
			}
		} catch {
			Reflect.deleteProperty(row, 'outboundNotificationWebhookUrl');
		}
	}
	for (const [key, type] of Object.entries(definitions[name] ?? {})) {
		if (Object.hasOwn(row, key)) scrub(type, row[key]);
	}
}

export const genesysEndpointInputSchemas: Record<
	string,
	ReturnType<typeof inputFor>
> = {};
export const genesysEndpointOutputSchemas: Record<string, z.ZodType> = {};
for (const [id, route] of Object.entries(routes)) {
	let input: ReturnType<typeof inputFor> | undefined;
	let output: z.ZodType | undefined;
	Object.defineProperty(genesysEndpointInputSchemas, id, {
		enumerable: true,
		get: () => (input ??= inputFor(route)),
	});
	Object.defineProperty(genesysEndpointOutputSchemas, id, {
		enumerable: true,
		get: () => (output ??= outputFor(route)),
	});
}
