import {
	googlecloudEndpointMeta,
	googlecloudEndpointSchemas,
} from './endpoints/catalog';
import {
	GoogleCloudManifestSchema,
	googlecloudApis,
	googlecloudDefinitions,
	googlecloudManifest,
	googlecloudOperations,
} from './endpoints/manifest';
import {
	getGoogleCloudInputSchema,
	getGoogleCloudOutputSchema,
} from './endpoints/openapi-schema';
import { GOOGLECLOUD_OPERATION_IDS } from './endpoints/operation-types';

const ids = googlecloudOperations.map((operation) => operation.id);

function operation(id: string) {
	const found = googlecloudOperations.find((o) => o.id === id);
	if (!found) throw new Error(`no operation ${id}`);
	return found;
}

const risk = (id: string) =>
	googlecloudEndpointMeta[id as keyof typeof googlecloudEndpointMeta].riskLevel;

describe('googlecloud-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			GoogleCloudManifestSchema.safeParse(googlecloudManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it('has 1058 operations over 19 APIs', () => {
		expect(ids).toHaveLength(1058);
		expect(new Set(ids).size).toBe(1058);
		expect([...GOOGLECLOUD_OPERATION_IDS].sort()).toEqual([...ids].sort());
		expect(Object.keys(googlecloudApis).sort()).toEqual([
			'artifactregistry_v1',
			'billingbudgets_v1',
			'cloudbilling_v1',
			'cloudbuild_v1',
			'cloudfunctions_v2',
			'cloudresourcemanager_v3',
			'cloudscheduler_v1',
			'cloudtasks_v2',
			'compute_v1',
			'iam_v1',
			'iamcredentials_v1',
			'logging_v2',
			'monitoring_v3',
			'pubsub_v1',
			'run_v2',
			'secretmanager_v1',
			'serviceusage_v1',
			'sqladmin_v1',
			'storage_v1',
		]);
		for (const op of googlecloudOperations) {
			expect(googlecloudApis[op.api]).toBeDefined();
		}
	});

	it('leaves out push channels, webhook receivers and the repeated config APIs', () => {
		expect(ids).not.toContain('storage.objects.watchAll');
		expect(ids).not.toContain('logging.entries.tail');
		expect(ids.filter((id) => id.startsWith('logging.folders.'))).toEqual([]);
		expect(
			ids.filter((id) => id.startsWith('compute.backendServices.')),
		).toEqual([]);
		// A project's custom roles keep `projects.` next to the predefined ones.
		expect(ids).toEqual(
			expect.arrayContaining(['iam.roles.list', 'iam.projects.roles.list']),
		);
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
					!(inner in googlecloudDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(googlecloudManifest);
		expect([...missing]).toEqual([]);
	});

	it('maps routes to the right kinds', () => {
		expect(operation('storage.objects.insert').uploadPath).toBe(
			'/upload/storage/v1/b/{bucket}/o',
		);
		expect(operation('storage.objects.download')).toMatchObject({
			response: 'file',
			forcedQuery: { alt: 'media' },
		});
		expect(operation('pubsub.topics.delete').response).toBe('empty');
		expect(operation('pubsub.topics.list').paged).toBe(true);
		const props = operation('pubsub.topics.get').input.properties as Record<
			string,
			Record<string, unknown>
		>;
		expect(props.topic?.['x-corsair-slashes']).toBe(true);
		// Discovery patterns stay documentation, not validation.
		expect(props.topic?.pattern).toBeUndefined();
		expect(props.topic?.['x-corsair-pattern']).toBeDefined();
	});
});

describe('catalog', () => {
	it('has meta and schemas for every operation', () => {
		expect(Object.keys(googlecloudEndpointMeta).sort()).toEqual(
			[...ids].sort(),
		);
		expect(Object.keys(googlecloudEndpointSchemas).sort()).toEqual(
			[...ids].sort(),
		);
		for (const meta of Object.values(googlecloudEndpointMeta)) {
			expect(meta.description.length).toBeGreaterThan(5);
		}
	});

	it('builds every input and output schema', () => {
		for (const id of ids) {
			expect(getGoogleCloudInputSchema(id)).toBeDefined();
			expect(getGoogleCloudOutputSchema(id)).toBeDefined();
		}
	});

	it('rates reads, writes and destructive calls (R8)', () => {
		for (const id of [
			'pubsub.topics.get',
			'resourceManager.projects.getIamPolicy',
			'logging.entries.list',
			'secretManager.secrets.versions.access',
			'iam.serviceAccounts.list',
		]) {
			expect([id, risk(id)]).toEqual([id, 'read']);
		}
		for (const id of [
			'pubsub.topics.create',
			'pubsub.subscriptions.create',
			'serviceUsage.services.enable',
			'run.locations.services.patch',
			'storage.objects.insert',
		]) {
			expect([id, risk(id)]).toEqual([id, 'write']);
		}
		for (const id of [
			'pubsub.topics.delete',
			'pubsub.subscriptions.seek',
			'resourceManager.projects.setIamPolicy',
			'serviceUsage.services.disable',
			'iam.serviceAccounts.keys.create',
			'iamCredentials.serviceAccounts.generateAccessToken',
			'compute.instances.stop',
			'billing.projects.updateBillingInfo',
			'secretManager.secrets.versions.destroy',
			'storage.buckets.lockRetentionPolicy',
			// Sends, runs, deletes in bulk and resets.
			'pubsub.topics.publish',
			'monitoring.notificationChannels.sendVerificationCode',
			'run.locations.jobs.run',
			'build.triggers.run',
			'build.builds.create',
			'scheduler.locations.jobs.run',
			'tasks.locations.queues.tasks.run',
			'tasks.locations.queues.tasks.batchDelete',
			'artifactRegistry.locations.repositories.packages.versions.batchDelete',
			'functions.locations.functions.commitFunctionUpgrade',
			'functions.locations.functions.commitFunctionUpgradeAsGen2',
			'sql.instances.resetSslConfig',
			'sql.instances.executeSql',
			'sql.instances.truncateLog',
			// A GET that changes data.
			'billing.organizations.billingAccounts.move',
		]) {
			expect([id, risk(id)]).toEqual([id, 'destructive']);
		}
		for (const id of [
			'tasks.locations.queues.tasks.batchDelete',
			'artifactRegistry.locations.repositories.packages.versions.batchDelete',
			'functions.locations.functions.commitFunctionUpgrade',
			'functions.locations.functions.commitFunctionUpgradeAsGen2',
			'sql.instances.resetSslConfig',
		]) {
			expect(
				googlecloudEndpointMeta[id as keyof typeof googlecloudEndpointMeta],
			).toMatchObject({ riskLevel: 'destructive', irreversible: true });
		}
		expect(
			googlecloudOperations
				.filter((o) => o.method === 'DELETE')
				.filter((o) => risk(o.id) !== 'destructive')
				.map((o) => o.id),
		).toEqual([]);
	});

	it('takes the required fields and refuses a wrong type or enum', () => {
		const get = getGoogleCloudInputSchema('pubsub.topics.get');
		expect(get.safeParse({}).success).toBe(false);
		expect(get.safeParse({ topic: 'projects/p/topics/t' }).success).toBe(true);
		const create = getGoogleCloudInputSchema('pubsub.subscriptions.create');
		expect(
			create.safeParse({
				name: 'projects/p/subscriptions/s',
				topic: 'projects/p/topics/t',
				ackDeadlineSeconds: 'soon',
			}).success,
		).toBe(false);
	});

	it('parses responses leniently: unknown fields kept, missing ones fine', () => {
		const out = getGoogleCloudOutputSchema(
			'resourceManager.projects.get',
		).parse({
			projectId: 'demo',
			brandNew: { x: 1 },
		}) as Record<string, unknown>;
		expect(out.brandNew).toEqual({ x: 1 });
		expect(
			getGoogleCloudOutputSchema('resourceManager.projects.get').safeParse({
				projectId: 5,
			}).success,
		).toBe(false);
	});
});
