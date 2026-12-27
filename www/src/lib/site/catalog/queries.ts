import { and, asc, eq, inArray, isNull, ne, notInArray, or } from 'drizzle-orm';

import type { DB } from '@/db';
import {
	catalogIntegrationComboFaqs,
	catalogIntegrationComboKbSources,
	catalogIntegrationComboKbToolApps,
	catalogIntegrationComboKbTools,
	catalogIntegrationComboMembers,
	catalogIntegrationComboPickerItems,
	catalogIntegrationCombos,
	catalogIntegrationComboWorkflows,
	catalogIntegrationFaqs,
	catalogIntegrationOperations,
	catalogIntegrations,
	catalogIntegrationTriggers,
} from '@/db/catalog-schema';
import type {
	ComboData,
	ComboItem,
	IntegrationAuthType,
	IntegrationCapabilityAction,
	IntegrationCapabilityGroup,
	IntegrationCatalogEntry,
	IntegrationDetailData,
	IntegrationRiskLevel,
} from '@/lib/site/catalog/types';

// Ported from corsair/www/src/db/catalog-integrations.ts and catalog-combos.ts, so
// both sites read the catalog the same way.

function humanizeToken(value: string): string {
	return value
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/_/g, ' ')
		.replace(/\b\w/g, (c) => c.toUpperCase());
}

function parseRiskLevel(
	value?: string | null,
): IntegrationRiskLevel | undefined {
	return value === 'read' || value === 'write' || value === 'destructive'
		? value
		: undefined;
}

function parseAuthType(value: string | null | undefined): IntegrationAuthType {
	return value === 'oauth_2' || value === 'api_key' || value === 'bot_token'
		? value
		: 'api_key';
}

type EndpointRow = {
	shortPath: string;
	resource: string;
	name: string;
	description: string | null;
	riskLevel: string | null;
};

function groupEndpoints(
	endpoints: EndpointRow[],
): IntegrationCapabilityGroup[] {
	const groups = new Map<string, IntegrationCapabilityAction[]>();
	for (const e of endpoints) {
		const action: IntegrationCapabilityAction = {
			id: e.shortPath,
			label: e.name,
			description: e.description ?? undefined,
			riskLevel: parseRiskLevel(e.riskLevel),
		};
		const list = groups.get(e.resource);
		if (list) list.push(action);
		else groups.set(e.resource, [action]);
	}
	return Array.from(groups.entries())
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([resource, actions]) => ({
			resource,
			resourceLabel: humanizeToken(resource),
			actions: actions.sort((a, b) => a.label.localeCompare(b.label)),
		}));
}

export async function fetchIntegrationsList(
	db: DB,
): Promise<IntegrationCatalogEntry[]> {
	const rows = await db
		.select()
		.from(catalogIntegrations)
		.orderBy(asc(catalogIntegrations.displayName));
	return rows.map((row) => {
		const counts = {
			api: row.apiCount,
			webhooks: row.webhooksCount,
			db: row.dbCount,
		};
		return {
			id: row.id,
			displayName: row.displayName,
			description: row.description,
			npmPackageName: row.npmPackageName,
			authTypes: row.authTypes,
			defaultAuthType: parseAuthType(row.defaultAuthType ?? row.authTypes[0]),
			counts,
			totalOperations: counts.api + counts.webhooks + counts.db,
		};
	});
}

export async function fetchIntegrationById(
	db: DB,
	id: string,
): Promise<IntegrationDetailData | null> {
	const [integration] = await db
		.select()
		.from(catalogIntegrations)
		.where(eq(catalogIntegrations.id, id))
		.limit(1);
	if (!integration) return null;

	const [operationRows, triggerRows, faqRows] = await Promise.all([
		db
			.select({
				shortPath: catalogIntegrationOperations.shortPath,
				resource: catalogIntegrationOperations.resource,
				name: catalogIntegrationOperations.name,
				description: catalogIntegrationOperations.description,
				riskLevel: catalogIntegrationOperations.riskLevel,
			})
			.from(catalogIntegrationOperations)
			.where(eq(catalogIntegrationOperations.integrationId, id)),
		db
			.select({
				shortPath: catalogIntegrationTriggers.shortPath,
				resource: catalogIntegrationTriggers.resource,
				name: catalogIntegrationTriggers.name,
				description: catalogIntegrationTriggers.description,
			})
			.from(catalogIntegrationTriggers)
			.where(eq(catalogIntegrationTriggers.integrationId, id)),
		db
			.select({
				id: catalogIntegrationFaqs.faqId,
				question: catalogIntegrationFaqs.question,
				answer: catalogIntegrationFaqs.answer,
			})
			.from(catalogIntegrationFaqs)
			.where(eq(catalogIntegrationFaqs.integrationId, id))
			.orderBy(asc(catalogIntegrationFaqs.sortOrder)),
	]);

	return {
		id: integration.id,
		displayName: integration.displayName,
		blurb: integration.description,
		description: integration.description,
		// Default first: some rows list a default missing from auth_types, some list none.
		authTypes: Array.from(
			new Set([
				parseAuthType(integration.defaultAuthType ?? integration.authTypes[0]),
				...integration.authTypes.map(parseAuthType),
			]),
		),
		popularOperationIds: [],
		faqs: faqRows,
		counts: {
			api: integration.apiCount,
			webhooks: integration.webhooksCount,
			db: integration.dbCount,
		},
		operations: groupEndpoints(operationRows),
		triggers: groupEndpoints(
			triggerRows.map((r) => ({ ...r, riskLevel: null })),
		),
	};
}

/** A combo's id is its member ids, sorted and joined with "+". */
export function comboSetId(memberIds: string[]): string {
	return memberIds
		.slice()
		.sort((a, b) => a.localeCompare(b))
		.join('+');
}

export async function fetchComboById(
	db: DB,
	comboId: string,
): Promise<ComboData | null> {
	const [combo] = await db
		.select()
		.from(catalogIntegrationCombos)
		.where(eq(catalogIntegrationCombos.id, comboId))
		.limit(1);
	if (!combo) return null;

	const [
		members,
		pickerItems,
		workflows,
		faqs,
		kbTools,
		kbToolApps,
		kbSources,
	] = await Promise.all([
		db
			.select()
			.from(catalogIntegrationComboMembers)
			.where(eq(catalogIntegrationComboMembers.comboId, comboId))
			.orderBy(asc(catalogIntegrationComboMembers.sortOrder)),
		db
			.select()
			.from(catalogIntegrationComboPickerItems)
			.where(eq(catalogIntegrationComboPickerItems.comboId, comboId))
			.orderBy(asc(catalogIntegrationComboPickerItems.sortOrder)),
		db
			.select()
			.from(catalogIntegrationComboWorkflows)
			.where(eq(catalogIntegrationComboWorkflows.comboId, comboId))
			.orderBy(asc(catalogIntegrationComboWorkflows.sortOrder)),
		db
			.select({
				id: catalogIntegrationComboFaqs.faqId,
				question: catalogIntegrationComboFaqs.question,
				answer: catalogIntegrationComboFaqs.answer,
			})
			.from(catalogIntegrationComboFaqs)
			.where(eq(catalogIntegrationComboFaqs.comboId, comboId))
			.orderBy(asc(catalogIntegrationComboFaqs.sortOrder)),
		db
			.select()
			.from(catalogIntegrationComboKbTools)
			.where(eq(catalogIntegrationComboKbTools.comboId, comboId))
			.orderBy(asc(catalogIntegrationComboKbTools.sortOrder)),
		db
			.select({
				toolId: catalogIntegrationComboKbToolApps.toolId,
				integrationId: catalogIntegrationComboKbToolApps.integrationId,
				appLabel: catalogIntegrationComboKbToolApps.appLabel,
			})
			.from(catalogIntegrationComboKbToolApps)
			.innerJoin(
				catalogIntegrationComboKbTools,
				eq(
					catalogIntegrationComboKbToolApps.toolId,
					catalogIntegrationComboKbTools.id,
				),
			)
			.where(eq(catalogIntegrationComboKbTools.comboId, comboId)),
		db
			.select()
			.from(catalogIntegrationComboKbSources)
			.where(eq(catalogIntegrationComboKbSources.comboId, comboId))
			.orderBy(asc(catalogIntegrationComboKbSources.sortOrder)),
	]);
	if (members.length < 2) return null;

	const ids = members.map((m) => m.integrationId);
	const apps = await db
		.select({
			id: catalogIntegrations.id,
			displayName: catalogIntegrations.displayName,
			apiCount: catalogIntegrations.apiCount,
			webhooksCount: catalogIntegrations.webhooksCount,
		})
		.from(catalogIntegrations)
		.where(inArray(catalogIntegrations.id, ids));
	const nameOf = new Map(apps.map((a) => [a.id, a.displayName]));
	const countsOf = new Map(
		apps.map((a) => [a.id, { ops: a.apiCount, triggers: a.webhooksCount }]),
	);

	const toItem = (
		row: typeof catalogIntegrationComboPickerItems.$inferSelect,
	): ComboItem => ({
		id: row.shortPath,
		app: row.integrationId,
		appLabel: nameOf.get(row.integrationId) ?? row.integrationId,
		label: row.label,
		description: row.description,
	});
	const pickerById = new Map(pickerItems.map((r) => [r.id, r]));

	const appsByTool = new Map<string, { appId: string; appLabel: string }[]>();
	for (const row of kbToolApps) {
		const entry = {
			appId: row.integrationId,
			appLabel:
				row.appLabel ?? nameOf.get(row.integrationId) ?? row.integrationId,
		};
		const list = appsByTool.get(row.toolId);
		if (list) list.push(entry);
		else appsByTool.set(row.toolId, [entry]);
	}

	const slugA = members[0]!.integrationId;
	const slugB = members[1]!.integrationId;
	return {
		slugA,
		slugB,
		displayA: nameOf.get(slugA) ?? slugA,
		displayB: nameOf.get(slugB) ?? slugB,
		title: combo.title,
		description: combo.description,
		counts: members.map((m) => ({
			id: m.integrationId,
			...(countsOf.get(m.integrationId) ?? { ops: 0, triggers: 0 }),
		})),
		triggers: pickerItems.filter((r) => r.itemType === 'trigger').map(toItem),
		actions: pickerItems.filter((r) => r.itemType === 'action').map(toItem),
		workflows: workflows.flatMap((w) => {
			const t = pickerById.get(w.triggerPickerItemId);
			const a = pickerById.get(w.actionPickerItemId);
			return t && a
				? [
						{
							id: w.id,
							title: w.title,
							description: w.description,
							trigger: toItem(t),
							action: toItem(a),
						},
					]
				: [];
		}),
		worksWith: { a: members[0]!.worksWithBlurb, b: members[1]!.worksWithBlurb },
		kb: {
			query: combo.kbQuery,
			answer: combo.kbAnswer,
			tools: kbTools.map((t) => ({
				apps: appsByTool.get(t.id) ?? [],
				op: t.op,
				label: t.label,
				result: t.result,
			})),
			sources: kbSources.map((s) => ({
				label: s.label,
				href: s.href,
				appId: s.integrationId,
				appLabel: nameOf.get(s.integrationId) ?? s.integrationId,
			})),
		},
		faqs,
	};
}

export type ComboSummary = {
	slugA: string;
	slugB: string;
	displayA: string;
	displayB: string;
	title: string;
	blurbA: string;
	blurbB: string;
};

/** Every combo's two members and their "works with" lines: enough for links and lists. */
export async function fetchComboSummaries(db: DB): Promise<ComboSummary[]> {
	// Keep broken detail links off the cards without loading each pair's content.
	const tools = catalogIntegrationComboKbTools;
	const apps = catalogIntegrationComboKbToolApps;
	const workflows = catalogIntegrationComboWorkflows;
	const items = catalogIntegrationComboPickerItems;
	const missingApps = db
		.select({ id: tools.comboId })
		.from(tools)
		.leftJoin(apps, eq(apps.toolId, tools.id))
		.where(isNull(apps.toolId));
	const foreignPickers = db
		.select({ id: workflows.comboId })
		.from(workflows)
		.innerJoin(
			items,
			or(
				eq(items.id, workflows.triggerPickerItemId),
				eq(items.id, workflows.actionPickerItemId),
			),
		)
		.where(ne(items.comboId, workflows.comboId));
	const rows = await db
		.select({
			comboId: catalogIntegrationComboMembers.comboId,
			integrationId: catalogIntegrationComboMembers.integrationId,
			blurb: catalogIntegrationComboMembers.worksWithBlurb,
			displayName: catalogIntegrations.displayName,
			title: catalogIntegrationCombos.title,
		})
		.from(catalogIntegrationComboMembers)
		.innerJoin(
			catalogIntegrations,
			eq(catalogIntegrationComboMembers.integrationId, catalogIntegrations.id),
		)
		.innerJoin(
			catalogIntegrationCombos,
			eq(catalogIntegrationComboMembers.comboId, catalogIntegrationCombos.id),
		)
		.where(
			and(
				notInArray(catalogIntegrationComboMembers.comboId, missingApps),
				notInArray(catalogIntegrationComboMembers.comboId, foreignPickers),
			),
		)
		.orderBy(
			asc(catalogIntegrationComboMembers.comboId),
			asc(catalogIntegrationComboMembers.sortOrder),
		);

	const byCombo = new Map<string, typeof rows>();
	for (const r of rows) {
		const list = byCombo.get(r.comboId);
		if (list) list.push(r);
		else byCombo.set(r.comboId, [r]);
	}
	const out: ComboSummary[] = [];
	byCombo.forEach((m) => {
		const [a, b] = m;
		if (!a?.integrationId || !b?.integrationId) return;
		out.push({
			slugA: a.integrationId,
			slugB: b.integrationId,
			displayA: a.displayName,
			displayB: b.displayName,
			title: a.title,
			blurbA: a.blurb,
			blurbB: b.blurb,
		});
	});
	return out;
}
