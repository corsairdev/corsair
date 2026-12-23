import { z } from 'zod';
import models from './models.json';
import type { Route } from './routes';
import { routes } from './routes';

// Compact Swagger descriptors keep shared and recursive resources in one table.
// ! required input, @ model, [ array, { string-keyed map. Output fields may be sparse
// (expand, permissions, API evolution). An entity listing must still carry its array.
const definitions: Record<string, Record<string, string>> = models;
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
export function schema(code: string, input = false): z.ZodType {
	// Jackson generic JSON nodes are opaque in Swagger. ArrayNode serializes as an array.
	if (code === '@ArrayNode') return z.array(json);
	if (code === '@JsonNode') return json;
	const key = (input ? 'i' : 'o') + code;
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
				const value = nested(child, input);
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
		? z.array(schema(code.slice(1), input))
		: code.startsWith('{')
			? z.record(z.string(), schema(code.slice(1), input))
			: primitives[code];
	if (!value) throw new Error('Unsupported Genesys field type: ' + code);
	cache.set(key, value);
	return value;
}
// Each resource is named in the vendor catalog. Keep a single resource level
// visible to introspection instead of inlining a recursive graph thousands
// of times. Validate every nested resource against the same cached model.
function nested(code: string, input: boolean): z.ZodType {
	if (!code.includes('@') || code === '@ArrayNode' || code === '@JsonNode')
		return schema(code, input);
	if (code.startsWith('[')) return z.array(nested(code.slice(1), input));
	if (code.startsWith('{'))
		return z.record(z.string(), nested(code.slice(1), input));
	return z
		.record(z.string(), json)
		.refine((value) => schema(code, input).safeParse(value).success)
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
		if (choices?.length && type === 'string') field = z.enum(choices);
		fields[name] = required ? field : field.optional();
	}
	if (route.body) {
		let payload = schema(route.body, true);
		// Reject unknown top-level fields on low-risk edits. Open maps inside
		// custom attributes and schema definitions keep their customer-defined keys.
		if (route.riskLevel === 'write' && route.body.startsWith('@')) {
			const fields = definitions[route.body.slice(1)]!;
			if (Object.keys(fields).length)
				payload = payload.refine(
					(value) =>
						!!value &&
						typeof value === 'object' &&
						Object.keys(value).every((k) => Object.hasOwn(fields, k)),
				);
		}
		fields.body = route.required ? payload : payload.optional();
	}
	return z.strictObject(fields);
}
export function outputFor(route: Route) {
	const results = [...new Set(Object.values(route.success))].map((code) =>
		schema(code),
	);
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
	VmPairingInfo: ['auth-token'],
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
	if (!(name === 'OAuthClient' && createdSecret)) {
		for (const field of privateFields[name] ?? [])
			Reflect.deleteProperty(row, field);
	}
	if (
		name === 'OpenIntegration' &&
		typeof row.outboundNotificationWebhookUrl === 'string'
	) {
		try {
			row.outboundNotificationWebhookUrl = new URL(
				row.outboundNotificationWebhookUrl,
			).origin;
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
	genesysEndpointInputSchemas[id] = inputFor(route);
	genesysEndpointOutputSchemas[id] = outputFor(route);
}
