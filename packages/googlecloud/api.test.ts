import { createCorsair } from 'corsair/core';
import { googlecloud } from './index';

/**
 * Live run against a real project, with a person's access token or a service
 * account key:
 *
 *   GOOGLECLOUD_TOKEN="$(gcloud auth print-access-token)" GOOGLECLOUD_PROJECT=<id> npx jest api.test.ts
 *   GOOGLECLOUD_SERVICE_ACCOUNT="$(cat key.json)" GOOGLECLOUD_PROJECT=<id> npx jest api.test.ts
 *
 * Skipped unless one of them is set (CI never runs files named api.test.ts).
 * The identity needs Owner (or the matching admin roles) on the project.
 * Everything it creates carries a run stamp and is deleted again, even after
 * a failure. It turns on the APIs it uses (Pub/Sub, IAM, Secret Manager,
 * Cloud Scheduler, Cloud Run, Compute Engine) through Service Usage. The
 * parts that need billing (Cloud Storage buckets, Secret Manager, Scheduler,
 * Cloud Run, Compute) run only when the project has a billing account and say
 * so otherwise.
 */
const token = process.env.GOOGLECLOUD_TOKEN;
const serviceAccount = process.env.GOOGLECLOUD_SERVICE_ACCOUNT;
const project = process.env.GOOGLECLOUD_PROJECT;
const key = serviceAccount ?? token;
const ready = Boolean(key && project);
const describeIfLive = ready ? describe : describe.skip;
if (!ready) {
	console.warn(
		'Skipping Google Cloud live run: set GOOGLECLOUD_PROJECT and GOOGLECLOUD_TOKEN or GOOGLECLOUD_SERVICE_ACCOUNT.',
	);
}

const STAMP = Date.now().toString(36);
/**
 * A read result passed back as input (an IAM policy for setIamPolicy). The
 * output types allow null on every field; Google leaves nulls out of its JSON.
 */
// `never` because the read and write types differ only in that null.
const asInput = (value: unknown): never => value as never;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describeIfLive('googlecloud live', () => {
	jest.setTimeout(600_000);
	const corsair = createCorsair({
		plugins: [
			googlecloud({
				key: key ?? '',
				quotaProject: project,
				permissions: { mode: 'open' },
			}),
		],
	});
	const api = corsair.googlecloud.api;
	const projectName = `projects/${project}`;
	let billed = false;
	/** The service account the IAM test makes; Pub/Sub grants it a role too. */
	let saEmail = '';
	const cleanups: Array<[string, () => Promise<unknown>]> = [];
	const later = (what: string, fn: () => Promise<unknown>) =>
		cleanups.unshift([what, fn]);
	/** Deletes it now, so a delete Google refuses fails the test. */
	const removeNow = async (what: string) => {
		const at = cleanups.findIndex(([name]) => name === what);
		const [cleanup] = cleanups.splice(at, 1);
		if (!cleanup) throw new Error(`nothing to clean up: ${what}`);
		try {
			await settle(cleanup[1]);
		} catch (error) {
			cleanups.unshift(cleanup);
			throw error;
		}
	};

	/** Turns the APIs on and waits for the operation (new projects have most off). */
	async function enable(...services: string[]) {
		const op = await api.serviceUsage.services.batchEnable({
			parent: projectName,
			serviceIds: services,
		});
		for (let i = 0; i < 30 && op.name && !op.done; i++) {
			await sleep(4000);
			const read = await api.serviceUsage.operations.get({ name: op.name });
			if (read.done) break;
		}
		// Enabling is eventually consistent for a minute or so.
		await sleep(15_000);
	}

	/**
	 * Retries a call that fails while a just-enabled API or a new resource
	 * settles; a new service account key can be refused (invalid_grant) for
	 * up to a minute.
	 */
	async function settle<T>(fn: () => Promise<T>, tries = 8): Promise<T> {
		for (let i = 1; ; i++) {
			try {
				return await fn();
			} catch (error) {
				const message = error instanceof Error ? error.message : '';
				if (
					i >= tries ||
					!/has not been used|is disabled|NOT_FOUND|does not exist|not found|PERMISSION_DENIED|invalid_grant|403|404|409/.test(
						message,
					)
				) {
					throw error;
				}
				await sleep(5000 * i);
			}
		}
	}

	afterAll(async () => {
		for (const [what, fn] of cleanups) {
			await settle(fn, 4).catch((error: unknown) =>
				console.warn(
					`cleanup ${what}: ${error instanceof Error ? error.message : error}`,
				),
			);
		}
	});

	it('turns on the APIs it needs, then reads the project, its IAM policy, billing and the API list', async () => {
		// A new project has Resource Manager, IAM, Pub/Sub and Cloud Billing off
		// (the billing read goes through the quota project, so its API must be on).
		await enable(
			'cloudresourcemanager.googleapis.com',
			'iam.googleapis.com',
			'iamcredentials.googleapis.com',
			'pubsub.googleapis.com',
			'cloudbilling.googleapis.com',
		);
		const got = await api.resourceManager.projects.get({ name: projectName });
		expect(got.projectId).toBe(project);
		const policy = await api.resourceManager.projects.getIamPolicy({
			resource: projectName,
		});
		// The caller's own role can be inherited from a folder or organization,
		// which a project policy doesn't list: check the policy's shape and
		// what the caller may do, not a project-level Owner binding.
		expect(Array.isArray(policy.bindings)).toBe(true);
		expect(policy.etag).toBeTruthy();
		const needed = [
			'resourcemanager.projects.get',
			'resourcemanager.projects.setIamPolicy',
			'iam.serviceAccounts.create',
			'pubsub.topics.create',
		];
		const perms = await api.resourceManager.projects.testIamPermissions({
			resource: projectName,
			permissions: needed,
		});
		expect([...(perms.permissions ?? [])].sort()).toEqual([...needed].sort());
		const billing = await api.billing.projects.getBillingInfo({
			name: projectName,
		});
		billed = billing.billingEnabled === true;
		if (!billed) {
			console.warn(
				'Google Cloud live: no billing account on the project; Storage buckets, Secret Manager, Scheduler, Run and Compute are skipped',
			);
		}
		const services = await api.serviceUsage.services.list({
			parent: projectName,
			filter: 'state:ENABLED',
			pageSize: 200,
		});
		expect(
			services.services?.some(
				(s) => s.config?.name === 'logging.googleapis.com',
			),
		).toBe(true);
		const role = await api.iam.roles.get({ name: 'roles/pubsub.publisher' });
		expect(role.includedPermissions).toContain('pubsub.topics.publish');
	});

	it('creates a service account, tries a key, grants it a project role and impersonates it', async () => {
		const accountId = `corsair-live-${STAMP}`.slice(0, 30);
		const sa = await settle(() =>
			api.iam.serviceAccounts.create({
				name: projectName,
				accountId,
				serviceAccount: { displayName: 'Corsair live run' },
			}),
		);
		const email = sa.email ?? '';
		later('service account', () =>
			api.iam.serviceAccounts.delete({
				name: `${projectName}/serviceAccounts/${email}`,
			}),
		);
		const saName = `${projectName}/serviceAccounts/${email}`;
		saEmail = email;
		// Key creation: many orgs turn it off (iam.disableServiceAccountKeyCreation,
		// on by default for orgs made since 2024); Google then says so with a 400.
		// A new service account can take a few seconds to be found (404).
		const keyOut = await settle(() =>
			api.iam.serviceAccounts.keys.create({ name: saName }),
		).catch((error: unknown) => error);
		if (keyOut instanceof Error) {
			expect(keyOut.message).toMatch(/Key creation is not allowed/);
			console.warn(
				'Google Cloud live: the org forbids service account keys; the key sign-in path is covered by the unit tests',
			);
		} else {
			const minted = keyOut as {
				name?: string | null;
				privateKeyData?: string | null;
			};
			later('key', () =>
				api.iam.serviceAccounts.keys.delete({ name: minted.name ?? '' }),
			);
			const keyJson = Buffer.from(
				minted.privateKeyData ?? '',
				'base64',
			).toString('utf8');
			const asSa = createCorsair({
				plugins: [googlecloud({ key: keyJson, permissions: { mode: 'open' } })],
			}).googlecloud.api;
			// A new key can take a few seconds to work; a bad key is refused at
			// oauth2.googleapis.com before any API call.
			const read = await settle(() =>
				asSa.iam.serviceAccounts.get({ name: saName }),
			).catch((error: unknown) => error);
			if (read instanceof Error) expect(read.message).toMatch(/403/);
		}

		// Project IAM: read, add a binding with the etag, then take it out again.
		const member = `serviceAccount:${email}`;
		const role = 'roles/viewer';
		const policy = await api.resourceManager.projects.getIamPolicy({
			resource: projectName,
		});
		await settle(() =>
			api.resourceManager.projects.setIamPolicy({
				resource: projectName,
				policy: asInput({
					...policy,
					bindings: [...(policy.bindings ?? []), { role, members: [member] }],
				}),
			}),
		);
		const removeBinding = async () => {
			const now = await api.resourceManager.projects.getIamPolicy({
				resource: projectName,
			});
			await api.resourceManager.projects.setIamPolicy({
				resource: projectName,
				policy: asInput({
					...now,
					bindings: (now.bindings ?? [])
						.map((b) => ({
							...b,
							members: (b.members ?? []).filter((m) => m !== member),
						}))
						.filter((b) => b.members.length > 0),
				}),
			});
		};
		later('project binding', removeBinding);
		const granted = await api.resourceManager.projects.getIamPolicy({
			resource: projectName,
		});
		expect(granted.bindings?.find((b) => b.role === role)?.members).toContain(
			member,
		);

		// Impersonation (with a person's token): let the caller mint tokens for
		// the service account, mint one with iamCredentials, and read the project
		// as the service account with it.
		if (token && !serviceAccount) {
			const info = (await (
				await fetch(
					`https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(token)}`,
				)
			).json()) as { email?: string };
			const saPolicy = await api.iam.serviceAccounts.getIamPolicy({
				resource: saName,
			});
			await api.iam.serviceAccounts.setIamPolicy({
				resource: saName,
				policy: asInput({
					...saPolicy,
					bindings: [
						...(saPolicy.bindings ?? []),
						{
							role: 'roles/iam.serviceAccountTokenCreator',
							members: [`user:${info.email}`],
						},
					],
				}),
			});
			const minted = await settle(
				() =>
					api.iamCredentials.serviceAccounts.generateAccessToken({
						name: `projects/-/serviceAccounts/${email}`,
						scope: ['https://www.googleapis.com/auth/cloud-platform'],
						lifetime: '300s',
					}),
				10,
			);
			expect(minted.accessToken).toMatch(/^ya29\./);
			const asSa = createCorsair({
				plugins: [
					googlecloud({
						key: minted.accessToken ?? '',
						permissions: { mode: 'open' },
					}),
				],
			}).googlecloud.api;
			const seen = await settle(
				() => asSa.resourceManager.projects.get({ name: projectName }),
				10,
			);
			expect(seen.projectId).toBe(project);
		}
		await removeBinding();
		cleanups.shift();
	});

	it('runs a topic, a subscription, a publisher grant and a message round trip', async () => {
		const topic = `${projectName}/topics/corsair-live-${STAMP}`;
		const sub = `${projectName}/subscriptions/corsair-live-${STAMP}`;
		await settle(() => api.pubsub.topics.create({ name: topic }));
		later('topic', () => api.pubsub.topics.delete({ topic }));
		await api.pubsub.subscriptions.create({
			name: sub,
			topic,
			ackDeadlineSeconds: 20,
		});
		later('subscription', () =>
			api.pubsub.subscriptions.delete({ subscription: sub }),
		);
		const listed = await api.pubsub.topics.subscriptions.list({ topic });
		expect(listed.subscriptions).toContain(sub);

		// Who may publish (Gmail push needs gmail-api-push@system.gserviceaccount.com
		// here; an org that limits members to its own domain refuses that one, so
		// the run grants the service account it made).
		const before = await api.pubsub.topics.getIamPolicy({ resource: topic });
		await settle(() =>
			api.pubsub.topics.setIamPolicy({
				resource: topic,
				policy: asInput({
					etag: before.etag,
					bindings: [
						...(before.bindings ?? []),
						{
							role: 'roles/pubsub.publisher',
							members: [`serviceAccount:${saEmail}`],
						},
					],
				}),
			}),
		);
		const after = await api.pubsub.topics.getIamPolicy({ resource: topic });
		expect(
			after.bindings?.find((b) => b.role === 'roles/pubsub.publisher')?.members,
		).toContain(`serviceAccount:${saEmail}`);

		const data = Buffer.from(JSON.stringify({ order: STAMP })).toString(
			'base64',
		);
		const sent = await api.pubsub.topics.publish({
			topic,
			messages: [{ data, attributes: { source: 'corsair' } }],
		});
		expect(sent.messageIds).toHaveLength(1);
		let received: Array<{
			ackId?: string | null;
			message?: { data?: string | null } | null;
		}> = [];
		for (let i = 0; i < 10 && received.length === 0; i++) {
			const pulled = await api.pubsub.subscriptions.pull({
				subscription: sub,
				maxMessages: 5,
			});
			received = pulled.receivedMessages ?? [];
			if (received.length === 0) await sleep(2000);
		}
		expect(received[0]?.message?.data).toBe(data);
		await api.pubsub.subscriptions.acknowledge({
			subscription: sub,
			ackIds: received.map((m) => m.ackId ?? ''),
		});
		// Push config, the way the Gmail push subscription is set up.
		await api.pubsub.subscriptions.modifyPushConfig({
			subscription: sub,
			pushConfig: { pushEndpoint: 'https://example.com/corsair-live-push' },
		});
		const read = await api.pubsub.subscriptions.get({ subscription: sub });
		expect(read.pushConfig?.pushEndpoint).toBe(
			'https://example.com/corsair-live-push',
		);
	});

	it('writes a log entry and reads it back, and lists metric descriptors', async () => {
		// A log name per run: the cleanup deletes the whole log.
		const logName = `${projectName}/logs/corsair-live-${STAMP}`;
		const since = new Date(Date.now() - 600_000).toISOString();
		await api.logging.entries.write({
			entries: [
				{
					logName,
					resource: { type: 'global', labels: { project_id: project ?? '' } },
					severity: 'WARNING',
					jsonPayload: { run: STAMP, message: 'Corsair live run' },
				},
			],
		});
		// Registered before the reads below, so a failing one still cleans up.
		later('log', () => api.logging.logs.delete({ logName }));
		let found = false;
		for (let i = 0; i < 12 && !found; i++) {
			await sleep(5000);
			const listed = await api.logging.entries.list({
				resourceNames: [projectName],
				filter: `timestamp>="${since}" AND logName="${logName}" AND jsonPayload.run="${STAMP}"`,
				orderBy: 'timestamp desc',
				pageSize: 5,
			});
			found = (listed.entries ?? []).length > 0;
		}
		expect(found).toBe(true);
		const descriptors = await api.monitoring.metricDescriptors.list({
			name: projectName,
			filter: 'metric.type = starts_with("logging.googleapis.com/")',
			pageSize: 5,
		});
		expect((descriptors.metricDescriptors ?? []).length).toBeGreaterThan(0);
	});

	it('addresses a log, a metric and tags by names with slashes', async () => {
		const logName = `${projectName}/logs/corsair%2Flive-${STAMP}`;
		await api.logging.entries.write({
			logName,
			resource: { type: 'global' },
			entries: [{ textPayload: 'slash' }],
		});
		let deleted = false;
		for (let n = 0; n < 10 && !deleted; n++) {
			await sleep(3000);
			deleted = await api.logging.logs
				.delete({ logName })
				.then(() => true)
				.catch((error) => {
					if (error.status === 404) return false;
					throw error;
				});
		}
		expect(deleted).toBe(true);
		const type = 'compute.googleapis.com/instance/cpu/utilization';
		const metric = await api.monitoring.metricDescriptors.get({
			name: `${projectName}/metricDescriptors/${type}`,
		});
		expect(metric.type).toBe(type);
		const number = (
			await api.resourceManager.projects.get({ name: projectName })
		).name?.split('/')[1];
		const resource = encodeURIComponent(
			`//cloudresourcemanager.googleapis.com/projects/${number}`,
		);
		const tags =
			await api.resourceManager.locations.effectiveTagBindingCollections.get({
				name: `locations/global/effectiveTagBindingCollections/${resource}`,
			});
		expect(tags.fullResourceName).toContain(`projects/${number}`);
	});

	it('downloads a public Cloud Storage object, and refuses one over the limit', async () => {
		// Google's own public buckets; a quota project would need billing.
		const storage = createCorsair({
			plugins: [googlecloud({ key: key ?? '', permissions: { mode: 'open' } })],
		}).googlecloud.api.storage;
		const listed = await storage.objects.list({
			bucket: 'cloud-samples-data',
			prefix: 'adc/',
		});
		const object = listed.items?.find((item) => Number(item.size) > 0);
		const file = await storage.objects.download({
			bucket: 'cloud-samples-data',
			object: object?.name ?? '',
		});
		expect(file.byteLength).toBe(Number(object?.size));
		// 124 MB.
		await expect(
			storage.objects.download({
				bucket: 'chromium-browser-snapshots',
				object: 'Android/1000000/chrome-android.zip',
			}),
		).rejects.toThrow(/larger than the 100 MB download limit/);
		await expect(
			storage.objects.download({
				bucket: 'cloud-samples-data',
				object: `adc/missing-${STAMP}`,
			}),
		).rejects.toMatchObject({ status: 404 });
	});

	it('uploads, lists, downloads and deletes a Cloud Storage object (needs billing)', async () => {
		if (!billed) return;
		const bucket = `corsair-live-${project}-${STAMP}`.slice(0, 63);
		await api.storage.buckets.insert({
			project: project ?? '',
			name: bucket,
			location: 'US-CENTRAL1',
		});
		later('bucket', () => api.storage.buckets.delete({ bucket }));
		const text = `hello from corsair ${STAMP}`;
		await api.storage.objects.insert({
			bucket,
			name: 'live/hello.txt',
			file: {
				base64: Buffer.from(text).toString('base64'),
				contentType: 'text/plain',
			},
		});
		later('object', () =>
			api.storage.objects.delete({ bucket, object: 'live/hello.txt' }),
		);
		const listed = await api.storage.objects.list({ bucket, prefix: 'live/' });
		expect(listed.items?.map((o) => o.name)).toEqual(['live/hello.txt']);
		const file = await api.storage.objects.download({
			bucket,
			object: 'live/hello.txt',
		});
		expect(file.byteLength).toBe(text.length);
		await api.storage.objects.delete({ bucket, object: 'live/hello.txt' });
		await api.storage.buckets.delete({ bucket });
		cleanups.splice(0, 2);
	});

	it('stores a secret, reads the latest version and destroys it (needs billing)', async () => {
		if (!billed) return;
		await enable('secretmanager.googleapis.com');
		const secret = `${projectName}/secrets/corsair-live-${STAMP}`;
		await settle(() =>
			api.secretManager.secrets.create({
				parent: projectName,
				secretId: `corsair-live-${STAMP}`,
				replication: { automatic: {} },
			}),
		);
		later('secret', () => api.secretManager.secrets.delete({ name: secret }));
		const payload = Buffer.from(`sk_test_${STAMP}`).toString('base64');
		const version = await api.secretManager.secrets.addVersion({
			parent: secret,
			payload: { data: payload },
		});
		const read = await api.secretManager.secrets.versions.access({
			name: `${secret}/versions/latest`,
		});
		expect(read.payload?.data).toBe(payload);
		await api.secretManager.secrets.versions.destroy({
			name: version.name ?? '',
		});
		await removeNow('secret');
	});

	it('keeps a regional secret at its regional endpoint (needs billing)', async () => {
		if (!billed) return;
		const parent = `${projectName}/locations/us-central1`;
		const secret = `${parent}/secrets/corsair-live-${STAMP}`;
		await settle(() =>
			api.secretManager.locations.secrets.create({
				parent,
				secretId: `corsair-live-${STAMP}`,
			}),
		);
		later('regional secret', () =>
			api.secretManager.locations.secrets.delete({ name: secret }),
		);
		const payload = Buffer.from(`regional ${STAMP}`).toString('base64');
		await api.secretManager.locations.secrets.addVersion({
			parent: secret,
			payload: { data: payload },
		});
		const read = await api.secretManager.locations.secrets.versions.access({
			name: `${secret}/versions/latest`,
		});
		expect(read.payload?.data).toBe(payload);
		await removeNow('regional secret');
	});

	it('uploads a generic artifact with its metadata and downloads the same bytes (needs billing)', async () => {
		if (!billed) return;
		await enable('artifactregistry.googleapis.com');
		const parent = `${projectName}/locations/us-central1`;
		const repositoryId = `corsair-live-${STAMP}`;
		const repository = `${parent}/repositories/${repositoryId}`;
		let op = await settle(() =>
			api.artifactRegistry.locations.repositories.create({
				parent,
				repositoryId,
				format: 'GENERIC',
			}),
		);
		later('artifact repository', () =>
			api.artifactRegistry.locations.repositories.delete({ name: repository }),
		);
		for (let i = 0; i < 30 && !op.done; i++) {
			await sleep(4000);
			op = await api.artifactRegistry.locations.operations.get({
				name: op.name ?? '',
			});
		}
		const text = `artifact ${STAMP}`;
		await settle(() =>
			api.artifactRegistry.locations.repositories.genericArtifacts.upload({
				parent: repository,
				packageId: 'hello',
				versionId: '1.0.0',
				filename: 'hello.txt',
				file: {
					base64: Buffer.from(text).toString('base64'),
					contentType: 'text/plain',
				},
			}),
		);
		const name = `${repository}/files/hello:1.0.0:hello.txt`;
		const file = await settle(() =>
			api.artifactRegistry.locations.repositories.files.download({ name }),
		);
		expect(file.byteLength).toBe(text.length);
		await removeNow('artifact repository');
	});

	it('creates, pauses and deletes a Cloud Scheduler job (needs billing)', async () => {
		if (!billed) return;
		await enable('cloudscheduler.googleapis.com');
		const parent = `${projectName}/locations/us-central1`;
		const name = `${parent}/jobs/corsair-live-${STAMP}`;
		await settle(() =>
			api.scheduler.locations.jobs.create({
				parent,
				name,
				schedule: '0 3 1 1 *',
				timeZone: 'Etc/UTC',
				httpTarget: {
					uri: 'https://example.com/corsair-live',
					httpMethod: 'POST',
				},
			}),
		);
		later('scheduler job', () => api.scheduler.locations.jobs.delete({ name }));
		const paused = await api.scheduler.locations.jobs.pause({ name });
		expect(paused.state).toBe('PAUSED');
		// Google answers 409 to a delete sent while the pause settles.
		await removeNow('scheduler job');
	});

	it('deploys a Cloud Run service from a public image, reads its revision, then deletes it (needs billing)', async () => {
		if (!billed) return;
		await enable('run.googleapis.com');
		const parent = `${projectName}/locations/us-central1`;
		const serviceId = `corsair-live-${STAMP}`;
		const name = `${parent}/services/${serviceId}`;
		let op = await settle(() =>
			api.run.locations.services.create({
				parent,
				serviceId,
				template: {
					containers: [{ image: 'us-docker.pkg.dev/cloudrun/container/hello' }],
				},
			}),
		);
		later('run service', () => api.run.locations.services.delete({ name }));
		for (let i = 0; i < 60 && !op.done; i++) {
			await sleep(5000);
			op = await api.run.locations.operations.get({ name: op.name ?? '' });
		}
		expect(op.done).toBe(true);
		const service = await api.run.locations.services.get({ name });
		expect(service.uri).toMatch(/^https:\/\//);
		const revisions = await api.run.locations.services.revisions.list({
			parent: name,
		});
		expect((revisions.revisions ?? []).length).toBeGreaterThan(0);
		await removeNow('run service');
	});

	it('lists zones and machine types on Compute Engine (needs billing)', async () => {
		if (!billed) return;
		await enable('compute.googleapis.com');
		const zones = await settle(() =>
			api.compute.zones.list({ project: project ?? '', maxResults: 5 }),
		);
		expect((zones.items ?? []).length).toBeGreaterThan(0);
		const types = await api.compute.machineTypes.list({
			project: project ?? '',
			zone: 'us-central1-a',
			filter: 'name = "e2-micro"',
		});
		expect(types.items?.[0]?.name).toBe('e2-micro');
	});
});
