// Kubernetes objects vary by resource and API version.
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const text = z.string(),
	id = text.min(1),
	flag = z.boolean();
const metadata = z.looseObject({
	name: text,
	namespace: text.nullish(),
	uid: text.nullish(),
	creationTimestamp: text.nullish(),
});
const health = z.looseObject({ status: text.nullish() });
const resource = z.looseObject({
	name: text.nullish(),
	kind: text.nullish(),
	namespace: text.nullish(),
	group: text.nullish(),
	version: text.nullish(),
	health: health.nullish(),
	status: text.nullish(),
});
const app = z.looseObject({
	metadata,
	spec: z
		.looseObject({
			project: text.nullish(),
			destination: z
				.looseObject({
					name: text.nullish(),
					namespace: text.nullish(),
					server: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: z
		.looseObject({
			health: health.nullish(),
			sync: z
				.looseObject({ status: text.nullish(), revision: text.nullish() })
				.nullish(),
			resources: z.array(resource).nullish(),
			history: z
				.array(
					z.looseObject({
						id: z.union([text, z.number()]).nullish(),
						revision: text.nullish(),
						deployedAt: text.nullish(),
					}),
				)
				.nullish(),
			operationState: z
				.looseObject({
					phase: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const project = z.looseObject({
	metadata,
	spec: z
		.looseObject({
			destinations: z
				.array(
					z.looseObject({ name: text.nullish(), namespace: text.nullish() }),
				)
				.nullish(),
		})
		.nullish(),
});
const account = z.looseObject({
	name: text,
	enabled: flag.nullish(),
	capabilities: z.array(text).nullish(),
});
const items = <T extends z.ZodType>(entry: T) =>
	z.looseObject({ items: z.array(entry).nullish() });
const tree = z.looseObject({
	nodes: z.array(resource).nullish(),
	orphanedNodes: z.array(resource).nullish(),
});
const events = items(
	z.looseObject({
		reason: text.nullish(),
		type: text.nullish(),
		count: z.number().nullish(),
		lastTimestamp: text.nullish(),
	}),
);

const numeric = z.union([z.number(), z.string()]);

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestv1alpha1Application = z.looseObject({
	metadata: jsonObject.optional(),
	operation: jsonObject.optional(),
	spec: jsonObject.optional(),
	status: jsonObject.optional(),
});
const responsev1alpha1Application = z.looseObject({
	metadata: jsonObject.nullish(),
	operation: jsonObject.nullish(),
	spec: jsonObject.nullish(),
	status: jsonObject.nullish(),
});
const requestapplicationApplicationManifestQueryWithFilesWrapper =
	z.looseObject({ chunk: jsonObject.optional(), query: jsonObject.optional() });
const responserepositoryManifestResponse = z.looseObject({
	commands: z.array(z.string()).nullish(),
	manifests: z.array(z.string()).nullish(),
	namespace: z.string().nullish(),
	revision: z.string().nullish(),
	server: z.string().nullish(),
	sourceIntegrityResult: jsonObject.nullish(),
	sourceType: z.string().nullish(),
	verifyResult: z.string().nullish(),
});
const requestapplicationApplicationPatchRequest = z.looseObject({
	appNamespace: z.string().optional(),
	name: z.string().optional(),
	patch: z.string().optional(),
	patchType: z.string().optional(),
	project: z.string().optional(),
});
const responseapplicationLinksResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responseapplicationApplicationResourceResponse = z.looseObject({
	manifest: z.string().nullish(),
});
const responseapplicationResourceActionsListResponse = z.looseObject({
	actions: z.array(jsonObject).nullish(),
});
const requestapplicationResourceActionRunRequestV2 = z.looseObject({
	action: z.string().optional(),
	appNamespace: z.string().optional(),
	group: z.string().optional(),
	kind: z.string().optional(),
	name: z.string().optional(),
	namespace: z.string().optional(),
	project: z.string().optional(),
	resourceActionParameters: z.array(jsonObject).optional(),
	resourceName: z.string().optional(),
	version: z.string().optional(),
});
const responsev1alpha1ChartDetails = z.looseObject({
	description: z.string().nullish(),
	home: z.string().nullish(),
	maintainers: z.array(z.string()).nullish(),
});
const responsev1alpha1RevisionMetadata = z.looseObject({
	author: z.string().nullish(),
	date: z.string().nullish(),
	message: z.string().nullish(),
	references: z.array(jsonObject).nullish(),
	signatureInfo: z.string().nullish(),
	sourceIntegrityResult: jsonObject.nullish(),
	tags: z.array(z.string()).nullish(),
});
const responsev1alpha1OCIMetadata = z.looseObject({
	authors: z.string().nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	docsUrl: z.string().nullish(),
	imageUrl: z.string().nullish(),
	sourceUrl: z.string().nullish(),
	version: z.string().nullish(),
});
const requestv1alpha1ApplicationSpec = z.looseObject({
	destination: jsonObject.optional(),
	ignoreDifferences: z.array(jsonObject).optional(),
	info: z.array(jsonObject).optional(),
	project: z.string().optional(),
	revisionHistoryLimit: z.number().int().optional(),
	source: jsonObject.optional(),
	sourceHydrator: jsonObject.optional(),
	sources: z.array(jsonObject).optional(),
	syncPolicy: jsonObject.optional(),
});
const responsev1alpha1ApplicationSpec = z.looseObject({
	destination: jsonObject.nullish(),
	ignoreDifferences: z.array(jsonObject).nullish(),
	info: z.array(jsonObject).nullish(),
	project: z.string().nullish(),
	revisionHistoryLimit: numeric.nullish(),
	source: jsonObject.nullish(),
	sourceHydrator: jsonObject.nullish(),
	sources: z.array(jsonObject).nullish(),
	syncPolicy: jsonObject.nullish(),
});
const responseapplicationApplicationSyncWindowsResponse = z.looseObject({
	activeWindows: z.array(jsonObject).nullish(),
	assignedWindows: z.array(jsonObject).nullish(),
	canSync: z.boolean().nullish(),
});
const requestv1alpha1ApplicationSet = z.looseObject({
	metadata: jsonObject.optional(),
	spec: jsonObject.optional(),
	status: jsonObject.optional(),
});
const responsev1alpha1ApplicationSet = z.looseObject({
	metadata: jsonObject.nullish(),
	spec: jsonObject.nullish(),
	status: jsonObject.nullish(),
});
const requestapplicationsetApplicationSetGenerateRequest = z.looseObject({
	applicationSet: jsonObject.optional(),
});
const responseapplicationsetApplicationSetGenerateResponse = z.looseObject({
	applications: z.array(jsonObject).nullish(),
});
const responseapplicationsetApplicationSetResponse = z.looseObject({
	applicationset: jsonObject.nullish(),
	project: z.string().nullish(),
});
const responsev1alpha1RepositoryCertificateList = z.looseObject({
	items: z.array(jsonObject).nullish(),
	metadata: jsonObject.nullish(),
});
const requestv1alpha1RepositoryCertificateList = z.looseObject({
	items: z.array(jsonObject).optional(),
	metadata: jsonObject.optional(),
});
const requestv1alpha1Cluster = z.looseObject({
	annotations: jsonObject.optional(),
	clusterResources: z.boolean().optional(),
	config: jsonObject.optional(),
	configHash: z.string().optional(),
	connectionState: jsonObject.optional(),
	info: jsonObject.optional(),
	labels: jsonObject.optional(),
	name: z.string().optional(),
	namespaces: z.array(z.string()).optional(),
	project: z.string().optional(),
	refreshRequestedAt: z.string().optional(),
	server: z.string().optional(),
	serverVersion: z.string().optional(),
	shard: z.number().int().optional(),
});
const responsev1alpha1Cluster = z.looseObject({
	clusterResources: z.boolean().nullish(),
	configHash: z.string().nullish(),
	info: jsonObject.nullish(),
	labels: jsonObject.nullish(),
	name: z.string().nullish(),
	namespaces: z.array(z.string()).nullish(),
	project: z.string().nullish(),
	refreshRequestedAt: z.string().nullish(),
	server: z.string().nullish(),
	serverVersion: z.string().nullish(),
	shard: numeric.nullish(),
});
const responsev1alpha1GnuPGPublicKeyList = z.looseObject({
	items: z.array(jsonObject).nullish(),
	metadata: jsonObject.nullish(),
});
const requestv1alpha1GnuPGPublicKey = z.looseObject({
	fingerprint: z.string().optional(),
	keyData: z.string().optional(),
	keyID: z.string().optional(),
	owner: z.string().optional(),
	subType: z.string().optional(),
	trust: z.string().optional(),
});
const responsegpgkeyGnuPGPublicKeyCreateResponse = z.looseObject({
	created: jsonObject.nullish(),
	skipped: z.array(z.string()).nullish(),
});
const responsev1alpha1GnuPGPublicKey = z.looseObject({
	fingerprint: z.string().nullish(),
	keyData: z.string().nullish(),
	keyID: z.union([z.string().min(1), z.number().int()]).nullish(),
	owner: z.string().nullish(),
	subType: z.string().nullish(),
	trust: z.string().nullish(),
});
const responsenotificationServiceList = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responsenotificationTemplateList = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responsenotificationTriggerList = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const requestprojectProjectCreateRequest = z.looseObject({
	project: jsonObject.optional(),
});
const responsev1alpha1AppProject = z.looseObject({
	metadata: jsonObject.nullish(),
	spec: jsonObject.nullish(),
	status: jsonObject.nullish(),
});
const responseprojectDetailedProjectsResponse = z.looseObject({
	clusters: z.array(jsonObject).nullish(),
	globalProjects: z.array(jsonObject).nullish(),
	project: jsonObject.nullish(),
	repositories: z.array(jsonObject).nullish(),
});
const responseprojectGlobalProjectsResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responseprojectSyncWindowsResponse = z.looseObject({
	windows: z.array(jsonObject).nullish(),
});
const requestprojectProjectUpdateRequest = z.looseObject({
	project: jsonObject.optional(),
});
const responsev1alpha1RepositoryList = z.looseObject({
	items: z.array(jsonObject).nullish(),
	metadata: jsonObject.nullish(),
});
const requestv1alpha1Repository = z.looseObject({
	azureActiveDirectoryEndpoint: z.string().optional(),
	azureServicePrincipalClientId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	azureServicePrincipalClientSecret: z.string().optional(),
	azureServicePrincipalTenantId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	bearerToken: z.string().optional(),
	connectionState: jsonObject.optional(),
	depth: z.number().int().optional(),
	enableLfs: z.boolean().optional(),
	enableOCI: z.boolean().optional(),
	forceHttpBasicAuth: z.boolean().optional(),
	gcpServiceAccountKey: z.string().optional(),
	githubAppEnterpriseBaseUrl: z.string().optional(),
	githubAppID: z.union([z.string().min(1), z.number().int()]).optional(),
	githubAppInstallationID: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	githubAppPrivateKey: z.string().optional(),
	inheritedCreds: z.boolean().optional(),
	insecure: z.boolean().optional(),
	insecureIgnoreHostKey: z.boolean().optional(),
	insecureOCIForceHttp: z.boolean().optional(),
	name: z.string().optional(),
	noProxy: z.string().optional(),
	password: z.string().optional(),
	project: z.string().optional(),
	proxy: z.string().optional(),
	repo: z.string().optional(),
	sshPrivateKey: z.string().optional(),
	tlsClientCertData: z.string().optional(),
	tlsClientCertKey: z.string().optional(),
	type: z.string().optional(),
	useAzureWorkloadIdentity: z.boolean().optional(),
	username: z.string().optional(),
	webhookManifestCacheWarmDisabled: z.boolean().optional(),
});
const responsev1alpha1Repository = z.looseObject({
	azureActiveDirectoryEndpoint: z.string().nullish(),
	azureServicePrincipalClientId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	azureServicePrincipalTenantId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	depth: numeric.nullish(),
	enableLfs: z.boolean().nullish(),
	enableOCI: z.boolean().nullish(),
	forceHttpBasicAuth: z.boolean().nullish(),
	gcpServiceAccountKey: z.string().nullish(),
	githubAppEnterpriseBaseUrl: z.string().nullish(),
	githubAppID: numeric.nullish(),
	githubAppInstallationID: numeric.nullish(),
	inheritedCreds: z.boolean().nullish(),
	insecure: z.boolean().nullish(),
	insecureIgnoreHostKey: z.boolean().nullish(),
	insecureOCIForceHttp: z.boolean().nullish(),
	name: z.string().nullish(),
	noProxy: z.string().nullish(),
	project: z.string().nullish(),
	proxy: z.string().nullish(),
	repo: z.string().nullish(),
	type: z.string().nullish(),
	useAzureWorkloadIdentity: z.boolean().nullish(),
	username: z.string().nullish(),
	webhookManifestCacheWarmDisabled: z.boolean().nullish(),
});
const responserepositoryRepoAppsResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responserepositoryHelmChartsResponse = z.looseObject({
	items: z.array(jsonObject).nullish(),
});
const responserepositoryRefs = z.looseObject({
	branches: z.array(z.string()).nullish(),
	tags: z.array(z.string()).nullish(),
});
const requestrepositoryRepoAppDetailsQuery = z.looseObject({
	appName: z.string().optional(),
	appProject: z.string().optional(),
	source: jsonObject.optional(),
	sourceIndex: z.number().int().optional(),
	versionId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responserepositoryRepoAppDetailsResponse = z.looseObject({
	directory: jsonObject.nullish(),
	helm: jsonObject.nullish(),
	kustomize: jsonObject.nullish(),
	plugin: jsonObject.nullish(),
	type: z.string().nullish(),
});
const responseclusterSettings = z.looseObject({
	additionalUrls: z.array(z.string()).nullish(),
	appLabelKey: z.string().nullish(),
	appsInAnyNamespaceEnabled: z.boolean().nullish(),
	configManagementPlugins: z.array(jsonObject).nullish(),
	controllerNamespace: z.string().nullish(),
	dexConfig: jsonObject.nullish(),
	execEnabled: z.boolean().nullish(),
	googleAnalytics: jsonObject.nullish(),
	help: jsonObject.nullish(),
	hydratorEnabled: z.boolean().nullish(),
	impersonationEnabled: z.boolean().nullish(),
	installationID: z.union([z.string().min(1), z.number().int()]).nullish(),
	kustomizeOptions: jsonObject.nullish(),
	kustomizeVersions: z.array(z.string()).nullish(),
	oidcConfig: jsonObject.nullish(),
	plugins: z.array(jsonObject).nullish(),
	resourceOverrides: jsonObject.nullish(),
	resourceViewEnabled: z.boolean().nullish(),
	statusBadgeEnabled: z.boolean().nullish(),
	statusBadgeRootUrl: z.string().nullish(),
	syncWithReplaceAllowed: z.boolean().nullish(),
	trackingMethod: z.string().nullish(),
	uiBannerContent: z.string().nullish(),
	uiBannerPermanent: z.boolean().nullish(),
	uiBannerPosition: z.string().nullish(),
	uiBannerURL: z.string().nullish(),
	uiCssURL: z.string().nullish(),
	uiLoginButtonText: z.string().nullish(),
	url: z.string().nullish(),
	userLoginsDisabled: z.boolean().nullish(),
});
const responseclusterSettingsPluginsResponse = z.looseObject({
	plugins: z.array(jsonObject).nullish(),
});
const responseversionVersionMessage = z.looseObject({
	BuildDate: z.string().nullish(),
	Compiler: z.string().nullish(),
	ExtraBuildInfo: z.string().nullish(),
	GitCommit: z.string().nullish(),
	GitTag: z.string().nullish(),
	GitTreeState: z.string().nullish(),
	GoVersion: z.string().nullish(),
	HelmVersion: z.string().nullish(),
	JsonnetVersion: z.string().nullish(),
	KubectlVersion: z.string().nullish(),
	KustomizeVersion: z.string().nullish(),
	Platform: z.string().nullish(),
	Version: z.string().nullish(),
});

const appSource = z.looseObject({
	repoURL: z.string().min(1),
	path: z.string().optional(),
	targetRevision: z.string().optional(),
	chart: z.string().optional(),
	helm: z.record(z.string(), z.json()).optional(),
	kustomize: z.record(z.string(), z.json()).optional(),
});
export const argocdEndpointInputSchemas = {
	'session.current': z.strictObject({}),
	'applications.list': z
		.strictObject({
			name: id.optional(),
			projects: z.array(id).optional(),
			selector: id.optional(),
			appNamespace: id.optional(),
			project: z.array(id).optional(),
			names: z.array(id).optional(),
		})
		.extend({
			refresh: z.enum(['normal', 'hard']).optional(),
			repo: z.string().optional(),
		}),
	'applications.get': z
		.strictObject({
			name: id,
			projects: z.array(id).optional(),
			selector: id.optional(),
			appNamespace: id.optional(),
			project: z.array(id).optional(),
			names: z.array(id).optional(),
		})
		.extend({ refresh: z.enum(['normal', 'hard']).optional() }),
	'applications.events': z.strictObject({
		name: id,
		resourceNamespace: id.optional(),
		resourceName: id.optional(),
		resourceUID: id.optional(),
		appNamespace: id.optional(),
		project: id.optional(),
	}),
	'applications.resources': z.strictObject({
		applicationName: id,
		namespace: id.optional(),
		name: id.optional(),
		version: id.optional(),
		group: id.optional(),
		kind: id.optional(),
		appNamespace: id.optional(),
		project: id.optional(),
	}),
	'projects.list': z.strictObject({ name: id.optional() }),
	'projects.get': z.strictObject({ name: id }),
	'projects.events': z.strictObject({ name: id }),
	'applicationSets.list': z.strictObject({
		projects: z.array(id).optional(),
		selector: id.optional(),
		appsetNamespace: id.optional(),
	}),
	'applicationSets.get': z.strictObject({
		name: id,
		appsetNamespace: id.optional(),
	}),
	'applicationSets.events': z.strictObject({
		name: id,
		appsetNamespace: id.optional(),
	}),
	'applicationSets.resources': z.strictObject({
		name: id,
		appsetNamespace: id.optional(),
	}),
	'accounts.list': z.strictObject({}),
	'accounts.get': z.strictObject({ name: id }),
	'clusters.list': z.strictObject({
		server: id.optional(),
		name: id.optional(),
		'id.type': id.optional(),
		'id.value': id.optional(),
	}),
	'accounts.canI': z.strictObject({
		resource: id,
		action: id,
		subresource: id,
	}),
	'applications.sync': z.strictObject({
		name: id,
		body: z.strictObject({
			appNamespace: id.optional(),
			project: text.optional(),
			resources: z
				.array(
					z.strictObject({
						group: text,
						kind: id,
						name: id,
						namespace: text.optional(),
					}),
				)
				.optional(),
			revisions: z.array(text).optional(),
			sourcePositions: z.array(z.number().int()).optional(),
			syncOptions: z.strictObject({ items: z.array(text) }).optional(),
			strategy: z
				.strictObject({
					apply: z.strictObject({ force: flag.optional() }).optional(),
					hook: z.strictObject({ force: flag.optional() }).optional(),
				})
				.optional(),
			manifests: z.array(text).optional(),
			infos: z.array(z.strictObject({ name: text, value: text })).optional(),
			retryStrategy: z
				.strictObject({
					limit: z.number().int().optional(),
					refresh: flag.optional(),
					backoff: z
						.strictObject({
							duration: text.optional(),
							factor: z.number().int().optional(),
							maxDuration: text.optional(),
						})
						.optional(),
				})
				.optional(),
			revision: text.optional(),
			prune: flag.optional(),
			dryRun: flag.optional(),
		}),
	}),
	'applications.rollback': z.strictObject({
		name: id,
		body: z.strictObject({
			project: id.optional(),
			appNamespace: id.optional(),
			id: z.union([z.string().min(1), z.number().int()]),
			prune: flag.optional(),
			dryRun: flag.optional(),
		}),
	}),
	'applications.create': z.strictObject({
		upsert: z.boolean().optional(),
		validate: z.boolean().optional(),
		body: z.looseObject({
			metadata: z.looseObject({
				name: z.string().min(1),
				namespace: z.string().optional(),
				labels: z.record(z.string(), z.string()).optional(),
				annotations: z.record(z.string(), z.string()).optional(),
			}),
			spec: z.looseObject({
				project: z.string().min(1),
				source: appSource.optional(),
				sources: z.array(appSource).optional(),
				destination: z.looseObject({
					server: z.string().optional(),
					name: z.string().optional(),
					namespace: z.string().optional(),
				}),
				syncPolicy: z
					.looseObject({
						automated: z
							.looseObject({
								prune: z.boolean().optional(),
								selfHeal: z.boolean().optional(),
							})
							.optional(),
						syncOptions: z.array(z.string()).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'applications.getManifestsWithFiles': z.strictObject({
		body: z.strictObject({ query: jsonObject, archive: FileInputSchema }),
	}),
	'applications.update': z.strictObject({
		'application.metadata.name': z.string().min(1),
		validate: z.boolean().optional(),
		project: z.string().optional(),
		body: requestv1alpha1Application,
	}),
	'applications.delete': z.strictObject({
		name: z.string().min(1),
		cascade: z.boolean().optional(),
		propagationPolicy: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.patch': z.strictObject({
		name: z.string().min(1),
		body: requestapplicationApplicationPatchRequest,
	}),
	'applications.listLinks': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.getLogs': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		podName: z.string().optional(),
		container: z.string().optional(),
		sinceSeconds: z.string().optional(),
		'sinceTime.seconds': z.string().optional(),
		'sinceTime.nanos': z.number().int().optional(),
		tailLines: z.string().optional(),
		untilTime: z.string().optional(),
		filter: z.string().optional(),
		kind: z.string().optional(),
		group: z.string().optional(),
		resourceName: z.string().optional(),
		previous: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		matchCase: z.boolean().optional(),
	}),
	'applications.getManifests': z.strictObject({
		name: z.string().min(1),
		revision: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourcePositions: z.array(z.string()).optional(),
		revisions: z.array(z.string()).optional(),
		noCache: z.boolean().optional(),
	}),
	'applications.terminateOperation': z.strictObject({
		name: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.getPodLogs': z.strictObject({
		name: z.string().min(1),
		podName: z.string().min(1),
		namespace: z.string().optional(),
		container: z.string().optional(),
		sinceSeconds: z.string().optional(),
		'sinceTime.seconds': z.string().optional(),
		'sinceTime.nanos': z.number().int().optional(),
		tailLines: z.string().optional(),
		untilTime: z.string().optional(),
		filter: z.string().optional(),
		kind: z.string().optional(),
		group: z.string().optional(),
		resourceName: z.string().optional(),
		previous: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		matchCase: z.boolean().optional(),
	}),
	'applications.patchResource': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		patchType: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		body: z.string(),
	}),
	'applications.deleteResource': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		force: z.boolean().optional(),
		orphan: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.listResourceActions': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.runResourceAction': z.strictObject({
		name: z.string().min(1),
		body: requestapplicationResourceActionRunRequestV2,
	}),
	'applications.listResourceLinks': z.strictObject({
		name: z.string().min(1),
		namespace: z.string().optional(),
		resourceName: z.string().optional(),
		version: z.string().optional(),
		group: z.string().optional(),
		kind: z.string().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applications.revisionChartDetails': z.strictObject({
		name: z.string().min(1),
		revision: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourceIndex: z.number().int().optional(),
		versionId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'applications.revisionMetadata': z.strictObject({
		name: z.string().min(1),
		revision: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourceIndex: z.number().int().optional(),
		versionId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'applications.getOciMetadata': z.strictObject({
		name: z.string().min(1),
		revision: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		sourceIndex: z.number().int().optional(),
		versionId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'applications.updateSpec': z.strictObject({
		name: z.string().min(1),
		validate: z.boolean().optional(),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
		body: requestv1alpha1ApplicationSpec,
	}),
	'applications.getSyncWindows': z.strictObject({
		name: z.string().min(1),
		appNamespace: z.string().optional(),
		project: z.string().optional(),
	}),
	'applicationSets.create': z.strictObject({
		upsert: z.boolean().optional(),
		dryRun: z.boolean().optional(),
		body: requestv1alpha1ApplicationSet,
	}),
	'applicationSets.generate': z.strictObject({
		body: requestapplicationsetApplicationSetGenerateRequest,
	}),
	'applicationSets.delete': z.strictObject({
		name: z.string().min(1),
		appsetNamespace: z.string().optional(),
	}),
	'certificates.list': z.strictObject({
		hostNamePattern: z.string().optional(),
		certType: z.string().optional(),
		certSubType: z.string().optional(),
	}),
	'certificates.create': z.strictObject({
		body: requestv1alpha1RepositoryCertificateList.refine(
			(value) => !Object.hasOwn(value, 'upsert'),
			{
				message:
					'Use certificates.delete followed by certificates.create to replace an existing record. Omit upsert on create.',
			},
		),
	}),
	'certificates.delete': z.strictObject({
		hostNamePattern: z.string().optional(),
		certType: z.string().optional(),
		certSubType: z.string().optional(),
	}),
	'clusters.create': z.strictObject({
		upsert: z.boolean().optional(),
		body: requestv1alpha1Cluster,
	}),
	'clusters.get': z.strictObject({
		'id.value': z.string().min(1),
		server: z.string().optional(),
		name: z.string().optional(),
		'id.type': z.string().optional(),
	}),
	'clusters.update': z.strictObject({
		'id.value': z.string().min(1),
		updatedFields: z.array(z.string()).optional(),
		'id.type': z.string().optional(),
		body: requestv1alpha1Cluster,
	}),
	'clusters.delete': z.strictObject({
		'id.value': z.string().min(1),
		server: z.string().optional(),
		name: z.string().optional(),
		'id.type': z.string().optional(),
	}),
	'clusters.invalidateCache': z.strictObject({ 'id.value': z.string().min(1) }),
	'clusters.rotateAuth': z.strictObject({ 'id.value': z.string().min(1) }),
	'gpgkeys.list': z.strictObject({ keyID: z.string().optional() }),
	'gpgkeys.create': z.strictObject({
		upsert: z.boolean().optional(),
		body: requestv1alpha1GnuPGPublicKey,
	}),
	'gpgkeys.delete': z.strictObject({ keyID: z.string().optional() }),
	'gpgkeys.get': z.strictObject({
		keyID: z.union([z.string().min(1), z.number().int()]),
	}),
	'notifications.listServices': z.strictObject({}),
	'notifications.listTemplates': z.strictObject({}),
	'notifications.listTriggers': z.strictObject({}),
	'projects.create': z.strictObject({
		body: requestprojectProjectCreateRequest.refine(
			(value) => !Object.hasOwn(value, 'upsert'),
			{
				message:
					'Use projects.update to replace an existing record. Omit upsert on create.',
			},
		),
	}),
	'projects.delete': z.strictObject({ name: z.string().min(1) }),
	'projects.getDetailedProject': z.strictObject({ name: z.string().min(1) }),
	'projects.getGlobalProjects': z.strictObject({ name: z.string().min(1) }),
	'projects.listLinks': z.strictObject({ name: z.string().min(1) }),
	'projects.getSyncWindowsState': z.strictObject({ name: z.string().min(1) }),
	'projects.update': z.strictObject({
		'project.metadata.name': z.string().min(1),
		body: requestprojectProjectUpdateRequest,
	}),
	'repositories.list': z.strictObject({
		repo: z.string().optional(),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.create': z.strictObject({
		credsOnly: z.boolean().optional(),
		body: requestv1alpha1Repository.refine(
			(value) => !Object.hasOwn(value, 'upsert'),
			{
				message:
					'Use repositories.update to replace an existing record. Omit upsert on create.',
			},
		),
	}),
	'repositories.update': z.strictObject({
		'repo.repo': z.string().min(1),
		body: requestv1alpha1Repository,
	}),
	'repositories.get': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.delete': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.listApps': z.strictObject({
		repo: z.string().min(1),
		revision: z.string().optional(),
		appName: z.string().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.getHelmCharts': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.listOciTags': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.listRefs': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'repositories.getAppDetails': z.strictObject({
		'source.repoURL': z.string().min(1),
		body: requestrepositoryRepoAppDetailsQuery,
	}),
	'settings.get': z.strictObject({}),
	'settings.getPlugins': z.strictObject({}),
	'writeRepositories.list': z.strictObject({
		repo: z.string().optional(),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'writeRepositories.create': z.strictObject({
		upsert: z.boolean().optional(),
		credsOnly: z.boolean().optional(),
		body: requestv1alpha1Repository,
	}),
	'writeRepositories.update': z.strictObject({
		'repo.repo': z.string().min(1),
		body: requestv1alpha1Repository,
	}),
	'writeRepositories.getWrite': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'writeRepositories.delete': z.strictObject({
		repo: z.string().min(1),
		forceRefresh: z.boolean().optional(),
		appProject: z.string().optional(),
	}),
	'server.version': z.strictObject({}),
};
export const argocdEndpointOutputSchemas = {
	'session.current': z.looseObject({
		loggedIn: z.literal(true),
		username: text.nullish(),
		groups: z.array(text).nullish(),
	}),
	'applications.list': items(app).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'applications.get': app,
	'applications.events': events,
	'applications.resources': tree,
	'projects.list': items(project).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projects.get': project,
	'projects.events': events,
	'applicationSets.list': items(z.looseObject({ metadata })).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'applicationSets.get': z.looseObject({ metadata }),
	'applicationSets.events': events,
	'applicationSets.resources': tree,
	'accounts.list': items(account).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'accounts.get': account,
	'clusters.list': items(
		z.looseObject({
			name: text.nullish(),
			server: text.nullish(),
			serverVersion: text.nullish(),
		}),
	).refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'accounts.canI': z.looseObject({ value: text }),
	'applications.sync': z.looseObject({
		metadata: metadata.nullish(),
		status: app.shape.status.nullish(),
		operation: z.looseObject({}).nullish(),
	}),
	'applications.rollback': z.looseObject({
		metadata: metadata.nullish(),
		status: app.shape.status.nullish(),
		operation: z.looseObject({}).nullish(),
	}),
	'applications.create': z.union([
		responsev1alpha1Application,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'applications.getManifestsWithFiles': responserepositoryManifestResponse,
	'applications.update': responsev1alpha1Application,
	'applications.delete': jsonObject,
	'applications.patch': responsev1alpha1Application,
	'applications.listLinks': responseapplicationLinksResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'applications.getLogs': FileOutputSchema,
	'applications.getManifests': responserepositoryManifestResponse,
	'applications.terminateOperation': jsonObject,
	'applications.getPodLogs': FileOutputSchema,
	'applications.patchResource': z.union([
		responseapplicationApplicationResourceResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'applications.deleteResource': jsonObject,
	'applications.listResourceActions':
		responseapplicationResourceActionsListResponse.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'applications.runResourceAction': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'applications.listResourceLinks': responseapplicationLinksResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'applications.revisionChartDetails': responsev1alpha1ChartDetails,
	'applications.revisionMetadata': responsev1alpha1RevisionMetadata,
	'applications.getOciMetadata': responsev1alpha1OCIMetadata,
	'applications.updateSpec': responsev1alpha1ApplicationSpec,
	'applications.getSyncWindows':
		responseapplicationApplicationSyncWindowsResponse,
	'applicationSets.create': z.union([
		responsev1alpha1ApplicationSet,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'applicationSets.generate':
		responseapplicationsetApplicationSetGenerateResponse,
	'applicationSets.delete': responseapplicationsetApplicationSetResponse,
	'certificates.list': responsev1alpha1RepositoryCertificateList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'certificates.create': z.union([
		responsev1alpha1RepositoryCertificateList,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'certificates.delete': responsev1alpha1RepositoryCertificateList,
	'clusters.create': z.union([
		responsev1alpha1Cluster,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clusters.get': responsev1alpha1Cluster,
	'clusters.update': responsev1alpha1Cluster,
	'clusters.delete': jsonObject,
	'clusters.invalidateCache': z.union([
		responsev1alpha1Cluster,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'clusters.rotateAuth': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'gpgkeys.list': responsev1alpha1GnuPGPublicKeyList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'gpgkeys.create': z.union([
		responsegpgkeyGnuPGPublicKeyCreateResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'gpgkeys.delete': jsonObject,
	'gpgkeys.get': responsev1alpha1GnuPGPublicKey,
	'notifications.listServices': responsenotificationServiceList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'notifications.listTemplates': responsenotificationTemplateList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'notifications.listTriggers': responsenotificationTriggerList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projects.create': z.union([
		responsev1alpha1AppProject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.delete': jsonObject,
	'projects.getDetailedProject': responseprojectDetailedProjectsResponse,
	'projects.getGlobalProjects': responseprojectGlobalProjectsResponse,
	'projects.listLinks': responseapplicationLinksResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projects.getSyncWindowsState': responseprojectSyncWindowsResponse,
	'projects.update': responsev1alpha1AppProject,
	'repositories.list': responsev1alpha1RepositoryList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'repositories.create': z.union([
		responsev1alpha1Repository,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'repositories.update': responsev1alpha1Repository,
	'repositories.get': responsev1alpha1Repository,
	'repositories.delete': jsonObject,
	'repositories.listApps': responserepositoryRepoAppsResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'repositories.getHelmCharts': responserepositoryHelmChartsResponse,
	'repositories.listOciTags': responserepositoryRefs.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'repositories.listRefs': responserepositoryRefs.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'repositories.getAppDetails': responserepositoryRepoAppDetailsResponse,
	'settings.get': responseclusterSettings,
	'settings.getPlugins': responseclusterSettingsPluginsResponse,
	'writeRepositories.list': responsev1alpha1RepositoryList.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'writeRepositories.create': z.union([
		responsev1alpha1Repository,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'writeRepositories.update': responsev1alpha1Repository,
	'writeRepositories.getWrite': responsev1alpha1Repository,
	'writeRepositories.delete': jsonObject,
	'server.version': responseversionVersionMessage,
};
