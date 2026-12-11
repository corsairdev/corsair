import {
	microsoftsentinelEndpointMeta,
	microsoftsentinelEndpointSchemas,
	microsoftsentinelEndpointsNested,
} from './endpoints/catalog';
import {
	MicrosoftSentinelManifestSchema,
	microsoftsentinelManifest,
	microsoftsentinelOperations,
} from './endpoints/manifest';
import {
	getMicrosoftSentinelInputSchema,
	microsoftsentinelInputFields,
	withoutReadOnly,
} from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const ids = microsoftsentinelOperations.map((operation) => operation.id).sort();

type Id = keyof typeof microsoftsentinelEndpointMeta;
const risk = (id: string) => microsoftsentinelEndpointMeta[id as Id].riskLevel;

/** Actions that only read, whatever the method (a POST list, an expansion, a lookup). */
const READ_ACTION = /^(get|list|query|count|expand|check|download)/;

describe('manifest and catalog', () => {
	it('parses with the manifest schema', () => {
		expect(
			MicrosoftSentinelManifestSchema.safeParse(microsoftsentinelManifest)
				.success,
		).toBe(true);
	});

	it('has meta, schemas and an endpoint for every operation and nothing else', () => {
		const nested = Object.entries(microsoftsentinelEndpointsNested).flatMap(
			([group, actions]) =>
				Object.keys(actions).map((action) => `${group}.${action}`),
		);
		expect(nested.sort()).toEqual(ids);
		expect(Object.keys(microsoftsentinelEndpointMeta).sort()).toEqual(ids);
		expect(Object.keys(microsoftsentinelEndpointSchemas).sort()).toEqual(ids);
		expect(ids).toHaveLength(174);
	});

	it('names every operation group.action', () => {
		for (const id of ids) {
			expect(id).toMatch(/^[a-z][A-Za-z]*\.[a-z][A-Za-z]*$/);
		}
	});

	it('knows where every input field goes', () => {
		for (const id of ids) {
			expect(() => microsoftsentinelInputFields(id)).not.toThrow();
		}
	});

	it("sends each route's own api-version: stable where it exists, preview for the rest", () => {
		const versions = new Set(
			microsoftsentinelOperations.map(
				(operation) => operation.fixedQuery?.['api-version'],
			),
		);
		expect([...versions].sort()).toEqual(['2025-09-01', '2025-10-01-preview']);
		expect(
			microsoftsentinelOperations.find(
				(operation) => operation.id === 'incidents.list',
			)?.fixedQuery?.['api-version'],
		).toBe('2025-09-01');
		expect(
			microsoftsentinelOperations.find(
				(operation) => operation.id === 'hunts.list',
			)?.fixedQuery?.['api-version'],
		).toBe('2025-10-01-preview');
	});

	it('lets every paged GET take the nextLink of the previous page', () => {
		const paged = microsoftsentinelOperations.filter(
			(operation) =>
				operation.method === 'GET' &&
				microsoftsentinelInputFields(operation.id).some(
					(field) => field.in === 'nextLink',
				),
		);
		expect(paged.length).toBe(42);
		expect(paged.map((operation) => operation.id)).toContain('alertRules.list');
	});

	it('takes the subscription, resource group and workspace from the account', () => {
		for (const id of ['incidents.list', 'watchlistItems.createOrUpdate']) {
			const fields = microsoftsentinelInputFields(id);
			expect(
				fields
					.filter((field) => field.account)
					.map((field) => [field.name, field.account]),
			).toEqual([
				['subscriptionId', 'subscription_id'],
				['resourceGroupName', 'resource_group'],
				['workspaceName', 'workspace_name'],
			]);
		}
	});
});

describe('risk levels', () => {
	it('rates every DELETE destructive', () => {
		const deletes = microsoftsentinelOperations.filter(
			(operation) => operation.method === 'DELETE',
		);
		expect(deletes.length).toBe(31);
		for (const operation of deletes) {
			expect([operation.id, risk(operation.id)]).toEqual([
				operation.id,
				'destructive',
			]);
		}
	});

	it('rates a non-GET read only when its action only reads', () => {
		const misrated = microsoftsentinelOperations
			.filter((operation) => operation.method !== 'GET')
			.filter((operation) => risk(operation.id) === 'read')
			.map((operation) => operation.id)
			.filter((id) => !READ_ACTION.test(id.split('.')[1] ?? ''));
		expect(misrated).toEqual([]);
	});

	it('rates writes that can silence a detection, run automation or move credentials destructive (Y60, Y73)', () => {
		for (const id of [
			'automationRules.createOrUpdate',
			'alertRules.createOrUpdate',
			'alertRules.triggerRun',
			'alertRuleActions.createOrUpdate',
			'incidents.createOrUpdate',
			'incidents.runPlaybook',
			'entities.runPlaybook',
			'watchlists.createOrUpdate',
			'watchlistItems.createOrUpdate',
			'threatIndicators.createOrUpdate',
			'threatIndicators.replaceTags',
			'dataConnectors.createOrUpdate',
			'dataConnectors.connect',
			'dataConnectors.disconnect',
			'sourceControls.create',
			'sourceControls.delete',
			'contentPackages.install',
			'onboardingStates.create',
			'mlAnalyticsSettings.createOrUpdate',
			'settings.update',
			'recommendations.update',
			'workspaceManagerJobs.create',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
	});

	it('keeps case notes and hunting records at write', () => {
		for (const id of [
			'incidentComments.createOrUpdate',
			'incidentTasks.createOrUpdate',
			'bookmarks.createOrUpdate',
			'hunts.createOrUpdate',
			'threatIndicators.createNew',
			'threatIndicators.appendTags',
			'fileImports.create',
		]) {
			expect([id, risk(id)]).toEqual([id, 'write']);
		}
		expect(risk('fileImports.downloadErrorFile')).toBe('read');
		expect(risk('sourceControls.listRepositories')).toBe('read');
	});
});

describe('input schemas', () => {
	it('refuse an unknown top-level key on every operation (Y36)', () => {
		const accepted = ids.filter(
			(id) =>
				getMicrosoftSentinelInputSchema(id).safeParse({
					...(docs.apiExamples[id]?.args ?? {}),
					unexpectedField: 'x',
				}).success,
		);
		expect(accepted).toEqual([]);
	});

	it('refuse an unknown key inside a declared request object', () => {
		const parsed = getMicrosoftSentinelInputSchema(
			'incidents.createOrUpdate',
		).safeParse({
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			properties: {
				title: 'Suspicious sign-in',
				severity: 'High',
				status: 'New',
				sevrity: 'High',
			},
		});
		expect(parsed.success).toBe(false);
	});

	it('take the free-form watchlist row Sentinel defines per watchlist', () => {
		const parsed = getMicrosoftSentinelInputSchema(
			'watchlistItems.createOrUpdate',
		).safeParse({
			watchlistAlias: 'highValueAssets',
			watchlistItemId: '82ba292c-dc97-4dfc-969d-d4dd9e666842',
			properties: {
				itemsKeyValue: { Hostname: 'dc01', 'IP address': '10.0.0.4' },
			},
		});
		expect(parsed.success).toBe(true);
	});

	it('accept server-set fields carried back from a read and leave them out when sent', () => {
		const read = {
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			etag: '"0300bf09-0000-0000-0000-5c37296e0000"',
			properties: {
				title: 'Suspicious sign-in',
				severity: 'High',
				status: 'Closed',
				classification: 'FalsePositive',
				classificationReason: 'InaccurateData',
				incidentNumber: 3177,
				createdTimeUtc: '2026-12-01T13:15:30Z',
				additionalData: { alertsCount: 1 },
				owner: { objectId: '2046feea-040d-4a46-9e2b-91c2941bfa70' },
			},
		};
		const parsed = getMicrosoftSentinelInputSchema(
			'incidents.createOrUpdate',
		).safeParse(read);
		expect(parsed.success).toBe(true);
		const operation = microsoftsentinelOperations.find(
			(entry) => entry.id === 'incidents.createOrUpdate',
		);
		const property = (
			operation?.input.properties as Record<string, unknown> | undefined
		)?.properties;
		expect(withoutReadOnly(read.properties, property)).toEqual({
			title: 'Suspicious sign-in',
			severity: 'High',
			status: 'Closed',
			classification: 'FalsePositive',
			classificationReason: 'InaccurateData',
			owner: { objectId: '2046feea-040d-4a46-9e2b-91c2941bfa70' },
		});
	});

	it('require the file on a file import (the plugin uploads it)', () => {
		const parsed = getMicrosoftSentinelInputSchema(
			'fileImports.create',
		).safeParse({
			fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			properties: {
				contentType: 'StixIndicator',
				importFile: { fileFormat: 'JSON', fileName: 'indicators.json' },
				ingestionMode: 'IngestAnyValidRecords',
				source: 'Partner feed',
			},
		});
		expect(parsed.success).toBe(false);
	});
});

describe('review 6: flags and wording', () => {
	it('flags the deletes of analyst work and detections as irreversible (X76)', () => {
		const flagged = Object.entries(microsoftsentinelEndpointMeta)
			.filter(([, meta]) => (meta as { irreversible?: boolean }).irreversible)
			.map(([id]) => id)
			.sort();
		expect(flagged).toEqual([
			'alertRules.delete',
			'automationRules.delete',
			'bookmarks.delete',
			'entityQueries.delete',
			'huntComments.delete',
			'hunts.delete',
			'incidentComments.delete',
			'incidentTasks.delete',
			'incidents.delete',
			'threatIndicators.delete',
			'watchlistItems.delete',
			'watchlists.delete',
		]);
	});

	it('says what each operation does in plain words (Y25)', () => {
		const description = (id: string) =>
			(microsoftsentinelEndpointMeta[id as Id] as { description: string })
				.description;
		expect(description('huntComments.createOrUpdate')).toMatch(
			/^Creates or updates a hunt comment/,
		);
		expect(description('entityQueryTemplates.get')).toMatch(
			/^Gets an entity query template/,
		);
		expect(description('alertRules.triggerRun')).toMatch(
			/^Triggers an analytics rule run/,
		);
		for (const id of ids) {
			const text = description(id);
			expect([id, /\bbyt\b|\bwe should\b/i.test(text)]).toEqual([id, false]);
			const takesExpand = microsoftsentinelInputFields(id).some(
				(field) => field.name === 'expand',
			);
			if (!takesExpand) {
				expect([id, text.includes('Expandable properties')]).toEqual([
					id,
					false,
				]);
			}
		}
		expect(description('watchlists.createOrUpdate')).toContain(
			'poll watchlists.get until `provisioningState` is `Succeeded`',
		);
		expect(description('alertRules.createOrUpdate')).toContain('`NRT`');
	});

	it('takes the two watchlist content types the spec names in prose (Y17)', () => {
		const schema = getMicrosoftSentinelInputSchema('watchlists.createOrUpdate');
		const watchlist = (contentType: string) => ({
			watchlistAlias: 'highValueAssets',
			properties: {
				displayName: 'High Value Assets',
				provider: 'Microsoft',
				source: 'watchlist.csv',
				itemsSearchKey: 'Hostname',
				contentType,
			},
		});
		expect(schema.safeParse(watchlist('text/tsv')).success).toBe(true);
		expect(schema.safeParse(watchlist('application/json')).success).toBe(false);
	});
});
