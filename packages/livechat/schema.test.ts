import { liveChatEndpointMeta } from './endpoints/catalog';
import {
	LiveChatManifestSchema,
	liveChatDefinitions,
	liveChatManifest,
	liveChatOperations,
} from './endpoints/manifest';
import {
	getLiveChatInputSchema,
	getLiveChatOutputSchema,
} from './endpoints/openapi-schema';
import { LIVE_CHAT_OPERATION_IDS } from './endpoints/operation-types';

const ids = liveChatOperations.map((operation) => operation.id);
const OPERATION_COUNT = 119;
/** Operations sent as POST that only read (a report, a search, a validation): R8 metered or free reads. */
const POST_READS: string[] = [
	'agent.getChat',
	'agent.getCustomer',
	'agent.getThreadTranscript',
	'agent.listAgentsForTransfer',
	'agent.listArchives',
	'agent.listChats',
	'agent.listRoutingStatuses',
	'agent.listThreads',
	'configuration.checkProductLimitsForPlan',
	'configuration.getAgent',
	'configuration.getBot',
	'configuration.getGreeting',
	'configuration.getGroup',
	'configuration.getLicenseWebhooksState',
	'configuration.getProductSource',
	'configuration.listAgents',
	'configuration.listAutoAccesses',
	'configuration.listBotTemplates',
	'configuration.listBots',
	'configuration.listCannedResponses',
	'configuration.listChannels',
	'configuration.listCustomerBans',
	'configuration.listGreetings',
	'configuration.listGroups',
	'configuration.listGroupsProperties',
	'configuration.listLicenseProperties',
	'configuration.listProperties',
	'configuration.listTags',
	'configuration.listWebhookNames',
	'configuration.listWebhooks',
	'reports.agentsAvailability',
	'reports.agentsPerformance',
	'reports.chatsDuration',
	'reports.chatsEngagement',
	'reports.chatsFirstResponseTime',
	'reports.chatsForms',
	'reports.chatsGreetingsConversion',
	'reports.chatsGroups',
	'reports.chatsQueuedVisitors',
	'reports.chatsQueuedVisitorsLeft',
	'reports.chatsRanking',
	'reports.chatsRatings',
	'reports.chatsResponseTime',
	'reports.chatsTags',
	'reports.chatsTotalChats',
	'reports.customersUniqueVisitors',
	'reports.tagsChatUsage',
];

describe('livechat-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			LiveChatManifestSchema.safeParse(liveChatManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...LIVE_CHAT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			liveChatOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in liveChatDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(liveChatManifest);
		expect([...missing]).toEqual([]);
	});

	it('declares and requires every path parameter', () => {
		const loose: string[] = [];
		for (const operation of liveChatOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const entry = Object.entries(properties).find(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-wire'] ?? name) === match[1],
				);
				if (!entry) loose.push(`${operation.id}: {${match[1]}} undeclared`);
				else if (!required.has(entry[0]))
					loose.push(`${operation.id}.${entry[0]}`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getLiveChatInputSchema(id);
				getLiveChatOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses an unknown top-level key on every operation', () => {
		const open = ids.filter(
			(id) =>
				!getLiveChatInputSchema(id)
					.safeParse({ __not_a_field__: 1 })
					.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
		);
		expect(open).toEqual([]);
	});

	it('parses responses leniently: a field added later passes through', () => {
		const objects = liveChatOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (liveChatDefinitions[output.$ref] ?? {})
					: output;
			return o.response === 'json' && resolved.properties !== undefined;
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getLiveChatOutputSchema(o.id).safeParse({
					__added_later__: { nested: true },
				});
				return (
					!parsed.success ||
					JSON.stringify(parsed.data).indexOf('__added_later__') === -1
				);
			})
			.map((o) => o.id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('rates no write as read, except the listed POST reads', () => {
		const reads = liveChatOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					liveChatEndpointMeta[o.id as keyof typeof liveChatEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([...POST_READS].sort());
	});
});
