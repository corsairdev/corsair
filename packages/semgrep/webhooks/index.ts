import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SemgrepContext, SemgrepPluginOptions } from '../index';

const opaque = z.union([z.string().min(1), z.number().int()]).transform(String);
const optionalId = opaque.optional().catch(undefined);
const identifier = z.object({
	eventType: z.enum([
		'semgrep_scan',
		'semgrep_finding',
		'semgrep_supply_chain_incident',
	]),
	resourceId: opaque,
	numericId: optionalId,
	hashedId: optionalId,
	checkId: optionalId,
	firstSeenScanId: optionalId,
	deploymentId: optionalId,
	repositoryId: optionalId,
	repositoryName: optionalId,
	repositoryIds: z.array(opaque).optional(),
});
const receipt = z.object({
	deliveryId: z.string(),
	events: z.array(identifier).min(1),
});
// The provider leaves nested values open, so the schema preserves fields with no documented type.
const resource = z.record(z.string(), z.unknown());
const entry = z.union([
	z.object({ semgrep_finding: resource }),
	z.object({ semgrep_scan: resource }),
	z.object({ semgrep_supply_chain_incident: resource }),
]);
const payload = z.union([entry, z.array(entry).min(1)]);
const projects = z.object({
	items: z.array(z.object({ repository_id: optionalId })),
});

function extract(item: z.output<typeof entry>) {
	if ('semgrep_finding' in item) {
		const x = item.semgrep_finding;
		return {
			eventType: 'semgrep_finding',
			resourceId: x.numeric_id ?? x.id,
			hashedId: x.id,
			numericId: x.numeric_id,
			firstSeenScanId: x.first_seen_scan_id,
			checkId: x.check_id,
			repositoryName: x.repo_name,
			deploymentId: x.deployment_id,
			repositoryId: x.repository_id,
		};
	}
	if ('semgrep_scan' in item) {
		const x = item.semgrep_scan;
		return {
			eventType: 'semgrep_scan',
			resourceId: x.id ?? x.hashed_id,
			hashedId: x.hashed_id,
			numericId: x.id,
			deploymentId: x.deployment_id,
			repositoryId: x.repository_id,
		};
	}
	const x = item.semgrep_supply_chain_incident;
	const repositories = projects
		.safeParse(x.matching_projects)
		.data?.items.flatMap((project) =>
			project.repository_id ? [project.repository_id] : [],
		);
	return {
		eventType: 'semgrep_supply_chain_incident',
		resourceId: x.incident_id,
		deploymentId: x.deployment_id,
		repositoryIds: repositories,
	};
}

function parse(raw: unknown) {
	try {
		const body = typeof raw === 'string' ? JSON.parse(raw) : raw;
		const checked = payload.safeParse(body);
		if (!checked.success) return;
		const entries = Array.isArray(checked.data) ? checked.data : [checked.data];
		// The vendor does not provide a separate delivery identifier. Identical batches share this digest.
		const json = JSON.stringify(body);
		const data = receipt.safeParse({
			deliveryId: createHash('sha256').update(json).digest('hex'),
			events: entries.map(extract),
		});
		if (data.success) return { json, data: data.data };
	} catch {
		return;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const values = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-semgrep-signature-256',
	);
	const value = values[0]?.[1];
	return values.length === 1 &&
		typeof value === 'string' &&
		/^[0-9a-f]{64}$/i.test(value)
		? value
		: undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(signature(req.headers) && parse(req.body));
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody;
	const sig = signature(req.headers);
	if (!raw || !sig || !secret || Array.from(secret).length < 15) return false;
	const parsed = parse(raw);
	if (!parsed) return false;
	const expected = Buffer.from(sig, 'hex');
	const valid = (text: string) =>
		timingSafeEqual(
			expected,
			createHmac('sha256', secret).update(text, 'utf8').digest(),
		);
	if (valid(raw)) return true;
	// Semgrep's verifier uses Python json.dumps with compact separators and ensure_ascii=True.
	// Escape each UTF-16 code unit separately, including both halves of a surrogate pair.
	// Preserve number tokens and key order. Parsing the whole object loses precision.
	const compact = raw.replace(/"(?:[^"\\]|\\.)*"|\s+/g, (part) =>
		part.startsWith('"')
			? JSON.stringify(JSON.parse(part)).replace(
					/[^\x00-\x7e]/g,
					(char) => '\\u' + char.charCodeAt(0).toString(16).padStart(4, '0'),
				)
			: '',
	);
	return compact !== raw && valid(compact);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => (parse(req.rawBody) ? 'events.received' : null),
};
const received: CorsairWebhook<
	SemgrepContext,
	unknown,
	z.output<typeof receipt>
> = {
	match,
	handler: async (ctx, req) => {
		if (req.hubVerified !== true && Array.from(ctx.key ?? '').length < 15)
			return {
				success: false,
				statusCode: 401,
				error: 'Configure a Semgrep signature secret of at least 15 characters',
			};
		if (req.hubVerified !== true && !verify(req, ctx.key))
			return { success: false, statusCode: 401, error: 'Invalid signature' };
		const result = parse(req.rawBody ?? req.payload);
		if (!result)
			return { success: false, statusCode: 400, error: 'Invalid event' };
		return { success: true, data: result.data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		response: receipt,
		description:
			'Signed scan, finding and supply chain incident identifiers. A delivery may contain multiple events.',
	},
};
type Hooks = SemgrepPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	const handler = hooks?.events?.received;
	const before = handler?.before;
	if (!before) return hooks;
	return {
		events: {
			received: {
				...handler,
				before(ctx, request) {
					if (
						(request.hubVerified || verify(request, ctx.key)) &&
						parse(request.rawBody ?? request.payload)
					)
						return before(ctx, request);
					return { ctx, args: request, continue: true as const };
				},
			},
		},
	};
}
